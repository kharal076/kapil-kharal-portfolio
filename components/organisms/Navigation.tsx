"use client";
import { NavTab } from "@/components/molecules/NavTab";

export type TabId = "about" | "resume" | "projects" | "contact";

const TABS: { id: TabId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "resume", label: "Resume" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

interface NavigationProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <nav className="flex items-center gap-1 bg-ink-50 border border-ink-100 rounded-full p-1 w-fit">
      {TABS.map((tab) => (
        <NavTab
          key={tab.id}
          label={tab.label}
          isActive={activeTab === tab.id}
          onClick={() => onTabChange(tab.id)}
        />
      ))}
    </nav>
  );
}
