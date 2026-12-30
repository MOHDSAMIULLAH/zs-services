import type { CSSProperties, ReactNode } from "react";
import type { ServiceId } from "@/content/services";

/* Drawing geometry, in viewBox units. Each storey runs from its slab top to the slab above. */
const STOREY_TOPS = [160, 290, 420] as const;
const SPRINKLER_OFFSETS = [185, 225, 265, 305, 405, 445, 485, 525] as const;

/** pathLength={1} lets one dash animation draw every shape, whatever its real length. */
function Path({ d, className }: { readonly d: string; readonly className?: string }) {
  return <path d={d} pathLength={1} className={className} />;
}

function Box({ x, y, w, h, className }: { readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly className?: string }) {
  return <rect x={x} y={y} width={w} height={h} pathLength={1} className={className} />;
}

function Circle({ x, y, r }: { readonly x: number; readonly y: number; readonly r: number }) {
  return <circle cx={x} cy={y} r={r} pathLength={1} />;
}

/** Scale figure, as architects add to a section to show human height. */
function Figure({ x, floor }: { readonly x: number; readonly floor: number }) {
  return (
    <>
      <Circle x={x} y={floor - 43} r={5} />
      <Path d={`M${x - 7} ${floor - 46}h14`} />
      <Path className="fill" d={`M${x - 7} ${floor - 36}h14v18h-3v18h-8v-18h-3z`} />
    </>
  );
}

function BuildingShell() {
  return (
    <g fill="none" stroke="white" strokeOpacity={0.5} strokeWidth={1.2}>
      <g fill="white" fillOpacity={0.1}>
        <rect x={150} y={150} width={410} height={10} />
        <rect x={150} y={280} width={410} height={10} />
        <rect x={150} y={410} width={410} height={10} />
        <rect x={150} y={540} width={410} height={10} />
        <rect x={150} y={642} width={410} height={12} />
        <rect x={150} y={136} width={8} height={506} />
        <rect x={552} y={136} width={8} height={506} />
      </g>
      <path d="M330 160v120M380 160v120M330 290v120M380 290v120M330 420v120M380 420v120M330 550v92M380 550v92" />
      <path d="M560 432L640 402L720 432V540M560 540H745M20 540H150" />
      <g strokeOpacity={0.28}>
        <path strokeDasharray="5 5" d="M158 194H330M380 194H552M158 324H330M380 324H552M158 454H330M380 454H552" />
        <path d="M250 194v86M470 324v86M250 454v86" />
        <path d="M28 540l-10 12M52 540l-10 12M76 540l-10 12M100 540l-10 12M124 540l-10 12M148 540l-10 12M590 540l-10 12M614 540l-10 12M638 540l-10 12M662 540l-10 12M686 540l-10 12M710 540l-10 12M734 540l-10 12" />
        <path d="M172 262h40M178 262v18M206 262v18M400 392h40M406 392v18M434 392v18M280 262h34M284 262v18M310 262v18M490 262h40M496 262v18M524 262v18" />
      </g>
    </g>
  );
}

