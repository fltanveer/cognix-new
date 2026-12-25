"use client";

import { Phone, Stage, Window, type Act } from "@/stageshow/kit";
import {
  BookOpen,
  Calendar,
  ChevronRight,
  ExternalLink,
  Globe,
  MapPin,
  Navigation,
  Search,
  Stethoscope,
} from "lucide-react";
import "./kibria-visual.css";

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

const QUERIES: [string, string] = [
  "vascular surgeon in dhaka",
  "laparoscopic surgeon gulshan",
];

type S = {
  on: boolean;
  query: string;
  typing: boolean;
  queryIdx: 0 | 1;
  ready: boolean;
  pinDropped: boolean;
  bookPressed: boolean;
};

const initial: S = {
  on: false,
  query: "",
  typing: false,
  queryIdx: 0,
  ready: false,
  pinDropped: false,
  bookPressed: false,
};

/** Self-explanatory resting frame shown under SSR and prefers-reduced-motion. */
const poster: S = {
  on: true,
  query: "vascular surgeon in dhaka",
  typing: false,
  queryIdx: 0,
  ready: true,
  pinDropped: true,
  bookPressed: false,
};

async function script(a: Act<S>) {
  await a.wait(120);
  a.put({ on: true });
  await a.wait(420);

  for (;;) {
    // Beat 1: Patient searches for a vascular surgeon in Dhaka
    await a.set({
      typing: true,
      query: "",
      queryIdx: 0,
      ready: false,
      pinDropped: false,
      bookPressed: false,
    });
    await a.type("query", QUERIES[0], { interval: 42 });
    await a.set({ typing: false, ready: true });
    await a.wait(420);

    // Beat 2: Maps pin drops on Lake View Clinic, Gulshan-2
    await a.set({ pinDropped: true });
    await a.wait(1100);

    // Beat 3: Patient taps Book on the clinic Maps sheet
    await a.set({ bookPressed: true });
    await a.wait(420);
    await a.set({ bookPressed: false });
    await a.wait(2200);

    // Beat 4: Second high-intent search query
    await a.set({
      typing: true,
      query: "",
      queryIdx: 1,
      ready: false,
      pinDropped: false,
      bookPressed: false,
    });
    await a.type("query", QUERIES[1], { interval: 40 });
    await a.set({ typing: false, ready: true });
    await a.wait(360);
    await a.set({ pinDropped: true });
    await a.wait(2600);
  }
}

function GoogleMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className="kib-g-mark">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
      />
    </svg>
  );
}

