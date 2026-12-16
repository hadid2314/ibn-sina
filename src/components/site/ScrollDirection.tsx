"use client";

import { useEffect } from "react";

/**
 * Marks the page with data-scroll="down" while the reader scrolls down past the top,
 * and "up" otherwise, so sticky bars can slide out of the way and come back on demand.
 */
export default function ScrollDirection() {
  useEffect(() => {
    const root = document.documentElement;
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      root.dataset.scroll = y > last && y > 160 ? "down" : "up";
      last = y;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    // Keyboard users moving focus into a hidden bar bring it back.
    const onFocus = (e: FocusEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest?.(".level-bar, .controls, .cine-head")) root.dataset.scroll = "up";
    };
    root.dataset.scroll = "up";
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("focusin", onFocus);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("focusin", onFocus);
    };
  }, []);
  return null;
}