const layers: Readonly<Record<ServiceId, ReactNode>> = {
  "mechanical-hvac": (
    <>
      {[420, 478].map((x) => (
        <g key={x}>
          <Box x={x} y={104} w={50} h={32} className="fill" />
          <Circle x={x + 25} y={120} r={11} />
        </g>
      ))}
      <Path d="M420 122H368V590" />
      {STOREY_TOPS.map((top) => (
        <g key={top}>
          <Box x={174} y={top + 5} w={156} h={14} className="fill" />
          <Box x={380} y={top + 5} w={156} h={14} className="fill" />
          {[196, 290, 412, 506].map((x) => (
            <Path key={x} d={`M${x - 6} ${top + 19}v9l-6 7h24l-6-7v-9`} />
          ))}
        </g>
      ))}
    </>
  ),
  electrical: (
    <>
      <Box x={176} y={580} w={66} h={62} className="fill" />
      <Path d="M198 580v62M220 580v62M184 592h6M184 602h6M206 592h6M206 602h6M228 592h6M228 602h6" />
      <Path d="M209 580V564H340V166" />
      {STOREY_TOPS.map((top) => (
        <g key={top}>
          <Path d={`M340 ${top + 24}H170`} />
          <Path d={`M340 ${top + 24}H544`} />
          {[172, 226, 268, 388, 432, 480].map((x) => (
            <Box key={x} x={x} y={top + 35} w={26} h={4} className="fill" />
          ))}
        </g>
      ))}
      <Path d="M340 564H640V424M612 424h56" />
    </>
  ),
  plumbing: (
    <>
      <Box x={180} y={94} w={64} h={42} className="fill" />
      <Path d="M186 106q8-6 16 0t16 0t16 0" />
      <Path d="M244 126H348V626H300" />
      <Circle x={288} y={626} r={12} />
      <Path d="M276 626H252" />
      <Box x={400} y={584} w={92} h={58} className="fill" />
      <Path d="M348 632H400" />
      {STOREY_TOPS.map((top) => (
        <g key={top}>
          <Path d={`M348 ${top + 92}H404v-6M396 ${top + 86}h20q0 12-10 12t-10-12`} />
          <Path d={`M406 ${top + 98}v14H374`} />
        </g>
      ))}
      <Path d="M374 270V670H30" />
    </>
  ),
  "fire-fighting": (
    <>
      <Path d="M358 612V164" />
      {STOREY_TOPS.map((top) => (
        <g key={top}>
          <Path d={`M358 ${top + 29}H172`} />
          <Path d={`M358 ${top + 29}H544`} />
          {SPRINKLER_OFFSETS.map((x) => (
            <Path key={x} d={`M${x} ${top + 29}v13M${x - 5} ${top + 42}h10`} />
          ))}
        </g>
      ))}
      <Circle x={358} y={624} r={12} />
      <Path d="M346 624H262M358 566H88V500" />
      <Box x={80} y={496} w={16} h={30} className="fill" />
      <Path d="M74 510h28M80 496q8-10 16 0" />
    </>
  ),
  "commercial-painting": (
    <>
      {STOREY_TOPS.map((top) => (
        <g key={top}>
          <Box x={159} y={top + 35} w={170} h={84} className="fill" />
          <Box x={381} y={top + 35} w={170} h={84} className="fill" />
        </g>
      ))}
    </>
  ),
  "industrial-painting": (
    <>
      <Path className="fill" d="M561 433L640 403L719 433V531H561Z" />
      <Box x={561} y={531} w={158} h={8} className="fill" />
      <Path d="M600 531V417M680 531V417" />
      <Box x={159} y={633} w={392} h={8} className="fill" />
    </>
  ),
  "residential-exterior-painting": (
    <>
      <Box x={142} y={130} w={16} h={410} className="fill" />
      <Box x={552} y={130} w={16} h={300} className="fill" />
      <Path d="M110 540V130M132 540V130" />
      <Path d="M104 170H142M104 250H142M104 330H142M104 410H142M104 490H142" />
      <Path d="M110 250L132 170M110 330L132 250M110 410L132 330M110 490L132 410" />
    </>
  ),
  "manpower-site-support": (
    <>
      <Figure x={272} floor={280} />
      <Figure x={452} floor={280} />
      <Figure x={200} floor={410} />
      <Figure x={516} floor={410} />
      <Figure x={290} floor={540} />
      <Figure x={430} floor={540} />
      <Figure x={620} floor={531} />
      <Figure x={660} floor={531} />
      <Figure x={60} floor={540} />
      <Figure x={268} floor={642} />
    </>
  ),
};

const PAINTING_AND_SITE: ReadonlySet<ServiceId> = new Set<ServiceId>([
  "commercial-painting",
  "industrial-painting",
  "residential-exterior-painting",
  "manpower-site-support",
]);

const levelLabels = [
  { name: "Roof", y: 146 },
  { name: "Level 2", y: 276 },
  { name: "Level 1", y: 406 },
  { name: "Ground", y: 574 },
  { name: "Basement", y: 640 },
] as const;

type BuildingSectionProps = {
  readonly activeId: ServiceId;
  readonly layerIds: readonly ServiceId[];
};

/** Cross-section of a building with one drawing layer per service. The active layer lights up. */
export function BuildingSection({ activeId, layerIds }: BuildingSectionProps) {
  // The active layer is painted last so that nothing crosses in front of it.
  const ordered = [...layerIds].sort((a, b) => Number(a === activeId) - Number(b === activeId));
  return (
    <svg viewBox="14 84 736 594" className="block h-auto w-full" aria-hidden="true">
      <BuildingShell />
      {levelLabels.map(({ name, y }) => (
        <text key={name} x={16} y={y} fill="var(--color-haze)" fontSize={16} fontWeight={500} className="max-sm:hidden">
          {name}
        </text>
      ))}
      {ordered.map((id) => (
        <g
          key={id}
          className="drawing-layer"
          data-active={id === activeId}
          style={
            {
              "--layer-color": PAINTING_AND_SITE.has(id) ? "var(--color-green)" : "var(--color-blue-glow)",
            } as CSSProperties
          }
        >
          {layers[id]}
        </g>
      ))}
    </svg>
  );
}
