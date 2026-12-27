import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Cognixlab industries: insurance, AEC and healthcare practices";
export const size = ogSize;
export const contentType = ogContentType;

export default function OG() {
  return ogImage({
    kicker: "Industries",
    title: "Insurance, AEC and healthcare practices",
    subtitle: "Where Cognixlab has shipped work",
  });
}
