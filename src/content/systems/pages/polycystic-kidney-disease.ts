import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Polycystic kidney disease, centred on the autosomal dominant form. Teaching draft, not clinically reviewed.
 * No UK guideline was read for this page: investigation and management are general UK teaching and flagged unchecked.
 */
export const polycysticKidneyDisease: TopicPage = {
  slug: "polycystic-kidney-disease",
  vignette: {
    text:
      "A 38-year-old teacher attends with two days of aching in her left loin and pink urine after a spin class. Her blood pressure is 162/98 mmHg on repeated readings. Both flanks feel full, and on deep palpation there are irregular masses that can be balloted. Her father started dialysis in his fifties and his brother died suddenly of a brain haemorrhage at 46.",
    question: "What single process links her blood pressure, the loin masses, her father's kidney failure and her uncle's death?",
    reveal:
      "Autosomal dominant polycystic kidney disease. A mutation in a polycystin gene lets fluid-filled cysts grow from the tubules of both kidneys over decades. The cysts enlarge the kidneys, compress vessels and switch on renin, bleed or become infected, and eventually crowd out working tissue. The same protein defect weakens arterial walls, hence intracranial berry aneurysms. Ultrasound confirms the diagnosis; blood pressure control is the mainstay of treatment and relatives are offered counselling and screening.",
  },
  summary: {
    beginner:
      "Polycystic kidney disease is an inherited condition in which many fluid-filled sacs grow in both kidneys. Over many years they make the kidneys large and gradually stop them working. It causes high blood pressure, loin pain and blood in the urine, and many people need dialysis or a transplant in later adult life. It runs in families, so relatives may want to be checked.",
    student:
      "Autosomal dominant polycystic kidney disease (ADPKD) is the commonest inherited kidney disease: mutations in PKD1 (chromosome 16, most cases, earlier kidney failure) or PKD2 (chromosome 4, milder). Features are hypertension, loin pain, haematuria, urinary tract and cyst infection, stones, bilateral ballotable kidneys and progressive chronic kidney disease (CKD). Extrarenal features: liver cysts, intracranial berry aneurysms and subarachnoid haemorrhage, mitral valve prolapse, diverticular disease and hernias. Diagnosis is by ultrasound with age-related cyst criteria in someone with a family history. Management: blood pressure control with an ACE inhibitor or angiotensin receptor blocker, tolvaptan for selected people with rapidly progressing disease, treatment of complications, and renal replacement therapy. Autosomal recessive disease (ARPKD) is rare and presents in the fetus or infant with large echogenic kidneys, oligohydramnios and congenital hepatic fibrosis.",
    advanced:
      "Polycystin-1 and polycystin-2 sit on the primary cilium; loss of function lowers intracellular calcium and raises cyclic AMP, driving proliferation and chloride-led fluid secretion. Cysts are focal although every cell carries the germline mutation, explained by a 'second hit' or by polycystin dosage falling below a threshold. Glomerular filtration rate stays normal for decades through hyperfiltration while total kidney volume rises, so creatinine is a late marker and kidney volume is the better guide to prognosis.",
  },
  normal: {
    beginner:
      "Each kidney contains about a million tiny tubes that carry filtered fluid and adjust it into urine. The tubes keep a steady narrow width throughout life.",
    student:
      "Tubular epithelial cells carry a primary cilium that senses flow. Signals from the polycystin complex keep cell division and orientation in check so that tubule diameter is maintained, and net transport is reabsorption of fluid, not secretion.",
    advanced:
      "Vasopressin acting on V2 receptors raises cyclic AMP in the collecting duct; in normal cells this drives water reabsorption without stimulating proliferation.",
  },
  keyPoints: [
    "Autosomal dominant: each child of an affected parent has a 1 in 2 chance.",
    "PKD1 on chromosome 16 is commoner and more severe than PKD2 on chromosome 4.",
    "Hypertension often appears before renal function falls.",
    "Extrarenal: liver cysts, berry aneurysms, mitral valve prolapse.",
    "Diagnosis is by ultrasound; sudden severe headache needs urgent assessment for subarachnoid haemorrhage.",
  ],
  mechanism: [
    {
      id: "gene",
      kind: "trigger",
      label: "Inherited PKD1 or PKD2 mutation",
      why: {
        beginner: "A faulty gene is passed on from one parent, or occasionally arises new.",
        student: "Autosomal dominant inheritance with high penetrance; a minority have no family history because of a new mutation or undiagnosed relatives.",
      },
      claims: ["KID-PKD-010"],
    },
    {
      id: "cilia",
      kind: "process",
      label: "Defective polycystin signalling in tubular cells",
      from: [{ id: "gene", verb: "disrupts", type: "causes" }],
      why: {
        beginner: "The tube cells lose a sensor that tells them when to stop growing.",
        student: "Loss of polycystin function at the primary cilium lowers intracellular calcium and raises cyclic AMP.",
      },
      claims: ["KID-PKD-010"],
    },
    {
      id: "cysts",
      kind: "process",
      label: "Cysts form and enlarge in both kidneys",
      from: [{ id: "cilia", verb: "drives proliferation and fluid secretion, so", type: "causes" }],
      predict: "The kidneys are enlarging but creatinine stays normal for years. How can that be?",
      why: {
        beginner: "Cells multiply and pump fluid into pouches that bud off the tubes and slowly grow.",
        student: "Cysts arise from any nephron segment, detach from the tubule and expand by epithelial proliferation and chloride-driven secretion. Remaining nephrons hyperfilter, masking loss of function.",
      },
      claims: ["KID-PKD-010"],
    },
    {
      id: "masses",
      kind: "sign",
      label: "Bilateral ballotable kidneys",
      from: [{ id: "cysts", verb: "enlarge the kidneys, felt as", type: "causes" }],
      why: "Large, irregular kidneys can be felt in both flanks and may cause abdominal fullness; an enlarged cystic liver may be palpable too.",
      claims: ["KID-PKD-010"],
    },
    {
      id: "htn",
      kind: "sign",
      label: "Hypertension",
      from: [{ id: "cysts", verb: "compress vessels and activate renin, causing", type: "causes" }],
      why: {
        beginner: "The cysts squeeze nearby blood vessels. The kidney reads this as low blood flow and raises the blood pressure.",
        student: "Local ischaemia from cyst expansion activates the renin-angiotensin system; hypertension is early, accelerates loss of function and adds cardiovascular risk.",
      },
      claims: ["KID-PKD-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Loin pain and haematuria",
      from: [{ id: "cysts", verb: "bleed, become infected or stretch the capsule, causing", type: "causes" }],
      why: "Acute pain follows cyst haemorrhage, infection or a stone; chronic ache reflects kidney size. Bleeding into a cyst that communicates with the collecting system gives visible haematuria.",
      claims: ["KID-PKD-010"],
    },
    {
      id: "ckd",
      kind: "lab",
      label: "Falling eGFR",
      from: [
        { id: "cysts", verb: "destroy and replace parenchyma, shown by", type: "reveals" },
        { id: "htn", verb: "accelerates", type: "worsens" },
      ],
      why: {
        beginner: "Blood tests of kidney function stay normal for a long time and then fall as the cysts crowd out healthy tissue.",
        student: "Compression, fibrosis and loss of nephrons eventually outstrip compensatory hyperfiltration. Estimated glomerular filtration rate (eGFR) then declines steadily.",
      },
      claims: ["KID-PKD-010"],
    },
    {
      id: "eskd",
      kind: "complication",
      label: "End-stage kidney disease",
      from: [{ id: "ckd", verb: "progresses to", type: "risk" }],
      why: "Many people with PKD1 mutations reach kidney failure in middle age, later with PKD2. Anaemia is often milder than in other causes of CKD because cyst walls produce erythropoietin.",
      claims: ["KID-PKD-010"],
    },
    {
      id: "aneurysm",
      kind: "complication",
      label: "Intracranial aneurysm and subarachnoid haemorrhage",
      from: [{ id: "gene", verb: "weakens arterial walls, risking", type: "risk" }],
      why: "Polycystins are expressed in vascular smooth muscle. Berry aneurysms cluster in families, and hypertension adds to the risk of rupture.",
      claims: ["KID-PKD-010"],
    },
  ],
  mindMap: [
    { label: "Genetics", items: ["PKD1, chromosome 16", "PKD2, chromosome 4", "Autosomal dominant", "ARPKD: PKHD1, recessive, infancy"] },
    { label: "Renal features", items: ["Hypertension", "Loin pain", "Haematuria", "Cyst infection", "Stones", "Chronic kidney disease"] },
    { label: "Extrarenal features", items: ["Liver cysts", "Berry aneurysms", "Mitral valve prolapse", "Diverticular disease", "Hernias"] },
    { label: "Management", items: ["Blood pressure control", "Tolvaptan in selected patients", "Treat infection and pain", "Dialysis or transplant", "Family counselling"] },
  ],
  presentation: {
    symptoms: [
      { text: "Loin or abdominal pain, acute or a chronic ache", node: "pain", presents: ["loin-pain", "abdominal-pain"], claims: ["KID-PKD-010"] },
      { text: "Visible haematuria, often after exertion or minor trauma", node: "pain", presents: ["haematuria"] },
      { text: "Recurrent urinary tract infection or fever with loin pain", node: "pain", presents: ["urinary-symptoms", "fever"] },
      { text: "No symptoms: found on family screening or incidental imaging", node: "cysts", presents: ["incidental-findings", "family-history-of-possible-genetic-disorder"] },
      { text: "Sudden severe headache", node: "aneurysm", presents: ["headache"] },
    ],
    signs: [
      { text: "Raised blood pressure, often in a young adult", node: "htn", presents: ["high-blood-pressure"] },
      { text: "Bilateral irregular flank masses that are ballotable", node: "masses", presents: ["abdominal-mass"] },
      { text: "Hepatomegaly from liver cysts", node: "masses", presents: ["organomegaly"] },
    ],
    labs: [
      { text: "Raised creatinine and reduced eGFR in later disease", node: "ckd", presents: ["chronic-kidney-disease-presentation"] },
      { text: "Haematuria or mild proteinuria on dipstick", node: "pain", presents: ["abnormal-urinalysis"] },
      { text: "Haemoglobin often better preserved than expected for the eGFR", node: "eskd" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Renal ultrasound",
        shows: {
          beginner: "Shows many fluid-filled sacs in both kidneys, which are larger than normal.",
          student: "First-line test. In someone with a family history, the number of cysts needed for diagnosis rises with age, and a normal scan in a young adult does not fully exclude the disease. Liver cysts support the diagnosis.",
        },
        node: "cysts",
        claims: ["KID-PKD-001", "KID-PKD-020"],
      },
      { test: "Blood pressure, urea and electrolytes with eGFR, urine dipstick and albumin:creatinine ratio", shows: "Baseline for hypertension, renal function and proteinuria; repeated at regular review.", node: "ckd", claims: ["KID-PKD-001", "KID-PKD-020"] },
    ],
    confirmatory: [
      { test: "CT or MRI of the kidneys", shows: "Used when ultrasound is equivocal, to measure total kidney volume as a guide to prognosis, and to look for cyst haemorrhage, infection or stones.", node: "cysts", claims: ["KID-PKD-020"] },
      { test: "MR angiography of the cerebral vessels (selected people)", shows: "Screens for intracranial aneurysm in those with a family history of aneurysm or subarachnoid haemorrhage; not routine for everyone.", node: "aneurysm", claims: ["KID-PKD-020"] },
    ],
    definitive: [
      { test: "Genetic testing for PKD1 and PKD2", shows: "Used when imaging is inconclusive, there is no family history, disease is unusually early or severe, or a younger relative is being assessed as a living kidney donor.", node: "gene", claims: ["KID-PKD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Sudden severe headache: urgent assessment for subarachnoid haemorrhage", claims: ["KID-PKD-020"] },
      { action: "Fever with loin pain: blood and urine cultures and antibiotics that penetrate cysts, chosen with microbiology advice", claims: ["KID-PKD-020"] },
    ],
    firstLine: [
      { action: "Control blood pressure, with an ACE inhibitor or angiotensin receptor blocker as the usual first choice", claims: ["KID-PKD-001", "KID-PKD-020"] },
      { action: "General CKD care: cardiovascular risk reduction, good fluid intake, avoidance of nephrotoxic medicines such as NSAIDs", claims: ["KID-PKD-020"] },
      { action: "Analgesia for cyst pain; visible haematuria from cyst bleeding usually settles with rest and fluids", claims: ["KID-PKD-020"] },
    ],
    definitive: [
      { action: "Tolvaptan (a vasopressin V2 receptor antagonist) is offered by specialists to selected adults with rapidly progressing disease to slow cyst growth; it causes marked polyuria and needs liver function monitoring", claims: ["KID-PKD-020"] },
      { action: "Genetic counselling and an offer of screening to adult first-degree relatives, with discussion of the implications of a positive result", claims: ["KID-PKD-020"] },
    ],
    escalation: [
      { action: "Approaching kidney failure: prepare for dialysis or transplantation, ideally pre-emptive; nephrectomy is occasionally needed for size, recurrent infection or bleeding", claims: ["KID-PKD-020"] },
    ],
  },
  reasoning: [
    { answer: "Tubular cells sense flow through their cilia and keep tubule diameter constant; the kidney regulates blood pressure and volume." },
    { answer: "A polycystin mutation lets tubular cells proliferate and secrete fluid, forming cysts that enlarge throughout life." },
    { answer: "Cysts activate renin, bleed, become infected and replace nephrons; the same defect affects the liver and arterial walls." },
    { answer: "A young or middle-aged adult with hypertension, loin pain or haematuria, palpable kidneys and a family history of kidney failure." },
    { answer: "Multiple simple cysts of ageing, acquired cystic disease in long-term dialysis, tuberous sclerosis, von Hippel-Lindau disease, bilateral hydronephrosis and renal tumours." },
    { answer: "Thunderclap headache, fever with loin pain suggesting cyst infection, heavy haematuria and rapidly falling renal function." },
    { answer: "Nothing removes the cysts, so slow the damage by controlling blood pressure, consider tolvaptan for rapid progressors, treat complications and plan renal replacement early." },
    { answer: "Rapid growth in kidney volume or fall in eGFR, a family history of aneurysm, and approaching kidney failure each change the investigations and treatment offered." },
  ],
  twist: {
    change: "A newborn, whose pregnancy was complicated by very little amniotic fluid, has huge smooth kidneys filling the abdomen and struggles to breathe. Both parents are well.",
    consequence: "This is autosomal recessive polycystic kidney disease. The kidneys failed to produce urine before birth, so the lungs did not develop properly, and the immediate problem is respiratory. Survivors develop kidney failure and congenital hepatic fibrosis in childhood; each further pregnancy carries a 1 in 4 risk.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why hypertension develops in autosomal dominant polycystic kidney disease while the eGFR is still normal.",
      prompt: "What do expanding cysts do to the tissue around them?",
      keyPoints: ["Cysts compress intrarenal vessels", "Local ischaemia stimulates renin release", "Angiotensin II and aldosterone raise blood pressure", "Hyperfiltration keeps eGFR normal meanwhile", "Hypertension then accelerates nephron loss"],
      model: "Expanding cysts compress neighbouring vessels and make patches of the kidney ischaemic. Those areas release renin, and angiotensin II and aldosterone raise blood pressure by vasoconstriction and sodium retention. Surviving nephrons hyperfilter, so the eGFR remains normal for years even though the kidney is structurally abnormal. The raised pressure then speeds up nephron loss.",
      rule: "Blood pressure rises before creatinine does.",
    },
    q2: {
      kind: "recognition",
      stem: "A 44-year-old man with known polycystic kidneys develops the worst headache of his life while lifting a box, followed by vomiting and neck stiffness.",
      prompt: "What has happened and what is the first investigation?",
      keyPoints: ["Thunderclap onset", "Berry aneurysm associated with ADPKD", "Subarachnoid haemorrhage", "Urgent non-contrast CT head", "Neurosurgical referral"],
      model: "Subarachnoid haemorrhage from a ruptured intracranial berry aneurysm, a recognised extrarenal feature. He needs an urgent non-contrast CT of the head and neurosurgical input.",
      answerLabel: "Subarachnoid haemorrhage",
      rule: "Polycystic kidneys plus thunderclap headache: aneurysm.",
    },
    q3: {
      kind: "investigation",
      stem: "A 30-year-old woman asks to be tested because her mother has autosomal dominant polycystic kidney disease. She is well with normal blood pressure.",
      lead: "After counselling, which is the most appropriate first test?",
      options: [
        { text: "Renal ultrasound", why: "Correct. It is non-invasive and interpreted with age-related criteria." },
        { text: "Renal biopsy", why: "No role in diagnosis and risks bleeding.", errorType: "knowledge" },
        { text: "Serum creatinine alone", why: "Stays normal for decades despite cysts.", errorType: "mechanism" },
        { text: "Intravenous urogram", why: "Superseded and insensitive for small cysts.", errorType: "knowledge" },
        { text: "MR angiography of the brain", why: "Looks for aneurysms in selected people who already have the diagnosis.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Ultrasound is the standard screening test; genetic testing is kept for uncertain cases.",
      rule: "Screen relatives with ultrasound.",
    },
    q4: {
      kind: "management",
      stem: "A 35-year-old man with autosomal dominant polycystic kidney disease has a clinic blood pressure of 158/96 mmHg, confirmed on home readings. His eGFR is normal.",
      lead: "Which medicine is the most appropriate first choice?",
      options: [
        { text: "An ACE inhibitor", why: "Correct. It targets the renin-driven mechanism and is the usual first choice." },
        { text: "A thiazide-like diuretic", why: "Not the first choice here; it further stimulates renin.", errorType: "mechanism" },
        { text: "An alpha-blocker", why: "A later-line agent.", errorType: "sequencing" },
        { text: "A regular NSAID for the associated loin ache", why: "Nephrotoxic and raises blood pressure.", errorType: "application" },
        { text: "No treatment until the eGFR falls", why: "Early control protects the kidneys and the cardiovascular system.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Hypertension in this disease is renin dependent, and control slows cardiovascular and renal harm.",
      rule: "Block renin-angiotensin first.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 72-year-old man has an ultrasound for prostate symptoms. It shows two thin-walled cysts in the right kidney and one in the left. The kidneys are of normal size, his blood pressure and eGFR are normal and there is no family history of kidney disease.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Simple renal cysts", why: "Correct. A few simple cysts are common with age and need no action." },
        { text: "Autosomal dominant polycystic kidney disease", why: "By this age the kidneys would be enlarged with many cysts.", errorType: "threshold" },
        { text: "Autosomal recessive polycystic kidney disease", why: "Presents in infancy or childhood.", errorType: "knowledge" },
        { text: "Renal cell carcinoma", why: "Suggested by solid or complex lesions, not thin-walled cysts.", errorType: "discrimination" },
        { text: "Acquired cystic kidney disease", why: "Occurs in small kidneys after years of dialysis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Number of cysts, kidney size, age and family history separate simple cysts from inherited disease.",
      rule: "A few cysts in an older adult are usually simple.",
    },
  },
  levels: {
    "Inherited PKD1 or PKD2 mutation": { beginner: "A faulty gene from a parent" },
    "Defective polycystin signalling in tubular cells": { beginner: "Kidney tube cells lose their growth control" },
    "Cysts form and enlarge in both kidneys": { beginner: "Fluid-filled sacs grow in both kidneys" },
    "Bilateral ballotable kidneys": { beginner: "Large lumpy kidneys can be felt" },
    "Hypertension": { beginner: "High blood pressure" },
    "Loin pain and haematuria": { beginner: "Pain in the side and blood in the urine" },
    "Falling eGFR": { beginner: "Kidney function slowly falls" },
    "End-stage kidney disease": { beginner: "The kidneys fail" },
    "Intracranial aneurysm and subarachnoid haemorrhage": { beginner: "A weak brain artery can burst" },
  },
  enquiry: {
    opening: "Every kidney cell carries the mutation, yet only a small fraction of tubules ever form a cyst.",
    questions: [
      {
        question: "Why are the cysts focal when the gene fault is in every cell?",
        status: "emerging",
        answer: {
          beginner: "One faulty copy of the gene is not enough on its own. A cyst seems to start only in a cell where the working copy also fails or falls too low.",
          student: "The two-hit model proposes a somatic mutation in the normal allele of an individual tubular cell, which then expands clonally. A dosage model adds that cysts start when functional polycystin drops below a threshold, which injury or other genetic variation can bring about.",
          advanced: "Cyst epithelia have been shown to be clonal with somatic second hits, but animal models with reduced polycystin dosage also form cysts without complete loss, and the timing of gene inactivation and renal injury both alter severity. The models are complementary.",
        },
        discriminate: "Sequencing single cysts for somatic mutations, compared with measuring polycystin levels in non-cystic tubules from the same kidney, tests the two accounts against each other.",
        limits: "Human tissue comes mostly from end-stage kidneys, and animal models do not reproduce the slow course of the human disease.",
        claims: ["KID-PKD-010"],
      },
    ],
  },
  sources: [S.ng203, S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-PKD-010", text: "Genetics of autosomal dominant and recessive polycystic kidney disease; polycystin and ciliary signalling; cyst formation and growth; mechanism of hypertension; renal and extrarenal clinical features; hyperfiltration and late fall in eGFR; relative preservation of haemoglobin; two-hit and dosage models. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-PKD-001", text: "Renal ultrasound indications; BP targets by ACR (below 140/90 if ACR under 70, below 130/80 if 70 or more); ACE inhibitor or ARB thresholds (diabetes ACR 3 or more; no diabetes ACR 70 or more; hypertension with ACR above 30); potassium and eGFR checks before and 1 to 2 weeks after; potassium above 5.0 do not routinely start, 6.0 stop; accept eGFR fall under 25% or creatinine rise under 30%; no dual RAS blockade; SGLT2 inhibitor criteria; finerenone; antiplatelets for secondary prevention; referral criteria including the Kidney Failure Risk Equation above 5% at 5 years.", source: "nice-ng203", locator: "Recommendations 1.2.5, 1.5.5, 1.6.1 to 1.6.23", review: "unreviewed" },
    { id: "KID-PKD-020", text: "Ultrasound with age-related criteria as the first-line and screening test; CT or MRI and total kidney volume; selective MR angiography for intracranial aneurysm; indications for genetic testing; blood pressure control with ACE inhibitor or ARB; tolvaptan for selected rapidly progressing disease with monitoring; treatment of cyst infection and pain; counselling and screening of relatives; planning renal replacement therapy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
