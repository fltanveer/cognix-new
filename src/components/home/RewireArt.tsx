"use client";

import { useEffect, useRef } from "react";

/**
 * The precomputed patch-bay SVG, fetched from /figures/rewire.svg when the section is within ~1.5 screens.
 * It used to be inlined, which put 165 kB of markup in the home page twice (HTML + React payload).
 * The box keeps the figure's 760 × 520 ratio, so nothing shifts when it arrives. Rewire (client) drives its
 * cords, bus and status lights once it fires "rw:ready".
 */
export function RewireArt() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let started = false;
    const load = () => {
      if (started) return;
      started = true;
      fetch("/figures/rewire.svg")
        .then((r) => (r.ok ? r.text() : ""))
        .then((svg) => {
          if (!svg || !el.isConnected) return;
          el.innerHTML = svg;
          el.dispatchEvent(new CustomEvent("rw:ready", { bubbles: true }));
        })
        .catch(() => {});
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          load();
        }
      },
      { rootMargin: "1200px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return <div ref={host} className="rw-iso relative -my-2 w-full" data-rw="after" aria-hidden="true" style={{ aspectRatio: "760 / 520" }} />;
}
