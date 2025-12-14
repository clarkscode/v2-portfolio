"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

interface Props {
  children: React.ReactNode;
}

export const LenisProvider = ({ children }: Props) => {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
      }}
    >
      {children}
    </ReactLenis>
  );
};
