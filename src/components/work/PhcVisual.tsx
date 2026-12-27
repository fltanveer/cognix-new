"use client";

import { Bar, Bubble, Phone, Stage, Thread, type Act } from "@/stageshow/kit";
import { CheckCircle2, ChevronLeft, MapPin, MessageCircle, Play, Radio, Search, Send, Share2, ThumbsUp } from "lucide-react";
import type { Visual } from "@/content/site";
import "./phc-visual.css";

type Variant = "card" | "card-md" | "hero";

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

type S = {
  on: boolean;
  query: string;
  typing: boolean;
  queryIdx: 0 | 1;
  resultsReady: boolean;
  msgPressed: boolean;
  chatStep: 0 | 1 | 2 | 3 | 4;
};

const initial: S = {
  on: false,
  query: "",
  typing: false,
  queryIdx: 0,
  resultsReady: false,
  msgPressed: false,
  chatStep: 1,
};

/** Self-explanatory resting frame shown under reduced motion and SSR. */
const poster: S = {
  on: true,
  query: "PRP Treatment in Banani",
  typing: false,
  queryIdx: 0,
  resultsReady: true,
  msgPressed: false,
  chatStep: 3,
};

async function script(a: Act<S>) {
  await a.wait(120);
  a.put({ on: true });
  await a.wait(450);

  for (;;) {
    // Beat 1: Local patient searches for PRP treatment in Banani
    await a.set({ typing: true, query: "", queryIdx: 0, resultsReady: false, msgPressed: false, chatStep: 1 });
    await a.type("query", "PRP Treatment in Banani", { interval: 42 });
    await a.set({ typing: false, resultsReady: true });
    await a.wait(900);

    // Beat 2: Patient taps Message on PHC's clinic result card
    await a.set({ msgPressed: true });
    await a.wait(380);
    await a.set({ msgPressed: false });

    // Beat 3: Messenger consultation thread replies & confirms
    await a.set({ chatStep: 2 });
    await a.wait(1050);
    await a.set({ chatStep: 3 });
    await a.wait(1100);
    await a.set({ chatStep: 4 });
    await a.wait(2400);

    // Beat 4: Second local search intent query
    await a.set({ typing: true, query: "", queryIdx: 1, resultsReady: false });
    await a.type("query", "Aesthetic care in Banani", { interval: 42 });
    await a.set({ typing: false, resultsReady: true });
    await a.wait(2800);
  }
}

