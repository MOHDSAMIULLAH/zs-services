import type { Faq } from "@/content/services";

/** Native disclosure widgets: they work without JavaScript, and find-in-page opens a closed answer. */
export function FaqList({ faqs }: { readonly faqs: readonly Faq[] }) {
  return (
    <div className="border-t-2 border-navy">
      {faqs.map(({ question, answer }) => (
        <details key={question} className="faq border-b border-line">
          <summary className="subhead flex min-h-14 items-start gap-4 py-4 text-lg leading-snug hover:text-blue-ink">{question}</summary>
          <p className="max-w-[62ch] pb-6 pl-9 text-slate">{answer}</p>
        </details>
      ))}
    </div>
  );
}
