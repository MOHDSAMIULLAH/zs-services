import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import hoseReelImage from "@/assets/images/profile/hose-reel-and-alarm.jpg";
import metroImage from "@/assets/images/profile/metro-viaduct.jpg";
import pumpRoomImage from "@/assets/images/profile/pump-room.jpg";
import sprinklersImage from "@/assets/images/profile/sprinklers.jpg";
import valvesImage from "@/assets/images/profile/valves.jpg";
import { formatAddress } from "@/config/placeholders";
import { siteConfig } from "@/config/site";
import { milestones, mission, strengths, vision, workProcess } from "@/content/company";
import { projectExperience, workExperience } from "@/content/project-experience";
import { services, type Service } from "@/content/services";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";

/** Source of the downloadable PDF. `npm run build:profile` prints this page. Visitors get the PDF instead. */
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Company Profile",
    description: "Services, milestones and project experience of an MEP, fire fighting and HVAC contractor in Delhi NCR.",
    path: "/company-profile",
  }),
  robots: { index: false },
};

type SheetProps = { readonly page: number; readonly isDark?: boolean; readonly children: ReactNode };

/** One A4 page in print. On screen it grows with its content. */
function Sheet({ page, isDark = false, children }: SheetProps) {
  return (
    <section
      className={cn(
        "profile-sheet relative mx-auto flex w-full max-w-[210mm] flex-col overflow-hidden",
        isDark ? "bg-navy text-white" : "bg-white",
      )}
    >
      {children}
      <p
        className={cn(
          "mx-10 mt-auto flex justify-between border-t py-5 text-sm sm:mx-16",
          isDark ? "border-white/25 text-haze" : "border-line text-slate",
        )}
      >
        <span>{siteConfig.name} company profile</span>
        <span>{page}</span>
      </p>
    </section>
  );
}

function Banner({ image, className }: { readonly image: StaticImageData; readonly className: string }) {
  return (
    <div className={cn("relative shrink-0 border-b-8 border-green", className)}>
      {/* The browser prints at once, so nothing may wait for scrolling or the image optimiser. */}
      <Image src={image} alt="" fill loading="eager" unoptimized className="object-cover" />
    </div>
  );
}

function DashItem({ children }: { readonly children: ReactNode }) {
  return (
    <li className="relative py-1 pl-5 before:absolute before:top-3 before:left-0 before:h-0.5 before:w-2.5 before:bg-green">
      {children}
    </li>
  );
}

const titleClasses = "subhead text-[2.1rem] leading-tight";
const bodyClasses = "px-10 py-12 sm:px-16";
/** What fits on one A4 page beside a banner. Two sheets hold the whole list. */
const SERVICES_PER_SHEET = 4;

type ServicesSheetProps = {
  readonly page: number;
  readonly title: string;
  readonly items: readonly Service[];
  readonly image: StaticImageData;
};

