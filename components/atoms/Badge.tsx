import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "gold" | "outline" | "ghost";
  size?: "sm" | "md";
  className?: string;
}

export function Badge({ children, variant = "default", size = "sm", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-mono font-medium tracking-wide uppercase",
        {
          "bg-ink-100 text-ink-600": variant === "default",
          "bg-gold/15 text-gold-dark border border-gold/30": variant === "gold",
          "border border-ink-200 text-ink-500": variant === "outline",
          "bg-ink-50 text-ink-400": variant === "ghost",
        },
        {
          "text-[10px] px-2.5 py-0.5": size === "sm",
          "text-xs px-3 py-1": size === "md",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
