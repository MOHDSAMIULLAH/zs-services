import Image from "next/image";
import drawingsImage from "@/assets/images/pages/contact.jpg";
import { ProcessTimeline } from "./process-timeline";

export function ProcessSection() {
  return (
    <section aria-labelledby="process-heading" className="section-space bg-white">
      <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-2 xl:gap-x-28">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="process-heading" className="display text-title">
            Our work process
          </h2>
          <p className="mt-5 max-w-[48ch] text-lead text-slate">
            Six steps from your first call to handover, so you always know what happens next.
          </p>
          <div className="relative mt-9 aspect-3/2 overflow-hidden max-lg:hidden">
            <Image
              src={drawingsImage}
              alt="Engineer marking up a construction drawing on a desk"
              fill
              sizes="44vw"
              className="object-cover"
            />
          </div>
        </div>
        <ProcessTimeline />
      </div>
    </section>
  );
}
