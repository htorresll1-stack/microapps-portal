import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

interface GlowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "danger" | "ghost";
  size?: "sm" | "md" | "lg" | "icon";
  glow?: boolean;
}

export function GlowButton({
  children,
  className,
  variant = "primary",
  size = "md",
  glow = true,
  ...props
}: GlowButtonProps) {
  const variants = {
    primary: "bg-primary text-black hover:bg-opacity-90 shadow-[0_0_20px_rgba(212,175,55,0.3)]",
    secondary: "bg-white/5 text-white hover:bg-white/10",
    outline: "border border-white/10 text-white hover:bg-white/5",
    danger: "bg-rose-500/20 text-rose-400 border border-rose-500/30 hover:bg-rose-500/30",
    ghost: "text-white/50 hover:text-white hover:bg-white/5",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5",
    lg: "px-8 py-3.5 text-lg",
    icon: "p-2",
  };

  return (
    <button
      className={cn(
        "relative inline-flex items-center justify-center font-medium transition-all duration-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed active:scale-95",
        sizes[size],
        variants[variant],
        glow && variant === "primary" && "hover:shadow-[0_0_30px_rgba(124,58,237,0.5)]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
