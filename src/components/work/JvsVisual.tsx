"use client";

import { useMemo } from "react";
import { Bubble, Stage, Thread, Window, type Act } from "@/stageshow/kit";
import { Bot, Minus, Send } from "lucide-react";
import "./jvs-visual.css";

type Variant = "card" | "card-md" | "hero";

export type JvsVisualProps = {
  v: {
    kind: "jvs";
    ground: string;
    screens: string[];
  };
  variant?: Variant;
  label: string;
};

const SIZE: Record<Variant, { w: number; h: number }> = {
  card: { w: 704, h: 484 },
  "card-md": { w: 640, h: 480 },
  hero: { w: 1200, h: 600 },
};

const COMPACT = { below: 720, width: SIZE["card-md"].w, height: SIZE["card-md"].h };
const stageSize = (variant: Variant) => ({
  width: SIZE[variant].w,
  height: SIZE[variant].h,
  compact: variant === "hero" ? COMPACT : undefined,
});
const eff = (variant: Variant, layout: string): Variant =>
  variant === "hero" && layout === "compact" ? "card-md" : variant;

const DEFAULT_SCREENS = [
  "/img/work/p/jvs/hero.webp",
  "/img/work/p/jvs/services.webp",
  "/img/work/p/jvs/cases.webp",
  "/img/work/p/jvs/ai-banner.webp",
];

type S = {
  on: boolean;
  screenIdx: number;
  chatStep: 0 | 1 | 2 | 3;
};

const initial: S = {
  on: false,
  screenIdx: 0,
  chatStep: 0,
};

/** Self-explanatory resting frame shown under SSR and reduced motion. */
const poster: S = {
  on: true,
  screenIdx: 0,
  chatStep: 3,
};

function makeScript(screenCount: number) {
  const count = Math.max(1, screenCount);
  return async (a: Act<S>) => {
    await a.wait(120);
    a.put({ on: true });

    let step = 0;
    for (;;) {
      const idx = step % count;
      if (idx === 0) {
        await a.set({ screenIdx: 0, chatStep: 0 });
        await a.wait(1100);
        await a.set({ chatStep: 1 });
        await a.wait(900);
        await a.set({ chatStep: 2 });
        await a.wait(950);
        await a.set({ chatStep: 3 });
        await a.wait(1800);
      } else {
        await a.set({ screenIdx: idx, chatStep: 3 });
        await a.wait(2800);
      }
      step++;
    }
  };
}

function isHeroSlide(src: string) {
  return src.includes("hero");
}

/**
 * Animated Stageshow cover for JVS Management (Scrum Ai).
 * Left/main dark browser window cycles through the real Figma sections
 * (Hero + Metrics, Services, Case Studies, AI Expense Reporting banner)
 * while the floating AI Help Desk assistant runs a live inquiry exchange.
 */
export function JvsVisual({ v, variant = "card", label }: JvsVisualProps) {
  const screens = v.screens?.length ? v.screens : DEFAULT_SCREENS;
  const script = useMemo(() => makeScript(screens.length), [screens.length]);

  return (
    <div
      className={`jvs-host jvs-host--${variant}`}
      role="img"
      aria-label={label}
      style={{ ["--jvs-ground" as string]: v.ground || "#080B1A" }}
    >
      <Stage fill {...stageSize(variant)} initial={initial} poster={poster} script={script} className="jvs-cv">
        {(s, _rect, layout) => {
          const g = eff(variant, layout);
          const isHero = g === "hero";
          const isCompact = g === "card-md";
          const winPos = isHero
            ? { left: 44, top: 34, width: 790, height: 600 }
            : isCompact
              ? { left: 24, top: 24, width: 592, height: 472 }
              : { left: 24, top: 26, width: 454, height: 486 };
          const drawerPos = isHero
            ? { left: 858, top: 48, width: 298, height: 560 }
            : { left: 494, top: 36, width: 186, height: 460 };

          return (
            <div className="jvs-scene" data-on={s.on || undefined} data-layout={g}>
              {/* Subtle ambient violet glow behind the main window */}
              <div className="jvs-glow" aria-hidden />

              {/* Main dark browser window displaying real Figma screens */}
              <Window
                url="scrumai.jvsmanagement.com"
                lights="grey"
                className="jvs-win"
                style={winPos}
              >
                <div className="jvs-viewport">
                  {screens.map((src, idx) => {
                    const active = idx === s.screenIdx % screens.length;
                    const cover = isHeroSlide(src);
                    return (
                      <div
                        key={src}
                        className="jvs-slide"
                        data-active={active || undefined}
                        data-fit={cover ? "cover" : "contain"}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={src}
                          alt={active ? `${label}, screen ${idx + 1} of ${screens.length}` : ""}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                        />
                      </div>
                    );
                  })}
                  <div className="jvs-progress" aria-hidden>
                    {screens.map((src, idx) => (
                      <span
                        key={src}
                        className="jvs-pip"
                        data-active={idx === s.screenIdx % screens.length || undefined}
                      />
                    ))}
                  </div>
                </div>
              </Window>

              {/* Floating AI Help Desk drawer (hidden on compact mobile stage for legibility) */}
              {!isCompact && (
                <aside
                  className="jvs-desk"
                  data-size={isHero ? "hero" : "card"}
                  style={drawerPos}
                  aria-label="Help Desk AI assistant preview"
                >
                  <header className="jvs-desk__head">
                    <span className="jvs-desk__bot" aria-hidden>
                      <Bot size={isHero ? 16 : 11} strokeWidth={2.2} />
                    </span>
                    <div className="jvs-desk__meta">
                      <span className="jvs-desk__title">Help Desk</span>
                      <span className="jvs-desk__status">
                        <span className="jvs-desk__dot" aria-hidden />
                        Online
                      </span>
                    </div>
                    <span className="jvs-desk__min" aria-hidden>
                      <Minus size={isHero ? 14 : 10} strokeWidth={2} />
                    </span>
                  </header>

                  <div className="jvs-desk__intro">
                    <strong>Scrum Ai Assistant</strong>
                    <span>Instant answers on coaching, workshops, and Scrum@Scale.</span>
                  </div>
                  <div className="jvs-desk__day">Today</div>

                  <div className="jvs-desk__body">
                    <Thread app="imessage" className="jvs-thread">
                      <Bubble from="them" className="jvs-bub jvs-bub--bot">
                        Hi! I&apos;m your Scrum Ai Assistant. How can I help today?
                      </Bubble>

                      {s.chatStep >= 1 && (
                        <Bubble from="me" className="jvs-bub jvs-bub--me">
                          We need Scrum coaching for our teams.
                        </Bubble>
                      )}

                      {s.chatStep >= 2 && (
                        <Bubble from="them" typing={s.chatStep === 2} className="jvs-bub jvs-bub--bot">
                          Explore Consulting, Workshops, or Scrum@Scale below.
                        </Bubble>
                      )}
                    </Thread>
                  </div>

                  <div className="jvs-desk__foot">
                    <div className="jvs-chips">
                      <span className="jvs-chip">Consulting</span>
                      <span className="jvs-chip">Workshops</span>
                      <span className="jvs-chip">Scrum@Scale</span>
                    </div>
                    <div className="jvs-composer">
                      <span className="jvs-composer__ph">Ask about Scrum…</span>
                      <span className="jvs-composer__send" aria-hidden>
                        <Send size={isHero ? 12 : 8.5} strokeWidth={2} />
                      </span>
                    </div>
                  </div>
                </aside>
              )}
            </div>
          );
        }}
      </Stage>
    </div>
  );
}
