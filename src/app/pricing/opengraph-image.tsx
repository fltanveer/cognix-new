import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Cognixlab pricing: Workflow Assessment, AI pilots and implementation";
export const size = ogSize;
export const contentType = ogContentType;

export default function OG() {
  return ogImage({
    kicker: "Pricing",
    title: "Practical AI, scoped and priced up front",
    subtitle: "Assessment, pilots and implementation · Cognixlab",
  });
}
