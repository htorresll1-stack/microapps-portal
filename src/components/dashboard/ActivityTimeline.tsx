"use client";

import { useTranslation } from "@/hooks/useTranslation";
import { GlassCard } from "@/components/ui/GlassCard";
import { 
  UserPlus, 
  Settings, 
  Database, 
  Zap,
  Mail,
  ShieldCheck,
  CheckCircle2,
  Clock
} from "lucide-react";
import { cn } from "@/lib/utils";

export function ActivityTimeline() {
  const { t } = useTranslation();

  const activities = [
    {
      id: 1,
      icon: <UserPlus size={16} className="text-primary" />,
      title: t("New user registered", "Nuevo usuario"),
      user: "lucia.silva@demo.com",
      time: t("2 mins ago", "Hace 2 min"),
      status: "active"
    },
    {
      id: 2,
      icon: <ShieldCheck size={16} className="text-blue-400" />,
      title: t("System security patch", "Parche de seguridad"),
      user: t("System Admin", "Admin Sistema"),
      time: t("45 mins ago", "Hace 45 min"),
      status: "completed"
    },
    {
      id: 3,
      icon: <Database size={16} className="text-accent-amber" />,
      title: t("Data backup synchronized", "Backup sincronizado"),
      user: t("Cloud Node #04", "Nodo Nube #04"),
      time: t("2 hours ago", "Hace 2 horas"),
      status: "completed"
    },
    {
      id: 4,
      icon: <Mail size={16} className="text-emerald-400" />,
      title: t("Newsletter campaign sent", "Campaña enviada"),
      user: "marketing.dept",
      time: t("Yesterday at 4:10 PM", "Ayer a las 4:10 PM"),
      status: "completed"
    }
  ];

  return (
    <GlassCard className="h-full border-white/10 bg-white/5 !p-6">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-lg font-bold text-white tracking-wide">{t("Recent Activity", "Actividad Reciente")}</h3>
        <div className="flex items-center gap-1.5 text-white/20 text-xs font-bold uppercase tracking-wider">
          <Clock size={14} />
          {t("Real-time", "Tiempo Real")}
        </div>
      </div>

      <div className="space-y-6 relative">
        {/* Timeline dotted line */}
        <div className="absolute left-[19px] top-2 bottom-2 w-px border-l-[1px] border-dashed border-white/10 pointer-events-none" />

        {activities.map((activity, i) => (
          <div key={activity.id} className="flex gap-4 relative group">
            <div className="relative z-10 w-10 h-10 rounded-xl bg-base-300 border border-white/10 flex items-center justify-center p-2.5 transition-all group-hover:scale-110 group-hover:border-primary/40 group-hover:bg-primary/5">
              {activity.icon}
            </div>
            
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white group-hover:text-primary transition-colors">{activity.title}</h4>
                <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest">{activity.time}</span>
              </div>
              <p className="text-xs text-white/40 font-medium">{activity.user}</p>
            </div>

            {activity.status === "completed" && (
              <div className="absolute -left-1 -bottom-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <CheckCircle2 size={12} className="text-emerald-500" />
              </div>
            )}
          </div>
        ))}
      </div>

      <button className="w-full mt-8 py-3 text-xs font-bold text-primary/60 hover:text-primary uppercase tracking-widest border border-primary/10 hover:border-primary/30 rounded-xl hover:bg-primary/5 transition-all">
        {t("View All Logs", "Ver Todos los Logs")}
      </button>
    </GlassCard>
  );
}
