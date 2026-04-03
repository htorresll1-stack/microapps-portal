"use client";

import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { Globe } from "lucide-react";

interface LanguageSwitcherProps {
  variant?: "ghost" | "glass";
  className?: string;
}

export function LanguageSwitcher({ variant = "glass", className }: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 p-1 rounded-xl",
        variant === "glass" && "bg-white/5 border border-white/10 backdrop-blur-md",
        className
      )}
    >
      <button
        onClick={() => setLanguage("en")}
        className={cn(
          "px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200",
          language === "en"
            ? "bg-primary text-white shadow-lg shadow-primary/20"
            : "text-white/40 hover:text-white/70"
        )}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("es")}
        className={cn(
          "px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200",
          language === "es"
            ? "bg-primary text-white shadow-lg shadow-primary/20"
            : "text-white/40 hover:text-white/70"
        )}
      >
        ES
      </button>
    </div>
  );
}
