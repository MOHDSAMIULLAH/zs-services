import { MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { phoneHref, WHATSAPP_GREETING, whatsappHref } from "@/lib/contact-links";

/** Thumb-reach actions for visitors arriving from WhatsApp. Call and WhatsApp appear once configured. */
export function MobileActionBar() {
  const phone = phoneHref();
  const whatsapp = whatsappHref(WHATSAPP_GREETING);
  return (
    <nav aria-label="Quick contact" className="on-dark fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-white/12 bg-navy px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))] md:hidden print:hidden">
      {phone && (
        <ButtonLink href={phone} variant="outline-light" size="compact" className="flex-auto whitespace-nowrap">
          <Phone aria-hidden="true" className="size-4.5 shrink-0" />
          Call
        </ButtonLink>
      )}
      {whatsapp && (
        <ButtonLink href={whatsapp} variant="outline-light" size="compact" className="flex-auto whitespace-nowrap">
          <MessageCircle aria-hidden="true" className="size-4.5 shrink-0" />
          WhatsApp
        </ButtonLink>
      )}
      <ButtonLink href="/contact#enquiry" size="compact" className="flex-auto whitespace-nowrap">
        Get a quote
      </ButtonLink>
    </nav>
  );
}
