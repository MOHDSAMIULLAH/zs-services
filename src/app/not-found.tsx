import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="on-dark blueprint-grid grid min-h-svh content-center bg-navy text-white">
      <div className="wrap pt-28 pb-24">
        <h1 className="display text-display">This page is not on the drawings</h1>
        <p className="mt-6 max-w-[52ch] text-lead text-haze">
          The address may have changed, or the link may be incomplete. Head back to the home page or look through
          our services.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/">Go to the home page</ButtonLink>
          <ButtonLink href="/services" variant="outline-light">
            Explore Our Services
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
