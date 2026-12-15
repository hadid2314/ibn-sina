"use client";

import { useEffect, useMemo, useRef } from "react";
import type { PlateState } from "@/content/renal/lesson";

/**
 * Plate I: a schematic renal corpuscle as a layered SVG.
 *
 * Layers (named groups, bottom to top): anatomy, blood markers, filtrate
 * markers, pressure arrows, highlight, labels. Anatomy never moves or morphs
 * between states; only marker counts, arrows and labels change.
 *
 * Marker motion is a single requestAnimationFrame loop that sets transforms
 * from precomputed path lengths. It stops when paused, when the figure is off
 * screen and on unmount. Marker speed is the same in every state on purpose:
 * speed is not a model of GFR.
 */

// Vessel routes. Afferent enters at the vascular pole (top left), the tuft
// loops inside the capsule, the efferent leaves at the vascular pole (top right).
const AFFERENT = "M-10 98 C 110 98 220 96 292 132";
const TUFT =
  "M292 132 C 240 150 204 200 214 250 C 224 300 270 312 286 282 C 298 258 300 228 320 230 C 340 232 340 270 332 300 C 322 340 350 370 384 354 C 414 340 402 300 420 278 C 442 252 456 214 432 188 C 412 166 380 168 364 132";
const EFFERENT = "M364 132 C 430 98 530 94 650 94";
const BLOOD_ROUTE = `${AFFERENT} ${TUFT.replace(/^M292 132/, "")} ${EFFERENT.replace(/^M364 132/, "")}`;

// Capsule: parietal wall with a gap at the vascular pole, continuing into the tubule.
const CAPSULE_FILL =
  "M292 124 C 196 128 160 214 168 290 C 176 372 268 426 384 420 C 404 419 420 426 434 438 C 486 476 566 484 650 482 L 650 426 C 560 428 486 410 466 384 C 490 358 506 318 506 276 C 508 196 452 130 366 124 Z";
const CAPSULE_LEFT = "M292 124 C 196 128 160 214 168 290 C 176 372 268 426 384 420 C 404 419 420 426 434 438 C 486 476 566 484 650 482";
const CAPSULE_RIGHT = "M366 124 C 452 130 508 196 506 276 C 506 318 490 358 466 384 C 486 410 560 428 650 426";

// Filtrate routes: from the capillary wall into the urinary space and out along the tubule.
const TUBULE_OUT = "C 488 448 570 456 650 454";
const FILTRATE = [
  `M216 262 C 196 330 250 392 340 402 C 400 408 430 420 452 430 ${TUBULE_OUT}`,
  `M372 368 C 392 386 410 396 452 430 ${TUBULE_OUT}`,
  `M446 236 C 474 280 474 350 452 410 C 450 420 450 425 452 430 ${TUBULE_OUT}`,
];
// In obstruction the filtrate only reaches the urinary pole: flow out of the tubule has slowed.
const FILTRATE_SHORT = [
  "M216 262 C 196 330 250 392 340 402 C 400 408 430 420 452 430",
  "M372 368 C 392 386 410 396 452 430",
  "M446 236 C 474 280 474 350 452 410 C 450 420 450 425 452 430",
];

type Marker = { route: number; phase: number };

function markersFor(state: PlateState) {
  const blood = state === "loss" ? 14 : 24;
  const perRoute = state === "healthy" ? 3 : 1;
  const filtrate: Marker[] = [];
  FILTRATE.forEach((_, r) => {
    for (let i = 0; i < perRoute; i++) filtrate.push({ route: r, phase: (i + r * 0.37) / perRoute });
  });
  return { blood: Array.from({ length: blood }, (_, i) => i / blood), filtrate };
}

// Outward push arrows sit on the capillary wall and point into the urinary space.
const PUSH = [
  { x: 206, y: 240, dx: -1, dy: 0.1 },
  { x: 352, y: 372, dx: -0.3, dy: 1 },
  { x: 452, y: 226, dx: 1, dy: 0.2 },
  { x: 300, y: 300, dx: -0.4, dy: 1 },
];

export type PlateProps = {
  state: PlateState;
  playing: boolean;
  slow: boolean;
  restartToken?: number;
  highlight?: "afferent" | "outlet" | null;
  title: string;
  description: string;
  /** For print and static frames: no motion, markers placed at evenly spaced positions. */
  still?: boolean;
  idPrefix?: string;
};

