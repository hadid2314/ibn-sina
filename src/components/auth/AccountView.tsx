"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { accountsOn } from "@/lib/auth/config";
import { useAccount } from "./useAccount";

/** The reader's account: who they are signed in as, and what the account holds. */
export default function AccountView() {
  const { user, loading } = useAccount();
  const router = useRouter();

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
          Never enter real patient details anywhere on this site.
        </p>
      </section>
    </div>
  );
}
