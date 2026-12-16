"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { atlasChapters, destinations } from "@/content/atlas";

export type SpineSection = { id: string; label: string; numeral?: string };

/**
 * The spine of the codex. On wide screens it is a fixed left column, like the
 * bound edge of a book, holding the atlas contents and the sections of the
 * open chapter. On narrower screens it becomes a header with the four
 * destinations always visible and the contents behind one disclosure button.
 */
export default function Spine({
  chapter,
  sections = [],
  status,
  current,
}: {
  chapter: string;
  sections?: SpineSection[];
  status?: ReactNode;
  current?: (typeof destinations)[number]["key"];
}) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sections.map((s) => s.id));

  return (
    <header className="spine" data-open={open}>
      <div className="spine-bar">
        <Link href="/renal" className="wordmark">
          The Foundations of Pathophysiology
          <span className="wordmark-sub">An Atlas of Pathophysiology</span>
        </Link>
        <button type="button" className="contents-toggle" aria-expanded={open} aria-controls="spine-contents" onClick={() => setOpen(!open)}>
          {open ? "Close contents" : "Contents"}
        </button>
      </div>

      <nav aria-label="Atlas" className="destinations">
        {destinations.map((d) => (
          <a key={d.key} href={d.href} aria-current={current === d.key ? "page" : undefined}>
            {d.label}
          </a>
        ))}
      </nav>

      <div id="spine-contents" className="spine-contents">
        <nav aria-label="Chapters">
          <ol className="chapters">
            {atlasChapters.map((c) => {
              const here = c.slug === chapter;
              return (
                <li key={c.slug} className={here ? "chapter-entry is-open" : "chapter-entry"}>
                  <Link href={c.href} aria-current={here ? "page" : undefined} className="chapter-link" onClick={() => setOpen(false)}>
                    <span className="chapter-numeral" aria-hidden="true">
                      {c.numeral}
                    </span>
                    <span className="chapter-name">
                      <span className="sr-only">Chapter {c.numeral}: </span>
                      {c.title}
                      <span className="chapter-question">{c.question}</span>
                    </span>
                  </Link>
                  {here && sections.length > 0 && (
                    <ol className="sections" aria-label={`In ${c.title.toLowerCase()}`}>
                      {sections.map((s) => (
                        <li key={s.id}>
                          <a href={`#${s.id}`} aria-current={active === s.id ? "location" : undefined} onClick={() => setOpen(false)}>
                            <span className="section-numeral" aria-hidden="true">
                              {s.numeral ?? ""}
                            </span>
                            {s.label}
                          </a>
                        </li>
                      ))}
                    </ol>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
        {status && <div className="spine-status">{status}</div>}
        <p className="spine-note">Private teaching draft. Not clinically reviewed.</p>
      </div>
    </header>
  );
}

/** Which section is in the reading position: the last one whose top has passed a third of the way down the window. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(ids[0] ?? null);
  const key = ids.join("|");
  useEffect(() => {
    const list = key ? key.split("|") : [];
    if (!list.length) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight / 3;
      let current = list[0];
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [key]);
  return active;
}
