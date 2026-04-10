import Image from "next/image";
import { Badge } from "@/components/atoms/Badge";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";


interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  tech: string[];
  link: string;
  color: string;
  image: string; 
}

export function ProjectCard({
  title,
  category,
  description,
  tech,
  link,
  color,
  image,
}: ProjectCardProps) {
  return (
    <a
      href={link}
      className="group block relative overflow-hidden rounded-2xl border border-ink-100 bg-white hover:border-ink-300 hover:shadow-xl hover:shadow-ink-900/5 transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative h-40 w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Gradient overlay */}
      <div className={cn("h-2 w-full bg-gradient-to-r", color)} />

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-ink-400 mb-1">
              {category}
            </p>
            <h3 className="font-display text-xl font-bold text-ink-900 group-hover:text-ink-700 transition-colors">
              {title}
            </h3>
          </div>

          <div className="w-8 h-8 rounded-full border border-ink-100 flex items-center justify-center text-ink-400 group-hover:bg-ink-900 group-hover:text-cream group-hover:border-ink-900 transition-all duration-200 flex-shrink-0">
            <ArrowUpRight size={14} />
          </div>
        </div>

        <p className="text-sm text-ink-500 leading-relaxed mb-4">
          {description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {tech.map((t) => (
            <Badge key={t} variant="outline" size="sm">
              {t}
            </Badge>
          ))}
        </div>
      </div>
    </a>
  );
}