import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import servicesImage from "@/assets/images/pages/services.jpg";
import { PartnershipSection } from "@/components/home/partnership-section";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import {
  serviceGroupTitles,
  servicePath,
  servicesInGroup,
  type Service,
  type ServiceGroup,
} from "@/content/services";
import { enquiryPathForRequirement } from "@/lib/enquiry/links";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "MEP & Painting Services in Delhi NCR",
  description:
    "HVAC, electrical, plumbing, fire fighting, commercial and industrial painting, and site manpower across Noida, Greater Noida, Ghaziabad and Delhi NCR.",
  path: "/services",
});

const groups: readonly ServiceGroup[] = ["mep", "finishing"];

function ServiceRow({ service }: { readonly service: Service }) {
  const path = servicePath(service.id);
  return (
    <li className="group grid gap-x-12 gap-y-6 border-t border-navy py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-10">
      <Link href={path} tabIndex={-1} aria-hidden="true" className="relative block aspect-3/2 overflow-hidden">
        <Image src={service.image} alt="" fill sizes="(min-width: 64rem) 36vw, 92vw" className="photo-zoom object-cover" />
      </Link>
      <div className="flex flex-col">
        <h3 className="display text-title lg:text-[2.5rem]">
          <Link href={path} className="decoration-green decoration-4 underline-offset-8 hover:underline">
            {service.name}
          </Link>
        </h3>
        <p className="mt-4 max-w-[56ch] text-lead text-slate">{service.summary}</p>
        <ul className="mt-5 grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
          {service.scope.map(({ name }) => (
            <li key={name} className="border-t border-line pt-1.5">
              {name}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-3 lg:mt-auto lg:pt-7">
          <ButtonLink href={path} variant="navy">
            <span>
              Learn more<span className="sr-only"> about {service.name}</span>
            </span>
          </ButtonLink>
          <ButtonLink href={enquiryPathForRequirement(service.requirement)} variant="outline-navy">
            <span>
              Enquire<span className="sr-only"> about {service.name}</span>
            </span>
          </ButtonLink>
        </div>
      </div>
    </li>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="MEP, painting and site support"
        intro="Take one trade or a complete package. Each service is executed to your approved drawings, scope and programme."
        image={servicesImage}
        trail={[{ label: "Services", href: "/services" }]}
      >
        <ButtonLink href="/contact#enquiry">Share your BOQ</ButtonLink>
      </PageHero>
      <div className="wrap section-space space-y-20">
        {groups.map((group) => {
          const groupServices = servicesInGroup(group);
          if (groupServices.length === 0) return null;
          return (
            <section key={group} aria-labelledby={`group-${group}`}>
              <h2 id={`group-${group}`} className="subhead mb-6 text-heading">
                {serviceGroupTitles[group]}
              </h2>
              <ul>
                {groupServices.map((service) => (
                  <ServiceRow key={service.id} service={service} />
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <PartnershipSection />
    </>
  );
}
