import { defineQuery } from "next-sanity";
import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";

/**
 * Post cards and links, read with a plain cached fetch.
 *
 * Kept apart from insights.ts on purpose: that file imports `@/sanity/live`, and any page whose imports reach it ships
 * the Sanity live client (~56 kB gzipped) to visitors. Pages that only link to posts (services, industries, the
 * sitemap) import from here instead.
 */

export type PostCard = { slug: string; title: string; date: string; updated?: string; author?: string; category: string; cover: string; coverAlt: string; thumb: string; excerpt: string; readMins: number };

type SanityImage = { asset?: { _ref: string }; alt?: string };
export type RawCard = { slug: string; title: string; date: string; updated?: string; author?: string; category: string; cover: SanityImage; excerpt: string; readMins?: number; chars?: number };

export const CARD = `"slug": slug.current, title, "date": publishedAt, "updated": updatedAt, author, category, cover, excerpt, readMins, "chars": length(pt::text(body))`;
export const LIVE = `_type == "post" && defined(slug.current) && defined(publishedAt)`;
export const POSTS_QUERY = defineQuery(`*[${LIVE}] | order(publishedAt desc, _createdAt desc) { ${CARD} }`);
// lastmod is the editor's "Last updated" date, else the publish date. Not _updatedAt: every post was re-saved during the
// WordPress migration, so _updatedAt says all seven changed on the same day, which tells Google nothing.
const SITEMAP_QUERY = defineQuery(`*[${LIVE}] | order(publishedAt desc) { "slug": slug.current, "date": coalesce(updatedAt, publishedAt) }`);

const minutes = (p: RawCard) => p.readMins || Math.max(1, Math.round((p.chars ?? 0) / 1400));
const img = (i: SanityImage | undefined, w: number) => (i?.asset ? urlFor(i).width(w).url() : "");

export const toCard = (p: RawCard): PostCard => ({
  slug: p.slug,
  title: p.title,
  date: p.date,
  updated: p.updated && p.updated > p.date ? p.updated : undefined,
  author: p.author || undefined,
  category: p.category,
  cover: img(p.cover, 1800),
  coverAlt: p.cover?.alt || `Cover image for “${p.title}”`,
  thumb: img(p.cover, 900),
  excerpt: p.excerpt ?? "",
  readMins: minutes(p),
});

/** Posts for "Related reading" lists, refreshed every five minutes. */
export async function getPostLinks(): Promise<PostCard[]> {
  return ((await client.fetch<RawCard[]>(POSTS_QUERY, {}, { next: { revalidate: 300 } })) ?? []).map(toCard);
}

/** For the sitemap: refreshed hourly. */
export async function getSitemapPosts(): Promise<{ slug: string; date: string }[]> {
  return client.fetch<{ slug: string; date: string }[]>(SITEMAP_QUERY, {}, { next: { revalidate: 3600 } });
}
