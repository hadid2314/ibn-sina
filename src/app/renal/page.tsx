import type { Metadata } from "next";
import Link from "next/link";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import { EvidenceProvider } from "@/components/renal/Evidence";
import LessonStage from "@/components/renal/LessonStage";
import { LessonProvider } from "@/components/renal/LessonState";
import MassBalance from "@/components/renal/MassBalance";
import PrintFrames from "@/components/renal/PrintFrames";
import { CaseStudy, Confusables, Discovery, Practice, Sources } from "@/components/renal/Sections";
import { chapter } from "@/content/renal/lesson";
import "./renal.css";

// Both families are SIL Open Font License 1.1; next/font self-hosts them at build time.
const serif = Source_Serif_4({ variable: "--font-serif", subsets: ["latin", "greek"], weight: "variable", style: ["normal", "italic"], axes: ["opsz"] });
const sans = IBM_Plex_Sans({ variable: "--font-sans", subsets: ["latin", "greek"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "Why does creatinine rise? The Ibn Sina Method",
  description: "Renal chapter of The Ibn Sina Method: An Atlas of Pathophysiology. Teaching draft, not clinically reviewed.",
  robots: { index: false, follow: false },
};

export default function RenalPage() {
  return (
    <div className={`atlas ${serif.variable} ${sans.variable}`}>
      <a href="#lesson" className="skip">
        Skip to the lesson
      </a>
      <header className="masthead">
        <Link href="/renal" className="wordmark">
          The Ibn Sina Method
          <span className="wordmark-sub">An Atlas of Pathophysiology</span>
        </Link>
        <nav aria-label="Atlas">
          <a href="#lesson" aria-current="page">
            Atlas
          </a>
          <a href="#practice">Practice</a>
          <a href="#discovery">Discovery</a>
          <a href="#sources">Sources</a>
        </nav>
      </header>

      <LessonProvider>
        <EvidenceProvider>
          <main>
            <LessonStage />
            <div className="chapter">
              <section className="section objectives" aria-labelledby="objectives-h">
                <h2 id="objectives-h">By the end of this chapter you can</h2>
                <ul>
                  {chapter.objectives.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </section>
              <CaseStudy />
              <MassBalance />
              <Confusables />
              <Practice />
              <Discovery />
              <PrintFrames />
              <Sources />
            </div>
          </main>
        </EvidenceProvider>
      </LessonProvider>

      <footer className="colophon">
        <p>
          Teaching draft. Not clinically reviewed. Educational use only, not for the care of individual patients. Cases are fictional and numbers are illustrative.
        </p>
        <p>
          The six teaching principles used here are a modern educational proposal and are not attributed to the historical Ibn Sina (Avicenna).{" "}
          <a href="https://www.loc.gov/item/2021667278/">Historical context: Library of Congress record</a>.
        </p>
      </footer>
    </div>
  );
}
