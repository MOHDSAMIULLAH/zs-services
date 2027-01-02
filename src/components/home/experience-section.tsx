import { ButtonLink } from "@/components/ui/button";
import { serviceLocations } from "@/config/site";
import { DELHI_METRO_STATIONS } from "@/content/current-work";

const figures = [
  { value: DELHI_METRO_STATIONS, label: "Delhi Metro stations, ongoing projects" },
  { value: serviceLocations.length, label: "Cities served in Delhi NCR" },
  { value: 3, label: "Core trades: MEP, fire fighting and HVAC" },
] as const;

export function ExperienceSection() {
  return (
    <section aria-labelledby="years-heading" className="relative isolate section-space overflow-hidden bg-white">
      <div aria-hidden="true" className="dot-field absolute inset-0 -z-10" />
      <div className="wrap grid items-center gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:gap-x-20">
        <h2 id="years-heading" className="w-fit">
          <span className="display block text-[clamp(9rem,5rem+17vw,19rem)] leading-[0.78]">10</span>{" "}
          <span className="subhead mt-7 block border-t-8 border-green pt-4 text-heading">Years of experience</span>
        </h2>
        <div>
          <p className="max-w-[34ch] text-heading leading-snug">
            We bring around 10 years of experience to MEP, fire fighting and HVAC works, on metro, commercial and
            residential projects.
          </p>
          <ButtonLink href="/projects#experience-heading" variant="navy" className="mt-8">
            See Our Experience
          </ButtonLink>
        </div>
      </div>
      <ul className="wrap mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-3">
        {figures.map(({ value, label }) => (
          <li key={label} className="border-t-2 border-navy pt-4">
            <span className="display block text-display">{value}</span>{" "}
            <span className="mt-2 block text-slate">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
