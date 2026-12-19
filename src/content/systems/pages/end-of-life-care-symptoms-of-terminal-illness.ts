import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * End of life care and symptoms of terminal illness: a situational presentation built as a decision pathway, from
 * advanced incurable illness to symptom causes (pain, breathlessness, nausea, agitation, secretions, constipation),
 * reversible causes and emergencies, recognition of the last days of life, and anticipatory prescribing. No doses.
 * Teaching draft, not clinically reviewed. Management points come from general UK teaching and have not yet been
 * checked against UK guidance.
 */
export const endOfLifeCareSymptomsOfTerminalIllness: TopicPage = {
  slug: "end-of-life-care-symptoms-of-terminal-illness",
  vignette: {
    text:
      "A 68-year-old man with metastatic prostate cancer is visited at home by his GP. Over the past week he has become more tired, confused at times, constipated and thirsty, and he is now mostly in bed. He takes regular oral morphine for bone pain. His wife wants to know whether he is dying and asks that he stays at home if possible.",
    question: "Is he dying, or is something reversible going on, and what should be put in place?",
    reveal:
      "Confusion, constipation, thirst and fatigue in a man with bone metastases suggest hypercalcaemia of malignancy, which is reversible; opioid toxicity, infection and constipation itself are other causes to check. A blood test for corrected calcium and kidney function should be done if he and his wife want treatment that could help, after discussing what matters to him. Whatever the result, the GP should talk openly about the possibility that he is approaching the end of life, record his wishes and preferred place of care, consider a do not attempt cardiopulmonary resuscitation decision, and prescribe anticipatory medicines for pain, agitation, nausea and secretions so they are available at home if needed.",
  },
  summary: {
    beginner:
      "People with an illness that cannot be cured often have symptoms such as pain, breathlessness, sickness, constipation, confusion or restlessness. Good end of life care treats these symptoms, looks for causes that can be fixed, and plans ahead with the person and family about what they want, including where they would like to die. In the last days of life, medicines are prescribed in advance (often as injections under the skin) so that symptoms can be eased quickly, and the focus is on comfort.",
    student:
      "Approach: assess each symptom for its cause, treat reversible causes in line with the person's wishes, and use symptom-specific treatment. Pain: use the analgesic ladder, opioids for moderate to severe pain, with laxatives prescribed alongside; adjuvants for neuropathic or bone pain; consider radiotherapy for bone metastases. Breathlessness: treat causes (effusion, anaemia, infection), fan and positioning, low-dose opioids, benzodiazepines for associated anxiety. Nausea: choose the antiemetic by mechanism (for example haloperidol for chemical causes, cyclizine for raised intracranial pressure or gut causes, metoclopramide for gastric stasis, levomepromazine broad-spectrum). Look for oncological emergencies: hypercalcaemia, metastatic spinal cord compression, superior vena cava obstruction and neutropenic sepsis. Last days of life: recognise dying, review and stop non-essential medicines and tests, discuss hydration, give mouth care, and prescribe anticipatory medicines for pain, breathlessness, agitation, nausea and respiratory secretions, with a continuous subcutaneous infusion (syringe driver) when the oral route is lost.",
    advanced:
      "Prognosis is uncertain, so plans should allow for recovery as well as death. Opioid choice changes in renal impairment, because morphine metabolites accumulate and cause toxicity (drowsiness, myoclonus, hallucinations); alternatives such as oxycodone or alfentanil are chosen with specialist advice. Terminal agitation needs a search for reversible causes (pain, urinary retention, constipation, hypoxia, medicines) before sedation. Respiratory secretions distress families more than they appear to distress the patient, and antisecretory medicines work best when started early.",
  },
  normal: {
    beginner: "Symptoms come from the illness, from its effects on other parts of the body, or from treatment. Many can be eased, and some can be reversed.",
    student: "Pain is transmitted by nociceptive pathways and modulated centrally; nausea arises from the chemoreceptor trigger zone, gut, vestibular system and cortex, each with different receptors; breathlessness reflects increased respiratory drive and work relative to ability to breathe.",
    advanced: "Total pain includes physical, psychological, social and spiritual dimensions; treating only the physical component often leaves suffering unrelieved.",
  },
  keyPoints: [
    "Assess the cause of each symptom; treat reversible causes if the person wishes.",
    "Prescribe a laxative whenever an opioid is started.",
    "Choose antiemetics by the mechanism of nausea.",
    "Do not miss hypercalcaemia, spinal cord compression, superior vena cava obstruction or neutropenic sepsis.",
    "In the last days: recognise dying, stop non-essentials, prescribe anticipatory medicines, plan with the family.",
  ],
  mechanism: [
    {
      id: "illness",
      kind: "trigger",
      label: "Advanced, incurable illness progresses",
      why: {
        beginner: "As a serious illness grows, it affects more of the body and causes more symptoms.",
        student: "Cancer, organ failure, neurodegenerative disease and frailty all reach a phase where care shifts towards comfort and planning ahead.",
      },
      claims: ["OTP-EOL-010"],
    },
    {
      id: "tissue",
      kind: "process",
      label: "Tumour or disease damages tissues and nerves",
      from: [{ id: "illness", verb: "causes", type: "causes" }],
      why: {
        beginner: "Disease pressing on or growing into bones, organs or nerves causes pain.",
        student: "Nociceptive pain from bone or viscera and neuropathic pain from nerve injury; breathlessness from lung involvement, effusion or anaemia.",
      },
      claims: ["OTP-EOL-010"],
    },
    {
      id: "metabolic",
      kind: "process",
      label: "Metabolic and chemical disturbance",
      from: [{ id: "illness", verb: "causes", type: "causes" }],
      why: {
        beginner: "The illness can upset the body's chemistry, causing sickness, sleepiness and confusion.",
        student: "Hypercalcaemia, uraemia, liver failure, infection and medicines act on the chemoreceptor trigger zone and the brain, causing nausea and delirium.",
      },
      claims: ["OTP-EOL-010"],
    },
    {
      id: "treatment",
      kind: "process",
      label: "Treatment side effects, especially opioids",
      from: [{ id: "tissue", verb: "is treated with opioids, which cause", type: "causes" }],
      predict: "Why should a laxative be prescribed every time a regular opioid is started?",
      why: {
        beginner: "Strong painkillers slow the bowel and can cause drowsiness or confusion, especially if the kidneys are failing.",
        student: "Opioids slow gut transit (constipation in almost everyone, without tolerance), cause nausea early, and accumulate in renal impairment causing drowsiness, myoclonus and hallucinations.",
      },
      claims: ["OTP-EOL-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Pain, breathlessness, nausea, constipation, agitation",
      from: [
        { id: "tissue", verb: "produces", type: "causes" },
        { id: "metabolic", verb: "produces", type: "causes" },
        { id: "treatment", verb: "adds", type: "causes" },
      ],
      why: {
        beginner: "Several causes often add together, so a person may have many symptoms at once.",
        student: "Assess each symptom: site, character, timing and triggers, and its likely mechanism, which guides the choice of treatment.",
      },
      claims: ["OTP-EOL-010"],
    },
    {
      id: "calcium",
      kind: "lab",
      label: "Raised corrected calcium, renal impairment or infection",
      from: [{ id: "metabolic", verb: "is revealed by", type: "reveals" }],
      why: {
        beginner: "Blood tests can find a treatable cause such as a high calcium level.",
        student: "Corrected calcium, urea, creatinine and electrolytes, and markers of infection, if the result would change care and the person agrees.",
      },
      claims: ["OTP-EOL-020"],
    },
    {
      id: "emergency",
      kind: "complication",
      label: "Oncological emergency: spinal cord compression, SVC obstruction, sepsis",
      from: [{ id: "tissue", verb: "can suddenly cause", type: "risk" }],
      why: {
        beginner: "Some problems need urgent treatment because they can cause paralysis or death quickly.",
        student: "Metastatic spinal cord compression (back pain, weakness, sensory level, sphincter change), superior vena cava (SVC) obstruction, neutropenic sepsis and hypercalcaemia need urgent action if consistent with the person's goals.",
      },
      claims: ["OTP-EOL-010", "OTP-EOL-020"],
    },
    {
      id: "dying",
      kind: "sign",
      label: "Last days of life: bedbound, drowsy, minimal intake, breathing changes",
      from: [{ id: "illness", verb: "eventually shows as", type: "reveals" }],
      why: {
        beginner: "Near the end, people sleep more, eat and drink very little, and their breathing and skin change.",
        student: "Profound weakness, reduced consciousness, difficulty swallowing, changes in breathing pattern, noisy respiratory secretions and peripheral mottling; reversible causes considered first.",
      },
      claims: ["OTP-EOL-010"],
    },
    {
      id: "anticipatory",
      kind: "process",
      label: "Anticipatory medicines and comfort-focused plan",
      from: [{ id: "dying", verb: "prompts", type: "causes" }],
      why: {
        beginner: "Medicines are prescribed in advance so that nurses can ease pain, sickness, restlessness or noisy breathing quickly.",
        student: "Subcutaneous as-required medicines for pain and breathlessness (an opioid), agitation (a benzodiazepine such as midazolam), nausea (an antiemetic) and secretions (an antimuscarinic); a syringe driver when regular doses are needed; stop non-essential medicines and observations.",
      },
      claims: ["OTP-EOL-001", "OTP-EOL-020"],
    },
  ],
  mindMap: [
    { label: "Symptoms", items: ["Pain", "Breathlessness", "Nausea and vomiting", "Constipation", "Agitation and delirium", "Respiratory secretions", "Fatigue", "Low mood and anxiety"] },
    { label: "Reversible causes", items: ["Hypercalcaemia", "Opioid toxicity", "Infection", "Constipation", "Urinary retention", "Pleural effusion", "Anaemia"] },
    { label: "Emergencies", items: ["Metastatic spinal cord compression", "Superior vena cava obstruction", "Neutropenic sepsis", "Hypercalcaemia", "Major haemorrhage"] },
    { label: "Anticipatory medicines", items: ["Opioid for pain and breathlessness", "Midazolam for agitation", "Antiemetic", "Antimuscarinic for secretions", "Syringe driver"] },
    { label: "Planning", items: ["Advance care plan", "Preferred place of care and death", "DNACPR decision", "Hydration discussion", "Family support", "Specialist palliative care"] },
  ],
  presentation: {
    symptoms: [
      { text: "Pain, including bone or nerve pain", node: "tissue", presents: ["pain-management-acute-and-chronic", "bone-pain"] },
      { text: "Breathlessness at rest", node: "tissue", presents: ["breathlessness"] },
      { text: "Nausea, vomiting and constipation", node: "symptoms", presents: ["nausea", "vomiting", "constipation-presentation"] },
      { text: "Confusion, restlessness or agitation", node: "metabolic", presents: ["confusion-acute-and-chronic", "agitation"] },
      { text: "New back pain with leg weakness or numbness", node: "emergency", presents: ["back-pain", "limb-weakness"], claims: ["OTP-EOL-020"] },
    ],
    signs: [
      { text: "Drowsiness, myoclonus or pinpoint pupils on opioids", node: "treatment" },
      { text: "Bedbound, minimal intake, mottled skin, changing breathing", node: "dying", presents: ["death-and-dying"] },
      { text: "Noisy breathing from secretions in the last hours or days", node: "dying" },
      { text: "Swollen face and arm with distended neck veins", node: "emergency" },
    ],
    labs: [
      { text: "Raised corrected calcium", node: "calcium", presents: ["electrolyte-abnormalities"], claims: ["OTP-EOL-020"] },
      { text: "Rising creatinine (opioid accumulation risk)", node: "calcium", claims: ["OTP-EOL-020"] },
      { text: "Low neutrophils with fever after chemotherapy", node: "emergency", presents: ["fever"], claims: ["OTP-EOL-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Symptom history and examination, including medicines review and bladder and bowel check",
        shows: {
          beginner: "What is causing each symptom, including things that are easy to fix.",
          student: "Mechanism of pain, breathlessness or nausea; opioid toxicity; constipation and urinary retention as causes of agitation.",
        },
        node: "symptoms",
        claims: ["OTP-EOL-001", "OTP-EOL-020"],
      },
      { test: "Bloods (corrected calcium, renal function, full blood count) if they would change care", shows: "Hypercalcaemia, renal impairment affecting opioid choice, anaemia, infection.", node: "calcium", claims: ["OTP-EOL-001", "OTP-EOL-020"] },
    ],
    confirmatory: [
      { test: "Imaging guided by goals: chest X-ray for effusion, urgent MRI of the whole spine for suspected cord compression", shows: "Effusion that could be drained; spinal cord compression that needs urgent treatment.", node: "emergency", claims: ["OTP-EOL-020"] },
    ],
    definitive: [
      { test: "Multidisciplinary review, with specialist palliative care for complex symptoms", shows: "Whether the person is likely to be in the last days of life and what reversible problems remain.", node: "dying", claims: ["OTP-EOL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat distressing symptoms promptly and look for reversible causes; manage oncological emergencies urgently if consistent with the person's wishes", claims: ["OTP-EOL-020"] },
    ],
    firstLine: [
      { action: "Pain: regular analgesia by the ladder, opioid for moderate to severe pain with a laxative and an as-required dose; adjuvants for neuropathic pain; radiotherapy for painful bone metastases", claims: ["OTP-EOL-020"] },
      { action: "Nausea: choose the antiemetic by mechanism; breathlessness: treat causes, fan and positioning, consider an opioid, a benzodiazepine or both; no routine oxygen unless hypoxaemic", claims: ["OTP-EOL-001", "OTP-EOL-020"] },
      { action: "Hypercalcaemia: intravenous fluids and a bisphosphonate, if appropriate to goals", claims: ["OTP-EOL-020"] },
    ],
    definitive: [
      { action: "Last days of life: stop non-essential medicines and observations, give mouth care, discuss hydration, and prescribe anticipatory subcutaneous medicines for pain, agitation, nausea and secretions", claims: ["OTP-EOL-001"] },
      { action: "Consider a syringe pump if more than 2 or 3 as-required doses are needed in 24 hours; give injections subcutaneously or intravenously, not intramuscularly", claims: ["OTP-EOL-001"] },
    ],
    escalation: [
      { action: "Complex or uncontrolled symptoms, or renal impairment affecting opioid choice: involve specialist palliative care", claims: ["OTP-EOL-001", "OTP-EOL-020"] },
      { action: "Advance care planning: preferred place of care and death, DNACPR decision, and family support, reviewed as things change", claims: ["OTP-EOL-020"] },
    ],
  },
  reasoning: [
    { answer: "Symptoms arise from disease in tissues and nerves, from chemical disturbance, and from treatment; each has a mechanism that guides treatment." },
    { answer: "Advanced illness damages tissues, disturbs metabolism and requires medicines that add side effects, while the person weakens." },
    { answer: "Pain, breathlessness, nausea, constipation and agitation, oncological emergencies, and in time the last days of life." },
    { answer: "Many symptoms at once, often with fatigue, poor intake and confusion; in the last days, bedbound, drowsy and with breathing changes." },
    { answer: "Most likely: progression of disease and medicine side effects. Reversible: hypercalcaemia, opioid toxicity, infection, constipation, urinary retention. Must not miss: spinal cord compression, SVC obstruction, neutropenic sepsis." },
    { answer: "New back pain with neurological signs, facial swelling, fever after chemotherapy, rapid confusion, and uncontrolled pain." },
    { answer: "Treat causes in line with the person's wishes, treat each symptom by mechanism, and plan ahead with anticipatory medicines and the family." },
    { answer: "Renal impairment changes opioid choice; a reversible cause or an emergency changes the pace; recognising dying shifts care fully to comfort." },
  ],
  twist: {
    change: "His corrected calcium is high. He and his wife want treatment if it might make him more comfortable and clearer.",
    consequence: "Intravenous fluids and a bisphosphonate may improve confusion, thirst and constipation within days; the team still records his wishes and anticipatory medicines in case he deteriorates.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient taking regular morphine with worsening kidney function may become drowsy and develop jerking movements.",
      prompt: "Think about how morphine is cleared.",
      keyPoints: ["Morphine is metabolised in the liver", "Active metabolites cleared by the kidney", "Accumulate in renal impairment", "Cause sedation, myoclonus, hallucinations", "Reduce dose or switch opioid with advice"],
      model: "Morphine is metabolised to active metabolites that are excreted by the kidneys. When kidney function falls they accumulate and cause opioid toxicity: drowsiness, myoclonic jerks, hallucinations and confusion. The dose should be reduced or the opioid changed with specialist advice.",
      rule: "Failing kidneys plus morphine: think toxicity.",
    },
    q2: {
      kind: "recognition",
      stem: "A 60-year-old woman with metastatic breast cancer develops new mid-back pain, worse lying down, and now says her legs feel heavy.",
      prompt: "What must not be missed, and what should happen?",
      keyPoints: ["Known metastatic cancer", "New back pain worse lying flat", "Leg weakness", "Metastatic spinal cord compression", "Urgent steroids, whole-spine MRI and oncology"],
      model: "Metastatic spinal cord compression. She needs urgent assessment with a whole-spine MRI, high-dose corticosteroid while awaiting it, and urgent oncology or spinal input, with treatment such as radiotherapy or surgery, in keeping with her wishes.",
      answerLabel: "Metastatic spinal cord compression",
      rule: "Cancer plus back pain plus weakness: cord compression.",
    },
    q3: {
      kind: "discrimination",
      stem: "A man with a brain tumour has nausea and vomiting that are worst in the morning, with headache.",
      lead: "Which antiemetic best fits the mechanism?",
      options: [
        { text: "Cyclizine", why: "Correct. Acts at the vomiting centre and suits raised intracranial pressure, usually with dexamethasone." },
        { text: "Metoclopramide", why: "A prokinetic for gastric stasis; not the mechanism here.", errorType: "mechanism" },
        { text: "Haloperidol", why: "Best for chemical causes acting on the chemoreceptor trigger zone.", errorType: "discrimination" },
        { text: "Ondansetron", why: "Mainly for chemotherapy or radiotherapy-induced nausea.", errorType: "discrimination" },
        { text: "Senna", why: "A laxative, not an antiemetic.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Match the antiemetic to the cause: chemical (haloperidol), gastric stasis (metoclopramide), raised intracranial pressure or vestibular (cyclizine).",
      rule: "Pick the antiemetic by the pathway.",
    },
    q4: {
      kind: "investigation",
      stem: "A woman with lung cancer on regular opioids becomes newly confused, thirsty and constipated over a week.",
      lead: "Which test is most likely to find a reversible cause?",
      options: [
        { text: "Corrected serum calcium", why: "Correct. Hypercalcaemia of malignancy causes this picture and is treatable." },
        { text: "CT pulmonary angiogram", why: "Not indicated by this picture.", errorType: "application" },
        { text: "Serum amylase", why: "Not relevant to confusion and thirst here.", errorType: "knowledge" },
        { text: "Thyroid function tests", why: "Unlikely to explain an acute change.", errorType: "discrimination" },
        { text: "No tests; this is dying", why: "Assumes dying before excluding a reversible cause.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Confusion, thirst, constipation and fatigue in cancer suggest hypercalcaemia; check calcium if the result would change care.",
      rule: "Confused, dry and constipated with cancer: check calcium.",
    },
    q5: {
      kind: "management",
      stem: "A man in the last days of life at home cannot swallow. His family are worried he may get pain or become distressed overnight.",
      lead: "What is the most appropriate step?",
      options: [
        { text: "Prescribe anticipatory subcutaneous medicines for pain, agitation, nausea and secretions", why: "Correct. Lets nurses relieve symptoms quickly at home." },
        { text: "Start intravenous antibiotics and fluids routinely", why: "Not routine at this stage; discuss hydration and goals individually.", errorType: "application" },
        { text: "Continue all oral medicines", why: "He cannot swallow; non-essential medicines should stop.", errorType: "application" },
        { text: "Admit to hospital for monitoring", why: "Against his preferred place of care and not needed for symptom control.", errorType: "application" },
        { text: "Wait until symptoms occur, then call the GP", why: "Delays relief, especially out of hours.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Anticipatory prescribing and a syringe driver when needed are the core of symptom control in the last days of life.",
      rule: "Last days: prescribe ahead.",
      safetyCritical: true,
    },
  },
  levels: {
    "Advanced, incurable illness progresses": { beginner: "A serious illness gets worse" },
    "Tumour or disease damages tissues and nerves": { beginner: "Disease damages the body" },
    "Metabolic and chemical disturbance": { beginner: "The body's chemistry is upset" },
    "Treatment side effects, especially opioids": { beginner: "Side effects of treatment" },
    "Pain, breathlessness, nausea, constipation, agitation": { beginner: "Many symptoms at once" },
    "Raised corrected calcium, renal impairment or infection": { beginner: "Blood tests find a fixable cause" },
    "Oncological emergency: spinal cord compression, SVC obstruction, sepsis": { beginner: "An emergency needing quick treatment" },
    "Last days of life: bedbound, drowsy, minimal intake, breathing changes": { beginner: "Signs that death is near" },
    "Anticipatory medicines and comfort-focused plan": { beginner: "Medicines ready in advance, focus on comfort" },
  },
  enquiry: {
    opening: "Families often worry that someone who has stopped drinking near the end of life is suffering from thirst, and that a drip would help.",
    questions: [
      {
        question: "Does giving fluids in the last days of life improve comfort?",
        status: "debated",
        answer: {
          beginner: "It is not clear. Mouth care often helps the feeling of a dry mouth more than a drip does.",
          student: "Studies of clinically assisted hydration in the last days of life have not shown clear benefit for symptoms or survival, and fluids can worsen secretions or oedema; a dry mouth is often relieved by mouth care. Decisions are individual and discussed with the person and family.",
          advanced: "Trials are few and small, patients are hard to study at this stage, and outcomes such as thirst are difficult to measure in people who cannot report them, so the evidence is uncertain in both directions.",
        },
        discriminate: "Compare thirst and delirium scores in dying patients with and without assisted hydration, alongside mouth care.",
        limits: "Small samples, difficult outcome measurement and ethical limits on randomisation.",
        claims: ["OTP-EOL-010"],
      },
    ],
  },
  sources: [S.ng31, S.ukGuidance, S.textbook],
  claims: [
    { id: "OTP-EOL-010", text: "Mechanisms of pain, breathlessness, nausea, constipation and delirium in advanced illness; opioid side effects and accumulation of morphine metabolites in renal impairment; oncological emergencies including spinal cord compression, superior vena cava obstruction, neutropenic sepsis and hypercalcaemia; signs of the last days of life; total pain; and uncertainty about assisted hydration in the last days. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OTP-EOL-001", text: "Adults in the last days of life: signs include agitation, Cheyne-Stokes breathing, falling consciousness, mottled skin, noisy secretions and progressive weight loss; improvement may mean stabilising. Avoid investigations unlikely to change care; reassess at least every 24 hours; seek experienced advice when uncertain. Discuss prognosis honestly (unless the person does not wish it), explore advance statements, advance decisions and lasting power of attorney, and make an individualised care plan with a named lead professional. Support drinking, frequent mouth care; assess hydration daily and consider a trial of clinically assisted hydration for distressing symptoms, monitored at least every 12 hours. Stop medicines without symptomatic benefit; avoid intramuscular injections (use subcutaneous or intravenous); consider a syringe pump if more than 2 or 3 as-required doses in 24 hours; start low and reassess at least daily. Do not routinely start oxygen for breathlessness (only for symptomatic hypoxaemia); consider an opioid, benzodiazepine or both. Obstructive bowel nausea: hyoscine butylbromide, then octreotide after 24 hours. Agitation: treat reversible causes, consider benzodiazepine or antipsychotic. Noisy secretions: reassure; consider atropine, glycopyrronium, hyoscine butylbromide or hyoscine hydrobromide. Prescribe individualised anticipatory medicines early with indications and doses.", source: "nice-ng31", locator: "NG31 1.1 to 1.6", review: "unreviewed" },
    { id: "OTP-EOL-020", text: "Symptom assessment and medicines review; bloods for calcium and renal function when they would change care; whole-spine MRI and corticosteroid for suspected spinal cord compression; analgesic ladder with laxative alongside opioids; antiemetic choice by mechanism; breathlessness measures; intravenous fluids and bisphosphonate for hypercalcaemia; stopping non-essential medicines in the last days; anticipatory subcutaneous medicines for pain, agitation, nausea and secretions; syringe drivers; specialist palliative care referral; and advance care planning including preferred place of death and DNACPR decisions. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
