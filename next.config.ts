import type { NextConfig } from "next";
import { companyProfilePath } from "./src/config/site.ts";

const isDevelopment = process.env.NODE_ENV === "development";

/* Inline scripts stay allowed because prerendered pages cannot carry a per-request nonce. */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDevelopment ? " ws:" : ""}`,
  "frame-src 'self' https://www.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/** Lets the Portfolio page show the profile PDF in a frame. Other websites still cannot. */
const companyProfileHeaders = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
];

/** Pages that were published before the service list changed, and where each one leads now. */
const retiredServicePaths = {
  "/services/plumbing": "/services/mep",
  "/services/electrical": "/services/mep",
  "/services/mechanical-hvac": "/services/hvac",
  "/services/commercial-painting": "/services",
  "/services/industrial-painting": "/services",
  "/services/residential-exterior-painting": "/services",
  "/services/manpower-site-support": "/services",
} as const;

const nextConfig: NextConfig = {
  cacheComponents: true,
  // With this on, unknown service URLs stream with status 200 instead of returning a 404.
  partialPrefetching: false,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  redirects: async () =>
    Object.entries(retiredServicePaths).map(([source, destination]) => ({ source, destination, permanent: true })),
  headers: async () => [
    { source: "/:path*", headers: securityHeaders },
    // The last matching rule wins, so this exception stays below the general one.
    { source: companyProfilePath, headers: companyProfileHeaders },
  ],
};

export default nextConfig;
