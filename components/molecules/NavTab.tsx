"use client";
import { cn } from "@/lib/utils";

interface NavTabProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export function NavTab({ label, isActive, onClick }: NavTabProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative px-4 py-2 text-sm font-body font-medium rounded-full transition-all duration-200",
        isActive
          ? "text-ink-900 bg-white shadow-sm border border-ink-100"
          : "text-ink-400 hover:text-ink-700"
      )}
    >
      {label}
    </button>
  );
}
