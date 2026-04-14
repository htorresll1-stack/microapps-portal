"use client";

import { useTranslation } from "@/hooks/useTranslation";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface AutofillPreset {
  label_es: string;
  label_en: string;
  values: Record<string, string>;
}

interface AutofillBadgesProps {
  presets: AutofillPreset[];
  onSelect: (values: Record<string, string>, index: number) => void;
  selectedIndex?: number | null;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function AutofillBadges({
  presets,
  onSelect,
  selectedIndex,
}: AutofillBadgesProps) {
  const { language } = useTranslation();

  if (!presets || presets.length === 0) return null;

  return (
    <div className="space-y-2">
      <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">
        {language === "en" ? "Quick Fill" : "Relleno Rápido"}
      </p>
      <div className="flex flex-wrap gap-2">
        {presets.map((preset, index) => {
          const label =
            language === "en" ? preset.label_en : preset.label_es;
          const isActive = selectedIndex === index;

          return (
            <button
              key={index}
              type="button"
              onClick={() => onSelect(preset.values, index)}
              className={`
                relative overflow-hidden
                px-3 py-1.5 rounded-full text-xs font-medium
                border transition-all duration-200
                select-none cursor-pointer
                ${
                  isActive
                    ? "bg-primary/20 border-primary text-primary shadow-[0_0_12px_rgba(212,175,55,0.3)]"
                    : "bg-white/5 border-white/10 text-white/70 hover:border-white/30 hover:text-white hover:bg-white/10"
                }
                active:scale-95
                ripple-btn
              `}
              title={label}
            >
              {/* Ripple effect layer */}
              <span
                aria-hidden
                className="absolute inset-0 rounded-full pointer-events-none transition-opacity opacity-0 hover:opacity-100 bg-white/5"
              />
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
