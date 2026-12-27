import type { Metadata } from "next";
import { site, services, team, tiers, type CaseStudy, type Service } from "@/content/site";

/**
 * One place for per-page metadata and structured data.
 *
 * Next.js replaces (does not merge) a parent's `openGraph` when a page sets its own, so every page goes through
 * `pageMetadata` to keep og:url, og:site_name and og:locale on every URL.
 */

const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path === "/" ? "" : path}`);

export const ids = {
  org: `${site.url}/#org`,
  local: `${site.url}/#local`,
  website: `${site.url}/#website`,
  logo: `${site.url}/#logo`,
};

type PageMetaInput = {
  /** Page title. Goes through the "%s | Cognixlab" template unless `absoluteTitle` is set. */
  title?: string;
  absoluteTitle?: string;
  description: string;
  /** Site-relative path, e.g. "/services/ai-automation". Becomes the canonical and og:url. */
  path: string;
  images?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  /** Keep the page out of search results (still crawlable, links still followed). */
  noindex?: boolean;
};

/** File-based share cards for company pages; every other route keeps the root card. */
function defaultOgImage(path: string) {
  if (path === "/about" || path === "/pricing" || path === "/services" || path === "/industries") return `${path}/opengraph-image`;
  if (/^\/(services|industries)\/[^/]+$/.test(path)) return `${path}/opengraph-image`;
  return "/opengraph-image";
}

export function pageMetadata({ title, absoluteTitle, description, path, images, type = "website", publishedTime, modifiedTime, authors, noindex }: PageMetaInput): Metadata {
  // A page's own openGraph replaces the root one, which drops the default share image; put the right card back.
  images = images?.length ? images : [defaultOgImage(path)];
  const openGraph: NonNullable<Metadata["openGraph"]> =
    type === "article"
      ? { type: "article", url: path, siteName: site.name, locale: "en_US", publishedTime, modifiedTime, authors, ...(images ? { images } : {}) }
      : { type: "website", url: path, siteName: site.name, locale: "en_US", ...(images ? { images } : {}) };
  return {
    ...(absoluteTitle ? { title: { absolute: absoluteTitle } } : title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph,
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export { ldJson } from "./ld";

const personId = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const founders = team.filter((m) => /founder/i.test(m.role));

/** Organization + WebSite + local business, emitted once in the root layout. */
export function siteGraph() {
  const sameAs = [...Object.values(site.social), ...Object.values(site.directories)];
  const knowsAbout = ["AI workflow automation", "Business process automation", "AI agents", "Custom software development", "System integration", "Product and UX design", "Search engine optimization", "Local SEO", "Digital marketing"];
  const address = {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.zip,
    addressCountry: site.address.country,
  };
  const areaServed = [
    { "@type": "City", name: "Boston", containedInPlace: { "@type": "State", name: "Massachusetts" } },
    { "@type": "City", name: "New York", containedInPlace: { "@type": "State", name: "New York" } },
    { "@type": "Country", name: "United States" },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ids.org,
        name: site.name,
        alternateName: site.alternateName,
        legalName: site.legalName,
        description: site.description,
        url: site.url,
        // The dark wordmark: Google shows logos on white, where the light (header) version would be invisible.
        logo: { "@type": "ImageObject", "@id": ids.logo, url: `${site.url}/brand/cognixlab-logo-dark.webp`, width: 1000, height: 201, caption: site.name },
        image: { "@id": ids.logo },
        email: site.email,
        telephone: site.phone,
        address,
        areaServed,
        knowsAbout,
        founder: founders.map((m) => ({
          "@type": "Person",
          "@id": `${site.url}/about#${personId(m.name)}`,
          name: m.name,
          jobTitle: m.role,
          url: `${site.url}/about`,
          worksFor: { "@id": ids.org },
        })),
        contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: site.email, telephone: site.phone, areaServed: "US", availableLanguage: ["en"] }],
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": ids.website,
        name: site.name,
        alternateName: site.alternateName,
        url: site.url,
        description: site.description,
        inLanguage: "en-US",
        publisher: { "@id": ids.org },
      },
      {
        // ProfessionalService is a LocalBusiness subtype: the entity Google matches to the Business Profile.
        "@type": "ProfessionalService",
        "@id": ids.local,
        name: site.name,
        description: site.description,
        url: site.url,
        image: `${site.url}/opengraph-image`,
        logo: { "@id": ids.logo },
        telephone: site.phone,
        email: site.email,
        priceRange: "$4,500–$25,000+",
        address,
        areaServed,
        knowsAbout,
        parentOrganization: { "@id": ids.org },
        sameAs,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Engagements",
          itemListElement: tiers.map((t) => ({
            "@type": "Offer",
            name: t.name,
            description: t.who,
            ...priceOf(t.price),
            seller: { "@id": ids.org },
          })),
        },
      },
    ],
  };
}

