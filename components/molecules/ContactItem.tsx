import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface ContactItemProps {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  className?: string;
}

export function ContactItem({ icon: Icon, label, value, href, className }: ContactItemProps) {
  const content = (
    <div className={cn("flex items-center gap-3 group", className)}>
      <div className="w-9 h-9 rounded-xl bg-ink-50 border border-ink-100 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/10 group-hover:border-gold/30 transition-colors duration-200">
        <Icon size={15} className="text-ink-400 group-hover:text-gold transition-colors duration-200" />
      </div>
      <div>
        <p className="text-[10px] font-mono uppercase tracking-widest text-ink-400">{label}</p>
        <p className="text-sm font-body text-ink-700 font-medium leading-tight">{value}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block hover:no-underline">
        {content}
      </a>
    );
  }

  return content;
}
