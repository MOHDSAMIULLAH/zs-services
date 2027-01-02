import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { servicePath, services, type Service } from "@/content/services";
import { enquiryPathForRequirement } from "@/lib/enquiry/links";
import { ServiceExplorer } from "./service-explorer";

function ServicePanel({ service }: { readonly service: Service }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 md:gap-8 xl:grid-cols-1 xl:gap-6">
      <div className="panel-photo group relative aspect-3/2 overflow-hidden xl:aspect-16/9">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 80rem) 26rem, (min-width: 48rem) 45vw, 92vw"
          className="photo-zoom object-cover"
        />
      </div>
      <div>
        <h3 className="subhead text-heading">{service.name}</h3>
        <p className="mt-3 text-haze">{service.summary}</p>
        <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-1.5 text-[0.95rem] leading-snug">
          {service.scope.map(({ name }) => (
            <li key={name} className="border-t border-white/15 pt-1.5">
              {name}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href={servicePath(service.id)} variant="outline-light">
            <span>
              Learn more<span className="sr-only"> about {service.name}</span>
            </span>
          </ButtonLink>
          <ButtonLink href={enquiryPathForRequirement(service.requirement)}>
            <span>
              Enquire<span className="sr-only"> about {service.name}</span>
            </span>
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section aria-labelledby="services-heading" className="on-dark blueprint-grid section-space bg-navy text-white">
      <div className="wrap">
        <div className="mb-10 grid items-end gap-x-10 gap-y-5 lg:mb-14 lg:grid-cols-[1fr_auto]">
          <div>
            <h2 id="services-heading" className="display text-title">
              Our services
            </h2>
            <p className="mt-4 max-w-[56ch] text-lead text-haze">
              From plumbing and power to fire fighting and air conditioning. Pick a service to see where it works in a
              building, from the basement pump room to the roof.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex min-h-11 items-center font-semibold underline decoration-green decoration-2 underline-offset-6 hover:text-green"
          >
            View all services
          </Link>
        </div>
        <ServiceExplorer
          entries={services.map((service) => ({
            id: service.id,
            name: service.name,
            panel: <ServicePanel service={service} />,
          }))}
        />
      </div>
    </section>
  );
}
