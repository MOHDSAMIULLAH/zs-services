import type { Guide } from "@/content/guides";

/** Comparison table. On phones each row becomes a block, and every cell repeats its column name. */
export function GuideSection({ guide }: { readonly guide: Guide }) {
  const { title, intro, caption, columns, rows, note, sources } = guide;
  return (
    <section aria-labelledby="guide-heading" className="section-space bg-mist">
      <div className="wrap">
        <h2 id="guide-heading" className="display max-w-[20ch] text-title">
          {title}
        </h2>
        <p className="mt-5 max-w-[62ch] text-lead text-slate">{intro}</p>
        {/* Explicit roles keep the table semantics when the phone layout changes its display. */}
        <table role="table" className="mt-10 w-full border-collapse text-left max-md:block">
          <caption className="sr-only">{caption}</caption>
          <thead role="rowgroup" className="max-md:sr-only">
            <tr role="row" className="border-b-2 border-navy">
              {columns.map((column) => (
                <th key={column} role="columnheader" scope="col" className="py-3 pr-6 align-bottom font-semibold">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup" className="max-md:block max-md:border-t-2 max-md:border-navy">
            {rows.map(([name, ...cells]) => (
              <tr key={name} role="row" className="border-b border-slate/40 max-md:block max-md:py-5">
                <th role="rowheader" scope="row" className="subhead py-4 pr-6 align-top text-lg leading-snug max-md:block max-md:py-0">
                  {name}
                </th>
                {cells.map((cell, index) => (
                  <td key={columns[index + 1]} role="cell" className="py-4 pr-6 align-top max-md:block max-md:pt-2.5 max-md:pr-0 max-md:pb-0">
                    <span aria-hidden="true" className="block text-[0.95rem] text-slate md:hidden">
                      {columns[index + 1]}
                    </span>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-8 max-w-[68ch] font-semibold">{note}</p>
        <p className="mt-6 text-[0.95rem] text-slate">Sources</p>
        <ul className="text-[0.95rem]">
          {sources.map(({ label, url }) => (
            <li key={url} className="mt-1.5">
              <a href={url} target="_blank" rel="noopener noreferrer" className="text-blue-ink underline underline-offset-4">
                {label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
