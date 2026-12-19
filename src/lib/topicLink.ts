import { getMlaEntry, hrefFor, mlaName } from "@/content/mla";
import { displayName, getEntry } from "@/content/gastro/catalogue";

/** Display name and address for any study page slug, gastro or otherwise. */
export function topicLink(slug: string): { name: string; href: string } {
  const m = getMlaEntry(slug);
  if (m) return { name: mlaName(m), href: hrefFor(m) };
  const g = getEntry(slug);
  if (g) return { name: displayName(g), href: `/gastro/${slug}` };
  return { name: slug.replace(/-/g, " "), href: `/topics/${slug}` };
}
