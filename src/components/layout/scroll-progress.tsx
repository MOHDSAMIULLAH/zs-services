"use client";

import { useScroll } from "motion/react";
import * as m from "motion/react-m";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <m.div
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-green"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
