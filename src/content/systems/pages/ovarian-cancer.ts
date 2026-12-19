import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Ovarian cancer. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const ovarianCancer: TopicPage = {
  slug: "ovarian-cancer",
  vignette: {
    text:
      "A 62-year-old retired librarian has felt bloated most days for three months. Her waistbands are tight, she feels full after a few mouthfuls and she passes urine more often than before. She was told last month that it was probably irritable bowel syndrome, which she has never had. Her mother died of breast cancer at 48. Her abdomen is distended with shifting dullness.",
    question: "Why should new, persistent bloating at this age not be put down to irritable bowel syndrome, and what is the first test?",
    reveal:
      "Ovarian cancer. Tumour cells shed from the ovary or fallopian tube seed the peritoneum and omentum early, and the resulting ascites and tumour bulk produce vague abdominal symptoms rather than pelvic ones. Irritable bowel syndrome rarely starts after 50. In primary care the first test is serum CA125 followed by ultrasound, but ascites or a mass on examination warrants an urgent suspected cancer referral straight away.",
  },
  summary: {
    beginner:
      "Ovarian cancer grows on or near the ovary and spreads early across the lining of the abdomen. It causes vague symptoms such as constant bloating, feeling full quickly, tummy pain and needing to pass urine often, so it is often found late. A blood test and a scan are the first steps. Treatment is an operation to remove as much tumour as possible, with chemotherapy.",
    student:
      "Most ovarian cancers are epithelial, and high-grade serous carcinoma is the commonest type; many arise from the fimbrial end of the fallopian tube. Germ cell tumours affect younger women. Risk rises with age, with more lifetime ovulations (nulliparity, early menarche, late menopause), with BRCA1 or BRCA2 variants and Lynch syndrome, and with endometriosis; the combined pill, pregnancy and breastfeeding protect. Persistent bloating, early satiety, pelvic or abdominal pain and urinary urgency or frequency, from age 40, need serum cancer antigen 125 (CA125); if it reaches the threshold for age (35 IU/mL at 40 to 49, falling to 24 to 31 IU/mL in older age bands), arrange abdominal and pelvic ultrasound; under 40, consider ultrasound without relying on CA125. The risk of malignancy index (RMI) combines ultrasound score, menopausal status and CA125; 250 or more goes to the specialist multidisciplinary team. Treatment is staging and cytoreductive surgery with platinum-based chemotherapy.",
    advanced:
      "CA125 is neither sensitive in early disease nor specific: it rises with endometriosis, menstruation, pelvic infection, liver disease, heart failure and any peritoneal irritation, and mucinous tumours may not raise it. The histological types are distinct diseases with different origins (tubal epithelium for high-grade serous, endometriosis for clear cell and endometrioid), which is why a single screening test has not reduced mortality. Homologous recombination deficiency, including BRCA variants, predicts platinum sensitivity and benefit from PARP inhibitor maintenance.",
  },
  normal: {
    beginner: "The ovaries release an egg each month and make hormones. Each release breaks and repairs the ovary's surface. The fallopian tube catches the egg.",
    student:
      "The ovary has surface epithelium, germ cells and hormone-producing stroma, each of which can give rise to tumours. The ovaries and tubal fimbriae lie free in the peritoneal cavity, and peritoneal fluid circulates up the paracolic gutters to the diaphragm and omentum.",
    advanced: "Homologous recombination repairs double-strand DNA breaks; BRCA1 and BRCA2 are essential to it, and cells lacking them depend on other repair pathways.",
  },
  keyPoints: [
    "Persistent bloating, early satiety, pelvic or abdominal pain, urinary urgency or frequency, especially over 50: test CA125.",
    "CA125 at or above the age-specific threshold (from 24 to 35 IU/mL by age band): ultrasound of abdomen and pelvis.",
    "Ascites or a pelvic or abdominal mass on examination: urgent suspected cancer referral without waiting for tests.",
    "RMI = ultrasound score x menopausal status x CA125; 250 or more needs the specialist team.",
    "New irritable bowel symptoms after 50 should prompt CA125.",
    "Under 40 with a complex mass: also measure alpha-fetoprotein, hCG and LDH for germ cell tumours.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Age, many ovulations, BRCA or Lynch variants",
      why: {
        beginner: "More years and more egg releases mean more chances for cell damage. Some families carry a faulty repair gene.",
        student: "Risk rises with age and lifetime ovulations. BRCA1, BRCA2 and mismatch repair variants impair DNA repair. Endometriosis predisposes to clear cell and endometrioid types. Suppressing ovulation (combined pill, pregnancy, breastfeeding) lowers risk.",
      },
      claims: ["GYN-OVCA-010"],
    },
    {
      id: "transform",
      kind: "process",
      label: "Malignant change in tubal or ovarian epithelium",
      from: [{ id: "risk", verb: "allow mutations to accumulate, causing", type: "causes" }],
      why: {
        beginner: "Damaged cells on the ovary or the end of the tube start to grow without control.",
        student: "High-grade serous carcinoma usually carries a TP53 mutation and often begins as a precursor lesion in the tubal fimbria before involving the ovary.",
      },
      claims: ["GYN-OVCA-010"],
    },
    {
      id: "seeding",
      kind: "process",
      label: "Cells shed and seed the peritoneum and omentum",
      from: [{ id: "transform", verb: "has no capsule to contain it, so", type: "causes" }],
      predict: "The ovary sits free in the peritoneal cavity. Where will loose tumour cells go first?",
      why: {
        beginner: "Cancer cells float off into the tummy cavity and settle on its lining.",
        student: "Transcoelomic spread follows peritoneal fluid to the pouch of Douglas, paracolic gutters, diaphragm and omentum; lymphatic spread goes to pelvic and para-aortic nodes. This is why most women present at stage III.",
      },
      claims: ["GYN-OVCA-010"],
    },
    {
      id: "ascites",
      kind: "sign",
      label: "Ascites and a pelvic or abdominal mass",
      from: [{ id: "seeding", verb: "blocks lymphatics and leaks protein-rich fluid, producing", type: "causes" }],
      why: {
        beginner: "The irritated lining makes fluid that it cannot drain, and the tummy swells.",
        student: "Peritoneal deposits raise vascular permeability and obstruct diaphragmatic lymphatics. An omental cake may be palpable; a fixed, irregular adnexal mass may be felt.",
      },
      claims: ["GYN-OVCA-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Persistent bloating, early satiety, pain, urinary frequency",
      from: [
        { id: "ascites", verb: "distends the abdomen and compresses stomach and bladder, causing", type: "causes" },
        { id: "transform", verb: "as the mass grows causes", type: "causes" },
      ],
      why: {
        beginner: "Fluid and tumour take up room, so she feels bloated and full and the bladder is squeezed.",
        student: "Symptoms are persistent and frequent rather than intermittent, and are easily mistaken for bowel or bladder disorders.",
      },
      claims: ["GYN-OVCA-010"],
    },
    {
      id: "ca125",
      kind: "lab",
      label: "Raised CA125 and a complex mass on ultrasound",
      from: [{ id: "seeding", verb: "releases a glycoprotein from tumour and inflamed peritoneum, shown by", type: "reveals" }],
      why: {
        beginner: "A blood marker rises and a scan shows a lump that is not a simple fluid-filled cyst.",
        student: "CA125 is made by coelomic epithelium. Ultrasound features of malignancy: multilocular cyst, solid areas, bilateral lesions, ascites and metastases.",
      },
      claims: ["GYN-OVCA-010"],
    },
    {
      id: "obstruction",
      kind: "complication",
      label: "Bowel obstruction",
      from: [{ id: "seeding", verb: "coats and tethers bowel, leading to", type: "risk" }],
      why: {
        beginner: "Tumour on the bowel surface can stick loops together and block them.",
        student: "Serosal deposits and mesenteric infiltration cause subacute, often multilevel, obstruction; it is a common mode of late deterioration.",
      },
      claims: ["GYN-OVCA-010"],
    },
    {
      id: "effusion",
      kind: "complication",
      label: "Malignant pleural effusion and venous thromboembolism",
      from: [{ id: "seeding", verb: "crosses the diaphragm and activates clotting, leading to", type: "risk" }],
      why: {
        beginner: "Fluid can collect around the lung, and cancer makes blood clot more easily.",
        student: "Pleural effusion with positive cytology is stage IV disease. Pelvic masses and tumour procoagulants make deep vein thrombosis and pulmonary embolism common.",
      },
      claims: ["GYN-OVCA-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["High-grade serous (commonest)", "Endometrioid", "Clear cell", "Mucinous", "Germ cell (young women)", "Sex cord-stromal", "Krukenberg (metastasis from stomach or bowel)"] },
    { label: "Raises risk", items: ["Increasing age", "BRCA1 or BRCA2", "Lynch syndrome", "Nulliparity", "Early menarche, late menopause", "Endometriosis"] },
    { label: "Lowers risk", items: ["Combined oral contraceptive", "Pregnancy", "Breastfeeding", "Risk-reducing salpingo-oophorectomy"] },
    { label: "Symptoms", items: ["Persistent bloating", "Early satiety", "Pelvic or abdominal pain", "Urinary urgency or frequency", "Weight loss", "Change in bowel habit"] },
    { label: "FIGO stage", items: ["I: confined to ovaries or tubes", "II: pelvic spread", "III: peritoneum beyond pelvis or nodes", "IV: distant metastases"] },
    { label: "Treatment", items: ["Staging and cytoreductive surgery", "Platinum-based chemotherapy", "PARP inhibitor maintenance", "Palliative care"] },
  ],
  presentation: {
    symptoms: [
      { text: "Persistent abdominal distension or bloating", node: "symptoms", presents: ["abdominal-distension"] },
      { text: "Feeling full quickly or loss of appetite", node: "symptoms", presents: ["appetite-change"] },
      { text: "Pelvic or abdominal pain", node: "symptoms", presents: ["pelvic-pain", "abdominal-pain"] },
      { text: "Urinary urgency or frequency", node: "symptoms", presents: ["urinary-symptoms"] },
      { text: "Weight loss, fatigue, change in bowel habit", node: "seeding", presents: ["weight-loss", "bowel-habit-change"] },
    ],
    signs: [
      { text: "Pelvic or abdominal mass", node: "ascites", presents: ["pelvic-mass", "abdominal-mass"] },
      { text: "Ascites (shifting dullness)", node: "ascites" },
      { text: "Pleural effusion, usually right-sided", node: "effusion", presents: ["pleural-effusion-presentation"] },
    ],
    labs: [
      { text: "CA125 at or above the age-specific threshold", node: "ca125", claims: ["GYN-OVCA-002"] },
      { text: "Complex adnexal mass, ascites or omental deposits on imaging", node: "ca125" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Serum CA125",
        shows: {
          beginner: "A blood marker that is often raised in ovarian cancer, though other conditions raise it too.",
          student: "Measure in primary care for persistent or frequent suggestive symptoms from age 40. Ultrasound follows if it reaches the threshold for age: 35 IU/mL at 40 to 49, 31 at 50 to 59, 24 at 60 to 69, 25 at 70 to 79 and 31 at 80 and over. Under 40, do not rely on CA125 alone: consider ultrasound directly. A normal result with persisting symptoms needs reassessment.",
        },
        node: "ca125",
        claims: ["GYN-OVCA-001", "GYN-OVCA-002", "GYN-OVCA-020"],
      },
      { test: "Ultrasound of abdomen and pelvis", shows: "Characterises the mass (multilocular, solid areas, bilateral), ascites and metastases, giving the ultrasound score for the RMI.", node: "ca125", claims: ["GYN-OVCA-001"] },
    ],
    confirmatory: [
      { test: "Risk of malignancy index", shows: "Ultrasound score multiplied by menopausal status and CA125; 250 or more is referred to the specialist gynaecological cancer team.", node: "ca125", claims: ["GYN-OVCA-001"] },
      { test: "CT of chest, abdomen and pelvis", shows: "Extent of peritoneal, nodal and distant disease, to stage and to plan surgery.", node: "seeding", claims: ["GYN-OVCA-001"] },
      { test: "Alpha-fetoprotein, beta-hCG and LDH in women under 40", shows: "Markers of germ cell tumours.", node: "transform", claims: ["GYN-OVCA-001"] },
    ],
    definitive: [
      { test: "Histology from surgery or image-guided biopsy; cytology of ascitic or pleural fluid", shows: "Tissue diagnosis and type are required before chemotherapy; staging is surgical and pathological.", node: "transform", claims: ["GYN-OVCA-001"] },
      { test: "Germline and tumour BRCA testing", shows: "Guides maintenance treatment and identifies relatives at risk.", node: "risk", claims: ["GYN-OVCA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Urgent suspected cancer referral if examination finds ascites or a pelvic or abdominal mass that is not obviously fibroids", claims: ["GYN-OVCA-002", "GYN-OVCA-020"] },
      { action: "Relieve symptoms: drain tense ascites or a pleural effusion, treat pain and nausea, and assess thromboembolic risk", claims: ["GYN-OVCA-020"] },
    ],
    firstLine: [
      { action: "Specialist multidisciplinary team plans treatment by stage, fitness and histology", claims: ["GYN-OVCA-001", "GYN-OVCA-020"] },
      { action: "Staging and cytoreductive surgery: hysterectomy, bilateral salpingo-oophorectomy, omentectomy and removal of all visible disease", claims: ["GYN-OVCA-001"] },
      { action: "Platinum-based chemotherapy (carboplatin, usually with paclitaxel) after surgery, or before it when primary surgery cannot clear the disease", claims: ["GYN-OVCA-001"] },
    ],
    definitive: [
      { action: "Maintenance treatment in advanced disease that responds to platinum, for example a PARP inhibitor, guided by BRCA and homologous recombination status", claims: ["GYN-OVCA-001", "GYN-OVCA-020"] },
      { action: "Fertility-sparing surgery may be possible for early-stage disease and germ cell tumours in young women", claims: ["GYN-OVCA-020"] },
    ],
    escalation: [
      { action: "Relapse: further chemotherapy chosen by the platinum-free interval; early palliative care involvement", claims: ["GYN-OVCA-020"] },
      { action: "Malignant bowel obstruction: specialist assessment for surgery or medical management with antiemetics, antisecretory medicines and analgesia", claims: ["GYN-OVCA-020"] },
      { action: "Genetic counselling for carriers; risk-reducing salpingo-oophorectomy for those at high inherited risk once their family is complete", claims: ["GYN-OVCA-020"] },
    ],
  },
  reasoning: [
    { answer: "The ovary and tubal fimbriae sit free in the peritoneal cavity; the surface is repaired after each ovulation." },
    { answer: "Mutations accumulate in tubal or ovarian epithelium, faster with more ovulations or faulty DNA repair, and a carcinoma forms." },
    { answer: "With no capsule, cells seed the peritoneum and omentum early, causing ascites, bulky deposits, bowel obstruction and effusions." },
    { answer: "An older woman with persistent bloating, early satiety, abdominal or pelvic pain and urinary frequency; later a mass and ascites." },
    { answer: "Irritable bowel syndrome, benign ovarian cyst, fibroids, bowel cancer, cirrhosis or heart failure causing ascites, peritoneal tuberculosis." },
    { answer: "Ascites, a mass, weight loss, bowel obstruction, or breathlessness from effusion or pulmonary embolism." },
    { answer: "Suspect on symptoms, triage with CA125 and ultrasound, stage with CT, then remove all visible tumour and give platinum chemotherapy." },
    { answer: "Age under 40 (germ cell markers, fertility-sparing surgery), BRCA status (maintenance, family testing), and fitness or disease extent (chemotherapy first)." },
  ],
  twist: {
    change: "The patient with a complex ovarian mass is 19, and her alpha-fetoprotein is markedly raised with a normal CA125.",
    consequence: "A germ cell tumour is likely rather than epithelial cancer. These are highly chemosensitive, so treatment aims to preserve the uterus and the other ovary.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why most women with ovarian cancer present with abdominal rather than pelvic symptoms and at an advanced stage.",
      prompt: "Think about where the ovary sits and how peritoneal fluid moves.",
      keyPoints: ["No anatomical barrier around the ovary and tube", "Transcoelomic seeding of peritoneum and omentum", "Ascites from permeability and blocked lymphatics", "Symptoms are vague and attributed to bowel or bladder"],
      model: "The ovary and tubal fimbriae lie free in the peritoneal cavity, so tumour cells shed early and follow peritoneal fluid to the omentum, gutters and diaphragm. Deposits cause ascites and bulk, producing bloating, early satiety and urinary frequency, which are non-specific and delay diagnosis until stage III.",
      rule: "Ovarian cancer spreads across the peritoneum first.",
    },
    q2: {
      kind: "recognition",
      stem: "A 57-year-old sees her GP with six weeks of bloating on most days and new urinary frequency. Urinalysis is normal. Abdominal examination is normal.",
      prompt: "What should the GP arrange first?",
      keyPoints: ["Persistent, frequent symptoms over 50", "Serum CA125", "Ultrasound if at or above the threshold for age", "Reassess if normal but symptoms persist"],
      model: "Measure serum CA125. If it is at or above the threshold for her age (35 IU/mL at 40 to 49, 31 IU/mL at 50 to 59), arrange an ultrasound of the abdomen and pelvis; if the scan suggests cancer, refer urgently.",
      answerLabel: "Serum CA125",
      rule: "Persistent bloating over 50: CA125.",
    },
    q3: {
      kind: "management",
      stem: "A 66-year-old with three months of abdominal swelling has shifting dullness and a firm, fixed mass arising from the pelvis.",
      lead: "What is the most appropriate next step in primary care?",
      options: [
        { text: "Urgent suspected cancer referral to gynaecology", why: "Correct. Ascites or a mass on examination is referred directly." },
        { text: "Measure CA125 and review in two weeks", why: "Testing first delays referral when signs are already present.", errorType: "sequencing" },
        { text: "Trial of an antispasmodic for irritable bowel syndrome", why: "New symptoms at this age with signs are not irritable bowel syndrome.", errorType: "discrimination" },
        { text: "Routine pelvic ultrasound", why: "Routine imaging delays assessment of likely cancer.", errorType: "sequencing" },
        { text: "Start a diuretic for the ascites", why: "Does not address the cause.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Physical signs bypass the CA125 then ultrasound sequence.",
      rule: "Mass or ascites: refer now.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A postmenopausal woman has a CA125 of 90 IU/mL. Ultrasound shows a multilocular cyst with solid areas and ascites (ultrasound score 3). Postmenopausal status scores 3.",
      lead: "What is her risk of malignancy index and what follows?",
      options: [
        { text: "810; refer to the specialist multidisciplinary team", why: "Correct. 3 x 3 x 90 = 810, well above 250." },
        { text: "96; repeat the scan in four months", why: "The components are multiplied, not added.", errorType: "reading" },
        { text: "270; manage in a general gynaecology clinic", why: "Miscalculated, and 250 or more goes to the specialist team anyway.", errorType: "threshold" },
        { text: "810; start chemotherapy before any further tests", why: "Staging and a tissue diagnosis come first.", errorType: "sequencing" },
        { text: "90; reassure because it is under 250", why: "CA125 alone is not the index.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "RMI I multiplies the ultrasound score (0, 1 or 3), menopausal status (1 or 3) and CA125.",
      rule: "RMI = U x M x CA125; 250 or more is high risk.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 34-year-old with painful periods and deep dyspareunia has a CA125 of 68 IU/mL. Ultrasound shows a 4 cm unilocular cyst with ground-glass contents and no solid areas or ascites.",
      lead: "What is the most likely cause of the raised CA125?",
      options: [
        { text: "Endometriosis with an endometrioma", why: "Correct. Endometriosis commonly raises CA125 in premenopausal women; the scan is typical." },
        { text: "High-grade serous ovarian cancer", why: "Unlikely at 34 with a unilocular cyst and no solid areas.", errorType: "discrimination" },
        { text: "Dermoid cyst", why: "Shows fat and calcification, and does not usually raise CA125.", errorType: "discrimination" },
        { text: "Krukenberg tumour", why: "Bilateral solid masses with a gastrointestinal primary.", errorType: "knowledge" },
        { text: "Laboratory error", why: "A benign cause explains the result.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "CA125 is non-specific, particularly before the menopause.",
      rule: "CA125 rises with any peritoneal irritation.",
    },
  },
  levels: {
    "Age, many ovulations, BRCA or Lynch variants": { beginner: "Age, many egg releases, family genes" },
    "Malignant change in tubal or ovarian epithelium": { beginner: "Cells on the tube or ovary turn cancerous" },
    "Cells shed and seed the peritoneum and omentum": { beginner: "Cancer cells spread across the tummy lining" },
    "Ascites and a pelvic or abdominal mass": { beginner: "Fluid in the tummy and a lump" },
    "Persistent bloating, early satiety, pain, urinary frequency": { beginner: "Bloating, feeling full, pain, passing urine often" },
    "Raised CA125 and a complex mass on ultrasound": { beginner: "A raised blood marker and a lump on the scan" },
    "Bowel obstruction": { beginner: "Blocked bowel" },
    "Malignant pleural effusion and venous thromboembolism": { beginner: "Fluid around the lung and blood clots" },
  },
  enquiry: {
    opening: "A cancer with a blood marker and a visible mass on ultrasound looks ideal for screening, yet screening the general population is not offered.",
    questions: [
      {
        question: "Why has screening with CA125 and ultrasound not been shown to save lives?",
        status: "established",
        answer: {
          beginner: "The fast-growing type spreads before the blood test or scan can pick it up, and the tests also flag many harmless cysts, which leads to unnecessary operations.",
          student: "High-grade serous cancer often starts in the fallopian tube and seeds the peritoneum while the primary is tiny, so there is little time in which it is detectable but still confined. CA125 is insensitive for early disease and non-specific, so false positives lead to surgery with its own harms. Large screening trials found earlier-stage detection in some analyses but no reduction in deaths.",
          advanced: "Screening works best for cancers with a long preclinical phase and a treatable precursor. High-grade serous disease has neither accessible to current tests. Interest has moved to prevention (opportunistic salpingectomy, risk-reducing surgery in carriers) and to symptom-triggered testing; whether better markers could find the tubal precursor is not known.",
        },
        discriminate: "If stage shift without a mortality benefit reflects detection of slower tumours, then deaths should be dominated by cancers that were not screen-detected.",
        limits: "Trial results apply to average-risk postmenopausal women; surveillance in high-risk carriers who decline surgery is a separate question.",
        claims: ["GYN-OVCA-010"],
      },
    ],
  },
  sources: [S.ng12, S.cg122, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYN-OVCA-010", text: "Histological types and their origins, risk and protective factors, transcoelomic spread, mechanisms of ascites and symptoms, sources of CA125 and its non-specificity, complications including bowel obstruction, effusion and thromboembolism, FIGO staging in outline, and why population screening has not reduced mortality. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYN-OVCA-001", text: "NICE CG122: CA125 in secondary care if not already done, with AFP and beta-hCG under 40; ultrasound of abdomen and pelvis first; risk of malignancy index I with referral to the specialist team at 250 or more; CT abdomen and pelvis (thorax if indicated) if ovarian cancer is suggested; no routine MRI; tissue diagnosis (image-guided biopsy histology preferred) before chemotherapy except in exceptional cases. Apparent stage 1: retroperitoneal node assessment but not systematic lymphadenectomy; no adjuvant chemotherapy for optimally staged low-risk stage 1, 6 cycles of carboplatin for high-risk stage 1. Surgery aims for complete resection of macroscopic disease; first-line paclitaxel with platinum or platinum alone; PARP inhibitor maintenance (niraparib, olaparib, rucaparib) after response in advanced high-grade disease per technology appraisals.", source: "nice-cg122", locator: "Recommendations 1.2.1.1, 1.2.1.2, 1.2.2.1, 1.2.3.1 to 1.2.3.3, 1.2.4.1 to 1.2.4.3, 1.4.1.1, 1.4.1.2, 1.4.2.1, 1.4.2.2, 1.5.1.1, 1.5.3.1, 1.5.4.1 to 1.5.4.4", review: "unreviewed" },
    { id: "GYN-OVCA-002", text: "NICE NG12 (updated April 2026): refer on the suspected cancer pathway if examination finds ascites or a pelvic or abdominal mass that is not obviously fibroids. For persistent or frequent (especially more than 12 times a month) bloating, early satiety or loss of appetite, pelvic or abdominal pain, or urinary urgency or frequency, and for new irritable bowel symptoms at 50 or over: at 40 or over measure CA125 and arrange urgent ultrasound if it reaches the age-specific threshold (35 IU/mL at 40 to 49, 31 at 50 to 59, 24 at 60 to 69, 25 at 70 to 79, 31 at 80 and over); at 39 or under do not use CA125 alone and consider urgent ultrasound. Refer if ultrasound suggests cancer; otherwise look for other causes and safety-net.", source: "nice-ng12", locator: "Recommendations 1.5.1 to 1.5.11 and table 1", review: "unreviewed" },
    { id: "GYN-OVCA-020", text: "Symptom relief; BRCA testing; fertility-sparing surgery; relapse; bowel obstruction; risk-reducing surgery. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
