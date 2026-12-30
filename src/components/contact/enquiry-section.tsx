import { EnquiryForm } from "@/components/forms/enquiry-form";
import { ENQUIRY_ANCHOR } from "@/lib/enquiry/links";
import { ContactDetails } from "./contact-details";
import { OfficeMap } from "./office-map";

/** Enquiry form beside the contact details. Used on the home and contact pages. */
export function EnquirySection() {
  return (
    <section id={ENQUIRY_ANCHOR} aria-labelledby="enquiry-heading" className="section-space scroll-mt-0 bg-mist">
      <div className="wrap grid gap-x-14 gap-y-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] xl:gap-x-20">
        <div>
          <h2 id="enquiry-heading" className="display text-title">
            Tell us about your project
          </h2>
          <p className="mt-4 mb-9 max-w-[56ch] text-lead text-slate">
            Share the scope, location and any BOQ or drawings. The more you include, the more useful our first
            reply will be.
          </p>
          <div className="relative overflow-hidden bg-white p-5 sm:p-8 lg:p-10">
            <EnquiryForm />
          </div>
        </div>
        <div>
          <h2 className="display text-heading">Contact us directly</h2>
          <div className="mt-6">
            <ContactDetails />
          </div>
          <div className="mt-8">
            <OfficeMap />
          </div>
        </div>
      </div>
    </section>
  );
}
