import { isConfigured } from "@/config/placeholders";
import { siteConfig } from "@/config/site";

function digitsOf(value: string): string {
  return value.replace(/\D/g, "");
}

/** Each builder returns null until the matching value is filled in within the site config. */
export function phoneHref(phone: string = siteConfig.phone): string | null {
  return isConfigured(phone) ? `tel:+${digitsOf(phone)}` : null;
}

export function emailHref(email: string = siteConfig.email): string | null {
  return isConfigured(email) ? `mailto:${email.trim()}` : null;
}

export function whatsappHref(
  message: string,
  whatsapp: string = siteConfig.whatsapp,
): string | null {
  if (!isConfigured(whatsapp)) return null;
  return `https://wa.me/${digitsOf(whatsapp)}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_GREETING =
  "Hello, I would like to discuss a project requirement.";
