import Image from "next/image";
import platformImage from "@/assets/images/current-work/metro-platform.jpg";
import { ImageReveal } from "@/components/ui/reveal";
import { currentSites } from "@/content/current-work";

export function CurrentWorkSection() {
  return (
    <section aria-labelledby="current-work-heading" className="bg-mist">
      <div className="grid lg:grid-cols-2">
        <div className="wrap section-space lg:mr-0 lg:max-w-[43rem] lg:pr-16">
          <h2 id="current-work-heading" className="display text-title">
            On site today
          </h2>
          <p className="mt-5 max-w-[48ch] text-lead text-slate">
            We bring around 10 years of experience to fire fighting, plumbing and MEP works. Our teams are
            working at these locations now.
          </p>
          <ul className="mt-9 border-t-2 border-navy">
            {currentSites.map(({ name, location, scope }) => (
              <li key={name} className="border-b border-line py-5">
                <h3 className="subhead text-heading">{name}</h3>
                <p className="mt-1 text-slate">{scope ? `${scope}, ${location}` : location}</p>
              </li>
            ))}
          </ul>
        </div>
        <figure className="relative">
          <ImageReveal className="relative aspect-4/3 overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[38rem]">
            <Image
              src={platformImage}
              alt="Metro platform beneath an arched steel roof, with tracks running into the distance"
              fill
              sizes="(min-width: 64rem) 50vw, 100vw"
              className="object-cover"
            />
          </ImageReveal>
          <figcaption className="absolute bottom-0 left-0 bg-white px-3 py-1.5 text-sm font-semibold">
            Representative image, not our site
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
