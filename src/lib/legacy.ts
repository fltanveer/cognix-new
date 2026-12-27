import { legacyPostRedirects } from "../content/legacy-redirects";

/** Old WordPress and retired paths → current canonical URLs. Keys never include a trailing slash. */
export const legacyPathRedirects: Record<string, string> = {
  "/about-us": "/about",
  "/contact-us": "/contact",
  "/portfolio": "/work",
  "/projects": "/work",
  "/ai-transformation": "/pricing",
  "/blog": "/insights",
  "/services/seo-growth": "/services/seo-digital-marketing",
  "/case-studies": "/work",
  "/all-services": "/services",
  "/landing-page": "/",
  "/home-cloned-28": "/",
  "/thank-you": "/contact",
  "/wp-content/uploads/2026/03/Agentic_Enterprise_Blueprint.pdf": "/guides/agentic-enterprise-blueprint.pdf",
};

const caseMap: Record<string, string> = {
  "auto-inspect": "auto-inspect",
  "mind-care": "mindcare",
  "muscle-locker": "muscle-locker",
  "jvs-management": "jvs-management",
  "google-rankings-in-4-months": "dr-kibria-seo",
  "social-media-visibility-growth": "phc-aesthetic",
};

for (const [from, to] of Object.entries(caseMap)) {
  legacyPathRedirects[`/projects/${from}`] = `/work/${to}`;
  legacyPathRedirects[`/project/${from}`] = `/work/${to}`;
}
for (const r of legacyPostRedirects) {
  legacyPathRedirects[`/${r.from}`] = `/insights/${r.to}`;
}

/** Prefix redirects that keep the rest of the path (`/case-studies/foo` → `/work/foo`). */
export const legacyPrefixRedirects: { prefix: string; destination: string; keepRest: boolean }[] = [
  { prefix: "/case-studies/", destination: "/work/", keepRest: true },
  { prefix: "/category/", destination: "/insights", keepRest: false },
  { prefix: "/tag/", destination: "/insights", keepRest: false },
  { prefix: "/author/", destination: "/about", keepRest: false },
  { prefix: "/all-services/", destination: "/services", keepRest: false },
];

export function stripTrailingSlash(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
  return pathname;
}

export function legacyDestination(pathname: string): string | null {
  const path = stripTrailingSlash(pathname);
  if (legacyPathRedirects[path]) return legacyPathRedirects[path];
  for (const rule of legacyPrefixRedirects) {
    if (!path.startsWith(rule.prefix) && path !== rule.prefix.slice(0, -1)) continue;
    if (path === rule.prefix.slice(0, -1)) return stripTrailingSlash(rule.destination);
    if (!path.startsWith(rule.prefix)) continue;
    return rule.keepRest ? `${rule.destination}${path.slice(rule.prefix.length)}` : rule.destination;
  }
  return null;
}
