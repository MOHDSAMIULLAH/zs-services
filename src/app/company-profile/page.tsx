import type { Metadata } from "next";
import Image from "next/image";
import technicianImage from "@/assets/images/about/pump-technician.jpg";
import ceilingImage from "@/assets/images/hero/ceiling-services-installation.jpg";
import commercialImage from "@/assets/images/industries/commercial-buildings.jpg";
import officeImage from "@/assets/images/industries/corporate-offices.jpg";
import educationImage from "@/assets/images/industries/education.jpg";
import healthcareImage from "@/assets/images/industries/healthcare.jpg";
import industrialImage from "@/assets/images/industries/industrial.jpg";
import infrastructureImage from "@/assets/images/industries/infrastructure.jpg";
import residentialImage from "@/assets/images/industries/residential.jpg";
import mallImage from "@/assets/images/industries/shopping-malls.jpg";
import siteTeamImage from "@/assets/images/pages/about.jpg";
import drawingImage from "@/assets/images/pages/contact.jpg";
import towerImage from "@/assets/images/pages/industries.jpg";
import scaffoldImage from "@/assets/images/pages/projects.jpg";
import pipeWallImage from "@/assets/images/pages/services.jpg";
import hoseReelImage from "@/assets/images/profile/hose-reel-and-alarm.jpg";
import metroImage from "@/assets/images/profile/metro-viaduct.jpg";
import pumpRoomImage from "@/assets/images/profile/pump-room.jpg";
import sprinklersImage from "@/assets/images/profile/sprinklers.jpg";
import valvesImage from "@/assets/images/profile/valves.jpg";
import hoseRackImage from "@/assets/images/projects/sample-hose-rack.jpg";
import outdoorUnitsImage from "@/assets/images/projects/sample-hvac-outdoor-units.jpg";
import callPointImage from "@/assets/images/projects/sample-manual-call-point.jpg";
import plantPipingImage from "@/assets/images/projects/sample-mep-plant-piping.jpg";
import plantRoomImage from "@/assets/images/projects/sample-plumbing-plant-room.jpg";
import sprinklerPipeImage from "@/assets/images/projects/sample-sprinkler-pipework.jpg";
import yardHydrantImage from "@/assets/images/projects/sample-yard-hydrant.jpg";
import hvacImage from "@/assets/images/services/hvac.jpg";
import mepImage from "@/assets/images/services/mep.jpg";
import { FeatureSheet, PairSheet } from "@/components/profile/service-sheets";
import { bodyClasses, DashItem, Photo, Sheet, titleClasses } from "@/components/profile/sheet";
import { formatAddress } from "@/config/placeholders";
import { siteConfig } from "@/config/site";
import { milestones, mission, partnerReasons, strengths, vision, workProcess } from "@/content/company";
import { currentSites } from "@/content/current-work";
import { figures } from "@/content/figures";
import { industries } from "@/content/industries";
import { projectExperience, workExperience } from "@/content/project-experience";
import { pageMetadata } from "@/lib/metadata";

/** Source of the downloadable PDF. `npm run build:profile` prints this page. Visitors get the PDF instead. */
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Company Profile",
    description: "Experience, projects and services of an MEP, fire fighting and HVAC contractor in Delhi NCR.",
    path: "/company-profile",
  }),
  robots: { index: false },
};

