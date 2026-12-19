import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import Contact from "@/components/legal/Contact";
import { owner, processors, savedItems } from "@/content/legal";

export const metadata: Metadata = { title: "Privacy policy: The Foundations of Pathophysiology" };

export default function Page() {
  return (
    <LegalPage
      current="/privacy"
      title="Privacy policy"
      lede="What we keep about you, why, who else handles it, and how to see or delete it. In short: you can read everything without an account, we keep as little as we can, and we never sell or share your data for advertising."
    >
      <section aria-labelledby="p-who">
        <h2 id="p-who">Who we are</h2>
        <p>
          {owner.site} is a free learning website run by {owner.person}, an individual based in {owner.where}. For the purposes of UK data protection law (the UK
          General Data Protection Regulation and the Data Protection Act 2018), {owner.person} is the controller of the personal data described here.
        </p>
        <p>
          To ask about your data, or to use any of the rights below, contact us through <Contact />.
        </p>
      </section>

      <section aria-labelledby="p-noaccount">
        <h2 id="p-noaccount">Reading without an account</h2>
        <p>
          You can read every page and answer every practice question without an account. If you do, your progress, notes, Patient log and reading level are saved
          only in your own browser&apos;s storage on your device. They are not sent to us. Clearing your browser&apos;s site data deletes them.
        </p>
      </section>

      <section aria-labelledby="p-account">
        <h2 id="p-account">If you create an account</h2>
        <p>An account lets your progress follow you between devices and survive a cleared browser. It holds:</p>
        <ul>
          {savedItems.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p>
          Our sign-in provider also keeps security records of sign-ins, such as the time and the IP address used, to protect accounts from misuse.
        </p>
        <p>
          <b>Never enter information that could identify a patient</b>, including in the Patient log, notes or questions. That means no names, initials, dates of
          birth, NHS or hospital numbers, addresses, bed numbers or rare details that point to one person. The site is not designed to hold patient information.
        </p>
      </section>

      <section aria-labelledby="p-why">
        <h2 id="p-why">Why we use it (lawful basis)</h2>
        <ul>
          <li>
            <b>To provide the account you asked for</b>: signing you in and keeping the items you save. The lawful basis is that this is needed to provide the
            service you signed up to (contract).
          </li>
          <li>
            <b>To keep the site and accounts secure</b>: request logs and sign-in records. The lawful basis is our legitimate interest in running a safe
            website.
          </li>
          <li>
            <b>To reply to you</b> if you contact us. The lawful basis is our legitimate interest in answering questions and corrections.
          </li>
        </ul>
        <p>
          We do not use your data for advertising, we do not sell it, we do not build profiles of you, and we do not make automated decisions about you. Your
          practice scores are shown only to you.
        </p>
      </section>

      <section aria-labelledby="p-who-else">
        <h2 id="p-who-else">Who else handles it</h2>
        <p>We use these companies as processors. They may use your data only to provide their service to us, under their data processing agreements.</p>
        <ul>
          {processors.map((p) => (
            <li key={p.name}>
              <b>{p.name}</b> {p.does}. {p.where} <a href={p.link}>Their privacy policy</a>.
            </li>
          ))}
        </ul>
        <p>
          Where data is handled outside the UK, these companies rely on the safeguards UK law allows for international transfers, such as the UK
          International Data Transfer Addendum.
        </p>
      </section>

      <section aria-labelledby="p-cookies">
        <h2 id="p-cookies">Cookies and browser storage</h2>
        <p>
          We use no advertising, analytics or tracking cookies. If you sign in, a cookie keeps you signed in; without it, the account could not work. The site
          also uses your browser&apos;s local storage to save your progress and notes on your device, because you asked it to. Both are strictly necessary for
          features you choose to use, so the law does not require a cookie banner for them. Fonts are served from our own site, not from a third party.
        </p>
      </section>

      <section aria-labelledby="p-keep">
        <h2 id="p-keep">How long we keep it</h2>
        <p>
          We keep your account until you delete it. Deleting your account from the <Link href="/account">Account</Link> page removes your account and everything
          saved in it straight away. Copies in our providers&apos; backups and security logs are removed on their normal cycle, usually within a few weeks. Messages
          you send us are kept for as long as needed to answer them.
        </p>
      </section>

      <section aria-labelledby="p-rights">
        <h2 id="p-rights">Your rights</h2>
        <p>Under UK data protection law you can ask us to:</p>
        <ul>
          <li>give you a copy of your data (the Account page also has a download button)</li>
          <li>correct data that is wrong</li>
          <li>delete your data (the Account page also has a delete button)</li>
          <li>restrict or object to how we use it</li>
          <li>send your data to you or another service in a common format</li>
        </ul>
        <p>
          Contact us through <Contact />. We will reply within one month. If you are unhappy with how we have handled your data, you can complain to the
          Information Commissioner&apos;s Office at <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk/make-a-complaint</a>.
        </p>
      </section>

      <section aria-labelledby="p-age">
        <h2 id="p-age">Age</h2>
        <p>Accounts are for people aged 16 or over. The site is written for medical and other healthcare students.</p>
      </section>

      <section aria-labelledby="p-changes">
        <h2 id="p-changes">Changes</h2>
        <p>
          If we change this policy, we will update the date at the top. If a change affects how we use data already in your account, we will tell you when you
          next sign in.
        </p>
      </section>
    </LegalPage>
  );
}
