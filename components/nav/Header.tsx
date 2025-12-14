"use client";

import Link from "next/link";
import { SiCodepen } from "@react-icons/all-files/si/SiCodepen";
import { SiGithub } from "@react-icons/all-files/si/SiGithub";
import { SiLinkedin } from "@react-icons/all-files/si/SiLinkedin";
import { FiSend } from "@react-icons/all-files/fi/FiSend";
import { SiTwitter } from "@react-icons/all-files/si/SiTwitter";

export const Header = () => {
  return (
    <header className="h-[72px] px-4 flex items-center justify-between sticky top-0 z-20 bg-zinc-900/50 backdrop-blur-md">
      <MyLinks />
      <button
        onClick={() => window.open("/resume.pdf")}
        className="px-4 py-2 rounded-full flex items-center gap-2 text-zinc-300 bg-zinc-800 shadow-[-5px_-5px_10px_rgba(255,_255,_255,_0.1),_5px_5px_10px_rgba(0,_0,_0,_0.4)] transition-all hover:shadow-[-1px_-1px_5px_rgba(255,_255,_255,_0.1),_1px_1px_5px_rgba(0,_0,_0,_0.5),inset_-2px_-2px_5px_rgba(255,_255,_255,_0.1),inset_2px_2px_4px_rgba(0,_0,_0,_0.4)] hover:text-accent active:shadow-[inset_-2px_-2px_5px_rgba(255,_255,_255,_0.1),inset_2px_2px_4px_rgba(0,_0,_0,_0.4)] active:scale-95 active:text-accent cursor-pointer touch-manipulation"
      >
        <FiSend />
        <span>My Resume</span>
      </button>
    </header>
  );
};

export const MyLinks = () => (
  <div className="flex items-center text-lg gap-4">
    <Link
      className="text-zinc-300 hover:text-accent transition-colors"
      href="https://www.linkedin.com/in/jieclarkterec/"
      target="_blank"
      rel="nofollow"
    >
      <SiLinkedin />
    </Link>
    <Link
      className="text-zinc-300 hover:text-accent transition-colors"
      href="https://github.com/clarkscode"
      target="_blank"
      rel="nofollow"
    >
      <SiGithub />
    </Link>
    <Link
      className="text-zinc-300 hover:text-accent transition-colors"
      href="https://x.com/JieTerec7909"
      target="_blank"
      rel="nofollow"
    >
      <SiTwitter />
    </Link>
    <Link
      className="text-zinc-300 hover:text-accent transition-colors"
      href="https://codepen.io/clarkjie"
      target="_blank"
      rel="nofollow"
    >
      <SiCodepen />
    </Link>
  </div>
);
