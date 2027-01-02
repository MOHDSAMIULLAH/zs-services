import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

type SheetProps = { readonly page: number; readonly isDark?: boolean; readonly children: ReactNode };

/** One A4 page in print. On screen it grows with its content. */
export function Sheet({ page, isDark = false, children }: SheetProps) {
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

type PhotoProps = { readonly image: StaticImageData; readonly className: string };

/** Every picture is labelled, so that no reader takes it for one of our own sites. */
export function Photo({ image, className }: PhotoProps) {
  return (
    <div className={cn("relative shrink-0", className)}>
      {/* The browser prints at once, so nothing may wait for scrolling or the image optimiser. */}
      <Image src={image} alt="" fill loading="eager" unoptimized className="object-cover" />
      <span className="absolute right-0 bottom-0 bg-white/90 px-2 py-0.5 text-[0.65rem] text-navy">
        Illustrative image
      </span>
    </div>
  );
}

export const titleClasses = "subhead text-[2.4rem] leading-tight";
export const bodyClasses = "px-10 py-12 sm:px-16";

export function DashItem({ children }: { readonly children: ReactNode }) {
  return (
    <li className="relative py-1.5 pl-5 before:absolute before:top-4 before:left-0 before:h-0.5 before:w-2.5 before:bg-green">
      {children}
    </li>
  );
}
