"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, LogIn } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { useTranslation } from "@/hooks/useTranslation";

export default function LoginPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });

      if (error) throw error;

      showToast(t("Welcome back!", "¡Bienvenido de nuevo!"), "success");
      router.push("/");
      router.refresh();
    } catch (error: any) {
      showToast(error.message || t("Invalid credentials", "Credenciales inválidas"), "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold tracking-tight text-white">
          {t("Welcome Back", "Bienvenido")}
        </h1>
        <p className="text-white/40 text-sm">
          {t("Enter your credentials to access your portal", "Ingresa tus credenciales para acceder")}
        </p>
      </div>

      <GlassCard className="space-y-6 !p-8 border-white/10 bg-white/5">
        <form onSubmit={handleLogin} className="space-y-5">
          <Input
            label={t("Email Address", "Correo Electrónico")}
            type="email"
            placeholder="admin@microapps.com"
            required
            icon={<Mail className="w-4 h-4" />}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <div className="space-y-1">
            <Input
              label={t("Password", "Contraseña")}
              type="password"
              placeholder="••••••••"
              required
              icon={<Lock className="w-4 h-4" />}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
            <div className="flex justify-end">
              <Link
                href="/forgot-password"
                className="text-xs text-primary hover:text-white transition-colors"
              >
                {t("Forgot password?", "¿Olvidaste tu contraseña?")}
              </Link>
            </div>
          </div>

          <GlowButton type="submit" className="w-full" disabled={loading}>
            {loading ? t("Signing in...", "Iniciando sesión...") : t("Sign In", "Iniciar Sesión")}
            <LogIn className="w-4 h-4 ml-2" />
          </GlowButton>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-white/5"></span>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-transparent px-2 text-white/20">
              {t("Or continue with", "O continúa con")}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <GlowButton variant="secondary" size="sm" type="button" className="w-full">
            <Mail className="w-4 h-4 mr-2" />
            GitHub
          </GlowButton>
          <GlowButton variant="secondary" size="sm" type="button" className="w-full text-xs">
            <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M12.48 10.92v3.28h7.84c-.24 1.84-2 5.32-7.84 5.32-5.08 0-9.2-4.2-9.2-9.36s4.12-9.36 9.2-9.36c2.88 0 4.8 1.2 5.88 2.28l2.6-2.52C19.24 1.92 16.16 0 12.48 0 5.64 0 0 5.64 0 12.48s5.64 12.48 12.48 12.48c7.12 0 11.84-5 11.84-12.08 0-.8-.12-1.44-.24-2.08h-11.6z"
              />
            </svg>
            Google
          </GlowButton>
        </div>
      </GlassCard>

      <p className="text-center text-sm text-white/40">
        {t("Don't have an account?", "¿No tienes cuenta?")}{" "}
        <Link href="/signup" className="text-primary hover:text-white font-medium transition-colors">
          {t("Sign up for free", "Regístrate gratis")}
        </Link>
      </p>
    </div>
  );
}