export default function RenalPlate({ state, playing, slow, restartToken = 0, highlight, title, description, still, idPrefix = "plate" }: PlateProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const bloodPath = useRef<SVGPathElement>(null);
  const filtratePaths = useRef<(SVGPathElement | null)[]>([]);
  const bloodDots = useRef<(SVGCircleElement | null)[]>([]);
  const filtrateDots = useRef<(SVGCircleElement | null)[]>([]);
  const clock = useRef(0);
  const { blood, filtrate } = useMemo(() => markersFor(state), [state]);
  const routes = state === "obstruction" ? FILTRATE_SHORT : FILTRATE;

  // Restart: reset the illustrative clock.
  useEffect(() => {
    clock.current = 0;
  }, [restartToken, state]);

  useEffect(() => {
    const svg = svgRef.current;
    const bp = bloodPath.current;
    if (!svg || !bp) return;
    const bLen = bp.getTotalLength();
    const fLens = filtratePaths.current.map((p) => p?.getTotalLength() ?? 0);
    const BLOOD_PERIOD = 9; // seconds per lap, illustrative
    const FILTRATE_PERIOD = state === "obstruction" ? 4.5 : 3.6;

    const place = () => {
      const t = clock.current;
      blood.forEach((phase, i) => {
        const dot = bloodDots.current[i];
        if (!dot) return;
        const p = bp.getPointAtLength((((phase + t / BLOOD_PERIOD) % 1) + 1) % 1 * bLen);
        dot.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
        dot.style.opacity = "1";
      });
      filtrate.forEach((m, i) => {
        const dot = filtrateDots.current[i];
        const path = filtratePaths.current[m.route];
        if (!dot || !path) return;
        const u = (((m.phase + t / FILTRATE_PERIOD) % 1) + 1) % 1;
        const p = path.getPointAtLength(u * fLens[m.route]);
        dot.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
        // Fade in as the marker leaves the capillary wall; in obstruction fade out at the pole.
        const fadeOut = state === "obstruction" ? Math.min(1, (1 - u) / 0.25) : Math.min(1, (1 - u) / 0.08);
        dot.style.opacity = String(Math.max(0, Math.min(1, u / 0.12, fadeOut)));
      });
    };

    place();
    if (still || !playing) return;

    let raf = 0;
    let last = 0;
    let visible = true;
    const speed = slow ? 0.5 : 1;
    const tick = (now: number) => {
      if (last) clock.current += ((now - last) / 1000) * speed;
      last = now;
      place();
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(svg);
    if (visible) start();
    return () => {
      stop();
      io.disconnect();
    };
  }, [state, playing, slow, still, blood, filtrate, restartToken]);

  const pushScale = state === "loss" ? 0.55 : 1;
  const titleId = `${idPrefix}-title`;
  const descId = `${idPrefix}-desc`;

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 640 560"
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
      className="plate-svg"
      data-state={state}
      data-playing={playing && !still ? "true" : "false"}
    >
      <title id={titleId}>{title}</title>
      <desc id={descId}>{description}</desc>
      <defs>
        <pattern id={`${idPrefix}-hatch`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <path d="M0 0V6" stroke="var(--sage)" strokeWidth="0.9" opacity="0.55" />
        </pattern>
        <marker id={`${idPrefix}-push`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 Z" fill="var(--copper)" />
        </marker>
        <marker id={`${idPrefix}-back`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10" fill="none" stroke="var(--ink)" strokeWidth="2" />
        </marker>
      </defs>

      {/* Engraved frame: plate border and registration marks. */}
      <g data-layer="frame" fill="none" stroke="var(--rule)" strokeWidth="1">
        <rect x="6" y="6" width="628" height="548" />
        <rect x="12" y="12" width="616" height="536" strokeWidth="0.5" />
      </g>

      <g data-layer="anatomy">
        <path d={CAPSULE_FILL} fill={`url(#${idPrefix}-hatch)`} />
        <path d={CAPSULE_FILL} fill={state === "obstruction" ? "var(--filtrate-wash-strong)" : "var(--filtrate-wash)"} className="plate-wash" />
        <path d={CAPSULE_LEFT} fill="none" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
        <path d={CAPSULE_RIGHT} fill="none" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
        <g data-layer="vessels" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {[
            ["var(--vessel-wall)", 1.25],
            ["var(--vessel-lumen)", 1],
            ["var(--vessel-core)", 0.45],
          ].map(([stroke, k]) => (
            <g key={String(stroke)} stroke={String(stroke)}>
              <path d={AFFERENT} strokeWidth={26 * Number(k)} />
              <path d={TUFT} strokeWidth={17 * Number(k)} />
              <path d={EFFERENT} strokeWidth={19 * Number(k)} />
            </g>
          ))}
        </g>
        <path ref={bloodPath} d={BLOOD_ROUTE} fill="none" stroke="none" />
        {routes.map((d, i) => (
          <path key={i} ref={(el) => { filtratePaths.current[i] = el; }} d={d} fill="none" stroke="none" />
        ))}
      </g>

      <g data-layer="blood-markers" aria-hidden="true">
        {blood.map((_, i) => (
          <circle key={`${state}-b${i}`} ref={(el) => { bloodDots.current[i] = el; }} r="5.2" fill="var(--blood)" stroke="var(--parchment)" strokeWidth="1.2" style={{ opacity: 0 }} />
        ))}
      </g>
      <g data-layer="filtrate-markers" aria-hidden="true">
        {filtrate.map((_, i) => (
          <circle key={`${state}-f${i}`} ref={(el) => { filtrateDots.current[i] = el; }} r="4.6" fill="var(--filtrate)" stroke="var(--parchment)" strokeWidth="1.2" style={{ opacity: 0 }} />
        ))}
      </g>

      <g data-layer="pressure" aria-hidden="true">
        {PUSH.map((a, i) => {
          const len = 30 * pushScale;
          return (
            <line
              key={i}
              x1={a.x + a.dx * 6}
              y1={a.y + a.dy * 6}
              x2={a.x + a.dx * (6 + len)}
              y2={a.y + a.dy * (6 + len)}
              stroke="var(--copper)"
              strokeWidth="3.5"
              markerEnd={`url(#${idPrefix}-push)`}
              className="plate-arrow"
            />
          );
        })}
        {state === "obstruction" && (
          <g data-layer="back-pressure" stroke="var(--ink)" strokeWidth="3.5" fill="none">
            <path d="M600 454 L 530 452" markerEnd={`url(#${idPrefix}-back)`} />
            <path d="M500 444 L 462 432" markerEnd={`url(#${idPrefix}-back)`} />
            <path d="M436 400 L 420 372" markerEnd={`url(#${idPrefix}-back)`} />
            <path d="M250 392 L 236 352" markerEnd={`url(#${idPrefix}-back)`} />
            <path d="M480 300 L 456 292" markerEnd={`url(#${idPrefix}-back)`} />
          </g>
        )}
        {state === "obstruction" && (
          <g data-layer="distant-blockage">
            {/* Break marks: the blockage is further downstream, outside this field. */}
            <path d="M612 412 l 10 -14 M 622 412 l 10 -14 M612 494 l 10 -14 M 622 494 l 10 -14" stroke="var(--ink)" strokeWidth="2" />
            <rect x="590" y="436" width="40" height="36" fill="var(--parchment)" stroke="var(--ink)" strokeWidth="2" strokeDasharray="5 3" />
            <path d="M598 444 l 24 20 M 622 444 l -24 20" stroke="var(--copper)" strokeWidth="3" />
          </g>
        )}
      </g>

      {highlight && (
        <g data-layer="highlight" aria-hidden="true" className="plate-highlight">
          {highlight === "afferent" ? (
            <ellipse cx="150" cy="104" rx="128" ry="40" fill="none" stroke="var(--gold)" strokeWidth="3" strokeDasharray="8 6" />
          ) : (
            <ellipse cx="548" cy="452" rx="98" ry="44" fill="none" stroke="var(--gold)" strokeWidth="3" strokeDasharray="8 6" />
          )}
        </g>
      )}

      <g data-layer="labels" className="plate-labels">
        <text x="24" y="62">Afferent arteriole</text>
        <text x="616" y="62" textAnchor="end">Efferent arteriole</text>
        <text x="24" y="206">
          Bowman’s
          <tspan x="24" dy="1.15em">capsule</tspan>
        </text>
        <path d="M112 222 L 170 248" stroke="var(--ink)" strokeWidth="1.2" />
        <text x="24" y="470">
          Glomerular
          <tspan x="24" dy="1.15em">capillaries</tspan>
        </text>
        <path d="M128 470 L 214 300" stroke="var(--ink)" strokeWidth="1.2" />
        <text x="616" y="186" textAnchor="end">
          Urinary
          <tspan x="616" dy="1.15em">space</tspan>
        </text>
        <path d="M560 222 L 488 262" stroke="var(--ink)" strokeWidth="1.2" />
        <text x="616" y="512" textAnchor="end" className="plate-label-small">
          to proximal tubule
        </text>
        {state === "obstruction" && (
          <>
            <path d="M610 472 L 610 526" stroke="var(--copper-deep)" strokeWidth="1.2" />
            <text x="600" y="540" textAnchor="end" className="plate-label-alert">
              Blockage beyond this view
            </text>
          </>
        )}
        {state === "loss" && (
          <text x="24" y="134" className="plate-label-alert">
            Less pressure
            <tspan x="24" dy="1.15em">arriving</tspan>
          </text>
        )}
      </g>
    </svg>
  );
}
