import type { Metadata } from "next";
import Link from "next/link";
import { systems } from "@/content/mla";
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
  return (
    <li>
      <Link href={`/systems/${slug}`} className="sys-card">
        <span className="sys-glyph" aria-hidden="true">
          <Icon name={icon} size={44} />
        </span>
        <b>{short}</b>
      </Link>
    </li>
  );
}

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
              Know the what.
              <span className="hl">Master the why.</span>
            </h1>
            <p className="cine-lede">
              Every condition on the UKMLA content map, explained from the cell to the bedside. Free, and updated as we go.
            </p>
            <div className="cine-acts centre">
              <Link href="/systems" className="cine-btn lg">
                Start learning
              </Link>
              <a href="#about" className="cine-btn glass lg">
                About
              </a>
            </div>
          </div>
        </section>

        <section className="cine-sec" id="systems" aria-labelledby="systems-h">
          <div className="cine-wrap cine-sec-in">
            <header className="cine-sec-head">
              <h2 id="systems-h">Choose a system</h2>
              <p>Pick a system, then a condition or a presentation.</p>
            </header>
            <ul className="sys-grid">
              {systems.map((x) => (
                <SystemCard key={x.slug} slug={x.slug} short={x.short} icon={x.icon} />
              ))}
            </ul>
          </div>
        </section>

        <section className="cine-sec" id="how" aria-labelledby="how-h">
          <div className="cine-wrap cine-sec-in">
            <header className="cine-sec-head">
              <h2 id="how-h">How each page works</h2>
              <p>The same three steps for every condition, at Beginner, Student or Advanced level.</p>
            </header>
            <ol className="cine-list">
              <li>
                <b>Meet the patient</b>
                <span>A short case with a puzzle in it. You predict before anything is explained.</span>
              </li>
              <li>
                <b>Follow the why</b>
                <span>The mechanism, one link at a time. Press Why? on any step to open what you were missing.</span>
              </li>
              <li>
                <b>Prove the what</b>
                <span>Five questions with a confidence rating, and reviews on days 1, 3, 7, 14 and 28.</span>
              </li>
            </ol>
          </div>
        </section>

        <section className="cine-sec" id="placement" aria-labelledby="pal-h">
          <div className="cine-wrap cine-sec-in">
            <header className="cine-sec-head">
              <h2 id="pal-h">Your placement pal</h2>
              <p>See a patient, log it, learn why.</p>
            </header>
            <div className="cine-pal">
              <p>
                Write what you saw the way you would say it on the ward. The patient log pulls out the observations and bloods, suggests tags such as
                breathlessness or chest pain, and links each one to its page.
              </p>
              <ul className="cine-ticks">
                <li>Reading is free, with no account.</li>
                <li>Sign in to keep your progress and your patient log safe, and pick them up on any device.</li>
                <li>Never record names, dates of birth, hospital numbers or anything that could identify a patient.</li>
              </ul>
              <div className="cine-acts">
                <Link href="/join" className="cine-btn">
                  Create your free account
                </Link>
                <Link href="/patient-log" className="cine-btn glass">
                  Open the patient log
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="cine-sec" id="watch" aria-labelledby="watch-h">
          <div className="cine-wrap cine-sec-in">
            <header className="cine-sec-head">
              <h2 id="watch-h">Watch the mechanism</h2>
              <p>Short films for every condition, from the first change to the bedside. Being made now.</p>
            </header>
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

        <section className="cine-sec" id="about" aria-labelledby="about-h">
          <div className="cine-wrap cine-sec-in">
            <header className="cine-sec-head">
              <h2 id="about-h">About</h2>
              <p>Why this site exists.</p>
            </header>
            <div className="cine-about">
              <p>
                I&rsquo;m Shumiile Chishty, a final-year medical student at the University of Nottingham&rsquo;s Lincoln Medical School, heading for a career in
                major trauma. I founded our Emergency Medicine Society and coordinate a Community First Responder scheme in Lincoln with LIVES and East Midlands
                Ambulance Service.
              </p>
              <p>
                Seven and a half years of medical school showed me what makes a good doctor, and what medical education is missing. I had few lectures and
                little guidance, and as the first in my family at university, there was no one to show me how to learn medicine. I needed something that
                explained why the body does what it does, not only what to do about it.
              </p>
              <p>
                So I built it, free, for every student who needs the same support. I also write Medic Hero, a weekly series on medicine and life as a student
                doctor, at{" "}
                <a href="https://shumiile.com" rel="noopener" target="_blank">
                  shumiile.com
                </a>
                .
              </p>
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
            <a href="#about">About</a>
            <Link href="/accuracy">Accuracy</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
          <p className="cine-disclaimer">
            <b>For education only.</b> The Foundations of Pathophysiology is a learning resource for students. It is not medical advice and must not be used to
            diagnose or treat anyone. Content is still being written and may not be accurate yet; we are beginning to involve clinicians to review and fact-check it. In practice, follow current national guidance, local
            protocols and senior advice. Patient cases are invented for teaching. If you are unwell, contact your GP, NHS 111 or, in an emergency, 999.
          </p>
        </div>
      </footer>
    </div>
  );
}
