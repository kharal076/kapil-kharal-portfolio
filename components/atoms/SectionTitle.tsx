import { cn } from "@/lib/utils";

interface SectionTitleProps {
  number?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionTitle({ number, title, subtitle, align = "left", className }: SectionTitleProps) {
  return (
    <div className={cn("mb-10", align === "center" && "text-center", className)}>
      {number && (
        <span className="font-mono text-xs tracking-[0.3em] uppercase text-gold mb-2 block">
          {number}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-4xl font-bold text-ink-900 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-ink-400 font-body text-base max-w-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
