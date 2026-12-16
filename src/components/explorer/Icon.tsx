import type { IconName } from "@/content/gastro/types";

/**
 * Placeholder line icons, drawn for this atlas. Each sits on a 48 by 48 grid:
 * an ink outline (`.ic-line`) plus one tinted shape (`.ic-fill`) that marks the
 * part of the organ or symptom the topic is about. They will be replaced when
 * illustration generation is chosen, so keep them simple.
 */
const glyphs: Record<IconName, React.ReactNode> = {
  oesophagus: (
    <>
      <path className="ic-line" d="M22 4v14c0 4 4 6 4 10v6" />
      <path className="ic-line" d="M28 4v12c0 4 4 6 4 10v8" />
      <path className="ic-fill" d="M26 30c-6 0-12 4-12 9s5 6 10 5 14-4 14-10-6-4-12-4z" />
      <path className="ic-line" d="M26 30c-6 0-12 4-12 9s5 6 10 5 14-4 14-10-6-4-12-4z" />
    </>
  ),
  stomach: (
    <>
      <path className="ic-fill" d="M20 8c0 8 2 12-4 18s-4 16 6 16 22-6 20-16-12-6-14-10-2-8-2-8" />
      <path className="ic-line" d="M20 6c0 8 2 12-4 18s-4 16 6 16 22-6 20-16-12-6-14-10-2-8-2-8" />
      <path className="ic-line" d="M24 26c3 2 7 2 10 0" />
    </>
  ),
  smallBowel: (
    <>
      <path className="ic-fill" d="M12 14h24a6 6 0 0 1 0 12H12a6 6 0 0 0 0 12h24" opacity="0.35" />
      <path className="ic-line" d="M8 14h28a6 6 0 0 1 0 12H12a6 6 0 0 0 0 12h28" />
      <path className="ic-line" d="M16 11v6M24 11v6M32 11v6M16 35v6M24 35v6M32 35v6" />
    </>
  ),
  colon: (
    <>
      <path className="ic-line" d="M12 40V12h24v26c0 4-4 4-6 2" />
      <path className="ic-fill" d="M12 18h24v6H12z" />
      <path className="ic-line" d="M12 18h4M12 26h4M12 34h4M32 18h4M32 26h4M20 12v4M28 12v4" />
    </>
  ),
  anus: (
    <>
      <path className="ic-line" d="M16 6v18c0 6 4 10 8 10s8-4 8-10V6" />
      <circle className="ic-fill" cx="24" cy="38" r="5" />
      <circle className="ic-line" cx="24" cy="38" r="5" />
    </>
  ),
  liver: (
    <>
      <path className="ic-fill" d="M6 18c8-6 24-8 36-4 2 6-6 12-14 16s-12 8-16 6S4 24 6 18z" />
      <path className="ic-line" d="M6 18c8-6 24-8 36-4 2 6-6 12-14 16s-12 8-16 6S4 24 6 18z" />
      <path className="ic-line" d="M26 15c-2 6-2 10 0 14" />
    </>
  ),
  gallbladder: (
    <>
      <path className="ic-line" d="M30 4v10c0 4-2 6-4 6" />
      <path className="ic-fill" d="M26 20c-8 0-14 6-14 13s5 11 11 11 9-6 9-12-2-12-6-12z" />
      <path className="ic-line" d="M26 20c-8 0-14 6-14 13s5 11 11 11 9-6 9-12-2-12-6-12z" />
      <circle className="ic-line" cx="22" cy="34" r="3" />
      <circle className="ic-line" cx="27" cy="28" r="2" />
    </>
  ),
  pancreas: (
    <>
      <path className="ic-fill" d="M6 30c0-6 6-8 10-6s8 0 14-4 12-4 12 0-6 8-12 10-10 2-12 6-12 2-12-6z" />
      <path className="ic-line" d="M6 30c0-6 6-8 10-6s8 0 14-4 12-4 12 0-6 8-12 10-10 2-12 6-12 2-12-6z" />
      <path className="ic-line" d="M12 29h10c6 0 10-4 16-6" strokeDasharray="2 3" />
    </>
  ),
  blood: (
    <>
      <path className="ic-fill" d="M24 6c6 10 12 16 12 24a12 12 0 0 1-24 0c0-8 6-14 12-24z" />
      <path className="ic-line" d="M24 6c6 10 12 16 12 24a12 12 0 0 1-24 0c0-8 6-14 12-24z" />
      <path className="ic-line" d="M18 32a6 6 0 0 0 6 6" />
    </>
  ),
  microbe: (
    <>
      <rect className="ic-fill" x="12" y="16" width="24" height="16" rx="8" />
      <rect className="ic-line" x="12" y="16" width="24" height="16" rx="8" />
      <path className="ic-line" d="M8 12l6 6M40 12l-6 6M8 36l6-6M40 36l-6-6M24 8v8M24 32v8" />
    </>
  ),
  obstruction: (
    <>
      <path className="ic-line" d="M4 16h14M4 32h14M30 16h14M30 32h14" />
      <path className="ic-line" d="M18 16c4 0 4 16 12 16M18 32c4 0 4-16 12-16" />
      <circle className="ic-fill" cx="24" cy="24" r="5" />
    </>
  ),
  hernia: (
    <>
      <path className="ic-line" d="M6 14h36M6 22h14M28 22h14" />
      <path className="ic-fill" d="M20 22c0 10 1 18 4 18s4-8 4-18" />
      <path className="ic-line" d="M20 22c0 10 1 18 4 18s4-8 4-18" />
    </>
  ),
  tumour: (
    <>
      <path className="ic-line" d="M6 18h36M6 34h36" />
      <path className="ic-fill" d="M16 34c0-10 4-14 8-14s10 4 10 14z" />
      <path className="ic-line" d="M16 34c0-10 4-14 8-14s10 4 10 14" />
      <path className="ic-line" d="M20 26l2 2M26 24l2 2" />
    </>
  ),
  fluid: (
    <>
      <path className="ic-line" d="M10 8c-4 10-4 22 0 32h28c4-10 4-22 0-32" />
      <path className="ic-fill" d="M9 26c5-2 10 2 15 0s10-2 15 0c0 5-1 10-1 14H10c-1-4-1-9-1-14z" />
      <path className="ic-line" d="M9 26c5-2 10 2 15 0s10-2 15 0" />
    </>
  ),
  pain: (
    <>
      <circle className="ic-line" cx="24" cy="24" r="17" />
      <path className="ic-fill" d="M26 9l-9 17h8l-3 13 10-18h-8z" />
      <path className="ic-line" d="M26 9l-9 17h8l-3 13 10-18h-8z" />
    </>
  ),
  vomit: (
    <>
      <path className="ic-line" d="M8 16c4-6 12-8 16-4" />
      <path className="ic-line" d="M14 20c4 0 8 0 10 2" />
      <path className="ic-fill" d="M24 22c6 4 12 8 12 14a6 6 0 0 1-12 0c0-4 2-6 0-14z" />
      <path className="ic-line" d="M24 22c6 4 12 8 12 14a6 6 0 0 1-12 0c0-4 2-6 0-14z" />
    </>
  ),
  eye: (
    <>
      <path className="ic-line" d="M4 24c6-10 14-14 20-14s14 4 20 14c-6 10-14 14-20 14S10 34 4 24z" />
      <path className="ic-fill" d="M8 24c5-7 11-10 16-10s11 3 16 10c-5 7-11 10-16 10S13 31 8 24z" />
      <circle className="ic-line" cx="24" cy="24" r="6" />
      <circle cx="24" cy="24" r="2.5" className="ic-dot" />
    </>
  ),
  swallow: (
    <>
      <path className="ic-line" d="M14 4c0 10 6 12 6 20v20M34 4c0 10-6 12-6 20v20" />
      <circle className="ic-fill" cx="24" cy="22" r="4" />
      <circle className="ic-line" cx="24" cy="22" r="4" />
      <path className="ic-line" d="M24 30v6M21 33l3 3 3-3" />
    </>
  ),
  stool: (
    <>
      <path className="ic-fill" d="M10 38c0-6 4-8 8-8h12c4 0 8 2 8 8z" />
      <path className="ic-line" d="M10 38c0-6 4-8 8-8h12c4 0 8 2 8 8zM14 30c0-4 4-6 8-6h4c4 0 8 2 8 6M18 24c0-4 4-6 6-10 2 4 6 6 6 10" />
      <path className="ic-line" d="M6 42h36" />
    </>
  ),
  scale: (
    <>
      <rect className="ic-line" x="8" y="10" width="32" height="30" rx="6" />
      <path className="ic-fill" d="M16 18h16l-3 8H19z" />
      <path className="ic-line" d="M16 18h16l-3 8H19zM24 22l3-3" />
    </>
  ),
  allergen: (
    <>
      <path className="ic-line" d="M24 42V20" />
      <path className="ic-fill" d="M24 20c-6-2-8-8-6-14 6 2 8 8 6 14zM24 28c-6-2-10-6-10-12 6 1 10 6 10 12zM24 28c6-2 10-6 10-12-6 1-10 6-10 12z" />
      <path className="ic-line" d="M24 20c-6-2-8-8-6-14 6 2 8 8 6 14zM24 28c-6-2-10-6-10-12 6 1 10 6 10 12zM24 28c6-2 10-6 10-12-6 1-10 6-10 12z" />
    </>
  ),
  lump: (
    <>
      <path className="ic-line" d="M4 34h10c2 0 4-10 10-10s8 10 10 10h10" />
      <path className="ic-fill" d="M14 34c2 0 4-10 10-10s8 10 10 10z" />
      <path className="ic-line" d="M24 8v8M20 12l4 4 4-4" />
    </>
  ),
  nausea: (
    <>
      <circle className="ic-line" cx="24" cy="24" r="17" />
      <path className="ic-fill" d="M14 30c3-3 7 3 10 0s7 3 10 0v4c-3 3-7-3-10 0s-7-3-10 0z" />
      <path className="ic-line" d="M16 19h4M28 19h4M14 30c3-3 7 3 10 0s7 3 10 0" />
    </>
  ),
  skin: (
    <>
      <path className="ic-fill" d="M6 18c6-3 12 3 18 0s12-3 18 0v8H6z" />
      <path className="ic-line" d="M6 18c6-3 12 3 18 0s12-3 18 0M6 26h36M6 34h36M6 42h36" />
      <path className="ic-line" d="M16 26v16M32 26v16M24 34v8" />
    </>
  ),
  gland: (
    <>
      <path className="ic-fill" d="M10 20c0-6 6-8 10-4l4 4 4-4c4-4 10-2 10 4 0 8-8 12-14 12S10 28 10 20z" />
      <path className="ic-line" d="M10 20c0-6 6-8 10-4l4 4 4-4c4-4 10-2 10 4 0 8-8 12-14 12S10 28 10 20z" />
      <path className="ic-line" d="M24 32v10M18 42h12" />
    </>
  ),
  heart: (
    <>
      <path className="ic-fill" d="M24 41C12 32 6 25 6 17a9 9 0 0 1 18-2 9 9 0 0 1 18 2c0 8-6 15-18 24z" />
      <path className="ic-line" d="M24 41C12 32 6 25 6 17a9 9 0 0 1 18-2 9 9 0 0 1 18 2c0 8-6 15-18 24z" />
      <path className="ic-line" d="M12 24h7l3-5 4 9 3-4h7" />
    </>
  ),
  lungs: (
    <>
      <path className="ic-line" d="M24 6v16M24 18l-5 5M24 18l5 5" />
      <path className="ic-fill" d="M19 14c-6 0-12 10-12 20 0 5 3 7 7 6l6-2V18c0-2 0-4-1-4zM29 14c6 0 12 10 12 20 0 5-3 7-7 6l-6-2V18c0-2 0-4 1-4z" />
      <path className="ic-line" d="M19 14c-6 0-12 10-12 20 0 5 3 7 7 6l6-2V18c0-2 0-4-1-4zM29 14c6 0 12 10 12 20 0 5-3 7-7 6l-6-2V18c0-2 0-4 1-4z" />
    </>
  ),
  dna: (
    <>
      <path className="ic-line" d="M16 4c0 10 16 10 16 20s-16 10-16 20M32 4c0 10-16 10-16 20s16 10 16 20" />
      <path className="ic-fill" d="M18 11h12v3H18zM18 34h12v3H18z" />
      <path className="ic-line" d="M18 11h12M18 34h12M20 18h8M20 30h8" />
    </>
  ),
  uterus: (
    <>
      <path className="ic-fill" d="M16 12h16c0 10-3 16-8 16s-8-6-8-16z" />
      <path className="ic-line" d="M16 12h16c0 10-3 16-8 16s-8-6-8-16zM24 28v14" />
      <path className="ic-line" d="M16 12c-4 0-6 2-8 6M32 12c4 0 6 2 8 6" />
      <circle className="ic-line" cx="7" cy="21" r="3" />
      <circle className="ic-line" cx="41" cy="21" r="3" />
    </>
  ),
  pregnancy: (
    <>
      <circle className="ic-line" cx="22" cy="8" r="4" />
      <path className="ic-line" d="M20 14c-3 4-4 10-2 16l2 14M24 14c2 4 2 6 2 8" />
      <path className="ic-fill" d="M24 20c8 0 12 5 12 10s-5 8-12 8" />
      <path className="ic-line" d="M24 20c8 0 12 5 12 10s-5 8-12 8" />
    </>
  ),
  male: (
    <>
      <circle className="ic-fill" cx="20" cy="28" r="10" />
      <circle className="ic-line" cx="20" cy="28" r="10" />
      <path className="ic-line" d="M27 21l13-13M30 8h10v10" />
    </>
  ),
  brain: (
    <>
      <path className="ic-fill" d="M24 8c-4-3-11-1-12 4-5 1-7 7-4 11-3 4 0 10 5 10 1 4 7 6 11 3V8z" />
      <path className="ic-line" d="M24 8c-4-3-11-1-12 4-5 1-7 7-4 11-3 4 0 10 5 10 1 4 7 6 11 3M24 8c4-3 11-1 12 4 5 1 7 7 4 11 3 4 0 10-5 10-1 4-7 6-11 3V8" />
      <path className="ic-line" d="M24 36v8M16 18c3 0 5 2 5 5M32 18c-3 0-5 2-5 5" />
    </>
  ),
  nerve: (
    <>
      <circle className="ic-fill" cx="12" cy="14" r="6" />
      <circle className="ic-line" cx="12" cy="14" r="6" />
      <path className="ic-line" d="M6 10 2 6M8 20l-4 4M16 9l2-5M17 18c6 6 10 10 14 14" />
      <path className="ic-line" d="M31 32c2 2 4 4 8 4M31 32c2 2 3 6 2 10M31 32c3 0 7-2 9-6" />
    </>
  ),
  mind: (
    <>
      <path className="ic-line" d="M14 42v-8c-5-3-8-8-8-14C6 11 14 5 23 5s17 6 17 15c0 3-1 5 1 8l-4 2v6c0 3-2 5-6 5h-4v1" />
      <path className="ic-fill" d="M24 14a6 6 0 1 1 0 12 6 6 0 0 1 0-12z" />
      <path className="ic-line" d="M24 14a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM24 10v2M24 28v2M16 20h2M30 20h2" />
    </>
  ),
  ear: (
    <>
      <path className="ic-fill" d="M14 20a12 12 0 0 1 24 0c0 8-8 10-8 18a6 6 0 0 1-12 0" />
      <path className="ic-line" d="M14 20a12 12 0 0 1 24 0c0 8-8 10-8 18a6 6 0 0 1-12 0" />
      <path className="ic-line" d="M20 20a6 6 0 0 1 12 0c0 3-4 4-4 8" />
    </>
  ),
  child: (
    <>
      <circle className="ic-fill" cx="24" cy="12" r="7" />
      <circle className="ic-line" cx="24" cy="12" r="7" />
      <path className="ic-line" d="M14 26l10-4 10 4M24 22v12M18 44l6-10 6 10" />
    </>
  ),
  breast: (
    <>
      <path className="ic-fill" d="M8 18c0 10 6 16 16 16s16-6 16-16" />
      <path className="ic-line" d="M8 12v6c0 10 6 16 16 16s16-6 16-16v-6" />
      <circle className="ic-line" cx="24" cy="26" r="3" />
    </>
  ),
  kidney: (
    <>
      <path className="ic-fill" d="M20 6c-8 0-12 8-12 16s4 18 12 18c5 0 7-4 5-8-2-3-2-7 0-10 2-4 1-16-5-16z" />
      <path className="ic-line" d="M20 6c-8 0-12 8-12 16s4 18 12 18c5 0 7-4 5-8-2-3-2-7 0-10 2-4 1-16-5-16z" />
      <path className="ic-line" d="M25 22h6c4 0 6 4 6 8v14" />
    </>
  ),
  bone: (
    <>
      <path className="ic-fill" d="M14 10a5 5 0 1 0-4 4l24 24a5 5 0 1 0 4-4z" />
      <path className="ic-line" d="M14 10a5 5 0 1 0-4 4l24 24a5 5 0 1 0 4-4zM14 10a5 5 0 1 0-6 1M38 34a5 5 0 1 0 1 6" />
    </>
  ),
  pill: (
    <>
      <path className="ic-fill" d="M10 26 26 10a8 8 0 0 1 12 12L22 38z" opacity="0.5" />
      <path className="ic-line" d="M10 26 26 10a8 8 0 0 1 12 12L22 38a8 8 0 0 1-12-12zM18 18l12 12" />
    </>
  ),
  body: (
    <>
      <circle className="ic-line" cx="24" cy="8" r="5" />
      <path className="ic-fill" d="M16 16h16l-2 14h-12z" />
      <path className="ic-line" d="M16 16h16l-2 14h-12zM16 16l-6 14M32 16l6 14M18 30l-2 14M30 30l2 14" />
    </>
  ),
  book: (
    <>
      <path className="ic-fill" d="M24 12c-5-4-12-4-18-2v28c6-2 13-2 18 2z" />
      <path className="ic-line" d="M24 12c-5-4-12-4-18-2v28c6-2 13-2 18 2zM24 12c5-4 12-4 18-2v28c-6-2-13-2-18 2zM24 12v28" />
    </>
  ),
};

export default function Icon({ name, size = 56, className = "" }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      className={`ic ${className}`}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      {glyphs[name]}
    </svg>
  );
}
