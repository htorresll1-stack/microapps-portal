"use client";

import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useEffect, useState } from "react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 bg-base-100 overflow-hidden">
      {/* Animated Ambient Orbs - Navy & Gold */}
      <div className="glow-orb w-[500px] h-[500px] bg-blue-900/10 -top-48 -left-24 animate-pulse-glow" />
      <div className="glow-orb w-[600px] h-[600px] bg-primary/5 -bottom-64 -right-32 animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      <div className="glow-orb w-[400px] h-[400px] bg-accent-amber/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-float" />

      {/* Language Switcher Positioned at Top Right */}
      <div className="absolute top-8 right-8 z-50">
        <LanguageSwitcher variant="glass" />
      </div>

      <main className="w-full max-w-md z-10 animate-in fade-in zoom-in duration-700">
        {children}
      </main>

      {/* Footer Branding */}
      <div className="absolute bottom-8 text-white/20 text-xs font-medium tracking-widest uppercase">
        AcademIAfacil &copy; 2026 • Premium Experience
      </div>
    </div>
  );
}
