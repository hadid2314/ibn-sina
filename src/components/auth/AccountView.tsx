"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { accountsOn } from "@/lib/auth/config";
import { useAccount } from "./useAccount";

/** The reader's account: who they are signed in as, their tier and the Scholar waitlist. */
export default function AccountView() {
  const { user, loading } = useAccount();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  if (loading) return <p className="cine-sub">Loading your account…</p>;

  if (!user) {
    return (
      <div className="cine-glass" style={{ marginTop: "2rem", maxWidth: "46rem" }}>
        <h2>You are reading without an account</h2>
        <p>
          That is fine: every chapter and practice question works without one, and your progress stays in this browser.
          {accountsOn ? " Join free to keep your place as new specialties open." : " Accounts are not switched on in this preview yet."}
        </p>
        <div className="cine-acts">
          {accountsOn ? (
            <>
              <Link href="/join" className="cine-btn">
                Join free
              </Link>
              <Link href="/signin" className="cine-btn glass">
                Sign in
              </Link>
            </>
          ) : (
            <Link href="/atlas" className="cine-btn">
              Enter the atlas
            </Link>
          )}
        </div>
      </div>
    );
  }

  const onList = user.user_metadata?.waitlist === "scholar";
  const via = user.app_metadata?.provider ?? "email";

  const toggle = async () => {
    const supabase = createClient();
    if (!supabase) return;
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ data: { waitlist: onList ? null : "scholar" } });
    setNote(error ? "That did not save. Please try again." : onList ? "You have left the Scholar waitlist." : "You are on the Scholar waitlist.");
    setBusy(false);
  };

  const signOut = async () => {
    const supabase = createClient();
    await supabase?.auth.signOut();
    router.push("/");
  };

  return (
    <div className="cine-account-grid">
      <section className="cine-glass" aria-labelledby="who-h">
        <h2 id="who-h">Signed in</h2>
        <dl>
          <div>
            <dt>Email</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>Signed in with</dt>
            <dd style={{ textTransform: "capitalize" }}>{via}</dd>
          </div>
          <div>
            <dt>Membership</dt>
            <dd>Member (free)</dd>
          </div>
        </dl>
        <div className="cine-acts">
          <Link href="/atlas" className="cine-btn">
            Enter the atlas
          </Link>
          <button type="button" className="cine-btn glass" onClick={signOut}>
            Sign out
          </button>
        </div>
      </section>
      <section className="cine-glass" aria-labelledby="wait-h">
        <h2 id="wait-h">Scholar waitlist</h2>
        <p>
          Scholar is a planned paid membership. It has no price yet and nothing is charged. Being on the list only means you hear first when it opens.
        </p>
        <div className="cine-acts">
          <button type="button" className={`cine-btn${onList ? " glass" : ""}`} onClick={toggle} disabled={busy}>
            {onList ? "Leave the waitlist" : "Join the waitlist"}
          </button>
        </div>
        <p aria-live="polite">{note}</p>
      </section>
      <section className="cine-glass" aria-labelledby="data-h">
        <h2 id="data-h">Your data</h2>
        <p>
          Your account holds your email, how you signed in and your waitlist choice. Your progress, notes and patient log are still kept only in this browser.
          Never enter real patient details anywhere on this site.
        </p>
      </section>
    </div>
  );
}
