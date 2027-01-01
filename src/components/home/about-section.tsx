import Image from "next/image";
import technicianImage from "@/assets/images/about/pump-technician.jpg";
import { ImageReveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { strengths } from "@/content/company";

export function AboutSection() {
  return (
    <section aria-labelledby="about-heading" className="section-space bg-white">
      <div className="wrap grid gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:gap-x-20">
        <ImageReveal className="relative aspect-4/3 overflow-hidden lg:aspect-auto lg:min-h-[40rem]">
          <Image
            src={technicianImage}
            alt="Technician in a blue helmet and work gloves wiring the control panel of a pump set"
            fill
            sizes="(min-width: 64rem) 40vw, 92vw"
            className="object-cover object-[50%_45%]"
          />
        </ImageReveal>
        <div className="self-center">
          <h2 id="about-heading" className="display text-title">
            Building reliability through engineering & execution
          </h2>
          <div className="mt-7 max-w-[62ch] space-y-4 text-lead text-slate">
            <p>
              We install and maintain fire protection systems for infrastructure, commercial, residential and
              industrial projects. Behind that are around 10 years of practical experience in site execution,
              project coordination and technical supervision, including plumbing and MEP works.
            </p>
            <p>
              We work towards building long-term associations with builders, developers, architects, consultants,
              and contractors.
            </p>
          </div>
          <RevealGroup as="dl" className="mt-10 border-t border-line">
            {strengths.map(({ title, detail }) => (
              <RevealItem key={title} className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[14rem_1fr]">
                <dt className="subhead text-lg leading-snug">{title}</dt>
                <dd className="text-slate">{detail}</dd>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
