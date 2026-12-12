import { defineQuery, type PortableTextBlock } from "next-sanity";
import { sanityFetch } from "@/sanity/live";
import { CARD, LIVE, POSTS_QUERY, toCard, type PostCard, type RawCard } from "@/content/post-cards";

/**
 * Insights posts, written in the Studio at /studio. For the Insights pages only: importing this file ships the Sanity
 * live client. Pages that just link to posts use post-cards.ts.
 * Query errors are not caught on purpose: if Sanity can't be reached, Next.js keeps serving the last good page.
 */

export type { PostCard };
export type PostFull = PostCard & {
  cta: "visibility" | "review";
  seoTitle?: string;
  seoDescription?: string;
  body: PortableTextBlock[];
};

type RawFull = RawCard & { cta?: "visibility" | "review"; seoTitle?: string; seoDescription?: string; body?: PortableTextBlock[] };

const POST_QUERY = defineQuery(`*[${LIVE} && slug.current == $slug][0] { ${CARD}, cta, seoTitle, seoDescription, body }`);

export async function getPosts(): Promise<PostCard[]> {
  const { data } = await sanityFetch({ query: POSTS_QUERY, perspective: "published", stega: false });
  return ((data as RawCard[]) ?? []).map(toCard);
}

export async function getPost(slug: string): Promise<PostFull | null> {
  const { data } = await sanityFetch({ query: POST_QUERY, params: { slug }, perspective: "published", stega: false });
  const p = data as RawFull | null;
  if (!p) return null;
  return { ...toCard(p), cta: p.cta ?? "review", seoTitle: p.seoTitle, seoDescription: p.seoDescription, body: p.body ?? [] };
}
