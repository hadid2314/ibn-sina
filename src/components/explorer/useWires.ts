"use client";

import { useLayoutEffect, useState, type RefObject } from "react";

export type Wire = { key: string; d: string; mx: number; my: number };
export type Edge = { key: string; from: string; to: string };

/**
 * Measures elements marked `data-wire="<id>"` inside a container and returns
 * curved connector paths between them, recomputed when the layout changes.
 * Arrows run from the bottom of the parent to the top of the child, or sideways
 * when the two sit on the same row.
 */
export function useWires(container: RefObject<HTMLElement | null>, edges: Edge[], version: string, mode: "down" | "radial" = "down") {
  const [wires, setWires] = useState<Wire[]>([]);

  useLayoutEffect(() => {
    const root = container.current;
    if (!root) return;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = root.getBoundingClientRect();
        // The container may be drawn scaled (fit to screen). Work in its own, unscaled units.
        const k = root.offsetWidth ? box.width / root.offsetWidth : 1;
        const rect = (id: string) => {
          const el = root.querySelector<HTMLElement>(`[data-wire="${CSS.escape(id)}"]`);
          if (!el || el.offsetParent === null) return null;
          const r = el.getBoundingClientRect();
          return { x: (r.left - box.left) / k, y: (r.top - box.top) / k, w: r.width / k, h: r.height / k };
        };
        const next: Wire[] = [];
        for (const e of edges) {
          const a = rect(e.from);
          const b = rect(e.to);
          if (!a || !b) continue;
          if (mode === "radial") {
            const ax = a.x + a.w / 2, ay = a.y + a.h / 2, bx = b.x + b.w / 2, by = b.y + b.h / 2;
            next.push({ key: e.key, d: `M${ax},${ay} L${bx},${by}`, mx: (ax + bx) / 2, my: (ay + by) / 2 });
            continue;
          }
          const sameRow = Math.abs(a.y - b.y) < 8;
          if (sameRow) {
            const left = a.x < b.x;
            const ax = left ? a.x + a.w : a.x, bx = left ? b.x : b.x + b.w;
            const ay = a.y + a.h / 2, by = b.y + b.h / 2;
            next.push({ key: e.key, d: `M${ax},${ay} L${bx},${by}`, mx: (ax + bx) / 2, my: ay - 8 });
            continue;
          }
          const ax = a.x + a.w / 2, ay = a.y + a.h;
          const bx = b.x + b.w / 2, by = b.y - 6;
          const c = Math.max(24, (by - ay) / 2);
          // Label sits 70% of the way along, near the child, so sibling labels fan out.
          const t = 0.7, u = 1 - t;
          const px = u * u * u * ax + 3 * u * u * t * ax + 3 * u * t * t * bx + t * t * t * bx;
          const py = u * u * u * ay + 3 * u * u * t * (ay + c) + 3 * u * t * t * (by - c) + t * t * t * by;
          next.push({ key: e.key, d: `M${ax},${ay} C${ax},${ay + c} ${bx},${by - c} ${bx},${by}`, mx: px, my: py });
        }
        setWires(next);
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
    // `version` captures every change to edges and visible nodes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [container, version, mode]);

  return wires;
}
