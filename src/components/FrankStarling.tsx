"use client";

import { useMemo } from "react";
import * as d3 from "d3";
import { heartState, strokeVolume } from "@/lib/model";

const W = 560, H = 320, M = { top: 16, right: 20, bottom: 44, left: 52 };

/** Frank–Starling curves drawn with d3 scales; the failing curve flattens as t rises. */
export default function FrankStarling({ t }: { t: number }) {
  const x = useMemo(() => d3.scaleLinear([40, 260], [M.left, W - M.right]), []);
  const y = useMemo(() => d3.scaleLinear([0, 120], [H - M.bottom, M.top]), []);
  const line = (c: number) =>
    d3.line<number>().x((v) => x(v)).y((v) => y(strokeVolume(v, c))).curve(d3.curveMonotoneX)(d3.range(40, 261, 4))!;

  const s = heartState(t);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Frank–Starling curve: stroke volume against end-diastolic volume" className="w-full h-auto">
      {x.ticks(6).map((v) => (
        <g key={`x${v}`} transform={`translate(${x(v)},${H - M.bottom})`}>
          <line y2={5} stroke="currentColor" opacity={0.5} />
          <text y={20} textAnchor="middle" className="fill-current text-[11px]">{v}</text>
        </g>
      ))}
      {y.ticks(6).map((v) => (
        <g key={`y${v}`} transform={`translate(${M.left},${y(v)})`}>
          <line x2={W - M.left - M.right} stroke="currentColor" opacity={0.08} />
          <text x={-8} dy="0.32em" textAnchor="end" className="fill-current text-[11px]">{v}</text>
        </g>
      ))}
      <text x={(W + M.left) / 2} y={H - 6} textAnchor="middle" className="fill-current text-[12px]">End-diastolic volume (mL)</text>
      <text transform={`translate(14,${(H - M.bottom + M.top) / 2}) rotate(-90)`} textAnchor="middle" className="fill-current text-[12px]">Stroke volume (mL)</text>
      <path d={line(1)} fill="none" stroke="var(--lapis)" strokeWidth={2} opacity={0.35} strokeDasharray="5 4" />
      <path d={line(s.contractility)} fill="none" stroke="var(--oxblood)" strokeWidth={2.5} />
      <line x1={x(s.edv)} x2={x(s.edv)} y1={y(0)} y2={y(s.sv)} stroke="var(--saffron)" strokeWidth={1.5} />
      <circle cx={x(s.edv)} cy={y(s.sv)} r={6} fill="var(--saffron)" stroke="var(--ink)" strokeWidth={1.5} />
      <text x={x(240)} y={y(strokeVolume(240, 1)) - 8} textAnchor="end" className="text-[11px]" fill="var(--lapis)">healthy</text>
    </svg>
  );
}
