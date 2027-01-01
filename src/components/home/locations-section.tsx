import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { serviceLocations } from "@/config/site";
import { ServiceMap } from "./service-map";

export function LocationsSection() {
  return (
    <section aria-labelledby="locations-heading" className="on-dark blueprint-grid section-space bg-navy text-white">
      <div className="wrap grid items-center gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div>
          <h2 id="locations-heading" className="display text-title">
            Our service network: Delhi NCR and pan-India
          </h2>
          <ul className="mt-9 grid grid-cols-2 gap-x-8 text-lead font-medium">
            {serviceLocations.map(({ name }) => (
              <li key={name} className="border-t border-white/18 py-3">
                {name}
              </li>
            ))}
          </ul>
          <p className="border-t border-white/18 pt-3 text-haze">
            We also take on projects in other states, including current work in Chhattisgarh.
          </p>
          <p className="subhead mt-9 text-heading">Have a Project Anywhere in India? Let&rsquo;s Connect.</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3">
            <ButtonLink href="#enquiry">Share your project location</ButtonLink>
            <Link
              href="/locations"
              className="inline-flex min-h-11 items-center font-semibold underline decoration-green decoration-2 underline-offset-6 hover:text-green"
            >
              See all service areas
            </Link>
          </div>
        </div>
        <ServiceMap />
      </div>
    </section>
  );
}
