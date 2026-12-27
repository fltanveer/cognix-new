import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Cognixlab services: AI automation, software, UX and SEO";
export const size = ogSize;
export const contentType = ogContentType;

export default function OG() {
  return ogImage({
    kicker: "Services",
    title: "AI automation, software, UX and SEO",
    subtitle: "Fixed first steps for growing companies · Cognixlab",
  });
}
