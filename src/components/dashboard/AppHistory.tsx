"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useTranslation } from "@/hooks/useTranslation";
import { Clock, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ExecutionSummary {
  id: string;
  status: "pending" | "processing" | "completed" | "error";
  inputs: Record<string, string>;
  created_at: string;
}

interface AppHistoryProps {
  appId: string;
  onSelect: (executionId: string) => void;
  selectedId?: string | null;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function extractMainQuery(inputs: Record<string, string>): string {
  // Priority 1: known semantic keys
  const priorityKeys = ["topic", "query", "subject", "title", "tema", "asunto"];
  for (const key of priorityKeys) {
    if (inputs[key] && inputs[key].trim().length > 0) {
      return inputs[key];
    }
  }
  // Priority 2: longest string value
  let longest = "";
  for (const value of Object.values(inputs)) {
    if (typeof value === "string" && value.length > longest.length) {
      longest = value;
    }
  }
  return longest || "—";
}

function formatDate(iso: string, language: string): string {
  return new Date(iso).toLocaleString(language === "en" ? "en-US" : "es-MX", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ─── Component ────────────────────────────────────────────────────────────────

export function AppHistory({ appId, onSelect, selectedId }: AppHistoryProps) {
  const { language } = useTranslation();
  const supabase = createClient();
  const [executions, setExecutions] = useState<ExecutionSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!appId) return;

    const fetchHistory = async () => {
      setLoading(true);
      const { data } = await supabase
        .from("app_executions")
        .select("id, status, inputs, created_at")
        .eq("app_id", appId)
        .order("created_at", { ascending: false })
        .limit(20);

      if (data) {
        setExecutions(data as ExecutionSummary[]);
      }
      setLoading(false);
    };

    void fetchHistory();
  }, [appId]); // eslint-disable-line react-hooks/exhaustive-deps

  const statusIcon = (status: ExecutionSummary["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 size={14} className="text-emerald-400 flex-shrink-0" />;
      case "error":
        return <AlertCircle size={14} className="text-rose-400 flex-shrink-0" />;
      case "processing":
      case "pending":
        return <Loader2 size={14} className="text-amber-400 flex-shrink-0 animate-spin" />;
    }
  };

  if (loading) {
    return (
      <div className="space-y-3 p-1">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-16 rounded-xl bg-white/5 border border-white/5 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (executions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
        <Clock size={32} className="text-white/20" />
        <p className="text-sm text-white/40">
          {language === "en"
            ? "No history yet. Generate something!"
            : "Sin historial aún. ¡Genera algo!"}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2 overflow-y-auto custom-scrollbar pr-1">
      {executions.map((exec) => {
        const query = extractMainQuery(exec.inputs);
        const isActive = selectedId === exec.id;

        return (
          <button
            key={exec.id}
            onClick={() => onSelect(exec.id)}
            className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 ${
              isActive
                ? "bg-primary/10 border-primary/30"
                : "bg-white/3 border-white/8 hover:bg-white/8 hover:border-white/15"
            }`}
            title={query}
          >
            <div className="flex items-start gap-2">
              {statusIcon(exec.status)}
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white/80 font-medium line-clamp-2 leading-snug">
                  {query}
                </p>
                <p className="text-[11px] text-white/30 mt-1">
                  {formatDate(exec.created_at, language)}
                </p>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
