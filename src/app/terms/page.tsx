import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import Contact from "@/components/legal/Contact";
import { owner } from "@/content/legal";

export const metadata: Metadata = { title: "Terms of use: The Foundations of Pathophysiology" };

export default function Page() {
  return (
    <LegalPage
      current="/terms"
      title="Terms of use"
      lede="The rules for using this site. By using it, or by creating an account, you agree to them. Please read the section on medical content in particular."
    >
      <section aria-labelledby="t-what">
        <h2 id="t-what">What this site is</h2>
        <p>
          {owner.site} is a free learning resource on how disease works, written for medical and other healthcare students. It is run by {owner.person}, based in{" "}
          {owner.where}. It is free to use. We do not take payments.
        </p>
      </section>

      <section aria-labelledby="t-medical">
        <h2 id="t-medical">Education only, not medical advice</h2>
        <ul>
          <li>
            The content is for learning. It is not medical advice and must not be used to diagnose, treat or make decisions about any real person, including
            yourself.
          </li>
          <li>
            The content is still being written and has not yet been reviewed by clinicians. It may contain errors or be out of date. See{" "}
            <Link href="/accuracy">Accuracy and clinical review</Link>.
          </li>
          <li>
            In clinical practice, always follow current national guidance, your local protocols, the current British National Formulary and the advice of senior
            clinicians.
          </li>
          <li>Patient cases on the site are invented for teaching. Any resemblance to a real person is coincidence.</li>
          <li>If you are unwell, contact your GP or NHS 111. In an emergency, call 999.</li>
        </ul>
      </section>

      <section aria-labelledby="t-account">
        <h2 id="t-account">Your account</h2>
        <ul>
          <li>You must be 16 or over to create an account.</li>
          <li>Keep your sign-in details to yourself. You are responsible for what happens under your account.</li>
          <li>You can delete your account at any time from the <Link href="/account">Account</Link> page.</li>
          <li>
            We may suspend or remove an account that breaks these terms. If the site closes, we will try to give account holders notice so they can download their
            data.
          </li>
        </ul>
      </section>

      <section aria-labelledby="t-use">
        <h2 id="t-use">Using the site fairly</h2>
        <p>You agree not to:</p>
        <ul>
          <li>enter anything that could identify a patient, anywhere on the site</li>
          <li>try to get into other people&apos;s accounts or parts of the site you are not meant to reach</li>
          <li>disrupt the site, overload it, or copy it in bulk with automated tools</li>
          <li>present the site&apos;s content as clinical guidance, or as your own work</li>
        </ul>
      </section>

      <section aria-labelledby="t-ip">
        <h2 id="t-ip">Who owns the content</h2>
        <p>
          The text, drawings and design of this site belong to {owner.person} unless marked otherwise. You may read, print and save pages for your own study. Please
          ask before reusing them elsewhere. Guidance and papers we cite belong to their publishers; we link to them rather than copy them. Your own notes and
          Patient log entries remain yours.
        </p>
      </section>

      <section aria-labelledby="t-links">
        <h2 id="t-links">Links to other sites</h2>
        <p>We link to sources such as NICE and journal articles so you can check our reasoning. We are not responsible for the content of other sites.</p>
      </section>

      <section aria-labelledby="t-liability">
        <h2 id="t-liability">Our responsibility to you</h2>
        <p>
          We provide the site as it is, free of charge, and we cannot promise it will always be available, complete or free of errors. As far as the law allows, we
          are not liable for any loss that comes from relying on its content or from the site being unavailable. Nothing in these terms limits liability that
          cannot be limited by law, such as liability for death or personal injury caused by negligence, or for fraud. If you use the site as a consumer, you keep
          all your legal rights.
        </p>
      </section>

      <section aria-labelledby="t-law">
        <h2 id="t-law">Changes and the law that applies</h2>
        <p>
          We may update these terms; the date at the top shows when. These terms are governed by the law of England and Wales. If you live in Scotland or
          Northern Ireland, you can also bring proceedings in your local courts.
        </p>
        <p>
          Questions: contact us through <Contact />.
        </p>
      </section>
    </LegalPage>
  );
}
