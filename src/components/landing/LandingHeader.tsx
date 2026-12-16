"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAccount } from "@/components/auth/useAccount";

/** Transparent over the hero, solid once the reader scrolls. */
export default function LandingHeader() {
  const [solid, setSolid] = useState(false);
  const { user } = useAccount();
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`cine-head${solid ? " is-solid" : ""}`}>
      <div className="cine-wrap cine-head-in">
        <Link href="/" className="cine-brand">
          <Seal />
          <span>
            <b>The Foundations</b>
            <i>of Pathophysiology</i>
          </span>
        </Link>
        <nav aria-label="Main" className="cine-nav">
          <Link href="/systems">Systems</Link>
          <Link href="/patient-log">Patient log</Link>
          <Link href="/progress">My progress</Link>
          <Link href="/#about">About</Link>
        </nav>
        <div className="cine-head-acts">
          {user ? (
            <Link href="/account" className="cine-btn ghost sm">
              Your account
            </Link>
          ) : (
            <>
              <Link href="/signin" className="cine-link">
                Sign in
              </Link>
              <Link href="/join" className="cine-btn sm">
                Join free
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

/** The site's mark: an eight-pointed star made of two squares, inside a ring. Geometric, not lettering. */
export function Seal({ size = 34 }: { size?: number }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" className="cine-seal">
      <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.7" />
      <rect x="10" y="10" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <rect x="10" y="10" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" transform="rotate(45 20 20)" />
      <circle cx="20" cy="20" r="3.2" fill="var(--copper)" />
    </svg>
  );
}
