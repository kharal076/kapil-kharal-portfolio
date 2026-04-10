import { Badge } from "@/components/atoms/Badge";

interface SkillGroupProps {
  category: string;
  items: string[];
}

export function SkillGroup({ category, items }: SkillGroupProps) {
  return (
    <div className="space-y-3">
      <p className="text-[12px] font-mono uppercase tracking-[0.2em] text-gold font-semibold">
        {category}
      </p>
      <div className="flex flex-wrap gap-2 ">
        {items.map((item) => (
          <Badge key={item} variant="outline">
            {item}
          </Badge>
        ))}
      </div>
    </div>
  );
}
