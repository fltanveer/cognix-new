import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { ProofStrip } from "@/components/home/ProofStrip";
import { Rewire } from "@/components/home/Rewire";
import { RewireArt } from "@/components/home/RewireArt";
import { ServicesList } from "@/components/home/ServicesList";
import { WorkRail } from "@/components/home/WorkRail";
import { Method } from "@/components/home/Method";
import { Industries } from "@/components/home/Industries";
import { PricingRoute } from "@/components/home/PricingRoute";
import { Team } from "@/components/Team";
import { TestimonialRows } from "@/components/TestimonialRows";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { InspectDemo } from "@/components/home/InspectDemo";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { CaseCard } from "@/components/work/CaseCard";
import { cases, homeFaqs, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  absoluteTitle: "AI Workflow Automation & Custom Software | Cognixlab",
  description:
    "AI workflow automation and custom software for growing companies in Boston and New York. Start with a fixed-price, two-week workflow assessment.",
  path: "/",
});

/** Home rail order: these lead, then any other flagship in its content order. */
const HOME_FIRST = ["aixaiot", "auto-inspect", "hr-pivot-works"];
const homeRail = () => {
  const flagships = cases.filter((c) => c.flagship);
  const rank = (slug: string) => (HOME_FIRST.includes(slug) ? HOME_FIRST.indexOf(slug) : HOME_FIRST.length);
  return [...flagships].sort((a, b) => rank(a.slug) - rank(b.slug));
};

export default function Home() {
  return (
    <>
      <Hero bookingMinutes={site.booking.minutes} />
      <ProofStrip />
      <Rewire art={<RewireArt />} />

      <section className="section tone-light" aria-labelledby="services-title">
        <div className="container-x">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <SplitHeading id="services-title" text="What we do, in the order clients usually need it." className="t-d2 max-w-[20ch]" />
            <Link href="/services" className="btn btn-ghost btn-sm">
              All services
            </Link>
          </div>
          <ServicesList />
        </div>
      </section>

      <WorkRail>
        {homeRail().map((c, i) => (
          <div key={c.slug} data-card="" className="rail-card lg:shrink-0">
            <CaseCard c={c} priority={i === 0} />
          </div>
        ))}
        <div data-card="" className="hidden lg:flex lg:w-[26vw] lg:shrink-0 lg:flex-col lg:justify-center">
          <p className="text-[var(--ink-2)]">Also: social visibility for a dermatology clinic, positioning for an agile consultancy, and product design samples.</p>
          <Link href="/work" className="link-u mt-4 self-start text-[var(--ink)]">
            Browse all projects →
          </Link>
        </div>
      </WorkRail>

      <section className="section tone-light" aria-labelledby="run-title">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-6">
          <div>
            <SplitHeading id="run-title" text="Four photos in. A signed-off report out." className="t-d2 max-w-[14ch]" />
            <Reveal variant="rise" stagger={0.08} className="mt-6 space-y-4 text-[var(--ink-2)]">
              <p>
                Auto Inspect replaces manual photo review for insurers. Agents follow guided capture on a phone, the system checks quality,
                detects and annotates damage, and issues a time-stamped report.
              </p>
              <p>
                <Link href="/work/auto-inspect" className="link-u text-[var(--ink)]">
                  See the Auto Inspect project →
                </Link>
              </p>
            </Reveal>
          </div>
          <InspectDemo />
        </div>
      </section>

      <Method />
      <Industries />
      <PricingRoute />
      <Team />
      <TestimonialRows />
      <Faq items={homeFaqs} />
      <CtaBand source="home-closing" />
    </>
  );
}
