import "server-only";
import { Cite } from "@citation-js/core";
import "@citation-js/plugin-csl";
import "@citation-js/plugin-bibtex";
import library from "@/data/references.json";

/**
 * Zotero integration.
 *
 * Zotero is a desktop app, so it is not installed from npm. Instead, export
 * your Zotero collection as CSL JSON (best: Better BibTeX's "Keep updated"
 * auto-export) into src/data/references.json. Every page can then cite by
 * Zotero citation key, and the bibliography is formatted at build time.
 */
const cite = new Cite(library);

export type Reference = { id: string; html: string };

export function bibliography(ids: string[], style = "vancouver"): Reference[] {
  return ids.map((id) => {
    const entry = cite.data.find((d) => d.id === id);
    if (!entry) throw new Error(`Reference "${id}" is not in src/data/references.json. Export it from Zotero.`);
    const html = new Cite(entry).format("bibliography", { format: "html", template: style, lang: "en-GB" });
    return { id, html };
  });
}
