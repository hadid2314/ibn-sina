import type { Metadata } from "next";
import { Alegreya, Atkinson_Hyperlegible_Next } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import "./atlas.css";

/*
 * Type, chosen for this atlas (both SIL Open Font License 1.1, self-hosted by next/font at build time):
 * - Alegreya (Juan Pablo del Peral, Huerta Tipográfica): a calligraphic book face made for long literary
 *   reading. Its pen-shaped serifs carry the manuscript reference; 700 to 900 give the questions authority.
 *   Latin and Greek subsets cover π, σ and Δ in the text.
 * - Atkinson Hyperlegible Next (Braille Institute): drawn so that 1, l and I, and 0 and O, never collide.
 *   Used for controls, plate labels and laboratory values, where a misread character changes meaning.
 */
const serif = Alegreya({ variable: "--font-serif", subsets: ["latin", "latin-ext", "greek"], weight: "variable", style: ["normal", "italic"] });
// next/font has no fallback metrics for this family yet, so it skips the size-adjusted fallback.
const sans = Atkinson_Hyperlegible_Next({ variable: "--font-sans", subsets: ["latin", "latin-ext"], weight: "variable", style: ["normal", "italic"], adjustFontFallback: false });

export const metadata: Metadata = {
  title: "The Ibn Sina Method: An Atlas of Pathophysiology",
  description: "A private teaching draft of an interactive pathophysiology atlas. Not clinically reviewed.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
