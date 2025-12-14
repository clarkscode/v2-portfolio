"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";
import { FiArrowRight } from "@react-icons/all-files/fi/FiArrowRight";
import Reveal from "../util/Reveal";
import DotGrid from "./DotGrid";
import { useLenis } from "lenis/react";

const SPRING_OPTIONS = {
  mass: 1.5,
  stiffness: 500,
  damping: 100,
};

const Hero = () => {
  const lenis = useLenis();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xSpring = useSpring(x, SPRING_OPTIONS);
  const ySpring = useSpring(y, SPRING_OPTIONS);

  const transform = useMotionTemplate`translateX(${xSpring}px) translateY(${ySpring}px)`;

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;

    const { height, width } = buttonRef.current.getBoundingClientRect();
    const { offsetX, offsetY } = e.nativeEvent;

    const xPct = offsetX / width;
    const yPct = 1 - offsetY / height;

    const newY = 6 + yPct * 6;
    const newX = 6 + xPct * 6;

    x.set(newX);
    y.set(-newY);
  };

  const handleReset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="text-slat-100 overflow-hidden py-24 md:py-32">
      <div className="relative">
        <div className="pointer-events-none relative z-10">
          <Reveal>
            <h1 className="pointer-events-auto text-4xl sm:text-6xl font-black text-zinc-100 md:text-8xl">
              Hi, I&apos;m Jie clark<span className="text-accent">.</span>
            </h1>
          </Reveal>
          <Reveal>
            <h2 className="pointer-events-auto my-2 text-xl sm:text-2xl text-zinc-300 md:my-4 md:text-4xl">
              I&apos;m a{" "}
              <span className="relative font-semibold text-accent whitespace-nowrap pr-2">
                Full Stack Web Developer
                <svg
                  viewBox="0 0 286 73"
                  fill="none"
                  preserveAspectRatio="none"
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[150%] overflow-visible"
                >
                  <motion.path
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    transition={{
                      duration: 1.25,
                      ease: "easeInOut",
                    }}
                    d="M142.293 1C106.854 16.8908 6.08202 7.17705 1.23654 43.3756C-2.10604 68.3466 29.5633 73.2652 122.688 71.7518C215.814 70.2384 316.298 70.689 275.761 38.0785C230.14 1.37835 97.0503 24.4575 52.9384 1"
                    stroke="#2ae98d"
                    strokeWidth="2"
                  />
                </svg>
              </span>
            </h2>
          </Reveal>
          <Reveal>
            <p className="pointer-events-auto leading-relaxed md:leading-relaxed max-w-xl text-sm text-zinc-300 md:text-base">
              A Full Stack Web Developer with 1 year of hands-on experience
              building modern, high-performance web applications. Focused on
              clean code, performance optimization, and delivering great user
              experiences. Always learning and exploring new technologies.
            </p>
          </Reveal>
          <Reveal>
            <div className="pointer-events-auto mt-4 md:mt-6 h-12 w-44 bg-zinc-950 rounded-md">
              <motion.button
                ref={buttonRef}
                style={{ transform }}
                onClick={() => lenis?.scrollTo("#contact")}
                onMouseMove={handleMove}
                onMouseLeave={handleReset}
                onMouseDown={handleReset}
                className="group flex h-full w-full items-center justify-between rounded-md border-2 border-accent bg-accent px-4 text-base font-semibold text-zinc-900 cursor-pointer"
              >
                <span className="relative overflow-hidden">
                  <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">
                    Contact Me
                  </span>
                  <span className="absolute left-0 top-0 block translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                    Contact Me
                  </span>
                </span>
                <div className="pointer-events-none flex h-5 w-5 overflow-hidden text-xl">
                  <FiArrowRight className="shrink-0 -translate-x-full text-accent-dark transition-transform duration-300 group-hover:translate-x-0" />
                  <FiArrowRight className="shrink-0 -translate-x-full transition-transform duration-300 group-hover:translate-x-0" />
                </div>
              </motion.button>
            </div>
          </Reveal>
        </div>
        <DotGrid />
      </div>
    </section>
  );
};

export default Hero;
