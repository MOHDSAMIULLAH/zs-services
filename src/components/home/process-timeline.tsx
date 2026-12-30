"use client";

import { useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";
import { workProcess } from "@/content/company";

/** The green line fills as the visitor reads down the six steps. */
export function ProcessTimeline() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <div className="relative">
      <span aria-hidden="true" className="absolute top-3 bottom-3 left-[1.4375rem] w-0.5 bg-line" />
      <m.span
        aria-hidden="true"
        className="absolute top-3 bottom-3 left-[1.4375rem] w-0.5 origin-top bg-green"
        style={{ scaleY: progress }}
      />
      <ol ref={listRef}>
        {workProcess.map(({ title, detail }, index) => (
          <li key={title} className="relative pb-10 pl-20 last:bg-white last:pb-0">
            <span
              aria-hidden="true"
              className="subhead absolute top-0 left-0 grid size-12 place-items-center border-2 border-navy bg-white text-lg"
            >
              {index + 1}
            </span>
            <h3 className="subhead pt-2 text-heading">{title}</h3>
            <p className="mt-1.5 max-w-[46ch] text-lead text-slate">{detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
