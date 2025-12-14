"use client";

import { SectionHeader } from "../util/SectionHeader";
import { ExperienceItem } from "./ExperienceItem";

export const Experience = () => {
  return (
    <section id="experience" className="section-wrapper">
      <SectionHeader title="Experience" dir="l" />
      <ExperienceItem
        title="Software Engineer"
        company="Veent Tix"
        location="Cagayan de Oro, Philippines · On-site"
        date="Jun 2025 - Present"
        description={[
          "Contributing to a ticketing and event management platform serving users across Southeast Asia",
          "Developing frontend features using SvelteKit, TypeScript, and Payload CMS for content management",
          "Assisting senior developers with backend services including Docker, Redis, BullMQ, and payment integrations",
          "Testing and validating features implementation to ensure quality and functionality",
          "Collaborating with the team to deliver features that enhance the event ticketing experience",
        ]}
        tech={[
          "TypeScript",
          "SvelteKit",
          "Docker",
          "Redis",
          "BullMQ",
          "Payload CMS",
        ]}
      />
      <ExperienceItem
        title="Frontend Developer Intern"
        company="Veent Tix"
        location="Cagayan de Oro, Philippines · On-site"
        date="Jan 2025 - May 2025"
        description={[
          "Developed the Veent Tix landing page while collaborating closely with fellow OJT trainees",
          "Learned SvelteKit under senior developer mentorship while improving product UX and performance",
          "Introduced Agile practices including daily stand-ups and iterative feedback sessions",
        ]}
        tech={["JavaScript", "SvelteKit", "HTML", "CSS"]}
      />
      <ExperienceItem
        title="Quality Assurance Specialist"
        company="Remotasks · Freelance"
        location="Philippines"
        date="Dec 2020 - Aug 2021"
        description={[
          "Performed quality assurance tasks to ensure data accuracy and consistency",
          "Reviewed and validated content according to project guidelines",
          "Maintained high standards of quality while meeting project deadlines",
        ]}
        tech={["Quality Assurance", "Data Validation", "Attention to Detail"]}
      />
    </section>
  );
};
