/**
 * One-compartment creatinine mass balance for teaching. Illustrative only:
 * never use it as a clinical calculator.
 *
 * Amount A (micromol) changes by production G (micromol/h) minus removal
 * K × C, where K is clearance (L/h) and C = A / V (micromol/L).
 * Explicit Euler steps of dt hours; the amount is never allowed below zero.
 */
export const VOLUME_L = 42;
export const DT_H = 0.25;
export const BASELINE_CLEARANCE_ML_MIN = 100;
export const DROP_AT_H = 12;
export const HORIZON_H = 96;

export const productionSettings = [
  { id: "low", label: "Low muscle mass", rate: 350 },
  { id: "typical", label: "Typical", rate: 500 },
  { id: "high", label: "High muscle mass", rate: 650 },
] as const;

export const mlMinToLH = (mlMin: number) => (mlMin * 60) / 1000;

export type Point = { t: number; c: number; amount: number; removal: number };

export function simulate(productionPerH: number, clearanceAfterMlMin: number, volumeL = VOLUME_L): Point[] {
  const k0 = mlMinToLH(BASELINE_CLEARANCE_ML_MIN);
  const k1 = mlMinToLH(clearanceAfterMlMin);
  // Start at the baseline steady state, where removal equals production.
  let amount = (productionPerH / k0) * volumeL;
  const out: Point[] = [];
  for (let i = 0; i <= HORIZON_H / DT_H; i++) {
    const t = i * DT_H;
    const k = t < DROP_AT_H ? k0 : k1;
    const c = amount / volumeL;
    const removal = k * c;
    out.push({ t, c, amount, removal });
    amount = Math.max(0, amount + (productionPerH - removal) * DT_H);
  }
  return out;
}

export function steadyState(productionPerH: number, clearanceMlMin: number) {
  return productionPerH / mlMinToLH(clearanceMlMin);
}

export function timeConstantH(clearanceMlMin: number, volumeL = VOLUME_L) {
  return volumeL / mlMinToLH(clearanceMlMin);
}

export function at(series: Point[], t: number) {
  return series[Math.round(t / DT_H)];
}
