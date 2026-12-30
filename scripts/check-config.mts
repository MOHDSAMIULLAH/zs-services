/** Lists business details that still hold placeholders. Exits with 1 while any are missing. */
import { isConfigured } from "../src/config/placeholders.ts";
import { enquiryRecipientEmail, siteConfig } from "../src/config/site.ts";

const required: Readonly<Record<string, string>> = {
  name: siteConfig.name,
  phone: siteConfig.phone,
  whatsapp: siteConfig.whatsapp,
  email: siteConfig.email,
  "address.street": siteConfig.address.street,
  "address.locality": siteConfig.address.locality,
  "address.region": siteConfig.address.region,
  "address.postalCode": siteConfig.address.postalCode,
  url: siteConfig.url,
  googleMapsEmbedUrl: siteConfig.googleMapsEmbedUrl,
  legalReviewedOn: siteConfig.legalReviewedOn,
  enquiryRecipientEmail,
};

const missing = Object.entries(required).filter(([, value]) => !isConfigured(value));

if (missing.length === 0) {
  console.log("All business details in src/config/site.ts are filled in.");
} else {
  console.error("Still to fill in within src/config/site.ts:");
  for (const [key, value] of missing) console.error(`  ${key}: ${value}`);
  process.exitCode = 1;
}
