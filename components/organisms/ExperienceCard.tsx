import { Badge } from "@/components/atoms/Badge";
import { cn } from "@/lib/utils";

interface ExperienceCardProps {
  role: string;
  company: string;
  period: string;
  description: string[];
  tags: string[];
  isLast?: boolean;
}


export function ExperienceCard({ role, company, period, description, tags, isLast }: ExperienceCardProps) {
  return (
    <div className="relative flex gap-5">
      <div className="flex flex-col items-center">
        <div className="w-2.5 h-2.5 rounded-full bg-gold mt-1.5 flex-shrink-0 ring-4 ring-gold/10" />
        {!isLast && <div className="w-px flex-1 bg-gradient-to-b from-gold/30 to-transparent mt-1" />}
      </div>
      <div className={cn("pb-8 flex-1 min-w-0", isLast && "pb-0")}>
        <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
          <div>
            <h3 className="font-display text-lg font-bold text-ink-900 leading-tight">{role}</h3>
            <p className="text-sm font-body text-gold font-semibold">{company}</p>
          </div>
          <span className="text-xs font-mono text-ink-400 bg-ink-50 border border-ink-100 px-2.5 py-1 rounded-full flex-shrink-0">
            {period}
          </span>
        </div>
        <ul className="mt-2 mb-3 space-y-1">
          {description.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-ink-500 font-body leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <Badge key={tag} variant="ghost" size="sm">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}