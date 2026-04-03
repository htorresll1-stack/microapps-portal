"use client";

import { useState, useEffect } from "react";
import { 
  Search, 
  Bell, 
  Menu, 
  User, 
  ChevronDown,
  Command,
  Plus
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/hooks/useTranslation";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { GlowButton } from "@/components/ui/GlowButton";
import { createClient } from "@/lib/supabase/client";

interface HeaderProps {
  toggleSidebar: () => void;
  toggleMobile: () => void;
}

export function Header({ toggleSidebar, toggleMobile }: HeaderProps) {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserName(user.user_metadata?.first_name || user.email?.split("@")[0] || "User");
      }
    };
    getUser();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [supabase]);

  return (
    <header className={cn(
      "sticky top-0 z-40 w-full transition-all duration-300 px-4 md:px-8 py-4 flex items-center justify-between gap-4",
      isScrolled ? "bg-base-100/80 backdrop-blur-xl border-b border-white/5 py-3" : "bg-transparent"
    )}>
      {/* Left Section: Menu Toggle & Search */}
      <div className="flex items-center gap-4 flex-1">
        <button 
          onClick={toggleMobile}
          className="md:hidden p-2 text-white/60 hover:text-white bg-white/5 rounded-xl border border-white/5"
        >
          <Menu size={20} />
        </button>

        <div className="hidden md:flex items-center gap-3 bg-white/5 border border-white/5 rounded-xl px-3 py-2 w-full max-w-md group focus-within:border-primary/30 transition-all duration-300">
          <Search size={18} className="text-white/20 group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder={t("Search everything...", "Buscar todo...")}
            className="bg-transparent border-none outline-hidden text-sm text-white/70 placeholder:text-white/20 w-full"
          />
          <div className="flex items-center gap-1 bg-white/5 px-1.5 py-0.5 rounded border border-white/5 text-[10px] font-bold text-white/20 uppercase tracking-tighter">
            <Command size={10} />
            K
          </div>
        </div>
      </div>

      {/* Right Section: Actions & Profile */}
      <div className="flex items-center gap-3 md:gap-6">
        {/* Quick Add Button - Desktop Only */}
        <GlowButton variant="primary" size="sm" className="hidden lg:flex gap-2 text-xs">
          <Plus size={16} />
          {t("Quick Action", "Acción Rápida")}
        </GlowButton>

        {/* Global Selectors */}
        <div className="flex items-center gap-2">
          <LanguageSwitcher variant="ghost" className="hidden sm:inline-flex" />
          
          <button className="relative p-2.5 text-white/40 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 transition-all">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-accent-pink rounded-full border-2 border-base-100 shadow-[0_0_10px_rgba(236,72,153,0.8)]" />
          </button>
        </div>

        {/* Divider */}
        <div className="w-px h-8 bg-white/5 hidden sm:block" />

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-2 group cursor-pointer hover:bg-white/5 p-1 rounded-xl transition-all">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-xs font-bold text-white tracking-wide">{userName}</span>
            <span className="text-[10px] text-white/30 uppercase font-bold tracking-widest">{t("Admin", "Adm.")}</span>
          </div>
          
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-accent-blue/40 to-primary/40 border border-white/10 flex items-center justify-center p-0.5 shadow-xl">
              <div className="w-full h-full rounded-[10px] bg-base-300 flex items-center justify-center overflow-hidden">
                <User size={20} className="text-white/40" />
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-base-100 shadow-md shadow-emerald-500/20" title="Online" />
          </div>
          <ChevronDown size={14} className="text-white/20 group-hover:text-white/40 transition-colors hidden sm:block" />
        </div>
      </div>
    </header>
  );
}
