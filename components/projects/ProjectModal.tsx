"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { AiFillGithub } from "@react-icons/all-files/ai/AiFillGithub";
import { FiExternalLink } from "@react-icons/all-files/fi/FiExternalLink";
import { MdClose } from "@react-icons/all-files/md/MdClose";
import { useLenis } from "lenis/react";

interface Props {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  title: string;
  imgSrc: string;
  code: string;
  projectLink: string;
  tech: string[];
  modalContent: React.ReactNode;
}

export const ProjectModal = ({
  modalContent,
  projectLink,
  setIsOpen,
  imgSrc,
  isOpen,
  title,
  code,
  tech,
}: Props) => {
  const [mounted, setMounted] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const body = document.querySelector("body");

    if (isOpen) {
      body!.style.overflowY = "hidden";
      lenis?.stop();
    } else {
      body!.style.overflowY = "scroll";
      lenis?.start();
    }
  }, [isOpen, lenis]);

  const content = (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 px-4 py-12 bg-zinc-950/50 backdrop-blur overflow-y-scroll flex justify-center cursor-pointer"
      onClick={() => setIsOpen(false)}
    >
      <button className="absolute top-4 md:top-6 text-xl right-4">
        <MdClose />
      </button>

      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl h-fit rounded-lg overflow-hidden bg-zinc-900 shadow-lg cursor-auto"
      >
        <Image
          className="w-full h-auto"
          src={imgSrc}
          alt={`An image of the ${title} project.`}
          width={672}
          height={378}
          quality={80}
        />
        <div className="p-8">
          <h3 className="text-3xl font-bold mb-2">{title}</h3>
          <div className="flex flex-wrap gap-2 text-sm text-accent">
            {tech.join(" | ")}
          </div>

          <div className="space-y-4 my-6 leading-relaxed text-sm text-zinc-300">
            {modalContent}
          </div>

          <div>
            <p className="font-bold mb-2 text-xl">
              Project Links<span className="text-accent">.</span>
            </p>
            <div className="flex items-center gap-4 text-sm">
              <Link
                target="_blank"
                rel="nofollow"
                className="text-zinc-300 hover:text-accent transition-colors flex items-center gap-1"
                href={code}
              >
                <AiFillGithub /> Source Code
              </Link>
              <Link
                target="_blank"
                rel="nofollow"
                className="text-zinc-300 hover:text-accent transition-colors flex items-center gap-1"
                href={projectLink}
              >
                <FiExternalLink /> Live Project
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );

  if (!isOpen || !mounted) return null;

  return createPortal(content, document.body);
};
