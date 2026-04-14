"use client";

import { useState, useEffect, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import { useTranslation } from "@/hooks/useTranslation";
import { marked } from "marked";

interface AppWorkspaceProps {
    currentExecutionId: string | null;
}

interface ExecutionRow {
    id: string;
    status: "pending" | "processing" | "completed" | "error";
    result: { markdown: string } | null;
    error_message: string | null;
}

export function AppWorkspace({ currentExecutionId }: AppWorkspaceProps) {
    const { language } = useTranslation();
    const supabase = createClient();
    const [execution, setExecution] = useState<ExecutionRow | null>(null);
    const [loading, setLoading] = useState(false);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        if (!currentExecutionId) {
            setExecution(null);
            return;
        }

        setLoading(true);

        const poll = async () => {
            const { data, error } = await supabase
                .from("app_executions")
                .select("id, status, result, error_message")
                .eq("id", currentExecutionId)
                .single();

            if (error || !data) return;

            const row = data as ExecutionRow;
            setExecution(row);

            if (row.status === "completed" || row.status === "error") {
                setLoading(false);
                if (intervalRef.current) clearInterval(intervalRef.current);
            }
        };

        void poll();
        intervalRef.current = setInterval(poll, 2000);

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [currentExecutionId]);

    if (!currentExecutionId) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4 opacity-40">
                <div className="text-5xl">📄</div>
                <p className="text-white/60 text-sm">
                    {language === "en"
                        ? "Ready and waiting for your prompt..."
                        : "Listo y esperando tu prompt..."}
                </p>
                <p className="text-white/30 text-xs">
                    {language === "en"
                        ? "Fill the form and click Generate to start."
                        : "Llena el formulario y haz clic en Generar para comenzar."}
                </p>
            </div>
        );
    }

    if (loading || (execution && execution.status !== "completed" && execution.status !== "error")) {
        return (
            <div className="flex flex-col items-center justify-center h-full gap-4">
                <div className="w-10 h-10 rounded-full border-2 border-white/10 border-t-primary animate-spin" />
                <p className="text-white/40 text-sm">
                    {language === "en" ? "Generating..." : "Generando..."}
                </p>
            </div>
        );
    }

    if (execution?.status === "error") {
        return (
            <div className="flex items-center justify-center h-full">
                <p className="text-red-400 text-sm">{execution.error_message ?? "Error"}</p>
            </div>
        );
    }

    if (execution?.status === "completed" && execution.result?.markdown) {
        const html = marked(execution.result.markdown) as string;
        return (
            <div
                className="prose prose-invert prose-sm max-w-none p-4"
                dangerouslySetInnerHTML={{ __html: html }}
            />
        );
    }

    return null;
}