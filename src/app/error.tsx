"use client";

import { Button, ButtonLink } from "@/components/ui/button";

export default function ErrorPage({ reset }: { readonly reset: () => void }) {
  return (
    <section className="on-dark blueprint-grid grid min-h-svh content-center bg-navy text-white">
      <div className="wrap pt-28 pb-24">
        <h1 className="display text-title">This page could not be loaded</h1>
        <p className="mt-5 max-w-[52ch] text-lead text-haze">Try again. If it keeps failing, use the contact page.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button onClick={reset}>Try again</Button>
          <ButtonLink href="/contact" variant="outline-light">
            Go to contact
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
