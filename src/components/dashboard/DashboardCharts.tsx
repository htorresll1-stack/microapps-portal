"use client";

import { useTranslation } from "@/hooks/useTranslation";
import { GlassCard } from "@/components/ui/GlassCard";
import { BarChart3, LineChart, TrendingUp, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export function DashboardCharts() {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Revenue Performance Chart (Line Chart Simulation) */}
      <GlassCard className="space-y-6 !p-6 border-white/10 bg-white/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <LineChart className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white tracking-wide">{t("Revenue Growth", "Crecimiento Ingresos")}</h3>
              <p className="text-[10px] text-white/30 uppercase font-bold tracking-widest">{t("Last 30 Days", "Últimos 30 Días")}</p>
            </div>
          </div>
          <button className="p-1.5 text-white/20 hover:text-white transition-colors">
            <MoreHorizontal size={18} />
          </button>
        </div>

        <div className="h-64 flex items-end justify-between gap-1 pt-4 relative">
          {/* Grid lines */}
          <div className="absolute inset-0 flex flex-col justify-between py-4 opacity-5 pointer-events-none">
            {[1, 2, 3, 4].map(i => <div key={i} className="w-full h-px bg-white" />)}
          </div>
          
          {/* Chart visual elements (simulated with CSS for hydration safety) */}
          {[40, 55, 45, 70, 60, 85, 75].map((val, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
              <div 
                className="w-full bg-linear-to-t from-primary/40 to-primary rounded-t-lg transition-all duration-500 relative"
                style={{ height: `${val}%` }}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-base-300 border border-white/10 px-2 py-1 rounded text-[10px] font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                  ${(val * 123).toLocaleString()}
                </div>
              </div>
              <span className="text-[10px] font-bold text-white/20">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
              </span>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* User Activity Chart (Bar Chart Simulation) */}
      <GlassCard className="space-y-6 !p-6 border-white/10 bg-white/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent-amber/10 rounded-lg">
              <BarChart3 className="w-5 h-5 text-accent-amber" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white tracking-wide">{t("Engagement Rate", "Tasa Engagement")}</h3>
              <p className="text-[10px] text-white/30 uppercase font-bold tracking-widest">{t("Per Category", "Por Categoría")}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-lg">
            <TrendingUp size={14} />
            +18%
          </div>
        </div>

        <div className="space-y-4 pt-4">
          {[
            { label: t("Automation", "Automatización"), val: 85, color: "bg-primary" },
            { label: t("Communication", "Comunicación"), val: 62, color: "bg-blue-500" },
            { label: t("Data Analysis", "Análisis Datos"), val: 94, color: "bg-accent-amber" },
            { label: t("Security", "Seguridad"), val: 41, color: "bg-emerald-500" },
          ].map((item, i) => (
            <div key={i} className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-bold tracking-wider">
                <span className="text-white/40 uppercase">{item.label}</span>
                <span className="text-white">{item.val}%</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className={cn("h-full rounded-full transition-all duration-1000", item.color)}
                  style={{ width: `${item.val}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
