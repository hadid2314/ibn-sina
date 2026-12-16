import type { Metadata } from "next";
import Link from "next/link";
import { catalogue, displayName, getEntry, regionLabel } from "@/content/gastro/catalogue";
import { studySlugs } from "@/content/gastro/topics";
import type { CatalogueEntry } from "@/content/gastro/types";
import Icon from "@/components/explorer/Icon";
import { DepthField } from "@/components/explorer/Depth";
import HeroScene from "@/components/landing/HeroScene";
import Row from "@/components/landing/Row";
import LandingHeader, { Seal } from "@/components/landing/LandingHeader";
import "./landing.css";

export const metadata: Metadata = {
  title: "The Ibn Sina Method: An Atlas of Pathophysiology",
  description: "Learn medicine from the mechanism up. A private teaching draft, not clinically reviewed.",
  robots: { index: false, follow: false },
};

/** Real numbers only: counted from the content that exists. */
const conditions = catalogue.filter((e) => e.kind === "condition");
const presentations = catalogue.filter((e) => e.kind === "presentation");
const full = new Set(studySlugs);
const startHere = studySlugs.map((s) => getEntry(s)).filter((e): e is CatalogueEntry => Boolean(e));
const byFullFirst = (list: CatalogueEntry[]) => [...list].sort((a, b) => Number(full.has(b.slug)) - Number(full.has(a.slug)));

function Tile({ e, rank }: { e: CatalogueEntry; rank?: number }) {
  const isFull = full.has(e.slug);
  return (
    <li className={`cine-tile-li${rank ? " ranked" : ""}`}>
      {rank ? (
        <span className="cine-rank" aria-hidden="true">
          {rank}
        </span>
      ) : null}
      <Link href={`/gastro/${e.slug}`} className="cine-tile" data-tilt>
        <span className="cine-tile-art" aria-hidden="true">
          <span className="cine-orb">
            <Icon name={e.icon} size={56} />
          </span>
        </span>
        <span className="cine-tile-body">
          <span className={`cine-badge${isFull ? " full" : ""}`}>{isFull ? "Full study page" : "Outline"}</span>
          <b>{displayName(e)}</b>
          <span className="cine-tile-region">{e.kind === "presentation" ? "Presentation" : regionLabel(e.region)}</span>
          <span className="cine-tile-hook">{e.hook}</span>
        </span>
      </Link>
    </li>
  );
}

const tiers = [
  {
    id: "reader",
    name: "Reader",
    price: "Free, no account",
    now: true,
    lines: [
      "Every chapter, mechanism map and Why? link",
      "Beginner, Student and Advanced depth on every page",
      "Practice questions with confidence ratings",
      "Progress and revision dates kept in this browser",
    ],
    cta: { href: "/atlas", label: "Start reading" },
  },
  {
    id: "member",
    name: "Member",
    price: "Free account",
    now: true,
    lines: [
      "Everything a Reader has",
      "Your place reserved as new specialties open",
      "Planned: progress and patient log on every device",
      "Planned: revision reminders on your schedule",
    ],
    cta: { href: "/join", label: "Join free" },
    lead: true,
  },
  {
    id: "scholar",
    name: "Scholar",
    price: "Price not yet set",
    now: false,
    lines: [
      "Planned: every UKMLA system in the same depth",
      "Planned: printable plates and stage sequences",
      "Planned: spaced review deck across chapters",
      "Waitlist only. No payment is taken.",
    ],
    cta: { href: "/join?tier=scholar", label: "Join the waitlist" },
  },
];

