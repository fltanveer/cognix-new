"use client";

import { useRef, type ElementType, type ReactNode, type CSSProperties } from "react";
import { gsap, useGSAP, prefersReducedMotion, release } from "@/lib/gsap";

type Props = {
  as?: ElementType;
  text: string;
  className?: string;
  /** "scroll" reveals when the heading enters the viewport; "load" plays on first paint. */
  trigger?: "scroll" | "load";
  delay?: number;
  stagger?: number;
  id?: string;
  /** Visible line inside the heading, before the words (e.g. the hero's "what we do · where" badge). */
  kicker?: ReactNode;
  /** Plain-text version of the kicker, prepended to the heading's accessible name. */
  kickerText?: string;
};

/**
 * Word-by-word heading reveal. Words are joined by a non-breaking space: a normal space at the end of the
 * inline-block line would collapse and run the words together.
 * The accessible name is the unsplit text in aria-label and the split
 * words are aria-hidden, so the text appears once in the page (no duplicate for crawlers or copy tools).
 *
 * trigger="load" headings (page H1s) animate with CSS from the first paint instead of waiting for hydration,
 * so the largest text on the page is visible as early as the browser can draw it (better LCP). Without JS
 * or with reduced motion the words render in place.
 */
export function SplitHeading({ as: Tag = "h2", text, className, trigger = "scroll", delay = 0, stagger = 0.055, id, kicker, kickerText }: Props) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(" ");
  const cssIntro = trigger === "load";

  useGSAP(
    () => {
      if (cssIntro) return;
      const el = ref.current;
      if (!el) return;
      const targets = el.querySelectorAll(".split-word");
      if (prefersReducedMotion()) {
        release(el);
        return;
      }
      // y: 0 is explicit: on a remount (client navigation, Strict Mode) GSAP can otherwise read a leftover
      // translate as `y` and add yPercent on top, leaving the words stuck below their clipped line.
      gsap.set(targets, { y: 0, yPercent: 110, rotate: 2.5 });
      release(el);
      gsap.to(targets, {
        y: 0,
        yPercent: 0,
        rotate: 0,
        clearProps: "transform",
        duration: 1.05,
        ease: "expo.out",
        stagger,
        delay,
        scrollTrigger: trigger === "scroll" ? { trigger: el, start: "top 88%", once: true } : undefined,
      });
    },
    { scope: ref }
  );

  const label = kickerText ? `${kickerText}: ${text}` : text;
  const cls = [className, cssIntro ? "split-css" : ""].filter(Boolean).join(" ") || undefined;

  return (
    <Tag ref={ref} className={cls} data-pending={cssIntro ? undefined : ""} id={id} aria-label={label}>
      {kicker ? <span aria-hidden="true">{kicker}</span> : null}
      {/* Same separator as the aria-label: without it the raw text reads "…software and UXInsights" to crawlers. */}
      {kicker ? <span aria-hidden="true" className="sr-only">{": "}</span> : null}
      {/* With a kicker, the words get their own block so text-wrap: balance still evens out their lines. */}
      <span aria-hidden="true" className={kicker ? "block" : undefined}>
        {words.map((w, i) => (
          <span key={i} className="split-line">
            <span className="split-word" style={cssIntro ? ({ "--d": `${(delay + i * stagger).toFixed(3)}s` } as CSSProperties) : undefined}>
              {w}
            </span>
            {i < words.length - 1 ? "\u00a0" : null}
          </span>
        ))}
      </span>
    </Tag>
  );
}
