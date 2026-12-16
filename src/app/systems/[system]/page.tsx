import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSystem, systems } from "@/content/mla";
import SiteHeader, { SiteFoot } from "@/components/explorer/SiteHeader";
import SystemView from "@/components/explorer/SystemView";

export const instant = false;

export function generateStaticParams() {
  return systems.map((s) => ({ system: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/systems/[system]">): Promise<Metadata> {
  const { system } = await params;
  const s = getSystem(system);
  return { title: s ? `${s.short}: The Foundations of Pathophysiology` : "Not found", robots: { index: false, follow: false } };
}

export default async function Page({ params }: PageProps<"/systems/[system]">) {
  const { system } = await params;
  const s = getSystem(system);
  if (!s) notFound();
  return (
    <div className="ex">
      <a href="#main" className="skip">
        Skip to the topics
      </a>
      <SiteHeader current="systems" />
      <SystemView system={s} />
      <SiteFoot />
    </div>
  );
}
