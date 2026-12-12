import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts } from "@/content/insights";
import { PostBody } from "@/components/PostBody";
import { site } from "@/content/site";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ReadingProgress } from "@/components/motion/ReadingProgress";
import { BookButton } from "@/components/booking/Booking";
import { JsonLd } from "@/components/JsonLd";
import { blogPostingLd, breadcrumbLd, pageMetadata, relatedService } from "@/lib/seo";

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) return {};
  return pageMetadata({
    title: p.seoTitle || p.title,
    description: clip(p.seoDescription || p.excerpt, 158),
    path: `/insights/${p.slug}`,
    type: "article",
    images: p.cover ? [p.cover] : undefined,
    publishedTime: p.date,
    modifiedTime: p.updated || p.date,
    authors: p.author ? [p.author] : [site.name],
  });
}

/** Cut at a word boundary so search snippets don't end mid-word. */
const clip = (t: string, n: number) => (t.length <= n ? t : `${t.slice(0, t.lastIndexOf(" ", n - 1))}…`);

/** The same cover at smaller widths, from Sanity's image service (the URL carries `w=1800`). */
const coverSet = (url: string) => (/[?&]w=1800\b/.test(url) ? [480, 800, 1200, 1800].map((w) => `${url.replace("w=1800", `w=${w}`)} ${w}w`).join(", ") : undefined);

const fmt = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) notFound();
  const more = (await getPosts()).filter((x) => x.slug !== p.slug).slice(0, 3);
  const service = relatedService(p.category);
  const schema = blogPostingLd({
    slug: p.slug,
    title: p.title,
    description: clip(p.seoDescription || p.excerpt, 300),
    date: p.date,
    updated: p.updated,
    cover: p.cover,
    category: p.category,
    author: p.author,
  });
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Insights", href: "/insights" },
    { label: p.title, href: `/insights/${p.slug}` },
  ];

  return (
    <article>
      <ReadingProgress />
      <header className="pb-12 pt-36 md:pt-44">
        <div className="container-x max-w-[980px]">
          <Reveal as="nav" variant="fade" intro aria-label="Breadcrumb" className="mb-8 text-[14px] text-[var(--ink-3)]">
            <Link href="/insights" className="link-u hover:text-[var(--ink)]">
              ← Insights
            </Link>
          </Reveal>
          <div className="text-[14px] text-[var(--ink-3)]">
            {p.category} · <time dateTime={p.date}>{fmt(p.date)}</time> · {p.readMins} min read
            {p.updated ? (
              <>
                {" "}
                · Updated <time dateTime={p.updated}>{fmt(p.updated)}</time>
              </>
            ) : null}
          </div>
          <SplitHeading as="h1" trigger="load" delay={0.1} stagger={0.03} text={p.title} className="t-d2 mt-4" />
          <p className="mt-5 text-[15px] text-[var(--ink-2)]">
            By{" "}
            <Link href="/about" className="link-u text-[var(--ink)]">
              {p.author ? `${p.author}, ${site.name}` : `The ${site.name} team`}
            </Link>
          </p>
        </div>
      </header>
      <div className="container-x max-w-[1180px]">
        <Reveal intro paint className="media-frame aspect-[16/8]">
          {/* The article's largest element: right-sized per screen, fetched first, visible without JavaScript. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.cover} srcSet={coverSet(p.cover)} sizes="(min-width: 1180px) 1120px, calc(100vw - 32px)" alt={p.coverAlt} fetchPriority="high" />
        </Reveal>
      </div>

      <div className="on-paper mt-[-120px] pb-[var(--section)] pt-[200px]">
        <div className="container-x grid max-w-[1180px] gap-14 lg:grid-cols-[1fr_280px]">
          <div className="max-w-[68ch]">
            <div className="prose-c">
              <PostBody value={p.body} />
            </div>
            {/* Every post links to the service it supports, so search engines (and readers) can follow the topic to the offer. */}
            <aside className="mt-14 border-t border-[var(--paper-line)] pt-8" aria-label="Related service">
              <p className="text-[14px] text-[var(--graphite-2)]">Related service</p>
              <p className="mt-2 text-[21px] leading-snug tracking-[-0.015em]">
                <Link href={`/services/${service.slug}`} className="link-u">
                  {service.name}
                </Link>
              </p>
              <p className="mt-2 max-w-[56ch] text-[16px] text-[var(--graphite-2)]">{service.short}</p>
            </aside>
          </div>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[var(--r-card)] border border-[var(--paper-line)] bg-[var(--paper-2)] p-6">
              {p.cta === "visibility" ? (
                <>
                  <p className="text-[19px] leading-snug tracking-[-0.015em]">Want to know where you’re invisible?</p>
                  <p className="mt-2 text-[15px] text-[var(--graphite-2)]">We’ll check your search and Maps visibility for free and send you the gaps.</p>
                  <Link href="/contact?intent=visibility" className="btn btn-ghost btn-sm mt-5">
                    Get a visibility check
                  </Link>
                </>
              ) : (
                <>
                  <p className="text-[19px] leading-snug tracking-[-0.015em]">Wondering where AI fits in your operations?</p>
                  <p className="mt-2 text-[15px] text-[var(--graphite-2)]">One call, one workflow, an honest answer.</p>
                  <div className="mt-5">
                    <BookButton className="btn btn-primary btn-sm" source={`post-${p.slug}`} />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <section className="section" aria-labelledby="more-title">
        <div className="container-x">
          <h2 id="more-title" className="t-d3">
            Keep reading
          </h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {more.map((m) => (
              <li key={m.slug}>
                <Link href={`/insights/${m.slug}`} className="group block">
                  <div className="media-frame aspect-[16/10]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={m.thumb} alt={m.coverAlt} loading="lazy" className="transition-transform duration-700 group-hover:scale-[1.05]" />
                  </div>
                  <h3 className="mt-4 text-[19px] leading-snug tracking-[-0.015em]">
                    <span className="link-u">{m.title}</span>
                  </h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbLd(crumbs)} />
    </article>
  );
}
