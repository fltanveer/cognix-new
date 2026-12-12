import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { industries, getCase, getService } from "@/content/site";
import { getPostLinks } from "@/content/post-cards";
import { DetailSections } from "@/components/DetailSections";
import { Faq } from "@/components/Faq";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { CaseCard } from "@/components/work/CaseCard";
import { CtaBand } from "@/components/CtaBand";
import { BookButton } from "@/components/booking/Booking";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, industryServiceLd, relatedService } from "@/lib/seo";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) return {};
  return pageMetadata({ absoluteTitle: ind.metaTitle, description: ind.metaDescription, path: `/industries/${ind.slug}` });
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) notFound();
  const proof = ind.proofSlugs.map(getCase).filter(Boolean);
  const svc = ind.serviceSlugs.map(getService).filter(Boolean);
  const reading = (await getPostLinks()).filter((p) => ind.serviceSlugs.includes(relatedService(p.category).slug)).slice(0, 3);

  return (
    <>
      <PageHero art={`industry-${ind.slug}`} kicker={ind.h1} title={ind.name} lead={ind.intro} crumbs={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }, { label: ind.name, href: `/industries/${ind.slug}` }]}>
        <BookButton source={`industry-${ind.slug}`} />
      </PageHero>
      <section className="section pt-0" aria-labelledby="probs">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 id="probs" className="t-d3">
            Problems we usually see
          </h2>
          <Reveal as="ol" variant="rise" stagger={0.1} className="space-y-0 border-t border-[var(--line-strong)]">
            {ind.problems.map((p) => (
              <li key={p} className="border-b border-[var(--line-strong)] py-6 text-[clamp(20px,2vw,26px)] tracking-[-0.02em]">
                {p}
              </li>
            ))}
          </Reveal>
        </div>
      </section>
      <section className="section tone-light" aria-labelledby="proof">
        <div className="container-x">
          <h2 id="proof" className="t-d2">
            Relevant work
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {proof.map((c) => (
              <Reveal key={c!.slug} variant="clip">
                <CaseCard c={c!} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <DetailSections id="detail-title" title="How we help, in detail." items={ind.details} />
      <Faq items={ind.faqs} title={`${ind.name}: questions`} />
      <section className="tone-light -mt-px pb-14" aria-label="Related pages">
        <div className="container-x grid gap-10">
          <div>
            <h2 className="text-[14px] font-normal text-[var(--ink-3)]">Services for {ind.name.toLowerCase()}</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {svc.map((s) => (
                <li key={s!.slug}>
                  <Link href={`/services/${s!.slug}`} className="btn btn-ghost btn-sm">
                    {s!.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/pricing" className="btn btn-ghost btn-sm">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>
          {reading.length > 0 && (
            <div>
              <h2 className="text-[14px] font-normal text-[var(--ink-3)]">Related reading</h2>
              <ul className="mt-4 grid gap-3 md:grid-cols-3">
                {reading.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/insights/${p.slug}`} className="link-u text-[17px] leading-snug">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
      <CtaBand source={`industry-${ind.slug}-closing`} />
      <JsonLd data={industryServiceLd(ind)} />
    </>
  );
}
