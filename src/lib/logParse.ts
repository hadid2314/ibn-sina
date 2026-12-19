/**
 * Reads a free-text patient log note and pulls out what a student would chart: who the patient is,
 * observations, blood, gas and urine results (with typical-range flags), examination, ECG and imaging
 * findings, pertinent negatives, and suggested condition or presentation tags.
 *
 * Pure string matching in the browser. Nothing is sent anywhere, and nothing here is a diagnosis: every
 * suggestion is shown to the learner, who keeps or removes it. Ranges are typical adult ones for orientation.
 *
 * The vocabulary lives in `logLexicon.ts`. This file is the reader:
 * 1. tidy typing slips ("adominal" → "abdominal"),
 * 2. read numbers next to names ("HR 110", "heart rate of 110 bpm", "CRT 2", "Na 128 → 122", "raised CRP"),
 *    and numbers that carry their own unit ("110 bpm", "38.5°C", "92% on air", "120/80"),
 * 3. find findings and terms, and decide for each mention whether the note says it is present, absent
 *    ("no chest pain", "denies SOB", "fever: nil"), suspected ("?PE", "r/o ACS"), past history ("PMH: AF")
 *    or a relative's ("FHx of bowel cancer").
 */
import { allEntries, getMlaEntry, mlaName } from "@/content/mla";
import {
  BLOODS, FAMILY, HISTORY, NEGATION, OBS, PANELS, POST_NEGATION, RESET, SIGNS, SUSPECTED, TERMS, URINE_DIP, WORD_VALUE, wordFlag,
  type Measure, type Names, type Range, type Sex,
} from "./logLexicon";

export type Flag = "high" | "low" | "abnormal" | "positive";
export type Reading = { label: string; value: string; flag?: Flag; range?: string };
export type Status = "present" | "suspected" | "history" | "negated" | "family";
export type Finding = { label: string; group: string; status: "present" | "suspected"; because: string };
export type Suggestion = {
  slug: string;
  kind: "condition" | "presentation";
  name: string;
  because: string;
  status?: "suspected" | "history";
  /** The specific thing written, when the content map entry is broader ("Atrial fibrillation" under Tachyarrhythmias). */
  detail?: string;
};
export type Breakdown = {
  patient: Reading[];
  obs: Reading[];
  bloods: Reading[];
  urine: Reading[];
  signs: Finding[];
  /** Things the note says are absent. Worth recording: they narrow the differential. */
  negatives: string[];
  family: string[];
  seen: string;
  suggestions: Suggestion[];
};

/* ------------------------------------------------------------------ regex helpers */

const L = "(?<![A-Za-z0-9])";
const R = "(?![A-Za-z0-9])";

/** A space in an alias matches spaces or hyphens; " ?" makes them optional. Spaces inside [] are left alone. */
function fragment(alias: string) {
  let out = "";
  let depth = 0;
  for (let i = 0; i < alias.length; i++) {
    const c = alias[i];
    if (c === "\\") {
      out += c + (alias[i + 1] ?? "");
      i++;
      continue;
    }
    if (c === "[") depth++;
    if (c === "]") depth = Math.max(0, depth - 1);
    // A hyphen also matches a space: "non-blanching" finds "non blanching".
    if (c === "-" && depth === 0) {
      out += "[\\s-]";
      continue;
    }
    if (c === " " && depth === 0) {
      if (alias[i + 1] === "?") {
        out += "[\\s-]*";
        i++;
      } else out += "[\\s-]+";
      continue;
    }
    out += c;
  }
  return out;
}
const alt = (xs: string[]) => xs.map(fragment).join("|");

type Compiled = { re: RegExp }[];
const cache = new Map<Names, Compiled>();
function compile(names: Names, before = "", after = "", end = R): Compiled {
  const key = before || after ? undefined : names;
  if (key && cache.has(key)) return cache.get(key)!;
  const out: Compiled = [];
  if (names.ci?.length) out.push({ re: new RegExp(`${before}${L}(?:${alt(names.ci)})${end}${after}`, "gi") });
  if (names.cs?.length) out.push({ re: new RegExp(`${before}${L}(?:${alt(names.cs)})${end}${after}`, "g") });
  if (key) cache.set(key, out);
  return out;
}

type Hit = { start: number; end: number; text: string; groups: (string | undefined)[] };
function hits(compiled: Compiled, text: string): Hit[] {
  const out: Hit[] = [];
  for (const { re } of compiled) {
    re.lastIndex = 0;
    for (const m of text.matchAll(re)) out.push({ start: m.index!, end: m.index! + m[0].length, text: m[0], groups: m.slice(1) });
  }
  return out.sort((a, b) => a.start - b.start);
}

/* ------------------------------------------------------------------ typing slips */

const EXTRA =
  "abdominal abdomen bloating bloated distension distended breathless breathlessness vomiting nausea diarrhoea constipation constipated jaundice jaundiced haematemesis melaena palpitations headache confusion confused seizure dizziness weakness numbness tingling swelling swollen oedema cough coughing wheeze wheezy haemoptysis fever feverish rigors sweats weight appetite fatigue lethargy lethargic chest epigastric tenderness tender guarding rebound dysphagia dyspnoea syncope collapse collapsed pneumonia sepsis septic pancreatitis appendicitis cholecystitis cholangitis gallstones diverticulitis obstruction haematuria dysuria frequency urgency retention itching pruritus tachycardia tachycardic bradycardia bradycardic tachypnoeic hypotension hypotensive hypertension hypertensive intermittent constant diffuse localised radiating sudden gradual crackles bibasal creps consolidation effusion murmur systolic diastolic peripheral pitting clubbing cyanosis cyanosed pallor icteric hepatomegaly splenomegaly ascites asterixis meningism photophobia hemiparesis dysarthria aphasia nystagmus ataxia tremor papilloedema petechial purpuric blanching bruising cellulitis erythema ulcer urticaria anaphylaxis haemoglobin platelets neutrophils creatinine potassium sodium calcium magnesium phosphate bilirubin albumin troponin lactate glucose ketones bicarbonate saturations temperature respiratory pressure capillary refill irregular irregularly orthopnoea exertion exertional pleuritic colicky crushing tearing radiates radiating nocturia hesitancy incontinence menorrhagia dysmenorrhoea amenorrhoea dyspareunia postmenopausal pregnancy pregnant miscarriage ectopic delirium dementia hallucinations delusions suicidal overdose paracetamol withdrawal alcohol dehydrated dehydration diabetic diabetes ketoacidosis hypoglycaemia hyperkalaemia hyponatraemia anaemia anaemic thrombocytopenia neutropenia fibrillation flutter infarction embolism thrombosis aneurysm dissection pneumothorax asthma bronchiectasis emphysema exacerbation infection urosepsis pyelonephritis meningitis encephalitis cirrhosis hepatitis varices haemorrhoids fissure abscess fracture osteoporosis arthritis gout pyrexial apyrexial afebrile hypoxic hypoxia hypoxaemic saturating desaturating hypothermic tachypnoea bradycardia jaundiced icterus septic shocked collapsed vomited vomits diarrhoeal nauseated nauseous breathing bleeding bleeds degrees degree seconds minutes hours weeks months years litres units";