/** "$4,500" → exact price; "from $12,000" → minimum price; "Free" → 0. */
function priceOf(label: string) {
  const n = Number(label.replace(/[^0-9.]/g, ""));
  if (/free/i.test(label)) return { price: 0, priceCurrency: "USD" };
  if (!n) return {};
  if (/from/i.test(label)) return { priceSpecification: { "@type": "PriceSpecification", minPrice: n, priceCurrency: "USD" } };
  return { price: n, priceCurrency: "USD" };
}

export type Crumb = { label: string; href: string };

export function breadcrumbLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: abs(c.href) })),
  };
}

/** Cover, else the first real screenshot already published for that project. */
export function caseImage(c: CaseStudy): string | undefined {
  if (c.cover) return c.cover;
  const v = c.visual;
  if (v?.kind === "phones" || v?.kind === "window" || v?.kind === "jvs") return v.screens[0];
  if (v?.kind === "pages") return v.pages[0]?.src;
  if (v?.kind === "phc") return v.media.prp;
  return c.gallery[0]?.src;
}

/** A service page: what is offered, by whom, where, and the published starting price when there is one. */
export function serviceLd(s: Service) {
  const offers =
    s.slug === "ai-automation"
      ? [
          { "@type": "Offer", name: "Workflow Assessment", price: 4500, priceCurrency: "USD", description: "Fixed price, about two weeks" },
          { "@type": "Offer", name: "AI Pilot", priceSpecification: { "@type": "PriceSpecification", minPrice: 12000, priceCurrency: "USD" }, description: "One workflow automated in four to six weeks" },
        ]
      : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}/services/${s.slug}#service`,
    name: s.name,
    serviceType: s.name,
    description: s.metaDescription,
    url: `${site.url}/services/${s.slug}`,
    provider: { "@id": ids.local },
    brand: { "@id": ids.org },
    areaServed: site.serviceAreas.map((name) => ({ "@type": "City", name })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${s.name} deliverables`,
      itemListElement: s.deliverables.map((d) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: d } })),
    },
    ...(offers ? { offers } : {}),
  };
}

/** Industry page: the same services, aimed at one audience. */
export function industryServiceLd(ind: { slug: string; name: string; metaDescription: string; h1: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}/industries/${ind.slug}#service`,
    name: ind.h1,
    description: ind.metaDescription,
    url: `${site.url}/industries/${ind.slug}`,
    provider: { "@id": ids.local },
    audience: { "@type": "BusinessAudience", name: ind.name },
    areaServed: site.serviceAreas.map((name) => ({ "@type": "City", name })),
  };
}

/** Project page: a piece of work we made, its industry and its results as stated on the page. */
export function caseLd(c: CaseStudy) {
  const url = `${site.url}/work/${c.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: c.title,
    headline: c.headline,
    description: c.metaDescription,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(caseImage(c) ? { image: abs(caseImage(c)!) } : {}),
    about: { "@type": "Thing", name: c.industry },
    genre: c.service,
    ...(c.results.length ? { abstract: c.results.map((r) => `${r.value} ${r.label}`).join(". ") } : {}),
    inLanguage: "en-US",
    creator: { "@id": ids.org },
    isPartOf: { "@id": ids.website },
  };
}

/** Category of a post → the service page it supports, for internal links. */
export const categoryService: Record<string, string> = {
  "AI & Automation": "ai-automation",
  "Software & Engineering": "custom-software",
  "Product & UX": "product-ux",
  // Sanity posts still use the older category name.
  "SEO & Growth": "seo-digital-marketing",
  "SEO & Digital Marketing": "seo-digital-marketing",
};

export function relatedService(category: string) {
  const slug = categoryService[category] ?? "ai-automation";
  return services.find((s) => s.slug === slug)!;
}

export function blogPostingLd(p: {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  cover: string;
  category: string;
  author?: string;
}) {
  const url = `${site.url}/insights/${p.slug}`;
  const member = p.author ? team.find((m) => m.name === p.author) : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: p.title.slice(0, 110),
    description: p.description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: p.date,
    dateModified: p.updated || p.date,
    ...(p.cover ? { image: [p.cover] } : {}),
    articleSection: p.category,
    inLanguage: "en-US",
    author: member
      ? { "@type": "Person", name: member.name, jobTitle: member.role, worksFor: { "@id": ids.org }, url: `${site.url}/about` }
      : { "@type": "Organization", "@id": ids.org, name: site.name },
    publisher: { "@id": ids.org },
    isPartOf: { "@id": ids.website },
  };
}
