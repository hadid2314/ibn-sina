import type { Metadata } from "next";
import Link from "next/link";
import { catalogue, displayName, getEntry, regionLabel } from "@/content/gastro/catalogue";
import { studySlugs } from "@/content/gastro/topics";
import type { CatalogueEntry } from "@/content/gastro/types";
import { conditions as mlaConditions, conditionsIn, presentations as mlaPresentations, systems } from "@/content/mla";
import Icon from "@/components/explorer/Icon";
import { DepthField } from "@/components/explorer/Depth";
import HeroScene from "@/components/landing/HeroScene";
import Row from "@/components/landing/Row";
import LandingHeader from "@/components/landing/LandingHeader";
import "./landing.css";

export const metadata: Metadata = {
  title: "The Foundations of Pathophysiology",
  description: "Learn medicine from the mechanism up. A private teaching draft, not clinically reviewed.",
  robots: { index: false, follow: false },
};

/** Real numbers only: counted from the content that exists. */
const conditions = catalogue.filter((e) => e.kind === "condition");
const presentations = catalogue.filter((e) => e.kind === "presentation");
const full = new Set(studySlugs);
const startHere = studySlugs.map((s) => getEntry(s)).filter((e): e is CatalogueEntry => Boolean(e));
const byFullFirst = (list: CatalogueEntry[]) => [...list].sort((a, b) => Number(full.has(b.slug)) - Number(full.has(a.slug)));

function SystemTile({ slug, short, icon, blurb }: { slug: string; short: string; icon: CatalogueEntry["icon"]; blurb: string }) {
  const n = conditionsIn(slug).length;
  return (
    <li className="cine-tile-li">
      <Link href={`/systems/${slug}`} className="cine-tile" data-tilt>
        <span className="cine-tile-art" aria-hidden="true">
          <span className="cine-orb">
            <Icon name={icon} size={56} />
          </span>
        </span>
        <span className="cine-tile-body">
          <span className="cine-badge">{n} conditions</span>
          <b>{short}</b>
          <span className="cine-tile-hook">{blurb}</span>
        </span>
      </Link>
    </li>
  );
}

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

/**
 * "The problem": each figure is quoted from the paper's own abstract (read on PubMed, 2026-12-16).
 * Study size and setting sit beside each number so nothing reads as stronger than it is.
 */
