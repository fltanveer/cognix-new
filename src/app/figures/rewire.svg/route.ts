import { REWIRE_SVG } from "@/components/home/rewire-figure";

export const dynamic = "force-static";

/**
 * The home page patch-bay figure (165 kB of SVG markup) served as its own cached file. Inlined, it was sent twice
 * in the home page HTML (once as markup, once in the React payload); now the page loads it as it scrolls near.
 */
export function GET() {
  return new Response(REWIRE_SVG, {
    headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" },
  });
}
