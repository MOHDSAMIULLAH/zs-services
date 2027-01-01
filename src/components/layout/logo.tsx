import Image from "next/image";
import { siteConfig } from "@/config/site";

export function Logo() {
  const { src, width, height } = siteConfig.logo;
  return <Image src={src} width={width} height={height} alt={siteConfig.name} loading="eager" className="h-10 w-auto lg:h-11" />;
}
