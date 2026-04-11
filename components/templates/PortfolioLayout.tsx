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
      {/* background texture */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-12">
        
        {/* 🔥 RESPONSIVE LAYOUT */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">

          {/* Sidebar */}
          <aside className="w-full lg:w-[320px] shrink-0">
            <Sidebar />
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            
            <div className="bg-white border border-ink-200 rounded-2xl sm:rounded-3xl shadow-xl shadow-ink-900/5 min-h-[70vh] flex flex-col">

              {/* Navigation (scrollable on mobile) */}
              <div className="px-4 sm:px-6 lg:px-8 pt-6">
                <div className="overflow-x-auto scrollbar-hide">
                  <div className="min-w-max flex justify-start lg:justify-center pb-4">
                    <Navigation
                      activeTab={activeTab}
                      onTabChange={setActiveTab}
                    />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="border-t border-ink-100 p-4 sm:p-6 lg:p-8 flex-1">
                <div key={activeTab} className="w-full">
                  {tabContent[activeTab]}
                </div>
              </div>

            </div>
          </main>
        </div>
      </div>
    </div>
  );
}