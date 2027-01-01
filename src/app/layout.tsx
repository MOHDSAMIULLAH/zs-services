import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import type { ReactNode } from "react";
import { FloatingContact } from "@/components/layout/floating-contact";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import { MotionProvider } from "@/components/layout/motion-provider";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { JsonLdScript } from "@/components/ui/json-ld";
import { getSiteUrl } from "@/config/placeholders";
import { localBusinessJsonLd } from "@/lib/structured-data";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#101c2c",
  viewportFit: "cover",
};

/** Scroll reveals start hidden. Without JavaScript nothing would reveal them, so show them at once. */
const NO_SCRIPT_STYLES =
  "[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}";

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="en-IN" className={archivo.variable} data-scroll-behavior="smooth">
      <body className="antialiased">
        <noscript>
          <style>{NO_SCRIPT_STYLES}</style>
        </noscript>
        <a
          href="#main"
          className="fixed top-3 left-3 z-50 -translate-y-24 bg-green px-5 py-3 font-semibold text-navy focus:translate-y-0 print:hidden"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <SiteFooter />
          <MobileActionBar />
          <FloatingContact />
        </MotionProvider>
        <JsonLdScript data={localBusinessJsonLd()} />
      </body>
    </html>
  );
}
