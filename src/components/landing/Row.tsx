"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A titled horizontal shelf of tiles. Swipe, scroll or use the arrow buttons;
 * every tile is an ordinary link, so Tab walks through them in order.
 */
export default function Row({ id, title, note, children }: { id: string; title: string; note?: string; children: React.ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: still ? "auto" : "smooth" });
  };

  return (
    <section className="cine-row" aria-labelledby={`${id}-h`}>
      <div className="cine-row-head">
        <h2 id={`${id}-h`}>{title}</h2>
        {note ? <p>{note}</p> : null}
        <div className="cine-row-arrows">
          <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label={`Scroll ${title} back`}>
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
              <path d="M12.5 4 6.5 10l6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label={`Scroll ${title} on`}>
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
              <path d="m7.5 4 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
      <ul ref={track} className="cine-track">
        {children}
      </ul>
    </section>
  );
}
