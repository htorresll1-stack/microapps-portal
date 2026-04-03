"use client";

import { useTranslation } from "@/hooks/useTranslation";
import { GlowButton } from "@/components/ui/GlowButton";
import { Calendar, Download, Filter, Plus, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

export function DashboardHeader() {
  const { t } = useTranslation();
  const [userName, setUserName] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserName(user.user_metadata?.first_name || user.email?.split("@")[0] || "User");
      }
    };
    getUser();
  }, [supabase]);

  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
      <div className="space-y-1">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white flex items-center gap-3">
          {t("Welcome,", "Bienvenido,")} {userName && <span className="text-primary">{userName}</span>}
        </h1>
        <p className="text-white/40 text-sm md:text-base font-medium max-w-lg">
          {t("Here's a detailed overview of your digital ecosystem performance today.", "Aquí tienes un resumen detallado del rendimiento de tu ecosistema digital hoy.")}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center bg-white/5 border border-white/5 rounded-xl px-4 py-2 text-xs font-bold text-white/40 tracking-wider">
          <Calendar size={14} className="mr-2" />
          {new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-2.5 text-white/40 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 transition-all">
            <Filter size={18} />
          </button>
          <button className="p-2.5 text-white/40 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 transition-all">
            <RefreshCw size={18} />
          </button>
          <GlowButton variant="primary" size="md" className="gap-2">
            <Plus size={20} />
            <span className="hidden sm:inline">{t("Create New", "Crear Nuevo")}</span>
          </GlowButton>
        </div>
      </div>
    </div>
  );
}
