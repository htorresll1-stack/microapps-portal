"use client";

import { Sparkles, PenTool, Mail, Briefcase, Share2, Video, LayoutGrid, FileText, MessageSquare, Zap } from "lucide-react";
import type { ComponentType } from "react";
import { useTranslation } from "@/hooks/useTranslation";

const ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
    PenTool, Mail, Briefcase, Share2, Video, LayoutGrid, Sparkles, FileText, MessageSquare, Zap
};

interface PlanApp {
    micro_apps: { name_en: string; name_es: string; icon: string } | null;
}

interface Plan {
    id: string;
    slug: string;
    name_en: string;
    name_es: string;
    price_monthly: number;
    items_en: string[];
    items_es: string[];
    plan_apps: PlanApp[];
}

interface PlansClientProps {
    plans: Plan[];
    currentPlanId: string | null;
}

export default function PlansClient({ plans, currentPlanId }: PlansClientProps) {
    const { language } = useTranslation();

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-white">
                    {language === "en" ? "Plans" : "Planes"}
                </h1>
                <p className="text-white/50 text-sm mt-1">
                    {language === "en" ? "Choose the plan that fits your needs" : "Elige el plan que se adapta a tus necesidades"}
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {plans.map((plan) => {
                    const isCurrent = plan.id === currentPlanId;
                    const items = language === "en" ? plan.items_en : plan.items_es;
                    return (
                        <div key={plan.id} className={`relative flex flex-col gap-4 p-6 rounded-xl border transition-all duration-200 ${isCurrent ? "bg-primary/10 border-primary/50" : "bg-white/5 border-white/10"}`}>
                            {isCurrent && (
                                <span className="absolute top-4 right-4 text-xs px-2 py-1 rounded-full bg-primary/20 text-primary border border-primary/30">
                                    {language === "en" ? "Current Plan" : "Plan Actual"}
                                </span>
                            )}
                            <div>
                                <h2 className="text-white font-bold text-xl">
                                    {language === "en" ? plan.name_en : plan.name_es}
                                </h2>
                                <p className="text-primary text-2xl font-bold mt-1">
                                    ${plan.price_monthly}<span className="text-white/40 text-sm font-normal">/mo</span>
                                </p>
                            </div>
                            <ul className="space-y-2 flex-1">
                                {items.map((item: string, i: number) => (
                                    <li key={i} className="flex items-start gap-2 text-white/70 text-sm">
                                        <span className="text-primary mt-0.5">✓</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            {plan.plan_apps?.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {plan.plan_apps.map((pa: PlanApp, i: number) => {
                                        if (!pa.micro_apps) return null;
                                        const IconComponent = ICON_MAP[pa.micro_apps.icon] ?? Sparkles;
                                        return (
                                            <span key={i} className="flex items-center gap-1 px-2 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 text-xs">
                                                <IconComponent className="w-3 h-3" />
                                                {language === "en" ? pa.micro_apps.name_en : pa.micro_apps.name_es}
                                            </span>
                                        );
                                    })}
                                </div>
                            )}
                            <button className="w-full py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/80 transition-colors">
                                {language === "en" ? "Instant Access" : "Acceso Instantaneo"}
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}