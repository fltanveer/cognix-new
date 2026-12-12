"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Magnetic } from "@/components/motion/Magnetic";
import { BookButton } from "@/components/booking/Booking";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { site } from "@/content/site";
import { MapPin } from "lucide-react";

// Three.js (~140 kB gzipped) loads only once the page has finished loading and the main thread is idle, so it never
// competes with hydration or the first paint. Data-saver connections get the static lanes instead.
const SignalField = dynamic(() => import("@/components/hero/SignalField").then((m) => m.SignalField), { ssr: false });

// The phone mockup is decorative and desktop-only. Loading it on the client for wide screens keeps its markup and sample
// text ("Invoice #2210 matched"…) out of the page HTML, and saves phones from building something they never show.
const PhoneInHand = dynamic(() => import("@/components/phone/PhoneInHand").then((m) => m.PhoneInHand), { ssr: false });

function DesktopPhone() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return wide ? <PhoneInHand /> : null;
}

const lanes: React.CSSProperties = {
  backgroundImage:
    "repeating-linear-gradient(180deg, transparent 0 calc(100%/30 - 1px), color-mix(in srgb, var(--ink) 22%, transparent) calc(100%/30 - 1px) calc(100%/30))",
  maskImage: "radial-gradient(ellipse 80% 70% at 75% 45%, black 30%, transparent 80%)",
};

function DeferredSignalField({ triggerRef, className }: { triggerRef: React.RefObject<HTMLElement | null>; className?: string }) {
  const [mode, setMode] = useState<"wait" | "shader" | "static">("wait");
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? "")) {
      setMode("static");
      return;
    }
    let idle = 0;
    let timer = 0;
    const go = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      if (ric) idle = ric(() => setMode("shader"), { timeout: 2000 });
      else timer = window.setTimeout(() => setMode("shader"), 200);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      window.removeEventListener("load", go);
      const cic = (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
      if (idle && cic) cic(idle);
      clearTimeout(timer);
    };
  }, []);
  if (mode === "shader") return <SignalField triggerRef={triggerRef} className={className} />;
  if (mode === "static")
    return (
      <div className={className} aria-hidden="true">
        <div className="h-full w-full" style={lanes} />
      </div>
    );
  return null;
}

// Published project results only; each card links to its project page.
const recent = [
  { href: "/work/auto-inspect", img: "/img/work/auto-inspect-cover.webp", alt: "Auto Inspect AI vehicle inspection app screens", client: "Auto Inspect", industry: "Insurance", metric: "1 min 47 s", label: "Per inspection report, from four phone photos" },
  { href: "/work/pknail", img: "/img/work/pknail-cover.webp", alt: "Building point cloud turned into a Revit wall model by PKNail", client: "PKNail", industry: "AEC", metric: "18h → 45m", label: "Scan-to-model time, native Revit models" },
  { href: "/work/dr-kibria-seo", img: "/img/work/kibria-cover.webp", alt: "Google Maps result for a surgeon's practice on a phone", client: "Dr. Kibria", industry: "Healthcare", metric: "150%+", label: "Organic growth for a surgeon in 4 months" },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // The intro (badge, headline, lead, CTAs, proof cards) is CSS (.intro-rise / .split-css in globals.css) so it
      // starts at first paint instead of after hydration. GSAP only drives the scroll-linked effects below.
      const q = gsap.utils.selector(root);
      if (prefersReducedMotion()) return;

      // Phone fades in with CSS (.hero-phone); scroll only owns the wrapper, with explicit start values.
      gsap.fromTo(
        q("[data-reel]"),
        { yPercent: 0, autoAlpha: 1 },
        {
          yPercent: -10,
          autoAlpha: 0.2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        }
      );

      // Content drifts up and dims as the field takes over on scroll. Desktop only: on phones the hero is
      // taller than the screen, so the proof cards would be read mid-fade.
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.to(q("[data-hero-copy]"), {
          yPercent: -18,
          autoAlpha: 0.25,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-8 pt-28 md:pb-10 lg:min-h-[min(100svh,1000px)]" aria-labelledby="hero-title">
      <DeferredSignalField triggerRef={root} className="absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--canvas)] to-transparent" aria-hidden="true" />

      {/* Right side: a hand holding the product, its feed scrolling live; the wrist rises from the hero's bottom edge. */}
      <div data-reel="" className="hero-phone">
        <DesktopPhone />
      </div>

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
              {site.booking.minutes} minutes, free. We map one workflow and tell you whether AI is the fix, even when it isn’t.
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
    </section>
  );
}
