"use client";

import { useTranslation } from "@/hooks/useTranslation";
import { GlowButton } from "@/components/ui/GlowButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { 
  Plus, 
  UserPlus, 
  Settings, 
  BarChart, 
  ArrowRight,
  Shield,
  MessageSquare,
  Globe
} from "lucide-react";

export function QuickActions() {
  const { t } = useTranslation();

  const actions = [
    { 
      label: t("Add User", "Añadir Usuario"), 
      icon: <UserPlus className="w-5 h-5" />, 
      color: "bg-primary/10 border-primary/20 text-primary" 
    },
    { 
      label: t("Deploy Config", "Desplegar Config"), 
      icon: <Settings className="w-5 h-5" />, 
      color: "bg-blue-500/10 border-blue-500/20 text-blue-400" 
    },
    { 
      label: t("Generate Report", "Generar Reporte"), 
      icon: <BarChart className="w-5 h-5" />, 
      color: "bg-accent-amber/10 border-accent-amber/20 text-accent-amber" 
    },
    { 
      label: t("Security Scan", "Escaneo Seguridad"), 
      icon: <Shield className="w-5 h-5" />, 
      color: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" 
    },
  ];

  return (
    <GlassCard className="h-full border-white/10 bg-white/5 !p-6 flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-lg font-bold text-white tracking-wide">{t("Quick Actions", "Acciones Rápidas")}</h3>
      </div>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {actions.map((action, i) => (
          <button 
            key={i}
            className="flex flex-col items-center justify-center p-4 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/10 transition-all duration-300 group gap-3"
          >
            <div className={`p-3 rounded-xl ${action.color} group-hover:scale-110 transition-transform shadow-lg`}>
              {action.icon}
            </div>
            <span className="text-[10px] sm:text-xs font-bold text-white/60 tracking-wider uppercase group-hover:text-white transition-colors">
              {action.label}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
        <div className="flex items-center justify-between group cursor-pointer p-2 hover:bg-white/5 rounded-lg transition-colors">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/10 rounded-lg">
              <Globe className="w-4 h-4 text-emerald-400 font-bold" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white tracking-wide">{t("Network Status", "Estado de Red")}</span>
              <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-tighter">{t("All Systems Operational", "Sistemas Operativos")}</span>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-primary group-hover:translate-x-1 transition-all" />
        </div>

        <div className="flex items-center justify-between group cursor-pointer p-2 hover:bg-white/5 rounded-lg transition-colors">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/10 rounded-lg">
              <MessageSquare className="w-4 h-4 text-amber-500 font-bold" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white tracking-wide">{t("Unread Messages", "Mensajes No Leídos")}</span>
              <span className="text-[10px] text-amber-500 font-bold uppercase tracking-tighter">14 {t("New Inbox", "Nuevos en Bandeja")}</span>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-primary group-hover:translate-x-1 transition-all" />
        </div>
      </div>
    </GlassCard>
  );
}
