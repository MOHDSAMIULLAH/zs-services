import type { ReactNode } from "react";
import type { ServiceId } from "@/content/services";

/* Drawing geometry, in viewBox units. Each storey runs from its slab top to the slab above. */
const STOREY_TOPS = [160, 290, 420] as const;
const SPRINKLER_OFFSETS = [185, 225, 265, 305, 405, 445, 485, 525] as const;
const DETECTOR_OFFSETS = [200, 255, 420, 475, 524] as const;
const FLOOR_LEVELS = [280, 410, 540, 642] as const;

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

/** Gas nozzle with its spray. */
function Discharge({ x, y }: { readonly x: number; readonly y: number }) {
  return (
    <>
      <Path d={`M${x} ${y}v8`} />
      <Path className="fill" d={`M${x} ${y + 8}l14 22h-28z`} />
    </>
  );
}

function ServerRack({ x, floor }: { readonly x: number; readonly floor: number }) {
  return (
    <>
      <Box x={x} y={floor - 48} w={26} h={48} />
      <Path d={`M${x + 5} ${floor - 36}h16M${x + 5} ${floor - 24}h16M${x + 5} ${floor - 12}h16`} />
    </>
  );
}

/** Wall-mounted extinguisher below its sign. */
function Extinguisher({ x, floor }: { readonly x: number; readonly floor: number }) {
  return (
    <>
      <Path className="fill" d={`M${x - 7} ${floor - 12}v-24q7 -9 14 0v24z`} />
      <Path d={`M${x} ${floor - 41}v-6h9M${x + 9} ${floor - 47}q6 8 2 20`} />
      <Box x={x - 8} y={floor - 72} w={16} h={15} />
    </>
  );
}

/** Van that collects extinguishers, with one on board. */
function CollectionVan({ x, floor }: { readonly x: number; readonly floor: number }) {
  return (
    <>
      <Path className="fill" d={`M${x} ${floor - 10}v-48h82v48z`} />
      <Path d={`M${x + 82} ${floor - 46}h20l16 20v16h-36M${x + 88} ${floor - 40}h11l9 12h-20z`} />
      <Path d={`M${x + 34} ${floor - 18}v-20q7 -9 14 0v20z`} />
      <Circle x={x + 20} y={floor - 9} r={9} />
      <Circle x={x + 96} y={floor - 9} r={9} />
    </>
  );
}

