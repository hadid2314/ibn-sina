import type { Metadata } from "next";
import ProgressView from "@/components/explorer/ProgressView";
import SiteHeader, { SiteFoot } from "@/components/explorer/SiteHeader";

export const metadata: Metadata = {
  title: "My progress: The Foundations of Pathophysiology",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="ex">
      <a href="#main" className="skip">
        Skip to your progress
      </a>
      <SiteHeader current="progress" />
      <ProgressView />
      <SiteFoot />
    </div>
  );
}
