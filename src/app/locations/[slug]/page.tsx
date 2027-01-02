import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import areaImage from "@/assets/images/pages/industries.jpg";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { findServiceArea, serviceAreaPath, serviceAreas } from "@/content/locations";
import { servicePath, services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

type ServiceAreaPageProps = { readonly params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return serviceAreas.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServiceAreaPageProps): Promise<Metadata> {
  const area = findServiceArea((await params).slug);
  if (!area) notFound();
  return pageMetadata({ ...area.seo, path: serviceAreaPath(area.slug) });
}

export default async function ServiceAreaPage({ params }: ServiceAreaPageProps) {
  const area = findServiceArea((await params).slug);
  if (!area) notFound();
  const { slug, name, intro, detail, localWork } = area;

  return (
    <>
      <PageHero
        title={`MEP, fire and HVAC works in ${name}`}
        intro={intro}
        image={areaImage}
        trail={[
          { label: "Service Areas", href: "/locations" },
          { label: name, href: serviceAreaPath(slug) },
        ]}
      >
        <ButtonLink href="/contact#enquiry">Get a quote</ButtonLink>
      </PageHero>

      <section aria-labelledby="local-work-heading" className="section-space bg-white">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 id="local-work-heading" className="display text-title">
              Our work in {name}
            </h2>
            <p className="mt-5 max-w-[48ch] text-lead text-slate">{detail}</p>
          </div>
          <ul className="border-t-2 border-navy">
            {localWork.map((work) => (
              <li key={work.name} className="border-b border-line py-6">
                <h3 className="subhead text-heading">{work.name}</h3>
                {work.scope && <p className="mt-1.5 text-slate">{work.scope}</p>}
                {work.isCurrent && <p className="mt-1.5 font-semibold">Work in progress</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="area-services-heading" className="section-space bg-mist">
        <div className="wrap">
          <h2 id="area-services-heading" className="display text-title">
            Services in {name}
          </h2>
          <ul className="mt-10 grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.id} className="border-r border-b border-line">
                <Link href={servicePath(service.id)} className="group block h-full p-6 transition-colors duration-200 hover:bg-white lg:p-7">
                  <span className="subhead text-heading decoration-green decoration-2 underline-offset-6 group-hover:underline">
                    {service.name}
                  </span>
                  <span className="mt-2 block text-slate">{service.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
