import Link from "next/link";
import { DepthField } from "./Depth";

const nav = [
  { key: "systems", href: "/systems", label: "Systems" },
  { key: "curiosity", href: "/patient-log", label: "Patient log" },
  { key: "progress", href: "/progress", label: "My progress" },
  { key: "renal", href: "/renal", label: "Kidney lesson" },
  { key: "account", href: "/account", label: "Account" },
] as const;

/** Shared header for the explorer pages. Only links to pages that exist. */
export default function SiteHeader({ current: given }: { current?: (typeof nav)[number]["key"] | "gastro" }) {
  // The gastroenterology explorer sits inside Systems.
  const current = given === "gastro" ? "systems" : given;
  return (
    <header className="site-head">
      <DepthField />
      <div className="wrap">
        <Link href="/atlas" className="brand">
          <b>The Foundations</b>
          <span>of Pathophysiology</span>
        </Link>
        <nav aria-label="Main">
          <ul className="site-nav" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {nav.map((n) => (
              <li key={n.key}>
                <Link href={n.href} aria-current={current === n.key ? "page" : undefined}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function SiteFoot() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <p>
          A private teaching draft. Not clinically reviewed, not medical advice. Patient cases are made up for teaching and do not describe real people. Your
          progress and your patient log are stored only in this browser.
        </p>
      </div>
    </footer>
  );
}
