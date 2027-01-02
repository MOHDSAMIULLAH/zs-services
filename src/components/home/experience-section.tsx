import { ButtonLink } from "@/components/ui/button";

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
    </section>
  );
}
