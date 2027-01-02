/**
 * Single source of truth for every business detail on the website.
 *
 * Replace each "[...]" placeholder with the real value. Until a value is replaced,
 * the site shows the placeholder text and switches off the link that depends on it,
 * so visitors never reach a made-up number or address.
 *
 * Run `npm run check:config` to list what is still missing before launch.
 */

export type SocialLink = {
  readonly label: string;
  readonly url: string;
};

export type SiteConfig = {
  readonly name: string;
  /** Path to a logo in /public. It sits on a dark background, so use the light version. */
  readonly logo: { readonly src: string; readonly width: number; readonly height: number };
  /** International format, for example "+91 98765 00000". */
  readonly phone: string;
  /** International format. Used for wa.me links and the enquiry fallback. */
  readonly whatsapp: string;
  readonly email: string;
  readonly address: {
    readonly street: string;
    readonly locality: string;
    readonly region: string;
    readonly postalCode: string;
  };
  /** Production URL with protocol and no trailing slash, for example "https://www.example.com". */
  readonly url: string;
  /** The "src" of a Google Maps embed, starting with https://www.google.com/maps/embed */
  readonly googleMapsEmbedUrl: string;
  readonly serviceAreaSummary: string;
  readonly socialLinks: readonly SocialLink[];
  /** Date the legal pages were last reviewed, for example "15 January 2027". */
  readonly legalReviewedOn: string;
};

export const siteConfig: SiteConfig = {
  name: "ZS Services",
  logo: { src: "/logo.svg", width: 2052, height: 488 },
  phone: "+91 99908 85712",
  whatsapp: "+91 93049 46935",
  email: "zsservices215@gmail.com",
  address: {
    street: "Zakir Nagar, Okhla",
    locality: "New Delhi",
    region: "Delhi",
    postalCode: "110025",
  },
  url: "[YOUR WEBSITE URL]",
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d876.0063484111369!2d77.28014361683994!3d28.569000172392624!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce38928f28047%3A0xf5021d371021ff5!2s256%2C%20Jogabai%20Extension%2C%20Zakir%20Nagar%2C%20Okhla%2C%20New%20Delhi%2C%20Delhi%20110025!5e0!3m2!1sen!2sin!4v1798873694492!5m2!1sen!2sin",
  serviceAreaSummary: "Delhi NCR (Noida, Greater Noida, Ghaziabad and nearby areas) and pan-India",
  socialLinks: [],
  legalReviewedOn: "[DATE]",
};

/**
 * Inbox that receives enquiry form submissions. Exported on its own so that it is
 * only ever imported by server code and never reaches the browser bundle.
 */
export const enquiryRecipientEmail = "zsservices215@gmail.com";

/** Printed from the /company-profile page by `npm run build:profile`. */
export const companyProfilePath = "/zs-services-company-profile.pdf";

export type ServiceLocation = {
  readonly name: string;
  /** Real coordinates, used to place the city on the service map. */
  readonly latitude: number;
  readonly longitude: number;
};

export const serviceLocations: readonly ServiceLocation[] = [
  { name: "Noida", latitude: 28.5355, longitude: 77.391 },
  { name: "Greater Noida", latitude: 28.4744, longitude: 77.504 },
  { name: "Delhi", latitude: 28.6139, longitude: 77.209 },
  { name: "Ghaziabad", latitude: 28.6692, longitude: 77.4538 },
  { name: "Gurugram", latitude: 28.4595, longitude: 77.0266 },
  { name: "Faridabad", latitude: 28.4089, longitude: 77.3178 },
];
