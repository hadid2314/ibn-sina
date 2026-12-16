import type { Metadata } from "next";
import Spine, { type SpineSection } from "@/components/codex/Spine";
import { EvidenceProvider } from "@/components/renal/Evidence";
import LessonStage from "@/components/renal/LessonStage";
import { LessonProvider } from "@/components/renal/LessonState";
import LessonStatus from "@/components/renal/LessonStatus";
import MassBalance from "@/components/renal/MassBalance";
import PrintFrames from "@/components/renal/PrintFrames";
import { CaseStudy, Confusables, Discovery, Practice, Sources } from "@/components/renal/Sections";
import { caseStudy, chapter, confusables, discovery, massBalance } from "@/content/renal/lesson";
import "./renal.css";

export const metadata: Metadata = {
  title: "Why does creatinine rise? The Foundations of Pathophysiology",
  description: "Renal chapter of The Foundations of Pathophysiology. Teaching draft, not clinically reviewed.",
  robots: { index: false, follow: false },
};

// The order here is the order on the page; the numerals match the rubrics printed beside each section.
const sections: SpineSection[] = [
  { id: "lesson", label: "The question and Plate I" },
  { id: "objectives", label: "What you will be able to do", numeral: "I" },
  { id: caseStudy.anchor, label: "Alex’s first blood test", numeral: "II" },
  { id: massBalance.anchor, label: "A bucket with a tap and a drain", numeral: "III" },
  { id: confusables.anchor, label: "Easy to confuse", numeral: "IV" },
  { id: "practice", label: "Test your reasoning", numeral: "V" },
  { id: discovery.anchor, label: "Discovery and your notebook", numeral: "VI" },
  { id: "sources", label: "Sources", numeral: "VII" },
];

export default function RenalPage() {
  return (
    <LessonProvider>
      <div className="atlas codex">
        <a href="#lesson" className="skip">
          Skip to the lesson
        </a>
        <Spine chapter="renal" sections={sections} status={<LessonStatus />} current="atlas" />
        <div className="folio">
          <EvidenceProvider>
            <main>
              <p className="running-head">
                <span>An Atlas of Pathophysiology</span>
                <span>Chapter I. The kidney</span>
              </p>
              <LessonStage />
              <div className="chapter">
                <section id="objectives" className="section objectives" aria-labelledby="objectives-h">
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

          <footer className="colophon">
            <p>
              Teaching draft. Not clinically reviewed. Educational use only, not for the care of individual patients. Cases are fictional and numbers are illustrative.
            </p>
            <p>
              The six teaching principles used here are a modern educational proposal and are not attributed to the historical Ibn Sina (Avicenna).{" "}
              <a href="https://www.loc.gov/item/2021667278/">Historical context: Library of Congress record</a>.
            </p>
            <p>Type: Alegreya by Juan Pablo del Peral and Atkinson Hyperlegible Next by the Braille Institute, both under the SIL Open Font License 1.1.</p>
          </footer>
        </div>
      </div>
    </LessonProvider>
  );
}
