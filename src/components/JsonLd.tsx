import { ldJson } from "@/lib/ld";

/** Structured data block. Server-rendered, so it is in the HTML crawlers fetch. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(data) }} />;
}
