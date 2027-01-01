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
import { siteConfig } from "@/config/site";

export type Point = { readonly title: string; readonly detail: string };
type IconPoint = Point & { readonly icon: LucideIcon };

export const mission: Point = {
  title: "Mission",
  detail:
    "To provide reliable, innovative and cost-effective MEP engineering solutions while maintaining high standards of quality, safety and professionalism. We are committed to delivering projects on time through skilled manpower, technical expertise and effective project management.",
};

export const vision: Point = {
  title: "Vision",
  detail:
    `To establish ${siteConfig.name} as a trusted and recognised MEP contracting company in India, known for engineering excellence, quality execution, customer satisfaction and long-term business relationships.`,
};

/** From the company profile. It gives no dates, so none are shown. */
export const milestones: readonly Point[] = [
  { title: "Fire fighting and plumbing works", detail: "Executed across infrastructure, commercial and residential sectors." },
  { title: "Fire system expertise", detail: "Developed in fire hydrant, fire sprinkler and fire alarm installations." },
  { title: "Pipeline works", detail: "Carried out pipeline fabrication, installation and erection." },
  { title: "Wider MEP experience", detail: "Took on mechanical, electrical and plumbing works alongside fire protection." },
  { title: "A skilled workforce", detail: "Built a team of engineers, supervisors, technicians, fitters and welders." },
  { title: "Industry relationships", detail: "Established working relationships with contractors, construction companies and infrastructure organisations." },
  { title: "Projects from supply to commissioning", detail: "Undertaken projects involving manpower deployment, material supply, installation and commissioning." },
];

export const strengths: readonly Point[] = [
  { title: "Skilled Workforce", detail: "Experienced technical professionals, with fitters, welders and technicians assigned by trade." },
  { title: "Quality Workmanship", detail: "Work is checked against the approved drawings before it is covered or handed over." },
  { title: "Safety-Focused Delivery", detail: "Programme and site safety are planned together, from the first day on site." },
  { title: "Cost-Effective Solutions", detail: "Priced against your drawings and BOQ, with the scope set out clearly." },
];

export const partnerReasons: readonly IconPoint[] = [
  { icon: Route, title: "Experienced Project Execution Approach", detail: "Around 10 years of experience, with every scope planned and tracked from drawing to handover." },
  { icon: Users, title: "Skilled & Dedicated Manpower", detail: "Crews are assigned by trade and stay with the scope they start." },
  { icon: ClipboardCheck, title: "Quality-Focused Work", detail: "Checks happen at each stage, not only at the end." },
  { icon: CalendarClock, title: "Timely Project Coordination", detail: "Dependencies are raised early, before they hold up the next trade." },
  { icon: Layers, title: "Flexible Project-Based Solutions", detail: "The complete fire package, a single system or a maintenance contract." },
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
