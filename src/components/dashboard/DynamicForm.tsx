"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { ChevronDown } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface FormFieldSchema {
  id?: string;
  name?: string;
  type: "text" | "textarea" | "select" | "toggle";
  label_es: string;
  label_en: string;
  placeholder_es?: string;
  placeholder_en?: string;
  options_es?: string[];
  options_en?: string[];
  required?: boolean;
}

interface DynamicFormProps {
  schema: FormFieldSchema[];
  onSubmit: (values: Record<string, string>) => void;
  initialValues?: Record<string, string>;
  isLoading?: boolean;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function DynamicForm({
  schema,
  onSubmit,
  initialValues,
  isLoading = false,
}: DynamicFormProps) {
  const { language } = useTranslation();
  const [values, setValues] = useState<Record<string, string>>({});

  // Initialize form with default values from schema
  useEffect(() => {
    const defaults: Record<string, string> = {};
    schema.forEach((field) => {
      const key = field.id ?? field.name ?? "";
      if (!key) return;
      if (field.type === "toggle") {
        defaults[key] = "false";
      } else if (field.type === "select" && field.options_es?.length) {
        defaults[key] = field.options_es[0];
      } else {
        defaults[key] = "";
      }
    });
    // Default response language to Spanish
    defaults["responseLanguage"] = "es";
    setValues(defaults);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [schema]);

  // Apply autofill preset — spread initialValues LAST to correctly overwrite state
  useEffect(() => {
    if (!initialValues) return;
    setValues((prev) => ({ ...prev, ...initialValues }));
  }, [initialValues]);

  const handleChange = (key: string, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {schema.map((field) => {
        const key = field.id ?? field.name ?? "";
        if (!key) return null;
        const label =
          language === "en" ? field.label_en : field.label_es;
        const placeholder =
          language === "en"
            ? (field.placeholder_en ?? "")
            : (field.placeholder_es ?? "");

        return (
          <div key={key} className="space-y-1.5">
            <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider">
              {label}
            </label>

            {field.type === "textarea" && (
              <textarea
                id={key}
                value={values[key] ?? ""}
                onChange={(e) => handleChange(key, e.target.value)}
                placeholder={placeholder}
                required={field.required}
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all resize-none custom-scrollbar"
              />
            )}

            {field.type === "text" && (
              <input
                id={key}
                type="text"
                value={values[key] ?? ""}
                onChange={(e) => handleChange(key, e.target.value)}
                placeholder={placeholder}
                required={field.required}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
              />
            )}

            {field.type === "select" && (
              <div className="relative">
                <select
                  id={key}
                  value={values[key] ?? ""}
                  onChange={(e) => handleChange(key, e.target.value)}
                  required={field.required}
                  className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all cursor-pointer"
                >
                  {(field.options_es ?? []).map((optEs, i) => {
                    const optLabel =
                      language === "en"
                        ? (field.options_en?.[i] ?? optEs)
                        : optEs;
                    return (
                      <option
                        key={optEs}
                        value={optEs}
                        className="bg-base-200 text-white"
                      >
                        {optLabel}
                      </option>
                    );
                  })}
                </select>
                <ChevronDown
                  size={16}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none"
                />
              </div>
            )}

            {field.type === "toggle" && (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    handleChange(
                      key,
                      values[key] === "true" ? "false" : "true"
                    )
                  }
                  className={`relative w-12 h-6 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/40 ${
                    values[key] === "true"
                      ? "bg-primary shadow-[0_0_12px_rgba(212,175,55,0.4)]"
                      : "bg-white/10"
                  }`}
                >
                  <span
                    className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-300 ${
                      values[key] === "true" ? "left-7" : "left-1"
                    }`}
                  />
                </button>
                <span className="text-sm text-white/60">
                  {values[key] === "true"
                    ? language === "en"
                      ? "Enabled"
                      : "Activado"
                    : language === "en"
                      ? "Disabled"
                      : "Desactivado"}
                </span>
              </div>
            )}
          </div>
        );
      })}

      {/* Response Language Radio Group */}
      <div className="space-y-1.5 pt-2 border-t border-white/5">
        <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider">
          {language === "en" ? "Response Language" : "Idioma de Respuesta"}
        </label>
        <div className="flex gap-3">
          {[
            { value: "es", labelEn: "Spanish", labelEs: "Español" },
            { value: "en", labelEn: "English", labelEs: "English" },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => handleChange("responseLanguage", opt.value)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all duration-200 ${
                values["responseLanguage"] === opt.value
                  ? "bg-primary/20 border-primary text-primary"
                  : "bg-white/5 border-white/10 text-white/50 hover:border-white/30 hover:text-white/80"
              }`}
            >
              <span
                className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center transition-all ${
                  values["responseLanguage"] === opt.value
                    ? "border-primary"
                    : "border-white/30"
                }`}
              >
                {values["responseLanguage"] === opt.value && (
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                )}
              </span>
              {language === "en" ? opt.labelEn : opt.labelEs}
            </button>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full mt-2 py-3 px-6 rounded-xl font-semibold text-sm bg-linear-to-r from-primary to-amber-500 text-black hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:scale-[1.02] active:scale-[0.98]"
      >
        {isLoading
          ? language === "en"
            ? "Generating..."
            : "Generando..."
          : language === "en"
            ? "Generate"
            : "Generar"}
      </button>
    </form>
  );
}
