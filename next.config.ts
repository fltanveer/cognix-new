import type { NextConfig } from "next";
import { legacyPostRedirects } from "./src/content/legacy-redirects";

// 301s from the old WordPress URLs so existing links and rankings carry over.
const caseMap: Record<string, string> = {
  "auto-inspect": "auto-inspect",
  "mind-care": "mindcare",
  "muscle-locker": "muscle-locker",
  "jvs-management": "jvs-management",
  "google-rankings-in-4-months": "dr-kibria-seo",
  "social-media-visibility-growth": "phc-aesthetic",
};

const nextConfig: NextConfig = {
  // Lets a production build run beside `next dev` without overwriting its .next folder.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Next streams metadata for dynamic pages (/contact reads the query string) after <head>, where Lighthouse and simple
  // crawlers don't look. Treating every client as "HTML-limited" keeps title, description and canonical in <head>.
  htmlLimitedBots: /.*/,
  async redirects() {
    return [
      // SEO & Growth (healthcare add-on) became the full SEO & Digital Marketing service.
      { source: "/services/seo-growth", destination: "/services/seo-digital-marketing", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/projects", destination: "/work", permanent: true },
      ...Object.entries(caseMap).flatMap(([from, to]) => [
        { source: `/projects/${from}`, destination: `/work/${to}`, permanent: true },
        { source: `/project/${from}`, destination: `/work/${to}`, permanent: true },
      ]),
      // "Case studies" became "Work" (most entries are project write-ups, not full case studies).
      { source: "/case-studies", destination: "/work", permanent: true },
      { source: "/case-studies/:slug", destination: "/work/:slug", permanent: true },
      { source: "/ai-transformation", destination: "/pricing", permanent: true },
      { source: "/blog", destination: "/insights", permanent: true },
      ...legacyPostRedirects.map((r) => ({ source: `/${r.from}`, destination: `/insights/${r.to}`, permanent: true })),
      { source: "/category/:path*", destination: "/insights", permanent: true },
      { source: "/tag/:path*", destination: "/insights", permanent: true },
      { source: "/author/:path*", destination: "/about", permanent: true },
      { source: "/all-services/:path*", destination: "/services", permanent: true },
      { source: "/all-services", destination: "/services", permanent: true },
      { source: "/landing-page", destination: "/", permanent: true },
      { source: "/home-cloned-28", destination: "/", permanent: true },
      { source: "/thank-you", destination: "/contact", permanent: true },
      { source: "/wp-content/uploads/2026/03/Agentic_Enterprise_Blueprint.pdf", destination: "/guides/agentic-enterprise-blueprint.pdf", permanent: true },
    ];
  },
};

export default nextConfig;
