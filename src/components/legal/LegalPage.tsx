import Link from "next/link";
import SiteHeader, { SiteFoot } from "@/components/explorer/SiteHeader";
import { legalUpdated } from "@/content/legal";

const pages = [
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms of use" },
  { href: "/accuracy", label: "Accuracy and clinical review" },
] as const;

/** Frame shared by the privacy policy, terms and accuracy notice. Prints in full. */
export default function LegalPage({ title, lede, current, children }: { title: string; lede: string; current: (typeof pages)[number]["href"]; children: React.ReactNode }) {
  return (
    <div className="ex">
      <a href="#main" className="skip">
        Skip to the text
      </a>
      <SiteHeader />
      <main id="main" className="wrap legal">
        <nav className="crumbs" aria-label="Site information">
          {pages.map((p) =>
            p.href === current ? (
              <span key={p.href} aria-current="page">
                {p.label}
              </span>
            ) : (
              <Link key={p.href} href={p.href}>
                {p.label}
              </Link>
            ),
          )}
        </nav>
        <h1>{title}</h1>
        <p className="legal-lede">{lede}</p>
        <p className="legal-date">
          Last updated <time dateTime={legalUpdated}>{new Date(legalUpdated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time>
        </p>
        {children}
      </main>
      <SiteFoot />
    </div>
  );
}
