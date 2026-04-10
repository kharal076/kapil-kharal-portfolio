import { SectionTitle } from "@/components/atoms/SectionTitle";
import { Divider } from "@/components/atoms/Divider";
import { SkillGroup } from "@/components/molecules/SkillGroup";
import { TestimonialSlider } from "@/components/molecules/TestimonialCard";
import { portfolioData } from "@/lib/data";



export function AboutSection() {
  const { personal, skills, testimonials } = portfolioData;

  const stats = [
    { label: "Years Experience", value: "7+" },
    { label: "Projects Shipped", value: "40+" },
    { label: "Happy Clients", value: "30+" },
    { label: "Open Source Stars", value: "3K+" },
  ];

  return (
    <div className="space-y-10 animate-fade-up">
      {/* Bio */}
      <section>
        <SectionTitle number="01" title="About Me" />
        <p className="text-base text-ink-500 font-body leading-loose">
          {personal.bio}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-cream rounded-2xl p-4 text-center border border-ink-100">
              <p className="font-display text-3xl font-bold text-ink-900">{stat.value}</p>
              <p className="text-xs font-mono text-ink-400 mt-1 uppercase tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* Skills */}
      <section>
        <SectionTitle number="02" title="Skills & Tools" subtitle="Technologies I work with daily." />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skills.map((group) => (
            <SkillGroup key={group.category} category={group.category} items={group.items} />
          ))}
        </div>
      </section>

      <Divider />

      {/* Testimonials */}
      <section>
        <SectionTitle number="03" title="What People Say" />
        
      <TestimonialSlider testimonials={testimonials} autoPlayInterval={4000} />
      </section>
    </div>
  );
}
