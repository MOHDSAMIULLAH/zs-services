"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import type { Industry } from "@/content/industries";

const controlClasses =
  "grid size-12 place-items-center border border-white/35 transition-colors duration-200 hover:bg-white hover:text-navy";

export function IndustryRail({ industries }: { readonly industries: readonly Industry[] }) {
  const railRef = useRef<HTMLUListElement>(null);

  const scrollByOne = (direction: 1 | -1) => {
    const rail = railRef.current;
    const card = rail?.firstElementChild;
    if (!rail || !card) return;
    rail.scrollBy({ left: direction * card.getBoundingClientRect().width });
  };

  return (
    <div>
      <div className="wrap mb-6 flex justify-end gap-2">
        <button type="button" aria-label="Previous industries" onClick={() => scrollByOne(-1)} className={controlClasses}>
          <ArrowLeft aria-hidden="true" className="size-5" />
        </button>
        <button type="button" aria-label="Next industries" onClick={() => scrollByOne(1)} className={controlClasses}>
          <ArrowRight aria-hidden="true" className="size-5" />
        </button>
      </div>
      <ul
        ref={railRef}
        tabIndex={0}
        aria-label="Industries we serve"
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-[max(clamp(1.25rem,4vw,3.5rem),calc((100%-86rem)/2+3.5rem))] pb-4 scroll-px-[max(clamp(1.25rem,4vw,3.5rem),calc((100%-86rem)/2+3.5rem))] [scrollbar-color:var(--color-green)_transparent] [scrollbar-width:thin] motion-reduce:scroll-auto"
      >
        {industries.map(({ name, need, image, imageAlt }) => (
          <li key={name} className="group relative aspect-3/4 w-[min(76vw,21rem)] shrink-0 snap-start overflow-hidden">
            <Image src={image} alt={imageAlt} fill sizes="(min-width: 28rem) 21rem, 76vw" className="photo-zoom object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-navy via-navy/35 to-navy/5" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <h3 className="subhead text-heading">{name}</h3>
              <p className="mt-2 text-haze">{need}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
