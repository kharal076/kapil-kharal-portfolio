import React from "react";
import { SectionTitle } from "@/components/atoms/SectionTitle";
import { Divider } from "@/components/atoms/Divider";
import { ExperienceCard } from "@/components/organisms/ExperienceCard";
import { SkillGroup } from "@/components/molecules/SkillGroup";
import { portfolioData } from "@/lib/data";

interface EducationEntry {
  degree: string;
  school: string;
  period: string;
  description: string[];
  tags: string[];
}

const EDUCATION: EducationEntry[] = [
  {
    degree: "B.S. Computer Science",
    school: "UC Berkeley",
    period: "2014 – 2018",
    description: [
      "Focus on Human-Computer Interaction and distributed systems.",
      "Graduated with honors.",
    ],
    tags: ["HCI", "Algorithms", "Systems Design"],
  },
];

export function ResumeSection() {
  const { experience, skills } = portfolioData;

  return (
    <div className="space-y-10 animate-fade-up">
      {/* 01 · Work Experience */}
      <section>
        <SectionTitle number="01" title="Work Experience" />
        <div>
          {experience.map((exp, i) => (
            <ExperienceCard
              key={exp.company}
              role={exp.role}
              company={exp.company}
              period={exp.period}
              description={exp.description}
              tags={exp.tags}
              isLast={i === experience.length - 1}
            />
          ))}
        </div>
      </section>

      <Divider />

      {/* 02 · Education */}
      <section>
        <SectionTitle number="02" title="Education" />
        <div>
          {EDUCATION.map((edu, i) => (
            <ExperienceCard
              key={edu.school}
              role={edu.degree}
              company={edu.school}
              period={edu.period}
              description={edu.description}
              tags={edu.tags}
              isLast={i === EDUCATION.length - 1}
            />
          ))}
        </div>
      </section>

      <Divider />

      {/* 03 · Technical Skills */}
      <section>
        <SectionTitle number="03" title="Technical Skills" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skills.map((group) => (
            <SkillGroup
              key={group.category}
              category={group.category}
              items={group.items}
            />
          ))}
        </div>
      </section>
    </div>
  );
}