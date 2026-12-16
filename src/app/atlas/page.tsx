import type { Metadata } from "next";
import Link from "next/link";
import { catalogue } from "@/content/gastro/catalogue";
import { studySlugs } from "@/content/gastro/topics";
import SiteHeader, { SiteFoot } from "@/components/explorer/SiteHeader";
import Icon from "@/components/explorer/Icon";
import { conditions as mlaConditions, presentations as mlaPresentations, systems as mlaSystems } from "@/content/mla";
import { BubbleStage } from "@/components/explorer/Depth";

export const metadata: Metadata = {
  title: "The atlas · The Foundations of Pathophysiology",
  description: "A private teaching draft. Not clinically reviewed.",
  robots: { index: false, follow: false },
};

/** Home: the specialties that exist so far. Only working destinations are listed. */
export default function AtlasHome() {
  const conditions = catalogue.filter((e) => e.kind === "condition").length;
  const presentations = catalogue.length - conditions;
  return (
    <div className="ex">
      <a href="#main" className="skip">
        Skip to the specialties
      </a>
      <SiteHeader />
      <main id="main" className="wrap landing">
        <div className="hero-centre">
          <BubbleStage icon="stomach" />
          <h1>See why the body does what it does.</h1>
          <p className="lede" style={{ marginTop: "1.25rem" }}>
            Pick a condition or a presentation. Follow the mechanism one link at a time, then test yourself on unfamiliar cases.
          </p>
        </div>
        <ul className="specialties">
          <li>
            <Link href="/systems" className="specialty main" data-tilt>
              <Icon name="blood" size={64} />
              <h2>Every body system</h2>
              <p>
                All {mlaSystems.length} systems on the UKMLA content map, with search across {mlaConditions.length} conditions and {mlaPresentations.length}{" "}
                presentations.
              </p>
            </Link>
          </li>
          <li>
            <Link href="/gastro" className="specialty" data-tilt>
              <Icon name="stomach" size={64} />
              <h2>Gastroenterology</h2>
              <p>
                {conditions} conditions and {presentations} presentations. {studySlugs.length} full study pages with practice questions.
              </p>
            </Link>
          </li>
          <li>
            <Link href="/renal" className="specialty" data-tilt>
              <Icon name="fluid" size={64} />
              <h2>The kidney</h2>
              <p>Why does creatinine rise? The first interactive lesson, in the earlier book format.</p>
            </Link>
          </li>
          <li>
            <Link href="/progress" className="specialty" data-tilt>
              <Icon name="scale" size={64} />
              <h2>My progress</h2>
              <p>Your ratings and review dates, kept in this browser.</p>
            </Link>
          </li>
        </ul>
      </main>
      <SiteFoot />
    </div>
  );
}
