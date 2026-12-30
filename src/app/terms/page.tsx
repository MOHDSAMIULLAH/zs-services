import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/ui/legal-page";
import { siteConfig } from "@/config/site";
import { imageCredits } from "@/content/image-credits";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "The terms that apply when you use this website and send a project enquiry through it.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" path="/terms">
      <p>These terms apply to the use of this website, which is operated by {siteConfig.name}.</p>
      <section>
        <h2>Information on this website</h2>
        <p>
          Service descriptions are for general information. The scope, materials, timelines and price of any work
          are set only by a written quotation, work order or contract agreed by both parties.
        </p>
      </section>
      <section>
        <h2>Enquiries</h2>
        <p>Sending an enquiry does not create a contract and does not oblige either party to go ahead with a project.</p>
      </section>
      <section>
        <h2>Files you send</h2>
        <p>Send only drawings and documents that you are allowed to share. We use them to assess your requirement.</p>
      </section>
      <section>
        <h2>Images</h2>
        <p>
          Some photographs on this website are illustrative. Gallery images marked as samples do not show projects
          we have completed.
        </p>
        <p className="mt-4">These photographs were cropped or resized and are used under Creative Commons licences:</p>
        <ul>
          {imageCredits.map(({ subject, author, sourceUrl, license, licenseUrl }) => (
            <li key={sourceUrl}>
              <a href={sourceUrl}>{subject}</a> by {author}, <a href={licenseUrl}>{license}</a>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Links to other services</h2>
        <p>WhatsApp, Google Maps and other linked services are run by other companies under their own terms.</p>
      </section>
      <section>
        <h2>Questions</h2>
        <p>
          Ask us about these terms through the <Link href="/contact">contact page</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
