import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef, ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
  rightIcon?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, icon, rightIcon, ...props }, ref) => {
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label className="text-sm font-medium text-white/50 ml-1">
            {label}
          </label>
        )}
        <div className="relative group">
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-primary transition-colors">
              {icon}
            </div>
          )}
          <input
            className={cn(
              "w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-4 outline-hidden transition-all duration-200",
              "focus:bg-white/[0.08] focus:border-primary focus:ring-4 focus:ring-primary/10",
              "placeholder:text-white/20 text-white",
              icon && "pl-10",
              rightIcon && "pr-10",
              error && "border-accent-pink/50 focus:border-accent-pink focus:ring-accent-pink/10",
              className
            )}
            ref={ref}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30">
              {rightIcon}
            </div>
          )}
        </div>
        {error && (
          <span className="text-xs text-accent-pink/80 ml-1">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