/**
 * Spells out the phrasings a simple alias pattern stands for ("dyspno?e(?:a|ic)" → dyspnoea, dyspnea, dyspnoeic,
 * dyspneic), so every word in the vocabulary can be recognised through a typing slip. Patterns with open-ended
 * parts (digits, +, *) give only what can be spelled out; lookarounds are dropped.
 */
export function expand(alias: string, cap = 64): string[] {
  let i = 0;
  const seq = (): string[] | null => {
    let acc = [""];
    while (i < alias.length && alias[i] !== ")" && alias[i] !== "|") {
      let atom: string[] | null;
      const c = alias[i];
      if (c === "(") {
        if (alias.startsWith("(?=", i) || alias.startsWith("(?!", i) || alias.startsWith("(?<=", i) || alias.startsWith("(?<!", i)) {
          let depth = 0;
          for (; i < alias.length; i++) {
            if (alias[i] === "\\") { i++; continue; }
            if (alias[i] === "(") depth++;
            if (alias[i] === ")" && --depth === 0) break;
          }
          i++;
          continue;
        }
        i += alias.startsWith("(?:", i) ? 3 : 1;
        atom = alts();
        i++; // ")"
      } else if (c === "[") {
        const end = alias.indexOf("]", i);
        const body = alias.slice(i + 1, end);
        i = end + 1;
        atom = body.length <= 4 && !body.includes("\\") && !/^\^/.test(body) ? [...body.replace(/^-|-$/, "-")].filter((x, k, a) => !(x === "-" && k > 0 && k < a.length - 1)) : null;
      } else if (c === "\\") {
        const n = alias[i + 1];
        i += 2;
        atom = n === "s" ? [" "] : /[dwbDWSB]/.test(n) ? null : [n];
      } else if (c === "." || c === "^" || c === "$") {
        i++;
        atom = c === "." ? null : [""];
      } else {
        i++;
        atom = [c];
      }
      if (alias[i] === "?" ) {
        i++;
        if (atom) atom = [...atom, ""];
      } else if (alias[i] === "+" || alias[i] === "*" || alias[i] === "{") {
        if (alias[i] === "{") i = alias.indexOf("}", i);
        i++;
        if (atom && alias[i - 1] === "*") atom = [...atom, ""];
      }
      if (!atom) return null;
      const next: string[] = [];
      for (const a of acc) for (const b of atom) if (next.length < cap) next.push(a + b);
      acc = next;
    }
    return acc;
  };
  const alts = (): string[] | null => {
    const out: string[] = [];
    let any = false;
    for (;;) {
      const s = seq();
      if (s) { out.push(...s); any = true; }
      if (alias[i] === "|") { i++; continue; }
      break;
    }
    return any ? out.slice(0, cap) : null;
  };
  return alts() ?? [];
}

function aliasWords(list: { ci?: string[] }[]) {
  const out: string[] = [];
  for (const n of list) for (const a of n.ci ?? []) for (const s of expand(a)) out.push(...s.toLowerCase().split(/[^a-z]+/));
  return out;
}
const VOCAB_LIST = [
  ...EXTRA.split(" "),
  ...aliasWords(TERMS),
  ...aliasWords(SIGNS.map((s) => s.names)),
  ...aliasWords([...OBS, ...BLOODS].map((m) => m.names)),
  ...allEntries.flatMap((e) => mlaName(e).toLowerCase().split(/[^a-z]+/)),
].filter((w) => w.length >= 5);
const VOCAB = new Set(VOCAB_LIST);
const BY_FIRST = new Map<string, string[]>();
for (const w of VOCAB) BY_FIRST.set(w[0], [...(BY_FIRST.get(w[0]) ?? []), w]);
/** Ordinary words that sit one letter away from a clinical word and must stay as written. */
const COMMON = "about above across after again against almost alone along already although always among another answer anyone anything around asked asking based because become before began behind being believe below beside better between beyond bring brought build built called calling cannot carried carry catch caught cause certain chair change check child children choose class clean cleaning clear close closer coming cooking could count couple course cover daily daughter daughters doing doors dress drink drinks drive drove during early earth eight either empty enough entire evening event every everyone exactly example family father favourite fewer field final finally first floor follow foods force forward found friend friends front funny garden getting given giving going great green group grown guess happen happy hardly having heard heart heavy hello helped helping highly himself history holding hoping hotel house housing however hundred husband itself kitchen known large later laugh learn least leave leaving letter light liked likes listen little lived lives living local longer looked looking loved lovely lunch makes making married matter maybe meant meeting middle might minute moment money month morning mostly mother moved movie music myself nearly never night nobody noise nothing notice number often older order other others outside owner paper parent parents party passed people perhaps person phone picked piece place plans plant played playing please plenty point position pretty probably problem program proper public quiet quite radio rather reach ready really reason recent record remember report right river round running school second seemed seems sending sense shall share short should shown sides since single sister sitting small smile social someone something sometimes somewhere sorry sound speak spent sport stand start started station still stood story street strong student study stuff sugar summer sunny table taken talked talking taught telling tells thank thanks their there these thing things think third those though thought three through times title today together tomorrow tonight total touch toward tried truly trying turned twice under until upset using usual usually visit visited voice waiting walked walking wanted wants watch watched water wearing weather weekend weekly weeks where whether which while white whole whose window within without woman women wonder words worked working world worried worry would write written wrong years yellow young yours";
const KEEP = new Set([...COMMON.split(" "), "fewer", "never", "lever", "sever", "couch", "sweet", "chess", "cheat", "color", "colon", "stool", "tired", "tried", "ultra", "dizzy", "lower", "power", "tower", "water", "later", "other", "order", "older", "under", "taken", "token", "faith", "paint", "point", "pains", "rains", "brain", "drain", "grain", "train", "these", "those", "there", "their", "where", "which", "while", "whole", "would", "could", "might", "night", "right", "light", "fight", "eight", "weigh", "worse", "horse", "nurse", "nurses", "cause", "pause", "house", "mouse", "stools", "stools", "couched", "fallen", "tended", "pained", "tablets", "letter", "better", "sister", "mister", "tested", "rested", "lesser", "passed", "missed", "pressed", "dressed", "blessed", "chests", "crashed", "cancel", "caring", "paying", "saying", "having", "living", "giving", "moving", "coming", "taking", "making", "walking", "talking", "eating", "seeing", "feeling", "looking", "wanting", "waiting", "sitting", "lying"]);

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
/**
 * Replaces near-misses of clinical words with the word itself: one slip in five to eight letters, two from nine.
 * Five-letter words must also keep their first two and last letters, so ordinary words are left alone.
 * Words under five letters are left alone: abbreviations are handled by the vocabulary itself.
 */
