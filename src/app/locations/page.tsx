import type { Metadata } from "next";
import Link from "next/link";
import locationsImage from "@/assets/images/pages/industries.jpg";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { serviceLocations } from "@/config/site";
import { serviceAreaPath, serviceAreas } from "@/content/locations";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Service Areas in Delhi NCR",
  description:
    "Fire protection works, extinguisher refilling and maintenance contracts in Noida, Greater Noida, Delhi, Ghaziabad, Gurugram and Faridabad, and pan-India.",
  path: "/locations",
});

const areaByName = new Map(serviceAreas.map((area) => [area.name, area]));
const linkClasses = "inline-flex min-h-11 items-center font-semibold underline decoration-green decoration-2 underline-offset-6";

export default function LocationsPage() {
  return (
    <>
      <PageHero
        title="Where we work"
        intro="Six cities in Delhi NCR, and projects in other states across India."
        image={locationsImage}
        trail={[{ label: "Service Areas", href: "/locations" }]}
      >
        <ButtonLink href="/contact#enquiry">Share your project location</ButtonLink>
      </PageHero>
      <section aria-labelledby="areas-heading" className="section-space bg-white">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 id="areas-heading" className="display text-title">
              Delhi NCR
            </h2>
            <p className="mt-5 max-w-[46ch] text-lead text-slate">
              Pickup and delivery for extinguisher refilling covers all six cities. These are places we serve, not
              separate branches.
            </p>
          </div>
          <ul className="border-t-2 border-navy">
            {serviceLocations.map(({ name }) => {
              const area = areaByName.get(name);
              return (
                <li key={name} className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[14rem_1fr]">
                  <h3 className="subhead text-heading">{name}</h3>
                  <div>
                    {area && <p className="text-slate">{area.intro}</p>}
                    <Link href={area ? serviceAreaPath(area.slug) : "/contact#enquiry"} className={linkClasses}>
                      <span>
                        {area ? "See our work" : "Send an enquiry"}
                        <span className="sr-only"> {area ? "in" : "for"} {name}</span>
                      </span>
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
