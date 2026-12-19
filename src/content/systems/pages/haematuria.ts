import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Haematuria: where blood in the urine comes from and how to tell the sources apart. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const haematuria: TopicPage = {
  slug: "haematuria",
  vignette: {
    text:
      "A 68-year-old retired painter and decorator who has smoked for 40 years noticed his urine was bright red on two occasions last week. It was not painful and he has no fever or urinary frequency. He takes apixaban for atrial fibrillation. Urine dipstick shows blood 3+ with no leucocytes or nitrites. His creatinine is normal.",
    question: "Where is the blood most likely to be coming from, and what should happen next?",
    reveal:
      "Painless visible haematuria in an older smoker with occupational exposure to industrial chemicals is bladder cancer until proven otherwise. Anticoagulation does not explain it: blood thinners unmask bleeding lesions rather than cause bleeding from a normal tract. He needs a suspected cancer referral to urology for cystoscopy and imaging of the upper tract. Infection should be excluded with a urine culture, but must not delay the referral.",
  },
  summary: {
    beginner:
      "Haematuria means blood in the urine. Sometimes you can see it (red, pink or cola-coloured urine); sometimes only a test strip finds it. It can come from the kidney filters, the kidney itself, the tubes to the bladder, the bladder or the prostate. In older people, blood you can see without pain needs checking for cancer.",
    student:
      "Visible haematuria (VH) is seen by the patient; non-visible haematuria (NVH) is found on dipstick and confirmed by repeat testing. Causes: urothelial cancer of bladder or upper tract, renal cell carcinoma, prostate cancer or benign prostatic enlargement, stones, infection (cystitis, pyelonephritis, schistosomiasis), trauma or instrumentation, and glomerular disease (IgA nephropathy, post-infectious glomerulonephritis, vasculitis, Alport syndrome). Glomerular bleeding usually comes with proteinuria, dysmorphic red cells or casts, hypertension or a falling eGFR. Mimics: menstruation, myoglobin, haemoglobin, beetroot, rifampicin. Standard UK teaching: suspected cancer referral for unexplained VH in people aged 45 and over (or VH that persists after treated UTI), and for unexplained NVH with dysuria or raised white cell count in people aged 60 and over.",
    advanced:
      "Anticoagulants and antiplatelets increase the chance that a lesion bleeds but do not make haematuria benign; the yield of cancer in anticoagulated patients with VH is similar to others. Loin pain haematuria and exercise-induced haematuria are diagnoses of exclusion. Upper tract urothelial cancer is less common than bladder cancer but shares risk factors and is easily missed without CT urography.",
  },
  normal: {
    beginner: "Normal urine has almost no red blood cells; the kidney filter keeps them in the blood.",
    student:
      "The glomerular barrier excludes red cells; the urothelium lining the pelvis, ureters and bladder is an intact, impermeable layer. A few red cells per high-power field may be normal.",
    advanced: "A dipstick detects haem peroxidase activity and is positive with very few red cells, so it is more sensitive than microscopy but less specific.",
  },
  keyPoints: [
    "Painless visible haematuria in an older adult: bladder cancer until proven otherwise.",
    "Haematuria with protein, hypertension or falling eGFR: think glomerular.",
    "Anticoagulation does not explain haematuria; investigate anyway.",
    "Haematuria with colic: stone; with dysuria and frequency: infection, but recheck after treatment.",
    "Clot retention is a urological emergency.",
  ],
  mechanism: [
    {
      id: "barrier",
      kind: "trigger",
      label: "Glomeruli and urothelium keep red cells out of urine",
      why: {
        beginner: "The filter holds back blood cells and the lining of the urinary tubes does not bleed.",
        student: "Haematuria arises from a leak in the glomerulus or from bleeding anywhere from the renal papilla to the urethra.",
      },
      claims: ["KIP-HU-010"],
    },
    {
      id: "glom",
      kind: "process",
      label: "Glomerular inflammation lets red cells through",
      from: [{ id: "barrier", verb: "breaks down when", type: "causes" }],
      why: {
        beginner: "Inflamed filters let blood cells squeeze through.",
        student: "IgA nephropathy (often a few days after an upper respiratory infection), post-infectious glomerulonephritis (one to three weeks after), vasculitis, Alport syndrome.",
      },
      claims: ["KIP-HU-010"],
    },
    {
      id: "glomlab",
      kind: "lab",
      label: "Protein, dysmorphic red cells and casts",
      from: [{ id: "glom", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Protein leaks too, and the blood cells look squashed under the microscope.",
        student: "Red cells distorted on passing through the barrier and casts formed in the tubules point to a glomerular source; check ACR, blood pressure and eGFR.",
      },
      claims: ["KIP-HU-010", "KIP-HU-020"],
    },
    {
      id: "tumour",
      kind: "process",
      label: "A tumour bleeds into the urinary tract",
      from: [{ id: "barrier", verb: "is breached when", type: "causes" }],
      predict: "Why does a bladder tumour usually bleed without pain, while a stone bleeds with pain?",
      why: {
        beginner: "A growth in the bladder or kidney has fragile blood vessels that bleed easily.",
        student: "Urothelial cancer (risk: smoking, aromatic amines, cyclophosphamide, schistosomiasis), renal cell carcinoma, prostate cancer.",
      },
      claims: ["KIP-HU-010"],
    },
    {
      id: "painless",
      kind: "symptom",
      label: "Painless visible haematuria",
      from: [{ id: "tumour", verb: "typically presents as", type: "causes" }],
      why: "A tumour bleeds without stretching or inflaming the tract, so there is often no pain; bleeding may be intermittent, which falsely reassures.",
      claims: ["KIP-HU-010", "KIP-HU-020"],
    },
    {
      id: "stone",
      kind: "process",
      label: "A stone grazes the urothelium",
      from: [{ id: "barrier", verb: "is damaged when", type: "causes" }],
      why: {
        beginner: "A hard stone scratches the lining as it moves.",
        student: "Usually non-visible; obstruction stretches the ureter and causes colic.",
      },
      claims: ["KIP-HU-010"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Infection inflames the bladder or kidney",
      from: [{ id: "barrier", verb: "is inflamed when", type: "causes" }],
      why: {
        beginner: "A urine infection makes the lining sore and bleed.",
        student: "Haemorrhagic cystitis, pyelonephritis, prostatitis; schistosomiasis in travellers from endemic areas.",
      },
      claims: ["KIP-HU-010"],
    },
    {
      id: "painful",
      kind: "symptom",
      label: "Haematuria with colic or dysuria",
      from: [
        { id: "stone", verb: "presents as", type: "causes" },
        { id: "infect", verb: "presents as", type: "causes" },
      ],
      why: {
        beginner: "Pain in the side that comes in waves suggests a stone; stinging on passing urine suggests infection.",
        student: "Loin to groin colic with NVH: stone. Dysuria, frequency, leucocytes and nitrites: infection, but recheck after treatment to exclude an underlying lesion.",
      },
      claims: ["KIP-HU-010", "KIP-HU-020"],
    },
    {
      id: "clot",
      kind: "complication",
      label: "Clot retention and anaemia",
      from: [
        { id: "tumour", verb: "with heavy bleeding causes", type: "risk" },
        { id: "painless", verb: "if heavy can lead to", type: "risk" },
      ],
      why: {
        beginner: "Heavy bleeding forms clots that block the bladder and can make someone anaemic.",
        student: "Painful inability to void with a palpable bladder: three-way catheter and bladder irrigation; check haemoglobin and clotting.",
      },
      claims: ["KIP-HU-020"],
    },
  ],
  mindMap: [
    { label: "Glomerular", items: ["IgA nephropathy", "Post-infectious glomerulonephritis", "Vasculitis", "Alport syndrome", "Thin basement membrane disease"] },
    { label: "Tumour", items: ["Bladder cancer", "Upper tract urothelial cancer", "Renal cell carcinoma", "Prostate cancer"] },
    { label: "Other urological", items: ["Stones", "UTI", "Benign prostatic enlargement", "Trauma and catheters", "Schistosomiasis"] },
    { label: "Mimics", items: ["Menstruation", "Myoglobin", "Haemoglobin", "Beetroot", "Rifampicin"] },
    { label: "Red flags", items: ["Painless visible haematuria in older adults", "Clot retention", "Haematuria with falling eGFR", "Smoking or occupational exposure"] },
    { label: "Key tests", items: ["Dipstick and culture", "ACR", "U&E and eGFR", "Cystoscopy", "CT urography or ultrasound"] },
  ],
  presentation: {
    symptoms: [
      { text: "Red or pink urine without pain", node: "painless", claims: ["KIP-HU-010"] },
      { text: "Loin to groin colicky pain", node: "painful", presents: ["loin-pain"] },
      { text: "Dysuria, frequency, urgency, fever", node: "infect", presents: ["urinary-symptoms", "fever"] },
      { text: "Recent sore throat or upper respiratory infection", node: "glom", presents: ["sore-throat"] },
      { text: "Unable to pass urine with clots", node: "clot" },
      { text: "Ask: smoking, occupation, travel, anticoagulants, weight loss, family history of kidney disease", node: "tumour", presents: ["weight-loss"] },
    ],
    signs: [
      { text: "Raised blood pressure and oedema", node: "glom", presents: ["high-blood-pressure", "peripheral-oedema-and-ankle-swelling"] },
      { text: "Palpable kidney mass", node: "tumour", presents: ["abdominal-mass"] },
      { text: "Enlarged or hard irregular prostate on rectal examination", node: "tumour" },
      { text: "Palpable, tender bladder with clots", node: "clot" },
    ],
    labs: [
      { text: "Dipstick blood with protein; dysmorphic cells or casts", node: "glomlab", presents: ["abnormal-urinalysis"] },
      { text: "Leucocytes and nitrites with a positive culture", node: "infect" },
      { text: "Falling eGFR", node: "glomlab", presents: ["acute-kidney-injury-presentation"] },
      { text: "Low haemoglobin", node: "clot", presents: ["anaemia-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urine dipstick, microscopy and culture",
        shows: {
          beginner: "Confirms blood and looks for infection.",
          student: "Excludes UTI and mimics; NVH is confirmed by repeat dipstick, not a single result.",
        },
        node: "infect",
        claims: ["KIP-HU-020"],
      },
      { test: "ACR, blood pressure and U&E with eGFR", shows: "Proteinuria, hypertension or falling eGFR point to a glomerular cause.", node: "glomlab", claims: ["KIP-HU-020"] },
      { test: "FBC and clotting if bleeding is heavy or anticoagulated", shows: "Anaemia and coagulopathy.", node: "clot", claims: ["KIP-HU-020"] },
    ],
    confirmatory: [
      { test: "Cystoscopy (urology)", shows: "Direct view of the bladder for tumour.", node: "tumour", claims: ["KIP-HU-002", "KIP-HU-020"] },
      { test: "Upper tract imaging: CT urography or ultrasound", shows: "Kidney and upper tract tumours and stones; CT KUB without contrast for suspected stone.", node: "stone", claims: ["KIP-HU-020"] },
    ],
    definitive: [
      { test: "Biopsy: transurethral resection of a bladder tumour, or kidney biopsy for glomerular disease", shows: "Histological diagnosis and staging.", node: "glom", claims: ["KIP-HU-002", "KIP-HU-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Clot retention: large-bore three-way catheter, bladder washout and continuous irrigation; check haemoglobin and clotting", claims: ["KIP-HU-020"] },
      { action: "Heavy bleeding with instability: resuscitate, review anticoagulation with senior input, urgent urology", claims: ["KIP-HU-020"] },
    ],
    firstLine: [
      { action: "UTI: treat and recheck urine after treatment; persisting haematuria still needs investigation", claims: ["KIP-HU-020"] },
      { action: "Suspected stone: analgesia and CT KUB; see the loin pain page", claims: ["KIP-HU-020"] },
    ],
    definitive: [
      { action: "Treat the cause: urological cancer by multidisciplinary team, glomerular disease by nephrology", claims: ["KIP-HU-020"] },
    ],
    escalation: [
      { action: "Suspected cancer referral: unexplained visible haematuria aged 45 and over, or visible haematuria persisting or recurring after treated UTI; unexplained non-visible haematuria aged 60 and over with dysuria or raised white cell count", claims: ["KIP-HU-001", "KIP-HU-020"] },
      { action: "Haematuria with proteinuria, hypertension or falling eGFR: nephrology referral, urgently if eGFR is falling quickly", claims: ["KIP-HU-020"] },
    ],
  },
  reasoning: [
    { answer: "The glomerulus keeps red cells out and the urothelium does not bleed." },
    { answer: "The glomerular barrier leaks, or a tumour, stone, infection or injury bleeds into the tract." },
    { answer: "Red cells appear in the urine; heavy bleeding can form clots and cause retention or anaemia." },
    { answer: "Visible or dipstick blood, with or without pain, urinary symptoms, proteinuria or hypertension." },
    { answer: "In order of likelihood: UTI, stones, benign prostatic enlargement, glomerular disease; dangerous: bladder cancer, renal cell carcinoma, rapidly progressive glomerulonephritis." },
    { answer: "Painless visible haematuria in an older adult, clot retention, haematuria with falling eGFR." },
    { answer: "Exclude infection and mimics, then localise: glomerular to nephrology, urological to cystoscopy and imaging." },
    { answer: "Age, smoking, persistence after UTI treatment and the presence of protein decide the referral route." },
  ],
  twist: {
    change: "A 22-year-old man has cola-coloured urine two days after a sore throat. His blood pressure is normal, with protein 1+ on dipstick.",
    consequence: "Visible haematuria within days of an upper respiratory infection suggests IgA nephropathy rather than cancer. Check eGFR and ACR and refer to nephrology rather than urology.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why red cells from a glomerular source look different from those from the bladder.",
      prompt: "What happens to a red cell that crosses the glomerular barrier?",
      keyPoints: ["Red cells squeeze through gaps in the damaged barrier", "Then exposed to changing osmolality in the tubule", "Become dysmorphic", "Can be moulded into casts"],
      model: "Red cells that cross a damaged glomerular barrier are deformed as they pass through it and then through the changing osmotic environment of the tubules, so they appear dysmorphic and may form casts. Bladder bleeding adds intact red cells directly to urine.",
      rule: "Misshapen cells and casts: think glomerulus.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old woman reports one episode of painless red urine. Culture is negative. She smokes.",
      prompt: "What is the most important diagnosis to exclude and how?",
      keyPoints: ["Painless visible haematuria", "Age and smoking", "Bladder cancer", "Suspected cancer referral for cystoscopy and imaging"],
      model: "Bladder cancer. She needs a suspected cancer referral to urology for cystoscopy and upper tract imaging, even after a single episode.",
      answerLabel: "Bladder cancer",
      rule: "One episode is enough.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old has non-visible haematuria, protein 2+, blood pressure 156/98 mmHg and an eGFR of 62.",
      lead: "Which service should assess him?",
      options: [
        { text: "Nephrology", why: "Correct. Haematuria with proteinuria and hypertension suggests glomerular disease." },
        { text: "Urology for cystoscopy", why: "Cancer is unlikely at 30 with features of a glomerular cause.", errorType: "discrimination" },
        { text: "No referral; repeat in a year", why: "Hypertension and proteinuria need assessment.", errorType: "threshold" },
        { text: "Gynaecology", why: "Irrelevant.", errorType: "guessing" },
        { text: "Infectious diseases", why: "No infective features.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Protein, hypertension and reduced eGFR localise to the glomerulus.",
      rule: "Blood plus protein: nephrology.",
    },
    q4: {
      kind: "investigation",
      stem: "A 64-year-old man on warfarin has visible haematuria. His INR is 2.6, within range.",
      lead: "What is the appropriate next step?",
      options: [
        { text: "Urine culture and suspected cancer referral for cystoscopy and imaging", why: "Correct. Anticoagulation does not explain haematuria." },
        { text: "Attribute to warfarin and reduce the dose", why: "Misses an underlying lesion.", errorType: "application" },
        { text: "Stop warfarin and observe", why: "Exposes him to stroke risk and still misses the cause.", errorType: "sequencing" },
        { text: "Kidney biopsy", why: "No features of glomerular disease.", errorType: "discrimination" },
        { text: "Repeat the dipstick in 6 months", why: "Unsafe delay.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Investigate as for any patient with visible haematuria.",
      rule: "Blood thinners reveal, they do not explain.",
    },
    q5: {
      kind: "management",
      stem: "A man with known bladder cancer cannot pass urine and has suprapubic pain. His urine has clots.",
      lead: "What is the first management?",
      options: [
        { text: "Three-way catheter with bladder washout and irrigation", why: "Correct. Clot retention needs evacuation and irrigation." },
        { text: "Standard two-way catheter and observe", why: "Clots block it; irrigation needs a three-way catheter.", errorType: "knowledge" },
        { text: "Tamsulosin", why: "Does not relieve clot retention.", errorType: "mechanism" },
        { text: "CT scan first", why: "Relieve retention before imaging.", errorType: "sequencing" },
        { text: "Encourage fluids and wait", why: "Retention will worsen.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Evacuate clots, irrigate and correct anaemia or coagulopathy; then urology review.",
      rule: "Clots need a three-way catheter.",
    },
  },
  levels: {
    "Glomeruli and urothelium keep red cells out of urine": { beginner: "No blood belongs in urine" },
    "Glomerular inflammation lets red cells through": { beginner: "Inflamed filters leak blood" },
    "Protein, dysmorphic red cells and casts": { beginner: "Protein leaks and cells look squashed" },
    "A tumour bleeds into the urinary tract": { beginner: "A growth bleeds" },
    "Painless visible haematuria": { beginner: "Red urine without pain" },
    "A stone grazes the urothelium": { beginner: "A stone scratches the lining" },
    "Infection inflames the bladder or kidney": { beginner: "An infection makes the lining bleed" },
    "Haematuria with colic or dysuria": { beginner: "Blood with pain" },
    "Clot retention and anaemia": { beginner: "Clots block the bladder" },
  },
  enquiry: {
    opening: "IgA nephropathy can turn urine red within a day or two of a sore throat, while other kidney inflammation takes weeks.",
    questions: [
      {
        question: "Why does haematuria come so soon after infection in IgA nephropathy but later in post-infectious glomerulonephritis?",
        status: "emerging",
        answer: {
          beginner: "In one disease the kidney reacts to antibodies already circulating; in the other the body takes weeks to make new antibodies.",
          student: "IgA nephropathy involves abnormally glycosylated IgA1 and immune complexes that deposit in the mesangium, with mucosal infection boosting production quickly. Post-infectious disease follows a new immune response, which takes one to three weeks.",
          advanced: "A multi-hit model (abnormal IgA1, autoantibodies against it, immune complex deposition, mesangial activation) is widely proposed; why mucosal infection triggers flares and why only some people progress is not fully understood.",
        },
        discriminate: "Measuring galactose-deficient IgA1 and its antibodies before and after mucosal infection in patients and controls.",
        limits: "Mechanistic data come largely from selected cohorts; the timing rule is a teaching generalisation with overlap.",
        claims: ["KIP-HU-010"],
      },
    ],
  },
  sources: [S.ng2, S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "KIP-HU-010", text: "Glomerular and urothelial barriers; dipstick sensitivity; causes of glomerular and urological haematuria; dysmorphic red cells and casts; urothelial cancer risk factors; painless bleeding from tumours and pain with stones and infection; mimics of haematuria; anticoagulation not explaining haematuria; timing of IgA nephropathy and post-infectious glomerulonephritis and proposed IgA mechanisms. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KIP-HU-001", text: "NICE NG12 (updated April 2026): refer on the suspected cancer pathway at 45 and over with unexplained visible haematuria without urinary tract infection, or visible haematuria that persists or recurs after successful treatment of a urinary tract infection.", source: "nice-ng12", locator: "Recommendation 1.6.6", review: "unreviewed" },
    { id: "KIP-HU-002", text: "NICE NG2: cystoscopy is not replaced by urinary biomarkers; white-light TURBT with photodynamic diagnosis, narrow-band imaging, cytology or a biomarker, obtaining detrusor muscle; single dose of intravesical mitomycin C with the first TURBT; CT or MRI staging for muscle-invasive or high-risk disease being considered for radical treatment; consider CT urography for upper tract involvement. Intermediate risk: at least 6 doses of intravesical mitomycin C. High risk: repeat TURBT within 6 weeks, then a choice of induction and maintenance intravesical BCG or radical cystectomy. Cystoscopic follow-up by risk (low risk at 3 and 12 months only). Muscle-invasive urothelial cancer: neoadjuvant cisplatin-based chemotherapy, then a choice of radical cystectomy (stoma or continent diversion) or radiotherapy with a radiosensitiser.", source: "nice-ng2", locator: "Recommendations 1.2.1 to 1.2.10, 1.3.3, 1.3.5, 1.3.6, 1.3.8, 1.4.3, 1.4.7, 1.4.9, 1.5.2, 1.5.5, 1.5.8", review: "unreviewed" },
    { id: "KIP-HU-020", text: "Dipstick, culture, ACR, eGFR and blood pressure in haematuria; recheck after treated UTI; cystoscopy and upper tract imaging; CT KUB for suspected stone; suspected cancer referral thresholds (unexplained visible haematuria aged 45 and over or persisting after UTI; non-visible haematuria aged 60 and over with dysuria or raised white cell count); nephrology referral for haematuria with proteinuria, hypertension or falling eGFR; clot retention management with three-way catheter and irrigation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
