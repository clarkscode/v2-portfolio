"use client";

import { useEffect } from "react";

const messages = [
  "Come back! I miss you",
  "Hey, don't leave me!",
  "I'm lonely here...",
  "Was it something I said?",
  "Please come back!",
];

export const TabTitleProvider = () => {
  useEffect(() => {
    const originalTitle = document.title;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        document.title = `${randomMessage}`;
      } else {
        document.title = originalTitle;
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.title = originalTitle;
    };
  }, []);

  return null;
};
