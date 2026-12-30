import Image from "next/image";
import { siteConfig } from "@/config/site";
import { BRAND_MARK } from "@/lib/brand-mark";

function BrandMark() {
  return (
    <svg viewBox={BRAND_MARK.viewBox} className="size-10 shrink-0" aria-hidden="true">
      <rect width="48" height="48" fill="var(--color-green)" />
      <path
        d={BRAND_MARK.path}
        fill="none"
        stroke="var(--color-navy)"
        strokeWidth={BRAND_MARK.strokeWidth}
        strokeMiterlimit={BRAND_MARK.miterLimit}
      />
    </svg>
  );
}

export function Logo() {
  if (siteConfig.logo) {
    const { src, width, height } = siteConfig.logo;
    return <Image src={src} width={width} height={height} alt={siteConfig.name} className="h-10 w-auto" />;
  }
  return (
    <span className="flex min-w-0 items-center gap-3">
      <BrandMark />
      <span className="subhead text-[1.05rem] leading-tight text-white">{siteConfig.name}</span>
    </span>
  );
}
