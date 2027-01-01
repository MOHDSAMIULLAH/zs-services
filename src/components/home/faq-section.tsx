import { FaqList } from "@/components/ui/faq-list";
import { homeFaqs } from "@/content/home-faqs";

export function FaqSection() {
  return (
    <section aria-labelledby="faq-heading" className="section-space bg-white">
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <h2 id="faq-heading" className="display text-title">
          Before you call
        </h2>
        <FaqList faqs={homeFaqs} />
      </div>
    </section>
  );
}