function GulshanMapSvg({ dropped }: { dropped: boolean }) {
  return (
    <svg className="kib-map-svg" viewBox="0 0 402 472" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {/* Base terrain */}
      <rect width="402" height="472" fill="#eef2f6" />

      {/* Residential blocks */}
      <g fill="#e4e9ef">
        <rect x="26" y="110" width="96" height="68" rx="4" />
        <rect x="136" y="110" width="112" height="68" rx="4" />
        <rect x="26" y="196" width="96" height="82" rx="4" />
        <rect x="136" y="196" width="112" height="82" rx="4" />
        <rect x="26" y="294" width="96" height="72" rx="4" />
        <rect x="136" y="294" width="112" height="72" rx="4" />
        <rect x="26" y="382" width="170" height="70" rx="4" />
      </g>

      {/* Parks & greenbelt along Gulshan Lake */}
      <path
        d="M276 0 L402 0 L402 472 L248 472 C244 410 272 372 280 326 C289 272 262 230 274 172 C282 132 272 64 276 0 Z"
        fill="#d5ead8"
      />
      <rect x="28" y="38" width="94" height="54" rx="8" fill="#d9ecdc" />

      {/* Gulshan Lake contour */}
      <path
        d="M322 0 L402 0 L402 472 L302 472 C292 414 316 364 328 312 C340 258 308 214 322 154 C332 108 318 52 322 0 Z"
        fill="#b8d9f4"
      />
      <path
        d="M342 0 L402 0 L402 472 L328 472 C318 418 340 368 350 314 C360 264 334 218 346 158 C354 114 340 56 342 0 Z"
        fill="#a8cfef"
        opacity="0.55"
      />

      {/* Minor cross streets */}
      <g stroke="#ffffff" strokeWidth="9" strokeLinecap="round">
        <line x1="-10" y1="100" x2="292" y2="100" />
        <line x1="-10" y1="187" x2="282" y2="187" />
        <line x1="-10" y1="285" x2="286" y2="285" />
        <line x1="-10" y1="374" x2="262" y2="374" />
        <line x1="20" y1="-10" x2="20" y2="482" />
      </g>

      {/* Primary avenues */}
      <g stroke="#ffffff" strokeWidth="14" strokeLinecap="round">
        <line x1="129" y1="-10" x2="129" y2="482" />
        <line x1="256" y1="-10" x2="256" y2="482" />
      </g>
      {/* Subtle amber arterial center highlight on Gulshan Avenue */}
      <line x1="129" y1="-10" x2="129" y2="482" stroke="#f7e2a8" strokeWidth="8" opacity="0.55" />

      {/* Street labels */}
      <g
        fill="#6b7785"
        fontSize="12"
        fontWeight="600"
        fontFamily="Onest, -apple-system, BlinkMacSystemFont, sans-serif"
      >
        <text x="150" y="182">Road 79</text>
        <text x="150" y="280">Road 71</text>
        <text x="150" y="369">Road 63</text>
        <text x="44" y="280">Gulshan-2</text>
      </g>
      <text
        x="122"
        y="340"
        fill="#7f6a2e"
        fontSize="11.5"
        fontWeight="600"
        transform="rotate(-90 122 340)"
        fontFamily="Onest, -apple-system, BlinkMacSystemFont, sans-serif"
      >
        Gulshan Ave
      </text>
      <text
        x="354"
        y="255"
        fill="#3e6f99"
        fontSize="12"
        fontWeight="600"
        transform="rotate(-90 354 255)"
        fontFamily="Onest, -apple-system, BlinkMacSystemFont, sans-serif"
      >
        Gulshan Lake
      </text>

      {/* Nearby quiet gray map dots */}
      <g fill="#9aa5b1">
        <circle cx="72" cy="148" r="5" />
        <circle cx="188" cy="330" r="4.5" />
        <circle cx="80" cy="316" r="4.5" />
      </g>

      {/* Animated Lake View Clinic location pin */}
      <g className="kib-pin-wrap" data-dropped={dropped || undefined}>
        {/* Ground shadow & subtle lime pulse ring */}
        <circle className="kib-pin-ring" cx="252" cy="187" r="14" fill="none" stroke="#c9f31d" strokeWidth="3.5" />
        <ellipse cx="252" cy="187" rx="11" ry="5" fill="rgba(19, 28, 36, 0.24)" />

        {/* Teardrop pin body */}
        <g transform="translate(252 187)">
          <path
            d="M0 0 C-2.2 -8 -18 -20 -18 -34 A18 18 0 1 1 18 -34 C18 -20 2.2 -8 0 0 Z"
            fill="#1a73e8"
            stroke="#ffffff"
            strokeWidth="3"
          />
          <circle cx="0" cy="-34" r="7" fill="#ffffff" />
        </g>

        {/* Crisp callout pill next to the pin */}
        <g transform="translate(68 122)">
          <rect
            width="162"
            height="34"
            rx="17"
            fill="#131c24"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.2"
          />
          <circle cx="18" cy="17" r="5" fill="#c9f31d" />
          <text
            x="31"
            y="21.5"
            fill="#ffffff"
            fontSize="13.5"
            fontWeight="600"
            fontFamily="Onest, -apple-system, BlinkMacSystemFont, sans-serif"
          >
            Lake View Clinic
          </text>
        </g>
      </g>
    </svg>
  );
}

/**
 * Animated Stageshow cover for Prof. Dr. S. M. G. Kibria.
 * Left: light Google Search browser window showing typed patient queries,
 * the AI Overview card, and the #1 organic result for smgkibria.com.
 * Right: Google Maps mobile sheet pinned on Lake View Clinic, Gulshan-2.
 */
