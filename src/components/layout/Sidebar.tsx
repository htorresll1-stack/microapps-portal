"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, LayoutGrid, Shield, LogOut,
  ChevronLeft, Menu
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useTranslation } from "@/hooks/useTranslation";

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (val: boolean) => void;
}

export function Sidebar({ isOpen, setIsOpen, isMobileOpen, setIsMobileOpen }: SidebarProps) {
  const pathname = usePathname();
  const { language } = useTranslation();
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const fetchRole = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase
        .from("users")
        .select("role")
        .eq("id", user.id)
        .single();
      if (data) setUserRole(data.role);
    };
    fetchRole();
  }, []);

  const isActive = (href: string) => pathname === href;
  const isPrefix = (prefix: string) => pathname.startsWith(prefix);

  const NavLink = ({ href, icon: Icon, labelEs, labelEn, active }: {
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    labelEs: string;
    labelEn: string;
    active: boolean;
  }) => (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${active ? "bg-primary/10 text-white" : "text-white/60 hover:text-white hover:bg-white/5"
        }`}
    >
      <Icon className="w-5 h-5 shrink-0" />
      {isOpen && <span className="text-sm">{language === "en" ? labelEn : labelEs}</span>}
    </Link>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={`hidden md:flex flex-col h-full bg-white/5 border-r border-white/10 transition-all duration-300 ${isOpen ? "w-64" : "w-16"}`}>
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          {isOpen && <span className="text-white font-bold text-lg">MicroApps</span>}
          <button onClick={() => setIsOpen(!isOpen)} className="text-white/60 hover:text-white transition-colors">
            {isOpen ? <ChevronLeft className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-2 space-y-1">
          {isOpen && (
            <p className="text-white/30 text-xs uppercase tracking-widest px-3 py-2">
              {language === "en" ? "Main Menu" : "Menú Principal"}
            </p>
          )}
          <NavLink href="/" icon={LayoutDashboard} labelEs="Panel Control" labelEn="Dashboard" active={isActive("/")} />
          <NavLink href="/apps" icon={LayoutGrid} labelEs="Micro Apps" labelEn="Micro Apps" active={isPrefix("/apps")} />
          <NavLink href="/plans" icon={LayoutGrid} labelEs="Planes" labelEn="Plans" active={isActive("/plans")} />
          {userRole === "admin" && (
            <NavLink href="/admin" icon={Shield} labelEs="Admin" labelEn="Admin" active={isPrefix("/admin")} />
          )}
        </nav>

        <div className="p-2 border-t border-white/10">
          <button className="flex items-center gap-3 px-3 py-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors w-full">
            <LogOut className="w-5 h-5 shrink-0" />
            {isOpen && <span className="text-sm">{language === "en" ? "Sign Out" : "Cerrar Sesión"}</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setIsMobileOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-64 bg-base-100 border-r border-white/10 flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <span className="text-white font-bold text-lg">MicroApps</span>
              <button onClick={() => setIsMobileOpen(false)} className="text-white/60 hover:text-white">
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-2 space-y-1">
              <Link href="/" onClick={() => setIsMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive("/") ? "bg-primary/10 text-white" : "text-white/60 hover:text-white hover:bg-white/5"}`}>
                <LayoutDashboard className="w-5 h-5 shrink-0" />
                <span className="text-sm">{language === "en" ? "Dashboard" : "Panel Control"}</span>
              </Link>
              <Link href="/apps" onClick={() => setIsMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isPrefix("/apps") ? "bg-primary/10 text-white" : "text-white/60 hover:text-white hover:bg-white/5"}`}>
                <LayoutGrid className="w-5 h-5 shrink-0" />
                <span className="text-sm">Micro Apps</span>
              </Link>
              <Link href="/plans" onClick={() => setIsMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive("/plans") ? "bg-primary/10 text-white" : "text-white/60 hover:text-white hover:bg-white/5"}`}>
                <LayoutGrid className="w-5 h-5 shrink-0" />
                <span className="text-sm">{language === "en" ? "Plans" : "Planes"}</span>
              </Link>
              {userRole === "admin" && (
                <Link href="/admin" onClick={() => setIsMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isPrefix("/admin") ? "bg-primary/10 text-white" : "text-white/60 hover:text-white hover:bg-white/5"}`}>
                  <Shield className="w-5 h-5 shrink-0" />
                  <span className="text-sm">Admin</span>
                </Link>
              )}
            </nav>
            <div className="p-2 border-t border-white/10">
              <button className="flex items-center gap-3 px-3 py-2 rounded-lg text-white/60 hover:text-white w-full">
                <LogOut className="w-5 h-5" />
                <span className="text-sm">{language === "en" ? "Sign Out" : "Cerrar Sesión"}</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}