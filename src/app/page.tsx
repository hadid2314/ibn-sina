import type { Metadata } from "next";
import Link from "next/link";
import { conditions as mlaConditions, conditionsIn, presentations as mlaPresentations, systems } from "@/content/mla";
import type { IconName } from "@/content/gastro/types";
import Icon from "@/components/explorer/Icon";
import { DepthField } from "@/components/explorer/Depth";
import HeroScene from "@/components/landing/HeroScene";
import LandingHeader from "@/components/landing/LandingHeader";
import "./landing.css";

export const metadata: Metadata = {
  title: "The Foundations of Pathophysiology",
  description: "Learn medicine from the mechanism up. Every UKMLA condition, free. For education only.",
  robots: { index: false, follow: false },
};

function SystemCard({ slug, short, icon }: { slug: string; short: string; icon: IconName }) {
  const n = conditionsIn(slug).length;
  return (
    <li>
      <Link href={`/systems/${slug}`} className="sys-card">
        <span className="sys-glyph" aria-hidden="true">
          <Icon name={icon} size={44} />
        </span>
        <b>{short}</b>
        <span className="sys-n">{n} conditions</span>
      </Link>
    </li>
  );
}

/**
 * "The problem". Each figure is quoted from its source as published (checked 2026-12-16):
 * NHS England's own weekly data page, and abstracts read on PubMed. Scope sits beside each number.
 */
const evidence = [
  {
    figure: "814",
    text: "Planned operations postponed in a single week after the June 2024 ransomware attack on a London pathology provider, with 900 outpatient appointments. Blood testing in south-east London ran at about a tenth of normal.",
    cite: "NHS England, Synnovis cyber attack weekly data, 2024",
    scope: "Week of 3–9 June 2024, two NHS trusts.",
    href: "https://www.england.nhs.uk/london/synnovis-ransomware-cyber-attack/weekly-data/",
  },
  {
    figure: "795,000",
    text: "Americans estimated to die or be permanently disabled each year after a diagnostic error. Five conditions, including stroke and sepsis, make up about two in five of these harms.",
    cite: "Newman-Toker et al., BMJ Quality & Safety, 2024",
    scope: "National estimate from pooled studies; plausible range 598,000 to 1,023,000.",
    href: "https://doi.org/10.1136/bmjqs-2021-014130",
  },
  {
    figure: "74%",
    text: "Of 100 diagnostic errors, three in four involved a thinking error. The commonest was closing on a diagnosis too early. Missing knowledge was rare: the reasoning failed, not the list.",
    cite: "Graber, Franklin and Gordon, Archives of Internal Medicine, 2005",
    scope: "100 cases from five US medical centres; system factors also present in 65%.",
    href: "https://doi.org/10.1001/archinte.165.13.1493",
  },
  {
    figure: "0.72 vs 0.63",
    text: "Students who learned the mechanism first were better at working out new diseases they had never been taught.",
    cite: "Mylopoulos and Woods, Medical Education, 2014",
    scope: "51 pre-clinical students, randomised.",
    href: "https://doi.org/10.1111/medu.12426",
  },
];