function ServicesSheet({ page, title, items, image }: ServicesSheetProps) {
  return (
    <Sheet page={page}>
      <Banner image={image} className="h-28" />
      <div className={cn(bodyClasses, "pt-7 pb-4")}>
        <h2 className={titleClasses}>{title}</h2>
        <ul className="mt-5">
          {items.map(({ id, name, summary, scope }) => (
            <li key={id} className="grid gap-x-10 gap-y-3 border-t border-line py-3 sm:grid-cols-2">
              <div>
                <h3 className="subhead text-xl">{name}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-normal text-slate">{summary}</p>
              </div>
              <ul className="text-[0.95rem] leading-snug">
                {scope.map((item) => (
                  <DashItem key={item.name}>{item.name}</DashItem>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </Sheet>
  );
}

const contactRows = [
  { label: "Phone", value: siteConfig.phone },
  { label: "WhatsApp", value: siteConfig.whatsapp },
  { label: "Email", value: siteConfig.email },
  { label: "Office", value: formatAddress() },
  { label: "Service area", value: siteConfig.serviceAreaSummary },
] as const;

export default function CompanyProfilePage() {
  const { src, width, height } = siteConfig.logo;
  return (
    <div className="bg-slate/20 pt-20 print:bg-white print:pt-0">
      <Sheet page={1} isDark>
        <Banner image={pumpRoomImage} className="h-[36rem]" />
        <div className={bodyClasses}>
          <Image src={src} width={width} height={height} alt={siteConfig.name} loading="eager" className="h-24 w-auto" />
          <h1 className="subhead mt-10 text-[2.1rem] leading-tight">Company profile</h1>
          <p className="mt-3 max-w-[44ch] text-lg text-haze">
            MEP, fire fighting and HVAC works for infrastructure, commercial, residential and industrial projects.
          </p>
        </div>
      </Sheet>

      <Sheet page={2}>
        <Banner image={metroImage} className="h-72" />
        <div className={bodyClasses}>
          <h2 className={titleClasses}>About {siteConfig.name}</h2>
          <p className="mt-5 text-xl leading-relaxed">
            We carry out MEP, fire fighting and HVAC works for infrastructure, commercial, residential and industrial
            projects across Delhi NCR and pan-India.
          </p>
          <div className="mt-9 grid gap-x-10 gap-y-7 border-t border-navy pt-7 sm:grid-cols-2">
            <div>
              <h3 className="subhead text-xl">Our people</h3>
              <p className="mt-2 text-slate">A skilled workforce of engineers, supervisors, technicians, fitters and welders.</p>
            </div>
            <div>
              <h3 className="subhead text-xl">Our experience</h3>
              <p className="mt-2 text-slate">
                Around 10 years of practical experience in site execution, project coordination, technical supervision and
                installation.
              </p>
            </div>
          </div>
          <h3 className="subhead mt-9 border-t border-line pt-7 text-xl">What our teams have worked on</h3>
          <ul className="mt-3 grid gap-x-10 text-[0.95rem] leading-snug sm:grid-cols-2">
            {workExperience.map((work) => (
              <DashItem key={work}>{work}</DashItem>
            ))}
          </ul>
        </div>
      </Sheet>

      <Sheet page={3}>
        <Banner image={valvesImage} className="h-72" />
        <div className={bodyClasses}>
          <h2 className={titleClasses}>Mission and vision</h2>
          <div className="mt-7 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {[mission, vision].map(({ title, detail }) => (
              <div key={title} className="border-t-4 border-navy pt-4">
                <h3 className="subhead text-xl">{title}</h3>
                <p className="mt-2 text-slate">{detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-9 bg-mist p-8">
            <h3 className="subhead text-xl">Our strengths</h3>
            <ul className="mt-4 grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {strengths.map(({ title, detail }) => (
                <li key={title}>
                  <span className="font-semibold">{title}</span>
                  <span className="mt-0.5 block text-[0.95rem] leading-normal text-slate">{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Sheet>

      <Sheet page={4}>
        <div className={cn(bodyClasses, "pt-20")}>
          <h2 className={titleClasses}>Milestones</h2>
          <p className="mt-3 max-w-[46ch] text-xl text-slate">How our experience has grown, project by project.</p>
          <ol className="mt-12 ml-2 border-l-8 border-navy">
            {milestones.map(({ title, detail }) => (
              <li key={title} className="relative pb-9 pl-12 before:absolute before:top-3 before:-left-3 before:h-2 before:w-10 before:bg-green last:pb-0">
                <h3 className="subhead text-xl">{title}</h3>
                <p className="mt-1 max-w-[56ch] text-slate">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </Sheet>

      <ServicesSheet page={5} title="Our services" items={services.slice(0, SERVICES_PER_SHEET)} image={sprinklersImage} />
      <ServicesSheet page={6} title="Our services, continued" items={services.slice(SERVICES_PER_SHEET)} image={hoseReelImage} />

      <Sheet page={7}>
        <div className={cn(bodyClasses, "pt-12 pb-6")}>
          <h2 className={titleClasses}>How we deliver a project</h2>
          <ol className="mt-8 border-b border-line">
            {workProcess.map(({ title, detail }, index) => (
              <li key={title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-line py-2 sm:grid-cols-[2rem_13.5rem_1fr]">
                <span className="subhead text-xl text-blue-ink">{index + 1}</span>
                <h3 className="subhead text-lg leading-snug">{title}</h3>
                <p className="text-[0.95rem] text-slate max-sm:col-start-2">{detail}</p>
              </li>
            ))}
          </ol>
          <h2 className={cn(titleClasses, "mt-9")}>Clients and project experience</h2>
          <table className="mt-7 w-full border-collapse text-left">
            <thead className="bg-navy text-white">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">Client or project</th>
                <th scope="col" className="px-5 py-3 font-semibold">Services provided</th>
              </tr>
            </thead>
            <tbody>
              {projectExperience.map(({ name, scope }) => (
                <tr key={name} className="border-b border-line align-top">
                  <th scope="row" className="w-2/5 px-5 py-2.5 font-semibold">{name}</th>
                  <td className="px-5 py-2.5 text-slate">{scope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Sheet>

      <Sheet page={8} isDark>
        <div className={cn(bodyClasses, "pt-24")}>
          <p className="subhead text-5xl leading-tight">
            Engineering excellence.
            <br />
            Quality execution.
            <br />
            Reliable solutions.
          </p>
          <h2 className="subhead mt-20 text-[2.1rem] leading-tight">Talk to us</h2>
          <dl className="mt-6 border-b border-white/25">
            {contactRows.map(({ label, value }) => (
              <div key={label} className="grid gap-x-8 border-t border-white/25 py-4 sm:grid-cols-[10rem_1fr]">
                <dt className="text-haze">{label}</dt>
                <dd className="text-lg font-semibold [overflow-wrap:anywhere]">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-sm text-haze">
            Images in this profile are illustrations of typical systems, not photographs of {siteConfig.name} projects.
          </p>
        </div>
      </Sheet>
    </div>
  );
}
