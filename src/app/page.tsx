import type { Metadata } from "next";
import Link from "next/link";
import { catalogue } from "@/content/gastro/catalogue";
import { studySlugs } from "@/content/gastro/topics";
import SiteHeader, { SiteFoot } from "@/components/explorer/SiteHeader";
import Icon from "@/components/explorer/Icon";

export const metadata: Metadata = {
  title: "The Ibn Sina Method: a pathophysiology explorer",
  description: "A private teaching draft. Not clinically reviewed.",
  robots: { index: false, follow: false },
};

/** Home: the specialties that exist so far. Only working destinations are listed. */
export default function Home() {
  const conditions = catalogue.filter((e) => e.kind === "condition").length;
  const presentations = catalogue.length - conditions;
  return (
    <div className="ex">
      <a href="#main" className="skip">
        Skip to the specialties
      </a>
      <SiteHeader />
      <main id="main" className="wrap landing">
        <div>
          <h1>See why the body does what it does.</h1>
          <p className="lede" style={{ marginTop: "1.25rem" }}>
            Pick a condition or a presentation. Follow the mechanism one link at a time, then test yourself on unfamiliar cases. Built around the UKMLA content map.
          </p>
        </div>
        <ul className="specialties">
          <li>
            <Link href="/gastro" className="specialty main">
              <Icon name="stomach" size={64} />
              <h2>Gastroenterology</h2>
              <p>
                {conditions} conditions and {presentations} presentations. {studySlugs.length} full study pages with practice questions.
              </p>
            </Link>
          </li>
          <li>
            <Link href="/renal" className="specialty">
              <Icon name="fluid" size={64} />
              <h2>The kidney</h2>
              <p>Why does creatinine rise? The first interactive lesson, in the earlier book format.</p>
            </Link>
          </li>
          <li>
            <Link href="/progress" className="specialty">
              <Icon name="scale" size={64} />
              <h2>My progress</h2>
              <p>Your ratings and review dates, kept in this browser.</p>
            </Link>
          </li>
        </ul>
        <p className="draft-note">Private teaching draft. Not clinically reviewed and not medical advice. All cases are fictional.</p>
      </main>
      <SiteFoot />
    </div>
  );
}
