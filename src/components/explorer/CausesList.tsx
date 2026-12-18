import Link from "next/link";

export type Cause = { slug: string; name: string; href: string; via: string[]; note?: string; study: boolean };

/** Reverse index on a presentation: the conditions whose study pages list it as a finding. */
export default function CausesList({ causes }: { causes: Cause[] }) {
  if (!causes.length) return null;
  return (
    <section className="wrap" style={{ paddingBottom: "4rem" }} aria-labelledby="causes-h">
      <div className="card causes">
        <h2 id="causes-h" style={{ fontSize: "1.75rem" }}>
          Conditions that can cause this
        </h2>
        <p className="level-hint" style={{ marginTop: "0.4rem" }}>
          Each one lists this presentation among its findings. This list is a starting set, not every cause.
        </p>
        <ul className="cause-list">
          {causes.map((c) => (
            <li key={c.slug}>
              <Link href={`${c.href}${c.via.length ? "#presentation" : ""}`} className="cause">
                <span>
                  <b>{c.name}</b>
                  <small>{c.via.length ? `Seen there as: ${c.via.join("; ")}` : c.note}</small>
                </span>
                {c.study && <span className="tag">Study page</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
