"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

// Three.js (~140 kB gzipped) loads only once the page has finished loading and the main thread is idle, so it never
// competes with hydration or the first paint. Data-saver connections and phones get the static lanes instead.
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
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const narrow = window.matchMedia("(max-width: 1023px)").matches;
    if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? "") || coarse || narrow) {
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

/** Client island for hero shader, phone mockup and scroll-linked fades. Copy stays in the server-rendered Hero. */
export function HeroMotion({ children }: { children: React.ReactNode }) {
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
      {children}
    </section>
  );
}
