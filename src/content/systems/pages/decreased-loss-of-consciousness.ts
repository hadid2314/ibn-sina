import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Decreased or loss of consciousness (presentation). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against guidance.
 * Brief transient loss of consciousness is covered mainly by the blackouts and faints page; this page centres on the
 * patient who is drowsy or unresponsive now.
 */
export const decreasedLossOfConsciousness: TopicPage = {
  slug: "decreased-loss-of-consciousness",
  vignette: {
    text:
      "A 34-year-old man is found unresponsive in a stairwell. He groans and withdraws his arm to a painful stimulus but does not open his eyes. His breathing is slow and shallow at 6 breaths per minute, oxygen saturation is 88% on air, and his pupils are small and equal. There are no signs of injury.",
    question: "What is the most likely cause of his reduced consciousness, and what do you do first?",
    reveal:
      "Opioid toxicity: reduced consciousness, respiratory depression and pinpoint pupils. Open and support the airway, give oxygen and ventilate with a bag and mask if needed, check capillary glucose, and give naloxone, titrated to restore breathing rather than full wakefulness. Then look for other causes and co-ingestants and observe, because naloxone wears off before many opioids.",
  },
  summary: {
    beginner:
      "Staying awake needs a switch in the brainstem and a working brain on both sides. Consciousness falls when the brainstem is pressed on or damaged, or when the whole brain is poisoned or starved of oxygen or sugar. It is an emergency: the airway and breathing come first.",
    student:
      "Decreased consciousness results from dysfunction of the ascending reticular activating system in the brainstem or of both cerebral hemispheres. Causes are structural (stroke, intracranial haemorrhage, trauma, tumour with herniation) or diffuse (hypoglycaemia, hypoxia, hypercapnia, drugs and alcohol, sepsis, meningitis or encephalitis, electrolyte and endocrine disturbance, hepatic or uraemic encephalopathy, hypothermia, post-ictal state, non-convulsive status epilepticus). Assess with ABCDE and the Glasgow Coma Scale (GCS); check glucose early ('don't ever forget glucose'). A GCS of 8 or less usually means the airway is at risk. Focal signs or unequal pupils suggest a structural cause.",
    advanced:
      "Pupils help separate metabolic from structural coma: pupillary light reflexes are usually preserved in metabolic and toxic coma even when other brainstem reflexes are lost, while a unilateral fixed dilated pupil suggests uncal herniation compressing the third nerve. Locked-in syndrome and psychogenic unresponsiveness must not be mistaken for coma.",
  },
  normal: {
    beginner: "A network in the brainstem keeps the brain switched on, and the outer brain on both sides creates awareness.",
    student:
      "Arousal depends on the ascending reticular activating system projecting from the upper brainstem through the thalamus to both hemispheres. Awareness needs functioning cerebral cortex. A unilateral hemisphere lesion does not reduce consciousness unless it compresses the brainstem or the other hemisphere.",
    advanced: "The brain cannot store glucose or oxygen, so consciousness fails within seconds of global ischaemia and within minutes of severe hypoglycaemia.",
  },
  keyPoints: [
    "ABCDE first; check capillary glucose in every patient with reduced consciousness.",
    "GCS of 8 or less: the airway is at risk; call for anaesthetic help.",
    "Pinpoint pupils and slow breathing: opioids; give naloxone.",
    "Unequal pupils or focal signs: structural cause; urgent CT head.",
    "Fever with reduced consciousness: treat for meningitis or encephalitis without delay.",
  ],
  mechanism: [
    {
      id: "aras",
      kind: "trigger",
      label: "Brainstem arousal system and both hemispheres maintain consciousness",
      why: {
        beginner: "The brainstem wakes the brain; both halves of the brain make awareness.",
        student: "Coma needs either brainstem dysfunction or bilateral hemispheric dysfunction.",
      },
      claims: ["NEP-LOC-010"],
    },
    {
      id: "supply",
      kind: "process",
      label: "Failed supply: hypoglycaemia, hypoxia, hypoperfusion",
      from: [{ id: "aras", verb: "fails when starved by", type: "causes" }],
      why: {
        beginner: "Without sugar, oxygen or blood flow the brain switches off quickly.",
        student: "Hypoglycaemia (insulin, sulfonylureas, alcohol), hypoxia, hypercapnia in respiratory failure, shock and cardiac arrest cause global dysfunction.",
      },
      claims: ["NEP-LOC-010"],
    },
    {
      id: "toxic",
      kind: "process",
      label: "Toxic and metabolic depression of the whole brain",
      from: [{ id: "aras", verb: "is suppressed by", type: "causes" }],
      why: {
        beginner: "Drugs, alcohol, infections and organ failure can poison the brain.",
        student: "Opioids, benzodiazepines, alcohol, sedatives; sepsis; hepatic and uraemic encephalopathy; hyponatraemia, hypercalcaemia; hypothyroidism; hypothermia.",
      },
      claims: ["NEP-LOC-010"],
    },
    {
      id: "structural",
      kind: "process",
      label: "Structural lesion compresses or damages the brainstem",
      from: [{ id: "aras", verb: "is compressed or destroyed by", type: "causes" }],
      why: {
        beginner: "A bleed, stroke, injury or tumour can squeeze or damage the brainstem.",
        student: "Brainstem stroke or haemorrhage directly; a large hemisphere mass (haematoma, tumour, swollen infarct) raises intracranial pressure and causes herniation.",
      },
      claims: ["NEP-LOC-010"],
    },
    {
      id: "electrical",
      kind: "process",
      label: "Seizure activity and the post-ictal state",
      from: [{ id: "aras", verb: "is disrupted by", type: "causes" }],
      why: {
        beginner: "After a fit, or during an ongoing fit that does not show, the person may stay drowsy.",
        student: "Post-ictal drowsiness should improve; persistent unresponsiveness may be non-convulsive status epilepticus, diagnosed on EEG.",
      },
      claims: ["NEP-LOC-010"],
    },
    {
      id: "gcs",
      kind: "sign",
      label: "Reduced GCS; pupils and focal signs separate structural from metabolic",
      from: [
        { id: "supply", verb: "lowers", type: "causes" },
        { id: "toxic", verb: "lowers, with reactive pupils,", type: "causes" },
        { id: "structural", verb: "lowers, with focal signs,", type: "causes" },
      ],
      predict: "A comatose patient has a fixed dilated left pupil and a right hemiparesis. Structural or metabolic?",
      why: {
        beginner: "A scoring system measures how responsive the person is; the pupils and limb movements give clues to the cause.",
        student: "GCS: eyes 1 to 4, verbal 1 to 5, motor 1 to 6. Reactive symmetrical pupils without focal signs favour metabolic or toxic causes; pinpoint pupils suggest opioids or pontine lesion; a unilateral fixed dilated pupil suggests herniation.",
      },
      claims: ["NEP-LOC-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Glucose, gases, bloods, toxicology, CT head",
      from: [{ id: "gcs", verb: "guides", type: "reveals" }],
      why: {
        beginner: "Blood sugar, oxygen levels, blood tests and a head scan find the cause.",
        student: "Capillary glucose; arterial blood gas (oxygen, carbon dioxide, acid-base, lactate); sodium, calcium, renal and liver function, ammonia if liver disease; paracetamol and salicylate levels; CT head if structural cause or no clear explanation; lumbar puncture when safe if infection suspected.",
      },
      claims: ["NEP-LOC-020"],
    },
    {
      id: "airway",
      kind: "complication",
      label: "Airway obstruction, aspiration and herniation",
      from: [
        { id: "gcs", verb: "when low leads to", type: "risk" },
        { id: "structural", verb: "if untreated causes", type: "risk" },
      ],
      why: {
        beginner: "A deeply unconscious person can choke on their tongue or vomit, and rising pressure in the skull can be fatal.",
        student: "Loss of airway tone and protective reflexes causes obstruction and aspiration; expanding lesions progress to herniation with Cushing response (hypertension, bradycardia) and death.",
      },
      claims: ["NEP-LOC-010"],
    },
  ],
  mindMap: [
    { label: "Supply", items: ["Hypoglycaemia", "Hypoxia", "Hypercapnia", "Shock", "Cardiac arrest"] },
    { label: "Toxic and metabolic", items: ["Opioids", "Alcohol", "Benzodiazepines", "Sepsis", "Hepatic encephalopathy", "Uraemia", "Hyponatraemia", "Hypothermia", "Hypothyroidism"] },
    { label: "Structural", items: ["Intracranial haemorrhage", "Stroke", "Head injury", "Tumour", "Brainstem lesion"] },
    { label: "Infective and electrical", items: ["Meningitis", "Encephalitis", "Post-ictal state", "Non-convulsive status epilepticus"] },
    { label: "Red flags", items: ["GCS 8 or less", "Unequal or fixed pupils", "Focal signs", "Fever or rash", "Falling GCS", "Cushing response"] },
    { label: "Key tests", items: ["Capillary glucose", "Arterial blood gas", "Paracetamol and salicylate levels", "CT head", "Lumbar puncture when safe"] },
  ],
  presentation: {
    symptoms: [
      { text: "Witness history: onset, preceding headache, seizure, trauma, drugs or alcohol", node: "aras", presents: ["blackouts-and-faints", "head-injury"] },
      { text: "Known diabetes, epilepsy, liver or kidney disease", node: "toxic" },
      { text: "Empty packets, prescriptions or drug paraphernalia", node: "toxic", presents: ["overdose", "poisoning"] },
      { text: "Sudden severe headache before collapse", node: "structural", presents: ["headache"] },
    ],
    signs: [
      { text: "GCS, pupil size and reactivity, and limb movements", node: "gcs" },
      { text: "Pinpoint pupils with slow breathing", node: "toxic" },
      { text: "Unilateral fixed dilated pupil or hemiparesis", node: "structural" },
      { text: "Fever, neck stiffness or non-blanching rash", node: "toxic", presents: ["fever", "purpuric-petechial-rash"] },
      { text: "Snoring or gurgling breathing, vomit in the airway", node: "airway" },
      { text: "Tongue bitten, incontinence, subtle twitching", node: "electrical", presents: ["fits-seizures"] },
    ],
    labs: [
      { text: "Low capillary glucose", node: "supply" },
      { text: "Hypoxia, hypercapnia or acidosis on blood gas", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment with GCS, pupils and capillary glucose",
        shows: {
          beginner: "Checks breathing, circulation, responsiveness, pupils and blood sugar straight away.",
          student: "Finds immediately treatable causes (hypoglycaemia, hypoxia, opioids) and a baseline to track deterioration.",
        },
        node: "gcs",
        claims: ["NEP-LOC-020"],
      },
      { test: "Arterial blood gas; FBC, sodium, calcium, renal and liver function, CRP; blood cultures; paracetamol and salicylate levels; ECG", shows: "Hypoxia, hypercapnia, metabolic causes, sepsis, co-ingested drugs, arrhythmia.", node: "tests", claims: ["NEP-LOC-020"] },
    ],
    confirmatory: [
      { test: "Urgent CT head when there are focal signs, unequal pupils, trauma, anticoagulation or no clear cause", shows: "Haemorrhage, infarction, mass effect, hydrocephalus.", node: "structural", claims: ["NEP-LOC-001", "NEP-LOC-020"] },
    ],
    definitive: [
      { test: "Lumbar puncture when safe if infection is suspected; EEG if non-convulsive status is possible", shows: "Meningitis or encephalitis; ongoing seizure activity.", node: "electrical", claims: ["NEP-LOC-002", "NEP-LOC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Airway: head tilt and chin lift or jaw thrust (with cervical spine protection if trauma), suction, airway adjuncts, recovery position if breathing and no injury; oxygen", claims: ["NEP-LOC-020"] },
      { action: "Treat hypoglycaemia with intravenous glucose; give parenteral thiamine if alcohol misuse or malnutrition is likely", claims: ["NEP-LOC-020"] },
      { action: "Suspected opioid toxicity with respiratory depression: naloxone, titrated to breathing", claims: ["NEP-LOC-020"] },
    ],
    firstLine: [
      { action: "Suspected meningitis or encephalitis: blood cultures and immediate empirical intravenous antibiotics and aciclovir", claims: ["NEP-LOC-002", "NEP-LOC-020"] },
      { action: "Treat seizures; correct hypothermia, electrolyte and acid-base disturbance", claims: ["NEP-LOC-003", "NEP-LOC-020"] },
    ],
    definitive: [
      { action: "Treat the cause: neurosurgery for haematoma or hydrocephalus, stroke pathway, specific antidotes for poisoning", claims: ["NEP-LOC-020"] },
    ],
    escalation: [
      { action: "GCS of 8 or less, falling GCS or unprotected airway: anaesthetic and critical care review for airway protection; discuss intracranial lesions with neurosurgery", claims: ["NEP-LOC-020"] },
    ],
  },
  reasoning: [
    { answer: "The brainstem arousal system and both hemispheres together maintain consciousness." },
    { answer: "Failed supply, toxins, metabolic disturbance, seizures or a lesion compressing the brainstem disrupt them." },
    { answer: "Falling responsiveness, loss of airway protection, aspiration and, with mass lesions, herniation." },
    { answer: "Reduced GCS with clues in pupils, breathing pattern, focal signs and the scene." },
    { answer: "Most likely: drugs and alcohol, hypoglycaemia, post-ictal state, sepsis, stroke. Most dangerous: intracranial haemorrhage with herniation, meningitis, hypoxia, hypoglycaemia, mixed overdose." },
    { answer: "GCS 8 or less, falling GCS, unequal pupils, focal signs, fever with rash, Cushing response." },
    { answer: "Protect airway and breathing, correct glucose, give specific antidotes, then image and treat the cause." },
    { answer: "Focal signs or unequal pupils move the priority to urgent CT and neurosurgical discussion." },
  ],
  twist: {
    change: "The same man has a boggy swelling over the left temple, his left pupil is dilated and sluggish, and his right arm moves less than his left.",
    consequence: "Head injury with a lateralising pupil and hemiparesis suggests an expanding haematoma: protect the airway, emergency CT head and immediate neurosurgical referral. Naloxone alone would miss this.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a large stroke in one hemisphere may leave a patient awake, but a small haemorrhage in the upper brainstem causes coma.",
      prompt: "Where is the arousal system?",
      keyPoints: ["Arousal comes from the brainstem reticular activating system", "Awareness needs at least one functioning hemisphere and its activation", "A unilateral hemisphere lesion leaves arousal intact", "A brainstem lesion knocks out arousal for the whole brain"],
      model: "Consciousness needs the brainstem arousal system and cortical awareness. One damaged hemisphere leaves the other and the brainstem working, so the patient stays awake. A small brainstem lesion disables arousal to both hemispheres, causing coma. A large hemisphere lesion only causes coma when swelling compresses the brainstem.",
      rule: "Coma = brainstem or both hemispheres.",
    },
    q2: {
      kind: "recognition",
      stem: "A 22-year-old is drowsy with a GCS of 9, fever, neck stiffness and a non-blanching rash on the legs.",
      prompt: "What is the dangerous diagnosis and what should not be delayed?",
      keyPoints: ["Fever, reduced consciousness, neck stiffness", "Non-blanching rash", "Meningococcal meningitis or septicaemia", "Immediate intravenous antibiotics; do not wait for lumbar puncture"],
      model: "Meningococcal disease. Give empirical intravenous antibiotics immediately after blood cultures, support the airway and circulation, and escalate to critical care. Lumbar puncture is deferred while consciousness is reduced.",
      answerLabel: "Meningococcal disease",
      rule: "Rash, fever, drowsy: antibiotics now.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 68-year-old with cirrhosis is drowsy and confused, with a flapping tremor, reactive equal pupils and no focal signs.",
      lead: "Which type of cause is most likely?",
      options: [
        { text: "Metabolic encephalopathy (hepatic)", why: "Correct. Asterixis, reactive pupils and no focal signs in liver disease." },
        { text: "Uncal herniation", why: "Would be expected to give a fixed dilated pupil and focal signs.", errorType: "discrimination" },
        { text: "Opioid toxicity", why: "Pupils would be pinpoint, with slow breathing.", errorType: "reading" },
        { text: "Brainstem stroke", why: "Usually gives cranial nerve and long-tract signs.", errorType: "discrimination" },
        { text: "Psychogenic unresponsiveness", why: "Asterixis is an objective metabolic sign.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Reactive pupils and no focal signs favour metabolic causes; still check glucose, look for a precipitant (infection, bleeding, constipation, drugs), and image if a fall is possible.",
      rule: "Reactive pupils, no focal signs: think metabolic.",
    },
    q4: {
      kind: "investigation",
      stem: "A 50-year-old is brought in with a GCS of 10. The paramedics found him at home; nobody knows what happened.",
      lead: "Which test should be done first?",
      options: [
        { text: "Capillary glucose", why: "Correct. Quick, bedside, and hypoglycaemia is immediately treatable." },
        { text: "CT head", why: "Important, but only after ABC and glucose.", errorType: "sequencing" },
        { text: "Lumbar puncture", why: "Unsafe before imaging in an unexplained reduced GCS and not the first test.", errorType: "sequencing" },
        { text: "EEG", why: "Later, if non-convulsive status is suspected.", errorType: "sequencing" },
        { text: "Urine drug screen", why: "Slow and rarely changes the first-hour plan.", errorType: "application" },
      ],
      correct: 0,
      explanation: "After airway and breathing, check glucose in every patient with reduced consciousness.",
      rule: "Don't ever forget glucose.",
    },
    q5: {
      kind: "management",
      stem: "An unresponsive man has snoring respirations, a GCS of 7 and vomit around his mouth. Oxygen saturation is 89%.",
      lead: "What is the first action?",
      options: [
        { text: "Open and clear the airway, give oxygen and call for anaesthetic help", why: "Correct. A GCS of 8 or less with obstruction needs airway support and likely definitive protection." },
        { text: "Send for CT head", why: "Moving an unprotected airway to the scanner is unsafe.", errorType: "sequencing" },
        { text: "Give flumazenil", why: "Can precipitate seizures and does not secure the airway.", errorType: "knowledge" },
        { text: "Wait for blood gas results", why: "Delay with an obstructed airway is dangerous.", errorType: "threshold" },
        { text: "Sit him upright in a chair", why: "Does not protect the airway in a deeply unconscious patient.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Airway first: suction, positioning, adjuncts, oxygen and early anaesthetic help when GCS is 8 or less.",
      rule: "GCS 8, intubate (or get help to).",
      safetyCritical: true,
    },
  },
  levels: {
    "Brainstem arousal system and both hemispheres maintain consciousness": { beginner: "The brainstem keeps the brain switched on" },
    "Failed supply: hypoglycaemia, hypoxia, hypoperfusion": { beginner: "Not enough sugar, oxygen or blood" },
    "Toxic and metabolic depression of the whole brain": { beginner: "Drugs or illness poison the brain" },
    "Structural lesion compresses or damages the brainstem": { beginner: "A bleed or swelling squeezes the brainstem" },
    "Seizure activity and the post-ictal state": { beginner: "A fit, or drowsiness after one" },
    "Reduced GCS; pupils and focal signs separate structural from metabolic": { beginner: "Responsiveness score and pupils give clues" },
    "Glucose, gases, bloods, toxicology, CT head": { beginner: "Tests and a scan find the cause" },
    "Airway obstruction, aspiration and herniation": { beginner: "Choking, inhaled vomit, or brain squeezed" },
  },
  enquiry: {
    opening: "Some patients who appear completely unresponsive show brain activity on scanning when asked to imagine playing tennis.",
    questions: [
      {
        question: "How well does bedside examination detect awareness in patients who cannot move or speak?",
        status: "emerging",
        answer: {
          beginner: "Some people who seem unaware may be partly aware but unable to show it.",
          student: "Functional MRI and EEG studies suggest that a minority of patients judged unresponsive at the bedside can follow commands mentally. This 'covert awareness' is not detected by the GCS.",
          advanced: "Repeated structured assessments reduce misdiagnosis between vegetative and minimally conscious states, but how often covert awareness occurs, and what it means for prognosis and decisions, is still being worked out.",
        },
        discriminate: "Long-term outcomes of patients with and without covert command-following would show whether it predicts recovery.",
        limits: "Specialised tests are not widely available, and a negative test does not prove absence of awareness.",
        claims: ["NEP-LOC-010"],
      },
    ],
  },
  sources: [S.ng217, S.ng240, S.ng232, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEP-LOC-010", text: "The ascending reticular activating system and bilateral hemispheric basis of consciousness; supply, toxic-metabolic, structural and seizure-related causes of coma; GCS components; pupil signs in metabolic, opioid and herniation states; airway loss, aspiration and herniation with Cushing response; covert awareness research. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEP-LOC-001", text: "Adults: CT head within 1 hour for GCS 12 or less initially, below 15 at 2 hours, suspected open, depressed or basal skull fracture, post-traumatic seizure, focal deficit or more than one vomit; within 8 hours with loss of consciousness or amnesia plus age 65 or over, bleeding disorder, dangerous mechanism or over 30 minutes' retrograde amnesia; consider within 8 hours on anticoagulant or antiplatelet (not aspirin alone); separate under-16 criteria; CT not MRI first, no skull X-ray; CT cervical spine criteria; ABC first, intoxication assumed only after brain injury excluded; early airway help at GCS 8 or less; consider tranexamic acid at GCS 12 or less within 2 hours; reversal of anticoagulation; admission criteria; neurosurgical discussion criteria.", source: "nice-ng232", locator: "Recommendations 1.3.17, 1.4.1 to 1.4.16, 1.5.1 to 1.5.13, 1.6.1 to 1.6.11, 1.9.1", review: "unreviewed" },
    { id: "NEP-LOC-002", text: "Emergency transfer; pre-hospital IV or IM ceftriaxone or benzylpenicillin for strongly suspected meningococcal disease unless it delays transfer, and for meningitis only if transfer is significantly delayed; senior assessment; antibiotics within 1 hour of arrival after bloods and, if safe and not delaying, LP; blood tests including whole-blood PCR and HIV test; throat swab; no routine imaging before LP, imaging criteria and LP contraindications; CSF tests within 4 hours; ceftriaxone (cefotaxime if contraindicated), amoxicillin for Listeria risk, no routine aciclovir; organism-specific durations; IV ceftriaxone 5 days for meningococcal disease; dexamethasone over 3 months, continued only for pneumococcus or Hib; no routine steroids in meningococcal disease.", source: "nice-ng240", locator: "Recommendations 1.2.1 to 1.8.7", review: "unreviewed" },
    { id: "NEP-LOC-003", text: "Convulsive status epilepticus is a seizure lasting 5 minutes or more: resuscitate; follow an emergency plan if available, otherwise buccal midazolam or rectal diazepam in the community or IV lorazepam with access; second dose if not stopped 5 to 10 minutes after the first; then IV levetiracetam, phenytoin or valproate (levetiracetam may be quicker with fewer adverse effects), then an alternative second-line option, then phenobarbital or general anaesthesia under expert guidance; be aware of hypoglycaemia, eclampsia, alcohol withdrawal, non-adherence and dissociative seizures.", source: "nice-ng217", locator: "Recommendations 7.1.1 to 7.1.12", review: "unreviewed" },
    { id: "NEP-LOC-020", text: "Assessment and management of reduced consciousness: ABCDE, GCS, pupils, capillary glucose, blood gas, bloods, paracetamol and salicylate levels, ECG, CT head when indicated, lumbar puncture when safe, EEG; airway manoeuvres and oxygen, glucose, thiamine, titrated naloxone, empirical antibiotics and aciclovir, seizure treatment, specific antidotes; anaesthetic help when GCS is 8 or less; neurosurgical discussion. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
