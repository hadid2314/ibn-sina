import type { Rag } from "@/lib/progress";

/** A simple ring showing a percentage. The number is always written out in the middle. */
export default function ScoreRing({ pct, rag, size = 120, label }: { pct: number; rag?: Rag; size?: number; label?: string }) {
  const r = 44;
  const c = 2 * Math.PI * r;
  const p = Math.max(0, Math.min(100, pct));
  return (
    <div className={`score-ring ${rag ?? ""}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r={r} className="track" />
        <circle cx="50" cy="50" r={r} className="fill" strokeDasharray={`${(p / 100) * c} ${c}`} transform="rotate(-90 50 50)" />
      </svg>
      <div className="ring-text">
        <b className="num">{p}%</b>
        {label && <small>{label}</small>}
      </div>
    </div>
  );
}
