"use client";

import { useId, useMemo, useState } from "react";
import { scaleLinear } from "d3";
import { massBalance } from "@/content/renal/lesson";
import { at, BASELINE_CLEARANCE_ML_MIN, DROP_AT_H, DT_H, HORIZON_H, productionSettings, simulate, steadyState, timeConstantH, VOLUME_L } from "@/lib/massBalance";
import { Markers } from "./Evidence";

const W = 640;
const H = 300;
const M = { t: 20, r: 24, b: 44, l: 64 };

const fmt = (n: number) => Math.round(n).toLocaleString("en-GB");

export default function MassBalance() {
  const [prod, setProd] = useState<(typeof productionSettings)[number]["id"]>("typical");
  const [clearance, setClearance] = useState(25);
  const id = useId();
  const G = productionSettings.find((p) => p.id === prod)!.rate;
  const series = useMemo(() => simulate(G, clearance), [G, clearance]);
  const css = steadyState(G, clearance);
  const baseline = steadyState(G, BASELINE_CLEARANCE_ML_MIN);
  const tau = timeConstantH(clearance);
  const end = at(series, HORIZON_H);

  const x = scaleLinear().domain([0, HORIZON_H]).range([M.l, W - M.r]);
  const y = scaleLinear()
    .domain([0, Math.min(1200, Math.max(400, css * 1.1))])
    .range([H - M.b, M.t])
    .nice();
  const line = series.map((p, i) => `${i ? "L" : "M"}${x(p.t).toFixed(1)} ${y(Math.min(p.c, y.domain()[1])).toFixed(1)}`).join(" ");

  return (
    <section id={massBalance.anchor} className="section mass" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{massBalance.title}</h2>
      <p className="lede">{massBalance.intro}</p>

      <div className="mass-grid">
        <div className="mass-controls">
          <fieldset className="levels">
            <legend>Tap: creatinine production (illustrative)</legend>
            {productionSettings.map((p) => (
              <label key={p.id} className="level-option">
                <input type="radio" name={`${id}-prod`} checked={prod === p.id} onChange={() => setProd(p.id)} />
                <span>
                  {p.label}, {p.rate} micromol/h
                </span>
              </label>
            ))}
          </fieldset>
          <label htmlFor={`${id}-k`} className="slider-label">
            Drain: clearance after hour {DROP_AT_H}
            <output htmlFor={`${id}-k`} className="num">
              {clearance} mL/min
            </output>
          </label>
          <input
            id={`${id}-k`}
            type="range"
            min={10}
            max={120}
            step={5}
            value={clearance}
            onChange={(e) => setClearance(Number(e.target.value))}
            aria-valuetext={`${clearance} millilitres per minute`}
          />
          <p className="hint">Before hour {DROP_AT_H} clearance is {BASELINE_CLEARANCE_ML_MIN} mL/min.</p>
        </div>

        <figure className="mass-figure">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${id}-cap`}>
            <g className="axis">
              {y.ticks(5).map((v) => (
                <g key={v}>
                  <line x1={M.l} x2={W - M.r} y1={y(v)} y2={y(v)} className="grid" />
                  <text x={M.l - 8} y={y(v) + 5} textAnchor="end">
                    {v}
                  </text>
                </g>
              ))}
              {[0, 12, 24, 48, 72, 96].map((v) => (
                <text key={v} x={x(v)} y={H - M.b + 22} textAnchor="middle">
                  {v}
                </text>
              ))}
              <text x={(M.l + W - M.r) / 2} y={H - 4} textAnchor="middle">
                Time (hours)
              </text>
              <text transform={`translate(16 ${(M.t + H - M.b) / 2}) rotate(-90)`} textAnchor="middle">
                micromol/L
              </text>
            </g>
            <line x1={x(DROP_AT_H)} x2={x(DROP_AT_H)} y1={M.t} y2={H - M.b} className="event" />
            <text x={x(DROP_AT_H) + 6} y={M.t + 14} className="event-label">
              clearance falls
            </text>
            {css <= y.domain()[1] && (
              <>
                <line x1={x(DROP_AT_H)} x2={W - M.r} y1={y(css)} y2={y(css)} className="steady" />
                <text x={W - M.r} y={y(css) - 6} textAnchor="end" className="event-label">
                  new steady state
                </text>
              </>
            )}
            <path d={line} className="trace" />
          </svg>
          <figcaption id={`${id}-cap`}>
            Illustrative plasma creatinine over {HORIZON_H} hours. It starts at {fmt(baseline)} micromol/L and, after clearance falls to {clearance} mL/min at hour {DROP_AT_H},
            reaches {fmt(at(series, 24).c)} by hour 24 and {fmt(end.c)} by hour {HORIZON_H}, heading for {fmt(css)}.
          </figcaption>
        </figure>
      </div>

      <div className="table-scroll" tabIndex={0} role="region" aria-label="Model readings, scrolls sideways on small screens">
      <table className="readout">
        <caption>Readings from the model (illustrative)</caption>
        <thead>
          <tr>
            <th scope="col">Hour</th>
            <th scope="col">Concentration (micromol/L)</th>
            <th scope="col">Amount in body (mmol)</th>
            <th scope="col">Removed (micromol/h)</th>
            <th scope="col">Made (micromol/h)</th>
          </tr>
        </thead>
        <tbody>
          {[DROP_AT_H, 24, 48, HORIZON_H].map((t) => {
            const p = at(series, t);
            return (
              <tr key={t}>
                <th scope="row">{t}</th>
                <td>{fmt(p.c)}</td>
                <td>{(p.amount / 1000).toFixed(1)}</td>
                <td>{fmt(p.removal)}</td>
                <td>{G}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      </div>
      <p className="mass-summary">
        While removal is below production the amount rises. New steady state: {fmt(css)} micromol/L. Time constant: {tau.toFixed(0)} hours, so about two thirds of the way there
        after {tau.toFixed(0)} hours. Time step {DT_H} h; volume {VOLUME_L} L.
      </p>

      <details className="assumptions" open>
        <summary>Assumptions and limits</summary>
        <ul>
          {massBalance.assumptions.map((a, i) => (
            <li key={i}>
              {a.text}
              <Markers refs={"refs" in a ? a.refs : undefined} scope={`mass-${i}`} />
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
