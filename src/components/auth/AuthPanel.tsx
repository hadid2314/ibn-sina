"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { accountsOn, providerOn, safeNext, type Provider } from "@/lib/auth/config";

type Mode = "join" | "signin";
type Status = { kind: "ok" | "err"; text: string } | null;

const callback = (next: string) => `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;

/** Friendly wording for the errors a reader is likely to meet. */
function explain(message: string) {
  const m = message.toLowerCase();
  if (m.includes("invalid login")) return "That email and password do not match an account.";
  if (m.includes("already registered")) return "There is already an account with that email. Sign in instead.";
  if (m.includes("email not confirmed")) return "Please confirm your email first. The link is in your inbox.";
  if (m.includes("rate limit")) return "Too many emails sent in a short time. Wait a minute and try again.";
  if (m.includes("password")) return message;
  return "Something went wrong. Please try again in a moment.";
}

export default function AuthPanel({ mode }: { mode: Mode }) {
  const params = useSearchParams();
  const router = useRouter();
  const next = safeNext(params.get("next"));
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [waitlist, setWaitlist] = useState(params.get("tier") === "scholar");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Status>(null);
  const joining = mode === "join";

  const withProvider = async (p: Provider) => {
    const supabase = createClient();
    if (!supabase) return;
    setBusy(true);
    setStatus(null);
    const { error } = await supabase.auth.signInWithOAuth({ provider: p, options: { redirectTo: callback(next) } });
    if (error) {
      setStatus({ kind: "err", text: explain(error.message) });
      setBusy(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return;
    setBusy(true);
    setStatus(null);
    if (joining) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: callback(next), data: waitlist ? { waitlist: "scholar" } : {} },
      });
      if (error) setStatus({ kind: "err", text: explain(error.message) });
      else if (data.session) router.push(next);
      else setStatus({ kind: "ok", text: `Check ${email} for a link to confirm your account. It may take a minute to arrive.` });
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setStatus({ kind: "err", text: explain(error.message) });
      else router.push(next);
    }
    setBusy(false);
  };

  const sendLink = async () => {
    const supabase = createClient();
    if (!supabase) return;
    if (!email) {
      setStatus({ kind: "err", text: "Type your email above first, then ask for a link." });
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: callback(next), shouldCreateUser: false } });
    setStatus(error ? { kind: "err", text: explain(error.message) } : { kind: "ok", text: `If ${email} has an account, a sign-in link is on its way.` });
    setBusy(false);
  };

  const off = !accountsOn;

  return (
    <div className="cine-panel">
      <h2>{joining ? "Create your free account" : "Welcome back"}</h2>
      <p className="cine-sub">
        {joining ? "Keep your place as new chapters open. Reading stays free with or without an account." : "Sign in to pick up where you left off."}
      </p>

      {off ? (
        <p className="cine-msg" role="status" style={{ marginTop: "1.5rem" }}>
          <b>Accounts are not switched on in this preview yet.</b> Everything in the atlas works without one.{" "}
          <Link href="/atlas" style={{ color: "var(--copper-2)", fontWeight: 700 }}>
            Enter the atlas
          </Link>
        </p>
      ) : null}

      <div className="cine-providers">
        <ProviderButton p="google" label={joining ? "Sign up with Google" : "Sign in with Google"} busy={busy} onClick={withProvider} />
        <ProviderButton p="apple" label={joining ? "Sign up with Apple" : "Sign in with Apple"} busy={busy} onClick={withProvider} />
      </div>

      <p className="cine-or">or with email</p>

      <form className="cine-form" onSubmit={submit} noValidate={false}>
        <fieldset disabled={off || busy} style={{ border: 0, padding: 0, margin: 0, display: "grid", gap: "1rem" }}>
          <div className="cine-field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="cine-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              autoComplete={joining ? "new-password" : "current-password"}
              required
              minLength={8}
              aria-describedby={joining ? "pw-hint" : undefined}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {joining ? (
              <span className="hint" id="pw-hint">
                At least 8 characters.
              </span>
            ) : null}
          </div>
          {joining ? (
            <label className="cine-check">
              <input type="checkbox" checked={waitlist} onChange={(e) => setWaitlist(e.target.checked)} />
              <span>Add me to the Scholar waitlist. No payment is taken, and you can leave the list from your account.</span>
            </label>
          ) : null}
          <button type="submit" className="cine-btn lg">
            {busy ? "Please wait…" : joining ? "Create free account" : "Sign in"}
          </button>
          {!joining ? (
            <button type="button" className="cine-textbtn" onClick={sendLink}>
              Email me a sign-in link instead
            </button>
          ) : null}
        </fieldset>
      </form>

      <div aria-live="polite">{status ? <p className={`cine-msg ${status.kind}`} style={{ marginTop: "1.25rem" }}>{status.text}</p> : null}</div>

      <p className="cine-swap">
        {joining ? (
          <>
            Already a member? <Link href={`/signin${next !== "/account" ? `?next=${encodeURIComponent(next)}` : ""}`}>Sign in</Link>
          </>
        ) : (
          <>
            New here? <Link href="/join">Create a free account</Link>
          </>
        )}
      </p>
      <p className="cine-small">
        We keep only your email and, if you join it, your waitlist choice. Never enter patient details. This is a private teaching draft, not clinically reviewed.
      </p>
    </div>
  );
}

function ProviderButton({ p, label, busy, onClick }: { p: Provider; label: string; busy: boolean; onClick: (p: Provider) => void }) {
  const on = providerOn(p);
  return (
    <button type="button" className="cine-provider" disabled={!on || busy} onClick={() => onClick(p)} aria-describedby={on ? undefined : `${p}-soon`}>
      {p === "google" ? <GoogleMark /> : <AppleMark />}
      <span>{label}</span>
      {on ? null : <small id={`${p}-soon`}>(coming soon)</small>}
    </button>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function AppleMark() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.37 12.73c-.02-2.24 1.83-3.32 1.91-3.37-1.04-1.52-2.66-1.73-3.24-1.75-1.38-.14-2.69.81-3.39.81-.7 0-1.78-.79-2.92-.77-1.5.02-2.89.87-3.66 2.22-1.56 2.71-.4 6.72 1.12 8.92.74 1.07 1.63 2.28 2.79 2.24 1.12-.05 1.54-.72 2.89-.72 1.35 0 1.73.72 2.91.7 1.2-.02 1.96-1.09 2.7-2.17.85-1.24 1.2-2.45 1.22-2.51-.03-.01-2.34-.9-2.36-3.57zM14.17 6.15c.62-.75 1.03-1.78.92-2.82-.89.04-1.97.59-2.6 1.34-.57.66-1.07 1.72-.94 2.73.99.08 2-.5 2.62-1.25z"
      />
    </svg>
  );
}
