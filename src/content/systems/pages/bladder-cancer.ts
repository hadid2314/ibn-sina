import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Bladder cancer (urothelial carcinoma). Teaching draft, not clinically reviewed. Referral, investigation and
 * management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const bladderCancer: TopicPage = {
  slug: "bladder-cancer",
  vignette: {
    text:
      "A 68-year-old retired painter and decorator, who has smoked since his teens, has twice noticed his urine turn red over the past month. It did not hurt, he had no fever, and each time it cleared within a day. Examination is normal. A urine dipstick today shows blood but no leucocytes or nitrites.",
    question: "The bleeding stopped by itself and he feels well. Why can this not be left alone?",
    reveal:
      "Painless visible haematuria is bladder cancer until shown otherwise. Carcinogens from tobacco smoke are concentrated in urine and bathe the bladder lining for hours, and a fragile tumour on that lining bleeds intermittently. He needs urgent referral on a suspected cancer pathway for cystoscopy and imaging of the upper urinary tract. If a tumour is seen it is resected through the urethra, which both treats and stages it.",
  },
  summary: {
    beginner:
      "Bladder cancer starts in the lining of the bladder. Smoking is the main cause. The usual first sign is blood in the urine without pain. A camera test of the bladder finds it, and most are caught while still on the surface and can be removed through the urethra, though they often come back and need regular checks.",
    student:
      "Most bladder cancers in the UK are urothelial (transitional cell) carcinomas; squamous cell carcinoma follows chronic irritation such as schistosomiasis or long-term catheterisation. Risk factors: smoking, aromatic amines (dye, rubber and paint industries), increasing age, male sex, pelvic radiotherapy and cyclophosphamide. Presents with painless visible haematuria, sometimes irritative voiding symptoms. Investigate with flexible cystoscopy and upper tract imaging; transurethral resection of bladder tumour (TURBT) gives histology and stage. Non-muscle-invasive disease (Ta, T1, carcinoma in situ): TURBT with intravesical chemotherapy, and intravesical BCG for high-risk disease, then cystoscopic surveillance. Muscle-invasive disease (T2 or more): radical cystectomy or radical radiotherapy, usually with chemotherapy.",
    advanced:
      "Two broad pathways exist: low-grade papillary tumours that recur often but seldom invade, and high-grade flat or invasive disease, with carcinoma in situ a high-grade lesion despite being superficial. The whole urothelium has been exposed to the same carcinogens (field change), which explains multifocal tumours, recurrence and synchronous upper tract disease. Staging by resection is only reliable if detrusor muscle is present in the specimen.",
  },
  normal: {
    beginner: "The bladder stores urine. Its lining is a stretchy, waterproof layer of cells that keeps urine and the chemicals in it away from the bladder wall.",
    student:
      "The urothelium lines the urinary tract from renal pelvis to proximal urethra. Beneath it lie the lamina propria and then the detrusor muscle. Urine is stored for hours, so the lining has prolonged contact with excreted substances.",
    advanced: "Depth of invasion relative to the detrusor muscle, not tumour size, separates bladder-sparing from radical treatment.",
  },
  keyPoints: [
    "Painless visible haematuria in an older adult: bladder cancer until excluded.",
    "Smoking is the leading risk factor; occupational aromatic amines are the classic exam association.",
    "Flexible cystoscopy plus upper tract imaging; TURBT diagnoses and stages.",
    "Muscle invasion is the watershed: superficial disease is resected and surveilled, invasive disease needs radical treatment.",
    "Recurrence is common, so cystoscopic follow-up continues for years.",
  ],
  mechanism: [
    {
      id: "carcinogen",
      kind: "trigger",
      label: "Smoking and aromatic amines excreted in urine",
      why: {
        beginner: "Chemicals from cigarette smoke and some industrial dyes pass into the urine and sit against the bladder lining.",
        student: "Carcinogens are filtered and concentrated in urine. Other triggers are chronic inflammation (schistosomiasis, long-term catheter, stones), cyclophosphamide and pelvic radiotherapy.",
      },
      claims: ["KID-BLC-010"],
    },
    {
      id: "field",
      kind: "process",
      label: "Urothelial DNA damage across the lining",
      from: [{ id: "carcinogen", verb: "over years causes", type: "causes" }],
      why: {
        beginner: "The lining cells collect genetic damage. Because all of the lining is exposed, more than one patch can be affected.",
        student: "Mutations accumulate throughout the exposed urothelium (field change), so tumours are often multifocal and new ones appear after treatment.",
      },
      claims: ["KID-BLC-010"],
    },
    {
      id: "tumour",
      kind: "process",
      label: "Papillary tumour or carcinoma in situ forms",
      from: [{ id: "field", verb: "gives rise to", type: "causes" }],
      why: {
        beginner: "A growth forms on the surface, either like a small frond of seaweed or as a flat red patch.",
        student: "Low-grade tumours are usually papillary and confined to the urothelium (Ta). Carcinoma in situ is flat, high grade and prone to invade.",
      },
      claims: ["KID-BLC-010"],
    },
    {
      id: "bleed",
      kind: "symptom",
      label: "Painless visible haematuria",
      from: [{ id: "tumour", verb: "has fragile vessels that bleed, causing", type: "causes" }],
      predict: "The tumour sits on the surface of a hollow, insensitive organ. Would you expect pain?",
      why: {
        beginner: "The growth has thin, fragile blood vessels that bleed into the urine now and then. It does not hurt because nothing is stretched or blocked.",
        student: "Intermittent bleeding from friable tumour vessels. Pain is absent unless there is clot retention, obstruction or invasion; carcinoma in situ may instead cause frequency, urgency and dysuria.",
      },
      claims: ["KID-BLC-010"],
    },
    {
      id: "cystoscopy",
      kind: "lab",
      label: "Tumour seen at cystoscopy",
      from: [{ id: "tumour", verb: "is shown by", type: "reveals" }],
      why: "Direct vision finds lesions too small or flat for imaging, and allows biopsy or resection.",
      claims: ["KID-BLC-010"],
    },
    {
      id: "invasion",
      kind: "process",
      label: "Invasion into detrusor muscle",
      from: [{ id: "tumour", verb: "if high grade grows into", type: "causes" }],
      why: {
        beginner: "Aggressive tumours grow down through the lining into the muscle of the bladder wall, where they can reach blood and lymph vessels.",
        student: "Through the lamina propria (T1) into detrusor (T2) and beyond. Muscle invasion gives access to lymphatics and vessels and marks the change to radical treatment.",
      },
      claims: ["KID-BLC-010"],
    },
    {
      id: "obstruction",
      kind: "complication",
      label: "Ureteric obstruction and hydronephrosis",
      from: [{ id: "invasion", verb: "at the ureteric orifice causes", type: "risk" }],
      why: "Tumour at the trigone blocks one or both ureters, causing loin pain and kidney injury.",
      claims: ["KID-BLC-010"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Spread to pelvic nodes, lung, liver and bone",
      from: [{ id: "invasion", verb: "allows", type: "risk" }],
      why: "Lymphatic spread to pelvic nodes and blood-borne spread to distant organs.",
      claims: ["KID-BLC-010"],
    },
    {
      id: "recurrence",
      kind: "complication",
      label: "Recurrence after resection",
      from: [{ id: "field", verb: "persists, causing", type: "risk" }],
      why: {
        beginner: "Removing one growth does not repair the rest of the damaged lining, so new growths are common.",
        student: "Field change and tumour cell implantation at resection explain frequent recurrence, which is the reason for intravesical treatment and cystoscopic surveillance.",
      },
      claims: ["KID-BLC-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Smoking", "Aromatic amines (dye, rubber, paint)", "Age and male sex", "Cyclophosphamide", "Pelvic radiotherapy", "Schistosomiasis", "Long-term catheter"] },
    { label: "Types", items: ["Urothelial carcinoma", "Squamous cell carcinoma", "Adenocarcinoma (rare)"] },
    { label: "Stage", items: ["Carcinoma in situ", "Ta: urothelium only", "T1: lamina propria", "T2: detrusor muscle", "T3: perivesical fat", "T4: adjacent organs"] },
    { label: "Other causes of haematuria", items: ["Urinary tract infection", "Stones", "Renal cell carcinoma", "Prostate disease", "Glomerulonephritis", "Anticoagulation unmasking a lesion"] },
    { label: "Treatment", items: ["TURBT", "Intravesical mitomycin C", "Intravesical BCG", "Radical cystectomy with urinary diversion", "Radical radiotherapy", "Systemic chemotherapy or immunotherapy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painless visible haematuria", node: "bleed", presents: ["haematuria"], claims: ["KID-BLC-010"] },
      { text: "Frequency, urgency and dysuria with sterile urine", node: "tumour", presents: ["urinary-symptoms"], detail: "Irritative symptoms without infection suggest carcinoma in situ." },
      { text: "Recurrent or persistent 'urinary tract infection' that does not clear", node: "tumour" },
      { text: "Loin pain", node: "obstruction", presents: ["loin-pain"] },
      { text: "Weight loss, bone pain or pelvic pain in advanced disease", node: "spread", presents: ["weight-loss", "bone-pain"] },
    ],
    signs: [
      { text: "Usually none", node: "bleed" },
      { text: "Pallor from chronic blood loss", node: "bleed", presents: ["pallor-of-the-skin-and-conjunctiva"] },
      { text: "Pelvic mass on bimanual examination in advanced disease", node: "invasion", presents: ["pelvic-mass"] },
      { text: "Palpable bladder from clot retention", node: "bleed" },
    ],
    labs: [
      { text: "Blood on dipstick without evidence of infection", node: "bleed", presents: ["abnormal-urinalysis"] },
      { text: "Anaemia; raised creatinine if the ureters are obstructed", node: "obstruction", presents: ["anaemia-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urine dipstick and culture, full blood count, renal function",
        shows: {
          beginner: "Confirms blood in the urine, looks for infection, and checks for anaemia and kidney function.",
          student: "Excludes infection as the explanation, though haematuria that persists or recurs after treated infection still needs referral. Renal function is needed before contrast imaging.",
        },
        node: "bleed",
        claims: ["KID-BLC-020"],
      },
      { test: "Urgent suspected cancer referral", shows: "Standard UK teaching: refer people aged 45 and over with unexplained visible haematuria without infection, or that persists or recurs after treated infection; and people aged 60 and over with unexplained non-visible haematuria plus dysuria or a raised white cell count.", node: "bleed", claims: ["KID-BLC-020"] },
    ],
    confirmatory: [
      { test: "Flexible cystoscopy", shows: "Direct view of the bladder under local anaesthetic; the key diagnostic test.", node: "cystoscopy", claims: ["KID-BLC-020"] },
      { test: "Upper tract imaging: CT urogram or renal ultrasound", shows: "Renal and ureteric tumours, stones and hydronephrosis as other sources of bleeding.", node: "obstruction", claims: ["KID-BLC-001"] },
    ],
    definitive: [
      { test: "TURBT with histology", shows: "Grade and depth of invasion; detrusor muscle must be in the specimen to stage reliably.", node: "invasion", claims: ["KID-BLC-001"] },
      { test: "Staging CT or MRI for muscle-invasive or high-risk disease", shows: "Local extent, nodes and distant spread.", node: "spread", claims: ["KID-BLC-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Heavy bleeding with clot retention: resuscitate, insert a three-way catheter and start bladder washout and irrigation", claims: ["KID-BLC-020"] },
    ],
    firstLine: [
      { action: "TURBT, with a single dose of intravesical chemotherapy (mitomycin C) at the time of resection", claims: ["KID-BLC-001"] },
      { action: "Help to stop smoking", claims: ["KID-BLC-020"] },
    ],
    definitive: [
      { action: "Non-muscle-invasive disease: treatment set by risk group, with a course of intravesical chemotherapy for intermediate risk and intravesical BCG for high risk, followed by cystoscopic surveillance", claims: ["KID-BLC-001"] },
      { action: "Muscle-invasive disease: radical cystectomy with urinary diversion (ileal conduit or bladder reconstruction) or radical radiotherapy with a radiosensitiser, usually with cisplatin-based chemotherapy beforehand", claims: ["KID-BLC-001"] },
    ],
    escalation: [
      { action: "Locally advanced or metastatic disease: systemic chemotherapy or immunotherapy through the specialist multidisciplinary team, relief of ureteric obstruction where appropriate, palliative radiotherapy for bleeding or pain, and palliative care", claims: ["KID-BLC-020"] },
    ],
  },
  reasoning: [
    { answer: "The urothelium is a waterproof lining that holds urine, and whatever is dissolved in it, for hours at a time." },
    { answer: "Carcinogens in urine damage the lining over years and a tumour forms on it." },
    { answer: "The tumour bleeds, may invade the muscle wall, block the ureters, spread, and recur elsewhere in the lining." },
    { answer: "Painless visible haematuria, sometimes irritative voiding symptoms that mimic infection." },
    { answer: "Infection, stones, renal or upper tract tumours, prostate disease and glomerular bleeding." },
    { answer: "Any unexplained visible haematuria in an older adult, clot retention, and signs of ureteric obstruction." },
    { answer: "See it, resect it, stage it; then match treatment to depth of invasion and risk of recurrence." },
    { answer: "Muscle invasion moves treatment from resection and intravesical therapy to cystectomy or radiotherapy." },
  ],
  twist: {
    change: "The same haematuria occurs in a 38-year-old man who returned last year from several years working beside Lake Malawi, where he swam regularly.",
    consequence: "Chronic schistosomiasis becomes a leading consideration. It causes haematuria itself and, through long-standing inflammation, squamous cell rather than urothelial carcinoma. He still needs cystoscopy, with urine microscopy and serology for schistosomes.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why bladder tumours so often recur after an apparently complete resection.",
      prompt: "What has happened to the rest of the lining?",
      keyPoints: ["Carcinogens reach the whole urothelium in urine", "Field change", "Multifocal and new tumours", "Tumour cells may implant at resection", "Hence intravesical treatment and surveillance"],
      model: "The entire urothelium has been bathed in the same urinary carcinogens, so genetic damage is widespread, not confined to the visible tumour. New tumours arise from other damaged areas, and cells shed during resection can implant. Intravesical chemotherapy or BCG and regular cystoscopy address this.",
      rule: "One tumour, a whole lining at risk.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old woman has had three courses of antibiotics in four months for frequency, urgency and dysuria. Each urine culture was negative. Dipstick shows blood.",
      prompt: "What must be excluded, and how?",
      keyPoints: ["Irritative symptoms", "Sterile urine", "Haematuria", "Carcinoma in situ or bladder tumour", "Cystoscopy"],
      model: "Bladder cancer, particularly carcinoma in situ, which irritates the bladder without forming a mass. She needs urgent referral for cystoscopy and upper tract imaging.",
      answerLabel: "Bladder cancer presenting as 'recurrent cystitis'",
      rule: "Cystitis symptoms with sterile urine and blood: look inside.",
    },
    q3: {
      kind: "investigation",
      stem: "A 66-year-old man who smokes reports two episodes of painless visible haematuria. Urine culture is negative.",
      lead: "Which investigation is most important for diagnosing a bladder tumour?",
      options: [
        { text: "Flexible cystoscopy", why: "Correct. Direct vision is needed; small and flat lesions are missed on imaging." },
        { text: "Urine cytology alone", why: "Insensitive for low-grade tumours; cannot exclude cancer.", errorType: "knowledge" },
        { text: "Prostate-specific antigen", why: "Does not assess the bladder.", errorType: "application" },
        { text: "Repeat urine culture in four weeks", why: "Delays diagnosis of a likely cancer.", errorType: "sequencing" },
        { text: "Plain abdominal radiograph", why: "Does not show urothelial tumours.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Cystoscopy with upper tract imaging is the standard haematuria assessment.",
      rule: "Visible haematuria: cystoscopy and upper tract imaging.",
    },
    q4: {
      kind: "management",
      stem: "Histology after TURBT shows high-grade urothelial carcinoma invading detrusor muscle. Staging shows no nodal or distant spread. He is fit.",
      lead: "Which treatment plan is most appropriate?",
      options: [
        { text: "Chemotherapy followed by radical cystectomy or radical radiotherapy", why: "Correct. Muscle-invasive disease needs radical treatment of the whole bladder." },
        { text: "Repeat TURBT alone and cystoscopy in a year", why: "Resection cannot clear tumour within muscle.", errorType: "threshold" },
        { text: "Intravesical BCG", why: "For high-risk non-muscle-invasive disease only.", errorType: "discrimination" },
        { text: "A single dose of intravesical mitomycin C", why: "Reduces recurrence of superficial disease; inadequate here.", errorType: "discrimination" },
        { text: "Watchful waiting", why: "Untreated muscle-invasive disease progresses and spreads.", errorType: "application" },
      ],
      correct: 0,
      explanation: "T2 disease has crossed the boundary between intravesical and radical treatment.",
      rule: "Into muscle: cystectomy or radiotherapy.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 30-year-old man has visible haematuria one day after a sore throat. Blood pressure is 152/94 mmHg and dipstick shows blood and protein.",
      lead: "Which feature most suggests a glomerular rather than a bladder source?",
      options: [
        { text: "Protein on dipstick with raised blood pressure", why: "Correct. Proteinuria and hypertension point to the glomerulus; he needs renal assessment first." },
        { text: "The haematuria is painless", why: "Painless bleeding occurs with both.", errorType: "discrimination" },
        { text: "The urine is visibly red", why: "Both can cause visible haematuria.", errorType: "discrimination" },
        { text: "He is male", why: "Sex does not localise the source.", errorType: "guessing" },
        { text: "The dipstick is positive for blood", why: "Confirms haematuria but not its source.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Haematuria with proteinuria, hypertension, oedema or a rising creatinine suggests glomerulonephritis. Clots suggest a urological source.",
      rule: "Blood plus protein: think kidney. Blood plus clots: think urology.",
    },
  },
  levels: {
    "Smoking and aromatic amines excreted in urine": { beginner: "Smoke and dye chemicals pass into the urine" },
    "Urothelial DNA damage across the lining": { beginner: "The bladder lining is damaged" },
    "Papillary tumour or carcinoma in situ forms": { beginner: "A growth forms on the lining" },
    "Painless visible haematuria": { beginner: "Blood in the urine without pain" },
    "Tumour seen at cystoscopy": { beginner: "A camera test finds the growth" },
    "Invasion into detrusor muscle": { beginner: "It grows into the bladder wall" },
    "Ureteric obstruction and hydronephrosis": { beginner: "It can block a kidney" },
    "Spread to pelvic nodes, lung, liver and bone": { beginner: "It can spread around the body" },
    "Recurrence after resection": { beginner: "It often comes back" },
  },
  enquiry: {
    opening: "One of the standard treatments for bladder cancer is to fill the bladder with a live vaccine strain made to prevent tuberculosis.",
    questions: [
      {
        question: "How does BCG placed in the bladder treat a cancer?",
        status: "emerging",
        answer: {
          beginner: "The weakened bacteria irritate the bladder lining and attract the body's defence cells, which then attack the cancer cells as well.",
          student: "BCG attaches to and is taken up by urothelial and tumour cells and provokes a local inflammatory response, recruiting neutrophils, macrophages and T cells that destroy tumour. It is immunotherapy delivered to the organ. It reduces recurrence and progression of high-risk non-muscle-invasive disease but causes cystitis and, rarely, systemic BCG infection.",
          advanced: "That it works is established by trials; the precise effector mechanism, and why some tumours do not respond, is not. Both innate and adaptive responses seem to be needed, and proposed predictors of response are not yet reliable enough to choose treatment.",
        },
        discriminate: "Do responders and non-responders differ in the immune cells and cytokines found in their urine or tumour before and after treatment?",
        limits: "Much of the mechanistic evidence comes from animal models and small human studies.",
        claims: ["KID-BLC-010", "KID-BLC-020"],
      },
    ],
  },
  sources: [S.ng2, S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-BLC-010", text: "Risk factors and histological types of bladder cancer, urinary carcinogen exposure and field change, papillary tumours and carcinoma in situ, painless haematuria and irritative symptoms, staging by depth of invasion, complications (ureteric obstruction, metastasis, recurrence), schistosomiasis and squamous carcinoma, and the immunological action of intravesical BCG. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-BLC-001", text: "NICE NG2: cystoscopy is not replaced by urinary biomarkers; white-light TURBT with photodynamic diagnosis, narrow-band imaging, cytology or a biomarker, obtaining detrusor muscle; single dose of intravesical mitomycin C with the first TURBT; CT or MRI staging for muscle-invasive or high-risk disease being considered for radical treatment; consider CT urography for upper tract involvement. Intermediate risk: at least 6 doses of intravesical mitomycin C. High risk: repeat TURBT within 6 weeks, then a choice of induction and maintenance intravesical BCG or radical cystectomy. Cystoscopic follow-up by risk (low risk at 3 and 12 months only). Muscle-invasive urothelial cancer: neoadjuvant cisplatin-based chemotherapy, then a choice of radical cystectomy (stoma or continent diversion) or radiotherapy with a radiosensitiser.", source: "nice-ng2", locator: "Recommendations 1.2.1 to 1.2.10, 1.3.3, 1.3.5, 1.3.6, 1.3.8, 1.4.3, 1.4.7, 1.4.9, 1.5.2, 1.5.5, 1.5.8", review: "unreviewed" },
    { id: "KID-BLC-020", text: "Urgent suspected cancer referral criteria for haematuria (see NG12); initial urine and blood tests; flexible cystoscopy in the haematuria clinic; clot retention management; smoking cessation; advanced disease. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
