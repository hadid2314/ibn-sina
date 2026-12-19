/**
 * Unit tests for the patient log reader. Run: npm run test:unit
 * Notes are fictional and written the way students write on the ward.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { breakdown } from "@/lib/logParse";
import { BLOODS, OBS, SIGNS, TERMS } from "@/lib/logLexicon";
import { getMlaEntry } from "@/content/mla";

const val = (xs: { label: string; value: string }[], label: string) => xs.find((x) => x.label === label)?.value;
const flag = (xs: { label: string; flag?: string }[], label: string) => xs.find((x) => x.label === label)?.flag;
const tags = (note: string) => breakdown(note).suggestions.map((s) => s.slug);

test("every slug in the vocabulary is a real content map entry", () => {
  const slugs = [...TERMS.map((t) => t.slug), ...SIGNS.flatMap((s) => s.slug ?? []), ...[...OBS, ...BLOODS].flatMap((m) => [...(m.derive?.low ?? []), ...(m.derive?.high ?? [])])];
  const missing = [...new Set(slugs)].filter((s) => !getMlaEntry(s));
  assert.deepEqual(missing, []);
});

test("every alias compiles", () => {
  for (const t of [...TERMS, ...SIGNS.map((s) => s.names), ...OBS.map((m) => m.names), ...BLOODS.map((m) => m.names)])
    for (const a of [...(t.ci ?? []), ...(t.cs ?? [])]) assert.doesNotThrow(() => new RegExp(a), a);
});

test("short and long forms of the same observation give the same reading", () => {
  for (const note of ["HR 110", "hr110", "heart rate 110 bpm", "Heart rate of 110", "pulse 110", "P 110", "tachycardic at 110", "110 bpm", "HR: 110"]) {
    const b = breakdown(note);
    assert.match(val(b.obs, "Heart rate") ?? "", /^110/, note);
    assert.equal(flag(b.obs, "Heart rate"), "high", note);
  }
  for (const note of ["sats 92%", "SpO2 92", "O2 sats of 92%", "saturating 92% on air", "92% on RA", "satting 92 on 2L"]) assert.equal(val(breakdown(note).obs, "Oxygen saturation"), "92 %", note);
  for (const note of ["T 38.5", "temp 38.5", "temperature of 38.5°C", "38.5 degrees", "febrile to 38.5", "pyrexial 38.5"]) assert.equal(val(breakdown(note).obs, "Temperature")?.startsWith("38.5"), true, note);
  for (const note of ["RR 24", "resp rate 24", "respiratory rate of 24", "24 breaths per minute"]) assert.match(val(breakdown(note).obs, "Respiratory rate") ?? "", /^24/, note);
  for (const note of ["CRT 3", "CRT 3s", "cap refill 3 secs", "capillary refill time of 3 seconds"]) {
    const b = breakdown(note);
    assert.match(val(b.obs, "Capillary refill") ?? "", /^3/, note);
    assert.equal(flag(b.obs, "Capillary refill"), "high", note);
  }
  assert.equal(flag(breakdown("CRT 2").obs, "Capillary refill"), undefined);
  assert.equal(flag(breakdown("CRT <2").obs, "Capillary refill"), undefined);
});

test("blood pressure, GCS, oxygen and NEWS2", () => {
  assert.equal(val(breakdown("BP 92/54").obs, "Blood pressure"), "92/54 mmHg");
  assert.equal(flag(breakdown("blood pressure 82/40").obs, "Blood pressure"), "low");
  assert.equal(val(breakdown("obs 120/80, HR 72").obs, "Blood pressure"), "120/80 mmHg");
  assert.equal(val(breakdown("GCS 14/15").obs, "GCS"), "14/15");
  assert.equal(val(breakdown("E3V4M5").obs, "GCS"), "E3 V4 M5 (12/15)");
  assert.equal(val(breakdown("sats 94% on 15L NRB").obs, "Oxygen"), "15 L/min (NRB)");
  assert.equal(val(breakdown("sats 97% on RA").obs, "Oxygen"), "room air");
  assert.equal(val(breakdown("given 1L of Hartmann's").obs, "Oxygen"), undefined);
  assert.equal(flag(breakdown("NEWS2 7").obs, "NEWS2"), "high");
  // A date, a pain score and a gestation are not blood pressures.
  assert.equal(val(breakdown("seen 19/12/2026, pain 7/10, 28/40").obs, "Blood pressure"), undefined);
});

test("bloods: abbreviations, units, words, trends and ranges", () => {
  const b = breakdown("Hb 85, WCC 18.4, plt 450, Na 128, K+ 6.2, Ur 14, Cr 180, CRP 150, lactate 4.1, bili 60, ALT 300, INR 1.8, trop 15 -> 1200");
  assert.equal(val(b.bloods, "Haemoglobin"), "85 g/L");
  assert.equal(flag(b.bloods, "Haemoglobin"), "low");
  assert.equal(flag(b.bloods, "Sodium"), "low");
  assert.equal(flag(b.bloods, "Potassium"), "high");
  assert.equal(val(b.bloods, "Troponin"), "15 → 1200 ng/L");
  assert.equal(flag(b.bloods, "Lactate"), "high");
  assert.equal(val(breakdown("Hb 8.4 g/dL").bloods, "Haemoglobin"), "8.4 g/dL");
  assert.equal(flag(breakdown("Hb 8.4 g/dL").bloods, "Haemoglobin"), "low");
  assert.equal(val(breakdown("raised CRP, lipase high").bloods, "CRP"), "raised");
  assert.equal(flag(breakdown("raised CRP").bloods, "CRP"), "high");
  assert.equal(val(breakdown("deranged LFTs").bloods, "LFTs"), "deranged");
  assert.equal(val(breakdown("pH 7.21, pCO2 8.4, HCO3 30, BE +4").bloods, "Base excess"), "+4 mmol/L");
  assert.equal(val(breakdown("BE -7").bloods, "Base excess"), "-7 mmol/L");
  // Sex-specific range: 125 g/L is low for a man, normal for a woman.
  assert.equal(flag(breakdown("72M, Hb 125").bloods, "Haemoglobin"), "low");
  assert.equal(flag(breakdown("72F, Hb 125").bloods, "Haemoglobin"), undefined);
  // CA125 is not calcium, a dose is not magnesium.
  assert.equal(val(breakdown("CA 125 of 400").bloods, "Calcium (adjusted)"), undefined);
  assert.equal(val(breakdown("omeprazole 20mg OD").bloods, "Magnesium"), undefined);
});

test("urine dipstick is read as urine, not blood", () => {
  const b = breakdown("Urine dip: leucs +++, nitrites +ve, blood ++, glucose ++, ketones +");
  assert.equal(val(b.urine, "Nitrites"), "+ve");
  assert.equal(val(b.urine, "Glucose"), "++");
  assert.equal(val(b.bloods, "Glucose"), undefined);
  assert.ok(b.suggestions.some((s) => s.slug === "abnormal-urinalysis"));
  assert.equal(val(breakdown("ketones 4.2").bloods, "Blood ketones"), "4.2 mmol/L");
});

test("symptoms, signs and conditions from shorthand", () => {
  assert.deepEqual(tags("woman with sob cp"), ["breathlessness", "chest-pain"]);
  for (const [note, slug] of [
    ["SOBOE", "breathlessness"], ["PND", "breathlessness"], ["N&V", "vomiting"], ["D&V", "diarrhoea"], ["PR bleeding", "bleeding-per-rectum"],
    ["coffee ground vomit", "haematemesis"], ["black tarry stools", "melaena"], ["PMB", "abnormal-vaginal-bleeding"], ["LOC", "blackouts-and-faints"],
    ["T2DM", "diabetes-mellitus"], ["HTN", "hypertension-essential-or-secondary"], ["fast AF", "tachyarrhythmias"], ["NSTEMI", "acute-coronary-syndromes"],
    ["?PE", "pulmonary-embolism"], ["IECOPD", "chronic-obstructive-pulmonary-disease-copd"], ["AKI stage 2", "acute-kidney-injury"], ["UTI", "urinary-tract-infection"],
    ["DKA", "diabetic-ketoacidosis-dka"], ["#NOF", "fracture-s"], ["CCF", "heart-failure"], ["ACS", "acute-coronary-syndromes"], ["UGIB", "gi-bleeding"],
    ["pitting oedema to knees", "peripheral-oedema-and-ankle-swelling"], ["non-blanching rash", "purpuric-petechial-rash"], ["jaundiced", "jaundice"],
  ] as const)
    assert.ok(tags(note).includes(slug), `${note} → ${slug}`);
  const s = breakdown("bibasal creps, JVP raised, ST elevation in II III aVF, RLL consolidation on CXR").signs.map((x) => x.label);
  for (const l of ["Crackles", "Raised JVP", "ST elevation", "Consolidation"]) assert.ok(s.includes(l), l);
});

test("typing slips are read past", () => {
  assert.deepEqual(tags("26 yr old male , adominal bloating , past 3 days , intermittent diffuse pain ,").sort(), ["abdominal-distension", "abdominal-pain"]);
  assert.ok(tags("breathlesness and coughng").includes("breathlessness"));
});

test("negatives, suspected, past and family history are kept apart", () => {
  const b = breakdown("72M. PMH: T2DM, AF on apixaban. 2/7 hx of SOB and productive cough, no CP, haemoptysis or fever. FHx of bowel cancer. ?PE, r/o ACS.");
  const by = Object.fromEntries(b.suggestions.map((s) => [s.slug, s.status ?? "present"]));
  assert.equal(by["breathlessness"], "present");
  assert.equal(by["cough"], "present");
  assert.equal(by["diabetes-mellitus"], "history");
  assert.equal(by["tachyarrhythmias"], "history");
  assert.equal(by["pulmonary-embolism"], "suspected");
  assert.equal(by["acute-coronary-syndromes"], "suspected");
  for (const slug of ["chest-pain", "haemoptysis", "fever", "colorectal-cancer"]) assert.equal(by[slug], undefined, slug);
  assert.ok(b.negatives.includes("Chest pain"));
  assert.ok(b.negatives.includes("Haemoptysis"));
  assert.ok(b.negatives.includes("Fever"));
  assert.ok(b.family.includes("Colorectal cancer"));
  assert.deepEqual(tags("denies chest pain"), []);
  assert.deepEqual(tags("chest pain: nil"), []);
  assert.deepEqual(tags("mum has T2DM"), []);
  assert.ok(tags("no fever but has a cough").includes("cough"));
  assert.ok(tags("no PMH. presents with chest pain").includes("chest-pain"));
});

test("ordinary words and other meanings do not become tags", () => {
  for (const note of ["fit and well", "PE: chest clear", "omeprazole 20mg OD", "sats 96% on RA", "fall in Hb", "seen in ED", "SH: lives alone", "gastro team review", "pregnancy test negative", "cut down on alcohol", "POD 2"]) {
    assert.deepEqual(tags(note), [], note);
  }
});

test("patient details", () => {
  const b = breakdown("68yo F, 3/7 hx, ex-smoker 30 pack years, 14 units/week, 28+3/40");
  assert.equal(val(b.patient, "Age"), "68 years");
  assert.equal(val(b.patient, "Sex"), "Female");
  assert.equal(val(b.patient, "Duration"), "3 days");
  assert.equal(val(b.patient, "Gestation"), "28+3 weeks");
  assert.match(val(b.patient, "Smoking") ?? "", /ex-?smoker/);
  assert.equal(val(breakdown("smoker for 6 years, 40M").patient, "Age"), "40 years");
});

test("screenshot round 2: red cells, AF in any case, fast rates, 50's", () => {
  const b = breakdown("woman in her 50's she is tachy, fast resp rate , tachyponeic , sob , she has af , AF , RBC IS LOW , hb is low ,");
  assert.equal(val(b.patient, "Age"), "50s");
  assert.equal(val(b.bloods, "Red cells"), "low");
  assert.equal(flag(b.obs, "Respiratory rate"), "high");
  const slugs = b.suggestions.map((s) => s.slug);
  assert.ok(!slugs.includes("weight-loss"), "RBC IS LOW is not weight loss");
  assert.ok(slugs.includes("anaemia-presentation"));
  assert.equal(b.suggestions.find((s) => s.slug === "tachyarrhythmias")?.detail, "Atrial fibrillation");
  for (const note of ["af", "AF", "Af", "afib", "atrial fib", "fast AF"]) assert.ok(tags(note).includes("tachyarrhythmias"), note);
  for (const note of ["pe", "PE", "?pe", "mi", "dm", "copd", "Copd", "COPD"]) assert.ok(tags(note).length > 0, note);
  assert.equal(flag(breakdown("heart rate is fast").obs, "Heart rate"), "high");
  assert.ok(breakdown("breathing fast").signs.some((s) => s.label === "Tachypnoea"));
});

test("past history spellings and typos", () => {
  for (const note of ["PMH T2DM", "pmhx: t2dm", "PHx T2DM", "p.m.h. T2DM", "past medical history of T2DM", "known T2DM", "background of T2DM"])
    assert.equal(breakdown(note).suggestions.find((s) => s.slug === "diabetes-mellitus")?.status, "history", note);
  assert.equal(breakdown("Hx: SOB for 3 days").suggestions.find((s) => s.slug === "breathlessness")?.status, undefined);
  const t = tags("feever and cogh. vomitting. diarhoea. hedache. breathlesness");
  for (const slug of ["fever", "cough", "vomiting", "diarrhoea", "headache", "breathlessness"]) assert.ok(t.includes(slug), slug);
  assert.deepEqual(tags("fewer episodes, never smoked, she tried, later, water"), []);
});

test("the same fixes hold across every term, not only the examples", () => {
  // US spellings, dotted abbreviations, hyphens written as spaces.
  for (const [note, slug] of [
    ["anemia", "anaemia"], ["edema", "peripheral-oedema-and-ankle-swelling"], ["hemoptysis", "haemoptysis"], ["diarrhea", "diarrhoea"],
    ["hyperkalemia", "hyperkalaemia-hypokalaemia"], ["S.O.B.", "breathlessness"], ["non blanching rash", "purpuric-petechial-rash"], ["self harm", "self-harm-presentation"],
  ] as const)
    assert.ok(tags(note).includes(slug), `${note} → ${slug}`);
  assert.equal(breakdown("p.m.h. AF").suggestions.find((s) => s.slug === "tachyarrhythmias")?.status, "history");
  // Specific names stay visible under a broad content map entry.
  assert.equal(breakdown("hypokalaemia").suggestions[0].detail, "Hypokalaemia");
  assert.equal(breakdown("crohns flare").suggestions[0].detail, "Crohn's disease");
  // A more specific phrase is not also read as the general one.
  assert.ok(!tags("non-blanching rash").includes("skin-rash-acute-and-chronic"));
  // "not" inside a finding does not negate the next finding.
  assert.ok(tags("not drinking, fewer wet nappies").includes("oliguria-anuria"));
  // A question mark covers the phrase after it.
  assert.equal(breakdown("?meningococcal sepsis").suggestions.find((s) => s.slug === "sepsis")?.status, "suspected");
  // Typos anywhere in the vocabulary, not only in a short list.
  for (const [note, slug] of [["dyspnoae", "breathlessness"], ["haematmesis", "haematemesis"], ["pnuemonia", "pneumonia"], ["cholecystitus", "cholecystitis"], ["hypoglycaemai", "hypoglycaemia"], ["melaena stoool", "melaena"]] as const)
    assert.ok(tags(note).includes(slug), `${note} → ${slug}`);
  // Ordinary prose stays untagged.
  assert.deepEqual(tags("I met her on the ward this morning with her daughter. She was very pleasant and said she had been looking after her husband at home, cooking and cleaning, and she felt a bit worried about going back."), []);
});
