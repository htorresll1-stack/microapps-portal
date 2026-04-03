"use client";

import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Settings, 
  Users, 
  BarChart3, 
  Layers, 
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  Sparkles,
  Zap,
  Globe,
  Database,
  Monitor,
  X
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "@/hooks/useTranslation";
import { GlowButton } from "@/components/ui/GlowButton";
import { createClient } from "@/lib/supabase/client";

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

export function Sidebar({ isOpen, setIsOpen, isMobileOpen, setIsMobileOpen }: SidebarProps) {
  const pathname = usePathname();
  const { t } = useTranslation();
  const supabase = createClient();

  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: t("Dashboard", "Panel Control"), href: "/" },
    { icon: <Users size={20} />, label: t("Users", "Usuarios"), href: "/users" },
    { icon: <BarChart3 size={20} />, label: t("Analytics", "Análisis"), href: "/analytics" },
    { icon: <Layers size={20} />, label: t("Apps", "Aplicaciones"), href: "/apps" },
    { icon: <Database size={20} />, label: t("Database", "Base de Datos"), href: "/database" },
    { icon: <Settings size={20} />, label: t("Settings", "Ajustes"), href: "/settings" },
  ];

  const microAppItems = [
    { icon: <Zap size={18} />, label: t("Task Automator", "Automatizador"), href: "/apps/automator" },
    { icon: <Globe size={18} />, label: t("Global Relay", "Relevo Global"), href: "/apps/relay" },
    { icon: <Monitor size={18} />, label: t("Dev Hub", "Portal Dev"), href: "/apps/dev" },
  ];

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/login";
  };

  return (
    <>
      {/* Desktop & Tablet Sidebar */}
      <aside 
        className={cn(
          "hidden md:flex flex-col h-full bg-base-200 border-r border-white/5 transition-all duration-500 relative z-50 overflow-hidden",
          isOpen ? "w-[280px]" : "w-[80px]"
        )}
      >
        {/* Subtle glass overlay inside sidebar - Navy Shade */}
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-blue-900/5 to-transparent pointer-events-none" />
        
        {/* Logo Section */}
        <div className={cn(
          "p-6 flex items-center gap-3 transition-all duration-500",
          !isOpen && "justify-center px-0"
        )}>
          <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-primary to-amber-500 flex items-center justify-center p-2.5 shadow-lg shadow-primary/20">
            <Sparkles className="text-black animate-pulse" />
          </div>
          {isOpen && (
            <span className="font-bold text-xl tracking-tight text-white animate-in fade-in duration-700">
              MicroApps
            </span>
          )}
        </div>

        {/* Main Menu */}
        <div className="flex-1 px-4 py-6 space-y-8 overflow-y-auto no-scrollbar">
          <div className="space-y-1">
            {isOpen && <p className="px-3 text-[10px] font-bold text-white/20 uppercase tracking-widest mb-4">{t("Main Menu", "Menú Principal")}</p>}
            {menuItems.map((item) => (
              <SidebarItem 
                key={item.href}
                icon={item.icon}
                label={item.label}
                href={item.href}
                active={pathname === item.href}
                collapsed={!isOpen}
              />
            ))}
          </div>

          <div className="space-y-1">
            {isOpen && <p className="px-3 text-[10px] font-bold text-white/20 uppercase tracking-widest mb-4">{t("Micro Apps", "Micro Apps")}</p>}
            {microAppItems.map((item) => (
              <SidebarItem 
                key={item.href}
                icon={item.icon}
                label={item.label}
                href={item.href}
                active={pathname === item.href}
                collapsed={!isOpen}
              />
            ))}
          </div>
        </div>

        {/* Support Section */}
        {isOpen && (
          <div className="px-4 py-4 animate-in fade-in duration-500">
            <div className="bg-white/5 border border-white/5 rounded-2xl p-4 space-y-3">
              <p className="text-xs text-white/50">{t("Need assistance?", "¿Necesitas ayuda?")}</p>
              <GlowButton variant="secondary" size="sm" className="w-full text-xs py-2">
                {t("Contact Support", "Contactar Soporte")}
              </GlowButton>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="p-4 border-t border-white/5 space-y-2">
          <button 
            onClick={handleLogout}
            className={cn(
              "flex items-center gap-3 w-full p-3 rounded-xl transition-all duration-300 text-white/40 hover:text-accent-pink hover:bg-accent-pink/10 group",
              !isOpen && "justify-center"
            )}
          >
            <LogOut size={20} className="group-hover:scale-110 transition-transform" />
            {isOpen && <span className="font-medium text-sm">{t("Sign Out", "Cerrar Sesión")}</span>}
          </button>
          
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="hidden md:flex items-center justify-center w-full p-2 text-white/20 hover:text-white/40 transition-colors"
          >
            {isOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          </button>
        </div>
      </aside>

      {/* Mobile Drawer (Same style but different behavioral logic) */}
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 w-[280px] bg-base-200 border-r border-white/5 flex flex-col z-[100] transition-transform duration-500 md:hidden",
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-linear-to-tr from-primary to-accent-pink flex items-center justify-center p-2">
              <Sparkles className="text-white w-4 h-4" />
            </div>
            <span className="font-bold text-lg text-white">MicroApps</span>
          </div>
          <button onClick={() => setIsMobileOpen(false)} className="p-2 text-white/40 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 px-4 py-4 space-y-6 overflow-y-auto">
          <div className="space-y-1">
            {menuItems.map((item) => (
              <SidebarItem 
                key={item.href}
                icon={item.icon}
                label={item.label}
                href={item.href}
                active={pathname === item.href}
                onClick={() => setIsMobileOpen(false)}
              />
            ))}
          </div>
          <div className="space-y-1">
            {microAppItems.map((item) => (
              <SidebarItem 
                key={item.href}
                icon={item.icon}
                label={item.label}
                href={item.href}
                active={pathname === item.href}
                onClick={() => setIsMobileOpen(false)}
              />
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 w-full p-3 rounded-xl text-white/40 hover:text-accent-pink hover:bg-accent-pink/10"
          >
            <LogOut size={20} />
            <span className="font-medium text-sm">{t("Sign Out", "Cerrar Sesión")}</span>
          </button>
        </div>
      </aside>
    </>
  );
}

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  href: string;
  active: boolean;
  collapsed?: boolean;
  onClick?: () => void;
}

function SidebarItem({ icon, label, href, active, collapsed, onClick }: SidebarItemProps) {
  return (
    <Link 
      href={href}
      onClick={onClick}
      className={cn(
        "group flex items-center gap-3 p-3 rounded-xl transition-all duration-300 relative",
        active 
          ? "bg-primary/10 text-primary" 
          : "text-white/40 hover:text-white hover:bg-white/5",
        collapsed && "justify-center px-0"
      )}
    >
      <div className={cn(
        "transition-transform duration-300 group-hover:scale-110",
        active && "scale-110"
      )}>
        {icon}
      </div>
      
      {!collapsed && (
        <span className="font-medium text-sm tracking-wide transition-all duration-300">
          {label}
        </span>
      )}

      {/* Active Indicator */}
      {active && (
        <div className={cn(
          "absolute right-2 w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_10px_rgba(212,175,55,0.8)]",
          collapsed && "right-auto"
        )} />
      )}

      {/* Tooltip for collapsed mode */}
      {collapsed && (
        <div className="absolute left-16 bg-base-300 border border-white/10 px-3 py-1.5 rounded-lg text-xs font-semibold text-white opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap z-[100]">
          {label}
        </div>
      )}
    </Link>
  );
}
