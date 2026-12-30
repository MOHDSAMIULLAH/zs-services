import {
  CalendarClock,
  ClipboardCheck,
  Handshake,
  HardHat,
  Layers,
  MapPin,
  Route,
  Users,
  type LucideIcon,
} from "lucide-react";

type Point = { readonly title: string; readonly detail: string };
type IconPoint = Point & { readonly icon: LucideIcon };

export const valuePropositions: readonly Point[] = [
  { title: "Quality-Driven Execution", detail: "Work is checked against the approved drawings and scope before it is covered or handed over." },
  { title: "Skilled Workforce", detail: "Trade-specific teams for HVAC, electrical, plumbing, fire fighting and painting." },
  { title: "Reliable Project Coordination", detail: "One point of contact keeps your site team, consultants and our crews on the same plan." },
];

export const partnerReasons: readonly IconPoint[] = [
  { icon: Route, title: "Experienced Project Execution Approach", detail: "Around 10 years of experience, with every scope planned and tracked from drawing to handover." },
  { icon: Users, title: "Skilled & Dedicated Manpower", detail: "Crews are assigned by trade and stay with the scope they start." },
  { icon: ClipboardCheck, title: "Quality-Focused Work", detail: "Checks happen at each stage, not only at the end." },
  { icon: CalendarClock, title: "Timely Project Coordination", detail: "Dependencies are raised early, before they hold up the next trade." },
  { icon: Layers, title: "Flexible Project-Based Solutions", detail: "Full packages, single trades or manpower only." },
  { icon: MapPin, title: "Delhi NCR & Pan-India Coverage", detail: "Noida, Delhi and neighbouring cities, plus projects in other states." },
  { icon: HardHat, title: "Professional Site Management", detail: "Supervised work, clear reporting and tidy work areas." },
  { icon: Handshake, title: "Long-Term Business Partnerships", detail: "We aim to be on your next project, not only this one." },
];

export const workProcess: readonly Point[] = [
  { title: "Requirement Discussion", detail: "We understand your requirements and the project scope." },
  { title: "Site Inspection", detail: "We visit the project site and evaluate the requirements." },
  { title: "BOQ & Quotation", detail: "We prepare estimates, manpower planning and a commercial quotation." },
  { title: "Project Planning", detail: "We finalise resources, timelines and the execution strategy." },
  { title: "Project Execution", detail: "We deploy qualified manpower and execute the approved scope." },
  { title: "Quality Inspection & Handover", detail: "We inspect the work and complete the assigned scope." },
];
