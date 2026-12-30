import Image from "next/image";
import type { CSSProperties } from "react";
import heroImage from "@/assets/images/hero/ceiling-services-installation.jpg";
import { ButtonLink } from "@/components/ui/button";
import { AmbientMotion } from "./ambient-motion";

const headlineLines = ["Engineering", "excellence.", "Built to", "perform."] as const;

/** Service routes laid over the photograph like a coordination drawing. */
const routes = [
  { d: "M1440 210H1190V330H1010V120H760V0", color: "var(--color-blue-glow)", delay: 500 },
  { d: "M1440 246H1226V366H974V156H724V0", color: "var(--color-blue-glow)", delay: 650 },
  { d: "M1440 690H1290V560H1120V900", color: "var(--color-green)", delay: 800 },
  { d: "M620 900V790H880V840H1440", color: "var(--color-white)", delay: 950 },
] as const;

const particles = [
  { left: "52%", top: "78%", duration: 13, delay: 0, drift: 24 },
  { left: "60%", top: "64%", duration: 17, delay: -5, drift: -18 },
  { left: "67%", top: "86%", duration: 15, delay: -9, drift: 30 },
  { left: "73%", top: "58%", duration: 19, delay: -3, drift: -26 },
  { left: "79%", top: "80%", duration: 14, delay: -11, drift: 16 },
  { left: "85%", top: "70%", duration: 18, delay: -7, drift: -20 },
  { left: "91%", top: "88%", duration: 16, delay: -2, drift: 22 },
  { left: "96%", top: "62%", duration: 20, delay: -13, drift: -14 },
] as const;

function msDelay(value: number): CSSProperties {
  return { "--delay": `${value}ms` } as CSSProperties;
}

export function Hero() {
  return (
    <section className="on-dark relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-navy text-white">
      <Image
        src={heroImage}
        alt="Technician on a lift installing cables between red fire-fighting pipes and a cable tray"
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="hero-photo -z-30 object-cover object-[72%_40%]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-linear-to-r from-navy via-navy/75 to-navy/15 max-md:via-navy/70 max-md:to-navy/50" />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-linear-to-t from-navy via-navy/25 to-navy/45" />
      <div aria-hidden="true" className="blueprint-grid absolute inset-0 -z-20" />

      <AmbientMotion>
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMaxYMid slice"
          className="absolute inset-0 -z-10 hidden size-full md:block"
          aria-hidden="true"
        >
          {routes.map(({ d, color, delay }) => (
            <g key={d} stroke={color}>
              <path d={d} pathLength={1} className="route" strokeOpacity={0.5} style={msDelay(delay)} />
              <path d={d} pathLength={1} className="route-flow" style={msDelay(delay + 2600)} />
            </g>
          ))}
        </svg>
        <div aria-hidden="true" className="absolute inset-0 -z-10 hidden md:block">
          {particles.map(({ left, top, duration, delay, drift }) => (
            <span
              key={left}
              className="particle"
              style={
                { left, top, "--duration": `${duration}s`, "--delay": `${delay}s`, "--drift": `${drift}px` } as CSSProperties
              }
            />
          ))}
        </div>
        <span aria-hidden="true" className="scroll-cue absolute right-[calc(clamp(1.25rem,4vw,3.5rem)+1.35rem)] bottom-24 hidden h-20 w-0.5 overflow-hidden bg-white/25 lg:block" />
      </AmbientMotion>

      <div className="wrap pt-28 pb-24 md:pb-14 lg:pb-16">
        <h1 className="display text-display">
          {headlineLines.map((line, index) => (
            <span key={line} className="hero-line" style={msDelay(120 + index * 80)}>
              <span>{line} </span>
            </span>
          ))}
        </h1>
        <p className="subhead hero-fade mt-6 max-w-[36ch] text-heading leading-snug" style={msDelay(560)}>
          Reliable MEP, Infrastructure & Painting Execution Solutions Across Delhi NCR and Pan-India.
        </p>
        <p className="hero-fade mt-3 max-w-[60ch] text-haze max-sm:text-base" style={msDelay(640)}>
          From complex MEP installations to professional commercial and industrial painting, we deliver
          dependable execution solutions with a focus on quality, safety, and timely project delivery.
        </p>
        <div className="hero-fade mt-7 flex flex-wrap gap-3" style={msDelay(720)}>
          <ButtonLink href="#enquiry" className="max-sm:w-full">Discuss Your Project</ButtonLink>
          <ButtonLink href="/services" variant="outline-light" className="max-sm:w-full">
            Explore Our Services
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
