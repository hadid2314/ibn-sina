import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Benign prostatic hyperplasia. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against NICE.
 */
export const benignProstaticHyperplasia: TopicPage = {
  slug: "benign-prostatic-hyperplasia",
  vignette: {
    text:
      "A 68-year-old man has to stand and wait before his urine starts. The stream is weak and stops and starts, he dribbles afterwards and he never feels empty. He now gets up three times a night. He has no pain, no blood in the urine and no weight loss. On rectal examination the prostate is enlarged, smooth and rubbery with a groove still felt down the middle.",
    question: "Why does a gland that is not cancerous make it both harder to start passing urine and harder to hold it?",
    reveal:
      "Benign prostatic hyperplasia. The middle part of the prostate, which wraps the urethra, grows and squeezes it, and the smooth muscle in the gland adds to the squeeze. The bladder must push harder; its wall thickens and becomes irritable, which gives urgency and night-time voiding. Assess with a symptom score, urinalysis and examination. Offer an alpha-blocker for bothersome symptoms, add a 5-alpha reductase inhibitor if the gland is large, and offer surgery if medicines fail or complications develop.",
  },
  summary: {
    beginner:
      "The prostate is a gland that sits around the tube leaving the bladder. In most men it grows with age. The growth is not cancer, but it narrows the tube, so the stream is weak, slow to start and never quite finishes. The bladder becomes twitchy and wakes the man at night. Tablets can relax or shrink the gland and an operation can core it out.",
    student:
      "Benign prostatic hyperplasia (BPH) is hyperplasia of the stroma and glands of the transition zone, driven by dihydrotestosterone (DHT) and age. It causes lower urinary tract symptoms (LUTS): voiding (hesitancy, weak or intermittent stream, straining, terminal dribbling, incomplete emptying) and storage (frequency, urgency, nocturia). Assess with the International Prostate Symptom Score (IPSS), urinalysis, digital rectal examination (DRE), renal function if retention is suspected, and prostate-specific antigen (PSA) after counselling. Treat by bother: lifestyle advice, an alpha-1 blocker (for example tamsulosin), a 5-alpha reductase inhibitor (for example finasteride) for a large gland, or both; surgery such as transurethral resection of the prostate (TURP) for failure of medical treatment or complications (retention, recurrent infection, bladder stones, renal impairment).",
    advanced:
      "Symptoms correlate poorly with prostate size: obstruction has a static component (bulk) and a dynamic component (alpha-1 adrenergic tone in the prostatic stroma and bladder neck), and much of the symptom burden comes from the bladder's response (detrusor hypertrophy, overactivity and later failure). LUTS in an older man are therefore not synonymous with BPH; nocturnal polyuria, overactive bladder, stricture, cancer and medicines all need considering. High-pressure chronic retention can silently damage the upper tracts with little in the way of symptoms.",
  },
  normal: {
    beginner: "The prostate adds fluid to semen. The urethra runs through its middle, so urine has to pass through the gland on its way out.",
    student:
      "The prostate surrounds the prostatic urethra below the bladder neck. The transition zone lies around the urethra; the peripheral zone lies at the back and is what the finger feels on DRE. Testosterone is converted in the gland to the more potent DHT by 5-alpha reductase. Voiding needs detrusor contraction with a relaxed, open outlet.",
    advanced: "Flow depends on detrusor pressure and outlet resistance. Alpha-1 receptors maintain smooth muscle tone in the bladder neck and prostatic stroma; muscarinic M3 receptors drive detrusor contraction.",
  },
  keyPoints: [
    "Voiding symptoms come from the obstruction; storage symptoms come from the bladder's reaction to it.",
    "Smooth, enlarged prostate with a preserved median sulcus on DRE; a hard, irregular gland suggests cancer.",
    "Alpha-blockers work within days by relaxing smooth muscle; 5-alpha reductase inhibitors shrink the gland over months.",
    "5-alpha reductase inhibitors roughly halve the PSA; interpret results with that in mind.",
    "Painless overflow incontinence at night with a palpable bladder: chronic retention, check renal function.",
  ],
  mechanism: [
    {
      id: "age",
      kind: "trigger",
      label: "Ageing with normal androgen exposure",
      why: {
        beginner: "The prostate keeps responding to male hormones throughout life, and in older age it starts to grow again.",
        student: "Age and functioning testes are the two requirements. DHT, made in the gland by 5-alpha reductase, drives growth; the rising oestrogen to androgen ratio with age may contribute.",
      },
      claims: ["MH-BPH-010"],
    },
    {
      id: "hyperplasia",
      kind: "process",
      label: "Transition zone hyperplasia",
      from: [{ id: "age", verb: "drives", type: "causes" }],
      why: {
        beginner: "The part of the gland that hugs the urine tube makes more cells and forms nodules.",
        student: "Nodular hyperplasia of stromal and glandular elements around the urethra. It is an increase in cell number, not cell size, and is not premalignant.",
      },
      claims: ["MH-BPH-010"],
    },
    {
      id: "obstruction",
      kind: "process",
      label: "Bladder outflow obstruction",
      from: [{ id: "hyperplasia", verb: "compresses the urethra, causing", type: "causes" }],
      predict: "One medicine helps within days and another takes months. What two different things must be narrowing the outlet?",
      why: {
        beginner: "The tube is squeezed in two ways: by the bulk of the gland and by muscle in the gland that tightens.",
        student: "Static component: bulk. Dynamic component: alpha-1 mediated smooth muscle tone in the stroma and bladder neck. Alpha-blockers act on tone; 5-alpha reductase inhibitors act on bulk.",
      },
      claims: ["MH-BPH-010"],
    },
    {
      id: "voiding",
      kind: "symptom",
      label: "Voiding symptoms",
      from: [{ id: "obstruction", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Slow to start, a weak stream that stops and starts, dribbling at the end and a feeling of not being empty.",
        student: "Hesitancy, weak and intermittent stream, straining, terminal dribbling and incomplete emptying.",
      },
      claims: ["MH-BPH-010"],
    },
    {
      id: "detrusor",
      kind: "compensation",
      label: "Detrusor hypertrophy and overactivity",
      from: [{ id: "obstruction", verb: "makes the bladder work harder, leading to", type: "compensates" }],
      why: {
        beginner: "The bladder muscle bulks up to push past the blockage, and becomes twitchy.",
        student: "Hypertrophy maintains flow at the cost of higher pressure. The wall becomes trabeculated and overactive, with reduced compliance.",
      },
      claims: ["MH-BPH-010"],
    },
    {
      id: "storage",
      kind: "symptom",
      label: "Storage symptoms",
      from: [{ id: "detrusor", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Going often, having to rush, and getting up at night.",
        student: "Frequency, urgency and nocturia. These are usually the most bothersome symptoms and the reason men seek help.",
      },
      claims: ["MH-BPH-010"],
    },
    {
      id: "residual",
      kind: "lab",
      label: "Reduced flow rate and raised residual volume",
      from: [{ id: "obstruction", verb: "is measured as", type: "reveals" }],
      why: "Uroflowmetry shows a low peak flow with a prolonged, flat trace; a bladder scan after voiding shows urine left behind. Neither distinguishes obstruction from a weak detrusor on its own.",
      claims: ["MH-BPH-010"],
    },
    {
      id: "retention",
      kind: "complication",
      label: "Acute or chronic urinary retention",
      from: [
        { id: "obstruction", verb: "can progress to", type: "risk" },
        { id: "detrusor", verb: "when it fails, leads to", type: "risk" },
      ],
      why: {
        beginner: "The bladder may suddenly be unable to empty, which is painful, or may slowly fill and overflow without pain.",
        student: "Acute retention is painful and often precipitated by constipation, infection, alcohol, surgery or anticholinergic and sympathomimetic medicines. Chronic retention is painless, with overflow and nocturnal enuresis.",
      },
      claims: ["MH-BPH-010"],
    },
    {
      id: "upper",
      kind: "complication",
      label: "Hydronephrosis, infection, stones",
      from: [{ id: "retention", verb: "causes back pressure and stasis, leading to", type: "risk" }],
      why: "High-pressure retention transmits pressure to the ureters and kidneys, causing bilateral hydronephrosis and renal impairment. Stagnant urine predisposes to infection and bladder stones.",
      claims: ["MH-BPH-010"],
    },
  ],
  mindMap: [
    { label: "Voiding symptoms", items: ["Hesitancy", "Weak stream", "Intermittency", "Straining", "Terminal dribbling", "Incomplete emptying"] },
    { label: "Storage symptoms", items: ["Frequency", "Urgency", "Nocturia"] },
    { label: "Assessment", items: ["IPSS", "Urinalysis", "DRE", "PSA after counselling", "Frequency-volume chart", "Flow rate and residual"] },
    { label: "Medicines", items: ["Alpha-1 blocker", "5-alpha reductase inhibitor", "Combination", "Antimuscarinic for storage symptoms"] },
    { label: "Complications", items: ["Acute retention", "Chronic retention", "Urinary infection", "Bladder stones", "Renal impairment", "Haematuria"] },
    { label: "Surgery", items: ["TURP", "Laser enucleation", "Open prostatectomy for very large glands"] },
  ],
  presentation: {
    symptoms: [
      { text: "Hesitancy, weak or intermittent stream, terminal dribbling, incomplete emptying", node: "voiding", presents: ["urinary-symptoms"] },
      { text: "Frequency, urgency and nocturia", node: "storage", presents: ["urinary-symptoms"] },
      { text: "Sudden painful inability to pass urine", node: "retention", presents: ["oliguria-anuria"] },
      { text: "Painless night-time wetting from overflow", node: "retention" },
      { text: "Visible haematuria from prostatic veins (still needs investigating for cancer)", node: "hyperplasia", presents: ["haematuria"] },
    ],
    signs: [
      { text: "Smooth, symmetrical, enlarged prostate with a preserved median sulcus", node: "hyperplasia" },
      { text: "Palpable bladder, dull to percussion", node: "retention", presents: ["abdominal-mass"] },
    ],
    labs: [
      { text: "Raised creatinine in high-pressure chronic retention", node: "upper", presents: ["acute-kidney-injury-presentation"] },
      { text: "PSA may be mildly raised by gland size, infection or retention", node: "hyperplasia" },
      { text: "Low peak flow and significant post-void residual", node: "residual" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History with IPSS and a frequency-volume chart",
        shows: {
          beginner: "A questionnaire scores how bad and how bothersome the symptoms are; a diary shows how much is passed and when.",
          student: "IPSS grades symptoms as mild (0 to 7), moderate (8 to 19) or severe (20 to 35) and includes a quality of life question. The chart separates nocturnal polyuria and high fluid intake from a small-capacity bladder.",
        },
        node: "voiding",
        claims: ["MH-BPH-001", "MH-BPH-020"],
      },
      { test: "Urine dipstick, examination of abdomen and external genitalia, DRE, medicines review and frequency-volume chart", shows: "Urinalysis for infection, blood and glucose. Feel for a bladder. DRE for size, consistency and nodules.", node: "hyperplasia", claims: ["MH-BPH-001"] },
      { test: "Creatinine and eGFR only if renal impairment is suspected (palpable bladder, nocturnal enuresis, recurrent UTI or renal stones)", shows: "Back-pressure renal impairment.", node: "upper", claims: ["MH-BPH-001"] },
    ],
    confirmatory: [
      { test: "PSA, after discussing what the test can and cannot show", shows: "Offered when symptoms suggest outflow obstruction, the prostate feels abnormal or the man is concerned about cancer. Raised by BPH, infection, retention and instrumentation as well as cancer.", node: "hyperplasia", claims: ["MH-BPH-001"] },
      { test: "Uroflowmetry and post-void residual volume (bladder scan)", shows: "Low peak flow and incomplete emptying; not routine at initial assessment; offered at specialist assessment.", node: "residual", claims: ["MH-BPH-001"] },
    ],
    definitive: [
      { test: "Upper tract imaging only when indicated (chronic retention, haematuria, recurrent infection, sterile pyuria, profound symptoms, pain)", shows: "Hydronephrosis, bladder wall thickening, residual volume and stones.", node: "upper", claims: ["MH-BPH-001", "MH-BPH-020"] },
      { test: "Cystoscopy or urodynamic studies in selected cases", shows: "No routine cystoscopy for uncomplicated LUTS; offered for recurrent infection, sterile pyuria, haematuria, profound symptoms or pain. Multichannel cystometry is considered before surgery.", node: "obstruction", claims: ["MH-BPH-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute retention: urethral catheter, record the volume drained, treat the precipitant, start an alpha-blocker before a trial without catheter", claims: ["MH-BPH-020"] },
      { action: "Chronic retention with renal impairment: catheterise, monitor for post-obstructive diuresis and refer to urology", claims: ["MH-BPH-020"] },
    ],
    firstLine: [
      { action: "Not bothersome or complicated: reassurance and lifestyle advice (fluid intake, caffeine and alcohol, medicines review); supervised bladder training for overactive bladder symptoms; drugs only when conservative measures fail", claims: ["MH-BPH-001", "MH-BPH-020"] },
      { action: "Moderate to severe symptoms: offer an alpha-blocker (alfuzosin, doxazosin, tamsulosin or terazosin), reviewed at 4 to 6 weeks then every 6 to 12 months; warn of dizziness, postural hypotension and ejaculatory change", claims: ["MH-BPH-001", "MH-BPH-020"] },
    ],
    definitive: [
      { action: "Prostate over 30 g or PSA above 1.4 ng/mL with high risk of progression: offer a 5-alpha reductase inhibitor such as finasteride (consider combining with an alpha-blocker if bothersome), reviewed at 3 to 6 months; benefit takes months; warn of reduced libido and erectile dysfunction", claims: ["MH-BPH-001", "MH-BPH-020"] },
      { action: "Overactive bladder symptoms: offer an anticholinergic (mirabegron or vibegron if unsuitable); consider adding one to an alpha-blocker for persisting storage symptoms, provided the residual volume is not high; no PDE-5 inhibitors for LUTS alone", claims: ["MH-BPH-001", "MH-BPH-020"] },
    ],
    escalation: [
      { action: "Offer surgery (TURP, TUVP or HoLEP; incision for a prostate under 30 g; open prostatectomy only over 80 g) for severe voiding symptoms or when other treatment fails, and refer or for recurrent retention, recurrent infection, bladder stones, haematuria from the prostate or renal impairment from obstruction", claims: ["MH-BPH-001", "MH-BPH-020"] },
      { action: "Urgent suspected cancer referral for a hard or irregular prostate or a PSA above the age-specific range", claims: ["MH-BPH-020"] },
    ],
  },
  reasoning: [
    { answer: "The bladder stores urine at low pressure and empties by detrusor contraction through a relaxed outlet that runs through the prostate." },
    { answer: "DHT-driven hyperplasia of the transition zone narrows the prostatic urethra, with smooth muscle tone adding a dynamic element." },
    { answer: "The detrusor hypertrophies and becomes overactive; later it may fail, giving retention, back pressure on the kidneys, infection and stones." },
    { answer: "An older man with gradual voiding and storage symptoms and a smooth enlarged prostate." },
    { answer: "Prostate cancer, urethral stricture, urinary infection, overactive bladder, bladder cancer or stone, nocturnal polyuria, diabetes, neurological bladder and medicines such as anticholinergics and diuretics." },
    { answer: "Acute retention, a palpable bladder with raised creatinine, visible haematuria, a hard irregular prostate, or new LUTS with back pain and leg weakness." },
    { answer: "Treat bother, not size: lifestyle first, an alpha-blocker for tone, a 5-alpha reductase inhibitor for bulk, surgery for failure or complications." },
    { answer: "Complications of obstruction move the plan to surgery; predominant storage symptoms, neurological signs or suspicion of cancer change the diagnosis being treated." },
  ],
  twist: {
    change: "The same man also wets the bed without waking, his bladder is palpable to the umbilicus and painless, and his creatinine is raised.",
    consequence: "This is high-pressure chronic retention with back-pressure renal impairment. Tablets are not enough: he needs a catheter, monitoring for post-obstructive diuresis, renal tract ultrasound and urological referral for definitive surgery.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a man with benign prostatic hyperplasia develops urgency and nocturia as well as a weak stream.",
      prompt: "What does the bladder do in response to a narrowed outlet?",
      keyPoints: ["Transition zone growth narrows the prostatic urethra", "Outlet resistance rises, giving voiding symptoms", "Detrusor hypertrophies to maintain flow", "Hypertrophied detrusor becomes overactive and less compliant, giving storage symptoms"],
      model: "Hyperplasia of the transition zone and smooth muscle tone raise outlet resistance, which produces hesitancy and a weak stream. The detrusor hypertrophies to generate higher pressure. A thick, trabeculated bladder is overactive and less compliant, and incomplete emptying reduces its functional capacity, so the man has frequency, urgency and nocturia.",
      rule: "Voiding symptoms from the outlet, storage symptoms from the bladder.",
    },
    q2: {
      kind: "recognition",
      stem: "A 74-year-old man with long-standing poor stream has painless night-time incontinence. His bladder is palpable and non-tender and his creatinine has risen.",
      prompt: "What is this, and what is the first step?",
      keyPoints: ["Painless distended bladder", "Overflow incontinence at night", "Raised creatinine from back pressure", "Catheterise and watch for diuresis"],
      model: "High-pressure chronic urinary retention with obstructive renal impairment. Catheterise, record the residual volume, monitor urine output, fluid balance and electrolytes for post-obstructive diuresis, and refer to urology.",
      answerLabel: "Chronic retention with obstructive uropathy",
      rule: "Painless big bladder plus raised creatinine: drain it.",
    },
    q3: {
      kind: "management",
      stem: "A 66-year-old man has bothersome hesitancy and weak stream with a moderate IPSS. Urinalysis is normal, the prostate is smooth and modestly enlarged, and lifestyle changes have not helped.",
      lead: "Which medicine is the most appropriate first choice?",
      options: [
        { text: "Tamsulosin", why: "Correct. An alpha-1 blocker relaxes prostatic and bladder neck smooth muscle and improves symptoms within days." },
        { text: "Finasteride alone", why: "Shrinks a large gland over months; not the first choice for quick symptom relief in a modestly enlarged prostate.", errorType: "sequencing" },
        { text: "Oxybutynin alone", why: "Treats storage symptoms; alone it risks worsening emptying when voiding symptoms predominate.", errorType: "mechanism" },
        { text: "Furosemide", why: "Increases urine volume and worsens frequency.", errorType: "knowledge" },
        { text: "Trimethoprim", why: "There is no evidence of infection.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Alpha-blockers treat the dynamic component and are first line for moderate to severe bothersome LUTS.",
      rule: "Alpha-blocker for tone, 5-alpha reductase inhibitor for bulk.",
    },
    q4: {
      kind: "discrimination",
      stem: "A man taking finasteride for 12 months has a PSA at the upper end of the normal range for his age.",
      lead: "How should the result be interpreted?",
      options: [
        { text: "The true value is about double, so it may be significantly raised", why: "Correct. 5-alpha reductase inhibitors roughly halve PSA after several months." },
        { text: "It is reassuring because finasteride raises PSA", why: "Finasteride lowers PSA.", errorType: "knowledge" },
        { text: "Finasteride has no effect on PSA", why: "It suppresses PSA production along with gland volume.", errorType: "knowledge" },
        { text: "PSA cannot be measured on finasteride", why: "It can be measured; it must be adjusted.", errorType: "application" },
        { text: "The result proves the gland has shrunk and cancer is excluded", why: "A PSA never excludes cancer, and an unexpectedly high or rising value on treatment is a concern.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "On a 5-alpha reductase inhibitor, double the measured PSA for comparison with reference ranges, and investigate a rising value.",
      rule: "On finasteride, double the PSA.",
    },
    q5: {
      kind: "investigation",
      stem: "A 70-year-old man cannot pass urine for 10 hours after starting an antihistamine for a cold. He is in severe suprapubic pain with a tender palpable bladder.",
      lead: "What is the most appropriate immediate step?",
      options: [
        { text: "Urethral catheterisation and record the residual volume", why: "Correct. Painful acute retention is relieved by drainage; the volume helps classify it." },
        { text: "Start tamsulosin and review in a week", why: "An alpha-blocker helps a later trial without catheter but does not relieve acute retention.", errorType: "sequencing" },
        { text: "Request an outpatient ultrasound", why: "Delays relief of a painful emergency.", errorType: "sequencing" },
        { text: "Give a diuretic", why: "Increases bladder filling and pain.", errorType: "mechanism" },
        { text: "Measure PSA urgently", why: "Retention and catheterisation raise PSA; the result would mislead.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Anticholinergic effects of sedating antihistamines can tip an obstructed bladder into acute retention. Drain first, then find and treat the cause.",
      rule: "Painful retention: catheter first.",
      safetyCritical: true,
    },
  },
  levels: {
    "Ageing with normal androgen exposure": { beginner: "Getting older, with male hormones" },
    "Transition zone hyperplasia": { beginner: "The gland grows around the urine tube" },
    "Bladder outflow obstruction": { beginner: "The way out of the bladder is squeezed" },
    "Voiding symptoms": { beginner: "Slow, weak, stop-start stream" },
    "Detrusor hypertrophy and overactivity": { beginner: "The bladder muscle thickens and gets twitchy" },
    "Storage symptoms": { beginner: "Going often, in a hurry, and at night" },
    "Reduced flow rate and raised residual volume": { beginner: "Slow flow and urine left behind" },
    "Acute or chronic urinary retention": { beginner: "The bladder cannot empty" },
    "Hydronephrosis, infection, stones": { beginner: "Kidney strain, infection and stones" },
  },
  enquiry: {
    opening: "Two men with prostates of the same size can have very different symptoms, and the size of the gland predicts bother poorly.",
    questions: [
      {
        question: "Why do symptoms track so loosely with how big the prostate is?",
        status: "established",
        answer: {
          beginner: "It is not only the size of the gland that matters. How tightly its muscle squeezes, and how the bladder reacts, matter as much.",
          student: "Obstruction has a dynamic component from smooth muscle tone as well as bulk, the shape of growth matters (a median lobe can obstruct with little overall enlargement), and storage symptoms come from the bladder rather than the gland.",
          advanced: "Symptom scores, flow rates, prostate volume and urodynamic obstruction correlate only weakly with one another. Ageing of the bladder itself, nocturnal polyuria and central control of micturition contribute to LUTS independently of the prostate, which is why the term LUTS replaced 'prostatism'.",
        },
        discriminate: "Pressure-flow urodynamics separate high-pressure, low-flow obstruction from a weak detrusor with low pressure and low flow.",
        limits: "Which men with mild symptoms will progress to retention cannot be predicted precisely; gland volume and PSA are only rough guides.",
        claims: ["MH-BPH-010"],
      },
    ],
  },
  sources: [S.cg97, S.ukGuidance, S.textbook],
  claims: [
    { id: "MH-BPH-010", text: "Zonal anatomy of the prostate, DHT and 5-alpha reductase, static and dynamic components of obstruction, the detrusor response, classification of LUTS, precipitants and types of urinary retention, back-pressure effects on the upper tracts and the weak correlation between prostate size and symptoms. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MH-BPH-001", text: "Initial assessment with history, medicines review, examination including DRE, frequency-volume chart and urine dipstick; PSA counselling criteria; creatinine only if renal impairment is suspected; no routine cystoscopy, upper tract imaging, flow rate or residual volume initially; IPSS baseline; referral criteria; conservative management first; alpha-blockers for moderate to severe LUTS; anticholinergics for overactive bladder; 5-alpha reductase inhibitor thresholds (over 30 g or PSA over 1.4 ng/mL); review intervals; no PDE-5 inhibitors; surgery types by prostate size.", source: "nice-cg97", locator: "Recommendations 1.1.1 to 1.1.15, 1.2.5 to 1.2.8, 1.3.4, 1.4.1 to 1.4.16, 1.5.1 to 1.5.5", review: "unreviewed" },
    { id: "MH-BPH-020", text: "Catheterisation, alpha-blocker before trial without catheter and post-obstructive diuresis in retention; urgent suspected cancer referral thresholds. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
