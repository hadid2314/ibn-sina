import type { Metadata } from "next";
import { Bricolage_Grotesque, Newsreader } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";

const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"] });
const text = Newsreader({ variable: "--font-text", subsets: ["latin"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "Ibn Sina: pathophysiology in four dimensions",
  description: "An interactive pathophysiology textbook. Watch disease unfold in space and over time.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${display.variable} ${text.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
