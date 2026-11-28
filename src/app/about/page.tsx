import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Team } from "@/components/Team";
import { Method } from "@/components/home/Method";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  absoluteTitle: "About Cognixlab | AI Automation Company in Burlington, MA",
  description: "Cognixlab is an AI workflow automation and custom software company in Burlington, MA, for growing companies in Boston and New York. Meet the team.",
  path: "/about",
});

const stances = [
  { t: "We say no to quick hacks.", d: "If you want a chatbot bolted onto a broken process, we’re the wrong team. We fix the process first." },
  { t: "Evidence before budget.", d: "Every engagement starts small and ends each phase with something you can test, so you never commit blind." },
  { t: "AI only where it earns its place.", d: "Sometimes the right answer is an integration or a rule. We’ll tell you, even when it means a smaller project." },
  { t: "You own what we build.", d: "Your code, your accounts, your data. We document and hand over so you’re never locked in." },
];

const faqs = [
  { q: "What kind of company is Cognixlab?", a: "An AI workflow automation and custom software company. We connect the tools a business already uses, automate the manual work between them, and build custom software where off-the-shelf tools fall short. Product design and SEO support that work; they are not our main line." },
  { q: "Where are you based, and do you work globally?", a: `We’re headquartered at ${site.address.street}, ${site.address.city}, ${site.address.region}, and focus on Boston and New York. We also work remotely with clients elsewhere.` },
  { q: "How do I get started?", a: "Book a Workflow Review. It’s free, it takes one call, and you leave with an honest view of what to fix first." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero art="about"
        kicker="About Cognixlab: AI automation studio in Burlington, MA"
        title="A studio for operators who are tired of duct tape."
        lead="Cognixlab is an AI workflow automation and custom software company. We help startups and established companies remove manual work by connecting their tools, automating the steps between them and building software where nothing off the shelf fits. Practical, measurable, and honest about what AI can and can’t do."
        crumbs={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }]}
        wide
      />

      <section className="section pt-0" aria-labelledby="stance-title">
        <div className="container-x">
          <SplitHeading id="stance-title" text="What we will and won’t do" className="t-d2" />
          <Reveal as="ul" variant="rise" stagger={0.08} className="mt-12 grid gap-px overflow-hidden rounded-[var(--r-card)] border border-[var(--line)] bg-[var(--line)] md:grid-cols-2">
            {stances.map((s) => (
              <li key={s.t} className="bg-[var(--canvas)] p-7 md:p-10">
                <h3 className="text-[24px] tracking-[-0.025em]">{s.t}</h3>
                <p className="mt-3 max-w-[44ch] text-[var(--ink-2)]">{s.d}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <Team title="Who you’ll meet" />
      <Method title="How we work, every time." />

      <section className="section border-y border-[var(--line)] bg-[var(--surface)]" aria-labelledby="local-title">
        <div className="container-x grid gap-10 md:grid-cols-2">
          <h2 id="local-title" className="t-d2 max-w-[14ch]">
            Based in Burlington, Massachusetts
          </h2>
          <div className="space-y-4 text-[var(--ink-2)]">
            <p>
              {site.legalName} is registered in Massachusetts. Our office is at {site.address.street}, {site.address.city}, {site.address.region}{" "}
              {site.address.zip}.
            </p>
            <p>
              <Link href="/work" className="link-u text-[var(--ink)]">
                See our work →
              </Link>
            </p>
          </div>
        </div>
      </section>

      <Faq items={faqs} />
      <CtaBand source="about" secondary={{ label: "See our work", href: "/work" }} />
    </>
  );
}
