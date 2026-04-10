import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "gold";
  size?: "sm" | "md" | "lg";
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  href?: string;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  icon: Icon,
  iconPosition = "left",
  href,
  children,
  className,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-body font-medium rounded-full transition-all duration-200 cursor-pointer select-none",
    {
      "bg-ink-900 text-cream hover:bg-ink-700 shadow-lg shadow-ink-900/20 hover:shadow-xl hover:shadow-ink-900/30 hover:-translate-y-0.5 active:translate-y-0":
        variant === "primary",
      "bg-cream text-ink-800 border border-ink-200 hover:border-ink-400 hover:bg-white hover:-translate-y-0.5 active:translate-y-0":
        variant === "secondary",
      "text-ink-600 hover:text-ink-900 hover:bg-ink-50": variant === "ghost",
      "bg-gold text-ink-900 hover:bg-gold-light shadow-lg shadow-gold/30 hover:-translate-y-0.5 active:translate-y-0":
        variant === "gold",
    },
    {
      "text-xs px-4 py-2": size === "sm",
      "text-sm px-6 py-3": size === "md",
      "text-base px-8 py-4": size === "lg",
    },
    className
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {Icon && iconPosition === "left" && <Icon size={size === "sm" ? 14 : 16} />}
        {children}
        {Icon && iconPosition === "right" && <Icon size={size === "sm" ? 14 : 16} />}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {Icon && iconPosition === "left" && <Icon size={size === "sm" ? 14 : 16} />}
      {children}
      {Icon && iconPosition === "right" && <Icon size={size === "sm" ? 14 : 16} />}
    </button>
  );
}
