import { industries } from "@/content/site";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Cognixlab industry";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export default async function OG({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  return ogImage({
    kicker: "Industries",
    title: ind?.name ?? "Cognixlab industries",
    subtitle: ind?.short ?? "AI workflow automation for operators",
  });
}
