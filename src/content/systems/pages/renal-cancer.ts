import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Renal cancer, centred on renal cell carcinoma in adults. Teaching draft, not clinically reviewed.
 * Referral checked against NICE NG12 on 2026-12-19; investigation and management are general UK teaching and flagged unchecked.
 */
export const renalCancer: TopicPage = {
  slug: "renal-cancer",
  vignette: {
    text:
      "A 61-year-old man who smokes and has a body mass index of 34 kg/m² passes red urine twice in a week with no pain or burning. He has felt tired for two months and has noticed a soft swelling above his left testicle that does not go away when he lies down. Urine culture is negative. His haemoglobin is above the normal range and his calcium is raised.",
    question: "How can one lesion explain blood in the urine, a scrotal swelling, a high haemoglobin and a high calcium?",
    reveal:
      "Renal cell carcinoma of the left kidney. The tumour bleeds into the collecting system, grows along the left renal vein and blocks the left testicular vein that drains into it, causing a varicocele, and secretes hormone-like substances: erythropoietin, which raises haemoglobin, and parathyroid hormone-related peptide, which raises calcium. Painless visible haematuria at his age needs an urgent suspected cancer referral, and contrast-enhanced CT will show the mass.",
  },
  summary: {
    beginner:
      "Kidney cancer usually starts in the lining of the kidney's tiny tubes. Many are found by chance on a scan done for another reason. When there are symptoms, the commonest is blood in the urine without pain; others are an ache in the side, a lump, tiredness and weight loss. If it has not spread, surgery to remove part or all of the kidney can cure it.",
    student:
      "Renal cell carcinoma (RCC) accounts for most adult kidney cancers; clear cell is the commonest subtype, arising from proximal tubular epithelium. Risk factors: smoking, obesity, hypertension, long-term dialysis (acquired cystic disease) and hereditary syndromes such as von Hippel-Lindau (VHL) disease. Many are incidental findings. The classic triad of haematuria, loin pain and a flank mass is uncommon and suggests advanced disease. Paraneoplastic features: polycythaemia, hypercalcaemia, hypertension, fever and abnormal liver tests without liver metastases (Stauffer syndrome). It invades the renal vein and inferior vena cava and spreads by blood to lung ('cannonball' metastases), bone, liver and brain. Diagnosis and staging are by contrast-enhanced CT. Localised disease is treated by partial or radical nephrectomy; small tumours in frail patients may be ablated or observed. Metastatic disease is treated with targeted therapy and immunotherapy; RCC responds poorly to conventional chemotherapy. Other renal cancers: urothelial carcinoma of the renal pelvis in adults and Wilms tumour (nephroblastoma) in young children.",
    advanced:
      "Most sporadic clear cell tumours have lost function of the VHL gene on chromosome 3p. Without VHL protein, hypoxia-inducible factor is not degraded, so the cell behaves as if hypoxic and overproduces vascular endothelial growth factor and other targets. This explains the tumour's vascularity and the activity of drugs that block that pathway. The picture of a single disease breaks down by subtype: papillary and chromophobe tumours have different genetics and behaviour.",
  },
  normal: {
    beginner:
      "The kidney's tubes are lined by cells that reclaim useful substances from filtered fluid. The kidney also senses oxygen levels and makes a hormone that tells the bone marrow to produce red cells.",
    student:
      "Proximal tubular cells are metabolically active epithelium. Peritubular interstitial cells release erythropoietin when oxygen delivery falls. The left gonadal vein drains into the left renal vein, whereas the right drains directly into the inferior vena cava.",
    advanced:
      "With normal oxygen, VHL protein tags hypoxia-inducible factor for destruction; when oxygen is low the factor persists and switches on genes for angiogenesis, glycolysis and erythropoietin.",
  },
  keyPoints: [
    "Painless visible haematuria in an older adult is urinary tract cancer until proven otherwise.",
    "Many renal cancers are incidental findings on imaging.",
    "The triad of haematuria, loin pain and mass is uncommon and late.",
    "Paraneoplastic: polycythaemia, hypercalcaemia, hypertension, fever.",
    "A new left-sided varicocele in an older man: image the left kidney.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Smoking, obesity, hypertension, genetic predisposition",
      why: {
        beginner: "These raise the chance that a kidney tube cell picks up cancer-causing damage.",
        student: "Also long-term dialysis with acquired cystic disease, and hereditary syndromes including VHL disease, which gives multiple bilateral tumours at a young age.",
      },
      claims: ["KID-RCC-010"],
    },
    {
      id: "vhl",
      kind: "process",
      label: "Loss of VHL function in a tubular cell",
      from: [{ id: "risk", verb: "leads to", type: "causes" }],
      why: {
        beginner: "A gene that normally acts as a brake is lost, and the cell behaves as though it is starved of oxygen.",
        student: "Both copies of VHL are inactivated in most clear cell tumours; hypoxia-inducible factor accumulates and drives growth and angiogenesis.",
      },
      claims: ["KID-RCC-010"],
    },
    {
      id: "tumour",
      kind: "process",
      label: "Vascular tumour grows in the renal cortex",
      from: [{ id: "vhl", verb: "drives growth of", type: "causes" }],
      why: {
        beginner: "A lump with many fragile blood vessels grows in the kidney, often silently because the kidney has room around it.",
        student: "A well-vascularised cortical mass with lipid- and glycogen-rich clear cells. It is asymptomatic until large because the kidney lies in the retroperitoneum.",
      },
      claims: ["KID-RCC-010"],
    },
    {
      id: "haematuria",
      kind: "symptom",
      label: "Painless visible haematuria",
      from: [{ id: "tumour", verb: "erodes into the collecting system, causing", type: "causes" }],
      why: "Bleeding occurs when the tumour breaches the calyces or pelvis; clots passing down the ureter can cause colic.",
      claims: ["KID-RCC-010"],
    },
    {
      id: "mass",
      kind: "sign",
      label: "Loin pain and flank mass",
      from: [{ id: "tumour", verb: "enlarges and stretches the capsule, causing", type: "causes" }],
      why: "A late feature: by the time a renal mass can be felt it is large.",
      claims: ["KID-RCC-010"],
    },
    {
      id: "paraneoplastic",
      kind: "lab",
      label: "Polycythaemia, hypercalcaemia",
      from: [{ id: "tumour", verb: "secretes hormone-like factors, shown by", type: "reveals" }],
      predict: "The tumour cell behaves as if it were hypoxic. Which hormone would a hypoxic kidney release, and what would the blood count show?",
      why: {
        beginner: "The tumour releases chemical messengers that push up the red cell count or the calcium level.",
        student: "Erythropoietin causes polycythaemia (anaemia of chronic disease is in fact commoner); parathyroid hormone-related peptide causes hypercalcaemia; renin causes hypertension; cytokines cause fever and cholestatic liver tests.",
      },
      claims: ["KID-RCC-010"],
    },
    {
      id: "vein",
      kind: "complication",
      label: "Renal vein and vena cava invasion",
      from: [{ id: "tumour", verb: "grows into", type: "risk" }],
      why: {
        beginner: "The tumour can grow along the kidney's main vein like a plug. On the left this blocks the vein from the testicle.",
        student: "Tumour thrombus can extend to the inferior vena cava and right atrium. Left renal vein occlusion blocks the left testicular vein, giving a varicocele that does not empty on lying down; caval obstruction causes bilateral leg oedema.",
      },
      claims: ["KID-RCC-010"],
    },
    {
      id: "mets",
      kind: "complication",
      label: "Metastases to lung, bone, liver, brain",
      from: [{ id: "vein", verb: "allows blood-borne spread, causing", type: "risk" }],
      why: "Haematogenous spread gives rounded 'cannonball' lung metastases and lytic bone lesions with pain, fracture and hypercalcaemia. A proportion of patients have metastases at diagnosis.",
      claims: ["KID-RCC-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Smoking", "Obesity", "Hypertension", "Long-term dialysis", "von Hippel-Lindau disease", "Tuberous sclerosis"] },
    { label: "Types", items: ["Clear cell RCC", "Papillary RCC", "Chromophobe RCC", "Urothelial carcinoma of the renal pelvis", "Wilms tumour in children"] },
    { label: "Paraneoplastic", items: ["Polycythaemia", "Hypercalcaemia", "Hypertension", "Fever", "Stauffer syndrome"] },
    { label: "Spread", items: ["Renal vein and inferior vena cava", "Lung", "Bone", "Liver", "Brain"] },
    { label: "Treatment", items: ["Partial nephrectomy", "Radical nephrectomy", "Ablation", "Active surveillance", "Targeted therapy", "Immunotherapy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Visible blood in the urine without pain", node: "haematuria", presents: ["haematuria"], claims: ["KID-RCC-010"] },
      { text: "Dull loin pain", node: "mass", presents: ["loin-pain"] },
      { text: "Weight loss, tiredness, night sweats or unexplained fever", node: "paraneoplastic", presents: ["weight-loss", "fatigue", "night-sweats"] },
      { text: "No symptoms: a mass found on imaging for another reason", node: "tumour", presents: ["incidental-findings"] },
      { text: "Bone pain, cough or haemoptysis from metastases", node: "mets", presents: ["bone-pain", "haemoptysis"] },
    ],
    signs: [
      { text: "Palpable flank mass", node: "mass", presents: ["abdominal-mass"] },
      { text: "Left varicocele that does not empty on lying down", node: "vein", presents: ["scrotal-testicular-pain-and-or-lump-swelling"] },
      { text: "Hypertension", node: "paraneoplastic", presents: ["high-blood-pressure"] },
      { text: "Bilateral leg swelling from caval obstruction", node: "vein", presents: ["peripheral-oedema-and-ankle-swelling"] },
    ],
    labs: [
      { text: "Haematuria on dipstick or microscopy", node: "haematuria", presents: ["abnormal-urinalysis"] },
      { text: "Raised haemoglobin, or anaemia of chronic disease", node: "paraneoplastic" },
      { text: "Raised calcium", node: "paraneoplastic", presents: ["electrolyte-abnormalities"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urine dipstick and culture, full blood count, urea and electrolytes, calcium and liver tests",
        shows: {
          beginner: "Checks that an infection is not the cause of the bleeding and looks for clues in the blood such as a high red cell count or calcium.",
          student: "Excludes infection as a cause of haematuria, gives baseline renal function before contrast and surgery, and identifies paraneoplastic abnormalities.",
        },
        node: "paraneoplastic",
        claims: ["KID-RCC-020"],
      },
      { test: "Renal tract ultrasound", shows: "Distinguishes a solid mass from a simple cyst; often the test that first finds the tumour.", node: "tumour", claims: ["KID-RCC-020"] },
    ],
    confirmatory: [
      { test: "Contrast-enhanced CT of the abdomen and pelvis", shows: "An enhancing renal mass is renal cell carcinoma until proven otherwise. Shows size, renal vein and caval involvement, nodes and the other kidney.", node: "tumour", claims: ["KID-RCC-020"] },
      { test: "CT of the chest", shows: "Completes staging by looking for lung metastases.", node: "mets", claims: ["KID-RCC-020"] },
      { test: "Cystoscopy as part of haematuria assessment", shows: "Looks for a bladder source, since bladder cancer is a commoner cause of visible haematuria.", node: "haematuria", claims: ["KID-RCC-020"] },
    ],
    definitive: [
      { test: "Histology from the nephrectomy specimen, or percutaneous biopsy in selected cases", shows: "Confirms subtype and grade. Biopsy is used before ablation, surveillance or systemic therapy; many resectable masses go straight to surgery on imaging alone.", node: "vhl", claims: ["KID-RCC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Urgent suspected cancer referral for unexplained visible haematuria in an older adult, or when imaging shows a solid renal mass", claims: ["KID-RCC-001", "KID-RCC-020"] },
      { action: "Treat symptomatic hypercalcaemia with intravenous fluids, and heavy bleeding or clot retention as emergencies", claims: ["KID-RCC-020"] },
    ],
    firstLine: [
      { action: "Localised small tumour: partial nephrectomy (nephron-sparing surgery) where technically possible", claims: ["KID-RCC-020"] },
      { action: "Larger localised tumour: radical nephrectomy, usually laparoscopic or robot-assisted", claims: ["KID-RCC-020"] },
    ],
    definitive: [
      { action: "Small tumour in a frail or comorbid patient: thermal ablation (cryotherapy or radiofrequency) or active surveillance with interval imaging", claims: ["KID-RCC-020"] },
      { action: "Decisions are made by a specialist urological cancer multidisciplinary team; follow-up imaging after surgery looks for recurrence", claims: ["KID-RCC-020"] },
    ],
    escalation: [
      { action: "Advanced or metastatic disease: systemic treatment with immune checkpoint inhibitors and tyrosine kinase inhibitors that block vascular endothelial growth factor signalling; palliative radiotherapy for painful bone metastases; early palliative care", claims: ["KID-RCC-020"] },
    ],
  },
  reasoning: [
    { answer: "Tubular epithelium reabsorbs filtrate, and the kidney senses oxygen and makes erythropoietin; the left gonadal vein drains into the left renal vein." },
    { answer: "A tubular cell loses VHL function, behaves as if hypoxic and grows into a vascular cortical tumour." },
    { answer: "The tumour bleeds into the urine, secretes hormone-like factors, invades the renal vein and vena cava and spreads by blood." },
    { answer: "Often incidentally; otherwise painless visible haematuria, loin ache, a mass, constitutional symptoms or a paraneoplastic abnormality." },
    { answer: "Bladder and upper tract urothelial cancer, stones, infection, glomerular disease, simple or complex cysts, angiomyolipoma, oncocytoma and prostate disease." },
    { answer: "Visible haematuria without infection, a new varicocele in an older man, hypercalcaemia, and signs of caval obstruction or metastases." },
    { answer: "Stage with CT, remove localised disease while sparing as much kidney as possible, and use systemic therapy when it has spread." },
    { answer: "Tumour size and stage, a solitary kidney or poor renal function, frailty, and hereditary or bilateral disease all change the choice between surgery, ablation, surveillance and drugs." },
  ],
  twist: {
    change: "The patient is a 3-year-old girl whose parent felt a large, smooth lump in one side of her abdomen at bath time. She is well and her blood pressure is raised.",
    consequence: "In a young child a renal mass is most likely a Wilms tumour (nephroblastoma). She needs urgent paediatric referral and imaging, and treatment is with chemotherapy and nephrectomy in a children's cancer centre, with a good outlook for most.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a left-sided renal cell carcinoma can present with a left varicocele.",
      prompt: "Trace the venous drainage of the left testis.",
      keyPoints: ["Left testicular vein drains into the left renal vein", "Right testicular vein drains directly into the inferior vena cava", "Tumour thrombus or compression obstructs the left renal vein", "Back pressure dilates the pampiniform plexus", "Varicocele does not empty when lying down"],
      model: "The left testicular vein drains into the left renal vein, unlike the right, which enters the inferior vena cava directly. A left renal tumour that grows into or compresses the renal vein obstructs testicular venous return, and the pampiniform plexus dilates. Because the obstruction is fixed, the varicocele does not collapse when the man lies down.",
      rule: "New left varicocele in an older man: look at the kidney.",
    },
    q2: {
      kind: "recognition",
      stem: "A 58-year-old woman has a CT for suspected diverticulitis. The report describes an incidental 3 cm solid, enhancing mass in the lower pole of the right kidney. She has no urinary symptoms.",
      prompt: "What is the likely diagnosis and what should happen next?",
      keyPoints: ["Solid enhancing renal mass", "Renal cell carcinoma until proven otherwise", "Most are now incidental findings", "Urgent urology referral", "Staging and discussion of nephron-sparing treatment"],
      model: "A renal cell carcinoma until proven otherwise. She should be referred urgently to urology for staging and multidisciplinary discussion; a small tumour like this is often suitable for partial nephrectomy.",
      answerLabel: "Renal cell carcinoma",
      rule: "Solid and enhancing means cancer until disproved.",
    },
    q3: {
      kind: "investigation",
      stem: "A 66-year-old man has painless visible haematuria. Urine culture is negative. Ultrasound shows a 6 cm solid mass in the left kidney.",
      lead: "Which investigation best characterises and stages the lesion?",
      options: [
        { text: "Contrast-enhanced CT of the chest, abdomen and pelvis", why: "Correct. It shows enhancement, venous extension, nodes and metastases." },
        { text: "Non-contrast CT of the kidneys, ureters and bladder", why: "The stone protocol; without contrast, enhancement cannot be assessed.", errorType: "application" },
        { text: "Plain abdominal radiograph", why: "Does not show renal soft tissue detail.", errorType: "knowledge" },
        { text: "Urine cytology", why: "Detects urothelial cancer, not parenchymal tumours.", errorType: "mechanism" },
        { text: "Isotope bone scan", why: "Only if there are bone symptoms or raised calcium, and it does not characterise the primary.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Enhancement after contrast is the key imaging sign, and one study stages the disease.",
      rule: "Renal mass: contrast CT.",
    },
    q4: {
      kind: "management",
      stem: "A fit 54-year-old has a 2.5 cm renal cell carcinoma confined to the upper pole of the left kidney. Staging shows no spread and the other kidney is normal.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "Partial nephrectomy", why: "Correct. It offers cure while preserving renal function." },
        { text: "Cytotoxic chemotherapy", why: "Renal cell carcinoma responds poorly to conventional chemotherapy.", errorType: "knowledge" },
        { text: "Radiotherapy to the kidney", why: "Not a standard curative treatment for the primary.", errorType: "knowledge" },
        { text: "Tyrosine kinase inhibitor alone", why: "Used for advanced disease.", errorType: "sequencing" },
        { text: "Reassure and discharge", why: "A solid enhancing tumour in a fit patient should be treated or at least followed.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Small localised tumours are removed with nephron-sparing surgery when feasible.",
      rule: "Small and localised: spare the nephrons.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 70-year-old man who worked for decades in the dye industry and smokes has painless visible haematuria. CT urogram shows normal renal parenchyma and a filling defect in the bladder.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Urothelial carcinoma of the bladder", why: "Correct. The commonest cancer presenting with painless visible haematuria; smoking and aromatic amines are risk factors." },
        { text: "Renal cell carcinoma", why: "The renal parenchyma is normal on imaging.", errorType: "reading" },
        { text: "Benign prostatic enlargement", why: "Can bleed, but does not explain a filling defect in the bladder.", errorType: "discrimination" },
        { text: "IgA nephropathy", why: "A glomerular cause, usually in younger people with proteinuria.", errorType: "discrimination" },
        { text: "Ureteric stone", why: "Causes painful haematuria.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Haematuria assessment looks at the whole urinary tract: imaging for the kidneys and ureters, cystoscopy for the bladder.",
      rule: "Painless haematuria: image above, scope below.",
    },
  },
  levels: {
    "Smoking, obesity, hypertension, genetic predisposition": { beginner: "Smoking, excess weight, high blood pressure, family genes" },
    "Loss of VHL function in a tubular cell": { beginner: "A kidney cell loses a gene that acts as a brake" },
    "Vascular tumour grows in the renal cortex": { beginner: "A lump full of blood vessels grows in the kidney" },
    "Painless visible haematuria": { beginner: "Blood in the urine without pain" },
    "Loin pain and flank mass": { beginner: "An ache and a lump in the side" },
    "Polycythaemia, hypercalcaemia": { beginner: "High red cell count or high calcium" },
    "Renal vein and vena cava invasion": { beginner: "The tumour grows along the kidney's vein" },
    "Metastases to lung, bone, liver, brain": { beginner: "It can spread to the lungs, bones, liver and brain" },
  },
  enquiry: {
    opening: "More kidney tumours are found every year, mostly small ones seen by chance on scans, and it is not clear that all of them need removing.",
    questions: [
      {
        question: "Does every small renal mass found by chance need surgery?",
        status: "debated",
        answer: {
          beginner: "Not always. Some small lumps are harmless and many small cancers grow very slowly. For an older or frail person, watching with regular scans can be safer than an operation.",
          student: "A proportion of small renal masses are benign (oncocytoma, fat-poor angiomyolipoma), and many small cancers grow slowly with a low risk of spread in the short term. Active surveillance with delayed treatment if the mass grows is an accepted option in selected patients; the difficulty is predicting which tumours will behave aggressively.",
          advanced: "Rising incidence with a much smaller change in mortality suggests a component of overdiagnosis. Biopsy can refine risk but has limits in separating oncocytoma from chromophobe carcinoma and in sampling heterogeneous tumours. Growth rate on serial imaging is used as a trigger for intervention although it correlates imperfectly with histology.",
        },
        discriminate: "Long-term comparison of metastasis-free survival between surveillance and immediate treatment in comparable patients, and a marker that predicts aggressive behaviour at baseline, would settle who can safely wait.",
        limits: "Most evidence is from observational series in older patients selected for surveillance, so it cannot be applied directly to young, fit people.",
        claims: ["KID-RCC-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-RCC-010", text: "Types of renal cancer and risk factors; VHL loss and hypoxia-inducible factor signalling in clear cell carcinoma; clinical features including the classic triad, incidental presentation and paraneoplastic syndromes; venous anatomy explaining left varicocele; renal vein and caval invasion and patterns of metastasis; natural history of small renal masses; Wilms tumour in children. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-RCC-001", text: "NICE NG12 (updated April 2026): refer on the suspected cancer pathway at 45 and over with unexplained visible haematuria without urinary tract infection, or visible haematuria that persists or recurs after successful treatment of a urinary tract infection.", source: "nice-ng12", locator: "Recommendation 1.6.6", review: "unreviewed" },
    { id: "KID-RCC-020", text: "Referral for a solid renal mass on imaging; initial blood and urine tests and ultrasound; contrast-enhanced CT for diagnosis and staging; cystoscopy in haematuria assessment; role of biopsy; partial or radical nephrectomy for localised disease; ablation or active surveillance for small tumours in selected patients; multidisciplinary team decisions; immunotherapy and targeted therapy for advanced disease. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
