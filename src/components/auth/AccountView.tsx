"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SYNCED } from "@/lib/sync";
import { createClient } from "@/lib/supabase/client";
import { accountsOn } from "@/lib/auth/config";
import { useAccount } from "./useAccount";

/** The reader's account: who they are signed in as, and what the account holds. */
export default function AccountView() {
  const { user, loading } = useAccount();
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [problem, setProblem] = useState("");

  if (loading) return <p className="cine-sub">Loading your account…</p>;

  if (!user) {
    return (
      <div className="cine-glass" style={{ marginTop: "2rem", maxWidth: "46rem" }}>
        <h2>You are reading without an account</h2>
        <p>
          That is fine: every chapter and practice question works without one, and your progress stays in this browser.
          {accountsOn ? " Create a free account to keep your place as new body systems open." : " Accounts are not switched on in this preview yet."}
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
            <Link href="/systems" className="cine-btn">
              Enter the atlas
            </Link>
          )}
        </div>
      </div>
    );
  }

  const via = user.app_metadata?.provider ?? "email";

  const signOut = async () => {
    const supabase = createClient();
    await supabase?.auth.signOut();
    router.push("/");
  };

  /** Everything the account holds, as one JSON file (UK GDPR right of access and portability). */
  const download = async () => {
    setProblem("");
    const supabase = createClient();
    const { data, error } = (await supabase?.from("user_store").select("key,value,updated_at")) ?? { data: null, error: null };
    if (error) return setProblem("Could not fetch your data. Please try again.");
    const file = {
      exported: new Date().toISOString(),
      account: { email: user.email, signedInWith: via, created: user.created_at, lastSignIn: user.last_sign_in_at },
      saved: data ?? [],
      thisBrowser: Object.fromEntries(Object.entries(SYNCED).map(([k, key]) => [k, localStorage.getItem(key)])),
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(file, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "foundations-of-pathophysiology-my-data.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const remove = async () => {
    setProblem("");
    const supabase = createClient();
    const { error } = (await supabase?.rpc("delete_own_account")) ?? { error: new Error("no connection") };
    if (error) return setProblem("Could not delete your account. Please try again, or contact us through the privacy policy page.");
    await supabase?.auth.signOut();
    localStorage.removeItem("ibnsina.sync.v1");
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
            <dd>Free account</dd>
          </div>
        </dl>
        <div className="cine-acts">
          <Link href="/systems" className="cine-btn">
            Enter the atlas
          </Link>
          <button type="button" className="cine-btn glass" onClick={signOut}>
            Sign out
          </button>
        </div>
      </section>
      <section className="cine-glass" aria-labelledby="data-h">
        <h2 id="data-h">Your data</h2>
        <p>
          Your account holds your email, how you signed in, and a copy of your progress, notes and patient log, so they are safe if you clear this browser and follow you to another device. Only you can see them.
          Never enter real patient details anywhere on this site. <Link href="/privacy">Privacy policy</Link>.
        </p>
        <div className="cine-acts">
          <button type="button" className="cine-btn glass" onClick={() => void download()}>
            Download my data
          </button>
          {confirming ? null : (
            <button type="button" className="cine-btn glass" onClick={() => setConfirming(true)}>
              Delete my account
            </button>
          )}
        </div>
        {confirming ? (
          <div role="alert" className="cine-confirm">
            <p>
              <b>Delete your account and everything saved in it?</b> This cannot be undone. Your progress and notes stay in this browser only.
            </p>
            <div className="cine-acts">
              <button type="button" className="cine-btn" onClick={() => void remove()}>
                Yes, delete my account
              </button>
              <button type="button" className="cine-btn glass" onClick={() => setConfirming(false)}>
                Keep my account
              </button>
            </div>
          </div>
        ) : null}
        {problem ? <p role="alert">{problem}</p> : null}
      </section>
    </div>
  );
}
