"use client";

import { useState } from "react";
import { SectionTitle } from "@/components/atoms/SectionTitle";
import { ProjectCard } from "@/components/molecules/ProjectCard";
import Pagination from "@/components/molecules/pagination";
import { portfolioData } from "@/lib/data";

const PROJECTS_PER_PAGE = 4;

export function ProjectsSection() {
  const { projects } = portfolioData;

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(projects.length / PROJECTS_PER_PAGE);

  const startIndex = (currentPage - 1) * PROJECTS_PER_PAGE;
  const currentProjects = projects.slice(
    startIndex,
    startIndex + PROJECTS_PER_PAGE
  );

  return (
    <div className="space-y-10 animate-fade-up">
      <SectionTitle
        number="01"
        title="Selected Work"
        subtitle="A few things I've built that I'm proud of."
      />

      {/* Projects */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {currentProjects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>

      {/* Pagination Component */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}