import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Primary aldosteronism (including Conn's syndrome). Teaching draft, not clinically reviewed.
 * Written from general UK teaching. Investigation and management points have not yet been checked against
 * NICE or other UK guidance and are flagged as such.
 */
export const primaryAldosteronism: TopicPage = {
  slug: "primary-aldosteronism",
  vignette: {
    text:
      "A 44-year-old woman has had high blood pressure since her mid-thirties. It is 164/102 mmHg today despite three medicines taken reliably. She gets cramps in her calves, feels weak climbing stairs and passes urine several times at night. She has no ankle swelling. Her potassium is 3.1 mmol/L and her bicarbonate is raised. She takes no diuretics or liquorice.",
    question: "Which hormone would raise blood pressure and lower potassium together, and what would you expect her renin to be?",
    reveal:
      "Autonomous aldosterone secretion from the adrenal cortex. Aldosterone makes the collecting duct reabsorb sodium and secrete potassium and hydrogen ions, giving hypertension, hypokalaemia and a metabolic alkalosis. The expanded circulation switches renin off, so the screening test is a raised aldosterone to renin ratio. One-sided disease is treated by adrenalectomy; two-sided disease with spironolactone.",
  },
  summary: {
    beginner:
      "The adrenal glands make a hormone called aldosterone that tells the kidneys to hold on to salt. In primary aldosteronism they make too much without being asked. The extra salt and water raise blood pressure, and potassium is lost in the urine. It is one of the commonest curable causes of high blood pressure.",
    student:
      "Primary aldosteronism is aldosterone secretion that is inappropriately high and independent of renin. Causes: bilateral adrenal hyperplasia (the commoner form) and a unilateral aldosterone-producing adenoma (Conn's syndrome); rarely familial forms or carcinoma. Features: hypertension, often resistant or of early onset; hypokalaemia in only a minority; metabolic alkalosis. Suspect it in resistant hypertension, hypertension with spontaneous or diuretic-induced hypokalaemia, hypertension at a young age, and hypertension with an adrenal incidentaloma. Screen with an aldosterone to renin ratio, confirm in a specialist service, then use adrenal CT and adrenal vein sampling to tell unilateral from bilateral disease. Treat unilateral disease with laparoscopic adrenalectomy and bilateral disease with a mineralocorticoid receptor antagonist (spironolactone or eplerenone).",
    advanced:
      "Sodium retention is self-limiting: volume expansion triggers pressure natriuresis and natriuretic peptide release ('aldosterone escape'), so patients are hypertensive without oedema, while potassium loss continues. Aldosterone excess damages the heart, vessels and kidneys more than blood pressure alone predicts. Many antihypertensives distort the ratio, and interpretation depends on local assays and protocols.",
  },
  normal: {
    beginner: "When blood pressure or salt runs low, the kidneys release renin, which leads to aldosterone being made. Aldosterone tells the kidneys to keep salt and water, and the signal then switches off.",
    student:
      "Reduced renal perfusion stimulates renin, generating angiotensin II, which with raised potassium stimulates aldosterone from the zona glomerulosa. Aldosterone acts on principal cells of the collecting duct to increase epithelial sodium channel (ENaC) and sodium-potassium pump activity: sodium is reabsorbed and potassium secreted. Restored volume suppresses renin.",
    advanced: "The lumen-negative potential created by sodium reabsorption also drives hydrogen ion secretion from intercalated cells.",
  },
  keyPoints: [
    "High aldosterone with suppressed renin.",
    "Hypertension that is resistant or starts young; potassium is often normal.",
    "Screen with the aldosterone to renin ratio.",
    "No oedema, because of aldosterone escape.",
    "Unilateral: adrenalectomy. Bilateral: spironolactone or eplerenone.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Bilateral adrenal hyperplasia or aldosterone-producing adenoma",
      why: {
        beginner: "Either both adrenal glands are overactive or one has a small benign lump.",
        student: "Bilateral hyperplasia is the commoner cause; a solitary adenoma (Conn's syndrome) is the surgically curable one. Many adenomas carry somatic variants in ion channel genes.",
      },
      claims: ["EN-PA-010"],
    },
    {
      id: "aldo",
      kind: "process",
      label: "Aldosterone secreted independently of renin",
      from: [{ id: "cause", verb: "produces", type: "causes" }],
      why: {
        beginner: "Aldosterone is made all the time, whether or not the body needs to keep salt.",
        student: "Secretion is autonomous: it is not driven by angiotensin II and does not fall when volume is replete.",
      },
      claims: ["EN-PA-010"],
    },
    {
      id: "sodium",
      kind: "process",
      label: "Collecting duct retains sodium and water",
      from: [{ id: "aldo", verb: "opens sodium channels, so the", type: "causes" }],
      why: {
        beginner: "The kidneys keep more salt, and water follows it.",
        student: "Increased ENaC activity in principal cells reabsorbs sodium and expands extracellular volume.",
      },
      claims: ["EN-PA-010"],
    },
    {
      id: "htn",
      kind: "sign",
      label: "Hypertension without oedema",
      from: [{ id: "sodium", verb: "expands volume, causing", type: "causes" }],
      why: {
        beginner: "More fluid in the circulation raises blood pressure. The kidneys then shed just enough salt to stop the ankles swelling.",
        student: "Volume expansion and later raised vascular resistance sustain hypertension. Pressure natriuresis limits further sodium gain (aldosterone escape), so oedema is absent.",
      },
      claims: ["EN-PA-010"],
    },
    {
      id: "renin",
      kind: "lab",
      label: "Suppressed renin, high aldosterone to renin ratio",
      from: [{ id: "sodium", verb: "switches off the juxtaglomerular cells, shown by", type: "reveals" }],
      predict: "The kidney senses that the circulation is overfilled. What will it do to renin, and how does that separate this from renal artery stenosis?",
      why: {
        beginner: "The kidneys stop making renin because the circulation is already full, yet aldosterone stays high.",
        student: "Low renin with high or inappropriately normal aldosterone defines primary disease. In secondary hyperaldosteronism (renal artery stenosis, diuretics, heart failure) renin is high.",
      },
      claims: ["EN-PA-010"],
    },
    {
      id: "klost",
      kind: "process",
      label: "Potassium and hydrogen ions lost in urine",
      from: [{ id: "aldo", verb: "drives secretion in exchange for sodium, so", type: "causes" }],
      why: {
        beginner: "As salt is pulled back in, potassium and acid are pushed out.",
        student: "Sodium reabsorption makes the lumen negative, favouring potassium secretion through principal cell channels and hydrogen ion secretion from intercalated cells. Escape does not apply to potassium because distal sodium delivery stays high.",
      },
      claims: ["EN-PA-010"],
    },
    {
      id: "lowk",
      kind: "lab",
      label: "Hypokalaemia and metabolic alkalosis",
      from: [{ id: "klost", verb: "is measured as", type: "reveals" }],
      why: {
        beginner: "Blood potassium may be low and the blood slightly too alkaline.",
        student: "Present in only a minority at diagnosis and often unmasked by a thiazide. Urinary potassium is inappropriately high. Sodium is normal or high-normal.",
      },
      claims: ["EN-PA-010"],
    },
    {
      id: "weak",
      kind: "symptom",
      label: "Weakness, cramps, polyuria",
      from: [{ id: "lowk", verb: "when marked causes", type: "causes" }],
      why: {
        beginner: "Low potassium makes muscles weak and crampy and stops the kidneys concentrating urine.",
        student: "Hypokalaemia hyperpolarises muscle membranes and impairs the renal response to vasopressin, giving nocturia. Most people have no symptoms.",
      },
      claims: ["EN-PA-010"],
    },
    {
      id: "organ",
      kind: "complication",
      label: "Stroke, atrial fibrillation, heart and kidney damage",
      from: [
        { id: "htn", verb: "over years causes", type: "risk" },
        { id: "aldo", verb: "adds direct tissue injury, increasing", type: "risk" },
      ],
      why: "Aldosterone promotes myocardial and vascular fibrosis and albuminuria, so cardiovascular and renal complications exceed those of essential hypertension at the same blood pressure. Hypokalaemia adds arrhythmia risk.",
      claims: ["EN-PA-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Bilateral adrenal hyperplasia", "Aldosterone-producing adenoma", "Familial hyperaldosteronism", "Adrenal carcinoma (rare)"] },
    { label: "When to suspect", items: ["Resistant hypertension", "Hypertension with hypokalaemia", "Hypertension at a young age", "Adrenal incidentaloma with hypertension", "Family history of early stroke or the condition"] },
    { label: "Tests", items: ["Aldosterone to renin ratio", "Potassium and bicarbonate", "Confirmatory suppression test", "Adrenal CT", "Adrenal vein sampling"] },
    { label: "Mimics", items: ["Renal artery stenosis", "Diuretic use", "Liquorice", "Cushing's syndrome", "Liddle syndrome"] },
    { label: "Treatment", items: ["Laparoscopic adrenalectomy", "Spironolactone", "Eplerenone", "Amiloride", "Salt restriction"] },
  ],
  presentation: {
    symptoms: [
      { text: "Usually none: found when investigating hypertension", node: "htn" },
      { text: "Muscle weakness and cramps", node: "weak", presents: ["limb-weakness", "muscle-pain-myalgia"] },
      { text: "Polyuria, nocturia and thirst", node: "weak", presents: ["polydipsia-thirst", "urinary-symptoms"] },
      { text: "Headache", node: "htn", presents: ["headache"] },
      { text: "Palpitations", node: "lowk", presents: ["palpitations"] },
    ],
    signs: [
      { text: "Hypertension, often resistant to three medicines", node: "htn", presents: ["high-blood-pressure"] },
      { text: "No peripheral oedema", node: "htn" },
      { text: "Signs of end-organ damage: left ventricular heave, hypertensive retinopathy", node: "organ" },
    ],
    labs: [
      { text: "Low or low-normal potassium", node: "lowk", presents: ["electrolyte-abnormalities"], claims: ["EN-PA-020"] },
      { text: "Raised bicarbonate", node: "lowk" },
      { text: "Raised aldosterone to renin ratio", node: "renin", claims: ["EN-PA-020"] },
      { text: "Adrenal nodule found on imaging done for another reason", node: "cause", presents: ["incidental-findings"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urea and electrolytes with bicarbonate",
        shows: {
          beginner: "Whether potassium is low. A normal result does not rule the condition out.",
          student: "Hypokalaemia with alkalosis supports the diagnosis, but potassium is normal in most cases. Correct hypokalaemia before measuring the ratio because low potassium suppresses aldosterone.",
        },
        node: "lowk",
        claims: ["EN-PA-002", "EN-PA-020"],
      },
      {
        test: "Plasma aldosterone to renin ratio",
        shows: "The screening test: high aldosterone with suppressed renin. Medicines alter it: beta-blockers lower renin (false positives); ACE inhibitors, angiotensin receptor blockers and diuretics raise renin (false negatives); mineralocorticoid receptor antagonists invalidate it. Follow the local protocol on which to continue.",
        node: "renin",
        claims: ["EN-PA-020"],
      },
    ],
    confirmatory: [
      { test: "Confirmatory test in a specialist service (for example a saline infusion test)", shows: "Failure of aldosterone to suppress after a sodium load confirms autonomous secretion.", node: "aldo", claims: ["EN-PA-020"] },
    ],
    definitive: [
      { test: "CT of the adrenal glands", shows: "Looks for an adenoma and excludes a large mass suggesting carcinoma. It cannot show whether a nodule is the source of the aldosterone.", node: "cause", claims: ["EN-PA-020"] },
      { test: "Adrenal vein sampling", shows: "Compares aldosterone output from each gland to distinguish unilateral from bilateral disease before surgery is offered.", node: "cause", claims: ["EN-PA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Correct significant hypokalaemia with potassium replacement and check an ECG; treat severe hypertension along the usual pathway", claims: ["EN-PA-002", "EN-PA-020"] },
    ],
    firstLine: [
      { action: "Refer to endocrinology or a specialist hypertension service when the aldosterone to renin ratio is raised", claims: ["EN-PA-001", "EN-PA-020"] },
      { action: "Bilateral disease, or unilateral disease where surgery is not wanted or suitable: a mineralocorticoid receptor antagonist, usually spironolactone", detail: "Monitor potassium and renal function. Spironolactone also blocks androgen receptors and can cause gynaecomastia and menstrual disturbance; eplerenone or amiloride are alternatives.", claims: ["EN-PA-020"] },
    ],
    definitive: [
      { action: "Unilateral disease confirmed by adrenal vein sampling: laparoscopic adrenalectomy", detail: "Hypokalaemia is corrected in nearly all; blood pressure improves in most and is cured in a proportion, more often in younger people with a shorter history.", claims: ["EN-PA-020"] },
    ],
    escalation: [
      { action: "Blood pressure still raised on a mineralocorticoid receptor antagonist: add other antihypertensives, reinforce salt restriction and review adherence", claims: ["EN-PA-020"] },
      { action: "Onset at a young age or a family history: consider testing for familial forms", claims: ["EN-PA-020"] },
    ],
  },
  reasoning: [
    { answer: "Renin and angiotensin II stimulate aldosterone, which retains sodium and excretes potassium; restored volume turns renin off." },
    { answer: "The adrenal cortex secretes aldosterone autonomously, regardless of renin." },
    { answer: "Sodium retention and hypertension with suppressed renin, potassium and acid loss, and excess heart, brain and kidney damage." },
    { answer: "Resistant or early hypertension, sometimes with low potassium, cramps, weakness and nocturia; no oedema." },
    { answer: "Essential hypertension on a diuretic, renal artery stenosis, Cushing's syndrome, liquorice excess and rare tubular disorders." },
    { answer: "Severe hypokalaemia with weakness or arrhythmia, and accelerated hypertension, need urgent treatment." },
    { answer: "Screen with the ratio, confirm, find out whether one or both glands are responsible, then remove the gland or block the receptor." },
    { answer: "Unilateral versus bilateral secretion, fitness and wish for surgery, and tolerance of spironolactone decide the treatment." },
  ],
  twist: {
    change: "The same woman's tests show a high aldosterone and a high renin, and a bruit is heard beside her umbilicus.",
    consequence: "High renin means the aldosterone is being driven appropriately by the kidney: this is secondary hyperaldosteronism, here suggesting renal artery stenosis. The investigation is renal artery imaging, not adrenal vein sampling.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why people with primary aldosteronism are hypertensive but do not develop oedema.",
      prompt: "What does the kidney do once the circulation has expanded?",
      keyPoints: ["Aldosterone increases distal sodium reabsorption", "Extracellular volume expands and blood pressure rises", "Pressure natriuresis and natriuretic peptides reduce proximal sodium reabsorption", "Sodium balance is restored at a higher pressure; potassium loss continues"],
      model: "Aldosterone increases sodium reabsorption in the collecting duct and expands the extracellular volume. The higher pressure and natriuretic peptides then reduce sodium reabsorption elsewhere in the nephron, so sodium excretion returns to match intake after a gain of a few litres at most. This 'aldosterone escape' prevents oedema but leaves the person hypertensive, and potassium wasting continues because sodium is still delivered to the distal nephron.",
      rule: "Sodium escapes, potassium does not.",
    },
    q2: {
      kind: "recognition",
      stem: "A 39-year-old man has a blood pressure of 170/104 mmHg on amlodipine, ramipril and indapamide. His potassium was 3.4 mmol/L before the diuretic and fell to 2.8 mmol/L after it. Bicarbonate is raised and he has no oedema.",
      prompt: "What should be suspected and how is it screened for?",
      keyPoints: ["Resistant hypertension at a young age", "Hypokalaemia exaggerated by a diuretic", "Metabolic alkalosis", "Aldosterone to renin ratio"],
      model: "Primary aldosteronism: resistant hypertension with hypokalaemia that was present before, and unmasked by, a thiazide-like diuretic. Correct the potassium and measure the aldosterone to renin ratio, interpreting it in the light of his medicines.",
      answerLabel: "Primary aldosteronism",
      rule: "Resistant hypertension with low potassium: check the ratio.",
    },
    q3: {
      kind: "investigation",
      stem: "A 42-year-old woman with resistant hypertension has a potassium of 3.2 mmol/L. She takes no diuretics.",
      lead: "Which is the most appropriate screening test?",
      options: [
        { text: "Aldosterone to renin ratio", why: "Correct. High aldosterone with suppressed renin identifies primary aldosteronism." },
        { text: "CT of the adrenal glands", why: "Imaging comes after biochemical confirmation; adrenal nodules are common and often non-functioning.", errorType: "sequencing" },
        { text: "Plasma free metanephrines", why: "Screens for phaeochromocytoma, which does not cause hypokalaemic alkalosis.", errorType: "discrimination" },
        { text: "Adrenal vein sampling", why: "An invasive test used to lateralise once the diagnosis is confirmed.", errorType: "sequencing" },
        { text: "Serum aldosterone alone", why: "Cannot separate primary from secondary causes without renin.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "The ratio shows whether aldosterone is appropriate for the renin level. Localisation comes only after biochemical proof.",
      rule: "Ratio first, scan second, veins third.",
    },
    q4: {
      kind: "management",
      stem: "A 60-year-old man has confirmed primary aldosteronism. Adrenal vein sampling shows aldosterone excess from both glands.",
      lead: "Which is the most appropriate treatment?",
      options: [
        { text: "Spironolactone", why: "Correct. Bilateral disease is treated by blocking the mineralocorticoid receptor." },
        { text: "Bilateral adrenalectomy", why: "Would cause lifelong adrenal insufficiency; not used for bilateral hyperplasia.", errorType: "application" },
        { text: "Unilateral adrenalectomy of the larger gland", why: "Does not cure bilateral secretion.", errorType: "application" },
        { text: "Furosemide", why: "Worsens potassium loss and does not block aldosterone.", errorType: "mechanism" },
        { text: "Atenolol", why: "Does not address aldosterone excess.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Surgery is for unilateral disease. Bilateral disease is managed medically with a mineralocorticoid receptor antagonist and monitoring of potassium and renal function.",
      rule: "One gland: operate. Two glands: block the receptor.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 70-year-old smoker with peripheral arterial disease has hypertension, hypokalaemia and a creatinine that rose sharply after starting an ACE inhibitor. Aldosterone is high.",
      lead: "Which result would you expect for renin, and what does it indicate?",
      options: [
        { text: "High renin: secondary hyperaldosteronism from renal artery stenosis", why: "Correct. An underperfused kidney releases renin, which drives the aldosterone." },
        { text: "Low renin: primary aldosteronism", why: "Would not explain the rise in creatinine with an ACE inhibitor in a man with widespread atherosclerosis.", errorType: "discrimination" },
        { text: "Low renin: Cushing's syndrome", why: "Cortisol excess suppresses renin and aldosterone; aldosterone here is high.", errorType: "mechanism" },
        { text: "High renin: liquorice ingestion", why: "Liquorice gives a mineralocorticoid effect with low renin and low aldosterone.", errorType: "mechanism" },
        { text: "Normal renin: essential hypertension", why: "Does not account for hypokalaemia with high aldosterone.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Renin separates primary from secondary aldosterone excess: suppressed in primary disease, raised when the kidney is the driver.",
      rule: "High aldosterone: ask what renin is doing.",
    },
  },
  levels: {
    "Bilateral adrenal hyperplasia or aldosterone-producing adenoma": { beginner: "Overactive adrenal glands or a benign lump" },
    "Aldosterone secreted independently of renin": { beginner: "Too much salt-keeping hormone, all the time" },
    "Collecting duct retains sodium and water": { beginner: "Kidneys keep salt and water" },
    "Hypertension without oedema": { beginner: "High blood pressure, no swelling" },
    "Suppressed renin, high aldosterone to renin ratio": { beginner: "The kidney's own signal is switched off" },
    "Potassium and hydrogen ions lost in urine": { beginner: "Potassium and acid are lost in urine" },
    "Hypokalaemia and metabolic alkalosis": { beginner: "Low blood potassium" },
    "Weakness, cramps, polyuria": { beginner: "Weak, crampy muscles; passing lots of urine" },
    "Stroke, atrial fibrillation, heart and kidney damage": { beginner: "Damage to brain, heart and kidneys" },
  },
  enquiry: {
    opening: "Primary aldosteronism was long taught as a rarity found only when potassium was low. Wider testing has changed that view.",
    questions: [
      {
        question: "How common is primary aldosteronism among people with hypertension, and why is it so rarely diagnosed?",
        status: "emerging",
        answer: {
          beginner: "It seems to be much commoner than doctors used to think, because most people with it have normal potassium and so nobody looks. Exactly how common depends on how it is tested for.",
          student: "When people with hypertension are screened systematically, a meaningful minority have renin-independent aldosterone secretion, with higher proportions in resistant hypertension. Most have normal potassium. Low testing rates reflect the old teaching, uncertainty about interpreting the ratio on medication, and limited access to adrenal vein sampling.",
          advanced: "Autonomous aldosterone secretion appears to be a continuum, from normotensive people with subtle renin-independent secretion to overt disease, so prevalence depends on where thresholds are set. Whether treating the milder end with mineralocorticoid receptor antagonists improves outcomes beyond blood pressure control is not established.",
        },
        discriminate: "Would routine measurement of renin and aldosterone at diagnosis of hypertension, with targeted treatment, reduce cardiovascular events compared with usual care?",
        limits: "Prevalence estimates vary widely with the population, the assay and the confirmatory test used.",
        claims: ["EN-PA-010"],
      },
    ],
  },
  sources: [S.cksHypoK, S.ng136, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-PA-010", text: "The renin-angiotensin-aldosterone system and aldosterone action on the collecting duct; causes of primary aldosteronism; sodium retention, aldosterone escape and the absence of oedema; renin suppression and the contrast with secondary hyperaldosteronism; potassium and hydrogen ion loss; effects of hypokalaemia; excess cardiovascular and renal injury; changing estimates of prevalence. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-PA-001", text: "Lifestyle advice; no calcium, magnesium or potassium supplements to reduce BP. Offer drugs for stage 2 at any age; discuss drugs for stage 1 under 80 with target organ damage, established cardiovascular disease, renal disease, diabetes or 10-year risk 10% or more; consider under 60 with risk below 10%; consider over 80 if clinic BP over 150/90; under 40 consider specialist evaluation for secondary causes. Targets: under 80 clinic below 140/90 (ABPM or HBPM below 135/85); 80 and over below 150/90 (below 145/85).", source: "nice-ng136", locator: "Recommendations 1.4.1 to 1.4.7, 1.4.9, 1.4.10, 1.4.12 to 1.4.14, 1.4.20 to 1.4.22", review: "unreviewed" },
    { id: "EN-PA-002", text: "Hypokalaemia is serum potassium below 3.5 mmol/L: mild 3.0 to 3.4, moderate 2.5 to 2.9, severe below 2.5; clinical severity depends on symptoms and ECG changes. Features include weakness, cramps, paralysis, respiratory failure, constipation and ileus, polyuria and arrhythmias. Causes: diuretics, beta-agonists, insulin, corticosteroids, hyperaldosteronism, Cushing, hypomagnesaemia, vomiting and diarrhoea, alcohol, alkalosis, thyrotoxicosis and poor intake. Assess with medicines review, blood pressure, volume status and ECG. Admit immediately for potassium below 2.5 mmol/L, symptoms (especially arrhythmia, paralysis, respiratory failure or severe weakness), hypovolaemia, DKA, HHS, thyrotoxic crisis, acid-base disturbance, or severe (below 0.5 mmol/L) or symptomatic hypomagnesaemia. Discuss asymptomatic moderate hypokalaemia, high-risk comorbidity or unclear cause with a specialist. Otherwise treat the cause, stop culprit medicines, consider oral potassium, correct magnesium and recheck after 2 weeks.", source: "nice-cks-hypokalaemia", locator: "CKS Hypokalaemia: Summary", review: "unreviewed" },
    { id: "EN-PA-020", text: "Whom to test; correcting potassium before testing; the aldosterone to renin ratio as the screening test and the effects of antihypertensive medicines on it; specialist confirmatory testing; adrenal CT and adrenal vein sampling to subtype; laparoscopic adrenalectomy for unilateral disease; mineralocorticoid receptor antagonists for bilateral disease with monitoring of potassium and renal function; alternatives when spironolactone is not tolerated. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
