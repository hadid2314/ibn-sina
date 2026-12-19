import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Patient on anticoagulant therapy: how warfarin, direct oral anticoagulants and heparins work, what to check when
 * an anticoagulated patient presents (indication, agent, timing, renal function, bleeding, interactions, falls), and
 * how to manage bleeding, reversal, procedures and monitoring. Teaching draft, not clinically reviewed. No doses:
 * check the current UK reference and local protocol. Management points have not yet been checked against UK guidance.
 */
export const patientOnAntiCoagulantTherapy: TopicPage = {
  slug: "patient-on-anti-coagulant-therapy",
  vignette: {
    text:
      "An 81-year-old woman with atrial fibrillation who takes warfarin tripped on a rug at home and hit her head 2 hours ago. She did not lose consciousness and now has a mild headache and a bruise on her forehead. GCS 15, no focal neurological signs. She finished a course of clarithromycin for a chest infection 3 days ago. Her INR, checked on arrival, is 6.8.",
    question: "Why is her INR so high, and what should happen first?",
    reveal:
      "Clarithromycin inhibits the liver enzymes that clear warfarin, so warfarin's effect rose. Any anticoagulated patient with a head injury needs a CT head promptly even when well, because intracranial bleeding can be silent early. With a high INR and a head injury, withhold warfarin and discuss with senior and haematology colleagues; if CT shows bleeding, reverse immediately with prothrombin complex concentrate and intravenous vitamin K under the local protocol. If CT is clear, the high INR is still corrected according to the level and bleeding risk, and the interaction and the reason she fell are addressed before restarting.",
  },
  summary: {
    beginner:
      "Anticoagulants, often called blood thinners, make blood slower to clot. They prevent strokes in an irregular heartbeat and treat or prevent clots in the legs and lungs. The trade-off is bleeding. When someone on one of these medicines is unwell, injured, bleeding or needs an operation, doctors check which medicine it is, when it was last taken, how well the kidneys work, and whether the effect needs to be reversed.",
    student:
      "Agents: warfarin (vitamin K antagonist, monitored by the international normalised ratio, INR), direct oral anticoagulants (DOACs: the factor Xa inhibitors apixaban, rivaroxaban and edoxaban, and the direct thrombin inhibitor dabigatran), and heparins (unfractionated and low-molecular-weight, which act through antithrombin). For any anticoagulated patient, establish the indication, agent, dose, time of last dose, renal function, bleeding and fall risk, and interacting drugs. Major bleeding: stop the drug, resuscitate, and reverse: prothrombin complex concentrate with intravenous vitamin K for warfarin; idarucizumab for dabigatran; a specific reversal agent or prothrombin complex concentrate for factor Xa inhibitors as the local protocol directs; protamine for heparin. Anticoagulated head injury needs a prompt CT head. Check doses in the current UK reference.",
    advanced:
      "The INR measures warfarin effect but not DOAC effect; a normal prothrombin time does not exclude a clinically relevant DOAC level, and drug-specific anti-Xa or dilute thrombin time assays exist in some laboratories. DOACs depend on renal clearance to differing degrees (most for dabigatran), so acute kidney injury raises levels. Bridging with heparin when warfarin is interrupted increases bleeding and is now reserved for selected high thrombotic risk. Bleeding risk scores support conversations about modifiable factors rather than deciding whether to anticoagulate.",
  },
  normal: {
    beginner: "When a blood vessel is damaged, platelets and clotting proteins work together to make a firm clot, then the body stops the clot from spreading.",
    student:
      "Tissue factor exposure activates factor VII, which drives factor X activation; factor Xa with factor Va converts prothrombin to thrombin, which converts fibrinogen to fibrin. Factors II, VII, IX and X need vitamin K-dependent carboxylation. Antithrombin, proteins C and S, and fibrinolysis limit the clot.",
    advanced:
      "The cell-based model places amplification on the platelet surface; the prothrombin time reflects the extrinsic and common pathways (hence the INR for warfarin) and the activated partial thromboplastin time the intrinsic and common pathways (hence monitoring of unfractionated heparin).",
  },
  keyPoints: [
    "Know the agent, indication, last dose time and renal function for every anticoagulated patient.",
    "Anticoagulated head injury: prompt CT head even if well.",
    "Warfarin major bleeding: prothrombin complex concentrate plus intravenous vitamin K.",
    "Dabigatran has a specific reversal agent (idarucizumab); factor Xa inhibitors follow the local reversal protocol.",
    "Many antibiotics, antifungals and enzyme inducers alter warfarin effect: check the INR when they start or stop.",
  ],
  mechanism: [
    {
      id: "cascade",
      kind: "trigger",
      label: "Coagulation cascade generates thrombin and fibrin",
      why: {
        beginner: "The body's clotting proteins switch each other on to make a fibrin mesh that seals damaged vessels.",
        student: "Factor Xa generates thrombin, and thrombin converts fibrinogen to fibrin. Anticoagulants are given when this system clots in the wrong place: atrial fibrillation, venous thromboembolism, mechanical heart valves.",
      },
      claims: ["PHP-ACG-010"],
    },
    {
      id: "vka",
      kind: "process",
      label: "Warfarin blocks vitamin K recycling, lowering factors II, VII, IX and X",
      from: [{ id: "cascade", verb: "is slowed when", type: "causes" }],
      why: {
        beginner: "Warfarin stops the liver from making working clotting proteins.",
        student: "Warfarin inhibits vitamin K epoxide reductase, so new clotting factors are not carboxylated. The effect takes days to develop, varies with diet, illness and interacting drugs, and is monitored by the INR. Proteins C and S also fall, so early therapy can be briefly prothrombotic.",
      },
      claims: ["PHP-ACG-010"],
    },
    {
      id: "doac",
      kind: "process",
      label: "DOACs directly inhibit factor Xa or thrombin",
      from: [{ id: "cascade", verb: "is slowed when", type: "causes" }],
      why: {
        beginner: "Newer tablets block one clotting protein directly and work within hours.",
        student: "Apixaban, rivaroxaban and edoxaban inhibit factor Xa; dabigatran inhibits thrombin. Rapid onset and offset, fixed dosing without routine monitoring, but dependence on renal function and interactions with strong inhibitors or inducers of CYP3A4 and P-glycoprotein.",
      },
      claims: ["PHP-ACG-010"],
    },
    {
      id: "hep",
      kind: "process",
      label: "Heparins accelerate antithrombin",
      from: [{ id: "cascade", verb: "is slowed when", type: "causes" }],
      why: {
        beginner: "Heparin injections boost the body's own natural anti-clotting protein.",
        student: "Unfractionated heparin enhances antithrombin against thrombin and factor Xa (monitored by APTT, short half-life, reversible with protamine); low-molecular-weight heparin acts mainly on factor Xa and accumulates in renal impairment. Heparin-induced thrombocytopenia is a rare immune complication.",
      },
      claims: ["PHP-ACG-010"],
    },
    {
      id: "excess",
      kind: "process",
      label: "Interactions, kidney injury or dosing errors push the effect too high",
      from: [
        { id: "vka", verb: "is exaggerated when", type: "worsens" },
        { id: "doac", verb: "is exaggerated when", type: "worsens" },
      ],
      predict: "Why might a short course of an antibiotic cause bleeding in someone stable on warfarin for years?",
      why: {
        beginner: "Other medicines, illness or weaker kidneys can make the blood thinner far thinner than intended.",
        student: "Enzyme inhibitors (some macrolides, azole antifungals, metronidazole) and reduced vitamin K intake raise the INR; enzyme inducers lower it. Acute kidney injury raises DOAC and low-molecular-weight heparin levels. Age, frailty and other antithrombotics add to bleeding risk.",
      },
      claims: ["PHP-ACG-010"],
    },
    {
      id: "bleed",
      kind: "symptom",
      label: "Bruising, bleeding gums, haematuria, melaena or prolonged bleeding",
      from: [{ id: "excess", verb: "shows as", type: "causes" }],
      why: {
        beginner: "Easy bruising and bleeding that will not stop are warning signs.",
        student: "Minor bleeding (bruising, epistaxis, gum bleeding) is common; gastrointestinal and urinary bleeding should prompt a search for an underlying lesion as well as review of the anticoagulant.",
      },
      claims: ["PHP-ACG-010"],
    },
    {
      id: "inr",
      kind: "lab",
      label: "INR for warfarin; renal function and timing for DOACs",
      from: [
        { id: "vka", verb: "is measured by", type: "reveals" },
        { id: "doac", verb: "is judged by", type: "reveals" },
      ],
      why: {
        beginner: "A blood test measures warfarin's effect; for newer tablets doctors rely on when the last dose was taken and kidney function.",
        student: "INR target is usually 2.5 (range 2 to 3) for most indications on warfarin, higher for some mechanical valves. DOAC effect is estimated from the time of last dose and creatinine clearance; full blood count, renal function and clotting screen are baseline tests.",
      },
      claims: ["PHP-ACG-020"],
    },
    {
      id: "majbleed",
      kind: "complication",
      label: "Major bleeding: intracranial, gastrointestinal or retroperitoneal",
      from: [{ id: "excess", verb: "can cause", type: "risk" }],
      why: "Intracranial haemorrhage is the most feared complication and can follow minor head injury; gastrointestinal bleeding is the most common major bleed. Delay in reversal worsens outcome.",
      claims: ["PHP-ACG-010"],
    },
    {
      id: "clot",
      kind: "complication",
      label: "Stopping or under-dosing allows stroke or thrombosis",
      from: [{ id: "cascade", verb: "is unopposed when treatment lapses, causing", type: "risk" }],
      why: {
        beginner: "Stopping the medicine without a plan can let a clot or stroke happen.",
        student: "Interruption for procedures, missed doses, sub-therapeutic INR or inappropriate dose reduction raise the risk of stroke in atrial fibrillation, recurrent venous thromboembolism and valve thrombosis.",
      },
      claims: ["PHP-ACG-010"],
    },
  ],
  mindMap: [
    { label: "Agents", items: ["Warfarin", "Apixaban", "Rivaroxaban", "Edoxaban", "Dabigatran", "Low-molecular-weight heparin", "Unfractionated heparin"] },
    { label: "Indications", items: ["Atrial fibrillation", "Deep vein thrombosis and pulmonary embolism", "Mechanical heart valves", "Thromboprophylaxis"] },
    { label: "What to check", items: ["Indication and duration", "Agent, dose and last dose time", "Renal function and weight", "Interacting drugs", "Falls and bleeding history", "Adherence and understanding"] },
    { label: "Reversal", items: ["Vitamin K", "Prothrombin complex concentrate", "Idarucizumab (dabigatran)", "Factor Xa inhibitor reversal per local protocol", "Protamine (heparin)"] },
    { label: "Red flags", items: ["Head injury", "Melaena or haematemesis", "Falling haemoglobin", "Very high INR", "Acute kidney injury", "Severe headache or new neurology"] },
    { label: "Key tests", items: ["INR", "Full blood count", "Renal function and creatinine clearance", "Clotting screen", "CT head after head injury"] },
  ],
  presentation: {
    symptoms: [
      { text: "Which anticoagulant, why, for how long, last dose time, who monitors it", node: "cascade", claims: ["PHP-ACG-020"] },
      { text: "New medicines (antibiotics, antifungals, anti-epileptics), alcohol, diet change or illness", node: "excess" },
      { text: "Easy bruising, nosebleeds, blood in urine or black stools", node: "bleed", presents: ["bruising", "epistaxis-presentation", "haematuria", "melaena"] },
      { text: "Head injury, headache, vomiting or confusion", node: "majbleed", presents: ["head-injury", "headache"] },
      { text: "Upcoming surgery or procedure", node: "clot", presents: ["peri-operative-patient"] },
    ],
    signs: [
      { text: "Bruising, purpura or bleeding from cannula sites", node: "bleed", presents: ["purpuric-petechial-rash"] },
      { text: "Tachycardia, hypotension, pallor (major bleeding)", node: "majbleed", presents: ["shock-presentation", "massive-haemorrhage"] },
      { text: "Reduced GCS or focal neurology", node: "majbleed", presents: ["decreased-loss-of-consciousness"] },
      { text: "New unilateral leg swelling or stroke signs (thrombosis)", node: "clot", presents: ["swollen-limb-s"] },
    ],
    labs: [
      { text: "INR above the target range", node: "inr", claims: ["PHP-ACG-020"] },
      { text: "Falling haemoglobin; reduced creatinine clearance", node: "inr" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment, full blood count, INR and clotting screen, renal function, group and save",
        shows: {
          beginner: "Checks for blood loss and how thin the blood is.",
          student: "Haemoglobin, platelet count, INR for warfarin, creatinine clearance for DOAC and heparin clearance; crossmatch for major bleeding.",
        },
        node: "inr",
        claims: ["PHP-ACG-020"],
      },
      { test: "Time and dose of the last anticoagulant", shows: "Estimates DOAC activity, which routine tests do not reliably show.", node: "doac", claims: ["PHP-ACG-020"] },
      { test: "CT head for any head injury in an anticoagulated patient", shows: "Intracranial haemorrhage, which may be silent early.", node: "majbleed", claims: ["PHP-ACG-020"] },
    ],
    confirmatory: [
      { test: "Drug-specific assays where available (anti-Xa calibrated for the drug, dilute thrombin time)", shows: "Measured DOAC or heparin activity when it changes management, for example before urgent surgery.", node: "doac", claims: ["PHP-ACG-020"] },
      { test: "Platelet count trend on heparin", shows: "A fall raises suspicion of heparin-induced thrombocytopenia.", node: "hep", claims: ["PHP-ACG-020"] },
    ],
    definitive: [
      { test: "Endoscopy, cystoscopy or imaging for the source of significant bleeding", shows: "An underlying lesion (ulcer, tumour) unmasked by anticoagulation.", node: "bleed", claims: ["PHP-ACG-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Major or life-threatening bleeding: ABCDE, stop the anticoagulant, large-bore access, blood products, and urgent reversal under the local protocol with haematology advice", claims: ["PHP-ACG-020"] },
      { action: "Warfarin major bleeding: prothrombin complex concentrate and intravenous vitamin K (check doses in the current UK reference)", claims: ["PHP-ACG-020"] },
    ],
    firstLine: [
      { action: "Dabigatran: idarucizumab; apixaban and rivaroxaban: specific reversal agent or prothrombin complex concentrate as the local protocol directs (edoxaban has no licensed antidote); heparin: protamine", claims: ["PHP-ACG-001", "PHP-ACG-020"] },
      { action: "High INR without major bleeding: withhold warfarin and give oral vitamin K according to the INR level and bleeding risk, then find the cause", claims: ["PHP-ACG-020"] },
    ],
    definitive: [
      { action: "Procedures: plan interruption according to the agent, renal function and bleeding risk of the procedure; bridging only for selected high thrombotic risk; restart when haemostasis is secure", claims: ["PHP-ACG-020"] },
      { action: "Ongoing care: review indication and duration, dose for renal function and weight, interactions, adherence, falls and bleeding risk; give written information and an alert card", claims: ["PHP-ACG-001", "PHP-ACG-020"] },
      { action: "After a bleed: decide with the patient and specialists whether and when to restart, balancing thrombotic risk against re-bleeding", claims: ["PHP-ACG-020"] },
    ],
    escalation: [
      { action: "Intracranial haemorrhage: immediate reversal and neurosurgical or stroke team. Uncontrolled bleeding: major haemorrhage protocol, haematology, endoscopy or interventional radiology", claims: ["PHP-ACG-020"] },
    ],
  },
  reasoning: [
    { answer: "Coagulation factors amplify to thrombin and fibrin; vitamin K is needed for factors II, VII, IX and X; antithrombin and fibrinolysis limit clotting." },
    { answer: "Anticoagulants block vitamin K recycling, factor Xa, thrombin or (via antithrombin) both; interactions, kidney injury or errors push the effect too far, and lapses leave it too weak." },
    { answer: "Bleeding, from bruising to intracranial haemorrhage, or thrombosis and stroke when treatment is interrupted." },
    { answer: "Bleeding symptoms, a high INR, an injury, a new interacting drug, acute kidney injury or an upcoming procedure." },
    { answer: "Excess anticoagulation from interactions, kidney injury or dosing errors is common; the dangerous problems are intracranial and gastrointestinal bleeding; also consider an underlying lesion, thrombocytopenia (including heparin-induced) and liver disease." },
    { answer: "Head injury, reduced GCS, haemodynamic instability, melaena or haematemesis, very high INR, and falling platelets on heparin." },
    { answer: "Identify agent and timing, stop it, resuscitate, reverse according to agent and severity, find the source, then weigh restarting." },
    { answer: "The agent (reversal differs), renal function, time since last dose, indication and thrombotic risk, and the bleeding site." },
  ],
  twist: {
    change: "Instead, she takes apixaban, not warfarin; her last dose was 3 hours ago and the CT head shows a small subdural haematoma.",
    consequence: "The INR will not reflect apixaban's effect. Reversal follows the local protocol for factor Xa inhibitors (a specific reversal agent or prothrombin complex concentrate), with urgent neurosurgical advice. Vitamin K has no role.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why warfarin takes several days to reach full effect and why the INR rises when a patient starts clarithromycin.",
      prompt: "What does warfarin do to new and existing clotting factors?",
      keyPoints: ["Warfarin inhibits vitamin K epoxide reductase", "New factors II, VII, IX and X are not carboxylated", "Existing factors must be cleared first, at different half-lives", "Clarithromycin inhibits warfarin metabolism", "Warfarin levels rise, so the INR rises"],
      model: "Warfarin blocks vitamin K recycling, so newly made factors are inactive, but factors already circulating keep working until they are cleared, which takes days (prothrombin is slowest). Clarithromycin inhibits the cytochrome P450 enzymes that metabolise warfarin, raising its level and the INR.",
      rule: "New antibiotic on warfarin: check the INR.",
    },
    q2: {
      kind: "recognition",
      stem: "A 76-year-old man on rivaroxaban for atrial fibrillation is found on the floor at home, confused, with a scalp laceration. GCS 13. He cannot recall his last dose.",
      prompt: "What is the most dangerous likely problem and the first investigation?",
      keyPoints: ["Anticoagulated", "Head injury", "Reduced GCS", "Intracranial haemorrhage until proven otherwise", "Urgent CT head"],
      model: "Intracranial haemorrhage. Arrange an urgent CT head, check blood count, renal function and clotting, establish the time of the last dose from carers or records, and prepare for factor Xa inhibitor reversal under the local protocol if bleeding is confirmed.",
      answerLabel: "Intracranial haemorrhage on an anticoagulant",
      rule: "Anticoagulant plus head injury: scan.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 70-year-old woman on dabigatran has acute kidney injury from dehydration and now has fresh haematuria and bruising.",
      lead: "Why has her bleeding risk risen?",
      options: [
        { text: "Dabigatran is cleared mainly by the kidneys and has accumulated", why: "Correct. Dabigatran is the most renally dependent DOAC." },
        { text: "Dehydration lowers clotting factor production", why: "Dehydration does not reduce factor synthesis.", errorType: "mechanism" },
        { text: "Her INR is too high", why: "The INR does not measure dabigatran effect.", errorType: "knowledge" },
        { text: "She has developed heparin-induced thrombocytopenia", why: "She is not on heparin.", errorType: "reading" },
        { text: "Vitamin K deficiency", why: "Dabigatran does not act through vitamin K.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Acute kidney injury raises DOAC levels, most of all dabigatran; withhold it, restore renal function and consider idarucizumab if bleeding is major.",
      rule: "Kidneys fail, DOAC accumulates.",
    },
    q4: {
      kind: "investigation",
      stem: "A 65-year-old man on apixaban needs emergency laparotomy. His last dose time is unknown.",
      lead: "Which test best informs whether apixaban is still active?",
      options: [
        { text: "Drug-calibrated anti-Xa level, if available, with renal function", why: "Correct. Measures apixaban activity directly; renal function predicts clearance." },
        { text: "INR", why: "Insensitive to apixaban; a normal INR does not exclude effect.", errorType: "knowledge" },
        { text: "APTT", why: "Not reliable for factor Xa inhibitors.", errorType: "knowledge" },
        { text: "Platelet count", why: "Apixaban does not affect platelets.", errorType: "mechanism" },
        { text: "Bleeding time", why: "Not used and not specific.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Routine clotting tests do not reliably reflect DOAC activity; use a calibrated assay where available and the time of last dose and renal function otherwise.",
      rule: "DOAC on board? Ask the time, check the kidneys, use a specific assay.",
    },
    q5: {
      kind: "management",
      stem: "A 72-year-old man on warfarin for atrial fibrillation presents with haematemesis. Heart rate 118 per minute, blood pressure 88/54 mmHg, INR 4.2.",
      lead: "What is the most appropriate immediate step alongside resuscitation?",
      options: [
        { text: "Stop warfarin; give prothrombin complex concentrate and intravenous vitamin K", why: "Correct. Major bleeding on warfarin needs rapid, complete reversal." },
        { text: "Oral vitamin K only", why: "Too slow for life-threatening bleeding.", errorType: "threshold" },
        { text: "Fresh frozen plasma alone", why: "Slower and less complete than prothrombin complex concentrate, with large volumes.", errorType: "knowledge" },
        { text: "Idarucizumab", why: "Reverses dabigatran only.", errorType: "knowledge" },
        { text: "Continue warfarin because of stroke risk", why: "Life-threatening bleeding takes priority; restarting is decided later.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Resuscitate, stop warfarin and reverse fully with prothrombin complex concentrate plus intravenous vitamin K, then urgent endoscopy.",
      rule: "Warfarin plus major bleed: PCC and IV vitamin K.",
      safetyCritical: true,
    },
  },
  levels: {
    "Coagulation cascade generates thrombin and fibrin": { beginner: "Clotting proteins make a clot" },
    "Warfarin blocks vitamin K recycling, lowering factors II, VII, IX and X": { beginner: "Warfarin stops the liver making clotting proteins" },
    "DOACs directly inhibit factor Xa or thrombin": { beginner: "Newer tablets block one clotting protein" },
    "Heparins accelerate antithrombin": { beginner: "Heparin boosts a natural anti-clotting protein" },
    "Interactions, kidney injury or dosing errors push the effect too high": { beginner: "Other things make the blood too thin" },
    "Bruising, bleeding gums, haematuria, melaena or prolonged bleeding": { beginner: "Bruising and bleeding" },
    "INR for warfarin; renal function and timing for DOACs": { beginner: "Blood tests and dose timing" },
    "Major bleeding: intracranial, gastrointestinal or retroperitoneal": { beginner: "Dangerous bleeding" },
    "Stopping or under-dosing allows stroke or thrombosis": { beginner: "Stopping can cause a clot or stroke" },
  },
  enquiry: {
    opening: "Two people with the same INR and the same injury can bleed very differently.",
    questions: [
      {
        question: "Why do some people bleed seriously on anticoagulants while others with the same drug level do not?",
        status: "emerging",
        answer: {
          beginner: "Bleeding depends not only on how thin the blood is but on weak spots in the body, such as an ulcer or fragile blood vessels in the brain.",
          student: "Anticoagulants often unmask a lesion (peptic ulcer, colorectal tumour, bladder cancer) rather than cause bleeding from healthy tissue. Age, frailty, renal impairment, prior bleeding, concurrent antiplatelets and cerebral small vessel disease add risk.",
          advanced: "Markers such as cerebral microbleeds on MRI are associated with intracranial bleeding risk, but how they should change anticoagulation decisions remains under study, and existing bleeding scores predict poorly for individuals.",
        },
        discriminate: "Prospective studies relating measured drug levels, structural lesions and vascular imaging markers to bleeding events would separate drug intensity from tissue vulnerability.",
        limits: "Drug levels are rarely measured at the time of a bleed, and people at highest risk are often excluded from trials.",
        claims: ["PHP-ACG-010"],
      },
    ],
  },
  sources: [S.cksAnticoag, S.ukGuidance, S.textbook],
  claims: [
    { id: "PHP-ACG-010", text: "The coagulation cascade and vitamin K-dependent factors; mechanisms of warfarin, factor Xa inhibitors, dabigatran and heparins; drug interactions and renal accumulation; heparin-induced thrombocytopenia; bleeding and thrombotic complications; anticoagulants unmasking lesions and factors in individual bleeding risk. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PHP-ACG-001", text: "UK oral anticoagulants: warfarin (a vitamin K antagonist inhibiting factors II, VII, IX and X and proteins C and S) and the DOACs apixaban, edoxaban and rivaroxaban (direct reversible factor Xa inhibitors) and dabigatran (direct thrombin inhibitor). DOACs are licensed for stroke prevention in non-valvular AF with at least one risk factor and for treatment and secondary prevention of DVT and PE. Bleeding is the commonest adverse effect. Warfarin, apixaban, dabigatran and rivaroxaban have antidotes; edoxaban currently has none. DOACs need no INR monitoring but do need regular review of treatment, bleeding, thromboembolic events and information.", source: "nice-cks-anticoagulation-oral", locator: "Summary", review: "unreviewed" },
    { id: "PHP-ACG-020", text: "Establishing agent, indication, last dose and renal function; INR target usually 2.5 (range 2 to 3) on warfarin for most indications; full blood count, clotting, renal function and group and save; CT head after head injury on anticoagulants; drug-specific assays; platelet monitoring on heparin; investigating the bleeding source; prothrombin complex concentrate and intravenous vitamin K for major warfarin bleeding; oral vitamin K for high INR without major bleeding; idarucizumab for dabigatran; factor Xa inhibitor reversal per local protocol; protamine for heparin; peri-procedural interruption and selective bridging; ongoing review; restarting after a bleed; escalation pathways. Doses deliberately omitted. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
