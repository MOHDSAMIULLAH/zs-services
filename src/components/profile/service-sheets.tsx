import type { StaticImageData } from "next/image";
import type { Service, ServiceId } from "@/content/services";
import { findService } from "@/content/services";
import { bodyClasses, DashItem, Photo, Sheet, titleClasses } from "./sheet";

/** A removed service fails the build here, instead of leaving an empty page. */
function requireService(id: ServiceId): Service {
  const service = findService(id);
  if (!service) throw new Error(`The company profile needs the service "${id}", which is not on sale.`);
  return service;
}

type FeatureSheetProps = {
  readonly page: number;
  readonly id: ServiceId;
  readonly images: readonly [StaticImageData, StaticImageData];
};

/** One service on its own page, with every item of its scope explained. */
export function FeatureSheet({ page, id, images }: FeatureSheetProps) {
  const { name, overview, scope } = requireService(id);
  return (
    <Sheet page={page}>
      <div className="grid grid-cols-[3fr_2fr] gap-1.5 border-b-8 border-green">
        {images.map((image) => (
          <Photo key={image.src} image={image} className="h-96" />
        ))}
      </div>
      <div className={bodyClasses}>
        <h2 className={titleClasses}>{name}</h2>
        <p className="mt-4 text-lg leading-relaxed text-slate">{overview}</p>
        <dl className="mt-8 grid grid-cols-2 gap-x-10">
          {scope.map((item) => (
            <div key={item.name} className="border-t border-line py-3">
              <dt className="subhead text-base">{item.name}</dt>
              <dd className="mt-1 text-sm leading-normal text-slate">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Sheet>
  );
}

type PairSheetProps = {
  readonly page: number;
  readonly items: ReadonlyArray<{ readonly id: ServiceId; readonly image: StaticImageData }>;
};

/** Two related services sharing a page. */
export function PairSheet({ page, items }: PairSheetProps) {
  return (
    <Sheet page={page}>
      {items.map(({ id, image }) => {
        const { name, summary, scope } = requireService(id);
        return (
          <div key={id} className="pb-2">
            <Photo image={image} className="h-64 border-b-8 border-green" />
            <div className="px-10 pt-6 sm:px-16">
              <h2 className="subhead text-[1.7rem] leading-tight">{name}</h2>
              <p className="mt-2 text-slate">{summary}</p>
              <ul className="mt-3 grid grid-cols-2 gap-x-8 text-[0.95rem] leading-snug">
                {scope.map((item) => (
                  <DashItem key={item.name}>{item.name}</DashItem>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </Sheet>
  );
}
