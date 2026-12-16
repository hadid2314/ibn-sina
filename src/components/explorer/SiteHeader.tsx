import Link from "next/link";
import { DepthField } from "./Depth";

const nav = [
  { key: "systems", href: "/systems", label: "Systems" },
  { key: "curiosity", href: "/patient-log", label: "Patient log" },
  { key: "progress", href: "/progress", label: "My progress" },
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
        <Link href="/" className="brand">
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
          For education only. Not medical advice and not clinically reviewed. Patient cases are invented for teaching. Your progress and patient log stay in
          this browser, and in your account if you sign in.
        </p>
      </div>
    </footer>
  );
}
