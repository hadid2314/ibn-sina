"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";

const GlassScene = dynamic(() => import("./GlassScene"), { ssr: false });

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Catches any failure in the decorative scene (a phone running out of graphics
 * memory, a lost WebGL context, a chunk that fails to load) so the page itself
 * keeps working on the plain dark backdrop instead of showing an error screen.
 */
class SceneBoundary extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Holds the hero's 3D scene. Starts still when the reader prefers reduced
 * motion, stops drawing when scrolled out of view, and offers a pause button
 * that freezes every moving part. Without WebGL the dark backdrop stays.
 */
export default function HeroScene() {
  const box = useRef<HTMLDivElement>(null);
  const [gl, setGl] = useState<boolean | null>(null);
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Read once on mount: browser-only facts that the server cannot know.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setGl(webglAvailable());
    setUserPaused((p) => (p === null ? still : p));
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const paused = userPaused ?? true;
  const moving = !paused && visible;

  return (
    <>
      <div ref={box} className={`cine-scene${ready ? " is-ready" : ""}`} aria-hidden="true" data-testid="hero-scene">
        {gl ? (
          <SceneBoundary onFail={() => setGl(false)}>
            <GlassScene moving={moving} onReady={() => setReady(true)} onLost={() => setGl(false)} />
          </SceneBoundary>
        ) : null}
      </div>
      {gl ? (
        <button type="button" className="cine-motion" onClick={() => setUserPaused(!paused)}>
          {paused ? (
            <>
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
              </svg>
              Play background
            </>
          ) : (
            <>
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" />
              </svg>
              Pause background
            </>
          )}
        </button>
      ) : null}
    </>
  );
}
