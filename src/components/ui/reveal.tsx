"use client";

import type { Variants } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const groupVariants: Variants = {
  hidden: {},
  // Gaps shrink as the group goes on, so it reads as one movement rather than a queue.
  shown: { transition: { delayChildren: (index: number) => 0.09 * index ** 0.75 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE_OUT } },
};

type RevealProps = {
  readonly children: ReactNode;
  readonly className?: string;
};

type GroupProps = RevealProps & { readonly as?: "div" | "ul" | "ol" | "dl" };

/** Reveals its RevealItem children in sequence the first time the group scrolls into view. */
export function RevealGroup({ children, className, as = "div" }: GroupProps) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      variants={groupVariants}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
    >
      {children}
    </Tag>
  );
}

type ItemProps = RevealProps & { readonly as?: "div" | "li" };

export function RevealItem({ children, className, as = "div" }: ItemProps) {
  const Tag = m[as];
  return (
    <Tag className={className} variants={itemVariants} data-reveal>
      {children}
    </Tag>
  );
}

const clipVariants: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.1, ease: EASE_OUT } },
};

const settleVariants: Variants = {
  hidden: { scale: 1.12 },
  shown: { scale: 1, transition: { duration: 1.5, ease: EASE_OUT } },
};

/**
 * Uncovers an image from the bottom up while it settles to its final scale.
 * The outer box stays unclipped, because a clipped element never counts as "in view".
 */
export function ImageReveal({ children, className }: RevealProps) {
  return (
    <m.div className={className} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.15 }}>
      <m.div className="absolute inset-0" data-reveal variants={clipVariants}>
        <m.div className="absolute inset-0" data-reveal variants={settleVariants}>
          {children}
        </m.div>
      </m.div>
    </m.div>
  );
}
