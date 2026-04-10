import { cn } from "@/lib/utils";
import Image from "next/image";

interface AvatarProps {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: "sm" | "md" | "lg" | "xl" ;
  className?: string;
  ring?: boolean;
}

const sizeMap = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-16 h-16 text-base",
  xl: "w-32 h-32 text-2xl",
};

export function Avatar({ src, alt = "", fallback, size = "md", className, ring }: AvatarProps) {
  return (
    <div
      className={cn(
        "relative rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 ",
        sizeMap[size],
        ring && "ring-4 ring-cream ring-offset-2 ring-offset-ink-900",
        className
      )}
    >
      {src ? (
        <Image src={src} alt={alt} fill className="object-cover " />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-gold/40 to-ink-300 flex items-center justify-center font-display font-bold text-ink-900 ">
          {fallback}
        </div>
      )}
    </div>
  );
}
