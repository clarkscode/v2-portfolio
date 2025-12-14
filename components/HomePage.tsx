"use client";

import dynamic from "next/dynamic";
import { SideBar } from "./nav/SideBar";
import { Header } from "./nav/Header";
import Hero from "./hero/Hero";

const About = dynamic(() => import("./about/About").then((mod) => mod.About), {
  loading: () => <div className="h-96" />,
});
const Projects = dynamic(
  () => import("./projects/Projects").then((mod) => mod.Projects),
  { loading: () => <div className="h-96" /> }
);
const Experience = dynamic(
  () => import("./experience/Experience").then((mod) => mod.Experience),
  { loading: () => <div className="h-96" /> }
);
const Contact = dynamic(
  () => import("./contact/Contact").then((mod) => mod.Contact),
  { loading: () => <div className="h-96" /> }
);

export const HomePage = () => {
  return (
    <div className="flex">
      <SideBar />
      <main className="flex-1">
        <Header />
        <div className="mx-auto max-w-5xl px-4 md:px-8 space-y-32 pb-24">
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Contact />
        </div>
      </main>
    </div>
  );
};
