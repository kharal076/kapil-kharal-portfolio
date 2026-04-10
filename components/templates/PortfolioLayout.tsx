"use client";
import { useState } from "react";
import { Sidebar } from "@/components/organisms/Sidebar";
import { Navigation, TabId } from "@/components/organisms/Navigation";
import { AboutSection } from "@/components/organisms/AboutSection";
import { ResumeSection } from "@/components/organisms/ResumeSection";
import { ProjectsSection } from "@/components/organisms/ProjectsSection";
import { ContactSection } from "@/components/organisms/ContactSection";

const tabContent: Record<TabId, React.ReactNode> = {
  about: <AboutSection />,
  resume: <ResumeSection />,
  projects: <ProjectsSection />,
  contact: <ContactSection />,
};

export function PortfolioLayout() {
  const [activeTab, setActiveTab] = useState<TabId>("about");

  return (
    <div className="min-h-screen bg-cream-dark">
      {/* Subtle background texture */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
          {/* Sidebar */}
          <Sidebar />

          {/* Main content */}
          <main className="flex-1 min-w-0 space-y-6">
            {/* Navigation */}
            <div className="bg-white border border-ink-200 rounded-3xl p-6 sm:p-8  shadow-xl shadow-ink-900/5 min-h-[600px]">
            <div className="overflow-x-auto flex justify-center pb-6">
              <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
            </div>

            {/* Content panel */}
            <div className="border-t border-ink-100 p-6">
              {tabContent[activeTab]}
            </div>
            </div>
            
          </main>
        </div>
      </div>
    </div>
  );
}
