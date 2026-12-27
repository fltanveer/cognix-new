import { llmsFullTxt } from "@/lib/llms";

export const dynamic = "force-static";

/** Longer companion to /llms.txt, generated from site.ts. */
export function GET() {
  return new Response(llmsFullTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
