import type { Metadata } from "next";
import SiteHeader, { SiteFoot } from "@/components/explorer/SiteHeader";
import CuriosityView from "@/components/explorer/CuriosityView";

export const metadata: Metadata = { title: "Patient log: The Foundations of Pathophysiology", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <div className="ex">
      <a href="#main" className="skip">
        Skip to the content
      </a>
      <SiteHeader current="curiosity" />
      <CuriosityView />
      <SiteFoot />
    </div>
  );
}
