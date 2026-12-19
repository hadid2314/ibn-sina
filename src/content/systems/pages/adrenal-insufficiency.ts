import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Adrenal insufficiency, primary and secondary, including adrenal crisis. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const adrenalInsufficiency: TopicPage = {
  slug: "adrenal-insufficiency",
  vignette: {
    text:
      "A 29-year-old woman with autoimmune hypothyroidism has felt exhausted for six months, has lost 7 kg and feels faint when she stands. She craves crisps and salted peanuts. After two days of vomiting with a stomach bug she is brought to the emergency department drowsy, with a blood pressure of 78/44 mmHg. Her palmar creases and a recent appendix scar are noticeably dark. Sodium is 124 mmol/L, potassium 6.1 mmol/L and glucose 3.2 mmol/L.",
    question: "Which hormones is she missing, and what must be given before any test result comes back?",
    reveal:
      "Primary adrenal insufficiency in adrenal crisis. Without cortisol she cannot maintain vascular tone or glucose during illness; without aldosterone she loses sodium and retains potassium; the pituitary drives the failing gland with high ACTH, which darkens the skin. Give hydrocortisone 100 mg intravenously or intramuscularly at once with rapid 0.9% sodium chloride, and correct glucose. Take blood for cortisol and ACTH if it causes no delay, but never wait for the result.",
  },
  summary: {
    beginner:
      "The adrenal glands sit on top of the kidneys and make cortisol, the hormone that helps the body cope with illness and keeps blood pressure and sugar steady. If the glands fail, or the pituitary stops telling them to work, people feel tired, lose weight and become dizzy. A sudden illness can then cause a dangerous collapse. Treatment is replacement steroid tablets for life, with extra doses when unwell.",
    student:
      "Adrenal insufficiency is cortisol deficiency. Primary (Addison disease) is destruction of the adrenal cortex, most often autoimmune in the UK, with loss of cortisol and aldosterone and a high adrenocorticotrophic hormone (ACTH): fatigue, weight loss, postural hypotension, salt craving, hyperpigmentation, hyponatraemia and hyperkalaemia. Secondary is ACTH deficiency from pituitary disease, and tertiary is suppression of the axis by long-term glucocorticoid treatment, the commonest cause overall; aldosterone is preserved, so there is no hyperkalaemia or pigmentation. Test with an early morning cortisol and a short Synacthen test (SST); ACTH separates primary from secondary. Adrenal crisis is treated immediately with hydrocortisone 100 mg IV or IM and 0.9% sodium chloride. Long term: hydrocortisone in divided doses, fludrocortisone in primary disease, sick day rules and a steroid emergency card.",
    advanced:
      "Hyponatraemia in secondary disease is dilutional: cortisol normally restrains vasopressin, so its absence causes water retention resembling SIADH, with a normal potassium. The SST can be falsely normal soon after an acute pituitary insult, because the adrenals have not yet atrophied. Starting levothyroxine in unrecognised adrenal insufficiency can precipitate a crisis by increasing cortisol clearance. Autoimmune Addison disease clusters with thyroid disease, type 1 diabetes, pernicious anaemia, vitiligo and premature ovarian insufficiency.",
  },
  normal: {
    beginner:
      "The brain's pituitary gland sends a signal (ACTH) telling the adrenal glands to make cortisol, most in the early morning and more during illness. A second adrenal hormone, aldosterone, tells the kidneys to keep salt.",
    student:
      "Hypothalamic corticotrophin-releasing hormone drives pituitary ACTH, which drives cortisol from the zona fasciculata; cortisol feeds back on both. Aldosterone from the zona glomerulosa is controlled mainly by the renin-angiotensin system and potassium, not ACTH, and retains sodium while excreting potassium.",
    advanced: "Cortisol is permissive for catecholamine action on vessels, supports gluconeogenesis and allows free water excretion. Output rises several-fold in major illness.",
  },
  keyPoints: [
    "Fatigue, weight loss, postural dizziness and pigmentation: think Addison disease.",
    "Hyponatraemia with hyperkalaemia points to primary disease; secondary disease spares aldosterone.",
    "Suspected adrenal crisis: hydrocortisone 100 mg IV or IM immediately and 0.9% sodium chloride. Do not wait for tests.",
    "Long-term steroid treatment suppresses the axis; stopping suddenly or missing doses in illness can cause a crisis.",
    "Sick day rules: double the oral glucocorticoid dose in febrile illness; injectable hydrocortisone if vomiting.",
    "Fludrocortisone is needed only in primary disease.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Adrenal destruction, or loss of ACTH drive",
      why: {
        beginner: "Either the adrenal glands themselves are damaged, usually by the immune system, or the pituitary signal is missing, most often after long courses of steroid medicines.",
        student: "Primary: autoimmune adrenalitis, tuberculosis, metastases, adrenal haemorrhage, congenital adrenal hyperplasia. Secondary: pituitary tumour, surgery, radiotherapy or apoplexy. Tertiary: exogenous glucocorticoids suppressing the axis.",
      },
      claims: ["EN-AI-010"],
    },
    {
      id: "cortisol",
      kind: "process",
      label: "Cortisol deficiency",
      from: [{ id: "cause", verb: "leads to", type: "causes" }],
      why: {
        beginner: "Without cortisol the body cannot keep blood pressure and sugar up, especially when ill.",
        student: "Loss of vascular responsiveness to catecholamines, reduced gluconeogenesis and impaired free water excretion: fatigue, anorexia, weight loss, hypotension, hypoglycaemia and hyponatraemia.",
      },
      claims: ["EN-AI-010"],
    },
    {
      id: "acth",
      kind: "sign",
      label: "High ACTH: hyperpigmentation (primary only)",
      from: [{ id: "cortisol", verb: "removes feedback, raising ACTH, which causes", type: "compensates" }],
      predict: "The pituitary is healthy and senses low cortisol. What will it do, and what might that do to the skin?",
      why: {
        beginner: "The pituitary shouts louder at the failing glands. The same signal darkens the skin, most in creases, scars and inside the mouth.",
        student: "ACTH and related peptides from pro-opiomelanocortin stimulate melanocortin receptors: pigmentation of palmar creases, new scars, pressure areas and buccal mucosa. Absent in secondary disease, where ACTH is low.",
      },
      claims: ["EN-AI-010"],
    },
    {
      id: "aldo",
      kind: "process",
      label: "Aldosterone deficiency (primary only)",
      from: [{ id: "cause", verb: "when the cortex is destroyed causes", type: "causes" }],
      why: {
        beginner: "The kidneys lose salt and water and hold on to potassium.",
        student: "Renal sodium wasting, volume depletion and reduced potassium and hydrogen ion excretion. Preserved in secondary disease because aldosterone depends on renin, not ACTH.",
      },
      claims: ["EN-AI-010"],
    },
    {
      id: "postural",
      kind: "symptom",
      label: "Postural dizziness, salt craving, fatigue and weight loss",
      from: [
        { id: "aldo", verb: "depletes volume, causing", type: "causes" },
        { id: "cortisol", verb: "contributes to", type: "causes" },
      ],
      why: "Low circulating volume and poor vascular tone cause a postural fall in blood pressure; nausea, abdominal pain and anorexia are common and nonspecific.",
      claims: ["EN-AI-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Low sodium, high potassium, low glucose; low cortisol on Synacthen test",
      from: [
        { id: "aldo", verb: "is shown by", type: "reveals" },
        { id: "cortisol", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests show low salt, high potassium and a cortisol level that does not rise when the glands are stimulated.",
        student: "Hyponatraemia is common to both types; hyperkalaemia and a mild metabolic acidosis indicate mineralocorticoid loss. Cortisol fails to rise adequately after synthetic ACTH.",
      },
      claims: ["EN-AI-010"],
    },
    {
      id: "stress",
      kind: "process",
      label: "Illness, surgery or missed steroid doses",
      from: [{ id: "cortisol", verb: "cannot rise to meet", type: "worsens" }],
      why: "Infection (especially gastroenteritis, which also stops tablets being absorbed), trauma, surgery or abrupt steroid withdrawal raise the requirement beyond what is available.",
      claims: ["EN-AI-010"],
    },
    {
      id: "crisis",
      kind: "complication",
      label: "Adrenal crisis: shock, hypoglycaemia, coma",
      from: [{ id: "stress", verb: "precipitates", type: "causes" }],
      why: {
        beginner: "Blood pressure collapses and the person becomes drowsy. It is fatal without a steroid injection and fluids.",
        student: "Hypotension poorly responsive to fluids alone, vomiting, abdominal pain, confusion, hypoglycaemia, hyponatraemia and, in primary disease, hyperkalaemia.",
      },
      claims: ["EN-AI-010"],
    },
  ],
  mindMap: [
    { label: "Primary causes", items: ["Autoimmune adrenalitis", "Tuberculosis", "Metastases", "Adrenal haemorrhage", "Congenital adrenal hyperplasia"] },
    { label: "Secondary and tertiary", items: ["Long-term glucocorticoids", "Pituitary tumour", "Pituitary surgery or radiotherapy", "Apoplexy"] },
    { label: "Features", items: ["Fatigue", "Weight loss", "Postural hypotension", "Salt craving", "Pigmentation", "Abdominal pain", "Vomiting"] },
    { label: "Tests", items: ["9 am cortisol", "Short Synacthen test", "ACTH", "Urea and electrolytes", "Glucose", "Adrenal antibodies", "Renin"] },
    { label: "Treatment", items: ["Hydrocortisone", "Fludrocortisone", "Sick day rules", "Emergency injection", "Steroid emergency card"] },
  ],
  presentation: {
    symptoms: [
      { text: "Tiredness and weakness for months", node: "postural", presents: ["fatigue"], claims: ["EN-AI-010"] },
      { text: "Weight loss and poor appetite", node: "postural", presents: ["weight-loss", "appetite-change"] },
      { text: "Dizziness on standing; salt craving", node: "postural", presents: ["dizziness"] },
      { text: "Nausea, vomiting and abdominal pain", node: "crisis", presents: ["vomiting", "abdominal-pain"] },
      { text: "Collapse or drowsiness during an intercurrent illness", node: "crisis", presents: ["decreased-loss-of-consciousness", "deteriorating-patient"] },
    ],
    signs: [
      { text: "Pigmented palmar creases, scars and buccal mucosa (primary)", node: "acth" },
      { text: "Low blood pressure with a postural drop", node: "postural", presents: ["low-blood-pressure"] },
      { text: "Shock out of proportion to the illness", node: "crisis", presents: ["shock-presentation"] },
      { text: "Vitiligo or other autoimmune disease", node: "cause" },
    ],
    labs: [
      { text: "Hyponatraemia; hyperkalaemia in primary disease", node: "bloods", presents: ["electrolyte-abnormalities"] },
      { text: "Hypoglycaemia, raised urea, mild metabolic acidosis", node: "bloods" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urea and electrolytes, glucose, and an early morning (about 9 am) serum cortisol",
        shows: {
          beginner: "Cortisol should be at its highest in the morning. A very low level suggests the glands are failing.",
          student: "NICE (8 am to 9 am, adults): below 150 nmol/L suggests adrenal insufficiency (refer, consider starting treatment); 150 to 300 nmol/L is uncertain (repeat, seek advice); above 300 nmol/L makes it very unlikely. Oral oestrogen and recent steroid injections distort the result.",
        },
        node: "bloods",
        claims: ["EN-AI-001"],
      },
    ],
    confirmatory: [
      {
        test: "Short Synacthen test",
        shows: {
          beginner: "An injection that copies the pituitary signal. Healthy glands respond with a rise in cortisol; failing glands do not.",
          student: "Cortisol measured before and after synthetic ACTH; an inadequate rise confirms adrenal insufficiency. It can be falsely reassuring in recent-onset secondary disease. Oral oestrogen raises total cortisol and can mask deficiency.",
        },
        node: "bloods",
        claims: ["EN-AI-020"],
      },
      { test: "Plasma ACTH (with renin and aldosterone)", shows: "High ACTH and high renin indicate primary disease; low or inappropriately normal ACTH indicates secondary or tertiary disease.", node: "acth", claims: ["EN-AI-020"] },
    ],
    definitive: [
      { test: "Adrenal (21-hydroxylase) antibodies; adrenal CT if antibodies are negative", shows: "Autoimmune adrenalitis, or another cause such as tuberculosis, haemorrhage or metastases.", node: "cause", claims: ["EN-AI-020"] },
      { test: "Pituitary hormone profile and pituitary MRI when ACTH is low and no steroid exposure explains it", shows: "Other pituitary deficiencies and a structural cause.", node: "cause", claims: ["EN-AI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected adrenal crisis: hydrocortisone 100 mg IV or IM immediately, without waiting for results", detail: "Take blood for cortisol and ACTH first only if this causes no delay. Continue hydrocortisone by infusion or regular injection until the patient is stable and eating.", claims: ["EN-AI-001"] },
      { action: "1 litre of 0.9% sodium chloride intravenously over 30 minutes, then further fluid guided by haemodynamics, correct hypoglycaemia, monitor potassium and treat the precipitating illness", claims: ["EN-AI-001"] },
    ],
    firstLine: [
      { action: "Lifelong glucocorticoid replacement, usually hydrocortisone 15 to 25 mg a day in 2 to 4 divided doses (prednisolone 3 to 5 mg once daily as an alternative)", claims: ["EN-AI-001"] },
      { action: "Primary disease: add fludrocortisone, adjusted by postural blood pressure, electrolytes and renin", claims: ["EN-AI-001"] },
    ],
    definitive: [
      { action: "Education on sick day rules: during significant illness take at least 40 mg hydrocortisone a day in 2 to 4 doses (or at least 10 mg prednisolone); repeat a dose at double strength if vomited within 30 minutes, and use the intramuscular hydrocortisone kit and attend hospital if vomiting recurs; 2 or 3 emergency kits", claims: ["EN-AI-001"] },
      { action: "Steroid emergency card and medical alert identification; additional steroid cover for surgery, labour and invasive procedures", claims: ["EN-AI-001"] },
    ],
    escalation: [
      { action: "Refer to endocrinology; screen periodically for associated autoimmune disease in Addison disease", claims: ["EN-AI-001", "EN-AI-020"] },
      { action: "People on long-term glucocorticoids: taper, do not stop abruptly, and treat as at risk of crisis during illness", claims: ["EN-AI-001"] },
    ],
  },
  reasoning: [
    { answer: "ACTH from the pituitary drives cortisol, which rises in illness and sustains vascular tone and glucose; aldosterone, driven by renin, retains sodium and excretes potassium." },
    { answer: "Either the adrenal cortex is destroyed (cortisol and aldosterone lost, ACTH high) or ACTH is missing (cortisol lost, aldosterone kept)." },
    { answer: "Volume depletion, hypotension, hyponatraemia, hypoglycaemia and, in primary disease, hyperkalaemia and pigmentation; an added stress causes crisis." },
    { answer: "Months of fatigue, weight loss, postural dizziness and gut symptoms, or sudden collapse during an infection or after stopping steroids." },
    { answer: "Sepsis, gastroenteritis, eating disorders, depression, malignancy, hypothyroidism, and SIADH as another cause of hyponatraemia." },
    { answer: "Hypotension, vomiting, drowsiness or hypoglycaemia in anyone with known or possible adrenal insufficiency or on long-term steroids is a crisis until proven otherwise." },
    { answer: "Replace what is missing: glucocorticoid always, mineralocorticoid in primary disease, and more glucocorticoid whenever the body is stressed." },
    { answer: "Vomiting means tablets cannot be relied on and injection is needed; a low ACTH redirects the search to the pituitary or to steroid exposure." },
  ],
  twist: {
    change: "A 68-year-old man who has taken prednisolone for polymyalgia rheumatica for two years stops it himself and a week later is admitted with pneumonia and hypotension. His potassium is normal and his skin is not pigmented.",
    consequence: "This is tertiary adrenal insufficiency from axis suppression: ACTH is low, so there is no pigmentation, and aldosterone is intact, so potassium is normal. The emergency treatment is the same, hydrocortisone and fluids, but he will not need fludrocortisone.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why hyperkalaemia and skin pigmentation occur in primary but not secondary adrenal insufficiency.",
      prompt: "What controls aldosterone, and what happens to ACTH in each case?",
      keyPoints: ["Aldosterone is controlled by renin-angiotensin and potassium, not ACTH", "Primary disease destroys the whole cortex", "Aldosterone loss causes sodium wasting and potassium retention", "ACTH is high in primary and low in secondary disease", "ACTH-related peptides stimulate melanocytes"],
      model: "In primary disease the cortex itself is destroyed, so aldosterone is lost with cortisol: sodium is wasted and potassium retained. Low cortisol removes feedback and ACTH rises; ACTH and related peptides stimulate melanocytes, darkening the skin. In secondary disease ACTH is low, so there is no pigmentation, and aldosterone continues under renin control, so potassium stays normal.",
      rule: "Pigment and potassium point to the gland; neither points to the pituitary or to steroids.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman with known Addison disease has had vomiting and diarrhoea for a day. She is drowsy with a blood pressure of 82/50 mmHg.",
      prompt: "What is happening and what is the first treatment?",
      keyPoints: ["Illness raises cortisol requirement", "Vomiting prevents absorption of tablets", "Adrenal crisis", "Hydrocortisone 100 mg IV or IM immediately", "Intravenous 0.9% sodium chloride"],
      model: "Adrenal crisis: gastroenteritis has increased her need for cortisol and stopped her absorbing her tablets. Give hydrocortisone 100 mg IV or IM at once, then rapid 0.9% sodium chloride, check glucose and treat the cause.",
      answerLabel: "Adrenal crisis; hydrocortisone 100 mg now",
      rule: "Steroid first, tests later.",
    },
    q3: {
      kind: "investigation",
      stem: "A 34-year-old man has fatigue, weight loss, pigmented palmar creases, sodium 128 mmol/L and potassium 5.6 mmol/L. He is haemodynamically stable. His 9 am cortisol is borderline low.",
      lead: "Which test confirms the diagnosis?",
      options: [
        { text: "Short Synacthen test", why: "Correct. An inadequate cortisol rise after synthetic ACTH confirms adrenal insufficiency." },
        { text: "Overnight dexamethasone suppression test", why: "Tests for cortisol excess, the opposite problem.", errorType: "discrimination" },
        { text: "Random afternoon cortisol", why: "Cortisol is normally low later in the day, so this cannot confirm deficiency.", errorType: "knowledge" },
        { text: "24-hour urinary free cortisol", why: "Used for suspected Cushing syndrome; insensitive for deficiency.", errorType: "discrimination" },
        { text: "Adrenal CT", why: "Looks for a cause once deficiency is proven; it does not test function.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Suspected deficiency is tested by stimulation. ACTH and adrenal antibodies then establish the level and cause.",
      rule: "Too little: stimulate. Too much: suppress.",
    },
    q4: {
      kind: "management",
      stem: "A 40-year-old woman with Addison disease takes hydrocortisone and fludrocortisone. She has influenza with a temperature of 38.7 °C but is eating and not vomiting.",
      lead: "What should she do with her medication?",
      options: [
        { text: "Double her hydrocortisone dose until she has recovered", why: "Correct. Standard sick day rule for a febrile illness when tablets can be taken." },
        { text: "Continue her usual doses", why: "Her adrenals cannot raise cortisol for the illness, risking crisis.", errorType: "application" },
        { text: "Double her fludrocortisone dose only", why: "The stress response is glucocorticoid; fludrocortisone is not increased for illness.", errorType: "mechanism" },
        { text: "Stop hydrocortisone until the fever settles", why: "Steroids must never be stopped; this would precipitate a crisis.", errorType: "knowledge" },
        { text: "Give herself intramuscular hydrocortisone and go to hospital", why: "Needed if she were vomiting, unable to take tablets or deteriorating.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Mimic the normal stress response by increasing glucocorticoid. Injection and urgent help are for vomiting, severe illness or major injury.",
      rule: "Fever: double the dose. Vomiting: inject and call.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 58-year-old woman had pituitary surgery a year ago. She is tired, pale and has sodium 127 mmol/L, potassium 4.2 mmol/L and a low morning cortisol. Her skin is not pigmented.",
      lead: "Which pattern best fits?",
      options: [
        { text: "Secondary adrenal insufficiency with low ACTH", why: "Correct. No pigmentation, normal potassium and a pituitary history indicate ACTH deficiency." },
        { text: "Primary adrenal insufficiency with high ACTH", why: "Would be expected to cause pigmentation and hyperkalaemia.", errorType: "discrimination" },
        { text: "Primary hyperaldosteronism", why: "Causes hypertension and hypokalaemia, not hyponatraemia with low cortisol.", errorType: "knowledge" },
        { text: "Cushing disease recurrence", why: "Cortisol would be high, not low.", errorType: "reading" },
        { text: "Isolated mineralocorticoid deficiency", why: "Would cause hyperkalaemia and would not explain the low cortisol.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Hyponatraemia occurs in both types, through water retention in secondary disease. Potassium and pigmentation separate them, and ACTH confirms.",
      rule: "Low sodium in both; high potassium only in primary.",
    },
  },
  levels: {
    "Adrenal destruction, or loss of ACTH drive": { beginner: "Damaged adrenal glands, or no signal from the pituitary" },
    "Cortisol deficiency": { beginner: "Too little cortisol" },
    "High ACTH: hyperpigmentation (primary only)": { beginner: "The pituitary signal rises and darkens the skin" },
    "Aldosterone deficiency (primary only)": { beginner: "The kidneys lose salt" },
    "Postural dizziness, salt craving, fatigue and weight loss": { beginner: "Tired, dizzy on standing, craving salt" },
    "Low sodium, high potassium, low glucose; low cortisol on Synacthen test": { beginner: "Blood tests show the shortage" },
    "Illness, surgery or missed steroid doses": { beginner: "An illness or missed tablets" },
    "Adrenal crisis: shock, hypoglycaemia, coma": { beginner: "Sudden collapse" },
  },
  enquiry: {
    opening: "Replacement tablets restore the missing hormone, yet many people with Addison disease still report tiredness and poorer quality of life.",
    questions: [
      {
        question: "Why do people on adequate hydrocortisone replacement often still feel unwell?",
        status: "debated",
        answer: {
          beginner: "Tablets give cortisol in a few peaks through the day. The body normally makes it in a smooth daily rhythm, starting to rise before waking, which tablets taken on waking cannot copy.",
          student: "Conventional hydrocortisone produces peaks and troughs and misses the pre-waking rise, so patients wake cortisol-deficient and may be over-replaced later. Dose is judged clinically because there is no reliable blood marker of adequacy. Loss of adrenal androgens in women may also contribute.",
          advanced: "Modified-release preparations aim to reproduce the circadian profile, and DHEA replacement has been tried for well-being in women. Evidence of benefit on outcomes that matter to patients is limited and inconsistent, and over-replacement carries metabolic and bone risks.",
        },
        discriminate: "Do regimens that restore the overnight cortisol rise improve fatigue compared with the same total daily dose given conventionally?",
        limits: "Trials are small, quality-of-life measures are subjective and there is no agreed biomarker of tissue cortisol action.",
        claims: ["EN-AI-010", "EN-AI-020"],
      },
    ],
  },
  sources: [S.ng243, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-AI-010", text: "Hypothalamic-pituitary-adrenal axis and renin control of aldosterone; causes of primary, secondary and tertiary adrenal insufficiency; mechanisms of pigmentation, hyponatraemia, hyperkalaemia, hypotension and hypoglycaemia; clinical features; precipitants and features of adrenal crisis; autoimmune associations; limits of conventional replacement. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-AI-001", text: "NICE NG243: 8 am to 9 am serum cortisol for suspected adrenal insufficiency (adults: below 150 nmol/L likely, 150 to 300 uncertain, above 300 very unlikely); wait 4 weeks after steroid injections and stop oral oestrogen for 6 weeks before testing. Replacement: hydrocortisone 15 to 25 mg daily in divided doses, prednisolone 3 to 5 mg as an alternative, fludrocortisone from 50 micrograms adjusted to electrolytes, renin and postural symptoms in primary disease. Steroid Emergency Card; 2 or 3 intramuscular hydrocortisone emergency kits with training. Sick-day dosing: at least 40 mg hydrocortisone or 10 mg prednisolone daily; admit and give 100 mg IM or IV hydrocortisone if oral steroids cannot be absorbed; peri-procedure cover. Adrenal crisis: hydrocortisone IV or IM immediately (no risk of overdose), ambulance to hospital, 1 L 0.9% sodium chloride over 30 minutes, frequent monitoring of blood pressure, electrolytes and glucose, hydrocortisone continued by infusion or 4 times daily injections until stable, treat the cause and involve endocrinology. Withdraw long-term glucocorticoids by tapering.", source: "nice-ng243", locator: "Recommendations 1.1.3, 1.1.4, 1.2.8 to 1.2.12, 1.3.2, 1.3.7, 1.3.10, 1.4.1, 1.4.2, 1.4.5 to 1.4.8, 1.6.1, 1.7.1 to 1.7.9, 1.9.7; tables 1 and 2", review: "unreviewed" },
    { id: "EN-AI-020", text: "Short Synacthen test, ACTH, renin, adrenal antibodies, adrenal CT and pituitary imaging to find the level and cause; screening for associated autoimmune disease. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
