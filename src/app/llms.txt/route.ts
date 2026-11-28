import { site, services, industries, cases, tiers, homeFaqs } from "@/content/site";

export const dynamic = "force-static";

/**
 * /llms.txt: a plain-text brief of the site for AI assistants and answer engines (llmstxt.org convention).
 * Generated from site.ts, so it never drifts from the pages. Not a ranking factor for Google.
 */
export function GET() {
  const u = (p: string) => `${site.url}${p}`;
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `- Legal name: ${site.legalName}`,
    `- Also written as: ${site.alternateName.join(", ")}`,
    `- Office: ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.zip}, USA`,
    `- Serves: ${site.serviceAreas.join(" and ")}, and remote clients across the US`,
    `- Contact: ${site.email}, ${site.phone}`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.name}](${u(`/services/${s.slug}`)}): ${s.short}${s.addon ? ` (${s.addon.label})` : ""}`),
    "",
    "## Pricing",
    ...tiers.map((t) => `- ${t.name}: ${t.price} (${t.unit}). ${t.who}`),
    `- Details: ${u("/pricing")}`,
    "",
    "## Industries",
    ...industries.map((i) => `- [${i.name}](${u(`/industries/${i.slug}`)}): ${i.short}`),
    "",
    "## Selected work",
    ...cases
      .filter((c) => c.flagship)
      .map((c) => `- [${c.title}](${u(`/work/${c.slug}`)}): ${c.headline}${c.metric ? `. ${c.metric.value} ${c.metric.label}` : ""}`),
    `- All work: ${u("/work")}`,
    "",
    "## FAQ",
    ...homeFaqs.flatMap((f) => [`- ${f.q}`, `  ${f.a}`]),
    "",
    "## More",
    `- [About](${u("/about")})`,
    `- [Insights](${u("/insights")})`,
    `- [How we handle client data](${u("/data-handling")})`,
    `- [Contact and booking](${u("/contact")})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
