import Link from "next/link";
import Image from "next/image";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Magnetic } from "@/components/motion/Magnetic";
import { BookButton } from "@/components/booking/Booking";
import { HeroMotion } from "@/components/home/HeroMotion";
import { MapPin } from "lucide-react";

// Published project results only; each card links to its project page.
const recent = [
  { href: "/work/auto-inspect", img: "/img/work/auto-inspect-cover.webp", alt: "Auto Inspect AI vehicle inspection app screens", client: "Auto Inspect", industry: "Insurance", metric: "1 min 47 s", label: "Per inspection report, from four phone photos" },
  { href: "/work/pknail", img: "/img/work/pknail-cover.webp", alt: "Building point cloud turned into a Revit wall model by PKNail", client: "PKNail", industry: "AEC", metric: "18h → 45m", label: "Scan-to-model time, native Revit models" },
  { href: "/work/dr-kibria-seo", img: "/img/work/kibria-cover.webp", alt: "Google Maps result for a surgeon's practice on a phone", client: "Dr. Kibria", industry: "Healthcare", metric: "150%+", label: "Organic growth for a surgeon in 4 months" },
];

export function Hero({ bookingMinutes }: { bookingMinutes: number }) {
  return (
    <HeroMotion>
      <div data-hero-copy="" className="container-x relative">
        {/* The badge is part of the H1 so the page's main heading says what we do and where, not only the tagline. */}
        <SplitHeading
          as="h1"
          id="hero-title"
          trigger="load"
          delay={0.12}
          stagger={0.05}
          text="Your team is doing work your software should be doing."
          kickerText="AI workflow automation for growing companies in Boston & New York"
          kicker={
            <span className="hero-kicker intro-rise mb-6 flex" style={{ "--d": "0s" } as React.CSSProperties}>
              <span className="hero-badge">
                <span className="hero-badge-tag">AI workflow automation</span>{" "}
                <span className="hero-badge-who">for growing companies in</span>{" "}
                <span className="hero-badge-loc">
                  <MapPin aria-hidden="true" />
                  <span className="hero-badge-city">Boston &amp; New York</span>
                </span>
              </span>
            </span>
          }
          className="t-hero max-w-[12.5ch] hero-fit"
        />

        <div className="lg:max-w-[60%]">

        <div className="mt-8 grid gap-10 md:mt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end lg:grid-cols-1 lg:gap-8">
          <p className="intro-slide t-lead max-w-[46ch] text-[var(--ink-2)]">
            We connect the tools you already use and automate the copying, chasing and <span className="whitespace-nowrap">re-typing</span> between them. Every engagement starts
            with a fixed-price, two-week Workflow Assessment, and we use AI only where the numbers work.
          </p>
          <div className="intro-rise md:justify-self-end lg:justify-self-start" style={{ "--d": "0.4s" } as React.CSSProperties}>
            <div className="flex flex-wrap gap-3">
              <Magnetic>
                <BookButton source="hero" />
              </Magnetic>
              <Link href="/work" className="btn btn-ghost">
                See our work
              </Link>
            </div>
            <p className="mt-3 text-[14px] text-[var(--ink-3)]">
              {bookingMinutes} minutes, free. We map one workflow and tell you whether AI is the fix, even when it isn’t.
            </p>
          </div>
        </div>

        <div className="mt-8 md:mt-10">
          <div className="intro-line h-px origin-left bg-[var(--line-strong)]" style={{ "--d": "0.35s" } as React.CSSProperties} />
          <div className="intro-rise mt-5" style={{ "--d": "0.5s" } as React.CSSProperties}>
            <div className="mb-3 flex items-center justify-between gap-4 text-[13.5px]">
              <span className="text-[var(--ink-3)]" id="recent-work">
                Recent work
              </span>
              <Link href="/work" className="link-u text-[var(--ink-2)] hover:text-[var(--ink)]">
                See all projects →
              </Link>
            </div>
            <ul className="grid gap-3 md:grid-cols-3" aria-labelledby="recent-work">
              {recent.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} data-cursor="View project" className="proof-card group">
                    <Image src={r.img} alt={r.alt} fill sizes="(min-width: 768px) 260px, 100vw" className="proof-card-img" />
                    <span className="proof-card-shade" aria-hidden="true" />
                    <span className="relative flex items-center justify-between gap-3 text-[12.5px] text-[var(--ink-2)]">
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                        <span className="leading-tight">
                          {r.client} · {r.industry}
                        </span>
                      </span>
                      <span className="proof-card-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </span>
                    <span className="relative mt-2.5 block text-[24px] font-medium leading-none tracking-[-0.03em] text-[var(--ink)] tnum">
                      {r.metric}
                    </span>
                    <span className="relative mt-2 block text-[13.5px] leading-snug text-[var(--ink-2)]">{r.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </div>
      </div>
    </HeroMotion>
  );
}