function PhcAvatar({ size = 40 }: { size?: number }) {
  return (
    <span className="phc-avatar" style={{ width: size, height: size }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/clients/phc.png" alt="" loading="lazy" draggable={false} />
    </span>
  );
}

/**
 * Animated Stageshow cover for PHC Aesthetic & Derma Care.
 * Three phones on a clinical evergreen ground: clinic content feed (left),
 * Facebook local search typing and surfacing PHC (center hero), and
 * the Messenger consultation inquiry thread (right).
 */
export function PhcVisual({
  v,
  variant = "card",
  label,
}: {
  v: Extract<Visual, { kind: "phc" }>;
  variant?: Variant;
  label: string;
}) {
  return (
    <Stage fill {...stageSize(variant)} initial={initial} poster={poster} script={script} className="phc-cv">
      {(s, _rect, layout) => {
        const g = eff(variant, layout);
        const { w } = SIZE[g];
        const hero = g === "hero";
        const cw = hero ? 304 : g === "card" ? 236 : 220;
        const sw = hero ? 256 : g === "card" ? 198 : 184;
        const gap = hero ? 28 : g === "card" ? 18 : 14;
        const cx = (w - cw) / 2;
        const top = hero ? 48 : 36;
        const drop = hero ? 58 : 46;

        return (
          <div className="phc-scene" data-on={s.on || undefined} aria-label={label}>
            {/* Left recessed phone: clinic content formats */}
            <div
              className="phc-phone phc-phone--l"
              style={{ left: cx - sw - gap, top: top + drop, ["--lag" as string]: 1 }}
            >
              <Phone width={sw} frame="pro" status island dark={false}>
                <div className="phc-feed">
                  <div className="phc-feed-head">
                    <div className="phc-feed-brand">
                      <PhcAvatar size={36} />
                      <div>
                        <div className="phc-feed-title">PHC Aesthetic</div>
                        <div className="phc-feed-sub">Banani, Dhaka</div>
                      </div>
                    </div>
                  </div>
                  <div className="phc-feed-list">
                    <div className="phc-reel-card" data-active={s.queryIdx === 0 || undefined}>
                      <div className="phc-reel-img">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={v.media.live} alt="" loading="lazy" decoding="async" draggable={false} />
                        <span className="phc-live-badge">
                          <span className="phc-live-dot" />
                          LIVE · Q&amp;A
                        </span>
                      </div>
                      <div className="phc-reel-meta">
                        <div className="phc-reel-title">Doctor-led skincare Q&amp;A</div>
                        <div className="phc-reel-cap">Educational video · Banani</div>
                      </div>
                    </div>
                    <div className="phc-reel-card" data-active={s.queryIdx === 1 || undefined}>
                      <div className="phc-reel-img phc-reel-img--short">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={v.media.protocol} alt="" loading="lazy" decoding="async" draggable={false} />
                        <span className="phc-live-badge phc-live-badge--sage">Clinical Protocol</span>
                      </div>
                      <div className="phc-reel-meta">
                        <div className="phc-reel-title">Before &amp; after care</div>
                        <div className="phc-reel-cap">PRP Therapy · Banani Clinic</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Phone>
            </div>

            {/* Right recessed phone: Messenger inquiry thread */}
            <div
              className="phc-phone phc-phone--r"
              style={{ left: cx + cw + gap, top: top + drop, ["--lag" as string]: 2 }}
            >
              <Phone width={sw} frame="pro" status island dark={false}>
                <div className="phc-msg">
                  <div className="phc-msg-head">
                    <div className="phc-msg-avatar-wrap">
                      <PhcAvatar size={38} />
                      <span className="phc-msg-online" />
                    </div>
                    <div>
                      <div className="phc-msg-name">PHC Aesthetic</div>
                      <div className="phc-msg-sub">Banani, Dhaka</div>
                    </div>
                  </div>
                  <div className="phc-msg-body">
                    <div className="phc-msg-stamp">Messenger inquiry</div>
                    <Thread app="imessage" className="phc-msg-thread">
                      {s.chatStep >= 1 && (
                        <Bubble from="me">
                          Hi, I saw your PRP treatment post. Available in Banani this week?
                        </Bubble>
                      )}
                      {s.chatStep >= 2 && (
                        <Bubble from="them" typing={s.chatStep === 2}>
                          Hello! Our dermatologist has slots Thu &amp; Sat at Road 27, Banani.
                        </Bubble>
                      )}
                      {s.chatStep >= 4 && (
                        <Bubble from="me">
                          Thursday afternoon works — can I book?
                        </Bubble>
                      )}
                    </Thread>
                  </div>
                  <div className="phc-msg-compose">
                    <span>Message…</span>
                    <Send size={15} strokeWidth={2} />
                  </div>
                </div>
              </Phone>
            </div>

            {/* Center hero phone: Facebook local search */}
            <div className="phc-phone phc-phone--c" style={{ left: cx, top, ["--lag" as string]: 0 }}>
              <Phone width={cw} frame="pro" status island dark={false}>
                <div className="phc-fb">
                  <div className="phc-fb-top">
                    <span className="phc-fb-back" aria-hidden>
                      <ChevronLeft size={24} strokeWidth={2.2} />
                    </span>
                    <div className="phc-fb-search">
                      <Search size={17} strokeWidth={2.2} className="phc-fb-search-icon" aria-hidden />
                      <span className="phc-fb-query">
                        {s.query}
                        {s.typing && <span className="phc-caret" aria-hidden />}
                      </span>
                    </div>
                  </div>

                  <div className="phc-fb-tabs" aria-hidden>
                    <span className="phc-fb-tab" data-active>All</span>
                    <span className="phc-fb-tab">Posts</span>
                    <span className="phc-fb-tab">Pages</span>
                    <span className="phc-fb-tab">Videos</span>
                  </div>

                  <div className="phc-fb-body">
                    <div className="phc-fb-card" data-ready={s.resultsReady || undefined}>
                      <div className="phc-fb-page-row">
                        <PhcAvatar size={48} />
                        <div className="phc-fb-page-meta">
                          <div className="phc-fb-page-name">
                            <span>PHC Aesthetic &amp; Derma Care</span>
                            <CheckCircle2 size={15} strokeWidth={2.2} className="phc-fb-verified" aria-hidden />
                          </div>
                          <div className="phc-fb-page-sub">Dermatologist · Banani, Dhaka</div>
                        </div>
                      </div>
                      <div className="phc-fb-cta-row">
                        <span className="phc-fb-btn" data-pressed={s.msgPressed || undefined}>
                          <MessageCircle size={15} strokeWidth={2.2} aria-hidden />
                          Message
                        </span>
                        <span className="phc-fb-btn phc-fb-btn--ghost">Follow</span>
                      </div>
                    </div>

                    <div className="phc-fb-post-card" data-ready={s.resultsReady || undefined}>
                      {/* Query 0 post */}
                      <div className="phc-fb-post-slide" data-active={s.queryIdx === 0 || undefined}>
                        <div className="phc-fb-post-head">
                          <PhcAvatar size={36} />
                          <div>
                            <div className="phc-fb-post-author">PHC Aesthetic &amp; Derma Care</div>
                            <div className="phc-fb-post-loc">
                              <MapPin size={12} strokeWidth={2.2} aria-hidden />
                              <span>Banani, Dhaka</span>
                            </div>
                          </div>
                        </div>
                        <div className="phc-fb-post-copy">
                          PRP hair &amp; skin restoration — dermatologist-led protocol in Banani.
                        </div>
                        <div className="phc-fb-media">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={v.media.prp} alt="" loading="lazy" decoding="async" draggable={false} />
                          <div className="phc-fb-media-scrim" />
                          <span className="phc-fb-play" aria-hidden>
                            <Play size={22} fill="currentColor" strokeWidth={1.5} style={{ marginLeft: 2 }} />
                          </span>
                          <span className="phc-fb-pill">
                            <Radio size={12} strokeWidth={2.2} aria-hidden />
                            Doctor-led video
                          </span>
                        </div>
                        <div className="phc-fb-actions" aria-hidden>
                          <span className="phc-fb-action"><ThumbsUp size={15} strokeWidth={2} /> Like</span>
                          <span className="phc-fb-action"><MessageCircle size={15} strokeWidth={2} /> Message</span>
                          <span className="phc-fb-action"><Share2 size={15} strokeWidth={2} /> Share</span>
                        </div>
                        <div className="phc-fb-filler" aria-hidden>
                          <Bar w="72%" h={8} r={99} tone={2} />
                          <Bar w="48%" h={8} r={99} tone={2} />
                        </div>
                      </div>

                      {/* Query 1 post */}
                      <div className="phc-fb-post-slide" data-active={s.queryIdx === 1 || undefined}>
                        <div className="phc-fb-post-head">
                          <PhcAvatar size={36} />
                          <div>
                            <div className="phc-fb-post-author">PHC Aesthetic &amp; Derma Care</div>
                            <div className="phc-fb-post-loc">
                              <MapPin size={12} strokeWidth={2.2} aria-hidden />
                              <span>Road 27, Block K · Banani</span>
                            </div>
                          </div>
                        </div>
                        <div className="phc-fb-post-copy">
                          Dermatologist-led aesthetic care &amp; consultations at Road 27, Banani.
                        </div>
                        <div className="phc-fb-media">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={v.media.care} alt="" loading="lazy" decoding="async" draggable={false} />
                          <div className="phc-fb-media-scrim" />
                          <span className="phc-fb-pill">
                            <MapPin size={12} strokeWidth={2.2} aria-hidden />
                            Banani, Dhaka
                          </span>
                        </div>
                        <div className="phc-fb-actions" aria-hidden>
                          <span className="phc-fb-action"><ThumbsUp size={15} strokeWidth={2} /> Like</span>
                          <span className="phc-fb-action"><MessageCircle size={15} strokeWidth={2} /> Message</span>
                          <span className="phc-fb-action"><Share2 size={15} strokeWidth={2} /> Share</span>
                        </div>
                        <div className="phc-fb-filler" aria-hidden>
                          <Bar w="64%" h={8} r={99} tone={2} />
                          <Bar w="52%" h={8} r={99} tone={2} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Phone>
            </div>
          </div>
        );
      }}
    </Stage>
  );
}