const evidence = [
  {
    figure: "25–30%",
    text: "Doctors many years into practice answered 25–30% of a basic science test correctly, against about 40% for students still at medical school. Knowledge left unused for 25 years or more fell to 15–20%.",
    cite: "Custers and ten Cate, Medical Education, 2011",
    scope: "Cross-sectional study of students and doctors in the Netherlands.",
    doi: "10.1111/j.1365-2923.2010.03889.x",
  },
  {
    figure: "0.52 vs 0.43",
    text: "A week after learning, students taught how symptoms arise from mechanisms kept their diagnostic accuracy at 0.52. Students taught symptom and disease lists fell to 0.43.",
    cite: "Woods, Brooks and Norman, Medical Education, 2005",
    scope: "36 undergraduates, four neurological disorders, a controlled setting.",
    doi: "10.1111/j.1365-2929.2004.02036.x",
  },
  {
    figure: "0.72 vs 0.63",
    text: "Students who learned the basic science first were better at learning new, related diseases they had never been taught: 0.72 against 0.63.",
    cite: "Mylopoulos and Woods, Medical Education, 2014",
    scope: "51 pre-clinical students, randomised.",
    doi: "10.1111/medu.12426",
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
            <p className="cine-eyebrow">The Foundations of Pathophysiology</p>
            <h1 id="hero-h">
              Know the why.
              <span className="hl">Master the what.</span>
            </h1>
            <p className="cine-lede">
              Every condition on the UKMLA content map, explained from the cell to the bedside. Free, and updated as we go.
            </p>
            <ul className="cine-meta" aria-label="At a glance">
              <li>Free</li>
              <li>{mlaConditions.length} UKMLA conditions</li>
              <li>{mlaPresentations.length} presentations</li>
              <li>Beginner, Student and Advanced</li>
            </ul>
            <div className="cine-acts centre">
              <Link href="/systems" className="cine-btn lg">
                Start learning
              </Link>
              <a href="#problem" className="cine-btn glass lg">
                Why this exists
              </a>
            </div>
            <p className="cine-fine">
              No account needed. Every condition has its page; full study pages are written one at a time, gastroenterology first.
            </p>
          </div>
          <p className="cine-caption" aria-hidden="true">
            Red cells drawn as glass. Illustrative, not to scale.
          </p>
        </section>

        <section className="cine-problem" id="problem" aria-labelledby="problem-h">
          <div className="cine-wrap">
            <p className="cine-kicker">The problem</p>
            <h2 id="problem-h">We learn the what. We forget the why.</h2>
            <p className="cine-sub centre">
              Medicine is taught and examined as lists: features, investigations, first-line treatments. Lists get you through the exam. Research on how doctors
              learn suggests they also fade, and that understanding the mechanism behind them is what helps knowledge last and carry over to new patients.
            </p>
            <ul className="cine-evidence">
              {evidence.map((e) => (
                <li key={e.doi} className="cine-glass">
                  <p className="cine-figure">{e.figure}</p>
                  <p className="cine-ev-text">{e.text}</p>
                  <p className="cine-ev-cite">
                    <a href={`https://doi.org/${e.doi}`} rel="noopener noreferrer" target="_blank">
                      {e.cite}
                    </a>
                    <span>{e.scope}</span>
                  </p>
                </li>
              ))}
            </ul>
            <p className="cine-caveat">
              These are small studies, mostly of students in controlled settings. They suggest, rather than prove, that understanding mechanisms helps knowledge last
              and transfer. A wider review of the same question:{" "}
              <a href="https://doi.org/10.1111/j.1365-2923.2007.02911.x" rel="noopener noreferrer" target="_blank">
                Woods, Medical Education, 2007
              </a>
              .
            </p>

            <div className="cine-belief">
              <p>
                Guidelines distil the evidence, and we follow them. Pathophysiology is what lets you understand why they say what they say, recognise the patient
                who does not fit, and reason with your team about what to do next.
              </p>
              <p className="cine-belief-big">
                Learn both. <span className="hl">The why and the what.</span>
              </p>
            </div>
          </div>
        </section>

        <div className="cine-shelves">
          <Row id="start" title="Start here" note="Full study pages, in a sensible order.">
            {startHere.map((e, i) => (
              <Tile key={e.slug} e={e} rank={i + 1} />
            ))}
          </Row>
          <Row id="systems" title="Every body system" note={`${systems.length} systems from the UKMLA content map.`}>
            {systems.map((x) => (
              <SystemTile key={x.slug} slug={x.slug} short={x.short} icon={x.icon} blurb={x.blurb} />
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
            <h2 id="how-h">One method, every condition</h2>
            <ol className="cine-steps">
              <li className="cine-glass" data-tilt>
                <span className="cine-step-n">1</span>
                <h3>Meet the patient</h3>
                <p>Each topic opens on a short case with a puzzle in it. You predict before anything is explained.</p>
              </li>
              <li className="cine-glass" data-tilt>
                <span className="cine-step-n">2</span>
                <h3>Follow the why</h3>
                <p>A causal map, one link at a time. Press Why? on any arrow to open the step you were missing, then return to where you were.</p>
              </li>
              <li className="cine-glass" data-tilt>
                <span className="cine-step-n">3</span>
                <h3>Prove the what</h3>
                <p>Five questions with a confidence rating. Wrong answers say which link failed, and reviews come back on days 1, 3, 7, 14 and 28.</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="cine-free" id="free" aria-labelledby="free-h">
          <div className="cine-wrap">
            <p className="cine-kicker">Free</p>
            <h2 id="free-h">Every condition. Free to learn.</h2>
            <p className="cine-sub centre">
              All {mlaConditions.length} conditions and {mlaPresentations.length} presentations on the UKMLA content map, across {systems.length} body systems. Full
              study pages are added as they are written and checked.
            </p>
            <ul className="cine-free-list">
              <li className="cine-glass" data-tilt>
                <h3>Read</h3>
                <p>Every chapter, mechanism map, Why? link and practice question. No account. Your progress stays in this browser.</p>
                <Link href="/systems" className="cine-btn">
                  Start learning
                </Link>
              </li>
              <li className="cine-glass" data-tilt>
                <h3>Free account</h3>
                <p>Keep your place and hear first when new body systems open. Saving progress across devices is planned.</p>
                <Link href="/join" className="cine-btn glass">
                  Create a free account
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <section className="cine-final" aria-labelledby="final-h">
          <div className="cine-wrap">
            <h2 id="final-h">
              Understand it.
              <span className="hl"> Then you can act on it.</span>
            </h2>
            <div className="cine-acts centre">
              <Link href="/systems" className="cine-btn lg">
                Start learning
              </Link>
              <Link href="/join" className="cine-btn glass lg">
                Join free
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="cine-foot">
        <div className="cine-wrap">
          <p>
            <b>A private teaching draft.</b> Not clinically reviewed and not medical advice. Patient cases are made up for teaching. In practice, follow current
            guidance and local protocols.
          </p>
          <nav aria-label="Footer">
            <Link href="/systems">Systems</Link>
            <Link href="/progress">My progress</Link>
            <Link href="/account">Account</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
