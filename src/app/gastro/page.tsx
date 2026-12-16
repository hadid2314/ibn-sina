import type { Metadata } from "next";
import Explorer from "@/components/explorer/Explorer";
import SiteHeader, { SiteFoot } from "@/components/explorer/SiteHeader";

export const metadata: Metadata = {
  title: "Gastroenterology: The Foundations of Pathophysiology",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="ex">
      <a href="#main" className="skip">
        Skip to the topics
      </a>
      <SiteHeader current="gastro" />
      <Explorer />
      <SiteFoot />
    </div>
  );
}
