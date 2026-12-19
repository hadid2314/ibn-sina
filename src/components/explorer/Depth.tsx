"use client";

import { useEffect } from "react";
import Icon from "./Icon";
import type { IconName } from "@/content/gastro/types";

/**
 * Pointer-driven depth for the glass surfaces: cards marked data-tilt lean
 * towards the pointer and catch a highlight, and the page's bubbles drift a
 * little. One listener for the whole page. Does nothing for touch-only
 * screens or when the reader prefers reduced motion.
 */
export function DepthField() {
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (still.matches || !fine.matches) return;
    const root = document.documentElement;
    let frame = 0;
    let last: HTMLElement | null = null;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty("--px", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        root.style.setProperty("--py", ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
        const el = (e.target as Element | null)?.closest?.("[data-tilt]") as HTMLElement | null;
        if (last && last !== el) {
          last.style.removeProperty("--rx");
          last.style.removeProperty("--ry");
        }
        last = el;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.setProperty("--rx", `${((0.5 - y) * 7).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${((x - 0.5) * 9).toFixed(2)}deg`);
        el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}

/** A cluster of glass bubbles around one icon. Decorative. */
export function BubbleStage({ icon, size = "lg" }: { icon: IconName; size?: "lg" | "md" | "sm" }) {
  return (
    <div className={`bubble-stage ${size}`} aria-hidden="true">
      <span className="orb o1" />
      <span className="orb o2" />
      <span className="orb o3" />
      <span className="orb o4" />
      <span className="orb core">
        <Icon name={icon} size={size === "lg" ? 96 : size === "md" ? 64 : 40} />
      </span>
    </div>
  );
}
