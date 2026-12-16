import type { Metadata } from "next";
import SiteHeader, { SiteFoot } from "@/components/explorer/SiteHeader";
import SystemsHome from "@/components/explorer/SystemsHome";

export const metadata: Metadata = {
  title: "All systems: The Foundations of Pathophysiology",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="ex">
      <a href="#main" className="skip">
        Skip to the systems
      </a>
      <SiteHeader current="systems" />
      <SystemsHome />
      <SiteFoot />
    </div>
  );
}
