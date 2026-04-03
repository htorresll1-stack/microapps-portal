"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, UserPlus, ArrowLeft, User } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { useTranslation } from "@/hooks/useTranslation";

export default function SignupPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ 
    firstName: "", 
    lastName: "", 
    email: "", 
    password: "" 
  });

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            first_name: formData.firstName,
            last_name: formData.lastName,
          }
        }
      });

      if (error) throw error;

      showToast(t("Registration successful! Check your email for verification.", "¡Registro exitoso! Revisa tu correo para verificar tu cuenta."), "success");
      router.push("/login");
    } catch (error: any) {
      showToast(error.message || t("Error during registration", "Error durante el registro"), "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold tracking-tight text-white">
          {t("Create Account", "Crear Cuenta")}
        </h1>
        <p className="text-white/40 text-sm">
          {t("Join our premium ecosystem today", "Únete hoy a nuestro ecosistema premium")}
        </p>
      </div>

      <GlassCard className="space-y-6 !p-8 border-white/10 bg-white/5">
        <form onSubmit={handleSignup} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label={t("First Name", "Nombre")}
              placeholder={t("John", "Juan")}
              required
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            />
            <Input
              label={t("Last Name", "Apellido")}
              placeholder={t("Doe", "Pérez")}
              required
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            />
          </div>
          
          <Input
            label={t("Email Address", "Correo Electrónico")}
            type="email"
            placeholder="admin@microapps.com"
            required
            icon={<Mail className="w-4 h-4" />}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          
          <Input
            label={t("Password", "Contraseña")}
            type="password"
            placeholder="••••••••"
            required
            icon={<Lock className="w-4 h-4" />}
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />

          <GlowButton type="submit" className="w-full" disabled={loading}>
            {loading ? t("Creating Account...", "Creando Cuenta...") : t("Create Account", "Crear Cuenta")}
            <UserPlus className="w-4 h-4 ml-2" />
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
