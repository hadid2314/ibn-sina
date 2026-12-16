import type { Metadata } from "next";
import LandingHeader from "@/components/landing/LandingHeader";
import AccountView from "@/components/auth/AccountView";
import "../landing.css";

export const metadata: Metadata = { title: "Your account · The Foundations of Pathophysiology", robots: { index: false, follow: false } };

export default function AccountPage() {
  return (
    <div className="cine">
      <LandingHeader />
      <main className="cine-account cine-wrap">
        <h1>Your account</h1>
        <AccountView />
      </main>
    </div>
  );
}
