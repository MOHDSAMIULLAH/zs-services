import type { JsonLd } from "@/lib/structured-data";

export function JsonLdScript({ data }: { readonly data: JsonLd | null }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps config text from closing the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
