import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { catalogue, displayName, getEntry, regionLabel } from "@/content/gastro/catalogue";
import { topicPages, validateTopic } from "@/content/gastro/topics";
import TopicView from "@/components/explorer/TopicView";
import SiteHeader, { SiteFoot } from "@/components/explorer/SiteHeader";
import Icon from "@/components/explorer/Icon";

/** Every topic page is built ahead of time, so the page can wait for its params without a loading placeholder. */
export const instant = false;

export function generateStaticParams() {
  return catalogue.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/gastro/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEntry(slug);
  return { title: entry ? `${displayName(entry)}: The Ibn Sina Method` : "Not found", robots: { index: false, follow: false } };
}

export default async function Page({ params }: PageProps<"/gastro/[slug]">) {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) notFound();
  const topic = topicPages[slug];
  const problems = topic ? validateTopic(topic) : [];

  return (
    <div className="ex">
      <a href="#main" className="skip">
        Skip to the content
      </a>
      <SiteHeader current="gastro" />
      {topic && problems.length === 0 ? (
        <TopicView topic={topic} entry={entry} />
      ) : (
        <main id="main" className="wrap" style={{ paddingBlock: "1.5rem 5rem" }}>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/gastro">Gastroenterology</Link>
          </nav>
          <header className="topic-head">
            <div className="icon-well">
              <Icon name={entry.icon} />
            </div>
            <div>
              <div className="kind">
                <span className={`tag${entry.kind === "presentation" ? " pres" : ""}`}>{entry.kind === "condition" ? "Condition" : "Presentation"}</span>
                <span className="tag outline">{regionLabel(entry.region)}</span>
              </div>
              <h1>{displayName(entry)}</h1>
              {entry.short && <p className="official">Curriculum name: {entry.title}</p>}
            </div>
          </header>
          <div className="split">
            <div className="stack">
              {problems.length > 0 ? (
                <div className="card" role="alert" style={{ borderColor: "var(--crimson)", borderWidth: 2 }}>
                  <h2 style={{ fontSize: "1.75rem" }}>This page did not pass its checks</h2>
                  <p style={{ marginTop: "0.5rem" }}>It is hidden until an editor fixes the problems below, so nothing unchecked is shown as finished.</p>
                  <ul>
                    {problems.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="card">
                  <h2 style={{ fontSize: "1.75rem" }}>Outline only</h2>
                  <p style={{ marginTop: "0.6rem", fontSize: "1.25rem" }}>{entry.hook}</p>
                  <p className="level-hint" style={{ marginTop: "0.8rem" }}>
                    The full study page (mechanism, mind map, reasoning and five questions) has not been written yet. This one-line summary is an unreviewed draft.
                  </p>
                </div>
              )}
            </div>
            {entry.related?.length ? (
              <aside className="card">
                <h3>Related</h3>
                <ul className="items">
                  {entry.related
                    .map((s) => getEntry(s))
                    .filter((e) => e !== undefined)
                    .map((e) => (
                      <li key={e.slug}>
                        <Link href={`/gastro/${e.slug}`}>{displayName(e)}</Link>
                        {topicPages[e.slug] && <span className="tag" style={{ marginLeft: "0.5rem" }}>Study page</span>}
                      </li>
                    ))}
                </ul>
              </aside>
            ) : null}
          </div>
        </main>
      )}
      <SiteFoot />
    </div>
  );
}
