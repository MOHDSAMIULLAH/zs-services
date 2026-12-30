"use client";

import { Pause, Play } from "lucide-react";
import { useState, type ReactNode } from "react";

/** Wraps looping decoration with the pause control that WCAG 2.2.2 asks for. */
export function AmbientMotion({ children }: { readonly children: ReactNode }) {
  const [isPaused, setIsPaused] = useState(false);
  const Icon = isPaused ? Play : Pause;
  return (
    <div data-ambient={isPaused ? "paused" : "running"} className="contents">
      {children}
      <button
        type="button"
        onClick={() => setIsPaused(!isPaused)}
        aria-label={isPaused ? "Play background animation" : "Pause background animation"}
        className="absolute right-[clamp(1.25rem,4vw,3.5rem)] bottom-10 z-10 hidden size-11 place-items-center border border-white/35 text-white transition-colors duration-200 hover:bg-white hover:text-navy md:grid motion-reduce:hidden"
      >
        <Icon aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}