/** Air outlet in a ceiling duct, with the air falling from it. */
function Diffuser({ x, y }: { readonly x: number; readonly y: number }) {
  return (
    <>
      <Path className="fill" d={`M${x - 9} ${y}h18l6 8h-30z`} />
      <Path d={`M${x - 8} ${y + 15}v12M${x} ${y + 15}v18M${x + 8} ${y + 15}v12`} />
    </>
  );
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
  mep: (
    <>
      <Box x={404} y={106} w={66} h={44} className="fill" />
      <Path d="M410 120h54M404 134H344V612" />
      <Path d="M366 172V630H150" />
      {STOREY_TOPS.map((top) => (
        <g key={top}>
          <Path d={`M344 ${top + 62}H230v14h-10v6`} />
          <Path className="fill" d={`M202 ${top + 86}h36l-7 14h-22z`} />
          <Path d={`M220 ${top + 100}v11H366`} />
          <Path d={`M516 ${top + 16}H392`} />
          {[412, 452, 492].map((x) => (
            <g key={x}>
              <Path d={`M${x} ${top + 16}v14`} />
              <Box x={x - 13} y={top + 30} w={26} h={7} className="fill" />
            </g>
          ))}
        </g>
      ))}
      <Box x={498} y={576} w={36} h={66} className="fill" />
      <Path d="M505 590h22M505 602h22M516 576V176" />
      <Box x={186} y={584} w={72} h={36} className="fill" />
      <Path d="M258 612H290M314 612H344" />
      <Circle x={302} y={612} r={12} />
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
  "fire-alarm": (
    <>
      <Box x={504} y={466} w={24} h={34} className="fill" />
      <Path d="M509 474h14M509 480h14" />
      <Path d="M504 484H366V172" />
      {STOREY_TOPS.map((top) => (
        <g key={top}>
          <Path d={`M366 ${top + 12}H176`} />
          <Path d={`M366 ${top + 12}H536`} />
          {DETECTOR_OFFSETS.map((x) => (
            <Path key={x} className="fill" d={`M${x - 9} ${top + 12}h18q-2 10 -9 10t-9 -10z`} />
          ))}
          <Path d={`M316 ${top + 12}v56`} />
          <Box x={310} y={top + 68} w={12} h={14} className="fill" />
          <Path className="fill" d={`M384 ${top + 44}l12 -7v20l-12 -7z`} />
          <Path d={`M401 ${top + 40}q5 7 0 14M407 ${top + 36}q9 11 0 22`} />
        </g>
      ))}
    </>
  ),
  "fire-suppression": (
    <>
      {[176, 200, 224].map((x) => (
        <Path key={x} className="fill" d={`M${x} 641v-40q9 -12 18 0v40z`} />
      ))}
      <Path d="M185 592V574H342M209 592V574M233 592V574" />
      <Path d="M342 574V316M342 446H176M342 316H540" />
      {[205, 255, 305].map((x) => (
        <Discharge key={x} x={x} y={446} />
      ))}
      {[415, 465, 515].map((x) => (
        <Discharge key={x} x={x} y={316} />
      ))}
      {[184, 222, 260, 298].map((x) => (
        <ServerRack key={x} x={x} floor={539} />
      ))}
      {[396, 434, 472, 510].map((x) => (
        <ServerRack key={x} x={x} floor={409} />
      ))}
    </>
  ),
  "fire-extinguisher-supply": (
    <>
      {FLOOR_LEVELS.map((floor) => (
        <g key={floor}>
          <Extinguisher x={310} floor={floor} />
          <Extinguisher x={404} floor={floor} />
        </g>
      ))}
      {STOREY_TOPS.map((top) => (
        <g key={top}>
          <Box x={340} y={top + 10} w={30} h={13} className="fill" />
          <Path d={`M346 ${top + 16.5}h16l-5 -4M362 ${top + 16.5}l-5 4`} />
          <Path className="fill" d={`M176 ${top + 24}h26v9h-26zM508 ${top + 24}h26v9h-26z`} />
        </g>
      ))}
      <Extinguisher x={590} floor={539} />
      <Extinguisher x={690} floor={539} />
    </>
  ),
  "fire-extinguisher-refilling": (
    <>
      {FLOOR_LEVELS.map((floor) => (
        <Extinguisher key={floor} x={404} floor={floor} />
      ))}
      <Path d="M404 628H352V172" />
      <CollectionVan x={592} floor={539} />
      <Path d="M424 520H540v-64h104v22M638 470l6 8l6 -8" />
    </>
  ),
  "annual-maintenance": (
    <>
      {[
        [262, 280],
        [470, 410],
        [262, 540],
        [470, 642],
        [640, 540],
      ].map(([x, floor]) => (
        <g key={`${x}-${floor}`}>
          <Figure x={x} floor={floor} />
          <Path className="fill" d={`M${x + 11} ${floor - 38}h13v17h-13z`} />
          <Path d={`M${x + 14} ${floor - 33}h7M${x + 14} ${floor - 28}h7`} />
        </g>
      ))}
      {[
        [470, 220],
        [250, 350],
        [470, 480],
        [250, 600],
        [640, 440],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <Circle x={x} y={y} r={17} />
          <Path d={`M${x - 8} ${y}l6 7l11 -13`} />
        </g>
      ))}
    </>
  ),
  hvac: (
    <>
      {[396, 470].map((x) => (
        <g key={x}>
          <Box x={x} y={104} w={62} h={46} className="fill" />
          <Circle x={x + 31} y={127} r={15} />
          <Path d={`M${x + 20} 127h22M${x + 31} 116v22`} />
        </g>
      ))}
      <Path d="M396 120H344V446M396 138H366V446" />
      {STOREY_TOPS.map((top) => (
        <g key={top}>
          <Box x={178} y={top + 10} w={166} h={16} className="fill" />
          <Box x={366} y={top + 10} w={168} h={16} className="fill" />
          {[204, 256, 308, 400, 452, 504].map((x) => (
            <Diffuser key={x} x={x} y={top + 26} />
          ))}
        </g>
      ))}
      <Box x={178} y={562} w={300} h={16} className="fill" />
      <Circle x={500} y={570} r={20} />
      <Path d="M486 570h28M500 556v28M520 570H640V500M632 510l8 -12l8 12" />
    </>
  ),
};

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
        >
          {layers[id]}
        </g>
      ))}
    </svg>
  );
}
