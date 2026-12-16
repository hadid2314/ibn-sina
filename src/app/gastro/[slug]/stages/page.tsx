import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { displayName, getEntry } from "@/content/gastro/catalogue";
import { topicPages } from "@/content/gastro/topics";
import { plates } from "@/content/gastro/plates";
import { validatePlate } from "@/content/gastro/plates/acute-pancreatitis";
import SiteHeader, { SiteFoot } from "@/components/explorer/SiteHeader";
import StagePlate from "@/components/plates/StagePlate";
import "../../../plates.css";

export function generateStaticParams() {
  return Object.keys(plates).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/gastro/[slug]/stages">): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEntry(slug);
  return { title: entry ? `${displayName(entry)}, stage by stage: The Foundations of Pathophysiology` : "Not found", robots: { index: false, follow: false } };
}

export default async function Page({ params }: PageProps<"/gastro/[slug]/stages">) {
  const { slug } = await params;
  const entry = getEntry(slug);
  const topic = topicPages[slug];
  const plate = plates[slug];
  if (!entry || !topic || !plate) notFound();
  const problems = validatePlate(plate, topic.mechanism.map((n) => n.id));

  return (
    <div className="ex">
      <a href="#main" className="skip">
        Skip to the content
      </a>
      <SiteHeader current="gastro" />
      <main id="main" className="wrap plates-page">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/systems/gi">Gastroenterology</Link> <span aria-hidden="true">/</span> <Link href={`/gastro/${slug}`}>{displayName(entry)}</Link>
        </nav>
        <header className="plates-head">
          <h1>{displayName(entry)}, stage by stage</h1>
          <p>One fixed drawing at three scales: organ, cell and body. Each stage adds only what changes. Use the arrow keys, or press Healthy to go back to normal at any point.</p>
        </header>
        {problems.length ? (
          <div className="card" role="alert">
            <h2>This plate did not pass its checks</h2>
            <ul>
              {problems.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ) : (
          <StagePlate plate={plate} nodes={topic.mechanism} />
        )}
      </main>
      <SiteFoot />
    </div>
  );
}
