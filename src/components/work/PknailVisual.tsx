"use client";

import { Stage, Window, type Act } from "@/stageshow/kit";
import { Box, Check, Cpu, ScanLine, SlidersHorizontal } from "lucide-react";
import type { Visual } from "@/content/site";
import "./pknail-visual.css";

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
  phase: 0 | 1 | 2;
  sweeping: boolean;
  selectedWall: boolean;
  floor: 2 | 3;
};

const initial: S = {
  on: false,
  phase: 0,
  sweeping: false,
  selectedWall: false,
  floor: 2,
};

/** Self-explanatory resting frame for SSR and prefers-reduced-motion. */
const poster: S = {
  on: true,
  phase: 2,
  sweeping: false,
  selectedWall: true,
  floor: 2,
};

async function script(a: Act<S>) {
  await a.wait(120);
  a.put({ on: true });
  await a.wait(350);

  for (;;) {
    // Beat 1: Raw LiDAR point cloud loaded + laser scan sweep
    await a.set({ phase: 0, sweeping: true, selectedWall: false });
    await a.wait(1800);

    // Beat 2: AI extracts walls, openings & plan geometry in lime vectors
    await a.set({ phase: 1, sweeping: false });
    await a.wait(2400);

    // Beat 3: Native Revit 2026 elements written + exterior wall selected
    await a.set({ phase: 2, selectedWall: false });
    await a.wait(650);
    await a.set({ selectedWall: true });
    await a.wait(3400);

    // Reset with a visible cause: advance to the next scanned floor level
    await a.set((s) => ({
      floor: s.floor === 2 ? 3 : 2,
      phase: 0,
      sweeping: false,
      selectedWall: false,
    }));
    await a.wait(400);
  }
}

// Deterministic seeded PRNG so SSR and client point-cloud geometry match identically.
function makeRand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

type Seg = [number, number, number, number];
// Architectural floor plan segments in SVG 680 x 420 space: outer shell + interior partitions.
const WALL_SEGS: Seg[] = [
  // Outer shell (with curtain glazing and entry gap left open)
  [90, 74, 240, 74],
  [370, 74, 590, 74],
  [590, 74, 590, 346],
  [590, 346, 390, 346],
  [330, 346, 90, 346],
  [90, 346, 90, 74],
  // Conference room (top-left)
  [260, 74, 260, 174],
  [90, 208, 198, 208],
  [234, 208, 260, 208],
  // Central core / lift shaft
  [260, 208, 260, 290],
  [360, 208, 360, 290],
  [260, 290, 360, 290],
  [260, 208, 296, 208],
  [330, 208, 360, 208],
  // Studio partition (right side)
  [444, 74, 444, 182],
  [444, 218, 444, 346],
];

type CloudPt = { x: number; y: number; r: number; o: number; wall: boolean };

const CLOUD_POINTS: CloudPt[] = (() => {
  const rand = makeRand(2026);
  const pts: CloudPt[] = [];

  for (const [x1, y1, x2, y2] of WALL_SEGS) {
    const len = Math.hypot(x2 - x1, y2 - y1);
    const n = Math.max(10, Math.round(len / 8));
    const horiz = Math.abs(y2 - y1) < 1;
    for (let i = 0; i < n; i++) {
      const t = i / n + (rand() - 0.5) * 0.03;
      const jitter = (rand() + rand() - 1) * 5.2;
      const x = x1 + (x2 - x1) * t + (horiz ? 0 : jitter);
      const y = y1 + (y2 - y1) * t + (horiz ? jitter : 0);
      pts.push({ x, y, r: 1.05 + rand() * 0.85, o: 0.45 + rand() * 0.42, wall: true });
    }
  }

  // Interior furniture / scan noise scatter clusters
  const clusters: [number, number, number, number][] = [
    [168, 138, 48, 24],
    [348, 136, 44, 20],
    [515, 165, 36, 44],
    [515, 272, 36, 36],
    [175, 282, 46, 26],
  ];
  for (const [cx, cy, sx, sy] of clusters) {
    for (let i = 0; i < 18; i++) {
      pts.push({
        x: cx + (rand() - 0.5) * 2 * sx,
        y: cy + (rand() - 0.5) * 2 * sy,
        r: 0.9 + rand() * 0.7,
        o: 0.25 + rand() * 0.3,
        wall: false,
      });
    }
  }
  return pts;
})();

