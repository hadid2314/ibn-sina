import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Patient on antiplatelet therapy: how aspirin and P2Y12 inhibitors work, why they are prescribed (coronary stents,
 * acute coronary syndrome, stroke, peripheral arterial disease), and what to do when an antiplatelet patient bleeds,
 * needs surgery or develops side effects, including the danger of stopping dual therapy early after a stent.
 * Teaching draft, not clinically reviewed. No doses: check the current UK reference. Management points have not yet
 * been checked against UK guidance.
 */
export const patientOnAntiPlateletTherapy: TopicPage = {
  slug: "patient-on-anti-platelet-therapy",
  vignette: {
    text:
      "A 64-year-old man had a drug-eluting coronary stent placed for a myocardial infarction 2 months ago and takes aspirin and ticagrelor, with atorvastatin and bisoprolol. He also takes ibuprofen for knee pain bought over the counter. He has had 2 days of black, tarry stools and feels light-headed on standing. Heart rate 104 per minute, blood pressure 108/66 mmHg. Haemoglobin is 86 g/L, down from 138 g/L 2 months ago.",
    question: "What is the likely source of the problem, and what should be done with his antiplatelet medicines?",
    reveal:
      "An upper gastrointestinal bleed, probably from a peptic ulcer, made more likely by dual antiplatelet therapy plus an NSAID without gastric protection. Resuscitate, give an intravenous proton pump inhibitor after endoscopy as indicated, and arrange urgent endoscopy. Stop the ibuprofen. Do not simply stop both antiplatelets: a recent stent can thrombose, causing another infarction. Decisions on withholding ticagrelor (and usually continuing aspirin) are made jointly with cardiology and gastroenterology, according to the severity of bleeding and how well endoscopic haemostasis is achieved.",
  },
  summary: {
    beginner:
      "Antiplatelet medicines, such as aspirin and clopidogrel, stop the tiny blood cells called platelets from clumping together. They are used after heart attacks, stents and strokes to stop new clots in arteries. Their main risk is bleeding, especially from the stomach. Stopping them suddenly, particularly soon after a heart stent, can be dangerous, so doctors plan any change carefully with the specialist team.",
    student:
      "Aspirin irreversibly inhibits platelet cyclo-oxygenase-1 (COX-1), reducing thromboxane A2. P2Y12 inhibitors block ADP-mediated activation: clopidogrel and prasugrel (irreversible prodrugs) and ticagrelor (reversible, direct acting). Dual antiplatelet therapy (DAPT: aspirin plus a P2Y12 inhibitor) follows acute coronary syndrome and coronary stenting, typically for 12 months after ACS, then single therapy long term. Clopidogrel is used after ischaemic stroke and in peripheral arterial disease. Key issues: gastrointestinal bleeding (consider a proton pump inhibitor, avoid NSAIDs), peri-operative planning, stent thrombosis if DAPT stops early, drug interactions and side effects (ticagrelor breathlessness, aspirin-sensitive asthma). Check doses in the current UK reference.",
    advanced:
      "Because aspirin and clopidogrel bind irreversibly, platelet function recovers only as new platelets are made over about 7 to 10 days, which is why stopping before surgery is planned days ahead and why routine laboratory tests (INR, APTT) are normal. Clopidogrel needs CYP2C19 activation, so poor metabolisers and some interacting drugs reduce its effect; genotype-guided choice after ischaemic stroke is an area of change. Platelet transfusion for antiplatelet-associated bleeding has a limited, debated role.",
  },
  normal: {
    beginner: "Platelets stick to a damaged blood vessel, call more platelets and clump into a plug.",
    student:
      "Endothelial injury exposes collagen and von Willebrand factor; platelets adhere (glycoprotein Ib), activate and release ADP and thromboxane A2, which recruit further platelets; glycoprotein IIb/IIIa binds fibrinogen to aggregate them. In arteries, high shear makes platelet-rich (white) thrombus the main problem.",
    advanced:
      "Arterial thrombosis on a ruptured plaque or a stent strut is platelet driven, which is why antiplatelets prevent arterial events, whereas venous thrombosis is fibrin rich and responds better to anticoagulants.",
  },
  keyPoints: [
    "Aspirin and clopidogrel act for the life of the platelet; effects wear off over days, not hours.",
    "Do not stop dual antiplatelet therapy after a recent stent without cardiology advice: risk of stent thrombosis.",
    "Gastrointestinal bleeding is the main harm: avoid NSAIDs and consider a proton pump inhibitor.",
    "Routine clotting tests are normal on antiplatelets.",
    "Before surgery, balance the bleeding risk of the procedure against the thrombotic risk of stopping.",
  ],
  mechanism: [
    {
      id: "plug",
      kind: "trigger",
      label: "Platelets adhere, activate and aggregate on damaged arterial wall",
      why: {
        beginner: "Platelets gather to plug a damaged artery; on a burst fatty plaque or a stent this can block the artery.",
        student: "ADP and thromboxane A2 amplify activation; glycoprotein IIb/IIIa bridges platelets via fibrinogen. Antiplatelets prevent this on plaques and stents (myocardial infarction, ischaemic stroke, limb ischaemia).",
      },
      claims: ["PHP-APL-010"],
    },
    {
      id: "asp",
      kind: "process",
      label: "Aspirin irreversibly blocks COX-1 and thromboxane A2",
      from: [{ id: "plug", verb: "is reduced when", type: "causes" }],
      why: {
        beginner: "Aspirin switches off one platelet signal for the rest of that platelet's life.",
        student: "Acetylation of COX-1 stops thromboxane A2 production for the platelet's lifespan. COX-1 also makes protective prostaglandins in the gastric mucosa, so the stomach lining is weakened.",
      },
      claims: ["PHP-APL-010"],
    },
    {
      id: "p2y",
      kind: "process",
      label: "P2Y12 inhibitors block ADP-driven activation",
      from: [{ id: "plug", verb: "is reduced when", type: "causes" }],
      why: {
        beginner: "Clopidogrel, prasugrel and ticagrelor block a second platelet signal.",
        student: "Clopidogrel and prasugrel are prodrugs that irreversibly block P2Y12 (clopidogrel needs CYP2C19 activation); ticagrelor binds reversibly and acts directly. Combined with aspirin this is DAPT.",
      },
      claims: ["PHP-APL-010"],
    },
    {
      id: "gi",
      kind: "process",
      label: "Weakened gastric defence plus impaired platelets lets ulcers bleed",
      from: [
        { id: "asp", verb: "worsens bleeding when", type: "worsens" },
        { id: "p2y", verb: "adds to it, so", type: "worsens" },
      ],
      predict: "Why does adding ibuprofen to aspirin and ticagrelor sharply raise bleeding risk?",
      why: {
        beginner: "The stomach lining is less protected and the blood plugs less well, so an ulcer can bleed heavily.",
        student: "Loss of prostaglandin mucosal protection, reduced platelet plugging, plus NSAIDs, steroids, anticoagulants, older age and Helicobacter pylori add up. A proton pump inhibitor reduces upper gastrointestinal bleeding risk.",
      },
      claims: ["PHP-APL-010"],
    },
    {
      id: "stop",
      kind: "process",
      label: "Stopping early leaves the stent unprotected",
      from: [{ id: "plug", verb: "returns when therapy stops, so", type: "risk" }],
      why: {
        beginner: "A new stent is like a fresh scrape inside the artery; without platelet blockers, a clot can form on it.",
        student: "Until the stent struts are covered by endothelium, they are thrombogenic. Premature DAPT interruption, especially in the early months, is a leading cause of stent thrombosis.",
      },
      claims: ["PHP-APL-010"],
    },
    {
      id: "melaena",
      kind: "symptom",
      label: "Melaena, haematemesis, bruising or prolonged bleeding",
      from: [{ id: "gi", verb: "shows as", type: "causes" }],
      why: {
        beginner: "Black sticky stools, vomiting blood, easy bruising or cuts that keep oozing.",
        student: "Upper gastrointestinal bleeding is the commonest serious bleed; minor bleeding (bruising, epistaxis) affects adherence and needs a discussion rather than automatic stopping.",
      },
      claims: ["PHP-APL-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Falling haemoglobin, raised urea, normal INR and APTT",
      from: [{ id: "gi", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Blood tests show blood loss but usually look normal for clotting, because the platelet effect does not show on them.",
        student: "Upper gastrointestinal bleeding raises urea from digested blood protein. Platelet count is normal; platelet function tests are specialist tools and rarely guide emergency care.",
      },
      claims: ["PHP-APL-020"],
    },
    {
      id: "stentthromb",
      kind: "complication",
      label: "Stent thrombosis, myocardial infarction or stroke",
      from: [{ id: "stop", verb: "can cause", type: "risk" }],
      why: "Acute stent thrombosis usually presents as ST-elevation myocardial infarction and carries high mortality; stopping antiplatelets after stroke or TIA raises the risk of recurrence.",
      claims: ["PHP-APL-010"],
    },
    {
      id: "side",
      kind: "complication",
      label: "Major bleeding and drug-specific side effects",
      from: [
        { id: "gi", verb: "can progress to", type: "risk" },
        { id: "asp", verb: "can also cause", type: "risk" },
      ],
      why: "Major gastrointestinal or intracranial haemorrhage; aspirin can worsen asthma in aspirin-sensitive people; ticagrelor causes breathlessness and bradyarrhythmias in some; clopidogrel effect is reduced by some interacting drugs.",
      claims: ["PHP-APL-010"],
    },
  ],
  mindMap: [
    { label: "Agents", items: ["Aspirin", "Clopidogrel", "Prasugrel", "Ticagrelor", "Dipyridamole", "Glycoprotein IIb/IIIa inhibitors (in hospital)"] },
    { label: "Indications", items: ["Acute coronary syndrome", "Coronary stent", "Stable coronary disease", "Ischaemic stroke and TIA", "Peripheral arterial disease"] },
    { label: "What to check", items: ["Indication and date of stent or event", "Single or dual therapy and planned duration", "Who to contact (cardiology, stroke)", "Gastric protection", "NSAIDs, anticoagulants, SSRIs", "Upcoming procedures"] },
    { label: "Harms", items: ["Gastrointestinal bleeding", "Intracranial haemorrhage", "Bruising", "Aspirin-sensitive asthma", "Ticagrelor breathlessness"] },
    { label: "Red flags", items: ["Melaena or haematemesis", "Chest pain after stopping DAPT", "Head injury", "Request to stop DAPT within months of a stent"] },
    { label: "Key tests", items: ["Full blood count", "Urea", "Clotting screen (usually normal)", "ECG if chest pain", "Endoscopy for bleeding"] },
  ],
  presentation: {
    symptoms: [
      { text: "Which antiplatelets, why, since when, and the date and type of any stent", node: "plug", claims: ["PHP-APL-020"] },
      { text: "Black stools, vomiting blood, dyspepsia", node: "melaena", presents: ["melaena", "haematemesis"] },
      { text: "Over-the-counter NSAIDs, steroids, anticoagulants, SSRIs", node: "gi" },
      { text: "Chest pain, especially after a recent stop or missed doses", node: "stentthromb", presents: ["chest-pain"] },
      { text: "Easy bruising, nosebleeds, breathlessness on ticagrelor", node: "side", presents: ["bruising", "epistaxis-presentation", "breathlessness"] },
    ],
    signs: [
      { text: "Tachycardia, postural hypotension, pallor", node: "melaena", presents: ["shock-presentation", "pallor-of-the-skin-and-conjunctiva"] },
      { text: "Melaena on rectal examination", node: "melaena" },
      { text: "Bruising or prolonged oozing from cuts", node: "side" },
      { text: "Wheeze after aspirin in a susceptible person", node: "side", presents: ["wheeze"] },
    ],
    labs: [
      { text: "Falling haemoglobin with a raised urea", node: "labs", claims: ["PHP-APL-020"] },
      { text: "Normal platelet count, INR and APTT", node: "labs" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE, full blood count, urea and electrolytes, clotting screen, group and crossmatch",
        shows: {
          beginner: "Checks for blood loss and how much blood may be needed.",
          student: "Haemoglobin and urea for gastrointestinal bleeding; a normal clotting screen is expected on antiplatelets alone and points elsewhere if abnormal.",
        },
        node: "labs",
        claims: ["PHP-APL-020"],
      },
      { test: "Bleeding risk scoring for upper gastrointestinal bleeding", shows: "Identifies low-risk patients and those needing urgent endoscopy.", node: "gi", claims: ["PHP-APL-020"] },
      { test: "12-lead ECG and troponin if there is chest pain or the antiplatelet has been stopped", shows: "Stent thrombosis or ischaemia from anaemia.", node: "stentthromb", claims: ["PHP-APL-020"] },
    ],
    confirmatory: [
      { test: "Upper gastrointestinal endoscopy", shows: "The bleeding lesion, endoscopic therapy, and the risk of re-bleeding that guides restarting antiplatelets.", node: "gi", claims: ["PHP-APL-020"] },
      { test: "Helicobacter pylori testing", shows: "A treatable cause of ulcers in patients on long-term antiplatelets.", node: "gi", claims: ["PHP-APL-001"] },
    ],
    definitive: [
      { test: "Review of the indication, stent date and planned duration with the cardiology or stroke team", shows: "How dangerous interruption would be and when single therapy is acceptable.", node: "stop", claims: ["PHP-APL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Major bleeding: ABCDE, large-bore access, transfusion as needed, stop NSAIDs and other contributing drugs; urgent endoscopy for upper gastrointestinal bleeding", claims: ["PHP-APL-020"] },
      { action: "Decide on antiplatelets jointly with cardiology (or stroke team) and the bleeding team: often withhold the P2Y12 inhibitor and continue aspirin; restart as soon as haemostasis allows", claims: ["PHP-APL-020"] },
    ],
    firstLine: [
      { action: "Prevent bleeding: proton pump inhibitor for those at higher gastrointestinal risk, avoid NSAIDs, treat Helicobacter pylori", claims: ["PHP-APL-001"] },
      { action: "Elective surgery: postpone non-urgent surgery until DAPT is complete; otherwise plan with cardiology, usually continuing aspirin and stopping the P2Y12 inhibitor for an agent-specific number of days", claims: ["PHP-APL-020"] },
    ],
    definitive: [
      { action: "Complete the planned DAPT duration (typically 12 months after ACS, individualised by bleeding and ischaemic risk), then continue single antiplatelet therapy long term", claims: ["PHP-APL-001"] },
      { action: "Side effects: switch agents for intolerable ticagrelor breathlessness or aspirin sensitivity on specialist advice; check for interacting drugs that reduce clopidogrel activation", claims: ["PHP-APL-001", "PHP-APL-020"] },
      { action: "Patient education: do not stop without advice, carry a stent card, avoid over-the-counter NSAIDs, report black stools", claims: ["PHP-APL-001", "PHP-APL-020"] },
    ],
    escalation: [
      { action: "Chest pain with ST elevation after interruption: treat as STEMI and activate primary PCI. Intracranial haemorrhage or uncontrolled bleeding: neurosurgery, haematology, interventional radiology; platelet transfusion only on specialist advice", claims: ["PHP-APL-020"] },
    ],
  },
  reasoning: [
    { answer: "Platelets adhere to injured arterial wall, are activated by ADP and thromboxane A2, and aggregate through glycoprotein IIb/IIIa." },
    { answer: "Aspirin blocks thromboxane A2 and weakens the gastric lining; P2Y12 inhibitors block ADP activation; together they impair plugging wherever a vessel bleeds." },
    { answer: "Bleeding, mainly gastrointestinal; and if stopped early, stent thrombosis, infarction or stroke." },
    { answer: "Melaena or haematemesis, bruising, anaemia, a pre-operative question, side effects, or chest pain after interruption." },
    { answer: "Common: minor bruising, dyspepsia, peptic ulcer bleeding. Dangerous: major gastrointestinal bleeding, intracranial haemorrhage, stent thrombosis. Also consider a co-prescribed anticoagulant, thrombocytopenia or another bleeding cause." },
    { answer: "Haemodynamic instability, head injury, chest pain after stopping, and any plan to stop DAPT within months of a stent." },
    { answer: "Stabilise and find the bleeding source, then balance bleeding against thrombosis with cardiology, stopping the least essential agent for the shortest time." },
    { answer: "The stent date and type, the indication, the bleeding site and whether haemostasis is secure, and the urgency of any surgery." },
  ],
  twist: {
    change: "Instead, the same man asks his GP to stop both antiplatelets because he bruises easily and has an elective knee replacement booked next month.",
    consequence: "Stopping DAPT 2 months after a stent risks stent thrombosis. Reassure about minor bruising, contact cardiology, and postpone elective surgery until DAPT is complete if possible.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the effect of aspirin lasts for days after the last dose even though the drug is cleared from the blood within hours.",
      prompt: "Can a platelet make new COX-1?",
      keyPoints: ["Aspirin acetylates COX-1 irreversibly", "Platelets have no nucleus", "They cannot make new enzyme", "Thromboxane A2 production stays blocked for the platelet's life", "Function returns as new platelets are released over about a week"],
      model: "Aspirin irreversibly acetylates platelet COX-1. Platelets lack a nucleus and cannot synthesise new enzyme, so thromboxane production stays blocked for the rest of their lifespan. Function returns only as the bone marrow releases new platelets, over about 7 to 10 days.",
      rule: "Irreversible drug, anucleate cell: effect lasts the platelet's life.",
    },
    q2: {
      kind: "recognition",
      stem: "A 58-year-old woman had a coronary stent 6 weeks ago. She stopped her clopidogrel and aspirin a week ago because of bruising. She now has 30 minutes of crushing chest pain; ECG shows anterior ST elevation.",
      prompt: "What is the most likely cause?",
      keyPoints: ["Recent stent", "Premature cessation of DAPT", "Acute chest pain", "ST elevation", "Stent thrombosis"],
      model: "Stent thrombosis presenting as STEMI. Give antiplatelet loading as per the STEMI pathway and activate primary PCI immediately.",
      answerLabel: "Stent thrombosis",
      rule: "Recent stent, stopped DAPT, ST up: stent thrombosis.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 70-year-old man takes clopidogrel after an ischaemic stroke. He has a nosebleed. Platelet count, INR and APTT are all normal.",
      lead: "What best explains the normal tests?",
      options: [
        { text: "Routine clotting tests do not measure platelet function", why: "Correct. Clopidogrel impairs platelet activation, not number or clotting factors." },
        { text: "Clopidogrel is not working", why: "Normal routine tests say nothing about antiplatelet effect.", errorType: "reading" },
        { text: "He has stopped taking clopidogrel", why: "Cannot be concluded from these tests.", errorType: "reading" },
        { text: "The bleeding must be from a clotting factor deficiency", why: "A deficiency would usually prolong the INR or APTT.", errorType: "mechanism" },
        { text: "Clopidogrel lowers platelet count", why: "It affects function, not count (thrombocytopenia is rare).", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Antiplatelets act on platelet function; the platelet count, INR and APTT stay normal.",
      rule: "Antiplatelet on board: routine clotting looks normal.",
    },
    q4: {
      kind: "investigation",
      stem: "A 66-year-old man on aspirin and ticagrelor after a stent 4 months ago has melaena. He is stable after fluid resuscitation.",
      lead: "Which investigation is most important next?",
      options: [
        { text: "Upper gastrointestinal endoscopy", why: "Correct. Identifies and treats the source, and the findings guide when antiplatelets restart." },
        { text: "Platelet function testing", why: "Rarely changes emergency management.", errorType: "application" },
        { text: "CT head", why: "No neurological features.", errorType: "guessing" },
        { text: "Colonoscopy first", why: "Melaena usually comes from the upper tract.", errorType: "knowledge" },
        { text: "Coronary angiography", why: "Not indicated without ischaemia.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Endoscopy diagnoses and treats the bleeding lesion; secure haemostasis allows the earliest safe return to antiplatelets.",
      rule: "Melaena on DAPT: scope and talk to cardiology.",
    },
    q5: {
      kind: "management",
      stem: "A 72-year-old woman on long-term aspirin for stable angina is starting naproxen for osteoarthritis. She had a peptic ulcer years ago.",
      lead: "What is the most appropriate step?",
      options: [
        { text: "Avoid the NSAID if possible; if one is essential, co-prescribe a proton pump inhibitor", why: "Correct. Aspirin, an NSAID and prior ulcer each add gastrointestinal bleeding risk." },
        { text: "Stop aspirin so naproxen can be used safely", why: "Aspirin has a firm indication; stopping it raises cardiovascular risk.", errorType: "application" },
        { text: "Add clopidogrel instead of naproxen", why: "Clopidogrel is not an analgesic.", errorType: "knowledge" },
        { text: "Prescribe naproxen without changes", why: "Ignores a high gastrointestinal bleeding risk.", errorType: "threshold" },
        { text: "Switch aspirin to warfarin", why: "Not indicated for stable angina and raises bleeding risk.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Use non-NSAID analgesia where possible; if an NSAID is needed with aspirin and a prior ulcer, give gastric protection and review regularly.",
      rule: "Aspirin plus NSAID: protect the stomach or avoid the NSAID.",
      safetyCritical: true,
    },
  },
  levels: {
    "Platelets adhere, activate and aggregate on damaged arterial wall": { beginner: "Platelets clump to plug an artery" },
    "Aspirin irreversibly blocks COX-1 and thromboxane A2": { beginner: "Aspirin switches off a platelet signal" },
    "P2Y12 inhibitors block ADP-driven activation": { beginner: "Other tablets block a second signal" },
    "Weakened gastric defence plus impaired platelets lets ulcers bleed": { beginner: "The stomach can bleed" },
    "Stopping early leaves the stent unprotected": { beginner: "Stopping too soon is risky" },
    "Melaena, haematemesis, bruising or prolonged bleeding": { beginner: "Black stools, vomiting blood, bruising" },
    "Falling haemoglobin, raised urea, normal INR and APTT": { beginner: "Blood count falls; clotting tests look normal" },
    "Stent thrombosis, myocardial infarction or stroke": { beginner: "A clot can block the stent" },
    "Major bleeding and drug-specific side effects": { beginner: "Serious bleeding and side effects" },
  },
  enquiry: {
    opening: "Some people on clopidogrel still have clots, as if the drug were barely working.",
    questions: [
      {
        question: "Why does clopidogrel protect some people much less than others?",
        status: "emerging",
        answer: {
          beginner: "Clopidogrel has to be switched on by the liver, and some people's livers do this poorly because of their genes.",
          student: "Clopidogrel is a prodrug activated mainly by CYP2C19. Loss-of-function variants, common in some populations, reduce the active metabolite and platelet inhibition. Some interacting drugs may reduce activation too.",
          advanced: "How far genotype-guided prescribing improves outcomes differs between settings (coronary versus cerebrovascular disease) and is still being worked out; platelet function testing has not consistently improved outcomes.",
        },
        discriminate: "Comparing outcomes in carriers and non-carriers given clopidogrel versus an alternative would separate genetic resistance from other causes of recurrent events.",
        limits: "Recurrent events have many causes beyond platelet inhibition, and adherence is hard to measure.",
        claims: ["PHP-APL-010"],
      },
    ],
  },
  sources: [S.cksAntiplatelet, S.ukGuidance, S.textbook],
  claims: [
    { id: "PHP-APL-010", text: "Platelet adhesion, activation and aggregation; aspirin's irreversible COX-1 inhibition and gastric effects; P2Y12 inhibitors, clopidogrel activation by CYP2C19; platelet lifespan and offset of effect; gastrointestinal bleeding mechanisms; stent thrombosis after premature interruption; side effects of aspirin and ticagrelor; variation in clopidogrel response. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PHP-APL-001", text: "Aspirin irreversibly inhibits cyclo-oxygenase and thromboxane production; clopidogrel, prasugrel and ticagrelor block the P2Y12 receptor; dipyridamole is a phosphodiesterase inhibitor. Antiplatelets are for secondary prevention (ACS, angina, PAD, after MI, PCI, stroke or TIA) and are not routinely used for primary prevention. Long-term monotherapy: aspirin 75 mg for stable coronary disease; clopidogrel 75 mg for stable cerebrovascular disease and symptomatic PAD. DAPT after ACS: aspirin plus a P2Y12 inhibitor, the second agent usually continued for up to 12 months (prasugrel and ticagrelor more effective but bleed more); after elective PCI for stable disease, aspirin plus clopidogrel for 6 months; after TIA or minor stroke, DAPT for 3 to 4 weeks in some cases. To reduce dyspepsia: low-dose aspirin, test and treat H. pylori after ulcer or GI bleeding, PPI if high risk (avoid omeprazole and esomeprazole with clopidogrel), refer if symptoms persist. Tell dental and surgical teams before procedures.", source: "nice-cks-antiplatelet-treatment", locator: "Summary", review: "unreviewed" },
    { id: "PHP-APL-020", text: "Bleeding assessment and blood tests; risk scoring and endoscopy; ECG and troponin; joint decisions on withholding the P2Y12 inhibitor during bleeding; elective surgery planning; ticagrelor breathlessness; stent card; STEMI after interruption. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
