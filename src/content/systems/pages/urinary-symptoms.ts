import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Urinary symptoms: storage, voiding and infective symptoms, how each arises and how to separate the causes. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const urinarySymptoms: TopicPage = {
  slug: "urinary-symptoms",
  vignette: {
    text:
      "A 69-year-old man says that for a year he has had to wait before his urine starts, the stream is weak and he dribbles afterwards. He gets up three times a night and sometimes has to rush to the toilet. He has no pain, blood in the urine, weight loss or back pain. His bladder is not palpable. Rectal examination finds a smooth, symmetrically enlarged prostate.",
    question: "What is causing his symptoms, and what should be checked before treating them?",
    reveal:
      "Lower urinary tract symptoms (LUTS) from bladder outlet obstruction, most likely benign prostatic enlargement: the enlarged gland narrows the urethra (voiding symptoms) and the bladder muscle, working harder, becomes overactive (storage symptoms). Check urine dipstick, kidney function, a frequency-volume chart and a symptom score; discuss prostate-specific antigen (PSA) testing; and assess for retention. An alpha-blocker is usual first-line drug treatment for bothersome voiding symptoms.",
  },
  summary: {
    beginner:
      "Urinary symptoms include stinging when passing urine, needing to go often or urgently, getting up at night, a weak stream, and leaking. Infection, an overactive bladder, an enlarged prostate and nerve problems are common causes. A few symptoms are urgent: being unable to pass urine at all, or bladder problems with new back pain and numbness between the legs.",
    student:
      "Lower urinary tract symptoms are grouped as storage (frequency, urgency, nocturia, urge incontinence), voiding (hesitancy, weak or intermittent stream, straining, terminal dribbling) and post-micturition (incomplete emptying, post-micturition dribble). Dysuria with frequency suggests UTI. Causes: UTI, overactive bladder, benign prostatic enlargement, urethral stricture, prostate or bladder cancer, stones, neurological disease (multiple sclerosis, spinal cord injury, cauda equina syndrome, diabetes), polyuria (diabetes mellitus, diuretics, diabetes insipidus), and nocturnal polyuria (heart failure, sleep apnoea, evening fluids). Assessment: history, symptom score, frequency-volume chart, abdominal and rectal (men) examination, urine dipstick, U&E, and PSA after counselling. Red flags: retention, visible haematuria, hard irregular prostate, neurological signs, recurrent infection, loin pain or AKI.",
    advanced:
      "Symptoms correlate poorly with the underlying mechanism: storage symptoms in men are often due to detrusor overactivity secondary to obstruction, and reduced detrusor contractility can mimic obstruction. Urodynamics separate these when surgery is considered. In older adults, asymptomatic bacteriuria is common, so a positive dipstick without new specific urinary symptoms should not be treated.",
  },
  normal: {
    beginner: "The bladder fills quietly and empties completely when you choose to go.",
    student:
      "During filling, sympathetic tone relaxes the detrusor and closes the bladder neck, and the external sphincter is held closed. Voiding is coordinated by the pontine micturition centre: parasympathetic detrusor contraction with sphincter relaxation. Urine is sterile.",
    advanced: "Sensory afferents from the bladder wall signal fullness; urgency arises when those signals or involuntary detrusor contractions occur at low volumes.",
  },
  keyPoints: [
    "Group symptoms: storage, voiding, post-micturition; dysuria points to infection.",
    "Acute painful retention: catheterise and record the residual volume.",
    "Bladder symptoms with back pain, saddle numbness or leg weakness: emergency MRI for cauda equina syndrome.",
    "Alpha-blocker for bothersome voiding symptoms of prostatic enlargement.",
    "Frequency-volume chart separates polyuria from a small, overactive bladder.",
  ],
  mechanism: [
    {
      id: "bladder",
      kind: "trigger",
      label: "The bladder stores at low pressure and empties on command",
      why: {
        beginner: "The bladder fills quietly and only squeezes when you decide to go.",
        student: "Storage needs a relaxed detrusor and competent sphincter; voiding needs a strong coordinated contraction and an open outlet.",
      },
      claims: ["KIP-LUTS-010"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Bacteria inflame the urothelium",
      from: [{ id: "bladder", verb: "is irritated when", type: "causes" }],
      why: {
        beginner: "Germs make the bladder lining sore.",
        student: "Usually ascending gut organisms such as Escherichia coli; risk from short female urethra, catheters, incomplete emptying and stones.",
      },
      claims: ["KIP-LUTS-010"],
    },
    {
      id: "utilab",
      kind: "lab",
      label: "Leucocytes and nitrites; positive culture",
      from: [{ id: "infect", verb: "shows as", type: "reveals" }],
      why: "Dipstick supports diagnosis in younger women with symptoms; unreliable in older adults and catheterised patients. Culture in men, pregnancy, children and treatment failure.",
      claims: ["KIP-LUTS-010", "KIP-LUTS-020"],
    },
    {
      id: "oab",
      kind: "process",
      label: "The detrusor contracts during filling",
      from: [{ id: "bladder", verb: "loses storage when", type: "causes" }],
      why: {
        beginner: "The bladder squeezes before it is full, giving a sudden need to go.",
        student: "Idiopathic overactive bladder, secondary to obstruction, or neurological (multiple sclerosis, stroke, spinal cord injury).",
      },
      claims: ["KIP-LUTS-010"],
    },
    {
      id: "storage",
      kind: "symptom",
      label: "Frequency, urgency, nocturia, dysuria",
      from: [
        { id: "infect", verb: "causes", type: "causes" },
        { id: "oab", verb: "causes", type: "causes" },
      ],
      why: {
        beginner: "Needing to go often and quickly; stinging suggests infection.",
        student: "Dysuria favours infection; urgency without dysuria favours overactive bladder. Exclude polyuria with a frequency-volume chart.",
      },
      claims: ["KIP-LUTS-010"],
    },
    {
      id: "outlet",
      kind: "process",
      label: "The bladder outlet is narrowed",
      from: [{ id: "bladder", verb: "cannot empty when", type: "causes" }],
      predict: "If the outlet narrows slowly over years, what happens to the bladder muscle, and why might the man also develop urgency?",
      why: {
        beginner: "An enlarged prostate or a scar narrows the exit, so the bladder must push harder.",
        student: "Benign prostatic enlargement, prostate cancer, urethral stricture; the detrusor hypertrophies and becomes overactive, then may decompensate.",
      },
      claims: ["KIP-LUTS-010"],
    },
    {
      id: "voiding",
      kind: "symptom",
      label: "Hesitancy, weak stream, incomplete emptying",
      from: [{ id: "outlet", verb: "causes", type: "causes" }],
      why: "Flow is reduced; residual urine after voiding raises the risk of infection and stones.",
      claims: ["KIP-LUTS-010"],
    },
    {
      id: "neuro",
      kind: "process",
      label: "Nerve damage disrupts bladder control",
      from: [{ id: "bladder", verb: "loses coordination when", type: "causes" }],
      why: {
        beginner: "Damage to the nerves from the spine stops the bladder knowing when to squeeze.",
        student: "Cauda equina compression, spinal cord injury, multiple sclerosis, diabetic neuropathy; anticholinergic medicines and opioids also impair emptying.",
      },
      claims: ["KIP-LUTS-010"],
    },
    {
      id: "retention",
      kind: "complication",
      label: "Urinary retention",
      from: [
        { id: "outlet", verb: "can end in", type: "risk" },
        { id: "neuro", verb: "can cause painless", type: "risk" },
      ],
      why: {
        beginner: "The bladder cannot empty at all, which is painful, or slowly overfills without pain.",
        student: "Acute painful retention needs catheterisation; chronic high-pressure retention can cause hydronephrosis and AKI. With back pain and saddle anaesthesia, suspect cauda equina syndrome.",
      },
      claims: ["KIP-LUTS-020"],
    },
  ],
  mindMap: [
    { label: "Infective", items: ["Cystitis", "Pyelonephritis", "Prostatitis", "Urethritis (sexually transmitted infection)"] },
    { label: "Storage", items: ["Overactive bladder", "Bladder stone", "Bladder cancer (carcinoma in situ)", "Interstitial cystitis"] },
    { label: "Voiding", items: ["Benign prostatic enlargement", "Prostate cancer", "Urethral stricture", "Medicines (anticholinergics, opioids)"] },
    { label: "Neurological", items: ["Cauda equina syndrome", "Multiple sclerosis", "Spinal cord injury", "Diabetic neuropathy"] },
    { label: "Polyuria", items: ["Diabetes mellitus", "Diuretics", "Diabetes insipidus", "Hypercalcaemia", "Nocturnal polyuria in heart failure"] },
    { label: "Red flags", items: ["Retention", "Visible haematuria", "Hard irregular prostate", "Back pain with saddle numbness", "Loin pain and fever", "Raised creatinine"] },
  ],
  presentation: {
    symptoms: [
      { text: "Dysuria and frequency", node: "infect", presents: ["urethral-discharge-and-genital-ulcers-warts"], claims: ["KIP-LUTS-010"] },
      { text: "Urgency, frequency, nocturia, urge incontinence", node: "oab" },
      { text: "Hesitancy, weak stream, straining, dribbling", node: "voiding" },
      { text: "Unable to pass urine with lower abdominal pain", node: "retention", presents: ["oliguria-anuria"] },
      { text: "Thirst and large volumes", node: "storage", presents: ["polydipsia-thirst"] },
      { text: "Blood in urine, loin pain, fever", node: "infect", presents: ["haematuria", "loin-pain", "fever"] },
      { text: "Back pain, numbness between the legs, leg weakness", node: "neuro", presents: ["back-pain", "limb-weakness"] },
    ],
    signs: [
      { text: "Palpable bladder", node: "retention" },
      { text: "Smooth enlarged prostate (benign) or hard irregular prostate (suspect cancer)", node: "outlet" },
      { text: "Suprapubic tenderness", node: "infect" },
      { text: "Saddle anaesthesia, reduced anal tone, leg weakness", node: "neuro", claims: ["KIP-LUTS-020"] },
    ],
    labs: [
      { text: "Leucocytes and nitrites", node: "utilab", presents: ["abnormal-urinalysis"] },
      { text: "Raised post-void residual", node: "voiding" },
      { text: "Raised creatinine with hydronephrosis", node: "retention", presents: ["acute-kidney-injury-presentation"] },
      { text: "Raised glucose", node: "storage" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urine dipstick and culture when infection is suspected",
        shows: {
          beginner: "Looks for infection and blood.",
          student: "Supports UTI in younger women; culture in men, pregnancy, children, recurrent or failed treatment. Do not use dipstick alone to diagnose UTI in older adults.",
        },
        node: "utilab",
        claims: ["KIP-LUTS-020"],
      },
      { test: "Frequency-volume chart and symptom score", shows: "Separates polyuria and nocturnal polyuria from bladder causes; grades severity.", node: "storage", claims: ["KIP-LUTS-001", "KIP-LUTS-020"] },
      { test: "Abdominal and rectal examination; bladder scan for post-void residual", shows: "Prostate size and character; retention.", node: "outlet", claims: ["KIP-LUTS-020"] },
      { test: "U&E; glucose or HbA1c", shows: "Kidney function in suspected obstruction; diabetes as a cause of polyuria.", node: "retention", claims: ["KIP-LUTS-020"] },
    ],
    confirmatory: [
      { test: "PSA after counselling, in men with LUTS or an abnormal prostate", shows: "Raised in cancer but also in benign enlargement, infection and after retention or catheterisation.", node: "outlet", claims: ["KIP-LUTS-001", "KIP-LUTS-020"] },
      { test: "Renal ultrasound when retention, raised creatinine or recurrent infection", shows: "Hydronephrosis and stones.", node: "retention", claims: ["KIP-LUTS-020"] },
    ],
    definitive: [
      { test: "Urodynamics, cystoscopy or MRI spine as indicated", shows: "Separates obstruction from weak detrusor before surgery; looks for bladder lesions; emergency MRI for suspected cauda equina syndrome.", node: "neuro", claims: ["KIP-LUTS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute retention: urethral catheter (suprapubic if not possible) and record the residual volume; monitor for post-obstructive diuresis", claims: ["KIP-LUTS-020"] },
      { action: "Suspected cauda equina syndrome: emergency MRI and same-day spinal surgical referral", claims: ["KIP-LUTS-020"] },
      { action: "Pyelonephritis or urosepsis: antibiotics and fluids", claims: ["KIP-LUTS-020"] },
    ],
    firstLine: [
      { action: "Uncomplicated lower UTI: antibiotics per local guidance, with a short course in non-pregnant women and a longer course in men", claims: ["KIP-LUTS-020"] },
      { action: "Storage symptoms: fluid and caffeine advice, bladder training, pelvic floor exercises", claims: ["KIP-LUTS-002", "KIP-LUTS-020"] },
      { action: "Bothersome voiding symptoms with prostatic enlargement: alpha-blocker (such as tamsulosin)", claims: ["KIP-LUTS-001", "KIP-LUTS-020"] },
    ],
    definitive: [
      { action: "Large prostate or high risk of progression: add a 5-alpha reductase inhibitor (such as finasteride)", claims: ["KIP-LUTS-001", "KIP-LUTS-020"] },
      { action: "Overactive bladder not helped by conservative measures: antimuscarinic (weigh anticholinergic burden in older adults) or mirabegron", claims: ["KIP-LUTS-001", "KIP-LUTS-020"] },
      { action: "Surgery (for example transurethral resection of the prostate) for refractory obstruction or complications", claims: ["KIP-LUTS-020"] },
    ],
    escalation: [
      { action: "Urology referral: retention, hydronephrosis or raised creatinine, visible haematuria, suspected prostate cancer, recurrent infection in men, failure of drug treatment", claims: ["KIP-LUTS-020"] },
    ],
  },
  reasoning: [
    { answer: "The bladder stores at low pressure and empties completely, coordinated by spinal and pontine reflexes." },
    { answer: "Infection irritates the lining, the detrusor contracts early, the outlet narrows or the nerves fail." },
    { answer: "Storage, voiding or infective symptoms; incomplete emptying risks infection, stones, retention and back pressure on the kidneys." },
    { answer: "Dysuria and frequency, urgency and nocturia, or hesitancy and a weak stream." },
    { answer: "In order of likelihood: UTI, overactive bladder, benign prostatic enlargement, polyuria; dangerous: retention with AKI, cauda equina syndrome, prostate or bladder cancer, urosepsis." },
    { answer: "Retention, visible haematuria, hard prostate, back pain with saddle anaesthesia, fever with loin pain, rising creatinine." },
    { answer: "Treat infection and retention first, then target the mechanism: lifestyle, alpha-blocker, 5-alpha reductase inhibitor, antimuscarinic." },
    { answer: "Retention, raised creatinine, cancer suspicion or failure of drug treatment move care to urology." },
  ],
  twist: {
    change: "A year later the same man has not passed urine for 10 hours after taking a cold remedy and has severe lower abdominal pain. His bladder is palpable to the umbilicus.",
    consequence: "Acute urinary retention, likely triggered by the decongestant on a background of prostatic enlargement. Catheterise, record the residual volume, check U&E, start an alpha-blocker before a trial without catheter, and refer to urology.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a man with prostatic enlargement develops urgency as well as a weak stream.",
      prompt: "What happens to the detrusor over years of obstruction?",
      keyPoints: ["Outlet narrowing reduces flow", "Detrusor works harder and hypertrophies", "Hypertrophied detrusor becomes unstable", "Involuntary contractions during filling cause urgency"],
      model: "The enlarged prostate narrows the outlet, giving a weak stream and hesitancy. The detrusor hypertrophies to overcome the resistance and becomes overactive, contracting during filling, which causes urgency, frequency and nocturia.",
      rule: "Obstruction makes the bladder overactive.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old woman has new back pain, difficulty passing urine and numbness around her anus.",
      prompt: "What is the dangerous diagnosis and the immediate action?",
      keyPoints: ["Bladder dysfunction with back pain", "Saddle anaesthesia", "Cauda equina syndrome", "Emergency MRI and spinal surgical referral"],
      model: "Cauda equina syndrome. Assess the post-void residual, examine perianal sensation, arrange emergency MRI and refer to spinal surgery the same day.",
      answerLabel: "Cauda equina syndrome",
      rule: "Bladder plus back plus saddle: scan now.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 55-year-old woman passes urine 14 times a day. Her frequency-volume chart shows each void is about 350 mL.",
      lead: "What is the most likely mechanism?",
      options: [
        { text: "Polyuria, for example from diabetes", why: "Correct. Large normal voids at high frequency mean high total output." },
        { text: "Overactive bladder", why: "Gives small frequent voids.", errorType: "reading" },
        { text: "UTI", why: "Gives small painful voids.", errorType: "discrimination" },
        { text: "Bladder outlet obstruction", why: "Gives poor flow and small voids.", errorType: "discrimination" },
        { text: "Stress incontinence", why: "Leakage on coughing, not large volumes.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Measure glucose; consider diuretics, hypercalcaemia and diabetes insipidus.",
      rule: "Big voids: think polyuria.",
    },
    q4: {
      kind: "investigation",
      stem: "A 66-year-old man has voiding LUTS. He asks about prostate cancer.",
      lead: "Which is the most appropriate approach to PSA?",
      options: [
        { text: "Offer PSA after explaining what it can and cannot show, with rectal examination", why: "Correct. PSA is offered with counselling in men with LUTS." },
        { text: "Refuse testing because PSA is not specific", why: "Men with LUTS should be offered the test with information.", errorType: "application" },
        { text: "Test PSA immediately after catheterisation", why: "Catheterisation and retention raise PSA falsely.", errorType: "knowledge" },
        { text: "Prostate biopsy without PSA", why: "Premature.", errorType: "sequencing" },
        { text: "CT abdomen", why: "Not a test for prostate cancer.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "PSA is raised by cancer but also by benign enlargement, infection and instrumentation; interpret with examination.",
      rule: "Counsel, then test.",
    },
    q5: {
      kind: "management",
      stem: "A 68-year-old man has bothersome hesitancy and a weak stream. His prostate is smooth and moderately enlarged, residual volume is small and creatinine is normal.",
      lead: "What is the first-line drug treatment?",
      options: [
        { text: "An alpha-blocker", why: "Correct. Relaxes prostatic smooth muscle and improves flow within days." },
        { text: "An antimuscarinic alone", why: "May worsen voiding and cause retention in obstruction.", errorType: "mechanism" },
        { text: "Long-term antibiotics", why: "No infection.", errorType: "reading" },
        { text: "Immediate prostatectomy", why: "Surgery follows failed drug treatment or complications.", errorType: "sequencing" },
        { text: "Oxybutynin with a decongestant", why: "Both impair emptying.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Add a 5-alpha reductase inhibitor if the prostate is large or symptoms progress.",
      rule: "Voiding: alpha-blocker first.",
    },
  },
  levels: {
    "The bladder stores at low pressure and empties on command": { beginner: "The bladder fills and empties when you choose" },
    "Bacteria inflame the urothelium": { beginner: "Germs make the bladder sore" },
    "Leucocytes and nitrites; positive culture": { beginner: "Tests show germs" },
    "The detrusor contracts during filling": { beginner: "The bladder squeezes too early" },
    "Frequency, urgency, nocturia, dysuria": { beginner: "Going often, urgently, at night, with stinging" },
    "The bladder outlet is narrowed": { beginner: "The exit is narrowed" },
    "Hesitancy, weak stream, incomplete emptying": { beginner: "Slow start, weak flow, not empty" },
    "Nerve damage disrupts bladder control": { beginner: "Damaged nerves upset the bladder" },
    "Urinary retention": { beginner: "Cannot pass urine" },
  },
  enquiry: {
    opening: "Many people with an overactive bladder have no clear cause at all.",
    questions: [
      {
        question: "Does idiopathic overactive bladder start in the bladder muscle, the lining or the nerves?",
        status: "debated",
        answer: {
          beginner: "Scientists are not sure whether the problem is in the bladder muscle, the lining sending signals, or the brain's control.",
          student: "Myogenic (detrusor cells become excitable), urotheliogenic (the lining releases signalling molecules that drive sensory nerves) and neurogenic (reduced central inhibition) theories each have support.",
          advanced: "The condition is probably heterogeneous: different patients may have different dominant mechanisms, which may explain variable response to antimuscarinics, beta-3 agonists and botulinum toxin.",
        },
        discriminate: "Matching patients' bladder tissue, urinary markers and brain imaging to their response to treatments targeting each mechanism.",
        limits: "Human tissue studies are small and mostly from people having surgery, who are not typical.",
        claims: ["KIP-LUTS-010"],
      },
    ],
  },
  sources: [S.ng123, S.cg97, S.ukGuidance, S.textbook],
  claims: [
    { id: "KIP-LUTS-010", text: "Neural control of storage and voiding; grouping of LUTS into storage, voiding and post-micturition; mechanisms of UTI, overactive bladder, bladder outlet obstruction with secondary detrusor overactivity, and neurogenic bladder; polyuria and nocturnal polyuria; drugs that impair emptying; theories of idiopathic overactive bladder. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KIP-LUTS-001", text: "Initial assessment with history, medicines review, examination including DRE, frequency-volume chart and urine dipstick; PSA counselling criteria; creatinine only if renal impairment is suspected; no routine cystoscopy, upper tract imaging, flow rate or residual volume initially; IPSS baseline; referral criteria; conservative management first; alpha-blockers for moderate to severe LUTS; anticholinergics for overactive bladder; 5-alpha reductase inhibitor thresholds (over 30 g or PSA over 1.4 ng/mL); review intervals; no PDE-5 inhibitors; surgery types by prostate size.", source: "nice-cg97", locator: "Recommendations 1.1.1 to 1.1.15, 1.2.5 to 1.2.8, 1.3.4, 1.4.1 to 1.4.16, 1.5.1 to 1.5.5", review: "unreviewed" },
    { id: "KIP-LUTS-002", text: "NICE NG123 (women): bladder diary for at least 3 days; urine dipstick in all, with culture only if symptomatic or dipstick positive for leucocytes or nitrites; digital check of pelvic floor contraction; post-void residual by bladder scan if voiding dysfunction or recurrent UTI; no routine imaging. Lifestyle: caffeine reduction for overactive bladder, adjust high or low fluid intake, weight loss if BMI over 30. Supervised pelvic floor muscle training for at least 3 months first line for stress or mixed incontinence; bladder training for at least 6 weeks first line for urgency or mixed. Anticholinergic with the lowest acquisition cost, considering cognitive load; no immediate-release oxybutynin for frail older women; mirabegron or vibegron if anticholinergics are unsuitable; vaginal oestrogen with menopausal genitourinary symptoms; catheterisation (intermittent preferred) for persistent retention that cannot be corrected. Refractory overactive bladder: urodynamics, then botulinum toxin A 100 units after MDT review (with willingness to self-catheterise), percutaneous sacral nerve stimulation, then augmentation or diversion. Stress incontinence surgery as above; duloxetine not first line.", source: "nice-ng123", locator: "Recommendations 1.3.4, 1.3.5, 1.3.9, 1.3.10, 1.3.13, 1.3.19 to 1.3.21, 1.4.1 to 1.4.4, 1.4.11, 1.4.19, 1.4.20, 1.4.26, 1.4.29 to 1.4.32, 1.4.35, 1.4.37, 1.4.43, 1.4.44, 1.4.48, 1.4.52, 1.4.55, 1.4.56, 1.5.2, 1.5.3", review: "unreviewed" },
    { id: "KIP-LUTS-020", text: "Dipstick and culture use and its limits in older adults; frequency-volume chart and symptom score; rectal examination and bladder scan; U&E; PSA with counselling and its false positives; ultrasound and urodynamics indications; catheterisation for retention and post-obstructive diuresis; emergency MRI for suspected cauda equina syndrome; antibiotic course principles for UTI; conservative measures, alpha-blocker, 5-alpha reductase inhibitor, antimuscarinic or mirabegron, and surgery; urology referral criteria. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
