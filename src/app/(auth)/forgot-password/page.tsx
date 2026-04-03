"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, ArrowLeft, Send } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { useTranslation } from "@/hooks/useTranslation";

export default function ForgotPasswordPage() {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
      });

      if (error) throw error;

      showToast(t("Reset instructions sent to your email!", "¡Instrucciones de restablecimiento enviadas a tu correo!"), "success");
    } catch (error: any) {
      showToast(error.message || t("Error sending email", "Error enviando correo"), "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold tracking-tight text-white">
          {t("Reset Password", "Restablecer")}
        </h1>
        <p className="text-white/40 text-sm">
          {t("Enter your email to receive a reset link", "Ingresa tu correo para recibir un enlace")}
        </p>
      </div>

      <GlassCard className="space-y-6 !p-8 border-white/10 bg-white/5">
        <form onSubmit={handleReset} className="space-y-5">
          <Input
            label={t("Email Address", "Correo Electrónico")}
            type="email"
            placeholder="admin@microapps.com"
            required
            icon={<Mail className="w-4 h-4" />}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <GlowButton type="submit" className="w-full" disabled={loading}>
            {loading ? t("Sending...", "Enviando...") : t("Send Link", "Enviar Enlace")}
            <Send className="w-4 h-4 ml-2" />
          </GlowButton>
        </form>
      </GlassCard>

      <div className="flex flex-col items-center gap-4">
        <Link href="/login" className="flex items-center text-sm text-white/40 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t("Back to Login", "Volver al Inicio")}
        </Link>
      </div>
    </div>
  );
}
