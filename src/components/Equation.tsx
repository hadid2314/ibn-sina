import katex from "katex";

/** Renders TeX with KaTeX. Safe in Server and Client Components. */
export default function Equation({ tex, display = true }: { tex: string; display?: boolean }) {
  const html = katex.renderToString(tex, { displayMode: display, throwOnError: false, output: "htmlAndMathml" });
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}
