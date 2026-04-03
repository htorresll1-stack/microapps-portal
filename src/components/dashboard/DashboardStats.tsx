"use client";

import { useTranslation } from "@/hooks/useTranslation";
import { GlassCard } from "@/components/ui/GlassCard";
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Activity, 
  Zap, 
  Wallet,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { cn } from "@/lib/utils";

export function DashboardStats() {
  const { t } = useTranslation();

  const stats = [
    {
      title: t("Total Users", "Usuarios Totales"),
      value: "2,543",
      change: "+12.5%",
      isUp: true,
      icon: <Users className="text-primary" />,
      color: "from-primary/20",
    },
    {
      title: t("Active Sessions", "Sesiones Activas"),
      value: "842",
      change: "+5.2%",
      isUp: true,
      icon: <Activity className="text-blue-400" />,
      color: "from-blue-400/20",
    },
    {
      title: t("System Load", "Carga Sistema"),
      value: "24%",
      change: "-2.4%",
      isUp: false,
      icon: <Zap className="text-accent-amber" />,
      color: "from-accent-amber/20",
    },
    {
      title: t("Monthly Revenue", "Ingresos Mensuales"),
      value: "$12,450",
      change: "+8.1%",
      isUp: true,
      icon: <Wallet className="text-emerald-400" />,
      color: "from-emerald-400/20",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-[1px]">
      {stats.map((stat, i) => (
        <GlassCard 
          key={i} 
          hover 
          className="relative overflow-hidden group border-white/10"
        >
          {/* Decorative background glow */}
          <div className={cn(
            "absolute -top-12 -right-12 w-24 h-24 bg-linear-to-br to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500",
            stat.color
          )} />

          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center p-2.5 transition-transform duration-300 group-hover:scale-110 shadow-xl">
              {stat.icon}
            </div>
            <div className={cn(
              "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg border",
              stat.isUp 
                ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/10" 
                : "text-rose-400 bg-rose-500/10 border-rose-500/10"
            )}>
              {stat.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              {stat.change}
            </div>
          </div>

          <div className="space-y-1 relative z-10">
            <h3 className="text-white/40 text-sm font-medium tracking-wide">{stat.title}</h3>
            <p className="text-2xl font-bold text-white tracking-tight">{stat.value}</p>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}
