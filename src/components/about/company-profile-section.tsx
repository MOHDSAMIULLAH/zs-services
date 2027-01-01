import { ButtonLink } from "@/components/ui/button";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { companyProfilePath } from "@/config/site";
import { milestones, mission, vision } from "@/content/company";

export function CompanyProfileSection() {
  return (
    <section aria-labelledby="profile-heading" className="on-dark blueprint-grid section-space bg-navy text-white">
      <div className="wrap">
        <h2 id="profile-heading" className="display max-w-[18ch] text-title">
          What drives the work
        </h2>
        <div className="mt-10 grid gap-x-16 gap-y-10 lg:mt-14 lg:grid-cols-2">
          {[mission, vision].map(({ title, detail }) => (
            <div key={title} className="border-t-2 border-green pt-6">
              <h3 className="subhead text-heading">{title}</h3>
              <p className="mt-3 max-w-[58ch] text-lead text-haze">{detail}</p>
            </div>
          ))}
        </div>
        <h3 className="subhead mt-16 text-heading lg:mt-20">What our teams have built up</h3>
        <RevealGroup as="ul" className="mt-6 grid gap-x-16 md:grid-cols-2">
          {milestones.map(({ title, detail }) => (
            <RevealItem as="li" key={title} className="border-t border-white/20 py-4">
              <span className="block font-semibold">{title}</span>
              <span className="mt-1 block text-haze">{detail}</span>
            </RevealItem>
          ))}
        </RevealGroup>
        <ButtonLink href={companyProfilePath} isDownload className="mt-10">
          Download company profile (PDF)
        </ButtonLink>
      </div>
    </section>
  );
}
