import { getService, services } from "@/content/site";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Cognixlab service";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function OG({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  return ogImage({
    kicker: "Services",
    title: s?.name ?? "Cognixlab services",
    subtitle: s?.short ?? "AI workflow automation and custom software",
  });
}
