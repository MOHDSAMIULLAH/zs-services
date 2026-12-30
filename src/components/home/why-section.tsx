import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { partnerReasons } from "@/content/company";

export function WhySection() {
  return (
    <section aria-labelledby="why-heading" className="section-space bg-mist">
      <div className="wrap">
        <h2 id="why-heading" className="display max-w-[16ch] text-title">
          Why partner with us?
        </h2>
        <RevealGroup as="ul" className="mt-12 grid border-t border-l border-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {partnerReasons.map(({ icon: Icon, title, detail }) => (
            <RevealItem
              as="li"
              key={title}
              className="group border-r border-b border-line p-6 transition-colors duration-300 hover:bg-white lg:min-h-64 lg:p-7"
            >
              <Icon
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-9 text-blue transition-[color,transform] duration-300 ease-out group-hover:-translate-y-1 group-hover:text-green"
              />
              <h3 className="subhead mt-6 text-lg leading-snug lg:mt-10">{title}</h3>
              <p className="mt-2 text-slate">{detail}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