export function tidy(text: string) {
  return text.replace(/[A-Za-z]{5,}/g, (w) => {
    const lw = w.toLowerCase();
    if (VOCAB.has(lw) || KEEP.has(lw)) return w;
    const max = lw.length >= 9 ? 2 : 1;
    for (const v of BY_FIRST.get(lw[0]) ?? []) {
      if (lw.length === 5 && (v.length > 6 || v[1] !== lw[1] || v[v.length - 1] !== lw[4])) continue;
      if (close(lw, v, max)) return v;
    }
    return w;
  });
}

/**
 * Evens out spelling before reading: US to UK spellings ("anemia", "edema", "hemoptysis", "diarrhea"),
 * dotted abbreviations ("S.O.B.", "p.m.h.", "o.e.") and stretched letters ("soooo").
 */
export function normalise(text: string) {
  return text
    .replace(/(?<![A-Za-z])((?:[A-Za-z]\.){2,}[A-Za-z]?)(?![A-Za-z])\.?/g, (m) => (/^(?:e\.g|i\.e)\.?$/i.test(m) ? m : m.replace(/\./g, "")))
    .replace(/([a-z])\1{2,}/gi, "$1$1")
    .replace(/(?<![A-Za-z])(an|hyp[eo]r?|hypo|isch|leuk|septic|toxa|bacter|ur|vir|glyc|kal|natr|calc|ox|lipid)emi/gi, (_m, a: string) => `${a}${a === a.toUpperCase() && a.length > 1 ? "AE" : "ae"}mi`)
    .replace(/(?<![A-Za-z])(h)em(?=o|a|atem|aturia|optysis|olys|orrh|atom|odynam|oglobin)/gi, (_m, h: string) => `${h}aem`)
    .replace(/(?<![A-Za-z])(e)dem(a|atous)/gi, (_m, e: string, s: string) => `${e === "E" ? "O" : "o"}edem${s}`)
    .replace(/(?<![A-Za-z])(e)sophag/gi, (_m, e: string) => `${e === "E" ? "O" : "o"}esophag`)
    .replace(/(diarrh|dyspn|amenorrh|rhinorrh|otorrh|steatorrh|gonorrh)ea(?![a-z])/gi, "$1oea")
    .replace(/(?<![A-Za-z])(p)ediatric/gi, "$1aediatric")
    .replace(/(?<![A-Za-z])(f)ecal/gi, "$1aecal")
    .replace(/(?<![A-Za-z])(c)eliac/gi, "$1oeliac")
    .replace(/(?<![A-Za-z])(t)umor/gi, "$1umour")
    .replace(/(?<![A-Za-z])(c)olor/gi, "$1olour")
    .replace(/(?<![A-Za-z])(a)nesthe/gi, "$1naesthe");
}

/* ------------------------------------------------------------------ context: present, absent, suspected, past, family */

const TRIGGERS: { re: RegExp; status: Status }[] = [
  { re: new RegExp(`${L}(?:${NEGATION})${R}`, "gi"), status: "negated" },
  { re: new RegExp(`${L}(?:${SUSPECTED})${R}`, "gi"), status: "suspected" },
  { re: new RegExp(`${L}(?:${HISTORY})${R}`, "gi"), status: "history" },
  { re: new RegExp(`${L}(?:${FAMILY})${R}`, "gi"), status: "family" },
  { re: new RegExp(`${L}(?:${RESET})${R}`, "gi"), status: "present" },
];
const POST_NEG = new RegExp(POST_NEGATION, "i");
const DURATION_BEFORE = /(?:\d+\s*\/\s*(?:7|52|12)|\d+\s*-?\s*(?:hours?|hrs?|days?|weeks?|wks?|months?|years?|yrs?)|(?:a|one|two|three|few|several)\s+(?:days?|weeks?|months?))\s*$/i;
/** How far a "no" reaches along a clause. Long enough for "no chest pain, SOB, N&V or fever". */
const NEG_REACH = 70;

type Context = { clauses: [number, number][]; triggers: { start: number; end: number; status: Status }[] };
function context(text: string, spans: [number, number][] = []): Context {
  const clauses: [number, number][] = [];
  let s = 0;
  // A full stop ends a clause, but not inside "p.m.h." or "o.e.".
  const brk = /\n|;|!|\.(?=\s|$)(?<!(?:^|[\s.])[A-Za-z]\.)|\s-\s(?=[A-Z])/g;
  for (const m of text.matchAll(brk)) {
    clauses.push([s, m.index!]);
    s = m.index! + m[0].length;
  }
  clauses.push([s, text.length]);
  const triggers = TRIGGERS.flatMap(({ re, status }) => [...text.matchAll(re)].map((m) => ({ start: m.index!, end: m.index! + m[0].length, status })))
    // "2/7 hx of cough" and "3 day history of" describe this illness, not past history.
    .filter((tr) => !(tr.status === "history" && DURATION_BEFORE.test(text.slice(Math.max(0, tr.start - 16), tr.start))));
  triggers.sort((a, b) => a.start - b.start || b.end - a.end);
  // A shorter trigger inside a longer one ("has" in "mum has") does not count on its own.
  const kept: typeof triggers = [];
  for (const tr of triggers) {
    // A trigger that is part of a finding ("not drinking", "no growth") belongs to that finding.
    if (spans.some(([a, b]) => tr.start >= a && tr.end <= b)) continue;
    if (!kept.length || tr.start >= kept[kept.length - 1].end) kept.push(tr);
  }
  return { clauses, triggers: kept };
}