const AXES_X: [number, string][] = [
  [90, "A"],
  [260, "B"],
  [444, "C"],
  [590, "D"],
];
const AXES_Y: [number, string][] = [
  [74, "1"],
  [208, "2"],
  [346, "3"],
];

function FloorplanSvg({
  phase,
  sweeping,
  selectedWall,
  floor,
}: {
  phase: 0 | 1 | 2;
  sweeping: boolean;
  selectedWall: boolean;
  floor: 2 | 3;
}) {
  const wallCloudOpacity = phase === 0 ? 1 : phase === 1 ? 0.5 : 0.14;
  const clutterOpacity = phase === 0 ? 1 : 0;

  return (
    <svg className="pkn-svg" viewBox="0 0 680 420" preserveAspectRatio="xMidYMid meet" aria-hidden>
      <defs>
        <pattern id="pkn-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(235,242,248,0.035)" strokeWidth="0.7" />
        </pattern>
        <pattern id="pkn-hatch" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="6" stroke="rgba(230,237,243,0.18)" strokeWidth="1" />
        </pattern>
        <linearGradient id="pkn-sweep-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(201,243,29,0)" />
          <stop offset="86%" stopColor="rgba(201,243,29,0.14)" />
          <stop offset="100%" stopColor="rgba(201,243,29,0.75)" />
        </linearGradient>
      </defs>

      {/* Architectural coordinate grid */}
      <rect width="680" height="420" fill="url(#pkn-grid)" />

      {/* Structural axis lines & bubbles */}
      <g opacity="0.5">
        {AXES_X.map(([x, lbl]) => (
          <g key={lbl}>
            <line x1={x} y1={42} x2={x} y2={382} stroke="rgba(230,237,243,0.12)" strokeWidth="0.8" strokeDasharray="4 4" />
            <circle cx={x} cy={30} r="10" fill="#181e26" stroke="rgba(230,237,243,0.28)" strokeWidth="0.9" />
            <text x={x} y={33.5} textAnchor="middle" fill="rgba(230,237,243,0.72)" fontSize="9.5" fontFamily="ui-monospace, monospace">
              {lbl}
            </text>
          </g>
        ))}
        {AXES_Y.map(([y, lbl]) => (
          <g key={lbl}>
            <line x1={54} y1={y} x2={630} y2={y} stroke="rgba(230,237,243,0.12)" strokeWidth="0.8" strokeDasharray="4 4" />
            <circle cx={40} cy={y} r="10" fill="#181e26" stroke="rgba(230,237,243,0.28)" strokeWidth="0.9" />
            <text x={40} y={y + 3.5} textAnchor="middle" fill="rgba(230,237,243,0.72)" fontSize="9.5" fontFamily="ui-monospace, monospace">
              {lbl}
            </text>
          </g>
        ))}
      </g>

      {/* Layer 1: Deterministic LiDAR Point Cloud */}
      <g className="pkn-cloud-wall" style={{ opacity: wallCloudOpacity }}>
        {CLOUD_POINTS.filter((p) => p.wall).map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="#cbd5e1" opacity={p.o} />
        ))}
      </g>
      <g className="pkn-cloud-clutter" style={{ opacity: clutterOpacity }}>
        {CLOUD_POINTS.filter((p) => !p.wall).map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="#94a3b8" opacity={p.o} />
        ))}
      </g>

      {/* Scan Sweep Beam */}
      <g className="pkn-sweep-group" data-sweeping={sweeping || undefined}>
        <rect x="-76" y="48" width="76" height="330" fill="url(#pkn-sweep-grad)" />
        <line x1="0" y1="48" x2="0" y2="378" stroke="#c9f31d" strokeWidth="1.6" />
      </g>

      {/* Layer 2: AI Geometry Extraction Vectors */}
      <g className="pkn-extract" data-show={phase === 1 || undefined}>
        {WALL_SEGS.map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#c9f31d" strokeWidth="2.2" strokeLinecap="square" />
        ))}
        {/* Curtain glazing detection span */}
        <line x1="240" y1="74" x2="370" y2="74" stroke="#c9f31d" strokeWidth="1.2" strokeDasharray="5 3" />
        {/* Corner anchor nodes */}
        {[
          [90, 74], [260, 74], [444, 74], [590, 74],
          [90, 208], [260, 208], [260, 290], [360, 290],
          [360, 208], [444, 346], [90, 346], [590, 346],
        ].map(([cx, cy], i) => (
          <rect key={i} x={cx - 3.5} y={cy - 3.5} width="7" height="7" fill="#11161c" stroke="#c9f31d" strokeWidth="1.4" />
        ))}
        {/* Extraction callout pills */}
        <g transform="translate(116, 48)">
          <rect width="128" height="20" rx="5" fill="#141920" stroke="rgba(201,243,29,0.55)" strokeWidth="0.9" />
          <text x="64" y="13.5" textAnchor="middle" fill="#c9f31d" fontSize="9.5" fontFamily="ui-monospace, monospace">
            Exterior Wall · 240mm
          </text>
        </g>
        <g transform="translate(460, 178)">
          <rect width="98" height="20" rx="5" fill="#141920" stroke="rgba(201,243,29,0.55)" strokeWidth="0.9" />
          <text x="49" y="13.5" textAnchor="middle" fill="#c9f31d" fontSize="9.5" fontFamily="ui-monospace, monospace">
            Door Opening
          </text>
        </g>
        {/* Dimension ticks */}
        <g stroke="rgba(201,243,29,0.5)" strokeWidth="0.9">
          <line x1="90" y1="374" x2="590" y2="374" />
          <line x1="90" y1="368" x2="90" y2="380" />
          <line x1="590" y1="368" x2="590" y2="380" />
        </g>
        <rect x="310" y="366" width="60" height="16" rx="3" fill="#11161c" />
        <text x="340" y="377.5" textAnchor="middle" fill="#c9f31d" fontSize="9.5" fontFamily="ui-monospace, monospace">
          14.4 m
        </text>
      </g>

      {/* Layer 3: Native Revit 2026 Floor Plan */}
      <g className="pkn-native" data-show={phase === 2 || undefined}>
        {/* Hatched exterior & core wall solids */}
        <g stroke="#e6edf3" strokeWidth="1.2" fill="url(#pkn-hatch)">
          {/* North shell */}
          <rect x="85" y="69" width="155" height="10" />
          <rect x="370" y="69" width="225" height="10" />
          {/* East & West shell */}
          <rect x="585" y="69" width="10" height="282" />
          <rect x="85" y="69" width="10" height="282" />
          {/* South shell */}
          <rect x="390" y="341" width="205" height="10" />
          <rect x="85" y="341" width="245" height="10" />
        </g>

        {/* Interior native partition walls */}
        <g stroke="#d1dbe6" strokeWidth="1" fill="#232c38">
          <rect x="257" y="79" width="6" height="95" />
          <rect x="95" y="205" width="103" height="6" />
          <rect x="234" y="205" width="26" height="6" />
          <rect x="257" y="208" width="6" height="82" />
          <rect x="357" y="208" width="6" height="82" />
          <rect x="257" y="287" width="106" height="6" />
          <rect x="260" y="205" width="36" height="6" />
          <rect x="330" y="205" width="30" height="6" />
          <rect x="441" y="79" width="6" height="103" />
          <rect x="441" y="218" width="6" height="123" />
        </g>

        {/* Structural columns */}
        <g fill="#e6edf3">
          <rect x="254" y="68" width="12" height="12" />
          <rect x="438" y="68" width="12" height="12" />
          <rect x="254" y="340" width="12" height="12" />
          <rect x="438" y="340" width="12" height="12" />
        </g>

        {/* Multi-pane curtain wall glazing (north bay) */}
        <g>
          <rect x="240" y="72" width="130" height="4" fill="#0d141d" stroke="#7dd3fc" strokeWidth="0.9" />
          <line x1="272" y1="69" x2="272" y2="79" stroke="#e6edf3" strokeWidth="1.2" />
          <line x1="305" y1="69" x2="305" y2="79" stroke="#e6edf3" strokeWidth="1.2" />
          <line x1="338" y1="69" x2="338" y2="79" stroke="#e6edf3" strokeWidth="1.2" />
        </g>

        {/* Architectural door swings */}
        <g stroke="#9fb0c4" strokeWidth="0.9" fill="none">
          {/* Conference door */}
          <line x1="198" y1="205" x2="198" y2="170" stroke="#e6edf3" strokeWidth="1.2" />
          <path d="M 198 170 A 35 35 0 0 1 233 205" strokeDasharray="3 2" />
          {/* Core door */}
          <line x1="296" y1="211" x2="296" y2="245" stroke="#e6edf3" strokeWidth="1.2" />
          <path d="M 296 245 A 34 34 0 0 0 330 211" strokeDasharray="3 2" />
          {/* Studio door */}
          <line x1="447" y1="182" x2="482" y2="182" stroke="#e6edf3" strokeWidth="1.2" />
          <path d="M 482 182 A 35 35 0 0 1 447 217" strokeDasharray="3 2" />
          {/* Entry double-door gap */}
          <line x1="330" y1="341" x2="330" y2="311" stroke="#e6edf3" strokeWidth="1.2" />
          <path d="M 330 311 A 30 30 0 0 1 360 341" strokeDasharray="3 2" />
          <line x1="390" y1="341" x2="390" y2="311" stroke="#e6edf3" strokeWidth="1.2" />
          <path d="M 390 311 A 30 30 0 0 0 360 341" strokeDasharray="3 2" />
        </g>

        {/* Quiet room labels */}
        <g fill="rgba(230,237,243,0.58)" fontSize="9" fontFamily="ui-monospace, monospace" textAnchor="middle" letterSpacing="0.08em">
          <text x="176" y="138">CONFERENCE 0{floor}</text>
          <text x="352" y="142">OPEN STUDIO</text>
          <text x="518" y="214">DESIGN BAY</text>
          <text x="310" y="258">CORE / LIFT</text>
          <text x="176" y="280">RECEPTION</text>
        </g>

        {/* Overall architectural dimensions */}
        <g stroke="rgba(230,237,243,0.38)" strokeWidth="0.8">
          <line x1="90" y1="374" x2="590" y2="374" />
          <line x1="90" y1="368" x2="90" y2="380" />
          <line x1="590" y1="368" x2="590" y2="380" />
          <line x1="618" y1="74" x2="618" y2="346" />
          <line x1="612" y1="74" x2="624" y2="74" />
          <line x1="612" y1="346" x2="624" y2="346" />
        </g>
        <rect x="314" y="366" width="52" height="16" rx="3" fill="#11161c" />
        <text x="340" y="377.5" textAnchor="middle" fill="rgba(230,237,243,0.72)" fontSize="9" fontFamily="ui-monospace, monospace">
          14.4 m
        </text>
        <rect x="598" y="202" width="40" height="16" rx="3" fill="#11161c" />
        <text x="618" y="213.5" textAnchor="middle" fill="rgba(230,237,243,0.72)" fontSize="9" fontFamily="ui-monospace, monospace">
          9.2 m
        </text>

        {/* Authentic Revit blue selection highlight on north-east exterior wall */}
        <g className="pkn-sel-wall" data-selected={selectedWall || undefined}>
          <rect x="370" y="68" width="225" height="12" fill="rgba(59,130,246,0.34)" stroke="#3b82f6" strokeWidth="1.8" />
          <circle cx="370" cy="74" r="3.6" fill="#3b82f6" stroke="#ffffff" strokeWidth="1" />
          <circle cx="590" cy="74" r="3.6" fill="#3b82f6" stroke="#ffffff" strokeWidth="1" />
          <g transform="translate(454, 40)">
            <rect width="144" height="20" rx="5" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="0.9" />
            <text x="72" y="13.5" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="ui-monospace, monospace">
              Native Wall · 240mm
            </text>
          </g>
        </g>
      </g>
    </svg>
  );
}

