"use client";

import { SectionHeader } from "../util/SectionHeader";
import { Stats } from "./Stats";
import Reveal from "../util/Reveal";
import { MyLinks } from "../nav/Header";
import { AiOutlineArrowRight } from "@react-icons/all-files/ai/AiOutlineArrowRight";

export const About = () => {
  return (
    <section id="about" className="section-wrapper">
      <SectionHeader title="About" dir="l" />
      <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-8">
        <div className="space-y-4">
          <Reveal>
            <p className="leading-relaxed text-zinc-300">
              <span className="bg-accent text-zinc-900 py-2 px-3 rounded font-bold mr-1 float-left text-2xl font-satoshi">
                H
              </span>
              ey! I&apos;m Jie clark M. Terec, a Full-Stack Web Developer from
              the Philippines specializing in building performant web
              applications. Experienced in React, Svelte/SvelteKit, and
              TypeScript for frontend development, with backend proficiency in
              Django, PostgreSQL, and Redis (BullMQ, ioredis).
            </p>
          </Reveal>
          <Reveal>
            <p className="leading-relaxed text-zinc-300">
              Skilled in modern tooling including Docker, Playwright for
              testing, and n8n for automation. Comfortable leveraging AI tools
              like Claude for accelerated development workflows. Currently
              exploring Shopify development. My daily tech stack focuses on
              SvelteKit, Payload CMS, PostgreSQL, TypeScript, and Tailwind CSS
              from my past work experience.
            </p>
          </Reveal>
          <Reveal>
            <p className="leading-relaxed text-zinc-300">
              I&apos;m passionate about learning and always open to feedback
              from fellow developers. I thrive in collaborative environments
              where teamwork drives success. I actively adapt to and utilize AI
              tools to enhance productivity and deliver better solutions.
            </p>
          </Reveal>
          <Reveal>
            <p className="leading-relaxed text-zinc-300">
              Always eager to tackle new challenges and expand my technical
              horizons. If you&apos;re interested in working together, feel free
              to reach out!
            </p>
          </Reveal>
          <Reveal>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4 text-sm text-indigo-300">
                <span>My links</span>
                <AiOutlineArrowRight />
              </div>
              <MyLinks />
            </div>
          </Reveal>
        </div>
        <Stats />
      </div>
    </section>
  );
};
