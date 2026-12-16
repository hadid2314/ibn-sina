/**
 * Reads a free-text patient log note and pulls out what a student would chart:
 * observations, blood and bedside results, and suggested condition or presentation tags.
 * Pure string matching in the browser. Nothing is sent anywhere, and nothing here is a diagnosis:
 * every suggestion is shown to the learner, who keeps or removes it.
 */
import { allEntries, getMlaEntry, mlaName } from "@/content/mla";

export type Reading = { label: string; value: string };
export type Suggestion = { slug: string; kind: "condition" | "presentation"; name: string; because: string };
export type Breakdown = { patient: Reading[]; obs: Reading[]; bloods: Reading[]; seen: string; suggestions: Suggestion[] };

const num = String.raw`(\d+(?:\.\d+)?)`;

/** Observations: name pattern, then how to read the value. */
const OBS: { label: string; re: RegExp; unit?: string }[] = [
  { label: "Oxygen saturation", re: new RegExp(String.raw`\b(?:sats?|spo2|sp02|o2 sats?|saturations?)\s*(?:of|=|:|was|were|at)?\s*${num}\s*%?`, "i"), unit: "%" },
  { label: "Heart rate", re: new RegExp(String.raw`\b(?:hr|heart rate|pulse|p)\s*(?:of|=|:|was)?\s*${num}\b`, "i"), unit: "/min" },
  { label: "Blood pressure", re: /\b(?:bp|blood pressure)\s*(?:of|=|:|was)?\s*(\d{2,3}\s*\/\s*\d{2,3})/i, unit: "mmHg" },
  { label: "Respiratory rate", re: new RegExp(String.raw`\b(?:rr|resp(?:iratory)? rate|resps)\s*(?:of|=|:|was)?\s*${num}\b`, "i"), unit: "/min" },
  { label: "Temperature", re: new RegExp(String.raw`\b(?:temp(?:erature)?|t)\s*(?:of|=|:|was)?\s*${num}\s*(?:°\s*c|c\b)?`, "i"), unit: "°C" },
  { label: "GCS", re: /\bgcs\s*(?:of|=|:|was)?\s*(\d{1,2}(?:\s*\/\s*15)?)/i },
  { label: "NEWS2", re: /\bnews2?\s*(?:score)?\s*(?:of|=|:|was)?\s*(\d{1,2})\b/i },
  { label: "Capillary glucose", re: new RegExp(String.raw`\b(?:cbg|bm|capillary glucose)\s*(?:of|=|:|was)?\s*${num}`, "i"), unit: "mmol/L" },
];

/** Blood and bedside tests. The value is a number or a word such as high, low or raised. */
const TESTS: [string, string][] = [
  ["Haemoglobin", "hb|haemoglobin|hgb"],
  ["White cells", "wcc|white cells?|wbc"],
  ["Neutrophils", "neuts?|neutrophils"],
  ["Platelets", "plts?|platelets"],
  ["CRP", "crp"],
  ["Sodium", "na|sodium"],
  ["Potassium", "k|potassium"],
  ["Urea", "urea"],
  ["Creatinine", "creat(?:inine)?|cr"],
  ["eGFR", "egfr"],
  ["Bilirubin", "bili(?:rubin)?"],
  ["ALT", "alt"],
  ["ALP", "alp"],
  ["Albumin", "alb(?:umin)?"],
  ["Lipase", "lipase"],
  ["Amylase", "amylase"],
  ["INR", "inr"],
  ["Troponin", "trop(?:onin)?"],
  ["Lactate", "lactate|lac"],
  ["Glucose", "glucose"],
  ["Ketones", "ketones"],
  ["pH", "ph"],
  ["pCO2", "pco2"],
  ["pO2", "po2"],
  ["Bicarbonate", "hco3|bicarb(?:onate)?"],
  ["D-dimer", "d-?dimer"],
  ["BNP", "nt-?probnp|bnp"],
  ["Ferritin", "ferritin"],
  ["TSH", "tsh"],
  ["HbA1c", "hba1c"],
  ["Calcium", "ca|calcium|adj(?:usted)? ca"],
  ["Magnesium", "mg|magnesium"],
];
const WORD = "(?:very\\s+)?(?:high|low|raised|elevated|normal|deranged|up|down|positive|negative|ok|okay|↑|↓)";

