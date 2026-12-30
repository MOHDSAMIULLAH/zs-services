"use client";

import * as m from "motion/react-m";
import { serviceLocations } from "@/config/site";

const WIDTH = 640;
const HEIGHT = 390;
const BOUNDS = { west: 76.92, east: 77.62, north: 28.74 } as const;
const UNITS_PER_DEGREE_EAST = WIDTH / (BOUNDS.east - BOUNDS.west);
/** A degree of longitude is shorter than a degree of latitude away from the equator. */
const UNITS_PER_DEGREE_NORTH = UNITS_PER_DEGREE_EAST / Math.cos((28.55 * Math.PI) / 180);

type Point = { readonly x: number; readonly y: number };

function toMapPoint(latitude: number, longitude: number): Point {
  return {
    x: Math.round((longitude - BOUNDS.west) * UNITS_PER_DEGREE_EAST),
    y: Math.round((BOUNDS.north - latitude) * UNITS_PER_DEGREE_NORTH),
  };
}

/** Labels sit above the northern cities and below the southern ones, clear of the links between them. */
const LABEL_ABOVE_LATITUDE = 28.5;

const cities = serviceLocations.map(({ name, latitude, longitude }) => ({
  name,
  isLabelAbove: latitude > LABEL_ABOVE_LATITUDE,
  ...toMapPoint(latitude, longitude),
}));

/** Simplified course of the Yamuna, the landmark that separates Delhi from Noida and Ghaziabad. */
const YAMUNA_COURSE = [
  [28.76, 77.21],
  [28.7, 77.23],
  [28.62, 77.26],
  [28.545, 77.31],
  [28.48, 77.37],
  [28.42, 77.44],
  [28.35, 77.48],
] as const;

/** Joins points with curves that pass through the midpoint of each pair, so the line has no corners. */
function smoothPath(points: readonly Point[]): string {
  const [start, ...rest] = points;
  const curves = rest.slice(0, -1).map((point, index) => {
    const next = rest[index + 1];
    return `Q${point.x} ${point.y} ${(point.x + next.x) / 2} ${(point.y + next.y) / 2}`;
  });
  const end = rest[rest.length - 1];
  return `M${start.x} ${start.y}${curves.join("")}L${end.x} ${end.y}`;
}

const yamunaPath = smoothPath(YAMUNA_COURSE.map(([latitude, longitude]) => toMapPoint(latitude, longitude)));

/** Every pair of cities closer than this is joined, which gives the network its shape. */
const MAX_LINK_LENGTH = 250;

const links = cities.flatMap((from, index) =>
  cities
    .slice(index + 1)
    .filter((to) => Math.hypot(to.x - from.x, to.y - from.y) <= MAX_LINK_LENGTH)
    .map((to) => ({ id: `${from.name}-${to.name}`, d: `M${from.x} ${from.y}L${to.x} ${to.y}` })),
);

export function ServiceMap() {
  return (
    <m.svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className="block h-auto w-full"
      role="img"
      aria-label="Map of the service network linking Noida, Greater Noida, Delhi, Ghaziabad, Gurugram and Faridabad"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.35 }}
    >
      <path id="yamuna" d={yamunaPath} fill="none" stroke="var(--color-blue)" strokeWidth={16} strokeOpacity={0.22} />
      <text fill="var(--color-haze)" fontSize={13} dy={4}>
        <textPath href="#yamuna" startOffset="8%">
          Yamuna
        </textPath>
      </text>
      {links.map(({ id, d }, index) => (
        <m.path
          key={id}
          d={d}
          fill="none"
          stroke="var(--color-blue-glow)"
          strokeWidth={1.5}
          strokeOpacity={0.7}
          variants={{
            hidden: { pathLength: 0 },
            shown: { pathLength: 1, transition: { duration: 0.9, delay: 0.1 + index * 0.07, ease: [0.77, 0, 0.175, 1] } },
          }}
        />
      ))}
      {cities.map(({ name, x, y, isLabelAbove }) => (
          <g key={name}>
            <circle cx={x} cy={y} r={17} fill="var(--color-green)" fillOpacity={0.18} />
            <rect x={x - 6} y={y - 6} width={12} height={12} fill="var(--color-green)" />
            <text
              x={x}
              y={isLabelAbove ? y - 26 : y + 40}
              textAnchor="middle"
              fill="white"
              stroke="var(--color-navy)"
              strokeWidth={6}
              paintOrder="stroke"
              fontSize={19}
              fontWeight={600}
            >
              {name}
            </text>
          </g>
      ))}
    </m.svg>
  );
}
