import type { Metadata } from "next";
import Link from "next/link";
import LandingHeader from "@/components/landing/LandingHeader";
import "../../landing.css";

export const metadata: Metadata = { title: "Sign-in problem · The Foundations of Pathophysiology", robots: { index: false, follow: false } };

/** Where a failed or expired sign-in link lands. Static wording, so no query reading is needed. */
export default function AuthError() {
  return (
    <div className="cine">
      <LandingHeader />
      <main className="cine-account cine-wrap">
        <h1>That link did not work</h1>
        <div className="cine-glass" style={{ marginTop: "2rem", maxWidth: "46rem" }}>
          <p style={{ marginTop: 0, color: "var(--mist)" }}>
            Sign-in links work once and expire after a short time. The sign-in may also have been cancelled, or accounts may not be switched on in this copy of
            the site. Nothing has been lost: everything in the atlas works without an account.
          </p>
          <div className="cine-acts">
            <Link href="/signin" className="cine-btn">
              Try signing in again
            </Link>
            <Link href="/systems" className="cine-btn glass">
              Enter the atlas
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
