import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Nephrotic syndrome in children and adults. Teaching draft, not clinically reviewed.
 * No UK guideline was read for this page: investigation and management are general UK teaching and flagged unchecked.
 */
export const nephroticSyndrome: TopicPage = {
  slug: "nephrotic-syndrome",
  vignette: {
    text:
      "A 4-year-old girl has had puffy eyelids every morning for a week; her GP first treated it as an allergy. Now her ankles and tummy are swollen, her urine looks frothy and she has gained weight although she is eating little. Her blood pressure is normal. A urine dipstick shows heavy protein and no blood.",
    question: "Why is she swollen when her heart and liver are healthy, and why is the swelling worst around the eyes in the morning?",
    reveal:
      "Nephrotic syndrome, in a child of this age most likely from minimal change disease. The glomerular filter has become leaky to albumin, so large amounts are lost in the urine, serum albumin falls and the kidney retains salt and water, which settles in loose tissue such as the eyelids overnight. With a typical picture she is treated with oral prednisolone without a biopsy and watched for the main dangers: infection, thrombosis and low circulating volume.",
  },
  summary: {
    beginner:
      "In nephrotic syndrome the kidney's filters leak large amounts of protein into the urine. The blood runs short of protein and the body holds on to salt and water, which causes swelling of the face, legs and tummy and frothy urine. In young children it usually responds well to steroid tablets. Adults need tests, often a kidney biopsy, to find the cause.",
    student:
      "Nephrotic syndrome is the triad of heavy proteinuria (more than about 3.5 g per day in adults), hypoalbuminaemia and oedema, usually with hyperlipidaemia. Causes: minimal change disease (most children), focal segmental glomerulosclerosis (FSGS) and membranous nephropathy (common primary causes in adults), and secondary causes such as diabetes, amyloidosis, lupus, infections, drugs and malignancy. Complications: venous and arterial thrombosis, infection, hyperlipidaemia, acute kidney injury and hypovolaemia. Children with typical features are given a trial of prednisolone; adults usually need a renal biopsy. General measures are salt restriction, loop diuretics, an ACE inhibitor or angiotensin receptor blocker (ARB) to reduce proteinuria, and consideration of a statin and thromboprophylaxis.",
    advanced:
      "The injury is to the podocyte and its slit diaphragm. The classical 'underfill' account (low oncotic pressure, plasma volume contraction, secondary renin-angiotensin activation) fits some children with minimal change disease, but many adults have normal or expanded plasma volume: primary sodium retention in the collecting duct, driven by filtered proteases activating the epithelial sodium channel, is the 'overfill' explanation. Which state a patient is in changes how safely diuretics can be used.",
  },
  normal: {
    beginner:
      "Each kidney filter lets water and small waste molecules through but keeps protein in the blood. Protein in the blood helps to hold water inside the vessels.",
    student:
      "The filtration barrier has three layers: fenestrated endothelium, glomerular basement membrane and podocyte foot processes joined by slit diaphragms. It restricts molecules by size and charge, so albumin is almost entirely retained. Plasma albumin provides most of the oncotic pressure that opposes filtration of fluid out of capillaries.",
    advanced:
      "Nephrin and podocin are key slit-diaphragm proteins; mutations cause congenital and steroid-resistant nephrotic syndrome. The small amount of albumin normally filtered is reabsorbed in the proximal tubule.",
  },
  keyPoints: [
    "Triad: heavy proteinuria, low albumin, oedema.",
    "Children: minimal change disease, treated with prednisolone without biopsy if typical.",
    "Adults: look for a secondary cause and usually biopsy.",
    "Complications: thrombosis, infection, hyperlipidaemia, acute kidney injury.",
    "Periorbital swelling in a child: dip the urine before calling it allergy.",
  ],
  mechanism: [
    {
      id: "podocyte",
      kind: "trigger",
      label: "Podocyte injury (primary or secondary)",
      why: {
        beginner: "The cells that seal the kidney's filters are damaged, by the immune system or by a disease such as diabetes.",
        student: "Minimal change disease and FSGS injure podocytes directly; membranous nephropathy is caused by antibodies against podocyte antigens; diabetes, amyloid and lupus damage the barrier secondarily.",
      },
      claims: ["KID-NEPH-010"],
    },
    {
      id: "leak",
      kind: "process",
      label: "Filtration barrier leaks albumin",
      from: [{ id: "podocyte", verb: "effaces foot processes, so", type: "causes" }],
      why: {
        beginner: "The filter loses its seal and protein pours through.",
        student: "Foot process effacement and loss of slit-diaphragm integrity remove the size and charge barrier to albumin.",
      },
      claims: ["KID-NEPH-010"],
    },
    {
      id: "proteinuria",
      kind: "lab",
      label: "Heavy proteinuria, frothy urine",
      from: [{ id: "leak", verb: "is measured as", type: "reveals" }],
      why: "Urine protein:creatinine ratio is in the nephrotic range. There is typically little or no haematuria, which separates it from nephritic syndrome.",
      claims: ["KID-NEPH-010"],
    },
    {
      id: "albumin",
      kind: "lab",
      label: "Low serum albumin",
      from: [{ id: "leak", verb: "outstrips liver synthesis, causing", type: "causes" }],
      predict: "The liver responds to low albumin by making more of many proteins at once. What happens to lipoproteins?",
      why: {
        beginner: "More protein is lost than the liver can replace, so the level in the blood falls.",
        student: "Urinary loss plus tubular catabolism of filtered albumin exceeds hepatic synthesis.",
      },
      claims: ["KID-NEPH-010"],
    },
    {
      id: "sodium",
      kind: "process",
      label: "Renal sodium and water retention",
      from: [
        { id: "albumin", verb: "lowers oncotic pressure, promoting", type: "causes" },
        { id: "leak", verb: "filtered proteases directly stimulate", type: "worsens" },
      ],
      why: {
        beginner: "The kidneys hold on to salt and water, and with less protein in the blood the fluid moves out into the tissues.",
        student: "Reduced plasma oncotic pressure shifts fluid into the interstitium (underfill, with secondary renin-angiotensin-aldosterone activation), and the collecting duct retains sodium independently of volume (overfill).",
      },
      claims: ["KID-NEPH-010"],
    },
    {
      id: "oedema",
      kind: "sign",
      label: "Periorbital and dependent oedema, ascites",
      from: [{ id: "sodium", verb: "produces", type: "causes" }],
      why: "Fluid collects where tissue is loose (eyelids on waking, scrotum or vulva) and where gravity takes it (ankles, sacrum). Pleural effusions and ascites follow.",
      claims: ["KID-NEPH-010"],
    },
    {
      id: "lipids",
      kind: "lab",
      label: "Raised cholesterol",
      from: [{ id: "albumin", verb: "drives hepatic lipoprotein synthesis, causing", type: "causes" }],
      why: "The liver increases synthesis of lipoproteins along with albumin, and clearance of lipids falls.",
      claims: ["KID-NEPH-010"],
    },
    {
      id: "clot",
      kind: "complication",
      label: "Venous thromboembolism",
      from: [{ id: "leak", verb: "loses antithrombin in urine, risking", type: "risk" }],
      why: {
        beginner: "Proteins that stop blood clotting are lost in the urine, so clots form more easily in the legs, lungs or kidney veins.",
        student: "Urinary loss of antithrombin and raised hepatic synthesis of clotting factors and fibrinogen create a prothrombotic state: deep vein thrombosis, pulmonary embolism and renal vein thrombosis, especially in membranous nephropathy and when albumin is very low.",
      },
      claims: ["KID-NEPH-010"],
    },
    {
      id: "infection",
      kind: "complication",
      label: "Infection",
      from: [{ id: "leak", verb: "loses immunoglobulin and complement, risking", type: "risk" }],
      why: "Loss of IgG and complement factors, oedema fluid and immunosuppressive treatment predispose to pneumococcal peritonitis, cellulitis and sepsis.",
      claims: ["KID-NEPH-010"],
    },
  ],
  mindMap: [
    { label: "Primary causes", items: ["Minimal change disease", "Focal segmental glomerulosclerosis", "Membranous nephropathy"] },
    { label: "Secondary causes", items: ["Diabetic kidney disease", "Amyloidosis", "Lupus nephritis", "Hepatitis B and C, HIV", "Drugs such as NSAIDs", "Malignancy"] },
    { label: "Complications", items: ["Venous thromboembolism", "Infection", "Hyperlipidaemia", "Acute kidney injury", "Hypovolaemia"] },
    { label: "General treatment", items: ["Salt restriction", "Loop diuretic", "ACE inhibitor or ARB", "Statin", "Thromboprophylaxis", "Vaccination"] },
  ],
  presentation: {
    symptoms: [
      { text: "Puffy eyes on waking, swollen ankles and abdomen", node: "oedema", presents: ["facial-periorbital-swelling", "peripheral-oedema-and-ankle-swelling"], claims: ["KID-NEPH-010"] },
      { text: "Frothy urine", node: "proteinuria", presents: ["urinary-symptoms"] },
      { text: "Weight gain, tiredness, poor appetite", node: "sodium", presents: ["weight-gain", "fatigue"] },
      { text: "Breathlessness from pleural effusion or pulmonary embolism", node: "clot", presents: ["breathlessness"] },
    ],
    signs: [
      { text: "Pitting oedema, ascites, scrotal or vulval swelling", node: "oedema", presents: ["abdominal-distension"] },
      { text: "Blood pressure normal or low in a child with minimal change disease; often raised in adults", node: "sodium" },
      { text: "Unilateral leg swelling or loin pain with haematuria suggests thrombosis", node: "clot", presents: ["swollen-limb-s"] },
    ],
    labs: [
      { text: "Protein on dipstick with a nephrotic-range urine protein:creatinine ratio", node: "proteinuria", presents: ["abnormal-urinalysis"] },
      { text: "Low serum albumin", node: "albumin" },
      { text: "Raised cholesterol", node: "lipids" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urine dipstick and urine protein:creatinine ratio",
        shows: {
          beginner: "Shows how much protein is being lost. Little or no blood in the urine fits a nephrotic picture.",
          student: "Confirms and quantifies proteinuria on a spot sample; marked haematuria or red cell casts suggest a nephritic or mixed process.",
        },
        node: "proteinuria",
        claims: ["KID-NEPH-020"],
      },
      { test: "Serum albumin, urea and electrolytes, lipids, full blood count", shows: "Low albumin completes the triad; creatinine may be normal; cholesterol is raised; a high haematocrit suggests intravascular depletion.", node: "albumin", claims: ["KID-NEPH-020"] },
    ],
    confirmatory: [
      { test: "Screen for secondary causes: HbA1c, antinuclear antibody and complement, hepatitis B, hepatitis C and HIV serology, serum and urine electrophoresis with free light chains, anti-phospholipase A2 receptor antibody", shows: "Finds diabetes, lupus, infection, myeloma or amyloid, and antibody-positive primary membranous nephropathy.", node: "podocyte", claims: ["KID-NEPH-020"] },
      { test: "Imaging for thrombosis when suspected", shows: "Leg vein Doppler, CT pulmonary angiography or renal vein imaging according to symptoms.", node: "clot", claims: ["KID-NEPH-020"] },
    ],
    definitive: [
      { test: "Renal biopsy", shows: "Gives the histological diagnosis in adults. In children it is reserved for atypical features (age outside the typical range, haematuria, hypertension, impaired function, low complement) or steroid resistance.", node: "podocyte", claims: ["KID-NEPH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess circulating volume: abdominal pain, cool peripheries and a high haematocrit in an oedematous child suggest hypovolaemia, which needs senior review before any diuretic", claims: ["KID-NEPH-020"] },
      { action: "Treat suspected infection or thrombosis promptly", claims: ["KID-NEPH-020"] },
    ],
    firstLine: [
      { action: "Children with a typical presentation: oral prednisolone under paediatric care, with response judged by remission of proteinuria", claims: ["KID-NEPH-020"] },
      { action: "Salt restriction, and a loop diuretic for troublesome oedema with monitoring of weight and renal function", claims: ["KID-NEPH-020"] },
      { action: "Adults: ACE inhibitor or ARB to reduce proteinuria and control blood pressure", claims: ["KID-NEPH-001", "KID-NEPH-020"] },
    ],
    definitive: [
      { action: "Treat the cause shown by biopsy or the secondary screen (for example immunosuppression for primary glomerular disease, glycaemic control in diabetes)", claims: ["KID-NEPH-020"] },
      { action: "Consider a statin for persistent hyperlipidaemia and prophylactic anticoagulation when albumin is very low and bleeding risk allows", claims: ["KID-NEPH-020"] },
      { action: "Pneumococcal and annual influenza vaccination; avoid live vaccines during high-dose immunosuppression", claims: ["KID-NEPH-020"] },
    ],
    escalation: [
      { action: "Steroid-resistant, frequently relapsing or steroid-dependent disease: specialist review, biopsy and second-line immunosuppression", claims: ["KID-NEPH-020"] },
    ],
  },
  reasoning: [
    { answer: "The glomerular filter retains albumin, and plasma albumin holds fluid inside the circulation." },
    { answer: "Podocyte injury makes the filter leak albumin in large amounts." },
    { answer: "Albumin falls, the kidney retains sodium and water, lipids rise, and loss of antithrombin and immunoglobulin brings thrombosis and infection." },
    { answer: "Periorbital and dependent oedema, frothy urine, heavy proteinuria on dipstick with little blood." },
    { answer: "Other causes of generalised oedema (heart failure, cirrhosis, malnutrition, protein-losing enteropathy), nephritic syndrome, and allergy or angioedema for isolated facial swelling." },
    { answer: "Hypovolaemia, sepsis including spontaneous peritonitis, venous thromboembolism and acute kidney injury." },
    { answer: "Reduce oedema and proteinuria, prevent complications and treat the underlying glomerular disease; children with typical features are assumed to have minimal change disease." },
    { answer: "Atypical features in a child, any adult presentation, or failure to respond to steroids lead to biopsy and a different treatment." },
  ],
  twist: {
    change: "The swollen patient is a 58-year-old man who smokes, has lost weight and develops sudden left loin pain with visible haematuria.",
    consequence: "In an adult the likeliest primary cause is membranous nephropathy, which can be associated with malignancy and carries a high risk of renal vein thrombosis. He needs imaging of the renal veins, a biopsy and a search for an underlying cancer, not a trial of steroids.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why people with nephrotic syndrome are at increased risk of venous thrombosis.",
      prompt: "Which proteins are lost, and which are made in excess?",
      keyPoints: ["Antithrombin is lost in the urine", "Liver increases synthesis of fibrinogen and clotting factors", "Haemoconcentration and immobility add risk", "Risk rises as albumin falls", "Renal vein thrombosis, deep vein thrombosis, pulmonary embolism"],
      model: "The leaky filter loses small anticoagulant proteins such as antithrombin, while the liver, responding to low albumin, raises synthesis of fibrinogen and other clotting factors. The balance tips towards clotting, more so when albumin is very low and the patient is volume depleted or immobile. Clots form in leg veins, the pulmonary arteries and the renal veins.",
      rule: "Lose the brakes, make more accelerator.",
    },
    q2: {
      kind: "recognition",
      stem: "A 3-year-old boy has been given antihistamines for swollen eyelids for a week without benefit. His scrotum and ankles are now swollen.",
      prompt: "What bedside test should have been done at the first visit, and what would it show?",
      keyPoints: ["Periorbital oedema worst in the morning", "Not itchy, not red", "Urine dipstick", "Heavy proteinuria", "Check blood pressure and albumin"],
      model: "A urine dipstick, which would show heavy proteinuria. Periorbital swelling in a young child that is worse on waking and is followed by dependent oedema is nephrotic syndrome until the urine has been tested.",
      answerLabel: "Urine dipstick for protein",
      rule: "Puffy eyes in a child: dip the urine.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 5-year-old has generalised oedema, heavy proteinuria, no haematuria, normal blood pressure, normal creatinine and normal complement.",
      lead: "What is the most likely underlying diagnosis?",
      options: [
        { text: "Minimal change disease", why: "Correct. It is the cause in most children of this age with a typical picture." },
        { text: "Post-streptococcal glomerulonephritis", why: "Nephritic: haematuria, hypertension and low C3.", errorType: "discrimination" },
        { text: "Membranous nephropathy", why: "Mainly a disease of adults.", errorType: "knowledge" },
        { text: "IgA nephropathy", why: "Presents with haematuria, often after an upper respiratory infection.", errorType: "discrimination" },
        { text: "Diabetic kidney disease", why: "Takes many years of diabetes to develop.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Age, absence of haematuria and hypertension, and normal function and complement make minimal change disease likely enough to treat without biopsy.",
      rule: "Typical child: minimal change.",
    },
    q4: {
      kind: "management",
      stem: "A 6-year-old with a first, typical episode of nephrotic syndrome is well, normotensive and has normal renal function.",
      lead: "What is the most appropriate initial treatment?",
      options: [
        { text: "Oral prednisolone", why: "Correct. Most children with a typical presentation are steroid sensitive." },
        { text: "Renal biopsy before any treatment", why: "Reserved for atypical features or steroid resistance in children.", errorType: "sequencing" },
        { text: "Intravenous albumin daily until oedema clears", why: "Used only for selected children with hypovolaemia or severe oedema.", errorType: "application" },
        { text: "Ciclosporin", why: "A second-line agent.", errorType: "sequencing" },
        { text: "Fluid restriction alone and review in a month", why: "Leaves the disease untreated and the child at risk of complications.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "A steroid trial is both treatment and diagnostic test: remission supports minimal change disease.",
      rule: "Typical childhood nephrotic syndrome: steroids first.",
    },
    q5: {
      kind: "investigation",
      stem: "A 62-year-old woman has leg oedema, a low serum albumin and a nephrotic-range urine protein:creatinine ratio. She has no diabetes, a secondary screen is in progress and her kidneys are of normal size on ultrasound.",
      lead: "Which investigation will establish the diagnosis?",
      options: [
        { text: "Renal biopsy", why: "Correct. Adults have a wide range of causes with different treatments." },
        { text: "Trial of prednisolone and review", why: "Appropriate in a typical child, not in an adult.", errorType: "application" },
        { text: "CT of the kidneys, ureters and bladder", why: "Shows structure, not glomerular histology.", errorType: "knowledge" },
        { text: "Cystoscopy", why: "Investigates the bladder, not the glomerulus.", errorType: "mechanism" },
        { text: "Repeat dipstick in three months", why: "Delays diagnosis of a treatable disease.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Histology separates membranous nephropathy, FSGS, minimal change disease, amyloid and others.",
      rule: "Adult nephrotic syndrome: biopsy.",
    },
  },
  levels: {
    "Podocyte injury (primary or secondary)": { beginner: "The filter's sealing cells are damaged" },
    "Filtration barrier leaks albumin": { beginner: "Protein leaks through the filter" },
    "Heavy proteinuria, frothy urine": { beginner: "Lots of protein in frothy urine" },
    "Low serum albumin": { beginner: "Low protein in the blood" },
    "Renal sodium and water retention": { beginner: "The body holds on to salt and water" },
    "Periorbital and dependent oedema, ascites": { beginner: "Puffy eyes, swollen legs and tummy" },
    "Raised cholesterol": { beginner: "High cholesterol" },
    "Venous thromboembolism": { beginner: "Blood clots form more easily" },
    "Infection": { beginner: "Infections are more likely" },
  },
  enquiry: {
    opening: "The textbook says low albumin lets fluid leak out of the vessels. People born with almost no albumin barely swell, so the story cannot be that simple.",
    questions: [
      {
        question: "Is nephrotic oedema caused by an underfilled circulation or by a kidney that retains salt for its own reasons?",
        status: "debated",
        answer: {
          beginner: "Probably both, in different people. In some the blood vessels are short of fluid and the kidney responds by saving salt. In others the damaged kidney holds on to salt first and the vessels are full.",
          student: "Underfill predicts low plasma volume and high renin and aldosterone; this is seen in some children with minimal change disease. Many adults have normal or raised plasma volume and suppressed renin, consistent with primary sodium retention in the collecting duct.",
          advanced: "Filtered plasminogen is converted to plasmin in tubular fluid and can cleave and activate the epithelial sodium channel, offering a mechanism for overfill. The interstitium also buffers a fall in plasma oncotic pressure through a parallel fall in interstitial oncotic pressure, which is why hypoalbuminaemia alone produces little oedema.",
        },
        discriminate: "Measured plasma volume, renin and aldosterone, and the response to blocking the epithelial sodium channel compared with a loop diuretic, would separate the two states in an individual.",
        limits: "Plasma volume is hard to measure at the bedside, patients may move between states during an illness, and trials of channel blockade are small.",
        claims: ["KID-NEPH-010"],
      },
    ],
  },
  sources: [S.ng203, S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-NEPH-010", text: "Structure of the glomerular filtration barrier; podocyte injury and causes of nephrotic syndrome by age; the triad and hyperlipidaemia; underfill and overfill accounts of oedema; mechanisms of thrombosis and infection; clinical features in children and adults. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-NEPH-001", text: "Renal ultrasound indications; BP targets by ACR (below 140/90 if ACR under 70, below 130/80 if 70 or more); ACE inhibitor or ARB thresholds (diabetes ACR 3 or more; no diabetes ACR 70 or more; hypertension with ACR above 30); potassium and eGFR checks before and 1 to 2 weeks after; potassium above 5.0 do not routinely start, 6.0 stop; accept eGFR fall under 25% or creatinine rise under 30%; no dual RAS blockade; SGLT2 inhibitor criteria; finerenone; antiplatelets for secondary prevention; referral criteria including the Kidney Failure Risk Equation above 5% at 5 years.", source: "nice-ng203", locator: "Recommendations 1.2.5, 1.5.5, 1.6.1 to 1.6.23", review: "unreviewed" },
    { id: "KID-NEPH-020", text: "Urine protein:creatinine ratio, albumin and renal function as first tests; the secondary-cause screen; indications for renal biopsy in adults and in atypical or steroid-resistant children; a trial of prednisolone for typical childhood disease; salt restriction, diuretics, ACE inhibitor or ARB, statin, thromboprophylaxis and vaccination; assessing for hypovolaemia before diuretics; specialist referral for steroid-resistant or relapsing disease. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
