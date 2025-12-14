"use client";

import { SectionHeader } from "../util/SectionHeader";
import Reveal from "../util/Reveal";
import Link from "next/link";
import { AiFillMail } from "@react-icons/all-files/ai/AiFillMail";

export const Contact = () => {
  return (
    <section id="contact" className="section-wrapper">
      <SectionHeader title="Contact" />
      <div className="max-w-xl mx-auto text-center">
        <Reveal width="w-full">
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Get in touch<span className="text-accent">.</span>
          </h2>
        </Reveal>
        <Reveal width="w-full">
          <p className="text-center my-8 text-zinc-300 leading-relaxed">
            Shoot me an email if you want to connect! You can also find me on{" "}
            <Link
              href="https://www.linkedin.com/in/jieclarkterec/"
              target="_blank"
              className="text-accent hover:underline"
            >
              Linkedin
            </Link>{" "}
            or{" "}
            <Link
              href="https://x.com/JieTerec7909"
              target="_blank"
              className="text-accent hover:underline"
            >
              Twitter
            </Link>{" "}
            if that&apos;s more your speed.
          </p>
        </Reveal>
        <Reveal width="w-full">
          <Link
            href="mailto:jieclarkm@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-zinc-900 font-semibold rounded-lg hover:bg-accent-light transition-colors"
          >
            <AiFillMail className="text-xl" />
            Say Hello
          </Link>
        </Reveal>
      </div>
    </section>
  );
};
