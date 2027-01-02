import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { legalNavigation, mainNavigation, type NavigationItem } from "@/config/navigation";
import { formatAddress } from "@/config/placeholders";
import { companyProfilePath, serviceLocations, siteConfig } from "@/config/site";
import { serviceAreaPath, serviceAreas } from "@/content/locations";
import { servicePath, services } from "@/content/services";
import { emailHref, phoneHref, WHATSAPP_GREETING, whatsappHref } from "@/lib/contact-links";
import { Logo } from "./logo";

const linkClasses =
  "inline-flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline md:min-h-9";

function FooterColumn({ title, children }: { readonly title: string; readonly children: ReactNode }) {
  return (
    <div>
      <h2 className="subhead mb-3 text-base text-white">{title}</h2>
      {children}
    </div>
  );
}

function FooterLinks({ items }: { readonly items: readonly NavigationItem[] }) {
  return (
    <ul>
      {items.map(({ label, href }) => (
        <li key={href}>
          <Link href={href} className={linkClasses}>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

const areaPathByName = new Map(serviceAreas.map(({ name, slug }) => [name, serviceAreaPath(slug)]));

export function SiteFooter() {
  const phone = phoneHref();
  const email = emailHref();
  const whatsapp = whatsappHref(WHATSAPP_GREETING);

  return (
    <footer className="on-dark blueprint-grid bg-navy-deep pb-24 text-haze md:pb-0 print:hidden">
      <div className="wrap grid gap-x-10 gap-y-12 py-16 sm:grid-cols-2 md:pb-20 lg:grid-cols-[1.5fr_1.4fr_1fr_1fr_1.3fr] lg:py-20">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" aria-label={`${siteConfig.name} home`} className="inline-block">
            <Logo />
          </Link>
          <p className="mt-5 max-w-[34ch]">
            MEP, fire fighting and HVAC works for builders, developers, consultants and contractors across Delhi NCR and
            pan-India.
          </p>
          <ButtonLink
            href={whatsapp ?? "/contact#enquiry"}
            variant="outline-light"
            className="mt-6"
          >
            {whatsapp ? "Chat on WhatsApp" : "Send an enquiry"}
          </ButtonLink>
        </div>

        <FooterColumn title="Services">
          <FooterLinks items={services.map(({ id, name }) => ({ label: name, href: servicePath(id) }))} />
        </FooterColumn>

        <FooterColumn title="Service locations">
          <ul>
            {serviceLocations.map(({ name }) => {
              const path = areaPathByName.get(name);
              return (
                <li key={name} className="flex min-h-9 items-center">
                  {path ? (
                    <Link href={path} className={linkClasses}>
                      {name}
                    </Link>
                  ) : (
                    name
                  )}
                </li>
              );
            })}
            <li>
              <Link href="/locations" className={linkClasses}>
                All service areas
              </Link>
            </li>
          </ul>
        </FooterColumn>

        <FooterColumn title="Quick links">
          <FooterLinks items={mainNavigation} />
          <Link href="/partners" className={`${linkClasses} flex`}>
            Vendors and subcontractors
          </Link>
          <a href={companyProfilePath} download className={linkClasses}>
            Company profile (PDF)
          </a>
        </FooterColumn>

        <FooterColumn title="Contact">
          <address className="space-y-2 not-italic [overflow-wrap:anywhere]">
            <p>{phone ? <a href={phone} className={linkClasses}>{siteConfig.phone}</a> : siteConfig.phone}</p>
            <p>{email ? <a href={email} className={linkClasses}>{siteConfig.email}</a> : siteConfig.email}</p>
            <p>{formatAddress()}</p>
          </address>
          {siteConfig.socialLinks.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-x-5">
              {siteConfig.socialLinks.map(({ label, url }) => (
                <li key={url}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className={linkClasses}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </FooterColumn>
      </div>

      <div className="border-t border-white/12">
        <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-2 py-5 text-[0.95rem]">
          <p>&copy; {siteConfig.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6">
            {legalNavigation.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className={linkClasses}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
