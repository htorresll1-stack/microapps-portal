"use client";

import { useState, useEffect, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import { useTranslation } from "@/hooks/useTranslation";
import { useToast } from "@/components/ui/Toast";
import { DynamicForm } from "./DynamicForm";
import { AutofillBadges } from "./AutofillBadges";
import { AppWorkspace } from "./AppWorkspace";
import { AppHistory } from "./AppHistory";
import * as LucideIcons from "lucide-react";
import { Sparkles } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface MicroApp {
  id: string;
  slug: string;
  name_es: string;
  name_en: string;
  description_es: string | null;
  description_en: string | null;
  icon: string;
  form_schema: import("./DynamicForm").FormFieldSchema[];
  autofill_presets: import("./AutofillBadges").AutofillPreset[];
}

interface MicroAppRunnerProps {
  appSlug: string;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const icons = LucideIcons as unknown as Record<
    string,
    React.ComponentType<{ className?: string }>
  >;
  const Icon = icons[name] ?? Sparkles;
  return <Icon className={className} />;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function MicroAppRunner({ appSlug }: MicroAppRunnerProps) {
  const { language } = useTranslation();
  const { showToast } = useToast();
  const supabase = createClient();

  const [app, setApp] = useState<MicroApp | null>(null);
  const [loadingApp, setLoadingApp] = useState(true);
  const [activeTab, setActiveTab] = useState<"form" | "history">("form");
  const [currentExecutionId, setCurrentExecutionId] = useState<string | null>(null);
  const [autofillValues, setAutofillValues] = useState<Record<string, string> | undefined>(undefined);
  const [selectedPresetIndex, setSelectedPresetIndex] = useState<number | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const workspaceRef = useRef<HTMLDivElement>(null);

  // Fetch the micro_app data for this slug via server API (uses admin client, bypasses RLS)
  useEffect(() => {
    const fetchApp = async () => {
      setLoadingApp(true);
      try {
        const res = await fetch("/api/apps");
        if (!res.ok) throw new Error(`API error: ${res.status}`);
        const json = (await res.json()) as { apps: MicroApp[]; error?: string };
        if (json.error) throw new Error(json.error);
        const found = json.apps.find((a) => a.slug === appSlug) ?? null;
        console.log("[MicroAppRunner] looking for slug:", appSlug, "found:", found, "all slugs:", json.apps.map(a => a.slug));
        if (!found) {
          showToast(
            language === "en" ? "App not found" : "Aplicación no encontrada",
            "error"
          );
        } else {
          setApp(found);
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Unknown error";
        console.error("[MicroAppRunner] fetchApp error:", msg);
        showToast(
          language === "en" ? `Error: ${msg}` : `Error: ${msg}`,
          "error"
        );
      } finally {
        setLoadingApp(false);
      }
    };

    void fetchApp();
    // Reset state when slug changes
    setCurrentExecutionId(null);
    setActiveTab("form");
    setSelectedPresetIndex(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appSlug]);


  const handlePresetSelect = (values: Record<string, string>, index: number) => {
    setAutofillValues(values);
    setSelectedPresetIndex(index);
  };

  const handleFormSubmit = async (values: Record<string, string>) => {
    setIsGenerating(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ appSlug, inputs: values }),
      });

      if (!response.ok) {
        const errData = (await response.json()) as { error?: string };
        throw new Error(errData.error ?? "Generation failed");
      }

      const data = (await response.json()) as { executionId: string };
      setCurrentExecutionId(data.executionId);

      // Scroll to workspace on mobile
      if (window.innerWidth < 768 && workspaceRef.current) {
        workspaceRef.current.scrollIntoView({ behavior: "smooth" });
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Unknown error";
      showToast(
        language === "en"
          ? `Error: ${message}`
          : `Error: ${message}`,
        "error"
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleHistorySelect = (executionId: string) => {
    setCurrentExecutionId(executionId);

    // Switch back to form tab context and scroll to workspace on mobile
    if (window.innerWidth < 768 && workspaceRef.current) {
      workspaceRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  // ─── Loading State ──────────────────────────────────────────────────────────
  if (loadingApp) {
    return (
      <div className="flex items-center justify-center h-full min-h-100">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 border-white/10 border-t-primary animate-spin" />
          <p className="text-white/40 text-sm">
            {language === "en" ? "Loading app..." : "Cargando aplicación..."}
          </p>
        </div>
      </div>
    );
  }

  if (!app) {
    return (
      <div className="flex items-center justify-center h-full min-h-100">
        <p className="text-white/40">
          {language === "en"
            ? "Application not found."
            : "Aplicación no encontrada."}
        </p>
      </div>
    );
  }

  const appName = language === "en" ? app.name_en : app.name_es;
  const appDescription =
    language === "en" ? app.description_en : app.description_es;

  return (
    <div className="flex flex-col md:flex-row h-full w-full gap-4 md:gap-6 lg:gap-8 overflow-y-auto md:overflow-hidden p-6 pb-4">
      {/* ── Left Column — Form + History ───────────────────────────────── */}
      <div className="w-full md:w-[320px] md:flex-shrink-0 h-auto md:h-full flex flex-col gap-4">
        {/* App Header */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-primary/20 to-amber-500/10 border border-primary/20 flex items-center justify-center">
            <DynamicIcon name={app.icon} className="w-5 h-5 text-primary" />
          </div>
          <div className="min-w-0">
            <h1 className="font-bold text-white text-base leading-tight truncate">
              {appName}
            </h1>
            {appDescription && (
              <p className="text-[11px] text-white/40 line-clamp-1">
                {appDescription}
              </p>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white/5 rounded-xl p-1 flex-shrink-0">
          {(["form", "history"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${activeTab === tab
                  ? "bg-white/10 text-white shadow"
                  : "text-white/40 hover:text-white/70"
                }`}
            >
              {tab === "form"
                ? language === "en"
                  ? "Form"
                  : "Formulario"
                : language === "en"
                  ? "History"
                  : "Historial"}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-4 overflow-y-auto custom-scrollbar min-h-0">
          {activeTab === "form" ? (
            <div className="space-y-4">
              {app.autofill_presets.length > 0 && (
                <AutofillBadges
                  presets={app.autofill_presets}
                  onSelect={(values: Record<string, string>, index: number) => handlePresetSelect(values, index)}
                  selectedIndex={selectedPresetIndex}
                />
              )}
              <DynamicForm
                schema={app.form_schema}
                onSubmit={handleFormSubmit}
                initialValues={autofillValues}
                isLoading={isGenerating}
              />
            </div>
          ) : (
            <AppHistory
              appId={app.id}
              onSelect={handleHistorySelect}
              selectedId={currentExecutionId}
            />
          )}
        </div>
      </div>

      {/* ── Right Column — Workspace ───────────────────────────────────── */}
      <div
        ref={workspaceRef}
        className="flex flex-col flex-1 h-auto md:h-full md:overflow-y-auto md:overflow-hidden relative min-h-100 shrink-0 mb-10 md:mb-0 custom-scrollbar"
      >
        <AppWorkspace currentExecutionId={currentExecutionId} />
      </div>
    </div>
  );
}
