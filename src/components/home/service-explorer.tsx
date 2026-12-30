"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { ServiceId } from "@/content/services";
import { cn } from "@/lib/cn";
import { BuildingSection } from "./building-section";

export type ExplorerEntry = {
  readonly id: ServiceId;
  readonly name: string;
  readonly panel: ReactNode;
};

const STEP_BY_KEY: Readonly<Record<string, number>> = {
  ArrowDown: 1,
  ArrowRight: 1,
  ArrowUp: -1,
  ArrowLeft: -1,
};

export function ServiceExplorer({ entries }: { readonly entries: readonly ExplorerEntry[] }) {
  const baseId = useId();
  const tabRefs = useRef(new Map<ServiceId, HTMLButtonElement>());
  const [activeId, setActiveId] = useState(entries[0].id);

  const activate = (entry: ExplorerEntry) => {
    setActiveId(entry.id);
    const tab = tabRefs.current.get(entry.id);
    tab?.focus({ preventScroll: true });
    // Keeps the chosen tab in view inside the horizontal list on small screens.
    tab?.scrollIntoView({ block: "nearest", inline: "center" });
  };

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const step = STEP_BY_KEY[event.key];
    let next: number;
    if (step) next = (index + step + entries.length) % entries.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = entries.length - 1;
    else return;
    event.preventDefault();
    activate(entries[next]);
  };

  return (
    <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,15rem)_minmax(0,1.65fr)_minmax(0,1fr)]">
      <div
        role="tablist"
        aria-label="Services"
        className="-mx-[clamp(1.25rem,4vw,3.5rem)] flex snap-x gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,3.5rem)] py-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-0 lg:self-start lg:overflow-visible lg:p-0"
      >
        {entries.map((entry, index) => {
          const isActive = entry.id === activeId;
          return (
            <button
              key={entry.id}
              ref={(node) => {
                if (node) tabRefs.current.set(entry.id, node);
                else tabRefs.current.delete(entry.id);
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${entry.id}`}
              aria-controls={`${baseId}-panel-${entry.id}`}
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => activate(entry)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "min-h-12 shrink-0 snap-center border px-4 py-3 text-left font-semibold leading-tight transition-colors duration-200 lg:border-0 lg:border-t lg:px-0 lg:py-4 lg:last:border-b",
                isActive
                  ? "border-white bg-white text-navy lg:border-white/20 lg:bg-transparent lg:text-green"
                  : "border-white/30 text-haze hover:text-white lg:border-white/20",
              )}
            >
              {entry.name}
            </button>
          );
        })}
      </div>

      <div className="lg:self-center">
        <BuildingSection activeId={activeId} layerIds={entries.map(({ id }) => id)} />
      </div>

      <div className="lg:col-span-2 xl:col-span-1">
        {entries.map((entry) => (
          <div
            key={entry.id}
            role="tabpanel"
            id={`${baseId}-panel-${entry.id}`}
            aria-labelledby={`${baseId}-tab-${entry.id}`}
            hidden={entry.id !== activeId}
            className="panel-enter"
          >
            {entry.panel}
          </div>
        ))}
      </div>
    </div>
  );
}
