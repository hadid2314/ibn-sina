import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import Contact from "@/components/legal/Contact";

export const metadata: Metadata = { title: "Accuracy and clinical review: The Foundations of Pathophysiology" };

export default function Page() {
  return (
    <LegalPage
      current="/accuracy"
      title="Accuracy and clinical review"
      lede="This atlas is a work in progress. The content may not be fully accurate yet. We are beginning to involve clinicians to review, fact-check and approve it, and we will show on each page when that has happened."
    >
      <section aria-labelledby="a-now">
        <h2 id="a-now">Where the content stands today</h2>
        <ul>
          <li>Every page is a teaching draft written by the editor, a final-year medical student.</li>
          <li>
            Pages cite their sources, such as NICE guidance, so you can check each statement yourself. Many guideline statements have been checked against the
            current published guidance, and each page says which. A check by the editor is not a clinical review.
          </li>
          <li>No page has yet been reviewed or approved by a qualified clinician.</li>
          <li>Pictures and diagrams are simplified to teach one idea at a time. They are not to scale, and numbers shown on them are illustrative.</li>
          <li>Patient cases are invented for teaching.</li>
        </ul>
      </section>

      <section aria-labelledby="a-next">
        <h2 id="a-next">What happens next</h2>
        <p>
          We are starting to bring clinicians in to read the pages, check the facts and the reasoning, and approve them. When a page has been reviewed, it will say
          so, with the date of the review. Until it does, treat the page as unreviewed.
        </p>
        <p>We will never name a reviewer or show a page as approved unless that review has really taken place.</p>
      </section>

      <section aria-labelledby="a-use">
        <h2 id="a-use">How to use it safely</h2>
        <ul>
          <li>Use it to understand why things happen, then check what to do against current guidance and your teaching.</li>
          <li>Do not use it to make decisions about real patients.</li>
          <li>Guidance changes. Always check the date and the source.</li>
        </ul>
      </section>

      <section aria-labelledby="a-report">
        <h2 id="a-report">Found a mistake?</h2>
        <p>
          Please tell us through <Contact />, with the page address and what you think is wrong. Corrections from students and clinicians make the atlas better for
          everyone.
        </p>
      </section>
    </LegalPage>
  );
}