/** Common ward shorthand and words, mapped to content map slugs. Order does not matter. */
const SHORTHAND: [RegExp, string][] = [
  [/\b(bloat(ing|ed)?|distended|distension|swollen (abdomen|tummy|belly))\b/i, "abdominal-distension"],
  [/\b(abdo(minal|men)?|tummy|stomach|belly)\b[^.;\n]{0,70}\bpains?\b/i, "abdominal-pain"],
  [/\b(pains?|ache|cramps?)\b[^.;\n]{0,30}\b(abdo(minal|men)?|tummy|stomach|belly)\b/i, "abdominal-pain"],
  [/\b(constipat(ed|ion)|not opened (his|her|their) bowels)\b/i, "constipation-presentation"],
  [/\b(change in bowel habit|bowel habit change)\b/i, "bowel-habit-change"],
  [/\b(dysuria|burning (when|on) (passing urine|peeing)|frequency|urgency)\b/i, "urinary-symptoms"],
  [/\b(night sweats)\b/i, "night-sweats"],
  [/\b(loss of appetite|reduced appetite|anorexia)\b/i, "appetite-change"],
  [/\b(sob|sobo[e]?|breathless(ness)?|short of breath|dyspno[e]?a)\b/i, "breathlessness"],
  [/\b(cp|chest pain|central chest pain|chest tightness)\b/i, "chest-pain"],
  [/\b(abdo(minal)? pain|epigastric pain|ruq pain|luq pain|rif pain|lif pain|abdo pain)\b/i, "abdominal-pain"],
  [/\b(n&v|n \+ v|vomit(ing|ed)?|being sick)\b/i, "vomiting"],
  [/\b(nause(a|ous))\b/i, "nausea"],
  [/\b(d&v|diarrho?ea|loose stools?)\b/i, "diarrhoea"],
  [/\b(pr bleed(ing)?|rectal bleed(ing)?|fresh red blood)\b/i, "bleeding-per-rectum"],
  [/\b(haematemesis|vomit(ing|ed)? blood|coffee[- ]ground)\b/i, "haematemesis"],
  [/\b(mela?ena|black (tarry )?stools?)\b/i, "melaena"],
  [/\b(jaundic(e|ed)|yellow sclera[e]?|icteric)\b/i, "jaundice"],
  [/\b(fever|febrile|pyrexi(a|al)|spiking)\b/i, "fever"],
  [/\b(cough(ing)?)\b/i, "cough"],
  [/\b(wheez(e|y|ing))\b/i, "wheeze"],
  [/\b(haemoptysis|coughing up blood)\b/i, "haemoptysis"],
  [/\b(headache|ha)\b/i, "headache"],
  [/\b(palpitations?)\b/i, "palpitations"],
  [/\b(collapse[d]?|syncope|faint(ed)?|blackout)\b/i, "blackouts-and-faints"],
  [/\b(confus(ed|ion)|delirious|acutely confused)\b/i, "confusion-acute-and-chronic"],
  [/\b(weight loss|lost weight)\b/i, "weight-loss"],
  [/\b(dysphagia|difficulty swallowing)\b/i, "swallowing-problems"],
  [/\b(oedema|ankle swelling|swollen ankles?)\b/i, "peripheral-oedema-and-ankle-swelling"],
  [/\b(fall|fell|falls)\b/i, "falls"],
  [/\b(seizure|fit(ting)?)\b/i, "fits-seizures"],
  [/\b(back pain|lbp)\b/i, "back-pain"],
  [/\b(dizz(y|iness)|light[- ]headed)\b/i, "dizziness"],
  [/\b(haematuria|blood in (the )?urine)\b/i, "haematuria"],
  [/\b(rash)\b/i, "skin-rash-acute-and-chronic"],
  [/\b(itch(y|ing)?|pruritus)\b/i, "pruritus"],
  [/\b(tired(ness)?|fatigue|lethargy|lethargic)\b/i, "fatigue"],
  [/\b(low mood|depressed mood)\b/i, "altered-mood"],
  [/\b(hypotensi(on|ve)|low bp)\b/i, "low-blood-pressure"],
  [/\b(hypertensi(on|ve)|high bp|htn)\b/i, "high-blood-pressure"],
  [/\b(oliguri(a|c)|anuri(a|c)|low urine output|not passing urine)\b/i, "oliguria-anuria"],
  [/\b(stridor)\b/i, "stridor"],
  [/\b(acs|nstemi|stemi|mi|heart attack|unstable angina)\b/i, "acute-coronary-syndromes"],
  [/\b(pe|pulmonary embol(us|ism))\b/i, "pulmonary-embolism"],
  [/\b(dvt)\b/i, "deep-vein-thrombosis"],
  [/\b(copd|ecopd|iecopd)\b/i, "chronic-obstructive-pulmonary-disease-copd"],
  [/\b(cap|hap|pneumonia|lrti|chest infection)\b/i, "pneumonia"],
  [/\b(aki)\b/i, "acute-kidney-injury"],
  [/\b(ckd)\b/i, "chronic-kidney-disease"],
  [/\b(uti|urosepsis)\b/i, "urinary-tract-infection"],
  [/\b(dka)\b/i, "diabetic-ketoacidosis-dka"],
  [/\b(hhs)\b/i, "hyperosmolar-hyperglycaemic-state-hhs"],
  [/\b(t1dm|t2dm|diabetic|diabetes)\b/i, "diabetes-mellitus"],
  [/\b(af|atrial fibrillation|flutter|svt)\b/i, "tachyarrhythmias"],
  [/\b(hf|ccf|lvf|heart failure)\b/i, "heart-failure"],
  [/\b(cva|stroke)\b/i, "stroke"],
  [/\b(tia)\b/i, "transient-ischaemic-attacks-tia"],
  [/\b(sah)\b/i, "subarachnoid-haemorrhage"],
  [/\b(ugib|upper gi bleed)\b/i, "gi-bleeding"],
  [/\b(sbo|bowel obstruction)\b/i, "intestinal-obstruction"],
  [/\b(gord|gerd|reflux)\b/i, "gord"],
  [/\b(ibd|crohn'?s|ulcerative colitis|uc)\b/i, "ibd"],
  [/\b(pud|peptic ulcer)\b/i, "peptic-ulcer-disease"],
  [/\b(gallstones?|biliary colic)\b/i, "gallstones"],
  [/\b(sepsis|septic)\b/i, "sepsis"],
  [/\b(anaemi(a|c))\b/i, "anaemia"],
  [/\b(hypo(glycaemia)?)\b/i, "hypoglycaemia"],
  [/\b(hyperkalaemi(a|c)|hypokalaemi(a|c))\b/i, "hyperkalaemia-hypokalaemia"],
  [/\b(hyponatraemi(a|c)|hypernatraemi(a|c))\b/i, "hyponatraemia-hypernatraemia"],
  [/\b(ptx|pneumothorax)\b/i, "pneumothorax"],
  [/\b(asthma(tic)?)\b/i, "asthma"],
  [/\b(cellulitis)\b/i, "cellulitis"],
  [/\b(od|overdose)\b/i, "drug-overdose"],
];

const STOP = new Set(["shock", "falls", "cough", "fever", "labour", "anaemia", "jaundice", "vaccination", "burns", "abscess", "obesity"]);

/** Clinical words, to read past typing slips such as "adominal" or "breathlesness". */
const EXTRA = "abdominal abdomen bloating bloated distension distended breathless breathlessness vomiting nausea diarrhoea constipation jaundice haematemesis melaena palpitations headache confusion seizure dizziness weakness numbness tingling swelling oedema cough wheeze haemoptysis fever rigors sweats weight appetite fatigue lethargy chest epigastric tenderness guarding dysphagia dyspnoea syncope collapse pneumonia sepsis pancreatitis appendicitis cholecystitis gallstones diverticulitis obstruction haematuria dysuria frequency urgency retention itching pruritus tachycardia hypotension hypertension intermittent constant diffuse localised radiating sudden gradual";
const VOCAB = new Set([...EXTRA.split(" "), ...allEntries.flatMap((e) => mlaName(e).toLowerCase().split(/[^a-z]+/))].filter((w) => w.length >= 5));
function close(a: string, b: string, max: number) {
  if (Math.abs(a.length - b.length) > max) return false;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length] <= max;
}
/** Replaces near-misses of clinical words with the word itself. Short words are left alone. */
export function tidy(text: string) {
  return text.replace(/[A-Za-z]{5,}/g, (w) => {
    const lw = w.toLowerCase();
    if (VOCAB.has(lw)) return w;
    const max = lw.length >= 9 ? 2 : 1;
    for (const v of VOCAB) if (v[0] === lw[0] && close(lw, v, max)) return v;
    return w;
  });
}

const NUMWORD: Record<string, string> = { a: "1", an: "1", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", few: "a few", several: "several" };
function findPatient(text: string): Reading[] {
  const out: Reading[] = [];
  const age =
    text.match(/\b(\d{1,3})\s*(?:-|\s)?(?:yrs?|years?|y)(?:\s*\/?\s*o(?:ld)?)?\b/i) ??
    text.match(/\baged?\s*(\d{1,3})\b/i) ??
    text.match(/\b(\d{1,3})\s*(?:m|f)\b/i);
  const decade = text.match(/\bin (?:his|her|their) (\d0)s\b/i);
  if (age) out.push({ label: "Age", value: `${age[1]} years` });
  else if (decade) out.push({ label: "Age", value: `${decade[1]}s` });
  const sex = text.match(/\b(male|man|gentleman|boy|female|woman|lady|girl)\b/i) ?? text.match(/\b\d{1,3}\s*(m|f)\b/i);
  if (sex) out.push({ label: "Sex", value: /^(f|female|woman|lady|girl)$/i.test(sex[1]) ? "Female" : "Male" });
  const dur = text.match(/\b(?:past|last|for|over)\s+(a|an|one|two|three|four|five|six|seven|few|several|\d+)\s+(hours?|hrs?|days?|weeks?|wks?|months?|years?)\b/i) ?? text.match(/\b(\d+)\s*(hours?|hrs?|days?|weeks?|wks?|months?)\s*(?:hx|history|ago)\b/i);
  if (dur) out.push({ label: "Duration", value: `${NUMWORD[dur[1].toLowerCase()] ?? dur[1]} ${dur[2].replace(/^hrs?$/i, "hours").replace(/^wks?$/i, "weeks")}` });
  const pattern = text.match(/\b(intermittent|constant|colicky|sudden(?: onset)?|gradual(?: onset)?|worse after food|after (?:a )?fatty meal|radiat(?:es|ing) to the back)\b/i);
  if (pattern) out.push({ label: "Pattern", value: pattern[1].toLowerCase() });
  return out;
}

function findObs(text: string): Reading[] {
  const out: Reading[] = [];
  for (const o of OBS) {
    const m = text.match(o.re);
    if (m) out.push({ label: o.label, value: `${m[1].replace(/\s+/g, "")}${o.unit && !m[1].includes("/15") ? ` ${o.unit}` : ""}`.trim() });
  }
  return out;
}

function findBloods(text: string): Reading[] {
  const out: Reading[] = [];
  for (const [label, names] of TESTS) {
    const re = new RegExp(String.raw`(?:^|[\s,;(])(?:${names})\s*(?:of|=|:|was|came back|is)?\s*(${WORD}|[<>]?\s*\d+(?:\.\d+)?(?:\s*(?:x\s*10\^?9|mmol\/l|µmol\/l|umol\/l|g\/l|ng\/l|u\/l|iu\/l|%))?)`, "i");
    const m = text.match(re);
    if (m) out.push({ label, value: m[1].trim() });
  }
  return out;
}

/** Words in the note that name a content map entry outright, such as "pancreatitis" or "gallstones". */
function findNamed(text: string): Suggestion[] {
  const lower = ` ${text.toLowerCase()} `;
  const hits: Suggestion[] = [];
  for (const e of allEntries) {
    const name = mlaName(e).toLowerCase();
    const short = name.split(/[(,:]/)[0].trim();
    if (short.length < 6 || STOP.has(short)) continue;
    if (new RegExp(String.raw`[^a-z]${short.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[^a-z]`).test(lower)) {
      hits.push({ slug: e.slug, kind: e.kind, name: mlaName(e), because: `you wrote "${short}"` });
    }
  }
  return hits;
}

export function breakdown(text: string): Breakdown {
  const raw = text.trim();
  if (!raw) return { patient: [], obs: [], bloods: [], seen: "", suggestions: [] };
  const t = tidy(raw);
  const patient = findPatient(t);
  const obs = findObs(t);
  const bloods = findBloods(t);
  const seen = new Map<string, Suggestion>();
  for (const [re, slug] of SHORTHAND) {
    const m = t.match(re);
    const e = getMlaEntry(slug);
    if (m && e && !seen.has(slug)) seen.set(slug, { slug, kind: e.kind, name: mlaName(e), because: `you wrote "${m[0]}"` });
  }
  for (const s of findNamed(t)) if (!seen.has(s.slug)) seen.set(s.slug, s);
  return { patient, obs, bloods, seen: raw, suggestions: [...seen.values()] };
}
