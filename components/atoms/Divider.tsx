import { cn } from "@/lib/utils";

interface DividerProps {
  label?: string;
  className?: string;
  variant?: "default" | "gold";
}

export function Divider({ label, className, variant = "default" }: DividerProps) {
  if (label) {
    return (
      <div className={cn("flex items-center gap-4", className)}>
        <div className={cn("flex-1 h-px", variant === "gold" ? "bg-gold/30" : "bg-ink-100")} />
        <span className="text-xs font-mono uppercase tracking-widest text-ink-400">{label}</span>
        <div className={cn("flex-1 h-px", variant === "gold" ? "bg-gold/30" : "bg-ink-100")} />
      </div>
    );
  }
  return (
    <div
      className={cn(
        "w-full h-px",
        variant === "gold" ? "bg-gradient-to-r from-transparent via-gold/40 to-transparent" : "bg-ink-100",
        className
      )}
    />
  );
}
