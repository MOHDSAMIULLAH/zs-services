import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { breadcrumbJsonLd, type Breadcrumb } from "@/lib/structured-data";
import { JsonLdScript } from "./json-ld";

type PageHeroProps = {
  readonly title: string;
  readonly intro: string;
  readonly image: StaticImageData;
  /** Pages between Home and this one, followed by this page. */
  readonly trail: readonly Breadcrumb[];
  readonly children?: ReactNode;
};

const home: Breadcrumb = { label: "Home", href: "/" };

export function PageHero({ title, intro, image, trail, children }: PageHeroProps) {
  const fullTrail = [home, ...trail];
  return (
    <section className="on-dark relative isolate flex min-h-[30rem] items-end overflow-hidden bg-navy text-white lg:min-h-[36rem]">
      <JsonLdScript data={breadcrumbJsonLd(fullTrail)} />
      <Image
        src={image}
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        quality={60}
        className="hero-photo -z-20 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/85 to-navy/40" />
      <div aria-hidden="true" className="blueprint-grid absolute inset-0 -z-10" />
      <div className="wrap pt-32 pb-14 lg:pb-20">
        <nav aria-label="Breadcrumb">
          <ol className="mb-6 flex flex-wrap items-center gap-x-2 text-[0.95rem] text-haze">
            {fullTrail.map(({ label, href }, index) => {
              const isLast = index === fullTrail.length - 1;
              return (
                <li key={href} className="flex items-center gap-x-2">
                  {isLast ? (
                    <span aria-current="page" className="text-white">{label}</span>
                  ) : (
                    <>
                      <Link href={href} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline">
                        {label}
                      </Link>
                      <span aria-hidden="true">/</span>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
        <h1 className="display hero-fade max-w-[20ch] text-title lg:text-[clamp(3rem,4.6vw,4.25rem)]">{title}</h1>
        <p className="hero-fade mt-5 max-w-[58ch] text-lead text-haze [--delay:90ms]">{intro}</p>
        {children && <div className="hero-fade mt-8 flex flex-wrap gap-3 [--delay:160ms]">{children}</div>}
      </div>
    </section>
  );
}