export default function Landing() {
  return (
    <div className="cine">
      <a href="#main" className="cine-skip">
        Skip to content
      </a>
      <DepthField />
      <LandingHeader />

      <main id="main">
        <section className="cine-hero" aria-labelledby="hero-h">
          <HeroScene />
          <div className="cine-scrim" aria-hidden="true" />
          <div className="cine-wrap cine-hero-in">
            <p className="cine-eyebrow">
              <Seal size={22} /> The Ibn Sina Method
            </p>
            <h1 id="hero-h">
              Every symptom
              <br /> has a mechanism.
              <em>Learn to see it.</em>
            </h1>
            <p className="cine-meta">
              <span>UKMLA AKT scope</span>
              <span>{catalogue.length} gastroenterology topics</span>
              <span>Beginner · Student · Advanced</span>
            </p>
            <p className="cine-lede">
              Start from a patient. Follow each link from cell to symptom, ask why at every arrow, then prove it on a case you have not seen before.
            </p>
            <div className="cine-acts">
              <Link href="/join" className="cine-btn lg">
                Join free
              </Link>
              <Link href="/atlas" className="cine-btn glass lg">
                <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                  <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
                </svg>
                Enter the atlas
              </Link>
            </div>
            <p className="cine-fine">No account is needed to read. Joining is free.</p>
          </div>
          <p className="cine-caption" aria-hidden="true">
            Red cells drawn as glass. Illustrative, not to scale.
          </p>
        </section>

        <div className="cine-shelves">
          <Row id="start" title="Start here" note="Full study pages, in a sensible order.">
            {startHere.map((e, i) => (
              <Tile key={e.slug} e={e} rank={i + 1} />
            ))}
          </Row>
          <Row id="conditions" title="Gastroenterology: conditions" note={`${conditions.length} from the UKMLA content map.`}>
            {byFullFirst(conditions).map((e) => (
              <Tile key={e.slug} e={e} />
            ))}
          </Row>
          <Row id="presentations" title="Gastroenterology: presentations" note={`${presentations.length}. What the patient brings to you.`}>
            {byFullFirst(presentations).map((e) => (
              <Tile key={e.slug} e={e} />
            ))}
          </Row>
        </div>

        <section className="cine-bill" aria-labelledby="bill-h">
          <div className="cine-wrap cine-bill-in">
            <div className="cine-bill-art" aria-hidden="true">
              <span className="cine-orb xl">
                <Icon name="pancreas" size={120} />
              </span>
              <span className="cine-orb sm a" />
              <span className="cine-orb sm b" />
            </div>
            <div className="cine-bill-text">
              <p className="cine-kicker">Now showing</p>
              <h2 id="bill-h">Acute pancreatitis, stage by stage</h2>
              <p>
                One fixed drawing at three scales, organ, cell and body, beside a 3D patient who shows what you would see at the bedside. Each stage adds only what
                changes, and Healthy takes you back to normal at any point.
              </p>
              <div className="cine-acts">
                <Link href="/gastro/acute-pancreatitis/stages" className="cine-btn">
                  Watch the stages
                </Link>
                <Link href="/gastro/acute-pancreatitis" className="cine-btn glass">
                  Open the study page
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="cine-how" aria-labelledby="how-h">
          <div className="cine-wrap">
            <h2 id="how-h">One method, every chapter</h2>
            <ol className="cine-steps">
              <li className="cine-glass" data-tilt>
                <span className="cine-step-n">I</span>
                <h3>Meet the patient</h3>
                <p>Each topic opens on a short case with a puzzle in it. You predict before anything is explained.</p>
              </li>
              <li className="cine-glass" data-tilt>
                <span className="cine-step-n">II</span>
                <h3>Follow the mechanism</h3>
                <p>A causal map, one link at a time. Press Why? on any arrow to open the step you were missing, then return to where you were.</p>
              </li>
              <li className="cine-glass" data-tilt>
                <span className="cine-step-n">III</span>
                <h3>Prove it</h3>
                <p>Five questions with a confidence rating. Wrong answers say which link failed, and reviews come back on days 1, 3, 7, 14 and 28.</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="cine-tiers" id="membership" aria-labelledby="tiers-h">
          <div className="cine-wrap">
            <h2 id="tiers-h">Membership</h2>
            <p className="cine-sub">Reading stays free. An account keeps your place as the atlas grows. Paid membership is planned and has no price yet.</p>
            <ul className="cine-tier-list">
              {tiers.map((t) => (
                <li key={t.id} className={`cine-glass cine-tier${t.lead ? " lead" : ""}`} data-tilt>
                  <p className="cine-tier-state">{t.now ? "Open now" : "Planned"}</p>
                  <h3>{t.name}</h3>
                  <p className="cine-tier-price">{t.price}</p>
                  <ul>
                    {t.lines.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                  <Link href={t.cta.href} className={`cine-btn${t.lead ? "" : " glass"}`}>
                    {t.cta.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="cine-final" aria-labelledby="final-h">
          <div className="cine-wrap">
            <h2 id="final-h">
              Stop memorising lists.
              <em> Start reasoning.</em>
            </h2>
            <div className="cine-acts centre">
              <Link href="/join" className="cine-btn lg">
                Join free
              </Link>
              <Link href="/atlas" className="cine-btn glass lg">
                Enter the atlas
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="cine-foot">
        <div className="cine-wrap">
          <p>
            <b>A private teaching draft.</b> Not clinically reviewed and not medical advice. Patient cases are made up for teaching. Named after Ibn Sina, author of
            The Canon of Medicine, as a tribute; no affiliation or endorsement is implied.
          </p>
          <nav aria-label="Footer">
            <Link href="/atlas">Atlas</Link>
            <Link href="/progress">My progress</Link>
            <Link href="/account">Account</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
