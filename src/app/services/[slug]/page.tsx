import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuideSection } from "@/components/services/guide-section";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq-list";
import { JsonLdScript } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { serviceLocations } from "@/config/site";
import { serviceGuides } from "@/content/guides";
import { findService, servicePath, services } from "@/content/services";
import { enquiryPathForRequirement } from "@/lib/enquiry/links";
import { pageMetadata } from "@/lib/metadata";
import { serviceJsonLd } from "@/lib/structured-data";

type ServicePageProps = { readonly params: Promise<{ slug: string }> };

const RELATED_COUNT = 3;

export function generateStaticParams() {
  return services.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = findService((await params).slug);
  if (!service) notFound();
  return pageMetadata({ ...service.seo, path: servicePath(service.id) });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const service = findService((await params).slug);
  if (!service) notFound();

  const position = services.indexOf(service);
  const related = [...services.slice(position + 1), ...services.slice(0, position)].slice(0, RELATED_COUNT);
  const locationNames = new Intl.ListFormat("en-IN").format(serviceLocations.map(({ name }) => name));
  const enquiryPath = enquiryPathForRequirement(service.requirement);
  const guide = serviceGuides[service.id];

  return (
    <>
      <JsonLdScript data={serviceJsonLd(service)} />
      <PageHero
        title={service.name}
        intro={service.summary}
        image={service.image}
        trail={[
          { label: "Services", href: "/services" },
          { label: service.name, href: servicePath(service.id) },
        ]}
      >
        <ButtonLink href={enquiryPath}>Get a quote</ButtonLink>
      </PageHero>

      <section aria-labelledby="scope-heading" className="section-space bg-white">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="scope-heading" className="display text-title">
              What is included
            </h2>
            <p className="mt-5 max-w-[52ch] text-lead text-slate">{service.overview}</p>
            <p className="mt-5 max-w-[52ch] text-slate">
              Available in {locationNames}
              {service.isPanIndia ? ", and for projects in other states across India." : "."}
            </p>
          </div>
          <RevealGroup as="dl" className="border-t border-navy">
            {service.scope.map(({ name, detail }) => (
              <RevealItem key={name} className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[15rem_1fr]">
                <dt className="subhead text-lg leading-snug">{name}</dt>
                <dd className="text-slate">{detail}</dd>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {guide && <GuideSection guide={guide} />}

      <section aria-labelledby="quote-heading" className="on-green bg-green text-navy">
        <div className="wrap grid gap-x-16 gap-y-8 py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-20">
          <h2 id="quote-heading" className="display text-title">
            What helps us quote
          </h2>
          <div>
            <ul className="border-t-2 border-navy text-lead font-medium">
              {service.quoteInputs.map((input) => (
                <li key={input} className="border-b-2 border-navy py-3.5">
                  {input}
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-[56ch]">
              Not everything is ready yet? Send what you have. We can fill the gaps during a site inspection. Ask for a date and we will confirm it with you.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={enquiryPath} variant="navy">
                Send your requirement
              </ButtonLink>
              <ButtonLink href={enquiryPathForRequirement("Site Visit")} variant="outline-navy">
                Request a site visit
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="section-space bg-white">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <h2 id="faq-heading" className="display text-title">
            Common questions
          </h2>
          <FaqList faqs={service.faqs} />
        </div>
      </section>

      <section aria-labelledby="related-heading" className="section-space bg-mist">
        <div className="wrap">
          <h2 id="related-heading" className="display text-title">
            Often needed alongside
          </h2>
          <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.id}>
                <Link href={servicePath(item.id)} className="group block">
                  <span className="relative block aspect-3/2 overflow-hidden">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 46vw, 92vw"
                      className="photo-zoom object-cover"
                    />
                  </span>
                  <span className="subhead mt-4 block text-heading decoration-green decoration-2 underline-offset-6 group-hover:underline">
                    {item.name}
                  </span>
                  <span className="mt-1.5 block text-slate">{item.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
