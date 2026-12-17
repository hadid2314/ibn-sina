// Structural check of page files before they are registered:
//   npx tsx tools/content/check-one.ts src/content/systems/pages/<slug>.ts [more files]
// A clean result means the page is well formed, not that it is medically correct.
import path from "node:path";
import { validateTopic } from "../../src/content/gastro/topics";
import type { TopicPage } from "../../src/content/gastro/types";

(async () => {
  let bad = 0;
  for (const f of process.argv.slice(2)) {
    const mod = await import(path.resolve(f));
    const page = Object.values(mod).find((v) => !!v && typeof v === "object" && "slug" in v && "mechanism" in v) as TopicPage | undefined;
    if (!page) { console.log(`${f}: no TopicPage export found`); bad++; continue; }
    const want = path.basename(f, ".ts");
    const p = validateTopic(page);
    if (page.slug !== want) p.push(`slug "${page.slug}" does not match file name "${want}"`);
    const n = page.mechanism.length;
    if (n < 6) p.push(`only ${n} mechanism steps (aim for 7 to 9)`);
    if (p.length) { bad++; console.log(`\n${f}:`); p.forEach((x) => console.log("  - " + x)); }
    else console.log(`${f}: ok`);
  }
  process.exit(bad ? 1 : 0);
})();
