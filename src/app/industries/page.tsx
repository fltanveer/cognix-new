import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Industries } from "@/components/home/Industries";
import { CtaBand } from "@/components/CtaBand";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Industries: Insurance, AEC & Healthcare Practices",
  description: "Cognixlab focuses on three industries where we have shipped work: insurance and inspections, architecture/engineering/construction, and healthcare practices.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero art="industries"
        kicker="AI automation for insurance, AEC and healthcare"
        title="Industries we know from the inside"
        lead="We focus where we have shipped real work. If you’re outside these, we’ll still take the Workflow Review call and tell you honestly whether we’re the right fit."
        crumbs={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }]}
      />
      <Industries />
      <CtaBand source="industries" />
    </>
  );
}
