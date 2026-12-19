import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { allEntries, conditionsIn, contentMapEdition, entrySystems, getMlaEntry, getSystem, hrefFor, mlaName, presentationsIn } from "@/content/mla";
import SiteHeader, { SiteFoot } from "@/components/explorer/SiteHeader";
import Icon from "@/components/explorer/Icon";
import TopicView from "@/components/explorer/TopicView";
import { quickQuestions } from "@/content/gastro/topics/quick";
import { causesOf, topicPages, validateTopic } from "@/content/gastro/topics";
import CausesList from "@/components/explorer/CausesList";
import { shortNames } from "@/content/systems/names";

export const instant = false;

/** Lessons built before the explorer that already teach part of a topic. */
const earlier: Record<string, { href: string; label: string }> = {};

/** Outline pages for every content map entry that the gastro explorer does not already cover. */
export function generateStaticParams() {
  return allEntries.filter((e) => !e.gastro).map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/topics/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = getMlaEntry(slug);
  return { title: e ? `${mlaName(e)}: The Foundations of Pathophysiology` : "Not found", robots: { index: false, follow: false } };
}

export default async function Page({ params }: PageProps<"/topics/[slug]">) {
  const { slug } = await params;
  const entry = getMlaEntry(slug);
  if (!entry) notFound();
  if (entry.gastro) redirect(`/gastro/${entry.slug}`);
  const sys = entrySystems(entry).map((s) => getSystem(s)!).filter(Boolean);
  const home = sys[0];
  const siblings = entry.kind === "condition" ? conditionsIn(home.slug) : presentationsIn(home.slug);
  const i = siblings.findIndex((s) => s.slug === entry.slug);
  const prev = i > 0 ? siblings[i - 1] : undefined;
  const next = i < siblings.length - 1 ? siblings[i + 1] : undefined;
  const isCondition = entry.kind === "condition";
  const topic = topicPages[entry.slug];

  if (topic && validateTopic(topic).length === 0) {
    const asEntry = { slug: entry.slug, title: entry.title, short: shortNames[entry.slug], kind: entry.kind, region: "whole-gut" as const, icon: home.icon, hook: "" };
    return (
      <div className="ex">
        <a href="#main" className="skip">
          Skip to the content
        </a>
        <SiteHeader current="systems" />
        <TopicView topic={topic} entry={asEntry} quick={quickQuestions(topic)} place={{ systemLabel: home.short, systemHref: `/systems/${home.slug}`, tag: home.short }} />
        {!isCondition && (
          <CausesList
            causes={causesOf(entry.slug)
              .map((c) => ({ c, e: getMlaEntry(c.slug) }))
              .filter((x) => x.e)
              .map(({ c, e }) => ({ slug: c.slug, name: mlaName(e!), href: hrefFor(e!), via: c.via, study: !!topicPages[c.slug] }))
              .sort((a, b) => a.name.localeCompare(b.name))}
          />
        )}
        <SiteFoot />
      </div>
    );
  }

  return (
    <div className="ex">
      <a href="#main" className="skip">
        Skip to the content
      </a>
      <SiteHeader current="systems" />
      <main id="main" className="wrap" style={{ paddingBlock: "1.5rem 5rem" }}>
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/systems">All systems</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/systems/${home.slug}`}>{home.short}</Link>
        </nav>
        <header className="topic-head">
          <div className="icon-well">
            <Icon name={home.icon} />
          </div>
          <div className="head-text">
            <div className="kind">
              <span className={`tag${isCondition ? "" : " pres"}`}>{isCondition ? "Condition" : "Presentation"}</span>
              {sys.map((s) => (
                <Link key={s.slug} href={`/systems/${s.slug}`} className="tag outline">
                  {s.short}
                </Link>
              ))}
            </div>
            <h1 className="outline-title">{entry.title}</h1>
          </div>
        </header>
        <div className="outline-body stack">
          <div className="card">
            <h2 style={{ fontSize: "1.75rem" }}>Outline only</h2>
            <p style={{ marginTop: "0.6rem", fontSize: "1.2rem" }}>
              The study page for this {isCondition ? "condition" : "presentation"} has not been written yet. When it is, it will have the same sections as the finished pages: a case to try first, the mechanism step by step, a mind map, {isCondition ? "how it presents, investigations, management" : "the conditions that can cause it, how to tell them apart"}, reasoning, five practice questions and sources.
            </p>
            <p className="level-hint" style={{ marginTop: "0.8rem" }}>
              The title is the wording of the {contentMapEdition.issuer} {contentMapEdition.title} ({contentMapEdition.version}).{" "}
              {isCondition
                ? `It is listed there under “${home.label}”.`
                : "The content map lists presentations from A to Z without body systems; the systems shown here are our grouping."}
            </p>
          </div>
          {earlier[entry.slug] && (
            <div className="card">
              <h3>An earlier lesson covers part of this</h3>
              <p style={{ marginTop: "0.4rem" }}>
                <Link href={earlier[entry.slug].href}>{earlier[entry.slug].label}</Link>, written before this explorer, in the older book format.
              </p>
            </div>
          )}
          <nav className="pager" aria-label={`More in ${home.short}`}>
            {prev ? (
              <Link href={hrefFor(prev)} className="btn ghost">
                ← {mlaName(prev)}
              </Link>
            ) : (
              <span />
            )}
            <Link href={`/systems/${home.slug}`} className="btn ghost">
              All of {home.short.toLowerCase()}
            </Link>
            {next ? (
              <Link href={hrefFor(next)} className="btn ghost">
                {mlaName(next)} →
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </div>
      </main>
      <SiteFoot />
    </div>
  );
}
