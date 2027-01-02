import Link from "next/link";
import { servicePath } from "@/content/services";
import { startingPoints } from "@/content/starting-points";

export function StartingPointsSection() {
  return (
    <section aria-labelledby="starting-heading" className="bg-mist">
      <div className="wrap section-space">
        <h2 id="starting-heading" className="display text-title">
          Not sure where to start?
        </h2>
        <ul className="mt-10 grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
          {startingPoints.map(({ situation, advice, serviceId }) => (
            <li key={situation} className="border-r border-b border-line">
              <Link
                href={servicePath(serviceId)}
                className="group flex h-full flex-col p-6 transition-colors duration-200 hover:bg-white lg:p-7"
              >
                <span className="subhead text-lg leading-snug decoration-green decoration-2 underline-offset-6 group-hover:underline">
                  {situation}
                </span>
                <span className="mt-3 text-slate">{advice}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