/** Keyed by name, so a renamed industry shows without a picture instead of with a wrong one. */
const industryImages = new Map([
  ["Commercial Buildings", commercialImage],
  ["Residential Developments", residentialImage],
  ["Hospitals & Healthcare", healthcareImage],
  ["Educational Institutions", educationImage],
  ["Corporate Offices", officeImage],
  ["Shopping Malls", mallImage],
  ["Industrial Facilities", industrialImage],
  ["Infrastructure Projects", infrastructureImage],
]);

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
        <Photo image={ceilingImage} className="h-[34rem] border-b-8 border-green" />
        <div className={bodyClasses}>
          <Image src={src} width={width} height={height} alt={siteConfig.name} loading="eager" className="h-24 w-auto" />
          <h1 className="subhead mt-10 text-[2.4rem] leading-tight">Company profile</h1>
          <p className="subhead mt-5 max-w-[24ch] text-[1.9rem] leading-snug text-green">
            Around 10 years of experience in MEP, fire fighting and HVAC works
          </p>
          <p className="mt-4 text-lg text-haze">Infrastructure, commercial, residential and industrial projects.</p>
        </div>
      </Sheet>

      <Sheet page={2}>
        <Photo image={siteTeamImage} className="h-[27rem] border-b-8 border-green" />
        <div className={bodyClasses}>
          <h2 className={titleClasses}>About {siteConfig.name}</h2>
          <p className="mt-6 text-2xl leading-relaxed">
            We carry out MEP, fire fighting and HVAC works for infrastructure, commercial, residential and industrial
            projects across Delhi NCR and pan-India.
          </p>
          <p className="mt-6 border-t border-navy pt-6 text-lg leading-relaxed text-slate">
            Our workforce includes engineers, supervisors, technicians, fitters and welders. We work towards building
            long-term associations with builders, developers, architects, consultants and contractors.
          </p>
        </div>
      </Sheet>

      <Sheet page={3}>
        <Photo image={towerImage} className="h-[30rem] border-b-8 border-green" />
        <div className={bodyClasses}>
          <h2 className={titleClasses}>Mission and vision</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-10">
            {[mission, vision].map(({ title, detail }) => (
              <div key={title} className="border-t-4 border-navy pt-4">
                <h3 className="subhead text-xl">{title}</h3>
                <p className="mt-3 leading-relaxed text-slate">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </Sheet>

      <Sheet page={4}>
        <div className={bodyClasses}>
          <h2 className={titleClasses}>Our experience</h2>
          <p className="display mt-6 text-[13rem] leading-[0.8]">10</p>
          <p className="subhead mt-6 w-fit border-t-8 border-green pt-4 text-2xl">Around 10 years of experience</p>
          <p className="mt-4 max-w-[52ch] text-lg text-slate">
            In site execution, project coordination, technical supervision and installation.
          </p>
          <ul className="mt-8 grid grid-cols-3 gap-6">
            {figures.map(({ value, label }) => (
              <li key={label} className="border-t-2 border-navy pt-3">
                <span className="display block text-5xl">{value}</span>
                <span className="mt-2 block text-sm leading-snug text-slate">{label}</span>
              </li>
            ))}
          </ul>
        </div>
        <Photo image={technicianImage} className="mb-2 h-72" />
      </Sheet>

      <Sheet page={5}>
        <Photo image={metroImage} className="h-[22rem] border-b-8 border-green" />
        <div className={bodyClasses}>
          <h2 className={titleClasses}>On site today</h2>
          <p className="mt-3 text-lg text-slate">Our teams are working at these locations now.</p>
          <ul className="mt-7 border-t-2 border-navy">
            {currentSites.map(({ name, location, scope }) => (
              <li key={name} className="border-b border-line py-5">
                <h3 className="subhead text-xl">{name}</h3>
                <p className="mt-1 text-slate">{scope ? `${scope}, ${location}` : location}</p>
              </li>
            ))}
          </ul>
        </div>
      </Sheet>

      <Sheet page={6}>
        <div className={bodyClasses}>
          <h2 className={titleClasses}>Clients and project experience</h2>
          <table className="mt-8 w-full border-collapse text-left">
            <thead className="bg-navy text-white">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">Client or project</th>
                <th scope="col" className="px-5 py-3 font-semibold">Services provided</th>
              </tr>
            </thead>
            <tbody>
              {projectExperience.map(({ name, scope }) => (
                <tr key={name} className="border-b border-line align-top">
                  <th scope="row" className="w-2/5 px-5 py-4 font-semibold">{name}</th>
                  <td className="px-5 py-4 text-slate">{scope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Photo image={scaffoldImage} className="mt-auto mb-2 h-80" />
      </Sheet>

      <Sheet page={7}>
        <div className="grid grid-cols-2 gap-1.5 border-b-8 border-green">
          <Photo image={plantPipingImage} className="h-80" />
          <Photo image={sprinklerPipeImage} className="h-80" />
        </div>
        <div className={bodyClasses}>
          <h2 className={titleClasses}>What our teams have worked on</h2>
          <ul className="mt-8 text-lg">
            {workExperience.map((work) => (
              <li key={work} className="border-t border-line py-3 last:border-b">{work}</li>
            ))}
          </ul>
        </div>
      </Sheet>

      <Sheet page={8}>
        <div className={bodyClasses}>
          <h2 className={titleClasses}>Milestones</h2>
          <p className="mt-3 text-lg text-slate">How our experience has grown, project by project.</p>
          <ol className="mt-12 ml-2 border-l-8 border-navy">
            {milestones.map(({ title, detail }) => (
              <li key={title} className="relative pb-11 pl-12 before:absolute before:top-3 before:-left-3 before:h-2 before:w-10 before:bg-green last:pb-0">
                <h3 className="subhead text-xl">{title}</h3>
                <p className="mt-1.5 max-w-[56ch] text-slate">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </Sheet>

      <Sheet page={9}>
        <div className={bodyClasses}>
          <h2 className={titleClasses}>Why work with us</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-10">
            {partnerReasons.map(({ title, detail }) => (
              <li key={title} className="border-t border-line py-5">
                <h3 className="subhead text-lg leading-snug">{title}</h3>
                <p className="mt-2 text-[0.95rem] text-slate">{detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <Photo image={ceilingImage} className="mt-auto mb-2 h-72" />
      </Sheet>

      <Sheet page={10} isDark>
        <div className={bodyClasses}>
          <h2 className="subhead text-[2.4rem] leading-tight">Our strengths</h2>
          <p className="mt-3 text-lg text-haze">What we bring to every project, from the first drawing to handover.</p>
          <ul className="mt-10 grid grid-cols-2 gap-5">
            {strengths.map(({ title, detail }, index) => (
              <li key={title} className="flex min-h-[22rem] flex-col border-t-8 border-green bg-white p-7 text-navy">
                <span aria-hidden="true" className="display text-6xl">0{index + 1}</span>
                <h3 className="subhead mt-14 min-h-16 text-2xl leading-tight">{title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-slate">{detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </Sheet>

      <FeatureSheet page={11} id="mep" images={[mepImage, plantRoomImage]} />
      <FeatureSheet page={12} id="fire-fighting" images={[pumpRoomImage, yardHydrantImage]} />
      <PairSheet page={13} items={[{ id: "fire-alarm", image: hoseReelImage }, { id: "fire-suppression", image: callPointImage }]} />
      <PairSheet page={14} items={[{ id: "fire-extinguisher-supply", image: hoseRackImage }, { id: "fire-extinguisher-refilling", image: valvesImage }]} />
      <FeatureSheet page={15} id="hvac" images={[hvacImage, outdoorUnitsImage]} />
      <FeatureSheet page={16} id="annual-maintenance" images={[sprinklersImage, pipeWallImage]} />

      <Sheet page={17}>
        <div className={bodyClasses}>
          <h2 className={titleClasses}>Industries we serve</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4">
            {industries.map(({ name, need }) => {
              const image = industryImages.get(name);
              return (
                <li key={name} className={image ? undefined : "col-span-2 border-t border-line pt-3"}>
                  {image && <Photo image={image} className="mb-2 h-28" />}
                  <h3 className="subhead text-base">{name}</h3>
                  <p className="text-sm leading-snug text-slate">{need}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </Sheet>

      <Sheet page={18}>
        <Photo image={drawingImage} className="h-80 border-b-8 border-green" />
        <div className={bodyClasses}>
          <h2 className={titleClasses}>How we deliver a project</h2>
          <ol className="mt-8 border-b border-line">
            {workProcess.map(({ title, detail }, index) => (
              <li key={title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-line py-4">
                <span className="subhead text-xl text-blue-ink">{index + 1}</span>
                <div>
                  <h3 className="subhead text-lg leading-snug">{title}</h3>
                  <ul className="text-slate">
                    <DashItem>{detail}</DashItem>
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Sheet>

      <Sheet page={19} isDark>
        <div className={bodyClasses}>
          <p className="subhead pt-10 text-5xl leading-tight">
            Engineering excellence.
            <br />
            Quality execution.
            <br />
            Reliable solutions.
          </p>
          <h2 className="subhead mt-20 text-[2.4rem] leading-tight">Talk to us</h2>
          <dl className="mt-6 border-b border-white/25">
            {contactRows.map(({ label, value }) => (
              <div key={label} className="grid gap-x-8 border-t border-white/25 py-4 sm:grid-cols-[10rem_1fr]">
                <dt className="text-haze">{label}</dt>
                <dd className="text-lg font-semibold [overflow-wrap:anywhere]">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-sm text-haze">
            Pictures in this profile are illustrations and stock photographs of typical work. They are not photographs
            of {siteConfig.name} projects.
          </p>
        </div>
      </Sheet>
    </div>
  );
}
