import { IndustryRail } from "@/components/industries/industry-rail";
import { industries } from "@/content/industries";

export function IndustriesSection() {
  return (
    <section aria-labelledby="industries-heading" className="on-dark section-space bg-charcoal text-white">
      <div className="wrap -mb-12 pr-36 max-sm:mb-6 max-sm:pr-5">
        <h2 id="industries-heading" className="display text-title">
          Industries we serve
        </h2>
        <p className="mt-4 max-w-[52ch] text-lead text-haze">
          Each type of building asks something different of its services and finishes.
        </p>
      </div>
      <IndustryRail industries={industries} />
    </section>
  );
}
