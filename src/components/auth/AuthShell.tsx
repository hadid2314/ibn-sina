import { Suspense } from "react";
import HeroScene from "@/components/landing/HeroScene";
import LandingHeader from "@/components/landing/LandingHeader";
import { DepthField } from "@/components/explorer/Depth";
import AuthPanel from "./AuthPanel";

/** Shared frame for the sign-up and sign-in screens: the night scene on one side, the form on the other. */
export default function AuthShell({ mode }: { mode: "join" | "signin" }) {
  const joining = mode === "join";
  return (
    <div className="cine">
      <a href="#auth" className="cine-skip">
        Skip to the form
      </a>
      <DepthField />
      <LandingHeader />
      <main className="cine-auth">
        <section className="cine-auth-side" aria-labelledby="auth-h">
          <HeroScene />
          <div className="cine-scrim" aria-hidden="true" />
          <div>
            <h1 id="auth-h">
              {joining ? "Learn the why," : "Your place"}
              <span className="hl">{joining ? "not just the what." : "is kept."}</span>
            </h1>
            <p>
              {joining
                ? "One free account keeps your progress and your patient log safe, on any device. Every page is still open to read without it."
                : "Sign in to keep your progress and your patient log safe, on any device."}
            </p>
          </div>
        </section>
        <section className="cine-auth-main" id="auth" aria-label={joining ? "Create an account" : "Sign in"}>
          <Suspense fallback={null}>
            <AuthPanel mode={mode} />
          </Suspense>
        </section>
      </main>
    </div>
  );
}