/**
 * Animated Stageshow cover for PKNail 2.0.
 * Desktop Revit 2026 add-in window showing the real scan-to-native-Revit pipeline:
 * LiDAR point cloud → lime AI extraction vectors → editable native Revit elements.
 */
export function PknailVisual({
  variant = "card",
  label,
}: {
  v: Extract<Visual, { kind: "pknail" }>;
  variant?: Variant;
  label: string;
}) {
  return (
    <Stage fill {...stageSize(variant)} initial={initial} poster={poster} script={script} className="pkn-cv">
      {(s, _rect, layout) => {
        const g = eff(variant, layout);
        const hero = g === "hero";
        const isCard = g === "card";
        const isCompact = g === "card-md";

        const winStyle = hero
          ? { left: 48, top: 34, width: 1104, height: 610 }
          : isCard
            ? { left: 28, top: 26, width: 648, height: 492 }
            : { left: 20, top: 18, width: 600, height: 448 };

        const statusText =
          s.phase === 0 ? "Scan loaded (.e57)" : s.phase === 1 ? "Extracting walls…" : "Native RVT · 45m";
        const progressPct = s.phase === 0 ? 28 : s.phase === 1 ? 68 : 100;
        const detState = s.phase === 0 ? "scan" : s.phase === 1 ? "extract" : "native";
        const detLabel = s.phase === 0 ? "Scanning" : s.phase === 1 ? "Extracted" : "Native RVT";

        return (
          <div className="pkn-scene" data-on={s.on || undefined} aria-label={label}>
            <Window
              title={`Revit 2026 — Level_0${s.floor}_Survey.rvt · PKNail 2.0`}
              className="pkn-win"
              style={winStyle}
            >
              {/* Add-in ribbon */}
              <div className="pkn-ribbon">
                <div className="pkn-ribbon-brand">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/img/clients/pknail.png" alt="" className="pkn-logo" draggable={false} />
                  {!isCompact && <span className="pkn-divider" aria-hidden />}
                  {!isCompact && <span className="pkn-revit-tag">Revit 2026</span>}
                </div>

                {hero && (
                  <div className="pkn-steps" aria-hidden>
                    <span
                      className="pkn-step"
                      data-active={s.phase === 0 ? "true" : undefined}
                      data-done={s.phase > 0 || undefined}
                    >
                      <ScanLine size={13} strokeWidth={2} />
                      01 Point Cloud
                    </span>
                    <span
                      className="pkn-step"
                      data-active={s.phase === 1 ? "lime" : undefined}
                      data-done={s.phase > 1 || undefined}
                    >
                      <Cpu size={13} strokeWidth={2} />
                      02 AI Extract
                    </span>
                    <span className="pkn-step" data-active={s.phase === 2 ? "blue" : undefined}>
                      <Box size={13} strokeWidth={2} />
                      03 Native Revit
                    </span>
                  </div>
                )}

                <span className="pkn-status-chip" data-mode={s.phase === 1 ? "lime" : undefined}>
                  <span className="pkn-status-dot" />
                  {statusText}
                </span>
              </div>

              {/* Workspace */}
              <div className="pkn-workspace">
                <div className="pkn-viewport">
                  <div className="pkn-hud-tl">
                    <span className="pkn-hud-pill">Level 0{s.floor} · Floor Plan</span>
                    {!isCompact && s.phase === 1 && <span className="pkn-hud-pill pkn-hud-pill--lime">AI Vectorizing</span>}
                    {!isCompact && s.phase === 2 && s.selectedWall && (
                      <span className="pkn-hud-pill pkn-hud-pill--blue">1 Wall Selected</span>
                    )}
                  </div>
                  <FloorplanSvg
                    phase={s.phase}
                    sweeping={s.sweeping}
                    selectedWall={s.selectedWall}
                    floor={s.floor}
                  />
                </div>

                {/* Right inspector sidebar (hero & card only) */}
                {!isCompact && (
                  <aside className={`pkn-sidebar ${isCard ? "pkn-sidebar--compact" : ""}`}>
                    <div className="pkn-sec">
                      <div className="pkn-sec-head">
                        <span>Pipeline</span>
                        <span style={{ color: s.phase === 2 ? "#93c5fd" : "#c9f31d" }}>{progressPct}%</span>
                      </div>
                      <div className="pkn-meter-track">
                        <div
                          className="pkn-meter-fill"
                          data-blue={s.phase === 2 || undefined}
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                      <div className="pkn-meter-label">
                        <span>
                          {s.phase === 0 ? "Reading scan" : s.phase === 1 ? "Extracting geometry" : "Model ready"}
                        </span>
                        {s.phase === 2 && <Check size={13} strokeWidth={2.4} style={{ color: "#93c5fd" }} />}
                      </div>
                    </div>

                    <div className="pkn-sec">
                      <div className="pkn-sec-head">
                        <span>Elements</span>
                      </div>
                      <div className="pkn-det-list">
                        {[
                          isCard ? "Exterior Walls" : "Exterior Walls · 240mm",
                          isCard ? "Partitions" : "Interior Partitions",
                          isCard ? "Openings" : "Doors & Openings",
                          ...(hero ? ["Curtain Glazing"] : []),
                        ].map((item) => (
                          <div key={item} className="pkn-det-row">
                            <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                              {item}
                            </span>
                            <span className="pkn-det-badge" data-state={detState}>
                              {detLabel}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pkn-sec pkn-prop-sec" data-selected={s.selectedWall || undefined}>
                      <div className="pkn-sec-head">
                        <span>Revit Properties</span>
                        <SlidersHorizontal size={12} strokeWidth={2} />
                      </div>
                      <div className="pkn-prop-grid">
                        <div className="pkn-prop-row">
                          <span className="pkn-prop-k">Family</span>
                          <span className="pkn-prop-v">Basic Wall</span>
                        </div>
                        <div className="pkn-prop-row">
                          <span className="pkn-prop-k">Type</span>
                          <span className="pkn-prop-v">Generic - 240mm</span>
                        </div>
                        <div className="pkn-prop-row">
                          <span className="pkn-prop-k">Level</span>
                          <span className="pkn-prop-v">Level 0{s.floor}</span>
                        </div>
                        <div className="pkn-prop-row">
                          <span className="pkn-prop-k">Accuracy</span>
                          <span className="pkn-prop-v pkn-prop-v--lime">99%+</span>
                        </div>
                        {hero && (
                          <div className="pkn-prop-row">
                            <span className="pkn-prop-k">Turnaround</span>
                            <span className="pkn-prop-v pkn-prop-v--lime">45 min</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </aside>
                )}
              </div>

              {/* Compact bottom status bar (mobile / card-md) */}
              {isCompact && (
                <div className="pkn-bottom-strip">
                  <span>
                    {s.phase === 0 ? "01 Point Cloud" : s.phase === 1 ? "02 AI Extract" : "03 Native Revit"}
                  </span>
                  <span className="pkn-bottom-accent">18h → 45m · 99%+ accuracy</span>
                </div>
              )}
            </Window>
          </div>
        );
      }}
    </Stage>
  );
}
