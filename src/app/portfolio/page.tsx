import type { Metadata } from "next";
import Image from "next/image";
import projectsImage from "@/assets/images/pages/projects.jpg";
import coverImage from "@/assets/images/profile/pump-room.jpg";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { companyProfilePath, siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Company Portfolio",
  description:
    "Read or download our company profile: MEP, fire fighting and HVAC services, milestones, how we deliver a project, and experience including NMRC and NBCC.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        title="Company portfolio"
        intro="Our services, milestones and project experience in one document."
        image={projectsImage}
        trail={[{ label: "Portfolio", href: "/portfolio" }]}
      />
      <section aria-labelledby="profile-heading" className="section-space bg-mist">
        <div className="wrap">
          <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 id="profile-heading" className="display text-title">
                View our company profile
              </h2>
              <p className="mt-4 max-w-[56ch] text-lead text-slate">Read it here, or download it for offline viewing.</p>
            </div>
            <ButtonLink href={companyProfilePath} isDownload variant="navy">
              Download PDF
            </ButtonLink>
          </div>

          {/* Lazy loading also keeps browsers from fetching the file while the frame is hidden on touch screens. */}
          <iframe
            src={companyProfilePath}
            title={`${siteConfig.name} company profile (PDF)`}
            loading="lazy"
            className="mt-10 hidden h-[85vh] min-h-[36rem] w-full border border-line bg-white pointer-fine:block"
          />

          {/* Phones and tablets show an embedded PDF badly or not at all, so they open it in their own reader. */}
          <a
            href={companyProfilePath}
            className="on-dark mt-10 block max-w-md overflow-hidden bg-navy text-white pointer-fine:hidden"
          >
            <span className="relative block aspect-4/3">
              <Image src={coverImage} alt="" fill sizes="(min-width: 30rem) 28rem, 92vw" className="object-cover" />
            </span>
            <span className="block border-t-8 border-green p-6">
              <span className="subhead block text-heading">Open the company profile</span>
              <span className="mt-1 block text-haze">PDF document</span>
            </span>
          </a>
        </div>
      </section>
    </>
  );
}
