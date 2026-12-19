import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Phaeochromocytoma and catecholamine-secreting paraganglioma. Teaching draft, not clinically reviewed.
 * Written from general UK teaching. Investigation and management points have not yet been checked against
 * NICE or other UK guidance and are flagged as such.
 */
export const phaeochromocytoma: TopicPage = {
  slug: "phaeochromocytoma",
  vignette: {
    text:
      "A 34-year-old woman has had attacks for a year that come without warning: a pounding headache, drenching sweat and a racing heartbeat, lasting about 20 minutes and leaving her pale and shaky. She was told they were panic attacks. Her blood pressure is 178/106 mmHg lying and falls when she stands. Three antihypertensives have not controlled it, and the attacks became worse after a beta-blocker was started.",
    question: "Why did the beta-blocker make her worse, and which test would you request?",
    reveal:
      "A catecholamine-secreting tumour of the adrenal medulla. Adrenaline and noradrenaline constrict arteries through alpha receptors while beta-2 receptors provide some opposing dilatation; blocking beta receptors alone removes that opposition and blood pressure rises further. Measure plasma free metanephrines (or 24-hour urinary metanephrines), then image the adrenals. Treatment is alpha-blockade first, then a beta-blocker, then surgical removal.",
  },
  summary: {
    beginner:
      "A phaeochromocytoma is a rare tumour of the inner part of the adrenal gland that releases bursts of adrenaline-like hormones. These cause attacks of headache, sweating and a pounding heart, with high blood pressure that is hard to control. Blood or urine tests detect the hormones, and an operation to remove the tumour usually cures it.",
    student:
      "Phaeochromocytoma is a catecholamine-secreting tumour of adrenal medullary chromaffin cells; paragangliomas are the equivalent tumours outside the adrenal. Classic triad: episodic headache, sweating and palpitations, with sustained or paroxysmal hypertension and often postural hypotension. A substantial proportion are hereditary: multiple endocrine neoplasia type 2 (MEN2), von Hippel-Lindau disease, neurofibromatosis type 1 and succinate dehydrogenase (SDH) gene variants. Diagnose biochemically first with plasma free metanephrines or 24-hour urinary fractionated metanephrines, then localise with CT or MRI. Prepare for surgery with alpha-blockade (phenoxybenzamine or doxazosin) and volume repletion, adding a beta-blocker only once alpha-blockade is established. Definitive treatment is adrenalectomy. Offer genetic testing and long-term follow-up.",
    advanced:
      "Secretion of catecholamines is episodic, but the tumour metabolises them continuously to metanephrines by catechol-O-methyltransferase, which is why metanephrines are more sensitive than catecholamines. Noradrenaline-predominant tumours give sustained hypertension; adrenaline-secreting tumours give more paroxysmal symptoms and can cause hypotension. Malignancy is defined by metastasis rather than histology, and SDHB variants carry the highest risk.",
  },
  normal: {
    beginner: "The inner adrenal gland releases adrenaline when the body is under stress, briefly raising the heart rate and blood pressure.",
    student:
      "Chromaffin cells are modified postganglionic sympathetic neurons that release adrenaline and noradrenaline in response to preganglionic cholinergic stimulation. Alpha-1 receptors constrict vessels; beta-1 receptors raise heart rate and contractility; beta-2 receptors dilate muscle arterioles and promote glycogenolysis.",
    advanced: "Catecholamines are inactivated by neuronal reuptake and by metabolism to metanephrine and normetanephrine, then vanillylmandelic acid.",
  },
  keyPoints: [
    "Episodic headache, sweating and palpitations with hypertension.",
    "Biochemistry before imaging: plasma or urinary metanephrines.",
    "Alpha-blocker first, beta-blocker second, never a beta-blocker alone.",
    "Many are hereditary: offer genetic testing.",
    "Surgery cures most; follow up long term for recurrence.",
  ],
  mechanism: [
    {
      id: "tumour",
      kind: "trigger",
      label: "Chromaffin cell tumour, sporadic or hereditary",
      why: {
        beginner: "A growth develops in the hormone-making cells of the inner adrenal gland. Some run in families.",
        student: "Arises in the adrenal medulla or in extra-adrenal paraganglia. Germline variants in RET (MEN2), VHL, NF1 and the SDH genes account for a substantial proportion.",
      },
      claims: ["EN-PHAE-010"],
    },
    {
      id: "release",
      kind: "process",
      label: "Unregulated catecholamine release",
      from: [{ id: "tumour", verb: "secretes without neural control, causing", type: "causes" }],
      why: {
        beginner: "The tumour pours out adrenaline-like hormones in bursts, whether or not the body needs them.",
        student: "Release is continuous or paroxysmal and can be provoked by pressure on the tumour, anaesthesia, labour and some medicines.",
      },
      claims: ["EN-PHAE-010"],
    },
    {
      id: "alpha",
      kind: "process",
      label: "Alpha-1 vasoconstriction",
      from: [{ id: "release", verb: "acts on arterioles and veins, producing", type: "causes" }],
      predict: "Beta-2 receptors dilate arterioles in muscle. If you block all beta receptors while catecholamines are still high, what happens to vascular resistance?",
      why: {
        beginner: "The hormones squeeze the blood vessels tight.",
        student: "Arteriolar and venous constriction raise systemic vascular resistance. Beta-blockade alone removes beta-2 vasodilatation and leaves alpha constriction unopposed.",
      },
      claims: ["EN-PHAE-010"],
    },
    {
      id: "htn",
      kind: "sign",
      label: "Sustained or paroxysmal hypertension",
      from: [{ id: "alpha", verb: "raises resistance, causing", type: "causes" }],
      why: {
        beginner: "Blood pressure is high all the time or shoots up in attacks.",
        student: "Often resistant to standard treatment. Pallor during attacks reflects cutaneous vasoconstriction.",
      },
      claims: ["EN-PHAE-010"],
    },
    {
      id: "attacks",
      kind: "symptom",
      label: "Attacks of headache, sweating and palpitations",
      from: [{ id: "release", verb: "in surges is felt as", type: "causes" }],
      why: {
        beginner: "A pounding head, a racing heart, sweating, shaking and a sense of dread.",
        student: "Beta-1 stimulation causes tachycardia; the pressure surge causes headache; anxiety, tremor, pallor and nausea accompany. Attacks last minutes to an hour.",
      },
      claims: ["EN-PHAE-010"],
    },
    {
      id: "volume",
      kind: "sign",
      label: "Contracted plasma volume and postural hypotension",
      from: [{ id: "alpha", verb: "sustained over time causes", type: "causes" }],
      why: {
        beginner: "The tight vessels hold less blood, so pressure can drop on standing.",
        student: "Chronic vasoconstriction with pressure natriuresis reduces circulating volume, and adrenoceptors become desensitised. This is why volume repletion accompanies alpha-blockade before surgery.",
      },
      claims: ["EN-PHAE-010"],
    },
    {
      id: "metanephrines",
      kind: "lab",
      label: "Raised plasma or urinary metanephrines",
      from: [{ id: "tumour", verb: "metabolises catecholamines continuously, shown by", type: "reveals" }],
      why: {
        beginner: "The breakdown products of the hormones are high in blood and urine.",
        student: "Metanephrine and normetanephrine are produced within the tumour independently of secretory bursts. Glucose may also be raised from catecholamine-driven glycogenolysis and reduced insulin release.",
      },
      claims: ["EN-PHAE-010"],
    },
    {
      id: "crisis",
      kind: "complication",
      label: "Hypertensive crisis",
      from: [{ id: "htn", verb: "with a trigger can escalate to", type: "risk" }],
      why: {
        beginner: "A sudden extreme rise in blood pressure that can damage the brain and heart.",
        student: "Precipitated by anaesthetic induction, surgery, tumour handling, unopposed beta-blockade, and some medicines such as certain antiemetics and antidepressants. Causes encephalopathy, stroke, pulmonary oedema and myocardial infarction.",
      },
      claims: ["EN-PHAE-010"],
    },
    {
      id: "heart",
      kind: "complication",
      label: "Cardiomyopathy, arrhythmia and stroke",
      from: [{ id: "release", verb: "over time damages the heart and vessels, causing", type: "risk" }],
      why: "Catecholamine excess is directly toxic to myocardium and can produce a reversible, stress-type cardiomyopathy as well as tachyarrhythmias.",
      claims: ["EN-PHAE-010"],
    },
  ],
  mindMap: [
    { label: "Symptoms", items: ["Headache", "Sweating", "Palpitations", "Anxiety", "Tremor", "Pallor"] },
    { label: "Hereditary syndromes", items: ["MEN2", "Von Hippel-Lindau disease", "Neurofibromatosis type 1", "SDH gene variants"] },
    { label: "Tests", items: ["Plasma free metanephrines", "24-hour urinary metanephrines", "CT or MRI adrenals", "Functional imaging", "Genetic testing"] },
    { label: "Triggers of crisis", items: ["Anaesthesia", "Surgery", "Beta-blocker alone", "Labour", "Abdominal pressure"] },
    { label: "Treatment", items: ["Alpha-blocker first", "Volume repletion", "Beta-blocker second", "Adrenalectomy", "Lifelong follow-up"] },
  ],
  presentation: {
    symptoms: [
      { text: "Episodic severe headache", node: "attacks", presents: ["headache"] },
      { text: "Profuse sweating", node: "attacks" },
      { text: "Palpitations", node: "attacks", presents: ["palpitations"] },
      { text: "Anxiety, tremor and a sense of dread during attacks", node: "attacks", presents: ["feeling-anxious", "tremor"] },
      { text: "Weight loss", node: "release", presents: ["weight-loss"] },
    ],
    signs: [
      { text: "Hypertension, sustained or in paroxysms, often resistant to treatment", node: "htn", presents: ["high-blood-pressure"] },
      { text: "Postural drop in blood pressure", node: "volume", presents: ["dizziness"] },
      { text: "Pallor and tachycardia during an attack", node: "alpha" },
      { text: "Features of a syndrome: neurofibromas and café-au-lait patches, thyroid mass, retinal angiomas", node: "tumour" },
    ],
    labs: [
      { text: "Raised plasma free or urinary fractionated metanephrines", node: "metanephrines", claims: ["EN-PHAE-020"] },
      { text: "Raised glucose", node: "metanephrines" },
      { text: "Adrenal mass found incidentally on imaging", node: "tumour", presents: ["incidental-findings"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Plasma free metanephrines or 24-hour urinary fractionated metanephrines",
        shows: {
          beginner: "Breakdown products of adrenaline-like hormones. A clearly high result points to the tumour.",
          student: "The first-line biochemical tests. A normal result makes the diagnosis very unlikely; mild elevations are common with stress, illness and interfering medicines (for example tricyclic antidepressants) and need repeating under controlled conditions.",
        },
        node: "metanephrines",
        claims: ["EN-PHAE-020"],
      },
      { test: "ECG, glucose, renal function and electrolytes", shows: "Arrhythmia, ischaemia, left ventricular hypertrophy and hyperglycaemia.", node: "heart", claims: ["EN-PHAE-020"] },
    ],
    confirmatory: [
      { test: "CT or MRI of the adrenals and abdomen, after biochemical confirmation", shows: "Localises the tumour. Imaging first risks finding an unrelated adrenal incidentaloma.", node: "tumour", claims: ["EN-PHAE-020"] },
    ],
    definitive: [
      { test: "Functional imaging (for example MIBG scintigraphy or PET) in selected cases", shows: "Looks for extra-adrenal, multiple or metastatic disease.", node: "tumour", claims: ["EN-PHAE-020"] },
      { test: "Genetic testing and counselling", shows: "Identifies hereditary syndromes, guiding surveillance for other tumours and testing of relatives.", node: "tumour", claims: ["EN-PHAE-020"] },
      { test: "Histology of the resected tumour", shows: "Confirms the diagnosis. Biopsy of a suspected phaeochromocytoma before surgery is avoided because it can provoke a crisis.", node: "crisis", claims: ["EN-PHAE-020"] },
    ],
  },
  management: {
    immediate: [
      {
        action: "Hypertensive crisis: high-dependency care with continuous monitoring and a short-acting intravenous alpha-blocker (phentolamine) under senior and specialist guidance",
        detail: "Do not give a beta-blocker until alpha-blockade is established.",
        claims: ["EN-PHAE-001", "EN-PHAE-020"],
      },
    ],
    firstLine: [
      { action: "Alpha-blockade (phenoxybenzamine or doxazosin) started as soon as the diagnosis is made, titrated to blood pressure and postural symptoms", claims: ["EN-PHAE-020"] },
      { action: "Restore circulating volume with a liberal salt and fluid intake once alpha-blocked", claims: ["EN-PHAE-020"] },
      { action: "Add a beta-blocker only after adequate alpha-blockade, for tachycardia", claims: ["EN-PHAE-020"] },
    ],
    definitive: [
      { action: "Adrenalectomy (usually laparoscopic) in a specialist centre with an experienced anaesthetic team", detail: "After the tumour is removed, watch for hypotension and hypoglycaemia as catecholamine levels fall.", claims: ["EN-PHAE-020"] },
    ],
    escalation: [
      { action: "Long-term biochemical follow-up for recurrence, lifelong in hereditary disease", claims: ["EN-PHAE-020"] },
      { action: "Metastatic or inoperable disease: specialist multidisciplinary care with continued blockade and options such as radionuclide therapy", claims: ["EN-PHAE-020"] },
    ],
  },
  reasoning: [
    { answer: "The adrenal medulla releases adrenaline and noradrenaline briefly, on neural command, to raise heart rate and blood pressure." },
    { answer: "A chromaffin tumour releases catecholamines continuously or in surges without control." },
    { answer: "Vasoconstriction, tachycardia and a contracted circulating volume, with a risk of crisis, cardiomyopathy and stroke." },
    { answer: "Attacks of headache, sweating and palpitations with hypertension that is resistant, paroxysmal or found at a young age." },
    { answer: "Panic disorder, thyrotoxicosis, menopause, arrhythmia, hypoglycaemia, stimulant use and alcohol withdrawal." },
    { answer: "Severe hypertension with headache, chest pain, breathlessness or neurological signs, especially around anaesthesia or after a beta-blocker." },
    { answer: "Confirm biochemically, localise, block alpha receptors and refill the circulation, then block beta receptors and remove the tumour." },
    { answer: "A hereditary syndrome, extra-adrenal or metastatic disease, or pregnancy changes imaging, surgery and follow-up." },
  ],
  twist: {
    change: "The same woman's sister had surgery for medullary thyroid cancer, and the patient has a firm thyroid nodule and a raised calcium.",
    consequence: "This is multiple endocrine neoplasia type 2. Bilateral adrenal tumours are more likely, RET testing and family screening are needed, and the phaeochromocytoma must be treated before any thyroid or parathyroid operation.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why giving a beta-blocker alone to a person with a phaeochromocytoma can cause a hypertensive crisis.",
      prompt: "Which receptors dilate vessels and which constrict them?",
      keyPoints: ["Catecholamines act on alpha-1 (constriction) and beta-2 (dilatation)", "Beta-blockade removes beta-2 vasodilatation", "Alpha constriction is left unopposed", "Vascular resistance and blood pressure rise sharply"],
      model: "Circulating catecholamines constrict vessels through alpha-1 receptors and dilate skeletal muscle arterioles through beta-2 receptors. A beta-blocker removes the dilating influence while alpha-mediated constriction continues, so systemic vascular resistance rises and blood pressure can climb dangerously. Alpha-blockade must therefore come first.",
      rule: "Alpha before beta.",
    },
    q2: {
      kind: "recognition",
      stem: "A 29-year-old man develops a blood pressure of 240/130 mmHg, tachycardia and sweating during induction of anaesthesia for a hernia repair. He has several soft skin nodules and multiple light brown patches.",
      prompt: "What is the likely cause of the crisis?",
      keyPoints: ["Crisis triggered by anaesthesia", "Skin signs of neurofibromatosis type 1", "Catecholamine-secreting tumour", "Needs alpha-blockade, not a beta-blocker alone"],
      model: "An undiagnosed phaeochromocytoma in a man with neurofibromatosis type 1. Anaesthetic induction has provoked catecholamine release. The crisis is treated with an intravenous alpha-blocker and the operation is deferred until the tumour has been investigated and treated.",
      answerLabel: "Phaeochromocytoma",
      rule: "Crisis at induction: think catecholamines.",
    },
    q3: {
      kind: "investigation",
      stem: "A 40-year-old woman has resistant hypertension with episodes of headache, sweating and palpitations.",
      lead: "Which is the most appropriate first investigation?",
      options: [
        { text: "Plasma free metanephrines", why: "Correct. A sensitive first-line biochemical test; 24-hour urinary fractionated metanephrines are the alternative." },
        { text: "CT of the adrenal glands", why: "Imaging follows biochemical confirmation; incidental adrenal nodules are common.", errorType: "sequencing" },
        { text: "Random plasma catecholamines", why: "Secretion is episodic, so a single level is often normal between attacks.", errorType: "mechanism" },
        { text: "Aldosterone to renin ratio", why: "Screens for primary aldosteronism, which does not cause paroxysms of sweating and palpitations.", errorType: "discrimination" },
        { text: "Adrenal biopsy", why: "Contraindicated when phaeochromocytoma is possible because it can provoke a crisis.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Prove catecholamine excess biochemically, then localise. Metanephrines are produced continuously by the tumour and so are more reliable than catecholamines.",
      rule: "Biochemistry first, imaging second.",
    },
    q4: {
      kind: "management",
      stem: "A 45-year-old man has a confirmed adrenal phaeochromocytoma. His blood pressure is 170/100 mmHg and his pulse 104 beats per minute. Surgery is planned in three weeks.",
      lead: "Which medicine should be started first?",
      options: [
        { text: "Phenoxybenzamine", why: "Correct. Alpha-blockade first, with volume repletion; a beta-blocker is added afterwards for tachycardia." },
        { text: "Propranolol", why: "A beta-blocker alone leaves alpha vasoconstriction unopposed and can precipitate a crisis.", errorType: "sequencing" },
        { text: "Bendroflumethiazide", why: "He is already volume depleted; a diuretic worsens this.", errorType: "mechanism" },
        { text: "Ramipril", why: "Does not block catecholamine effects and gives no protection during surgery.", errorType: "application" },
        { text: "No medicine until after surgery", why: "Unblocked surgery carries a high risk of intraoperative crisis.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Preoperative preparation is alpha-blockade plus salt and fluid to re-expand the circulation, then a beta-blocker if tachycardia persists.",
      rule: "Alpha-block and refill before theatre.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 32-year-old woman has sudden episodes of palpitations, sweating and fear lasting 15 minutes. Which finding most favours a phaeochromocytoma over panic disorder?",
      lead: "Choose one.",
      options: [
        { text: "Marked hypertension and pallor recorded during an episode", why: "Correct. A large documented pressure rise with pallor reflects catecholamine vasoconstriction." },
        { text: "Tingling around the mouth and in the fingers", why: "Suggests hyperventilation, typical of panic.", errorType: "discrimination" },
        { text: "Episodes triggered by crowded places", why: "A situational trigger favours panic disorder.", errorType: "discrimination" },
        { text: "A feeling of impending doom", why: "Occurs in both conditions.", errorType: "reading" },
        { text: "A resting pulse of 88 beats per minute between episodes", why: "Non-specific.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "The symptoms overlap; the discriminators are objective hypertension during attacks, pallor rather than flushing, and a lack of situational triggers.",
      rule: "Measure the blood pressure during the attack.",
    },
  },
  levels: {
    "Chromaffin cell tumour, sporadic or hereditary": { beginner: "A tumour in the inner adrenal gland" },
    "Unregulated catecholamine release": { beginner: "Bursts of adrenaline-like hormones" },
    "Alpha-1 vasoconstriction": { beginner: "Blood vessels squeeze tight" },
    "Sustained or paroxysmal hypertension": { beginner: "High blood pressure, steady or in attacks" },
    "Attacks of headache, sweating and palpitations": { beginner: "Pounding head, sweating, racing heart" },
    "Contracted plasma volume and postural hypotension": { beginner: "Less blood volume; dizzy on standing" },
    "Raised plasma or urinary metanephrines": { beginner: "Hormone breakdown products are high" },
    "Hypertensive crisis": { beginner: "A sudden, dangerous pressure surge" },
    "Cardiomyopathy, arrhythmia and stroke": { beginner: "Damage to the heart and brain" },
  },
  enquiry: {
    opening: "For decades students learned that one in ten of these tumours was inherited. Genetic testing has shown the true proportion is much higher.",
    questions: [
      {
        question: "Why do variants in genes for a mitochondrial enzyme, succinate dehydrogenase, cause tumours of chromaffin tissue?",
        status: "emerging",
        answer: {
          beginner: "The faulty enzyme lets a chemical build up inside the cell that tricks it into behaving as if it were short of oxygen, which switches on growth signals.",
          student: "Loss of succinate dehydrogenase causes succinate to accumulate. Succinate inhibits the enzymes that mark hypoxia-inducible factor for destruction, so the cell activates hypoxia pathways despite normal oxygen (pseudohypoxia), promoting growth and new vessel formation. VHL variants act on the same pathway.",
          advanced: "Succinate also inhibits other dioxygenases, including DNA and histone demethylases, producing a hypermethylated state that may explain the higher metastatic risk with SDHB variants. Why chromaffin and paraganglionic tissue is so selectively affected is not fully explained.",
        },
        discriminate: "Do tumours with SDH variants show a consistent hypoxia-pathway and methylation signature that other hereditary phaeochromocytomas lack?",
        limits: "The link from the molecular signature to which tumours metastasise is incomplete, and penetrance varies widely within families.",
        claims: ["EN-PHAE-010"],
      },
    ],
  },
  sources: [S.ng136, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-PHAE-010", text: "Chromaffin cell physiology and adrenoceptor actions; continuous metabolism of catecholamines to metanephrines within the tumour; mechanisms of hypertension, paroxysmal symptoms, volume contraction and the hazard of unopposed beta-blockade; triggers and consequences of crisis; catecholamine cardiomyopathy; hereditary syndromes and the pseudohypoxia model of SDH and VHL tumours. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-PHAE-001", text: "Clinic BP 180/120 mmHg or higher: same-day specialist referral if retinal haemorrhage or papilloedema (accelerated hypertension) or life-threatening symptoms such as new confusion, chest pain, signs of heart failure or acute kidney injury; same-day referral if suspected phaeochromocytoma (for example labile or postural hypotension, headache, palpitations, pallor, abdominal pain or diaphoresis). Otherwise investigate target organ damage as soon as possible: if found, consider starting treatment immediately; if not, repeat clinic BP within 7 days.", source: "nice-ng136", locator: "Recommendations 1.5.1 to 1.5.3", review: "unreviewed" },
    { id: "EN-PHAE-020", text: "Plasma free or 24-hour urinary fractionated metanephrines as first-line tests; imaging only after biochemical confirmation; functional imaging and genetic testing; avoiding biopsy; alpha-blockade first with volume repletion, beta-blocker only afterwards; intravenous phentolamine for crisis; adrenalectomy in a specialist centre with postoperative monitoring for hypotension and hypoglycaemia; long-term follow-up. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