export function KibriaVisual({
  variant = "card",
  label,
}: {
  v: { kind: "kibria"; ground: string };
  variant?: Variant;
  label: string;
}) {
  return (
    <Stage fill {...stageSize(variant)} initial={initial} poster={poster} script={script} className="kib-cv">
      {(s, _rect, layout) => {
        const g = eff(variant, layout);
        const hero = g === "hero";
        const isCard = g === "card";
        const isCompact = g === "card-md";

        const winStyle = hero
          ? { left: 44, top: 34, width: 790, height: 600 }
          : isCard
            ? { left: 24, top: 26, width: 452, height: 486 }
            : { left: 22, top: 24, width: 406, height: 470 };

        const phonePos = hero
          ? { left: 862, top: 44, width: 292 }
          : isCard
            ? { left: 492, top: 38, width: 188 }
            : { left: 442, top: 36, width: 176 };

        const aiLead =
          s.queryIdx === 0
            ? "British-trained consultant general, vascular & laparoscopic surgeon (FRCS) with 38+ years of experience, practicing at Lake View Clinic, Gulshan-2, Dhaka."
            : "Consults for laparoscopic and minimally invasive general & vascular procedures at Lake View Clinic, Road 79, Gulshan-2, Dhaka (FRCS · 38+ years).";

        const orgSnippet =
          s.queryIdx === 0
            ? "Specialist care for vascular, arterial, venous, and laparoscopic surgery in Dhaka. Book consultations at House 05, Road 79, Gulshan-2."
            : "Minimally invasive laparoscopic consultations and surgical care by Prof. Dr. S. M. G. Kibria, FRCS, at Lake View Clinic, Gulshan-2.";

        return (
          <div className="kib-scene" data-on={s.on || undefined} aria-label={label}>
            {/* Left Browser Window: Google Search + AI Overview */}
            <Window
              url="google.com/search"
              urlShape="pill"
              className={`kib-browser ${hero ? "kib-browser--hero" : "kib-browser--compact"}`}
              style={winStyle}
            >
              <div className="kib-serp">
                {/* Google Search Bar Header */}
                <div className="kib-serp-top">
                  <div className="kib-serp-searchrow">
                    <GoogleMark size={hero ? 22 : 16} />
                    <div className="kib-search-pill">
                      <span className="kib-query">
                        {s.query}
                        {s.typing && <span className="kib-caret" aria-hidden />}
                      </span>
                      <Search size={hero ? 16 : 12} strokeWidth={2.2} className="kib-search-ico" aria-hidden />
                    </div>
                  </div>
                  <div className="kib-tabs" aria-hidden>
                    <span className="kib-tab" data-active>All</span>
                    <span className="kib-tab">Maps</span>
                    <span className="kib-tab">AI Overview</span>
                    {hero && <span className="kib-tab">Images</span>}
                    {hero && <span className="kib-tab">News</span>}
                  </div>
                </div>

                {/* Search Results Content */}
                <div className="kib-serp-body">
                  {/* AI Overview Card */}
                  <div className="kib-ai-card" data-ready={s.ready || undefined}>
                    <div className="kib-ai-head">
                      <span className="kib-ai-pill">
                        <BookOpen size={hero ? 13 : 10} strokeWidth={2.2} aria-hidden />
                        AI Overview
                      </span>
                      <span className="kib-cite-pill">
                        <Globe size={hero ? 11 : 9} strokeWidth={2} aria-hidden />
                        smgkibria.com
                      </span>
                    </div>

                    <p className="kib-ai-copy">
                      <strong>Prof. Dr. S. M. G. Kibria</strong> — {aiLead}
                    </p>

                    {hero && (
                      <div className="kib-ai-meta">
                        <span className="kib-ai-chip">
                          <MapPin size={11} strokeWidth={2.2} aria-hidden />
                          Lake View Clinic · Gulshan-2, Dhaka
                        </span>
                        <span className="kib-ai-chip">
                          <Stethoscope size={11} strokeWidth={2.2} aria-hidden />
                          FRCS · 38+ yrs experience
                        </span>
                      </div>
                    )}
                  </div>

                  {/* #1 Organic Result */}
                  <div className="kib-org-card" data-ready={s.ready || undefined}>
                    <div className="kib-org-head">
                      <div className="kib-org-site">
                        <span className="kib-favicon" aria-hidden>
                          <Stethoscope size={hero ? 13 : 10} strokeWidth={2.2} />
                        </span>
                        <div className="kib-org-crumb">
                          <span className="kib-org-domain">smgkibria.com</span>
                          <span className="kib-org-path">
                            › Prof. Dr. S. M. G. Kibria
                          </span>
                        </div>
                      </div>
                      {hero && (
                        <span className="kib-rank-badge">Page 1 · #1</span>
                      )}
                    </div>

                    <div className="kib-org-title">
                      Prof. Dr. S. M. G. Kibria — Consultant General, Vascular &amp; Laparoscopic Surgeon
                    </div>

                    <p className="kib-org-snippet">{orgSnippet}</p>

                    <div className="kib-sitelinks">
                      <span className="kib-sitelink">
                        Vascular Surgery
                        <ChevronRight size={hero ? 12 : 9} strokeWidth={2} aria-hidden />
                      </span>
                      <span className="kib-sitelink">
                        Laparoscopic Care
                        <ChevronRight size={hero ? 12 : 9} strokeWidth={2} aria-hidden />
                      </span>
                      {!isCompact && (
                        <span className="kib-sitelink">
                          Appointments
                          <ChevronRight size={hero ? 12 : 9} strokeWidth={2} aria-hidden />
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Window>

            {/* Right Phone: Google Maps Local Listing */}
            <div className="kib-phone" style={{ left: phonePos.left, top: phonePos.top }}>
              <Phone width={phonePos.width} frame="pro" status island dark={false}>
                <div className="kib-maps">
                  {/* Top Map Area */}
                  <div className="kib-map-area">
                    <GulshanMapSvg dropped={s.pinDropped} />
                    <div className="kib-map-search">
                      <MapPin size={18} strokeWidth={2.2} className="kib-map-search-ico" aria-hidden />
                      <span>Gulshan-2 · Road 79</span>
                    </div>
                  </div>

                  {/* Bottom Clinic Sheet (zero fake star ratings or review counts!) */}
                  <div className="kib-sheet">
                    <div className="kib-sheet-handle" aria-hidden />
                    <div className="kib-sheet-head">
                      <span className="kib-sheet-av" aria-hidden>
                        <Stethoscope size={22} strokeWidth={2.1} />
                      </span>
                      <div className="kib-sheet-meta">
                        <div className="kib-sheet-name">Prof. Dr. S. M. G. Kibria</div>
                        <div className="kib-sheet-cat">Consultant Surgeon · FRCS</div>
                      </div>
                    </div>

                    <div className="kib-sheet-addr">
                      <MapPin size={16} strokeWidth={2.1} aria-hidden />
                      <span>Lake View Clinic · Road 79, Gulshan-2</span>
                    </div>

                    <div className="kib-sheet-ctas">
                      <span className="kib-cta kib-cta--primary" data-pressed={s.bookPressed || undefined}>
                        <Calendar size={16} strokeWidth={2.2} aria-hidden />
                        Book
                      </span>
                      <span className="kib-cta">
                        <Navigation size={15} strokeWidth={2.2} aria-hidden />
                        Directions
                      </span>
                      <span className="kib-cta">
                        <ExternalLink size={15} strokeWidth={2.2} aria-hidden />
                        Website
                      </span>
                    </div>

                    <div className="kib-sheet-details">
                      <div className="kib-detail-row">
                        <MapPin size={15} strokeWidth={2} aria-hidden />
                        <span>House 05, Road 79, Gulshan-2, Dhaka 1212</span>
                      </div>
                      <div className="kib-detail-row">
                        <Globe size={15} strokeWidth={2} aria-hidden />
                        <span>smgkibria.com</span>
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
