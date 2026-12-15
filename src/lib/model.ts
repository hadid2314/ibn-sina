/**
 * A deliberately simple teaching model of systolic heart failure over time.
 * t runs from 0 (healthy) to 1 (decompensated). Numbers are illustrative,
 * chosen to sit in textbook ranges, not fitted to patient data.
 */
export function heartState(t: number) {
  const contractility = 1 - 0.55 * t; // fraction of normal
  const edv = 120 + 110 * t; // end-diastolic volume, mL
  const sv = strokeVolume(edv, contractility);
  const hr = 70 + 30 * t; // sympathetic drive, beats/min
  const ef = sv / edv;
  const co = (hr * sv) / 1000; // L/min
  return { contractility, edv, sv, hr, ef, co };
}

/** Frank–Starling relationship: stroke volume rises with preload, then plateaus. */
export function strokeVolume(edv: number, contractility: number) {
  const svMax = 115 * contractility;
  return Math.max(0, svMax * (1 - Math.exp(-(edv - 40) / 55)));
}

export const stages = [
  { at: 0, name: "Healthy heart", text: "Normal contractility. Stroke volume rises briskly as filling increases." },
  { at: 0.2, name: "Myocardial injury", text: "An infarct removes working muscle. Contractility falls, so each beat ejects less." },
  { at: 0.45, name: "Compensation", text: "Sympathetic drive and the RAAS hold cardiac output up by raising heart rate and filling." },
  { at: 0.7, name: "Remodelling", text: "The ventricle dilates. More stretch buys less extra stroke volume on a flatter curve." },
  { at: 0.9, name: "Decompensation", text: "Output can no longer meet demand. Raised filling pressures back up into the lungs." },
] as const;

export function stageAt(t: number) {
  return [...stages].reverse().find((s) => t >= s.at) ?? stages[0];
}
