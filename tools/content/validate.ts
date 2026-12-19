// Structural check of every study page: run with `npx tsx tools/content/validate.ts`.
// A clean result means the pages are well formed, not that they are medically correct.
import { topicPages, validateTopic } from "../../src/content/gastro/topics";
import { allLinks, validateLinks } from "../../src/content/links";
import { studySlugs } from "../../src/content/gastro/topics/slugs";

let bad = 0;
for (const t of Object.values(topicPages)) {
  const p = validateTopic(t);
  if (p.length) {
    bad++;
    console.log(`\n${t.slug}:`);
    p.forEach((x) => console.log("  - " + x));
  }
}
{
  const a = [...studySlugs].sort().join(","), b = Object.keys(topicPages).sort().join(",");
  if (a !== b) { bad++; console.log("slugs.ts does not match the page registry: run python3 tools/content/register.py"); }
}
console.log(`\n${Object.keys(topicPages).length} pages checked, ${bad} with problems.`);
const linkProblems = validateLinks();
linkProblems.forEach((x) => console.log("  link: " + x));
console.log(`${allLinks.length} linking-mechanism links checked, ${linkProblems.length} problems.`);
process.exit(bad || linkProblems.length ? 1 : 0);
