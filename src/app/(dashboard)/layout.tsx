"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex h-dvh bg-base-100 overflow-hidden text-base-content selection:bg-primary/30">
      {/* Ambient Background Orbs - Deep Blue & Gold */}
      <div className="glow-orb w-[600px] h-[600px] bg-blue-900/10 -top-64 -left-32 animate-pulse-glow" />
      <div className="glow-orb w-[500px] h-[500px] bg-primary/5 bottom-20 right-20 animate-pulse-glow" style={{ animationDelay: "2s" }} />
      <div className="glow-orb w-[400px] h-[400px] bg-accent-amber/5 top-1/3 right-1/4 animate-float" />

      {/* Sidebar */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative h-full min-w-0 transition-all duration-300">
        <Header 
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          toggleMobile={() => setIsMobileOpen(!isMobileOpen)}
        />
        
        <main className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-8">
          <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {children}
          </div>
          
          {/* Footer inside content */}
          <footer className="mt-16 pb-8 text-center text-white/10 text-xs font-medium tracking-widest uppercase">
            AcademIAfacil • Portal v2.0 • 2026
          </footer>
        </main>
      </div>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-base-100/60 backdrop-blur-sm z-40 md:hidden animate-in fade-in duration-300"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </div>
  );
}
