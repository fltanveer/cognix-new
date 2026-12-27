import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "About Cognixlab, AI workflow automation company in Burlington, MA";
export const size = ogSize;
export const contentType = ogContentType;

export default function OG() {
  return ogImage({
    kicker: "About",
    title: "AI automation company in Burlington, MA",
    subtitle: "Cognixlab · Boston & New York",
  });
}
