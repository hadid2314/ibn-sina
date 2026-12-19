import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hyperemesis gravidarum. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const hyperemesisGravidarum: TopicPage = {
  slug: "hyperemesis-gravidarum",
  vignette: {
    text:
      "A 26-year-old woman who is 9 weeks into her first pregnancy has vomited many times a day for two weeks. She cannot keep down water or the cyclizine tablets from her GP. She weighed 62 kg before pregnancy and is now 58 kg. She is dizzy on standing, her mouth is dry, her pulse is 108 beats per minute and a urine dipstick shows ketones.",
    question: "Why is this more than ordinary pregnancy sickness, and what are the dangers of leaving it?",
    reveal:
      "Hyperemesis gravidarum: severe nausea and vomiting of pregnancy with weight loss of more than 5% of pre-pregnancy weight, dehydration and electrolyte disturbance. She needs intravenous fluid (0.9% sodium chloride with potassium as guided by blood tests), antiemetics by a route she can absorb, thiamine to prevent Wernicke encephalopathy, and thromboprophylaxis if admitted. An ultrasound looks for twins or a molar pregnancy, and other causes of vomiting such as urinary infection are excluded.",
  },
  summary: {
    beginner:
      "Feeling sick in early pregnancy is very common. In a small number of women the vomiting is so severe that they lose weight, dry out and lose body salts. This is hyperemesis gravidarum. It is treated with fluids through a drip, anti-sickness medicines that are safe in pregnancy, and vitamin B1. It usually settles by the middle of pregnancy.",
    student:
      "Nausea and vomiting of pregnancy (NVP) starts in the first trimester, peaks at around 9 weeks and has usually settled by 16 to 20 weeks. Hyperemesis gravidarum (HG) is the severe end: protracted vomiting with more than 5% loss of pre-pregnancy weight, dehydration and electrolyte imbalance. It is a diagnosis of exclusion; onset after the first trimester suggests another cause. Risk rises with multiple and molar pregnancy and previous HG. Severity can be tracked with the Pregnancy-Unique Quantification of Emesis (PUQE) score. Treat with antiemetics (first line an antihistamine such as cyclizine or promethazine, a phenothiazine such as prochlorperazine, or doxylamine with pyridoxine; second line metoclopramide or ondansetron; corticosteroids for refractory cases), intravenous 0.9% sodium chloride with potassium, thiamine, and low molecular weight heparin (LMWH) during admission.",
    advanced:
      "Human chorionic gonadotrophin (hCG) tracks the time course and explains the link with twins and molar pregnancy, but hCG concentration predicts severity poorly in an individual. The placental hormone growth differentiation factor 15 (GDF15), acting on the hindbrain, is now strongly implicated, with maternal sensitivity set partly by pre-pregnancy exposure. Biochemical thyrotoxicosis in HG is usually hCG-driven and transient and does not need antithyroid drugs. Ketonuria correlates poorly with severity and should not on its own decide admission.",
  },
  normal: {
    beginner: "In early pregnancy the placenta makes hormones that keep the pregnancy going. Mild sickness is a common side effect and does not harm mother or baby.",
    student:
      "hCG from the trophoblast peaks at about 9 to 12 weeks and then falls. Progesterone relaxes smooth muscle, slowing gastric emptying and loosening the lower oesophageal sphincter. Mild NVP affects most pregnancies and is associated with a good outcome.",
    advanced: "hCG shares its alpha subunit with thyroid-stimulating hormone (TSH) and weakly stimulates the TSH receptor, so TSH falls slightly in the normal first trimester.",
  },
  keyPoints: [
    "Hyperemesis: protracted vomiting plus more than 5% weight loss, dehydration and electrolyte imbalance.",
    "Onset is in the first trimester; vomiting that starts later needs another explanation.",
    "Exclude urinary infection, multiple and molar pregnancy, and surgical or metabolic causes.",
    "Fluids are 0.9% sodium chloride with potassium; give thiamine, and avoid glucose-containing fluid before thiamine.",
    "Admission with dehydration and immobility needs thromboprophylaxis.",
  ],
  mechanism: [
    {
      id: "placenta",
      kind: "trigger",
      label: "Placental hormones rise in early pregnancy",
      why: {
        beginner: "The young placenta releases hormones into the mother's blood. A bigger placenta, as with twins, releases more.",
        student: "hCG and GDF15 from the trophoblast rise through the first trimester. Larger trophoblast mass (multiple pregnancy, molar pregnancy) and previous HG increase risk.",
      },
      claims: ["OB-HG-010"],
    },
    {
      id: "brainstem",
      kind: "process",
      label: "Brainstem vomiting centres are stimulated",
      from: [{ id: "placenta", verb: "act on", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The hormones switch on the part of the brain that produces nausea. Some women are much more sensitive than others.",
        student: "GDF15 acts on receptors in the area postrema and nucleus tractus solitarius. Progesterone-related gastric slowing adds to the nausea. The exact contribution of each hormone is not settled.",
      },
      claims: ["OB-HG-010"],
    },
    {
      id: "vomiting",
      kind: "symptom",
      label: "Persistent nausea and vomiting",
      from: [{ id: "brainstem", verb: "produce", type: "causes" }],
      why: {
        beginner: "Sickness lasts all day, not just the morning, and food and drink do not stay down.",
        student: "Starts in the first trimester, typically between 4 and 7 weeks. Often with ptyalism (excess saliva) and aversion to smells.",
      },
      claims: ["OB-HG-010"],
    },
    {
      id: "losses",
      kind: "process",
      label: "Loss of fluid, acid and salts with poor intake",
      from: [{ id: "vomiting", verb: "leads to", type: "causes" }],
      predict: "Vomit contains hydrochloric acid, sodium and some potassium. What happens to blood pH, chloride and potassium?",
      why: {
        beginner: "Each vomit loses water, stomach acid and salts, and nothing is being taken in to replace them.",
        student: "Loss of hydrogen and chloride ions causes a hypochloraemic metabolic alkalosis. Volume depletion activates aldosterone, so the kidney retains sodium and wastes potassium.",
      },
      claims: ["OB-HG-010"],
    },
    {
      id: "dehydration",
      kind: "sign",
      label: "Dehydration and weight loss over 5%",
      from: [{ id: "losses", verb: "shows as", type: "causes" }],
      why: {
        beginner: "Dry mouth, fast pulse, dizziness on standing, dark urine and falling weight.",
        student: "Tachycardia, postural hypotension, reduced skin turgor and oliguria. Weight loss is measured against pre-pregnancy weight.",
      },
      claims: ["OB-HG-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Low potassium and sodium, alkalosis, ketonuria",
      from: [
        { id: "losses", verb: "is measured as", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests show low salts. The urine shows ketones because the body is burning fat for fuel.",
        student: "Hypokalaemia, hyponatraemia, hypochloraemic metabolic alkalosis and raised urea. Starvation produces ketones. Liver transaminases may be mildly raised, and TSH may be suppressed by hCG.",
      },
      claims: ["OB-HG-010"],
    },
    {
      id: "wernicke",
      kind: "complication",
      label: "Thiamine deficiency: Wernicke encephalopathy",
      from: [{ id: "losses", verb: "after weeks depletes thiamine, risking", type: "risk" }],
      why: {
        beginner: "Vitamin B1 stores last only a few weeks. Without it the brain is damaged, causing confusion, unsteadiness and abnormal eye movements.",
        student: "Confusion, ataxia and ophthalmoplegia or nystagmus. Glucose given without thiamine increases thiamine demand and can precipitate it. It carries a risk of permanent memory impairment and of fetal loss.",
      },
      claims: ["OB-HG-010"],
    },
    {
      id: "vte",
      kind: "complication",
      label: "Venous thromboembolism",
      from: [{ id: "dehydration", verb: "with immobility and pregnancy raises the risk of", type: "risk" }],
      why: {
        beginner: "Pregnancy already makes blood clot more easily. Being dry and in bed adds to the risk of a clot in the leg or lung.",
        student: "Pregnancy is a prothrombotic state; dehydration and admission are added risk factors, so LMWH is given during admission unless contraindicated.",
      },
      claims: ["OB-HG-010", "OB-HG-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Oesophageal tear, kidney injury, low mood, small baby",
      from: [
        { id: "vomiting", verb: "if severe and prolonged can cause", type: "risk" },
        { id: "dehydration", verb: "contributes to", type: "worsens" },
      ],
      why: {
        beginner: "Forceful vomiting can tear the gullet lining. Long illness affects the kidneys, mood and the baby's growth.",
        student: "Mallory-Weiss tear, pre-renal acute kidney injury, depression and anxiety, and in severe prolonged HG an association with low birth weight and preterm birth. Over-rapid correction of hyponatraemia risks osmotic demyelination.",
      },
      claims: ["OB-HG-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Previous hyperemesis", "Multiple pregnancy", "Molar pregnancy", "First pregnancy", "Family history"] },
    { label: "Exclude", items: ["Urinary tract infection", "Gastroenteritis", "Appendicitis, cholecystitis, pancreatitis", "Diabetic ketoacidosis", "Thyrotoxicosis", "Medicines", "Raised intracranial pressure"] },
    { label: "Antiemetics", items: ["Cyclizine", "Promethazine", "Prochlorperazine", "Doxylamine with pyridoxine", "Metoclopramide", "Ondansetron", "Corticosteroids (refractory)"] },
    { label: "Supportive", items: ["0.9% sodium chloride with potassium", "Thiamine", "LMWH if admitted", "Acid suppression", "Psychological support"] },
    { label: "Complications", items: ["Wernicke encephalopathy", "Hypokalaemia, hyponatraemia", "Venous thromboembolism", "Mallory-Weiss tear", "Acute kidney injury", "Low birth weight"] },
  ],
  presentation: {
    symptoms: [
      { text: "Nausea and vomiting through the day from the first trimester, unable to keep down food or fluid", node: "vomiting", presents: ["hyperemesis", "vomiting", "nausea"] },
      { text: "Thirst, dizziness on standing, passing little dark urine", node: "dehydration", presents: ["dehydration"] },
      { text: "Weight loss", node: "dehydration", presents: ["weight-loss"] },
      { text: "Low mood, exhaustion, unable to work or care for family", node: "harm" },
      { text: "Confusion, unsteadiness or double vision: suspect Wernicke encephalopathy", node: "wernicke", presents: ["confusion-acute-and-chronic"] },
    ],
    signs: [
      { text: "Tachycardia, postural drop in blood pressure, dry mucous membranes", node: "dehydration" },
      { text: "More than 5% loss of pre-pregnancy weight", node: "dehydration" },
      { text: "Fever, abdominal tenderness, jaundice or goitre point to another cause", node: "vomiting" },
    ],
    labs: [
      { text: "Hypokalaemia, hyponatraemia, hypochloraemic metabolic alkalosis, raised urea", node: "bloods", presents: ["electrolyte-abnormalities"] },
      { text: "Ketonuria (a marker of starvation, a poor guide to severity)", node: "bloods" },
      { text: "Mildly raised transaminases; suppressed TSH with raised free thyroxine that settles as vomiting settles", node: "bloods" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Weight, pulse, lying and standing blood pressure, PUQE score",
        shows: {
          beginner: "How dry she is, how much weight has gone and how bad the sickness is.",
          student: "Severity and hydration. Weight is compared with pre-pregnancy weight; the PUQE score grades nausea, vomiting and retching and can be repeated to follow response.",
        },
        node: "dehydration",
        claims: ["OB-HG-020"],
      },
      { test: "Urine dipstick and midstream urine culture", shows: "Ketones reflect starvation. Nitrites or leucocytes suggest urinary infection, a common other cause of vomiting in pregnancy.", node: "bloods", claims: ["OB-HG-020"] },
      { test: "Urea and electrolytes, full blood count, glucose", shows: "Low sodium and potassium, raised urea and haematocrit; glucose excludes diabetic ketoacidosis in a woman with diabetes.", node: "bloods", claims: ["OB-HG-020"] },
    ],
    confirmatory: [
      { test: "Pelvic ultrasound", shows: "Confirms a viable intrauterine pregnancy and gestation, and looks for multiple or molar pregnancy.", node: "placenta", claims: ["OB-HG-020"] },
      { test: "Liver function tests, amylase, thyroid function, calcium and blood gas in severe or atypical cases", shows: "Mild transaminase rise and hCG-driven thyroid changes are expected; marked abnormalities, pain or a late onset point to another diagnosis.", node: "bloods", claims: ["OB-HG-020"] },
    ],
    definitive: [
      { test: "No single test: a clinical diagnosis of exclusion", shows: "Onset in the first trimester, the triad of weight loss, dehydration and electrolyte disturbance, and no other cause found.", node: "vomiting", claims: ["OB-HG-010"] },
    ],
  },
  management: {
    immediate: [
      { action: "Intravenous 0.9% sodium chloride with potassium chloride guided by daily electrolytes; avoid glucose-containing fluids unless thiamine has been given", claims: ["OB-HG-020"] },
      { action: "Thiamine (oral, or intravenous if vomiting is prolonged or she cannot absorb tablets)", claims: ["OB-HG-020"] },
    ],
    firstLine: [
      { action: "Antiemetic safe in pregnancy: an antihistamine (cyclizine, promethazine), a phenothiazine (prochlorperazine) or doxylamine with pyridoxine; given parenterally or rectally if tablets are vomited; combine drugs from different classes if one is not enough", claims: ["OB-HG-001", "OB-HG-020"] },
      { action: "Mild to moderate NVP without dehydration is managed in the community with oral antiemetics, small frequent meals, rest and reassurance", claims: ["OB-HG-001", "OB-HG-020"] },
      { action: "Low molecular weight heparin while admitted, unless contraindicated; stop at discharge if vomiting has resolved", claims: ["OB-HG-001", "OB-HG-020"] },
    ],
    definitive: [
      { action: "Second line: metoclopramide (short courses, because of extrapyramidal effects) or ondansetron (discuss the small possible increase in cleft lip and palate with first-trimester use)", claims: ["OB-HG-020"] },
      { action: "Acid suppression for reflux or epigastric pain; ambulatory day-care rehydration where available to avoid admission", claims: ["OB-HG-020"] },
    ],
    escalation: [
      { action: "Refractory disease: corticosteroids under senior obstetric supervision; enteral or parenteral feeding with a multidisciplinary team if weight loss continues", claims: ["OB-HG-020"] },
      { action: "Screen for depression and offer psychological support; serial growth scans if HG is severe and prolonged; a plan for early treatment in the next pregnancy", claims: ["OB-HG-020"] },
    ],
  },
  reasoning: [
    { answer: "Placental hormones sustain early pregnancy; mild nausea is a common, harmless accompaniment that settles by mid-pregnancy." },
    { answer: "In some women the hindbrain response to placental hormones is extreme, giving protracted vomiting." },
    { answer: "Fluid, acid and potassium are lost and nothing is absorbed: dehydration, alkalosis, hypokalaemia, ketosis, weight loss and, after weeks, thiamine depletion." },
    { answer: "First-trimester vomiting through the day, inability to keep fluids down, weight loss over 5%, tachycardia and postural hypotension." },
    { answer: "Urinary infection, gastroenteritis, molar or multiple pregnancy, appendicitis, pancreatitis, diabetic ketoacidosis, thyrotoxicosis, medicines and intracranial causes." },
    { answer: "Confusion, ataxia or eye signs (Wernicke), haematemesis, severe abdominal pain, fever, onset after the first trimester, or very low potassium or sodium." },
    { answer: "Replace volume and potassium, stop the vomiting with stepwise antiemetics by a usable route, protect the brain with thiamine and prevent clots." },
    { answer: "Failure of two antiemetic classes prompts ondansetron or corticosteroids; continued weight loss prompts nutritional support; any neurological sign prompts urgent high-dose intravenous thiamine." },
  ],
  twist: {
    change: "After four weeks of vomiting she is admitted elsewhere and given 5% glucose. The next day she is confused, unsteady and has nystagmus.",
    consequence: "Wernicke encephalopathy precipitated by a glucose load in a thiamine-depleted woman. It is an emergency treated with intravenous thiamine at once; this is why thiamine comes before glucose in prolonged vomiting.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why prolonged vomiting in pregnancy causes hypokalaemia and a metabolic alkalosis.",
      prompt: "Follow the acid, the chloride and the volume.",
      keyPoints: ["Loss of hydrochloric acid in vomit", "Chloride depletion maintains the alkalosis", "Volume depletion activates aldosterone", "Kidney retains sodium and excretes potassium and hydrogen ions"],
      model: "Vomit removes hydrogen and chloride ions, leaving bicarbonate behind. Volume depletion activates the renin-angiotensin-aldosterone system, so the kidney reabsorbs sodium in exchange for potassium and hydrogen ions, which worsens both the hypokalaemia and the alkalosis. Sodium chloride with potassium corrects all three.",
      rule: "Vomiting loses acid; the kidney then loses potassium.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman at 8 weeks has vomited for three weeks, has lost 6% of her pre-pregnancy weight, is tachycardic and has a potassium of 3.0 mmol/L. Urine culture is negative and ultrasound shows a single viable intrauterine pregnancy.",
      prompt: "What is the diagnosis and what three features define it?",
      keyPoints: ["Hyperemesis gravidarum", "Weight loss over 5%", "Dehydration", "Electrolyte imbalance", "Other causes excluded"],
      model: "Hyperemesis gravidarum: protracted first-trimester vomiting with more than 5% weight loss, dehydration and electrolyte imbalance, after other causes have been excluded.",
      answerLabel: "Hyperemesis gravidarum",
      rule: "Weight loss, dehydration, electrolytes.",
    },
    q3: {
      kind: "management",
      stem: "A woman at 10 weeks is admitted with hyperemesis gravidarum after three weeks of vomiting. Sodium is 131 mmol/L and potassium 3.1 mmol/L.",
      lead: "Which intravenous fluid is most appropriate initially?",
      options: [
        { text: "0.9% sodium chloride with added potassium chloride", why: "Correct. Replaces volume, sodium, chloride and potassium." },
        { text: "5% glucose", why: "Contains no sodium, worsens hyponatraemia and can precipitate Wernicke encephalopathy if thiamine is depleted.", errorType: "mechanism" },
        { text: "10% glucose to clear the ketones", why: "Ketones clear once she is rehydrated and eating; glucose before thiamine is hazardous.", errorType: "application" },
        { text: "Hypertonic (3%) sodium chloride", why: "Rapid correction of chronic hyponatraemia risks osmotic demyelination.", errorType: "threshold" },
        { text: "0.9% sodium chloride without potassium", why: "Leaves the hypokalaemia uncorrected.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Sodium chloride with potassium, guided by daily electrolytes, plus thiamine.",
      rule: "Saline and potassium, not glucose.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A woman at 7 weeks has nausea and vomiting three times a day. She is drinking, has not lost weight and has no ketonuria. Dietary changes have not helped.",
      lead: "Which is the most appropriate first-line medicine?",
      options: [
        { text: "Oral cyclizine", why: "Correct. An antihistamine is a standard first-line antiemetic in pregnancy." },
        { text: "Oral ondansetron", why: "Second line, after first-line classes have failed.", errorType: "sequencing" },
        { text: "Oral prednisolone", why: "Reserved for refractory hyperemesis under specialist care.", errorType: "sequencing" },
        { text: "Intravenous metoclopramide", why: "Second line, and she does not need a parenteral route.", errorType: "application" },
        { text: "Carbimazole", why: "Thyroid changes in pregnancy sickness are hCG-driven and transient; this is not an antiemetic.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Antihistamines and phenothiazines have the longest safety record in pregnancy and come first.",
      rule: "Antihistamine or phenothiazine first.",
    },
    q5: {
      kind: "discrimination",
      stem: "A woman at 9 weeks with hyperemesis has a suppressed TSH and a mildly raised free thyroxine. She has no goitre, no eye signs and no symptoms before pregnancy.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "hCG stimulating the TSH receptor (transient gestational thyrotoxicosis)", why: "Correct. It resolves as hCG falls and needs no antithyroid drug." },
        { text: "Graves disease", why: "Would be suggested by goitre, eye signs, symptoms predating pregnancy and TSH receptor antibodies.", errorType: "discrimination" },
        { text: "Toxic multinodular goitre", why: "Uncommon at this age and no goitre is present.", errorType: "discrimination" },
        { text: "Pituitary TSH-secreting adenoma", why: "TSH would be normal or high, not suppressed.", errorType: "mechanism" },
        { text: "Laboratory error", why: "The pattern is expected and explained by physiology.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "hCG shares structure with TSH; high levels cause a biochemical thyrotoxicosis that settles with the hyperemesis.",
      rule: "Treat the vomiting, not the thyroid result.",
    },
  },
  levels: {
    "Placental hormones rise in early pregnancy": { beginner: "The placenta releases pregnancy hormones" },
    "Brainstem vomiting centres are stimulated": { beginner: "The brain's sickness centre is switched on" },
    "Persistent nausea and vomiting": { beginner: "Being sick all day" },
    "Loss of fluid, acid and salts with poor intake": { beginner: "Water and salts are lost, none taken in" },
    "Dehydration and weight loss over 5%": { beginner: "Drying out and losing weight" },
    "Low potassium and sodium, alkalosis, ketonuria": { beginner: "Low salts in blood, ketones in urine" },
    "Thiamine deficiency: Wernicke encephalopathy": { beginner: "Lack of vitamin B1 harms the brain" },
    "Venous thromboembolism": { beginner: "Blood clot in the leg or lung" },
    "Oesophageal tear, kidney injury, low mood, small baby": { beginner: "Harm to gullet, kidneys, mood and baby's growth" },
  },
  enquiry: {
    opening: "For decades hCG was blamed for pregnancy sickness, yet hCG levels never explained why one woman is mildly queasy and another is admitted for weeks.",
    questions: [
      {
        question: "Why do some women develop hyperemesis while most have only mild sickness?",
        status: "emerging",
        answer: {
          beginner: "A placental hormone called GDF15 acts on the brain to cause nausea. Women whose bodies were used to low levels before pregnancy seem to react more strongly when it rises.",
          student: "Genetic studies link hyperemesis to GDF15 and its hindbrain receptor. The proposed model is that risk depends on how much GDF15 the fetal placenta makes and how sensitive the mother is, with low pre-pregnancy levels making her more sensitive.",
          advanced: "Supporting observations include lower risk in conditions with chronically raised GDF15 before pregnancy. The model does not yet explain everything: the roles of hCG, oestrogen and gastric motility, and why symptoms resolve mid-pregnancy while GDF15 stays high, remain open. No treatment acting on this pathway is established in pregnancy.",
        },
        discriminate: "If sensitivity is the key, pre-pregnancy GDF15 levels should predict hyperemesis better than the level reached in pregnancy.",
        limits: "Much of the evidence is genetic association and animal work; clinical trials in pregnant women have not been done.",
        claims: ["OB-HG-010"],
      },
    ],
  },
  sources: [S.ng201, S.ukGuidance, S.textbook],
  claims: [
    { id: "OB-HG-010", text: "Time course of nausea and vomiting of pregnancy; roles proposed for hCG, GDF15 and progesterone; definition of hyperemesis gravidarum (protracted vomiting, more than 5% weight loss, dehydration, electrolyte imbalance); risk factors; hypochloraemic hypokalaemic alkalosis; hCG-driven thyroid changes; complications including Wernicke encephalopathy, venous thromboembolism, Mallory-Weiss tear, osmotic demyelination and low birth weight. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OB-HG-001", text: "NICE NG201: reassure that mild to moderate nausea and vomiting are common and usually settle by 16 to 20 weeks; suggest ginger for those preferring a non-drug option; offer an antiemetic chosen with the woman (NICE table 1 sets out the options); for moderate to severe symptoms consider intravenous fluids, ideally as an outpatient, and acupressure as an adjunct; consider inpatient care if vomiting is severe and not responding, including hyperemesis gravidarum, following the RCOG guideline, and assess venous thromboembolism risk after any admission.", source: "nice-ng201", locator: "Recommendations 1.4.1 to 1.4.7", review: "unreviewed" },
    { id: "OB-HG-020", text: "Assessment with weight, hydration and PUQE score; urine, electrolytes and ultrasound; community management of mild disease; stepwise antiemetics (antihistamine, phenothiazine or doxylamine with pyridoxine first; metoclopramide or ondansetron second; corticosteroids third); 0.9% sodium chloride with potassium and avoidance of glucose before thiamine; thiamine; low molecular weight heparin during admission; ambulatory care; nutritional and psychological support. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
