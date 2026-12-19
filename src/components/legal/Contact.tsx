import { owner } from "@/content/legal";

/** How to reach the editor: the public email once set, otherwise the contact page on shumiile.com. */
export default function Contact() {
  return owner.email ? (
    <a href={`mailto:${owner.email}`}>{owner.email}</a>
  ) : (
    <>
      the contact page at <a href={owner.fallbackContact}>shumiile.com</a>
    </>
  );
}
