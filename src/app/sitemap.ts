import type { MetadataRoute } from "next";
import { site, services, cases, industries, pageUpdated } from "@/content/site";
import { getSitemapPosts } from "@/content/post-cards";

export const revalidate = 3600;

/**
 * Every URL carries a lastmod. Pages use their own date in `pageUpdated` (site.ts), else `site.contentUpdated`; posts use their "Last updated" date, else the publish date. Google ignores lastmod that changes on
 * every build, so these are real content dates, never the build time.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getSitemapPosts();
  const u = (p: string) => `${site.url}${p}`;
  const edited = (p: string) => pageUpdated[p || "/"] ?? site.contentUpdated;
  const latestPost = posts.reduce((d, p) => (p.date > d ? p.date : d), "");
  const stat = ["", "/services", "/work", "/industries", "/pricing", "/about", "/insights", "/contact", "/privacy", "/terms", "/data-handling", "/accessibility"];
  return [
    ...stat.map((p) => ({
      url: u(p),
      lastModified: p === "/insights" && latestPost > edited(p) ? latestPost : edited(p),
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.7,
    })),
    ...services.map((s) => ({ url: u(`/services/${s.slug}`), lastModified: edited(`/services/${s.slug}`), priority: 0.8 })),
    ...industries.map((s) => ({ url: u(`/industries/${s.slug}`), lastModified: edited(`/industries/${s.slug}`), priority: 0.7 })),
    ...cases.filter((c) => !c.sample).map((c) => ({ url: u(`/work/${c.slug}`), lastModified: edited(`/work/${c.slug}`), priority: c.flagship ? 0.8 : 0.5 })),
    ...posts.map((p) => ({ url: u(`/insights/${p.slug}`), lastModified: p.date, priority: 0.6 })),
  ];
}
