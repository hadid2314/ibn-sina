import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Iatrogenic condition: harm arising from healthcare. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; reporting and management points not checked against UK guidance.
 */
export const iatrogenicCondition: TopicPage = {
  slug: "iatrogenic-condition",
  vignette: {
    text:
      "An 84-year-old woman on a medical ward becomes drowsy and confused on her fourth day in hospital. She was admitted with a urinary infection and has been well hydrated. Her chart shows a new regular medicine for night-time pain, a sleeping tablet given two nights running, and intravenous fluids running since admission. Her sodium has fallen since admission and her creatinine has risen.",
    question: "What features of her care could themselves have made her unwell?",
    reveal:
      "This is likely harm from healthcare itself: sedating medicines that accumulate in an older person, hypotonic or excessive fluids lowering sodium, and possibly a nephrotoxic or renally cleared drug contributing to kidney injury. Stop or reduce the likely causes, correct what can be corrected, review all medicines, tell her and her family openly what happened, and report it so the system can learn.",
  },
  summary: {
    beginner:
      "An iatrogenic condition is an illness or injury caused by medical care, such as a side effect of a medicine, an infection caught in hospital or a complication of an operation. Some are unavoidable risks of good care; others come from mistakes. Doctors should spot them, put them right, be honest with the patient and report them so they happen less often.",
    student:
      "Iatrogenic harm includes adverse drug reactions (ADRs: type A predictable and dose-related, type B idiosyncratic or allergic), medication errors, healthcare-associated infection, procedural complications, falls and pressure ulcers in hospital, and harm from investigations (radiation, contrast) and overdiagnosis. Think of it whenever a patient deteriorates after starting a medicine or procedure, especially older people on many medicines. Management: stop or reverse the cause, treat the effect, review all medicines (medicines reconciliation), be open with the patient (the professional and statutory duty of candour), and report: suspected ADRs to the MHRA Yellow Card scheme and incidents through the local reporting system.",
    advanced:
      "Systems thinking (the Swiss cheese model) treats most error as the alignment of latent system weaknesses with an active failure, so blame-free reporting and redesign prevent more harm than individual sanction. Prescribing cascades, where a side effect is mistaken for a new condition and treated with another medicine, are a common hidden route to harm in older people.",
  },
  normal: {
    beginner: "Medical care is meant to help, but every medicine, test and operation carries some risk.",
    student:
      "Every intervention has a benefit-risk balance. Safe care relies on layered defences: correct indication, dose adjusted for age, weight and kidney function, checking for interactions and allergy, monitoring and review.",
    advanced: "Pharmacokinetics change with age (reduced renal clearance, more body fat, lower albumin) and pharmacodynamic sensitivity rises, particularly in the brain, so standard doses can be excessive.",
  },
  keyPoints: [
    "New symptoms after a new medicine or procedure: think iatrogenic first.",
    "ADR type A is predictable and dose-related; type B is idiosyncratic or allergic.",
    "Stop or reverse the cause, treat the effect, review every medicine.",
    "Be open with the patient and report: Yellow Card for suspected ADRs, local incident system for errors.",
    "Older people on many medicines are at highest risk; watch for prescribing cascades.",
  ],
  mechanism: [
    {
      id: "intervention",
      kind: "trigger",
      label: "A medicine, procedure, device or admission",
      why: {
        beginner: "Treatment starts: a new tablet, a drip, an operation or a stay in hospital.",
        student: "Every intervention carries risk; risk rises with frailty, polypharmacy, renal or hepatic impairment and extremes of age.",
      },
      claims: ["OTH-IAT-010"],
    },
    {
      id: "defences",
      kind: "process",
      label: "Layered defences fail or a known risk occurs",
      from: [{ id: "intervention", verb: "carries risk when", type: "risk" }],
      predict: "If a drug is prescribed correctly and still causes harm, was there an error?",
      why: {
        beginner: "Sometimes a known side effect happens despite correct care; sometimes a mistake slips through several checks.",
        student: "Distinguish an adverse event from a known risk (no error) from one caused by error (wrong drug, dose, patient, route or time); most errors reflect system weaknesses lining up.",
      },
      claims: ["OTH-IAT-010"],
    },
    {
      id: "adr",
      kind: "process",
      label: "Adverse drug reaction or interaction",
      from: [{ id: "defences", verb: "includes", type: "causes" }],
      why: {
        beginner: "A medicine causes an unwanted effect, sometimes because it builds up or clashes with another drug.",
        student: "Type A: exaggerated known effect, dose-related (for example bleeding on anticoagulants, sedation, hypoglycaemia). Type B: unpredictable (anaphylaxis, severe skin reactions). Interactions and reduced clearance are common contributors.",
      },
      claims: ["OTH-IAT-010"],
    },
    {
      id: "hai",
      kind: "process",
      label: "Healthcare-associated infection or procedural injury",
      from: [{ id: "defences", verb: "includes", type: "causes" }],
      why: {
        beginner: "Lines, catheters and operations can let germs in or injure nearby tissues.",
        student: "Line and catheter infections, surgical site infection, Clostridioides difficile after antibiotics, pneumothorax after central line insertion, bleeding or organ injury from procedures.",
      },
      claims: ["OTH-IAT-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "New symptoms after the intervention",
      from: [
        { id: "adr", verb: "shows as", type: "causes" },
        { id: "hai", verb: "shows as", type: "causes" },
      ],
      why: {
        beginner: "The person develops a new problem such as confusion, a fall, a rash, diarrhoea or bleeding.",
        student: "Timing is the key clue: onset after starting, increasing or adding a treatment. Older people often present with confusion, falls or reduced mobility rather than a specific symptom.",
      },
      claims: ["OTH-IAT-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Abnormal results: sodium, potassium, creatinine, drug levels",
      from: [{ id: "adr", verb: "is detected by", type: "reveals" }],
      why: {
        beginner: "Blood tests can show the harm, such as a low salt level or strained kidneys.",
        student: "Hyponatraemia (diuretics, SSRIs, hypotonic fluids), hyperkalaemia (ACE inhibitors, potassium-sparing diuretics), acute kidney injury (NSAIDs, contrast, aminoglycosides), raised drug levels (digoxin, lithium), raised INR.",
      },
      claims: ["OTH-IAT-010"],
    },
    {
      id: "cascade",
      kind: "complication",
      label: "Prescribing cascade",
      from: [{ id: "symptoms", verb: "if misread as a new disease leads to", type: "worsens" }],
      why: {
        beginner: "A side effect is mistaken for a new illness and another medicine is added, causing more side effects.",
        student: "For example ankle swelling from a calcium-channel blocker treated with a diuretic. Always ask whether a new symptom could be a drug effect before adding treatment.",
      },
      claims: ["OTH-IAT-010"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Serious harm, longer stay or death",
      from: [
        { id: "symptoms", verb: "if unrecognised can progress to", type: "risk" },
        { id: "labs", verb: "if not acted on leads to", type: "risk" },
      ],
      why: {
        beginner: "Unnoticed, the harm can become serious or even fatal.",
        student: "Iatrogenic harm prolongs admission, causes disability and death, and erodes trust; prompt recognition, open disclosure and reporting limit the damage and prevent recurrence.",
      },
      claims: ["OTH-IAT-010", "OTH-IAT-020"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Adverse drug reaction", "Medication error", "Healthcare-associated infection", "Procedural complication", "Falls and pressure ulcers", "Overdiagnosis and overtreatment"] },
    { label: "High-risk medicines", items: ["Anticoagulants", "Insulin", "Opioids", "Sedatives", "NSAIDs", "Digoxin", "Lithium", "Aminoglycosides"] },
    { label: "Risk factors", items: ["Older age", "Polypharmacy", "Renal or hepatic impairment", "Frailty", "Transitions of care"] },
    { label: "Response", items: ["Stop or reverse", "Treat the effect", "Medicines reconciliation", "Duty of candour", "Yellow Card", "Incident report"] },
  ],
  presentation: {
    symptoms: [
      { text: "New confusion or drowsiness after a sedative, opioid or anticholinergic", node: "symptoms", presents: ["confusion-acute-and-chronic"], claims: ["OTH-IAT-010"] },
      { text: "Falls after starting antihypertensives or sedatives", node: "symptoms", presents: ["falls"] },
      { text: "Diarrhoea after antibiotics", node: "hai", presents: ["diarrhoea"] },
      { text: "Bleeding or bruising on anticoagulants", node: "adr", presents: ["patient-on-anti-coagulant-therapy", "bruising"] },
    ],
    signs: [
      { text: "Rash, wheeze or collapse soon after a new medicine", node: "adr", presents: ["allergy-allergic-reaction", "anaphylaxis-presentation"] },
      { text: "Red, swollen line or wound site; fever after a procedure", node: "hai", presents: ["post-operative-care-and-complications", "fever"] },
    ],
    labs: [
      { text: "Hyponatraemia, hyperkalaemia or rising creatinine after a medicine or fluid change", node: "labs", presents: ["electrolyte-abnormalities", "acute-kidney-injury-presentation"], claims: ["OTH-IAT-010"] },
      { text: "Raised INR or toxic drug level", node: "labs" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Medication history and drug chart review against the timeline",
        shows: {
          beginner: "Line up when each treatment started with when the problem began.",
          student: "Includes over-the-counter and herbal products; check doses against renal function, interactions and recent changes.",
        },
        node: "intervention",
        claims: ["OTH-IAT-020"],
      },
      { test: "Urea and electrolytes, glucose, FBC, INR where relevant", shows: "Electrolyte disturbance, kidney injury, hypoglycaemia, bleeding.", node: "labs", claims: ["OTH-IAT-020"] },
    ],
    confirmatory: [
      { test: "Drug levels, cultures or imaging as indicated", shows: "Digoxin or lithium levels, blood and line cultures, stool for C. difficile toxin, chest X-ray after line insertion.", node: "labs", claims: ["OTH-IAT-020"] },
    ],
    definitive: [
      { test: "Response to stopping the suspected cause (dechallenge)", shows: "Improvement after withdrawal supports causation; deliberate rechallenge is generally avoided when the reaction was serious.", node: "adr", claims: ["OTH-IAT-010"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE assessment; anaphylaxis: adrenaline 500 micrograms intramuscularly (0.5 mL of 1 in 1000) for an adult, repeated after 5 minutes if needed", claims: ["OTH-IAT-002", "OTH-IAT-020"] },
      { action: "Stop, withhold or reverse the likely cause (for example naloxone for opioid toxicity, anticoagulant reversal for major bleeding)", claims: ["OTH-IAT-020"] },
    ],
    firstLine: [
      { action: "Treat the consequence: correct fluids and electrolytes, treat infection, manage the complication", claims: ["OTH-IAT-020"] },
      { action: "Full medicines reconciliation and review; record the reaction clearly in the notes and allergy record", claims: ["OTH-IAT-001", "OTH-IAT-020"] },
    ],
    definitive: [
      { action: "Be open: explain to the patient and family what happened, apologise and record the conversation (duty of candour)", claims: ["OTH-IAT-020"] },
      { action: "Report: suspected ADRs to the MHRA Yellow Card scheme; errors and incidents through the local reporting system", claims: ["OTH-IAT-020"] },
    ],
    escalation: [
      { action: "Serious harm or a never event: inform seniors and the patient safety team for a formal investigation focused on system learning", claims: ["OTH-IAT-020"] },
    ],
  },
  reasoning: [
    { answer: "Every medicine and procedure is chosen because benefit should outweigh a known risk." },
    { answer: "A known risk occurs, or a chain of system weaknesses lets an error reach the patient." },
    { answer: "The result is a drug reaction, infection, injury or metabolic disturbance caused by care." },
    { answer: "New symptoms or abnormal results that follow the timing of a treatment change, often non-specific in older people." },
    { answer: "Progression of the original illness, a new unrelated illness, or a combination." },
    { answer: "Anaphylaxis, major bleeding, respiratory depression, severe hyponatraemia or hyperkalaemia, sepsis." },
    { answer: "Stop or reverse the cause, treat the effect, review all medicines, be open and report." },
    { answer: "When the treatment is essential (for example anticoagulation for a mechanical valve) the plan is to adjust, monitor and protect rather than stop." },
  ],
  twist: {
    change: "Within minutes of the first dose of an intravenous antibiotic, she develops wheeze, swollen lips and a falling blood pressure.",
    consequence: "This is a type B reaction, anaphylaxis: stop the infusion, give intramuscular adrenaline and follow the anaphylaxis algorithm, then record the allergy, report on Yellow Card and arrange follow-up.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a standard dose of a sedative can cause confusion in an 85-year-old but not in a 30-year-old.",
      prompt: "Think about clearance and sensitivity.",
      keyPoints: ["Reduced renal and hepatic clearance", "Longer half-life, accumulation", "Increased brain sensitivity", "Polypharmacy and interactions", "Type A, dose-related reaction"],
      model: "In older people clearance falls and distribution changes, so the drug accumulates and its half-life lengthens; the brain is also more sensitive to sedation and anticholinergic effects. Other medicines add to the effect. The result is a dose-related (type A) reaction presenting as delirium.",
      rule: "Start low, go slow in older people.",
    },
    q2: {
      kind: "recognition",
      stem: "A man started on amlodipine develops ankle swelling and is then prescribed furosemide; a week later he is dizzy and his sodium is low.",
      prompt: "What has happened?",
      keyPoints: ["Side effect of first drug", "Mistaken for new problem", "Second drug added", "New side effect"],
      model: "A prescribing cascade: amlodipine-related oedema was treated with a diuretic, which then caused postural dizziness and hyponatraemia. The fix is to review and change the first drug.",
      answerLabel: "Prescribing cascade",
      rule: "New symptom: is it a drug?",
    },
    q3: {
      kind: "management",
      stem: "A patient develops a widespread rash three days after starting a new antibiotic. The reaction is stopped and treated.",
      lead: "How should the suspected reaction be reported nationally in the UK?",
      options: [
        { text: "MHRA Yellow Card scheme", why: "Correct. The UK scheme for suspected adverse drug reactions." },
        { text: "Notification to the local health protection team", why: "That is for notifiable infectious diseases.", errorType: "discrimination" },
        { text: "Only in the hospital notes", why: "Record it, but national reporting allows signals to be detected.", errorType: "application" },
        { text: "Report to the GMC", why: "Not a regulator matter unless there is a concern about a doctor's fitness to practise.", errorType: "knowledge" },
        { text: "No report unless the drug was given in error", why: "Suspected ADRs are reported whether or not an error occurred.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Anyone, including patients, can report a suspected ADR on Yellow Card; certainty of causation is not required.",
      rule: "Suspected ADR: Yellow Card.",
    },
    q4: {
      kind: "discrimination",
      stem: "Which is a type B adverse drug reaction?",
      lead: "Choose one.",
      options: [
        { text: "Anaphylaxis to penicillin", why: "Correct. Unpredictable and not related to the drug's usual pharmacology." },
        { text: "Bleeding on warfarin", why: "Type A: exaggerated expected effect.", errorType: "discrimination" },
        { text: "Hypoglycaemia on a sulfonylurea", why: "Type A, dose-related.", errorType: "discrimination" },
        { text: "Bradycardia on a beta-blocker", why: "Type A.", errorType: "discrimination" },
        { text: "Respiratory depression from an opioid", why: "Type A.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Type A reactions extend the drug's known action and depend on dose; type B reactions are bizarre, often immune-mediated and not dose-related.",
      rule: "A for augmented, B for bizarre.",
    },
    q5: {
      kind: "management",
      stem: "A patient is given ten times the intended dose of a medicine through a prescribing error. She is monitored and comes to no lasting harm.",
      lead: "What should happen next?",
      options: [
        { text: "Tell her openly what happened, apologise and report it through the incident system", why: "Correct. Duty of candour and learning from incidents apply." },
        { text: "Say nothing because no harm resulted", why: "Openness is still expected and the incident still reported for learning.", errorType: "application" },
        { text: "Only discipline the prescriber", why: "Errors usually reflect system weaknesses; blame alone prevents little.", errorType: "mechanism" },
        { text: "Report on Yellow Card only", why: "Yellow Card is for suspected ADRs; an error needs incident reporting.", errorType: "discrimination" },
        { text: "Wait until discharge to discuss it", why: "Disclosure should be prompt.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Be open, apologise, record the discussion and report so the system can learn.",
      rule: "Be open, say sorry, report.",
      safetyCritical: true,
    },
  },
  levels: {
    "A medicine, procedure, device or admission": { beginner: "Treatment starts" },
    "Layered defences fail or a known risk occurs": { beginner: "A side effect or a slip happens" },
    "Adverse drug reaction or interaction": { beginner: "A medicine causes harm" },
    "Healthcare-associated infection or procedural injury": { beginner: "An infection or injury from care" },
    "New symptoms after the intervention": { beginner: "A new problem appears" },
    "Abnormal results: sodium, potassium, creatinine, drug levels": { beginner: "Blood tests show the harm" },
    "Prescribing cascade": { beginner: "One medicine leads to another" },
    "Serious harm, longer stay or death": { beginner: "Serious harm if missed" },
  },
  enquiry: {
    opening: "Hospitals that report more incidents are often the safer ones.",
    questions: [
      {
        question: "Why might a higher rate of incident reporting signal a safer, not a more dangerous, organisation?",
        status: "debated",
        answer: {
          beginner: "Where staff feel safe to speak up, they report more small problems, which lets the hospital fix things before serious harm happens.",
          student: "Reporting rates reflect culture as much as harm. A just, open culture encourages reporting of near misses and low-harm events, which provides the information needed to redesign systems.",
          advanced: "Associations between reporting rates and safety culture are observational; reporting is incomplete and biased towards certain event types, so rates cannot measure true harm and must be combined with case-note review and outcome data.",
        },
        discriminate: "Comparing reporting rates with independently measured harm from structured case-note review would show whether high reporters actually have less harm.",
        limits: "Reporting systems capture only a fraction of events, and definitions differ between organisations.",
        claims: ["OTH-IAT-010"],
      },
    ],
  },
  sources: [S.rcukAnaphylaxis, S.cg183, S.ukGuidance, S.textbook],
  claims: [
    { id: "OTH-IAT-010", text: "Types of iatrogenic harm, type A and type B adverse drug reactions, pharmacokinetic and pharmacodynamic changes with age, drug causes of electrolyte disturbance and kidney injury, prescribing cascades, dechallenge, systems thinking (Swiss cheese model), and evidence on reporting culture. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OTH-IAT-001", text: "NICE CG183: suspect drug allergy from the history, examination and timing (anaphylaxis or urticaria usually within 1 hour; exanthem or fixed drug eruption 6 to 10 days after first exposure; DRESS 2 to 6 weeks; Stevens-Johnson syndrome or toxic epidermal necrolysis 7 to 14 days; within 3 days of re-exposure). Allergy is more likely if the drug is known to cause that reaction or a similar reaction occurred before, and less likely with a possible non-drug cause or gastrointestinal symptoms alone. After suspected drug anaphylaxis take 2 timed mast cell tryptase samples; do not use specific IgE testing outside specialist settings. Consider stopping the drug, treat the reaction, send severe reactions to hospital, and document the drug, reaction, date and drugs to avoid, recording allergy separately from adverse drug reactions and checking allergy status before every prescription. Refer to a specialist drug allergy service after suspected anaphylaxis or a severe non-immediate cutaneous reaction (DRESS, Stevens-Johnson syndrome, toxic epidermal necrolysis), and for suspected beta-lactam allergy when a beta-lactam is needed or likely to be needed often. After a non-selective NSAID reaction avoid all non-selective NSAIDs; asthma with nasal polyps suggests NSAID-sensitive asthma.", source: "nice-cg183", locator: "Recommendations 1.1 to 1.4", review: "unreviewed" },
    { id: "OTH-IAT-002", text: "Recognition by sudden airway, breathing or circulation problems usually with skin changes; call for help, remove trigger, lie flat (sit if breathing easier, left side if pregnant); IM adrenaline 1 mg/mL into the anterolateral thigh: over 12 years 500 micrograms, 6 to 12 years 300, 6 months to 6 years 150, under 6 months 100 to 150; airway, high-flow oxygen, pulse oximetry, ECG and BP monitoring; repeat IM adrenaline after 5 minutes and give a crystalloid bolus (adults 500 to 1,000 mL, children 10 mL/kg); refractory algorithm if no improvement after two doses; IV adrenaline only by experienced specialists.", source: "rcuk-anaphylaxis-2021", locator: "Anaphylaxis algorithm 2021 (one-page algorithm and its footnotes 1 to 3)", review: "unreviewed" },
    { id: "OTH-IAT-020", text: "Medication review against the timeline, blood tests and targeted tests, ABCDE and adrenaline for anaphylaxis, stopping or reversing the cause, medicines reconciliation, duty of candour, Yellow Card reporting of suspected ADRs, local incident reporting and escalation of serious incidents. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