function statusAt(text: string, ctx: Context, start: number, end: number): Status {
  if (/\?\s*$/.test(text.slice(Math.max(0, start - 3), start))) return "suspected";
  // "?meningococcal sepsis": a question mark covers the words after it, up to the next comma.
  const before = text.slice(Math.max(0, start - 40), start);
  if (/(?:^|[\s,(])\?\s*[A-Za-z][^,;.\n?]*$/.test(before)) return "suspected";
  if (POST_NEG.test(text.slice(end, end + 12))) return "negated";
  const clause = ctx.clauses.find(([a, b]) => start >= a && start <= b) ?? [0, text.length];
  let last: { start: number; end: number; status: Status } | undefined;
  for (const t of ctx.triggers) {
    if (t.start < clause[0] || t.end > start) continue;
    last = t;
  }
  if (!last) return "present";
  if (last.status === "negated" && start - last.end > NEG_REACH) return "present";
  return last.status;
}

/* ------------------------------------------------------------------ numbers */

const NUM = String.raw`[<>≤≥]?\s*\d+(?:\.\d+)?`;
const SNUM = String.raw`[<>≤≥]?\s*[-−+]?\s*\d+(?:\.\d+)?`;
const UNIT = String.raw`(?:\s*(?:x\s*10\s*\^?\s*9(?:\s*\/\s*l)?|×\s*10\s*\^?\s*9(?:\s*\/\s*l)?|x\s*10\s*\^?\s*12(?:\s*\/\s*l)?|mmol\s*\/\s*l|mmol\s*\/\s*mol|mmol|µmol\s*\/\s*l|umol\s*\/\s*l|micromol\s*\/\s*l|mg\s*\/\s*l|mg\s*\/\s*dl|mg\s*\/\s*mmol|g\s*\/\s*l|g\s*\/\s*dl|ng\s*\/\s*l|ng\s*\/\s*ml|µg\s*\/\s*l|ug\s*\/\s*l|pg\s*\/\s*ml|iu\s*\/\s*l|u\s*\/\s*l|mu\s*\/\s*l|miu\s*\/\s*l|ku\s*\/\s*l|pmol\s*\/\s*l|nmol\s*\/\s*l|kpa|mmhg|%|secs?|seconds|s|bpm|beats(?:\s*(?:per|\/)\s*min(?:ute)?)?|breaths(?:\s*(?:per|\/)\s*min(?:ute)?)?|\/\s*min|°\s*c|º\s*c|°|degrees?(?:\s*c(?:elsius)?)?|c|ml\s*\/\s*kg\s*\/\s*hr?|ml\s*\/\s*hr?|mls?|l\s*\/\s*min|lpm|kg|fl|ms|mm\s*\/\s*hr?|mosm\s*\/\s*kg)(?![A-Za-z]))?`;
const STEP = String.raw`\s*(?:->|-->|→|⇒|=>|>|\bthen\b|,?\s*\bnow\b|\brising to\b|\bfalling to\b|\brisen to\b|\bfallen to\b|\brose to\b|\bfell to\b|\bup to\b|\bdown to\b|\bto\b|\bfrom\b)\s*`;
const SEP = String.raw`\s*(?:[:=(]|\bof\b|\bwas\b|\bis\b|\bat\b|\bwere\b|\bare\b|\bnow\b|\bmeasured\b|\baround\b|\babout\b|\bapprox\.?|~|\bto\b|\breading\b|\bcame back(?: at)?\b|\bdropped to\b|\bfell to\b|\brose to\b|\bup to\b|\bdown to\b|\bincreased to\b|\bdecreased to\b|\bpeaked at\b)?\s*(?:\bof\b|\bat\b|\bapprox\.?|\baround\b|\babout\b)?\s*`;
const BEFORE = String.raw`((?:very |v |mildly |slightly |markedly |significantly |really |quite )?(?:raised|high|elevated|low|deranged|abnormal|positive|negative|rising|falling|normal|reduced|increased|decreased|undetectable|poor|fast|rapid|quick|slow))\s+`;

const numsIn = (s: string) => [...s.matchAll(/[-−+]?\d+(?:\.\d+)?/g)].map((m) => parseFloat(m[0].replace("−", "-")));
const unitIn = (s: string) => s.match(new RegExp(`\\d${UNIT}\\s*$`, "i"))?.[0].replace(/^\d\s*/, "").trim();

function rangeFor(m: Measure, sex: Sex, v: number): Range | undefined {
  return typeof m.range === "function" ? m.range(sex, v) : m.range;
}
function flagFor(range: Range | undefined, v: number): Flag | undefined {
  if (!range) return undefined;
  if (range.low !== undefined && v < range.low) return "low";
  if (range.high !== undefined && v > range.high) return "high";
  return undefined;
}

type Got = { m: Measure; nums: number[]; word?: string; unit?: string; start: number; end: number; text: string; value?: string };

function readMeasure(m: Measure, text: string, skip: (s: number) => boolean): Got[] {
  const out: Got[] = [];
  const num = m.signed ? SNUM : NUM;
  const value = `(${num}${UNIT}(?:${STEP}${num}${UNIT})*)`;
  const word = `(${WORD_VALUE})(?![A-Za-z])`;
  // A name may run straight into its number ("HR110", "Na128").
  for (const h of hits(compile(m.names, "", `${SEP}(?:${value}|${m.words ? word : "(?!)"})`, "(?![A-Za-z])"), text)) {
    if (skip(h.start)) continue;
    const [v, w] = h.groups;
    if (v) {
      const nums = numsIn(v.replace(/x\s*10\s*\^?\s*(9|12)/gi, ""));
      const [lo, hi] = m.plausible ?? [-Infinity, Infinity];
      if (!nums.length || nums.some((n) => n < lo || n > hi)) continue;
      out.push({ m, nums, unit: unitIn(v), start: h.start, end: h.end, text: h.text, value: v });
    } else if (w) out.push({ m, nums: [], word: w.trim(), start: h.start, end: h.end, text: h.text });
  }
  for (const h of hits(compile(m.names, `${L}${BEFORE}`, ""), text)) {
    if (skip(h.start)) continue;
    out.push({ m, nums: [], word: h.groups[0]!.trim(), start: h.start, end: h.end, text: h.text });
  }
  return out;
}

const fmt = (n: number) => (Number.isInteger(n) ? String(n) : String(+n.toFixed(2)));

function toReading(list: Got[], sex: Sex): Reading | undefined {
  const numeric = list.filter((g) => g.nums.length);
  const m = list[0].m;
  if (numeric.length) {
    const nums = numeric.flatMap((g) => g.nums).filter((n, i, a) => i === 0 || n !== a[i - 1]);
    const unit = numeric.find((g) => g.unit)?.unit ?? m.unit;
    const prefix = (numeric[0].value ?? "").match(/^[<>≤≥]/)?.[0] ?? "";
    const signed = m.signed && /^[<>≤≥]?\s*\+/.test(numeric[0].value ?? "");
    const last = nums[nums.length - 1];
    const range = rangeFor(m, sex, last);
    const flag = nums.length === 1 && (prefix === "<" || prefix === "≤") ? (range?.low !== undefined && last <= range.low ? "low" : undefined) : flagFor(range, last);
    return { label: m.label, value: `${prefix}${signed ? "+" : ""}${nums.map(fmt).join(" → ")}${unit ? ` ${unit}` : ""}`, flag, range: range?.text };
  }
  const w = list[0].word!;
  const f = wordFlag(w);
  const range = rangeFor(m, sex, NaN);
  return { label: m.label, value: w.toLowerCase(), flag: f === "normal" ? undefined : f, range: range?.text };
}

/* ------------------------------------------------------------------ patient details */

const NUMWORD: Record<string, string> = { a: "1", an: "1", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9", ten: "10", few: "a few", several: "several", couple: "2" };
const PER: Record<string, string> = { "7": "days", "52": "weeks", "12": "months" };

function findPatient(text: string): { readings: Reading[]; sex: Sex } {
  const out: Reading[] = [];
  const age =
    text.match(/\b(\d{1,3})\s*(?:-|\s)?(?:yo|y\/o|y\.o\.?|yrs? old|years? old|year-old|yr-old|yof|yom|yo[mf])\b/i) ??
    text.match(/\baged?\s*(\d{1,3})\b/i) ??
    text.match(/\b(\d{1,3})\s*(?:m|f|M|F)(?![A-Za-z0-9])/) ??
    text.match(/\b(\d{1,3})\s*(?:yrs?|years?|y)\b(?!\s*(?:ago|hx|history|of|since|smok))/i);
  const decade = text.match(/\b(?:in (?:his|her|their) )?(early |mid |late |mid-)?(\d0)\s*'?\s*s\b/i);
  if (age && +age[1] <= 120) out.push({ label: "Age", value: `${age[1]} years` });
  else if (decade && /in (?:his|her|their)/i.test(decade[0])) out.push({ label: "Age", value: `${decade[1] ?? ""}${decade[2]}s`.trim() });
  const sexM =
    text.match(/\b(male|man|gentleman|gent|boy|female|woman|lady|girl|mr|mrs|ms|miss)\b/i) ??
    text.match(/\b\d{1,3}\s*(?:yo|y\/o)?\s*([mf])(?![A-Za-z0-9])/i) ??
    text.match(/\byo([mf])\b/i) ??
    text.match(/\b(she|her|he|his|him)\b/i);
  let sex: Sex;
  if (sexM) {
    sex = /^(f|female|woman|lady|girl|mrs|ms|miss|she|her)$/i.test(sexM[1]) ? "Female" : "Male";
    out.push({ label: "Sex", value: sex });
  }
  const dur =
    text.match(/\b(?:past|last|for|over|x)\s+(a|an|one|two|three|four|five|six|seven|eight|nine|ten|few|several|couple of|\d+)\s+(hours?|hrs?|days?|weeks?|wks?|months?|years?|yrs?|minutes?|mins?)\b/i) ??
    text.match(/\b(\d+)\s*(hours?|hrs?|days?|weeks?|wks?|months?|minutes?|mins?)\s*(?:hx|history|ago|of)\b/i) ??
    text.match(/(?<![\d/])(\d{1,2})\s*\/\s*(7|52|12)(?![\d/])/);
  if (dur) {
    const n = NUMWORD[dur[1].toLowerCase().replace(/ of$/, "")] ?? dur[1];
    const unit = PER[dur[2]] ?? dur[2].replace(/^hrs?$/i, "hours").replace(/^wks?$/i, "weeks").replace(/^yrs?$/i, "years").replace(/^mins?$/i, "minutes");
    out.push({ label: "Duration", value: `${n} ${n === "1" ? unit.replace(/s$/, "") : unit.replace(/([^s])$/, "$1s")}` });
  } else {
    const since = text.match(/\b(since (?:yesterday|this morning|last night|this afternoon|last week|\w+day)|overnight|this morning)\b/i);
    if (since) out.push({ label: "Duration", value: since[1].toLowerCase() });
  }
  const pats = [
    ...text.matchAll(
      /\b(intermittent|constant|colicky|sharp|dull|burning|crushing|tearing|stabbing|aching|throbbing|pleuritic|sudden(?: onset)?|gradual(?: onset)?|worse (?:after|with|on) (?:food|eating|exertion|movement|lying flat|coughing|breathing in|deep breaths?)|after (?:a )?fatty meal|(?:eased|relieved|better|improved) (?:by|when|on|with) (?:leaning forward|sitting forward|rest|gtn|antacids|eating|lying still)|radiat(?:es|ing) to (?:the )?(?:back|left arm|right arm|l arm|r arm|arm|jaw|neck|shoulder|groin|shoulder tip)|worse at night|worse in the morning|thunderclap)\b/gi,
    ),
  ].map((m) => m[1].toLowerCase());
  if (pats.length) out.push({ label: "Pattern", value: [...new Set(pats)].join(", ") });
  const gest = text.match(/(?<![\d/])([4-9]|[1-3]\d|4[0-2])\s*(?:\+\s*(\d))?\s*\/\s*40(?![\d/])/) ?? text.match(/\b(\d{1,2})\s*weeks?\s*(?:pregnant|gestation)\b/i);
  if (gest && !/\b(?:bp|blood pressure)\s*:?\s*$/i.test(text.slice(Math.max(0, gest.index! - 20), gest.index!))) out.push({ label: "Gestation", value: `${gest[1]}${gest[2] ? `+${gest[2]}` : ""} weeks` });
  const parity = text.match(/\b(g\d+\s*p\d+(?:\s*\+\s*\d+)?)\b/i);
  if (parity) out.push({ label: "Gravida and parity", value: parity[1].toUpperCase().replace(/\s+/g, "") });
  const smoke = text.match(/\b(ex-?smoker|never smoker|non-?smoker|current smoker|smoker|smokes \d+(?:\s*(?:cigarettes|cigs|a day|\/day|per day))?|\d+\s*pack[- ]?(?:years?|yrs?|yr hx))\b/i);
  if (smoke) out.push({ label: "Smoking", value: smoke[1].toLowerCase() });
  const etoh = text.match(/\b(\d+\s*units?\s*(?:\/|a|per)\s*(?:wk|week|day|d))\b/i);
  if (etoh) out.push({ label: "Alcohol", value: etoh[1].toLowerCase() });
  return { readings: out, sex };
}

/* ------------------------------------------------------------------ observations that need their own reading */

function bp(text: string, ctx: Context): { reading?: Reading; derive: string[] } {
  const named = new RegExp(`${L}(?:bp|blood pressure|nibp|abp|hypotensive|hypertensive)${SEP}(\\d{2,3})\\s*\\/\\s*(\\d{2,3})(?![\\d/])`, "gi");
  const bare = /(?<![\d/.])(\d{2,3})\s*\/\s*(\d{2,3})(?![\d/])(?:\s*mmhg)?/gi;
  const all = [...text.matchAll(named)];
  const use = all.length ? all : [...text.matchAll(bare)];
  const vals = use
    .map((m) => [+m[1], +m[2]] as const)
    .filter(([s, d]) => s >= 50 && s <= 280 && d >= 20 && d <= 180 && s > d);
  if (!vals.length) {
    const w = text.match(new RegExp(`${L}${BEFORE}(?:bp|blood pressure)${R}`, "i"));
    if (w && statusAt(text, ctx, w.index!, w.index! + w[0].length) === "present") {
      const f = wordFlag(w[1]);
      return { reading: { label: "Blood pressure", value: w[1].toLowerCase(), flag: f === "normal" ? undefined : f }, derive: f === "low" ? ["low-blood-pressure"] : f === "high" ? ["high-blood-pressure"] : [] };
    }
    return { derive: [] };
  }
  const [s, d] = vals[vals.length - 1];
  const flag: Flag | undefined = s < 90 ? "low" : s >= 140 || d >= 90 ? "high" : undefined;
  return {
    reading: { label: "Blood pressure", value: `${vals.map(([a, b]) => `${a}/${b}`).join(" → ")} mmHg`, flag, range: "systolic about 90 to 139, diastolic under 90 mmHg" },
    derive: flag === "low" ? ["low-blood-pressure"] : flag === "high" ? ["high-blood-pressure"] : [],
  };
}

function specialObs(text: string): Reading[] {
  const out: Reading[] = [];
  const gcsE = text.match(/(?<![A-Za-z0-9])e\s*([1-4])\s*v\s*([1-5t])\s*m\s*([1-6])(?![A-Za-z0-9])/i);
  const gcs = text.match(/(?<![A-Za-z0-9])gcs\s*(?:of|=|:|was|is|now)?\s*(\d{1,2})(?:\s*\/\s*15)?(?![\d])/i);
  if (gcsE) {
    const total = +gcsE[1] + (gcsE[2].toLowerCase() === "t" ? 1 : +gcsE[2]) + +gcsE[3];
    out.push({ label: "GCS", value: `E${gcsE[1]} V${gcsE[2].toUpperCase()} M${gcsE[3]} (${total}/15)`, flag: total < 15 ? "low" : undefined, range: "15/15" });
  } else if (gcs && +gcs[1] >= 3 && +gcs[1] <= 15) out.push({ label: "GCS", value: `${gcs[1]}/15`, flag: +gcs[1] < 15 ? "low" : undefined, range: "15/15" });
  const avpu = text.match(/(?<![A-Za-z0-9])a?c?vpu\s*[:=]?\s*([acvpu])(?![A-Za-z0-9])/i);
  if (avpu) out.push({ label: "ACVPU", value: avpu[1].toUpperCase(), flag: avpu[1].toUpperCase() === "A" ? undefined : "abnormal", range: "A (alert)" });
  const news = text.match(/(?<![A-Za-z0-9])news\s*2?\s*(?:score)?\s*(?:of|=|:|was|is|now)?\s*(\d{1,2})(?![\d/])/i);
  if (news && +news[1] <= 20) out.push({ label: "NEWS2", value: news[1], flag: +news[1] >= 5 ? "high" : undefined, range: "an aggregate of 5 or more prompts urgent review" });
  const pain = text.match(/(?<![A-Za-z0-9])pain(?:\s*score)?\s*(?:of|=|:|is|was)?\s*(\d{1,2})\s*\/\s*10\b/i) ?? text.match(/\b(\d{1,2})\s*\/\s*10\s*pain\b/i);
  if (pain && +pain[1] <= 10) out.push({ label: "Pain score", value: `${pain[1]}/10` });
  // Oxygen
  const air = /(?<![A-Za-z0-9])(?:on|in|breathing)\s+(?:room\s+air|ra|air)(?![A-Za-z0-9])/i.test(text);
  let o2: string | undefined;
  for (const m of text.matchAll(/(?<![A-Za-z0-9])(?:on\s+)?(\d{1,2}(?:\.\d)?)\s*(?:l|lpm|litres?|liters?)(?:\s*\/\s*min)?(?:\s*(?:of\s+)?(?:o2|oxygen))?\s*(?:via\s+|by\s+)?(nc|nasal cannula[e]?|nasal specs|nrb|non[- ]?rebreathe(?:r)?(?:\s*mask)?|hudson|face\s*mask|fm|venturi|reservoir mask|hfno|high[- ]flow)?(?![A-Za-z0-9])/gi)) {
    const hasOn = /^on/i.test(m[0]);
    const hasO2 = /o2|oxygen/i.test(m[0]);
    if (!(hasOn || hasO2 || m[2])) continue;
    if (/^\s*(?:of\s+(?!o2|oxygen)|fluid|hartmann|saline|nacl|dextrose|plasma-?lyte|bag|stat|bolus)/i.test(text.slice(m.index! + m[0].length, m.index! + m[0].length + 14))) continue;
    o2 = `${m[1]} L/min${m[2] ? ` (${m[2].toUpperCase().length <= 4 ? m[2].toUpperCase() : m[2].toLowerCase()})` : ""}`;
    break;
  }
  const fio2 = text.match(/(?<![A-Za-z0-9])fio2\s*(?:of|=|:)?\s*(0?\.\d+|\d{2,3})\s*%?/i) ?? text.match(/(?<![A-Za-z0-9])(\d{2})\s*%\s*(?:venturi|o2|oxygen|fio2)(?![A-Za-z0-9])/i);
  const support = text.match(/(?<![A-Za-z0-9])(niv|bipap|cpap|hfno|high[- ]flow nasal|optiflow|intubated|ventilated)(?![A-Za-z0-9])/i);
  if (o2) out.push({ label: "Oxygen", value: o2 });
  else if (fio2) out.push({ label: "Oxygen", value: `FiO₂ ${fio2[1].startsWith("0") || fio2[1].startsWith(".") ? `${Math.round(parseFloat(fio2[1]) * 100)}%` : `${fio2[1]}%`}` });
  else if (air) out.push({ label: "Oxygen", value: "room air" });
  if (support) out.push({ label: "Breathing support", value: support[1].toUpperCase().length <= 5 ? support[1].toUpperCase() : support[1].toLowerCase() });
  return out;
}

/** Numbers that carry their own unit, for when no name is written: "110 bpm", "38.5°C", "92% on air". */
function unitOnly(text: string): Got[] {
  const out: Got[] = [];
  const find = (id: string) => OBS.find((o) => o.id === id)!;
  const add = (id: string, re: RegExp) => {
    for (const m of text.matchAll(re)) {
      const v = parseFloat(m[1]);
      const meas = find(id);
      const [lo, hi] = meas.plausible!;
      if (v >= lo && v <= hi) out.push({ m: meas, nums: [v], start: m.index!, end: m.index! + m[0].length, text: m[0] });
    }
  };
  add("hr", /(?<![\d.])(\d{2,3})\s*(?:bpm|beats\s*(?:per|\/)\s*min(?:ute)?)(?![A-Za-z])/gi);
  add("rr", /(?<![\d.])(\d{1,2})\s*breaths(?:\s*(?:per|\/)\s*min(?:ute)?)?(?![A-Za-z])/gi);
  add("temp", /(?<![\d.])(\d{2}(?:\.\d{1,2})?)\s*(?:°|º|degrees)\s*c?(?![A-Za-z])/gi);
  add("temp", /(?<![\d.])(\d{2}\.\d)\s*c(?![A-Za-z])/gi);
  add("sats", /(?<![\d.])(\d{2,3})\s*%\s*(?:on|in|with|via|breathing)\s*(?:ra|room air|air|\d+\s*l|o2|oxygen|\d+\s*%|nc|nrb)(?![A-Za-z])/gi);
  return out;
}

/* ------------------------------------------------------------------ urine dipstick */

function urineDip(text: string): { readings: Reading[]; zones: [number, number][] } {
  const readings: Reading[] = [];
  const zones: [number, number][] = [];
  const seg = /(?<![A-Za-z0-9])(?:urine dip(?:stick)?|u\s?dip|dipstick|urinalysis|ua|urine)\s*(?:[:\-–=]|shows?|showed|revealed|positive for|with)?\s*([^.;\n]*)/gi;
  const valueRe = String.raw`\s*[:=]?\s*(\+ve|-ve|\+{1,4}|[1-4]\s*\+|trace|tr|positive|pos|\+ve|negative|neg|-ve|nil|large|moderate|small|\d+(?:\.\d+)?)`;
  for (const m of text.matchAll(seg)) {
    const body = m[1];
    const bodyStart = m.index! + m[0].length - body.length;
    const found: Reading[] = [];
    for (const item of URINE_DIP) {
      const r = new RegExp(`(?<![A-Za-z0-9])(?:${item.names})(?![A-Za-z0-9])${valueRe}`, "i").exec(body);
      if (r) {
        const v = r[1].toLowerCase().replace(/\s+/g, "");
        const pos = /\+|trace|tr|pos|large|moderate|small/.test(v) && !/-ve|neg|nil/.test(v);
        found.push({ label: item.label, value: v, flag: pos && !["Specific gravity", "pH"].includes(item.label) ? "abnormal" : undefined });
      } else if (new RegExp(`(?<![A-Za-z0-9])(?:${item.names})(?![A-Za-z0-9])`, "i").test(body) && /\bpositive for\b|\bwith\b/i.test(m[0])) {
        found.push({ label: item.label, value: "positive", flag: "abnormal" });
      }
    }
    if (!found.length && /^\s*(?:nad|clear|negative|neg|-ve|normal|bland|nil)\b/i.test(body) && !/^urine$/i.test(m[0].trim().split(/\s/)[0] ?? "x")) {
      found.push({ label: "Dipstick", value: "nothing abnormal" });
    }
    if (found.length) {
      zones.push([bodyStart, bodyStart + body.length]);
      for (const f of found) if (!readings.some((x) => x.label === f.label)) readings.push(f);
    }
  }
  // Nitrites and leucocytes written anywhere.
  for (const item of URINE_DIP.slice(0, 2)) {
    if (readings.some((x) => x.label === item.label)) continue;
    const r = new RegExp(`(?<![A-Za-z0-9])(?:${item.names === "nitrites?|nit" ? "nitrites?" : "leu(?:c(?:ocyte)?s?|k(?:ocyte)?s?)"})(?![A-Za-z0-9])${valueRe}`, "i").exec(text);
    if (r) readings.push({ label: item.label, value: r[1].toLowerCase(), flag: /\+|pos|trace/.test(r[1].toLowerCase()) && !/-ve|neg/.test(r[1].toLowerCase()) ? "abnormal" : undefined });
  }
  return { readings, zones };
}

/* ------------------------------------------------------------------ the reader */

type Mention = { start: number; text: string; status: Status };
type Span = { start: number; end: number; owner: Names };
/**
 * Mentions of one entry. A match inside a longer, more specific match of another entry is left to that entry:
 * "non-blanching rash" is not also a plain rash, "chest infection" is not chest pain.
 */
function mentions(names: Names, text: string, ctx: Context, spans: Span[] = []): Mention[] {
  return hits(compile(names), text)
    .filter((h) => !spans.some((s) => s.owner !== names && s.end - s.start <= 40 && s.start <= h.start && s.end >= h.end && s.end - s.start > h.end - h.start))
    .map((h) => ({ start: h.start, text: h.text, status: statusAt(text, ctx, h.start, h.end) }));
}
/** The strongest reading across all mentions: present beats suspected beats history beats absent. */
function overall(ms: Mention[]): Mention | undefined {
  for (const s of ["present", "suspected", "history", "negated", "family"] as Status[]) {
    const m = ms.find((x) => x.status === s);
    if (m) return m;
  }
}

const STOP = new Set(["shock", "falls", "cough", "fever", "labour", "anaemia", "jaundice", "vaccination", "burns", "abscess", "obesity", "hernias", "syncope", "ascites", "delirium"]);
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const NAMED = allEntries
  .map((e) => ({ e, short: mlaName(e).toLowerCase().split(/[(,:]/)[0].trim() }))
  .filter(({ short }) => short.length >= 6 && !STOP.has(short))
  .map(({ e, short }) => ({ e, short, names: { ci: [escape(short).replace(/\\ /g, " ").replace(/ /g, " ")] } as Names }));

export function breakdown(text: string): Breakdown {
  const raw = text.trim();
  const empty: Breakdown = { patient: [], obs: [], bloods: [], urine: [], signs: [], negatives: [], family: [], seen: "", suggestions: [] };
  if (!raw) return empty;
  const t = tidy(normalise(raw));
  const spans: Span[] = [...TERMS, ...SIGNS.map((s) => s.names)].flatMap((n) => hits(compile(n), t).map((h) => ({ start: h.start, end: h.end, owner: n })));
  const ctx = context(t, spans.map((s) => [s.start, s.end] as [number, number]));
  const { readings: patient, sex } = findPatient(t);

  const order: { slug: string; pos: number; because: string; status: Status; detail?: string }[] = [];
  const suggest = (slug: string, pos: number, because: string, status: Status = "present", detail?: string) => {
    if (getMlaEntry(slug)) order.push({ slug, pos, because, status, detail });
  };
  const signs: Finding[] = [];
  const addSign = (label: string, group: string, because: string, status: "present" | "suspected" = "present") => {
    if (!signs.some((s) => s.label === label)) signs.push({ label, group, status, because });
  };

  // Urine dipstick first, so its glucose, ketones and blood are not read as blood tests.
  const dip = urineDip(t);
  const inDip = (s: number) => dip.zones.some(([a, b]) => s >= a && s <= b);
  if (dip.readings.some((r) => r.flag)) suggest("abnormal-urinalysis", t.length, "the urine dipstick has a positive result");

  // Observations
  const bpR = bp(t, ctx);
  const obs: Reading[] = [];
  const bloods: Reading[] = [];
  const urine: Reading[] = [...dip.readings];
  const taken = new Map<string, Got[]>();
  for (const m of [...OBS, ...BLOODS]) {
    const got = readMeasure(m, t, m.group === "bloods" ? inDip : () => false).filter((g) => statusAt(t, ctx, g.start, g.end) !== "family");
    if (got.length) taken.set(m.id, got);
  }
  for (const g of unitOnly(t)) if (!taken.has(g.m.id)) taken.set(g.m.id, [g]);
  // "ketones +++" with no number is a dipstick result.
  const ket = taken.get("ketones");
  if (ket && !ket.some((g) => g.nums.length) && ket.every((g) => /\+/.test(g.word ?? ""))) {
    taken.delete("ketones");
    if (!urine.some((u) => u.label === "Ketones")) urine.push({ label: "Ketones", value: ket[0].word!, flag: "abnormal" });
  }

  for (const m of OBS) {
    if (m.id === "map" && !taken.has("map")) continue;
    const got = taken.get(m.id);
    if (!got) continue;
    const r = toReading(got, sex);
    if (!r) continue;
    obs.push(r);
    const why = `${r.label} ${r.value} is ${r.flag === "low" ? "below" : "above"} the typical range`;
    if (r.flag === "low" || r.flag === "high") {
      for (const s of m.derive?.[r.flag] ?? []) suggest(s, got[0].start, why);
      const sign = m.sign?.[r.flag];
      if (sign) addSign(sign, "From the obs", why);
    }
  }
  if (bpR.reading) {
    obs.splice(Math.min(1, obs.length), 0, bpR.reading);
    for (const s of bpR.derive) suggest(s, t.length, `blood pressure ${bpR.reading.value} is ${bpR.reading.flag === "low" ? "low" : "high"}`);
    if (bpR.reading.flag === "low") addSign("Low blood pressure", "From the obs", `blood pressure ${bpR.reading.value}`);
  }
  obs.push(...specialObs(t));
  const gcsR = obs.find((o) => o.label === "GCS");
  if (gcsR && parseInt(gcsR.value.match(/(\d+)\/15/)?.[1] ?? "15") <= 8) suggest("decreased-loss-of-consciousness", t.length, `GCS ${gcsR.value}`);

  for (const m of BLOODS) {
    const got = taken.get(m.id);
    if (!got) continue;
    const r = toReading(got, sex);
    if (!r) continue;
    (m.group === "urine" ? urine : bloods).push(r);
    if (r.flag === "low" || r.flag === "high") {
      const why = `${r.label} ${r.value} is ${r.flag === "low" ? "below" : "above"} the typical range`;
      for (const s of m.derive?.[r.flag] ?? []) suggest(s, got[0].start, why);
      const sign = m.sign?.[r.flag];
      if (sign) addSign(sign, "From the bloods", why);
    }
  }
  for (const p of PANELS) {
    const h = hits(compile(p.names, "", `${SEP}(${WORD_VALUE})(?![A-Za-z])`), t)[0] ?? hits(compile(p.names, `${L}${BEFORE}`, ""), t)[0];
    if (!h || bloods.some((b) => b.label === p.label)) continue;
    const w = h.groups[0]!.trim();
    const f = wordFlag(w);
    (p.label === "Urine culture" ? urine : bloods).push({ label: p.label, value: w.toLowerCase(), flag: f === "normal" ? undefined : f });
  }

  // Findings on examination, ECG and imaging.
  const negatives: string[] = [];
  const family: string[] = [];
  for (const s of SIGNS) {
    const best = overall(mentions(s.names, t, ctx, spans));
    if (!best) continue;
    if (best.status === "present" || best.status === "suspected" || best.status === "history") {
      addSign(s.label, s.group, `you wrote "${best.text}"`, best.status === "suspected" ? "suspected" : "present");
      for (const slug of s.slug ?? []) suggest(slug, best.start, `you wrote "${best.text}"`, best.status);
    } else if (best.status === "negated") negatives.push(s.label);
  }

  // Symptoms, presentations and conditions.
  for (const term of TERMS) {
    const best = overall(mentions(term, t, ctx, spans));
    if (!best) continue;
    const e = getMlaEntry(term.slug);
    if (!e) continue;
    const name = term.label ?? mlaName(e);
    if (best.status === "negated") negatives.push(name);
    else if (best.status === "family") family.push(name);
    else suggest(term.slug, best.start, `you wrote "${best.text}"`, best.status, term.label);
  }
  for (const n of NAMED) {
    const best = overall(mentions(n.names, t, ctx));
    if (!best) continue;
    if (best.status === "negated") negatives.push(mlaName(n.e));
    else if (best.status === "family") family.push(mlaName(n.e));
    else suggest(n.e.slug, best.start, `you wrote "${best.text}"`, best.status);
  }

  // One suggestion per slug, in the order the note mentions them; present beats suspected beats history.
  const rank: Record<Status, number> = { present: 0, suspected: 1, history: 2, negated: 3, family: 4 };
  const bySlug = new Map<string, (typeof order)[number]>();
  const details = new Map<string, string[]>();
  for (const o of order) {
    if (o.detail) details.set(o.slug, [...new Set([...(details.get(o.slug) ?? []), o.detail])]);
    const cur = bySlug.get(o.slug);
    if (!cur || rank[o.status] < rank[cur.status] || (rank[o.status] === rank[cur.status] && o.pos < cur.pos)) bySlug.set(o.slug, o);
  }
  const seenNames = new Set<string>();
  const suggestions: Suggestion[] = [...bySlug.values()]
    .filter((o) => {
      // A presentation and a condition can share a name ("Self-harm"); show it once.
      const n = mlaName(getMlaEntry(o.slug)!);
      if (seenNames.has(n)) return false;
      seenNames.add(n);
      return true;
    })
    .sort((a, b) => a.pos - b.pos)
    .map((o) => {
      const e = getMlaEntry(o.slug)!;
      const status = o.status === "suspected" || o.status === "history" ? o.status : undefined;
      const note = status === "suspected" ? " (suspected)" : status === "history" ? " (past history)" : "";
      const detail = details.get(o.slug)?.join(", ");
      return { slug: o.slug, kind: e.kind, name: mlaName(e), because: `${o.because}${note}`, ...(status ? { status } : {}), ...(detail ? { detail } : {}) };
    });

  const presentNames = new Set([...suggestions.map((s) => s.name), ...signs.map((s) => s.label)]);
  const uniq = (xs: string[]) => [...new Set(xs)].filter((x) => !presentNames.has(x));

  return { patient, obs, bloods, urine, signs, negatives: uniq(negatives), family: uniq(family), seen: raw, suggestions };
}
