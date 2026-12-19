import type { Metadata } from "next";
import { Alegreya, Atkinson_Hyperlegible_Next, League_Spartan } from "next/font/google";
import "katex/dist/katex.min.css";
import ScrollDirection from "@/components/site/ScrollDirection";
import AccountSync from "@/components/auth/AccountSync";
import "./globals.css";
import "./explorer.css";

/*
 * Type, chosen for this atlas (both SIL Open Font License 1.1, self-hosted by next/font at build time):
 * - Alegreya (Juan Pablo del Peral, Huerta Tipográfica): a calligraphic book face made for long literary
 *   reading. Its pen-shaped serifs carry the manuscript reference; 700 to 900 give the questions authority.
 *   Latin and Greek subsets cover π, σ and Δ in the text.
 * - Atkinson Hyperlegible Next (Braille Institute): drawn so that 1, l and I, and 0 and O, never collide.
 *   Used for controls, plate labels and laboratory values, where a misread character changes meaning.
 * - League Spartan (The League of Moveable Type, SIL Open Font License 1.1): a heavy geometric sans for
 *   the explorer's titles, tabs and scores, chosen by the editor for big, bold, readable headings.
 */
const serif = Alegreya({ variable: "--font-serif", subsets: ["latin", "latin-ext", "greek"], weight: "variable", style: ["normal", "italic"] });
// next/font has no fallback metrics for this family yet, so it skips the size-adjusted fallback.
const display = League_Spartan({ variable: "--font-display", subsets: ["latin", "latin-ext"], weight: "variable" });
const sans = Atkinson_Hyperlegible_Next({ variable: "--font-sans", subsets: ["latin", "latin-ext"], weight: "variable", style: ["normal", "italic"], adjustFontFallback: false });

export const metadata: Metadata = {
  title: "The Foundations of Pathophysiology",
  description: "A free interactive pathophysiology atlas for UK medical students. For education only; clinical review in progress.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${serif.variable} ${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ScrollDirection />
        <AccountSync />
        {children}
      </body>
    </html>
  );
}
