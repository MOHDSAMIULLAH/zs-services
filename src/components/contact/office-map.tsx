import { MapPin } from "lucide-react";
import { formatAddress, isConfigured } from "@/config/placeholders";
import { siteConfig } from "@/config/site";

export function OfficeMap() {
  if (isConfigured(siteConfig.googleMapsEmbedUrl)) {
    return (
      <iframe
        src={siteConfig.googleMapsEmbedUrl}
        title="Office location on Google Maps"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-96 w-full border-0"
      />
    );
  }
  return (
    <div className="on-dark blueprint-grid grid h-72 place-items-center bg-navy px-6 text-center text-white">
      <div>
        <MapPin aria-hidden="true" className="mx-auto size-9 text-green" strokeWidth={1.5} />
        <p className="subhead mt-3 text-lg">Google Maps location</p>
        <p className="mt-1 text-haze">{formatAddress()}</p>
      </div>
    </div>
  );
}
