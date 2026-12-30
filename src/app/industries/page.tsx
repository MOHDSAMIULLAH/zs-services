import type { Metadata } from "next";
import Image from "next/image";
import industriesImage from "@/assets/images/pages/industries.jpg";
import { PartnershipSection } from "@/components/home/partnership-section";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { industries } from "@/content/industries";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Industries We Serve in Delhi NCR",
  description:
    "MEP and painting execution suited to commercial buildings, residential developments, healthcare, education, offices, malls, industry and infrastructure in Delhi NCR.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        title="Services shaped to the building"
        intro="A hospital, a mall and a factory ask for very different things from the same trades. Here is what tends to matter in each."
        image={industriesImage}
        trail={[{ label: "Industries", href: "/industries" }]}
      >
        <ButtonLink href="/contact#enquiry">Discuss Your Project</ButtonLink>
      </PageHero>
      <section aria-labelledby="industries-heading" className="section-space bg-white">
        <div className="wrap">
          <h2 id="industries-heading" className="display text-title">
            Industries we serve
          </h2>
          <RevealGroup as="ul" className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map(({ name, need, image, imageAlt }) => (
              <RevealItem as="li" key={name} className="group">
                <div className="relative aspect-4/3 overflow-hidden">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 46vw, 92vw"
                    className="photo-zoom object-cover"
                  />
                </div>
                <h3 className="subhead mt-4 text-heading">{name}</h3>
                <p className="mt-1.5 max-w-[44ch] text-slate">{need}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
      <PartnershipSection />
    </>
  );
}