const films = ["Acute pancreatitis", "Gastrointestinal bleeding", "Coeliac disease", "Jaundice"];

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
            </ul>
            <div className="cine-acts centre">
              <Link href="/systems" className="cine-btn lg">
                Start learning
              </Link>
              <a href="#problem" className="cine-btn glass lg">
                Why this exists
              </a>
            </div>
          </div>
        </section>

        <section className="cine-systems" id="systems" aria-labelledby="systems-h">
          <div className="cine-wrap">
            <p className="cine-kicker">Choose a system</p>
            <h2 id="systems-h">
              The whole body. <span className="hl-inline">{systems.length} systems.</span>
            </h2>
            <p className="cine-sub centre">Pick a system, then a condition or a presentation. Full study pages arrive one at a time, gastroenterology first.</p>
            <ul className="sys-grid">
              {systems.map((x) => (
                <SystemCard key={x.slug} slug={x.slug} short={x.short} icon={x.icon} />
              ))}
            </ul>
          </div>
        </section>

        <section className="cine-problem" id="problem" aria-labelledby="problem-h">
          <div className="cine-wrap">
            <p className="cine-kicker">The problem</p>
            <h2 id="problem-h">When the screens go dark, you are what is left.</h2>
            <p className="cine-sub centre">
              In June 2024 a ransomware attack took out pathology for hospitals across south-east London. Results, systems and the usual shortcuts can disappear
              overnight. What stays is your brain and your hands, and how well you understand the body in front of you.
            </p>
            <ul className="cine-evidence">
              {evidence.map((e) => (
                <li key={e.href} className="cine-glass">
                  <p className="cine-figure">{e.figure}</p>
                  <p className="cine-ev-text">{e.text}</p>
                  <p className="cine-ev-cite">
                    <a href={e.href} rel="noopener noreferrer" target="_blank">
                      {e.cite}
                    </a>
                    <span>{e.scope}</span>
                  </p>
                </li>
              ))}
            </ul>
            <p className="cine-caveat">
              Each figure is quoted from its source as published. They show what is at stake; they do not prove that this site prevents error. That is for us to
              test.
            </p>

            <div className="cine-belief">
              <p>
                Guidelines distil the best evidence, and we follow them. Understanding the mechanism is what lets you see why they say what they say, recognise the
                patient who does not fit, and keep reasoning safely when the usual tools are not there.
              </p>
              <p className="cine-belief-big">
                Learn both. <span className="hl">The why and the what.</span>
              </p>
              <p className="cine-belief-sub">Do it well, and the years of dedication pay off at the bedside.</p>
            </div>
          </div>
        </section>

        <section className="cine-pal" id="placement" aria-labelledby="pal-h">
          <div className="cine-wrap cine-pal-in">
            <div>
              <p className="cine-kicker left">Your placement pal</p>
              <h2 id="pal-h">See a patient. Log it. Learn why.</h2>
              <p>
                Make your free account and keep a patient log as you go. Tag each entry to the conditions you are learning, and every tag links straight back to
                the mechanism, so the ward and the book start teaching each other.
              </p>
              <div className="cine-acts">
                <Link href="/join" className="cine-btn">
                  Create your free account
                </Link>
                <Link href="/patient-log" className="cine-btn glass">
                  Open the patient log
                </Link>
              </div>
              <p className="cine-fine left">
                Never record names, dates of birth, hospital numbers or anything that could identify a patient. The log works without an account and stays in
                this browser.
              </p>
            </div>
            <ol className="cine-pal-steps">
              <li>
                <span className="sys-n">1</span>
                <b>Log what you saw</b>
                <span>&ldquo;Older man, painless jaundice, weight loss.&rdquo;</span>
              </li>
              <li>
                <span className="sys-n">2</span>
                <b>Tag it</b>
                <span>Jaundice. Pancreatic cancer.</span>
              </li>
              <li>
                <span className="sys-n">3</span>
                <b>Follow the why</b>
                <span>Why is it painless? The tag opens the mechanism.</span>
              </li>
            </ol>
          </div>
        </section>

        <section className="cine-watch" id="watch" aria-labelledby="watch-h">
          <div className="cine-wrap">
            <p className="cine-kicker">Watch the mechanism</p>
            <h2 id="watch-h">Every condition, on film.</h2>
            <p className="cine-sub centre">Short videos that walk each mechanism from the first change to the bedside. Being made now, starting with gastroenterology.</p>
            <ul className="watch-row">
              {films.map((f) => (
                <li key={f} className="watch-card">
                  <span className="watch-frame" aria-hidden="true">
                    <span className="watch-play" />
                  </span>
                  <b>{f}</b>
                  <span className="watch-soon">Coming soon</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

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
              <li className="cine-glass">
                <span className="cine-step-n">1</span>
                <h3>Meet the patient</h3>
                <p>Each topic opens on a short case with a puzzle in it. You predict before anything is explained.</p>
              </li>
              <li className="cine-glass">
                <span className="cine-step-n">2</span>
                <h3>Follow the why</h3>
                <p>A causal map, one link at a time. Press Why? on any arrow to open the step you were missing, then return to where you were.</p>
              </li>
              <li className="cine-glass">
                <span className="cine-step-n">3</span>
                <h3>Prove the what</h3>
                <p>Five questions with a confidence rating. Wrong answers say which link failed, and reviews come back on days 1, 3, 7, 14 and 28.</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="cine-final" aria-labelledby="final-h">
          <div className="cine-wrap">
            <h2 id="final-h">
              Understand it.
              <span className="hl"> Then you can act on it.</span>
            </h2>
            <p className="cine-fine">Free. No account needed to read.</p>
            <div className="cine-acts centre">
              <Link href="/systems" className="cine-btn lg">
                Start learning
              </Link>
              <Link href="/join" className="cine-btn glass lg">
                Create your free account
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="cine-foot">
        <div className="cine-wrap">
          <nav aria-label="Footer">
            <Link href="/systems">Systems</Link>
            <Link href="/patient-log">Patient log</Link>
            <Link href="/progress">My progress</Link>
            <Link href="/account">Account</Link>
          </nav>
          <p className="cine-disclaimer">
            <b>For education only.</b> The Foundations of Pathophysiology is a learning resource for students. It is not medical advice and must not be used to
            diagnose or treat anyone. Content is a teaching draft that has not been clinically reviewed. In practice, follow current national guidance, local
            protocols and senior advice. Patient cases are invented for teaching. If you are unwell, contact your GP, NHS 111 or, in an emergency, 999.
          </p>
        </div>
      </footer>
    </div>
  );
}
