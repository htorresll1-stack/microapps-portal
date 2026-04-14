"use client";

import Link from "next/link";
import { Lock, Sparkles, PenTool, Mail, Briefcase, Share2, Video, LayoutGrid, FileText, MessageSquare, Zap } from "lucide-react";
import type { ComponentType } from "react";
import { useTranslation } from "@/hooks/useTranslation";

const ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
    PenTool, Mail, Briefcase, Share2, Video, LayoutGrid, Sparkles, FileText, MessageSquare, Zap
};

interface MicroApp {
    id: string;
    slug: string;
    name_en: string;
    name_es: string;
    description_en: string;
    description_es: string;
    icon: string;
}

interface AppsGridProps {
    apps: MicroApp[];
    accessibleSlugs: string[];
}

export default function AppsGrid({ apps, accessibleSlugs }: AppsGridProps) {
    const { language } = useTranslation();
    const hasAccess = accessibleSlugs.length > 0;

    return (
        <div>
            {!hasAccess && (
                <div className="mb-8 p-6 rounded-xl bg-primary/10 border border-primary/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-white font-medium">
                        {language === "en" ? "Choose a plan to unlock your apps" : "Elige un plan para desbloquear tus apps"}
                    </p>
                    <Link href="/plans" className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/80 transition-colors">
                        {language === "en" ? "View Plans" : "Ver Planes"}
                    </Link>
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {apps.map((app) => {
                    const IconComponent = ICON_MAP[app.icon] ?? Sparkles;
                    const isAccessible = accessibleSlugs.includes(app.slug);

                    if (isAccessible) {
                        return (
                            <Link
                                key={app.slug}
                                href={`/apps/${app.slug}`}
                                className="relative flex flex-col gap-3 p-5 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 hover:scale-[1.02] transition-all duration-200"
                            >
                                <IconComponent className="w-8 h-8 text-primary" />
                                <div>
                                    <p className="text-white font-medium text-sm">
                                        {language === "en" ? app.name_en : app.name_es}
                                    </p>
                                    <p className="text-white/50 text-xs mt-1 line-clamp-2">
                                        {language === "en" ? app.description_en : app.description_es}
                                    </p>
                                </div>
                            </Link>
                        );
                    }

                    return (
                        <Link
                            key={app.slug}
                            href="/plans"
                            className="relative flex flex-col gap-3 p-5 rounded-xl bg-white/5 border border-white/5 opacity-50 cursor-pointer"
                        >
                            <Lock className="w-4 h-4 text-white/40 absolute top-3 right-3" />
                            <IconComponent className="w-8 h-8 text-white/30" />
                            <div>
                                <p className="text-white/50 font-medium text-sm">
                                    {language === "en" ? app.name_en : app.name_es}
                                </p>
                                <p className="text-white/30 text-xs mt-1 line-clamp-2">
                                    {language === "en" ? app.description_en : app.description_es}
                                </p>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}