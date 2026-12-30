import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/ui/legal-page";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "What information this website collects through its enquiry form, why it is needed and who receives it.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy">
      <p>This policy explains what {siteConfig.name} collects through this website and how it is used.</p>
      <section>
        <h2>Information you give us</h2>
        <p>When you send a project enquiry, we receive:</p>
        <ul>
          <li>your name, designation and company name, if you add it</li>
          <li>your mobile number and email address</li>
          <li>the project location, type of requirement and project details</li>
          <li>any BOQ, drawings or other files you attach</li>
        </ul>
      </section>
      <section>
        <h2>How we use it</h2>
        <p>We use these details to understand your requirement, reply to you, and prepare a quotation or site visit.</p>
      </section>
      <section>
        <h2>Who else handles it</h2>
        <p>
          Enquiries are sent to our inbox through an email delivery provider. Our hosting provider processes
          requests to this website, including your IP address. If you choose to contact us on WhatsApp or open an
          embedded Google map, those companies handle your data under their own policies.
        </p>
      </section>
      <section>
        <h2>Cookies and tracking</h2>
        <p>This website does not set advertising or analytics cookies.</p>
      </section>
      <section>
        <h2>Your choices</h2>
        <p>
          You can ask to see, correct or delete the details you sent us. Use any of the options on our{" "}
          <Link href="/contact">contact page</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
