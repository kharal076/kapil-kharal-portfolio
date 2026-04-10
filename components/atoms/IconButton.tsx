import { cn } from "@/lib/utils";

interface IconButtonProps {
  href?: string;
  label?: string;
  size?: "sm" | "md";
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}

export function IconButton({ href, label, size = "md", className, onClick, children }: IconButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-full transition-all duration-200",
    "text-ink-500 hover:text-ink-900 hover:bg-ink-100",
    {
      "w-8 h-8": size === "sm",
      "w-10 h-10": size === "md",
    },
    className
  );

  if (href) {
    return (
      <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} aria-label={label} className={classes}>
      {children}
    </button>
  );
}
