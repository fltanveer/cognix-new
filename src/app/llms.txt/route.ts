import { llmsTxt } from "@/lib/llms";

export const dynamic = "force-static";

/**
 * /llms.txt: a plain-text brief of the site for AI assistants and answer engines (llmstxt.org convention).
 * Generated from site.ts, so it never drifts from the pages. Not a ranking factor for Google.
 */
export function GET() {
  return new Response(llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
