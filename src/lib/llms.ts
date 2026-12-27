import { site, services, industries, cases, tiers, homeFaqs, team } from "@/content/site";

const u = (p: string) => `${site.url}${p}`;
const founders = team.filter((m) => /founder/i.test(m.role));

function header() {
  return [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `- Legal name: ${site.legalName}`,
    `- Also written as: ${site.alternateName.join(", ")}`,
    `- Office: ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.zip}, USA`,
    `- Serves: ${site.serviceAreas.join(" and ")}, and remote clients across the US`,
    `- Contact: ${site.email}, ${site.phone}`,
  ];
}

function leadership() {
  return [
    "## Leadership",
    `${site.name} is co-founded by ${founders.map((m) => m.name).join(" and ")}.`,
    ...founders.map((m) => `- ${m.name}, ${m.role}`),
    `- Team: ${u("/about")}`,
  ];
}

/** Short brief for answer engines (`/llms.txt`). */
export function llmsTxt() {
  return [
    ...header(),
    "",
    ...leadership(),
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
    `- [Full brief](${u("/llms-full.txt")})`,
    "",
  ].join("\n");
}

/** Longer company brief (`/llms-full.txt`) generated from the same source as the site. */
export function llmsFullTxt() {
  const work = cases.filter((c) => !c.sample);
  return [
    ...header(),
    "",
    ...leadership(),
    "",
    "## Team",
    ...team.map((m) => `- ${m.name}, ${m.role}`),
    "",
    "## Services",
    ...services.flatMap((s) => [
      `### [${s.name}](${u(`/services/${s.slug}`)})`,
      s.short,
      s.problem,
      `Deliverables: ${s.deliverables.join("; ")}.`,
      "",
    ]),
    "## Pricing",
    ...tiers.map((t) => `- ${t.name}: ${t.price} (${t.unit}). ${t.who}`),
    `- Details: ${u("/pricing")}`,
    "",
    "## Industries",
    ...industries.flatMap((i) => [`### [${i.name}](${u(`/industries/${i.slug}`)})`, i.intro, ""]),
    "## Work",
    ...work.map((c) => `- [${c.title}](${u(`/work/${c.slug}`)}): ${c.summary}`),
    "",
    "## FAQ",
    ...homeFaqs.flatMap((f) => [`- ${f.q}`, `  ${f.a}`]),
    "",
    "## More",
    `- [About](${u("/about")})`,
    `- [Insights](${u("/insights")})`,
    `- [How we handle client data](${u("/data-handling")})`,
    `- [Contact and booking](${u("/contact")})`,
    `- [Short brief](${u("/llms.txt")})`,
    "",
  ].join("\n");
}
