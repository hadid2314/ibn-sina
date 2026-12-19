import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { catalogue, displayName, getEntry, regionLabel } from "@/content/gastro/catalogue";
import { causesOf, topicPages, validateTopic } from "@/content/gastro/topics";
import TopicView from "@/components/explorer/TopicView";
import { quickQuestions } from "@/content/gastro/topics/quick";
import SiteHeader, { SiteFoot } from "@/components/explorer/SiteHeader";
import Icon from "@/components/explorer/Icon";
import CausesList from "@/components/explorer/CausesList";

/** Every topic page is built ahead of time, so the page can wait for its params without a loading placeholder. */
export const instant = false;

export function generateStaticParams() {
  return catalogue.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/gastro/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEntry(slug);
  return { title: entry ? `${displayName(entry)}: The Foundations of Pathophysiology` : "Not found", robots: { index: false, follow: false } };
}

export default async function Page({ params }: PageProps<"/gastro/[slug]">) {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) notFound();
  const topic = topicPages[slug];
  const problems = topic ? validateTopic(topic) : [];
  const causes =
    entry.kind === "presentation"
      ? (() => {
          const fromPages = causesOf(slug);
          const slugs = new Set([
            ...fromPages.map((c) => c.slug),
            ...(entry.related ?? []).filter((s) => getEntry(s)?.kind === "condition"),
            ...catalogue.filter((e) => e.kind === "condition" && e.related?.includes(slug)).map((e) => e.slug),
          ]);
          return [...slugs]
            .map((s) => ({ entry: getEntry(s)!, via: fromPages.find((c) => c.slug === s)?.via ?? [] }))
            .filter((c) => c.entry)
            .sort((a, b) => Number(!!topicPages[b.entry.slug]) - Number(!!topicPages[a.entry.slug]) || displayName(a.entry).localeCompare(displayName(b.entry)));
        })()
      : [];

  return (
    <div className="ex">
      <a href="#main" className="skip">
        Skip to the content
      </a>
      <SiteHeader current="gastro" />
      {topic && problems.length === 0 ? (
        <>
          <TopicView topic={topic} entry={entry} quick={quickQuestions(topic)} />
          <CausesList
            causes={causes.map(({ entry: c, via }) => ({ slug: c.slug, name: displayName(c), href: `/gastro/${c.slug}`, via, note: c.hook, study: !!topicPages[c.slug] }))}
          />
        </>
      ) : (
        <main id="main" className="wrap" style={{ paddingBlock: "1.5rem 5rem" }}>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/systems/gi">Gastroenterology</Link>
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
                <>
                {causes.length > 0 && (
                  <section className="card causes" aria-labelledby="causes-h">
                    <h2 id="causes-h" style={{ fontSize: "1.75rem" }}>
                      Conditions that can cause this
                    </h2>
                    <p className="level-hint" style={{ marginTop: "0.4rem" }}>
                      Start with the ones that have a full study page. This list is a starting set, not every cause.
                    </p>
                    <ul className="cause-list">
                      {causes.map(({ entry: c, via }) => (
                        <li key={c.slug}>
                          <Link href={`/gastro/${c.slug}${via.length ? "#presentation" : ""}`} className="cause">
                            <span className="icon-well">
                              <Icon name={c.icon} size={34} />
                            </span>
                            <span>
                              <b>{displayName(c)}</b>
                              <small>{via.length ? `Seen there as: ${via.join("; ")}` : c.hook}</small>
                            </span>
                            {topicPages[c.slug] && <span className="tag">Study page</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
                <div className="card">
                  <h2 style={{ fontSize: "1.75rem" }}>Outline only</h2>
                  <p style={{ marginTop: "0.6rem", fontSize: "1.25rem" }}>{entry.hook}</p>
                  <p className="level-hint" style={{ marginTop: "0.8rem" }}>
                    The full study page (mechanism, mind map, reasoning and five questions) has not been written yet. This one-line summary is an unreviewed draft.
                  </p>
                </div>
                </>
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
