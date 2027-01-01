import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { FloatingContact } from "@/components/layout/floating-contact";
import { siteConfig } from "@/config/site";
import { phoneHref, WHATSAPP_GREETING, whatsappHref } from "@/lib/contact-links";

it("floating contact shows the phone number and links to the call and the chat", () => {
  const html = renderToStaticMarkup(createElement(FloatingContact));
  expect(html).toContain(siteConfig.phone);
  expect(html).toContain(`href="${phoneHref()}"`);
  expect(html).toContain(`href="${whatsappHref(WHATSAPP_GREETING)}"`);
});
