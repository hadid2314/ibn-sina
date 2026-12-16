import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import "../landing.css";

export const metadata: Metadata = { title: "Sign in · The Foundations of Pathophysiology", robots: { index: false, follow: false } };

export default function SignInPage() {
  return <AuthShell mode="signin" />;
}
