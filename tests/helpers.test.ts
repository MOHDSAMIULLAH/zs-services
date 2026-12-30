import { describe, expect, it } from "vitest";
import { isConfigured } from "@/config/placeholders";
import { emailHref, phoneHref, whatsappHref } from "@/lib/contact-links";
import { uuidv7 } from "@/lib/uuidv7";

describe("contact links", () => {
  it("stay off while the config holds placeholders", () => {
    expect(isConfigured("[YOUR PHONE NUMBER]")).toBe(false);
    expect(isConfigured("  ")).toBe(false);
    expect(phoneHref("[YOUR PHONE NUMBER]")).toBeNull();
    expect(emailHref("[YOUR BUSINESS EMAIL]")).toBeNull();
    expect(whatsappHref("Hi", "[YOUR WHATSAPP NUMBER]")).toBeNull();
  });

  it("are built from configured values", () => {
    expect(phoneHref("+91 98765-00000")).toBe("tel:+919876500000");
    expect(whatsappHref("A & B", "+91 98765 00000")).toBe("https://wa.me/919876500000?text=A%20%26%20B");
  });
});

describe("uuidv7", () => {
  it("has the right version, variant and timestamp, and does not repeat", () => {
    const now = 1735689600000;
    const id = uuidv7(now);
    expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(parseInt(id.replace("-", "").slice(0, 12), 16)).toBe(now);
    expect(new Set(Array.from({ length: 500 }, () => uuidv7(now))).size).toBe(500);
  });
});
