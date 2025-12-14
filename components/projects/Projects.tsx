"use client";

import { SectionHeader } from "../util/SectionHeader";
import { Project } from "./Project";

export const Projects = () => {
  return (
    <section id="projects" className="section-wrapper">
      <SectionHeader title="Projects" />
      <div className="grid gap-12 grid-cols-1 md:grid-cols-2">
        <Project
          title="FIFA Landing Page"
          imgSrc="/project-imgs/fifa_landing_page.webp"
          code="https://github.com/clarkscode/fifa_landing"
          projectLink="https://www.futsalwwc.com"
          tech={["React", "TypeScript", "Tailwind CSS", "Framer Motion"]}
          description="Official landing page for the FIFA Futsal Women's World Cup Philippines 2025 featuring event information and schedules."
          modalContent={
            <>
              <p>
                Developed the official landing page for the FIFA Futsal Women's
                World Cup 2025 event hosted in the Philippines.
              </p>
              <p>
                Built a responsive, high-performance website featuring event
                information, schedules, and updates using React, TypeScript,
                and Framer Motion for smooth animations.
              </p>
            </>
          }
        />
        <Project
          title="FIFA Merchant Shopify"
          imgSrc="/project-imgs/fifa_merchant_shopify.webp"
          code="https://github.com/clarkscode/fifa_merchant"
          projectLink="https://shop.futsalwwc.com"
          tech={["Shopify", "Liquid", "JavaScript", "CSS"]}
          description="A custom Shopify theme for FIFA merchandise with optimized checkout and product displays."
          modalContent={
            <>
              <p>
                A custom-built Shopify store for FIFA merchandise featuring a
                unique design and optimized user experience.
              </p>
              <p>
                Includes custom product pages, cart functionality, and seamless
                checkout process.
              </p>
            </>
          }
        />
        <Project
          title="Communitask"
          imgSrc="/project-imgs/communitask.webp"
          code="https://github.com/clarkscode/communitask"
          projectLink="https://communitask.vercel.app"
          tech={["Next.js", "Tailwind CSS", "Hygraph"]}
          description="A web platform connecting users with mentorship services and skill-enhancing tasks."
          modalContent={
            <>
              <p>
                Developed CommuniTask, a web platform using Next.js and Hygraph,
                designed to connect users with mentorship services and
                skill-enhancing tasks.
              </p>
              <p>
                The platform features a clean, intuitive interface that makes
                finding mentors and tasks easy and accessible.
              </p>
            </>
          }
        />
        <Project
          title="PlaymakersHub"
          imgSrc="/project-imgs/playmakershub.webp"
          code="https://github.com/clarkscode/playmakershub_final"
          projectLink="https://www.playmakershub.org"
          tech={["React", "Supabase", "Tailwind CSS", "Tidio", "reCAPTCHA"]}
          description="A platform for sports enthusiasts to connect, organize games, and find players in their area."
          modalContent={
            <>
              <p>
                PlaymakersHub connects local sports enthusiasts, making it easy
                to organize pickup games and find teammates.
              </p>
              <p>
                Features include real-time chat, location-based matching, and
                game scheduling with automatic reminders.
              </p>
            </>
          }
        />
        <Project
          title="JunkFree"
          imgSrc="/project-imgs/junkfree.webp"
          code="https://github.com/ProjJunkFree/JunkFreeWeb"
          projectLink="https://junkfree.netlify.app"
          tech={["Next.js", "Tailwind", "Django REST", "SQLite", "PythonAnywhere"]}
          description="An AI-powered app that helps users identify and reduce junk food consumption with personalized recommendations."
          modalContent={
            <>
              <p>
                JunkFree uses AI to analyze eating habits and provide
                personalized recommendations for healthier alternatives.
              </p>
              <p>
                The app tracks nutrition, suggests meal plans, and gamifies
                healthy eating to keep users motivated.
              </p>
            </>
          }
        />
        <Project
          title="Facebook Clone"
          imgSrc="/project-imgs/facebook_clone.webp"
          code="https://github.com/Web-Systems-and-Technolgies/facebook"
          projectLink="https://clarkbook.netlify.app"
          tech={["HTML", "Tailwind CSS"]}
          description="A static Facebook UI clone built with Tailwind CSS. A college project I dedicated significant time to, crafted entirely without AI."
          modalContent={
            <>
              <p>
                A detailed Facebook UI clone that replicates the look and feel
                of the social media platform using pure HTML and Tailwind CSS.
              </p>
              <p>
                This was a college project where I invested significant time and
                effort to recreate the Facebook interface from scratch, built
                entirely without AI assistance.
              </p>
            </>
          }
        />
        <Project
          title="Larvauction API"
          imgSrc="/project-imgs/larvauction_api.webp"
          code="https://github.com/orgs/Project-Larva-SIA/repositories"
          projectLink="https://larvauction.netlify.app"
          tech={["Laravel", "Lumen", "PHP", "MySQL", "REST API"]}
          description="A robust auction platform built with Laravel and Lumen featuring real-time bidding and secure transactions."
          modalContent={
            <>
              <p>
                A comprehensive REST API for an auction platform built with
                Laravel, featuring secure authentication and real-time bidding.
              </p>
              <p>
                Includes user management, item listings, bid tracking, and
                payment integration.
              </p>
            </>
          }
        />
        <Project
          title="Pig Dice Game"
          imgSrc="/project-imgs/pig_dice.webp"
          code="https://github.com/clarkscode/Pig-Game"
          projectLink="https://piggamex.vercel.app"
          tech={["JavaScript", "HTML", "CSS", "DOM"]}
          description="A classic Pig dice game with smooth animations and multiplayer support."
          modalContent={
            <>
              <p>
                A fun implementation of the classic Pig dice game with clean UI
                and smooth dice rolling animations.
              </p>
              <p>
                Features two-player mode, score tracking, and responsive design
                for mobile play.
              </p>
            </>
          }
        />
      </div>
    </section>
  );
};
