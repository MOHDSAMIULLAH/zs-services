import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { formatAddress } from "@/config/placeholders";
import { siteConfig } from "@/config/site";
import { emailHref, phoneHref, WHATSAPP_GREETING, whatsappHref } from "@/lib/contact-links";

type RowProps = { readonly label: string; readonly value: string; readonly action?: ReactNode };

function Row({ label, value, action }: RowProps) {
  return (
    <div className="border-b border-line py-4">
      <dt className="text-[0.95rem] text-slate">{label}</dt>
      <dd className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 font-semibold">
        <span className="min-w-0 [overflow-wrap:anywhere]">{value}</span>
        {action}
      </dd>
    </div>
  );
}

/** An action stays visible but switched off until its contact detail is set in the site config. */
function ContactAction({ href, children }: { readonly href: string | null; readonly children: string }) {
  if (href) {
    return (
      <ButtonLink href={href} variant="outline-navy" size="compact">
        {children}
      </ButtonLink>
    );
  }
  return (
    <span className="inline-flex min-h-11 items-center border border-dashed border-slate/60 px-4 py-2 text-[0.95rem] font-semibold text-slate">
      {children}
      <span className="sr-only"> (not available yet)</span>
    </span>
  );
}

export function ContactDetails() {
  return (
    <dl className="border-t border-line">
      <Row label="Business name" value={siteConfig.name} />
      <Row label="Phone" value={siteConfig.phone} action={<ContactAction href={phoneHref()}>Call now</ContactAction>} />
      <Row
        label="WhatsApp"
        value={siteConfig.whatsapp}
        action={<ContactAction href={whatsappHref(WHATSAPP_GREETING)}>Open WhatsApp</ContactAction>}
      />
      <Row label="Email" value={siteConfig.email} action={<ContactAction href={emailHref()}>Send email</ContactAction>} />
      <Row label="Office address" value={formatAddress()} />
      <Row label="Service location" value={siteConfig.serviceAreaSummary} />
    </dl>
  );
}
