import Link from "next/link";
import ChapterFigures from "@/components/ChapterFigures";
import { bibliography } from "@/lib/citations";

const refs = bibliography(["patterson1914", "mcdonagh2021"]);
const cite = (id: string) => refs.findIndex((r) => r.id === id) + 1;

export default function Page() {
  return (
    <main className="pb-24">
      <header className="prose-col pt-16 pb-6">
        <p className="font-display text-base">
          Ibn Sina ·{" "}
          <Link href="/renal" className="underline underline-offset-4">
            Renal chapter: why does creatinine rise?
          </Link>
        </p>
        <h1 className="font-display mt-10 text-5xl leading-[1.05] sm:text-7xl">Heart failure</h1>
        <p className="mt-6 text-xl italic">How a weakened ventricle tries to rescue itself, and why the rescue becomes the disease.</p>
      </header>

      <div className="prose-col">
        <p>
          A healthy ventricle answers extra filling with a stronger beat. Stretch the muscle and it contracts harder: the
          Frank–Starling mechanism.<sup>{cite("patterson1914")}</sup> Heart failure begins when that answer weakens.
        </p>
        <p>
          Below is a left ventricle. Move it through time with the slider. Rotate it to look around it. Every figure on this
          page follows the same moment, so the anatomy, the numbers and the mechanism stay in step.
        </p>
      </div>

      <ChapterFigures />

      <div className="prose-col">
        <p>
          Each compensation makes sense on its own. Faster heart rate and retained fluid keep the output up in the short
          term. Over months they load a ventricle that is already failing, so it dilates, and current guidelines target
          exactly these neurohormonal loops.<sup>{cite("mcdonagh2021")}</sup>
        </p>
      </div>

      <section className="prose-col mt-16" aria-labelledby="refs">
        <h2 id="refs" className="font-display text-2xl">References</h2>
        <ol className="references mt-4 list-decimal pl-6">
          {refs.map((r) => (
            <li key={r.id} id={`ref-${r.id}`} dangerouslySetInnerHTML={{ __html: r.html.replace(/<div class="csl-left-margin">.*?<\/div>/g, "").replace(/<\/?div[^>]*>/g, "").replace(/^\s*\d+\.\s*/, "") }} />
          ))}
        </ol>
      </section>
    </main>
  );
}
