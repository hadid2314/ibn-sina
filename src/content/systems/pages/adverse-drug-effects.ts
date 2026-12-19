import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Adverse drug effects: classification, mechanisms, recognition, reporting and prevention.
 * Fast-pass teaching draft written from general UK teaching. Not clinically reviewed; guidance not checked.
 */
export const adverseDrugEffects: TopicPage = {
  slug: "adverse-drug-effects",
  vignette: {
    text:
      "An 84-year-old woman is brought in after two falls in a week. She has become muddled and sleepy. Over the last month she was started on a new tablet for her blood pressure, a stronger painkiller for her knees and something to help her sleep. Her eGFR has fallen compared with last year and her sodium is low.",
    question: "What single process might explain all of her new problems, and what is the first thing to review?",
    reveal:
      "This is a cluster of adverse drug reactions in an older person with reduced renal reserve: a diuretic-type antihypertensive causing hyponatraemia and postural hypotension, plus an opioid and a hypnotic causing sedation and falls. The first step is a structured medication review, stopping or reducing the likely culprits, and reporting the reactions through the Yellow Card scheme.",
  },
  summary: {
    beginner:
      "Every medicine can cause unwanted effects as well as the effect we want. Some are an exaggeration of what the drug normally does, so they depend on the dose. Others are allergic or unpredictable. Older people taking many medicines are most at risk, and side effects are a common reason for hospital admission.",
    student:
      "An adverse drug reaction (ADR) is a harmful, unintended response to a medicine at normal use. Type A (augmented) reactions are predictable from the pharmacology, dose-related and common (for example bleeding on anticoagulants, hypoglycaemia on sulfonylureas). Type B (bizarre) reactions are unpredictable, not dose-related and often immune or idiosyncratic (anaphylaxis, Stevens-Johnson syndrome, drug-induced liver injury). Other types: C (chronic, for example steroid-induced osteoporosis), D (delayed, for example teratogenicity), E (end of use, withdrawal), F (failure of therapy, often an interaction). Risk factors: age, polypharmacy, renal or hepatic impairment, narrow therapeutic index drugs, pregnancy, genetic variation. Report suspected reactions on the MHRA Yellow Card scheme.",
    advanced:
      "The A-to-F classification is descriptive; the DoTS system (dose relatedness, timing, susceptibility) better captures that many 'bizarre' reactions have a mechanism, for example HLA-B*57:01 and abacavir hypersensitivity, or HLA-B*15:02 and carbamazepine-induced SJS in people of South-East Asian ancestry. Causality assessment is probabilistic: dechallenge and rechallenge help, but rechallenge is unethical for serious reactions.",
  },
  normal: {
    beginner: "A medicine is designed to act on one target in the body at a dose that helps without harming.",
    student:
      "Each drug has a therapeutic window between the concentration that works and the one that harms. Concentration depends on absorption, distribution, metabolism (often hepatic cytochrome P450) and excretion (often renal).",
    advanced: "Pharmacokinetic and pharmacodynamic variability between people means the same dose can sit inside one person's window and outside another's.",
  },
  keyPoints: [
    "Any new symptom in someone on medicines: consider an adverse drug reaction first.",
    "Type A: dose-related, predictable, common; Type B: unpredictable, often immune, can be severe.",
    "Older age, polypharmacy and renal or hepatic impairment raise the risk.",
    "Narrow therapeutic index drugs (warfarin, digoxin, lithium, aminoglycosides, phenytoin) need monitoring.",
    "Report suspected reactions on the Yellow Card scheme; record allergies clearly with the reaction.",
  ],
  mechanism: [
    {
      id: "exposure",
      kind: "trigger",
      label: "A medicine is given to a susceptible person",
      why: {
        beginner: "Age, other medicines, weak kidneys or liver, or genes can make someone react badly.",
        student: "Susceptibility: extremes of age, polypharmacy, renal or hepatic impairment, pregnancy, genetic variation, previous reaction.",
      },
      claims: ["PHARM-ADE-010"],
    },
    {
      id: "kinetics",
      kind: "process",
      label: "Drug level rises above the therapeutic window",
      from: [{ id: "exposure", verb: "through reduced clearance or an interaction leads to", type: "causes" }],
      predict: "A patient on a stable dose of a renally cleared drug develops an acute kidney injury. What happens to the drug level?",
      why: {
        beginner: "If the body cannot clear the drug, it builds up and the normal effect becomes too strong.",
        student: "Reduced renal or hepatic clearance, enzyme inhibition by a second drug, or dose error raise concentration.",
      },
      claims: ["PHARM-ADE-010"],
    },
    {
      id: "typeA",
      kind: "process",
      label: "Type A: exaggerated known pharmacology",
      from: [{ id: "kinetics", verb: "produces", type: "causes" }],
      why: {
        beginner: "The drug does what it always does, just too much, or in the wrong place.",
        student: "Predictable from the drug's actions, dose-related; on-target (bleeding with anticoagulants) or off-target (anticholinergic effects of tricyclics).",
      },
      claims: ["PHARM-ADE-010"],
    },
    {
      id: "typeB",
      kind: "process",
      label: "Type B: immune or idiosyncratic reaction",
      from: [{ id: "exposure", verb: "in some people triggers", type: "causes" }],
      why: {
        beginner: "The body's defences react to the drug as if it were an invader, whatever the dose.",
        student: "Not predictable from pharmacology; includes IgE-mediated anaphylaxis, delayed T-cell reactions (rashes, SJS/TEN, DRESS) and idiosyncratic organ injury.",
      },
      uncertain: true,
      claims: ["PHARM-ADE-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "New symptoms: falls, confusion, rash, bleeding, GI upset",
      from: [
        { id: "typeA", verb: "presents as", type: "causes" },
        { id: "typeB", verb: "presents as", type: "causes" },
      ],
      why: {
        beginner: "Side effects often look like a new illness, so they are easy to miss.",
        student: "In older people ADRs commonly present non-specifically: falls, delirium, constipation, urinary retention, postural hypotension.",
      },
      claims: ["PHARM-ADE-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Abnormal electrolytes, renal or liver tests, drug levels",
      from: [{ id: "typeA", verb: "is shown by", type: "reveals" }],
      why: "Hyponatraemia, hyperkalaemia, raised creatinine, deranged liver tests, raised INR or a high drug level point to the culprit.",
      claims: ["PHARM-ADE-010", "PHARM-ADE-020"],
    },
    {
      id: "cascade",
      kind: "complication",
      label: "Prescribing cascade",
      from: [{ id: "symptoms", verb: "if mistaken for a new disease leads to", type: "worsens" }],
      why: {
        beginner: "A side effect is treated with another medicine, which brings its own side effects.",
        student: "For example ankle oedema from amlodipine treated with a diuretic, causing hyponatraemia and falls.",
      },
      claims: ["PHARM-ADE-010"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Admission, organ damage or death",
      from: [
        { id: "symptoms", verb: "if unrecognised leads to", type: "risk" },
        { id: "typeB", verb: "when severe causes", type: "risk" },
      ],
      why: "ADRs are a common, often preventable cause of hospital admission, particularly from anticoagulants, antiplatelets, NSAIDs, diuretics and opioids.",
      claims: ["PHARM-ADE-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["A: augmented", "B: bizarre", "C: chronic", "D: delayed", "E: end of use", "F: failure"] },
    { label: "Risk factors", items: ["Older age", "Polypharmacy", "Renal impairment", "Hepatic impairment", "Pregnancy", "Genetic variation"] },
    { label: "Narrow therapeutic index", items: ["Warfarin", "Digoxin", "Lithium", "Aminoglycosides", "Phenytoin", "Theophylline"] },
    { label: "Common culprits of admission", items: ["Anticoagulants", "Antiplatelets", "NSAIDs", "Diuretics", "Opioids", "Insulin and sulfonylureas"] },
    { label: "Actions", items: ["Stop or reduce", "Treat the effect", "Document allergy", "Yellow Card report", "Medication review"] },
  ],
  presentation: {
    symptoms: [
      { text: "Falls, dizziness or postural symptoms after a new antihypertensive, sedative or opioid", node: "symptoms", presents: ["falls", "dizziness"], claims: ["PHARM-ADE-010"] },
      { text: "New confusion or drowsiness", node: "symptoms", presents: ["confusion-acute-and-chronic"] },
      { text: "Rash, itch or swelling after a new drug", node: "typeB", presents: ["skin-rash-acute-and-chronic", "allergy-allergic-reaction"] },
      { text: "Nausea, diarrhoea, constipation or bleeding", node: "typeA", presents: ["nausea", "constipation-presentation"] },
    ],
    signs: [
      { text: "Postural drop in blood pressure, bradycardia", node: "typeA", presents: ["low-blood-pressure"] },
      { text: "Bruising or bleeding on anticoagulants", node: "typeA", presents: ["bruising", "patient-on-anti-coagulant-therapy"] },
      { text: "Mucosal involvement, skin blistering or fever with rash: severe cutaneous reaction", node: "typeB" },
    ],
    labs: [
      { text: "Hyponatraemia, hyperkalaemia, rising creatinine", node: "labs", presents: ["electrolyte-abnormalities"] },
      { text: "Raised INR or supratherapeutic drug level", node: "labs" },
      { text: "Deranged liver tests or cytopenias", node: "labs" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full medication history, including over-the-counter and herbal products, with timing of starts and changes",
        shows: {
          beginner: "Which medicines started just before the problem began.",
          student: "Temporal relationship is the key to attributing a reaction; check recent dose changes and new interacting drugs.",
        },
        node: "exposure",
        claims: ["PHARM-ADE-001", "PHARM-ADE-020"],
      },
      { test: "U&E, LFTs, FBC, glucose", shows: "Electrolyte disturbance, renal or hepatic injury, cytopenias, hypoglycaemia.", node: "labs", claims: ["PHARM-ADE-020"] },
    ],
    confirmatory: [
      { test: "Drug levels where available (digoxin, lithium, aminoglycosides, phenytoin) and INR on warfarin", shows: "Confirms toxicity of a narrow therapeutic index drug.", node: "kinetics", claims: ["PHARM-ADE-020"] },
      { test: "Mast cell tryptase after a suspected anaphylactic reaction", shows: "Supports an immediate hypersensitivity reaction.", node: "typeB", claims: ["PHARM-ADE-001"] },
    ],
    definitive: [
      { test: "Dechallenge (improvement on stopping) and, rarely, specialist allergy testing", shows: "Strengthens causality; rechallenge is avoided after serious reactions.", node: "typeB", claims: ["PHARM-ADE-001", "PHARM-ADE-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat the life-threatening effect first: anaphylaxis with intramuscular adrenaline, bleeding with reversal, severe hypoglycaemia with glucose; specific antidotes where they exist", claims: ["PHARM-ADE-020"] },
    ],
    firstLine: [
      { action: "Stop or reduce the suspected drug, weighing the reason it was prescribed; choose an alternative from a different class if needed", claims: ["PHARM-ADE-001", "PHARM-ADE-020"] },
      { action: "Record the drug and the nature of the reaction in the allergy and ADR record, and tell the patient", claims: ["PHARM-ADE-001"] },
    ],
    definitive: [
      { action: "Report the suspected reaction on the Yellow Card scheme (especially serious reactions, black triangle medicines, children)", claims: ["PHARM-ADE-020"] },
      { action: "Structured medication review to deprescribe and avoid cascades; adjust doses for renal and hepatic function", claims: ["PHARM-ADE-020"] },
    ],
    escalation: [
      { action: "Severe cutaneous reactions, organ failure or anaphylaxis: critical care, dermatology, hepatology or allergy referral as appropriate", claims: ["PHARM-ADE-001", "PHARM-ADE-020"] },
    ],
  },
  reasoning: [
    { answer: "A medicine acts within a therapeutic window set by its dose and the body's handling of it." },
    { answer: "Raised levels, an interaction or an immune response push the effect outside that window." },
    { answer: "Exaggerated pharmacology or hypersensitivity causes new symptoms and organ damage." },
    { answer: "Often non-specifically: falls, confusion, rash, bleeding, electrolyte disturbance, timed after a drug change." },
    { answer: "New disease, progression of existing disease, infection, withdrawal effects, non-adherence." },
    { answer: "Anaphylaxis, mucosal blistering, major bleeding, severe hypoglycaemia, toxic drug levels." },
    { answer: "Stabilise, stop or reduce the culprit, document, report and review the whole medication list." },
    { answer: "Whether the drug is essential, whether a safe alternative exists, and the severity of the reaction." },
  ],
  twist: {
    change: "Instead of falls, the woman develops fever, painful skin and blisters in her mouth two weeks after starting a new anticonvulsant.",
    consequence: "This is a Type B severe cutaneous reaction (Stevens-Johnson syndrome or toxic epidermal necrolysis), not a dose effect: stop the drug immediately, seek urgent specialist care and never re-expose.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a drug that was tolerated for years can suddenly cause toxicity without any change in dose.",
      prompt: "Think about what controls the concentration of the drug.",
      keyPoints: ["Concentration depends on clearance", "Acute kidney injury or liver impairment reduces clearance", "A new enzyme-inhibiting drug reduces metabolism", "Level rises above the therapeutic window"],
      model: "The dose is only half the story. If clearance falls, through acute kidney injury, dehydration, liver disease or a new drug that inhibits its metabolism, the steady-state concentration rises and the drug's normal effect becomes toxic.",
      rule: "Same dose, less clearance, more drug.",
    },
    q2: {
      kind: "recognition",
      stem: "A man on long-term warfarin is started on clarithromycin for a chest infection. A week later he has spontaneous bruising.",
      prompt: "What has happened?",
      keyPoints: ["Clarithromycin inhibits warfarin metabolism", "INR rises", "Type A reaction from an interaction", "Check INR and manage bleeding"],
      model: "A drug interaction: the macrolide inhibits the enzymes that clear warfarin, the INR rises and he bruises. It is a predictable, dose-related (Type A) reaction.",
      answerLabel: "Interaction raising the INR",
      rule: "New antibiotic on warfarin: check the INR.",
    },
    q3: {
      kind: "discrimination",
      stem: "Which of these is a Type B adverse drug reaction?",
      lead: "Choose one.",
      options: [
        { text: "Anaphylaxis after the first dose of a penicillin", why: "Correct. Immune, unpredictable from pharmacology and not dose-related." },
        { text: "Hypoglycaemia with gliclazide", why: "Predictable from the drug's action: Type A.", errorType: "discrimination" },
        { text: "Bradycardia with bisoprolol", why: "Exaggerated beta-blockade: Type A.", errorType: "discrimination" },
        { text: "Osteoporosis after years of prednisolone", why: "Chronic, cumulative effect: Type C.", errorType: "knowledge" },
        { text: "Rebound hypertension on stopping clonidine", why: "End-of-use (withdrawal) reaction: Type E.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Type B reactions are unpredictable and often immune-mediated.",
      rule: "B for bizarre: not dose-related.",
    },
    q4: {
      kind: "management",
      stem: "A hospital doctor suspects a serious adverse reaction to a recently licensed medicine.",
      lead: "What is the most appropriate additional action after treating the patient?",
      options: [
        { text: "Report it through the Yellow Card scheme", why: "Correct. Spontaneous reporting is how rare reactions are detected after licensing." },
        { text: "Report only if causality is certain", why: "Suspicion is enough to report.", errorType: "threshold" },
        { text: "Leave reporting to the manufacturer", why: "Any health professional or patient can and should report.", errorType: "knowledge" },
        { text: "Rechallenge to confirm the reaction before reporting", why: "Rechallenge after a serious reaction is unsafe.", errorType: "sequencing" },
        { text: "Record it only in the discharge letter", why: "Documentation alone does not inform the regulator.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Report suspected reactions; certainty is not required.",
      rule: "Suspect it, report it.",
      safetyCritical: true,
    },
    q5: {
      kind: "investigation",
      stem: "A woman on lithium becomes dehydrated with diarrhoea and develops a coarse tremor and confusion.",
      lead: "Which test should be done first to confirm the cause?",
      options: [
        { text: "Serum lithium level with U&E", why: "Correct. Dehydration and reduced renal clearance raise lithium into the toxic range." },
        { text: "CT head", why: "Does not address the likely drug toxicity first.", errorType: "sequencing" },
        { text: "Thyroid function", why: "Lithium affects the thyroid, but this does not explain acute toxicity.", errorType: "mechanism" },
        { text: "EEG", why: "Not the first test for a likely toxic level.", errorType: "application" },
        { text: "Blood cultures only", why: "Infection is possible but the level must be checked.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Narrow therapeutic index drug plus reduced clearance: measure the level.",
      rule: "Narrow window drug, new symptoms: check the level.",
      safetyCritical: true,
    },
  },
  levels: {
    "A medicine is given to a susceptible person": { beginner: "A medicine meets a vulnerable body" },
    "Drug level rises above the therapeutic window": { beginner: "Too much drug builds up" },
    "Type A: exaggerated known pharmacology": { beginner: "The usual effect, but too strong" },
    "Type B: immune or idiosyncratic reaction": { beginner: "An allergic or unexpected reaction" },
    "New symptoms: falls, confusion, rash, bleeding, GI upset": { beginner: "New problems that look like illness" },
    "Abnormal electrolytes, renal or liver tests, drug levels": { beginner: "Blood tests show the effect" },
    "Prescribing cascade": { beginner: "More medicines to treat side effects" },
    "Admission, organ damage or death": { beginner: "Serious harm or hospital stay" },
  },
  enquiry: {
    opening: "Two people take the same tablet at the same dose; one is well and the other ends up in intensive care.",
    questions: [
      {
        question: "How much of the difference between people in serious drug reactions is explained by genes?",
        status: "emerging",
        answer: {
          beginner: "Some people carry gene versions that make a particular drug dangerous for them, and a few of these can now be tested for before prescribing.",
          student: "A small number of strong associations are established (HLA-B*57:01 with abacavir hypersensitivity, HLA-B*15:02 with carbamazepine SJS/TEN, TPMT or NUDT15 with thiopurine toxicity, DPYD with fluoropyrimidine toxicity). Most reactions are not yet explained by a single gene.",
          advanced: "Pre-emptive panel genotyping is being trialled; the benefit depends on the gene-drug pair, population allele frequency and whether alternatives exist. Non-genetic factors (organ function, interactions, adherence) still dominate many Type A reactions.",
        },
        discriminate: "Does testing before prescribing reduce serious reactions compared with usual care in a randomised comparison?",
        limits: "Associations found in one ancestry group often do not transfer to others.",
        claims: ["PHARM-ADE-010"],
      },
    ],
  },
  sources: [S.cg183, S.ukGuidance, S.textbook],
  claims: [
    { id: "PHARM-ADE-010", text: "Definition of adverse drug reactions; A-to-F classification and DoTS; pharmacokinetic and pharmacodynamic mechanisms; risk factors including age, polypharmacy and organ impairment; narrow therapeutic index drugs; prescribing cascades; common drug classes causing admission; pharmacogenomic associations (HLA-B*57:01, HLA-B*15:02, TPMT, DPYD). Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PHARM-ADE-001", text: "NICE CG183: suspect drug allergy from the history, examination and timing (anaphylaxis or urticaria usually within 1 hour; exanthem or fixed drug eruption 6 to 10 days after first exposure; DRESS 2 to 6 weeks; Stevens-Johnson syndrome or toxic epidermal necrolysis 7 to 14 days; within 3 days of re-exposure). Allergy is more likely if the drug is known to cause that reaction or a similar reaction occurred before, and less likely with a possible non-drug cause or gastrointestinal symptoms alone. After suspected drug anaphylaxis take 2 timed mast cell tryptase samples; do not use specific IgE testing outside specialist settings. Consider stopping the drug, treat the reaction, send severe reactions to hospital, and document the drug, reaction, date and drugs to avoid, recording allergy separately from adverse drug reactions and checking allergy status before every prescription. Refer to a specialist drug allergy service after suspected anaphylaxis or a severe non-immediate cutaneous reaction (DRESS, Stevens-Johnson syndrome, toxic epidermal necrolysis), and for suspected beta-lactam allergy when a beta-lactam is needed or likely to be needed often. After a non-selective NSAID reaction avoid all non-selective NSAIDs; asthma with nasal polyps suggests NSAID-sensitive asthma.", source: "nice-cg183", locator: "Recommendations 1.1 to 1.4", review: "unreviewed" },
    { id: "PHARM-ADE-020", text: "Blood tests, drug levels and INR; avoidance of rechallenge after serious reactions; treating life-threatening effects first; choosing an alternative drug; Yellow Card reporting; structured medication review and dose adjustment; referral for organ failure. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
