import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Anaphylaxis (the condition). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 * Allergic disorder and food allergy have their own page; the anaphylaxis presentation page covers the first approach.
 */
export const anaphylaxis: TopicPage = {
  slug: "anaphylaxis",
  vignette: {
    text:
      "A 24-year-old woman eats a satay curry at a work lunch. Within 10 minutes her lips swell, her voice becomes hoarse and she says her throat feels tight. She is wheezy, flushed and covered in raised itchy weals. Her pulse is 128 per minute and her blood pressure 78/40 mmHg.",
    question: "Why are her airway, breathing and circulation all failing at once, and what single treatment reverses all three?",
    reveal:
      "Anaphylaxis. Peanut allergen cross-links IgE on mast cells, which release histamine and other mediators throughout the body within minutes. Vessels leak and dilate (low blood pressure, swelling), airway smooth muscle constricts (wheeze) and the larynx swells (hoarseness). Intramuscular adrenaline counters every one of these effects and is given at once, into the outer thigh, and repeated after 5 minutes if needed.",
  },
  summary: {
    beginner:
      "Anaphylaxis is a severe allergic reaction that happens fast and can kill. The body overreacts to something like a food, a sting or a medicine, and releases chemicals that make the throat swell, the chest wheeze and the blood pressure drop. An adrenaline injection into the thigh is the life-saving treatment.",
    student:
      "Anaphylaxis is a severe, life-threatening, generalised hypersensitivity reaction: sudden onset and rapid progression of Airway and/or Breathing and/or Circulation problems, usually with skin or mucosal changes (urticaria, angio-oedema, flushing) that may be absent. Common triggers: foods (peanut, tree nuts, milk, egg, shellfish), drugs (antibiotics, neuromuscular blockers, NSAIDs), insect venom, latex. Treatment: call for help, lie flat (sit up if breathing is the problem; left lateral in pregnancy), intramuscular (IM) adrenaline 500 micrograms in adults into the anterolateral thigh, repeated after 5 minutes if no improvement; high-flow oxygen, IV fluid bolus. Antihistamines and steroids are not first line. Take mast cell tryptase (MCT) samples, observe, give adrenaline auto-injectors and refer to an allergy clinic.",
    advanced:
      "Not all anaphylaxis is IgE-mediated: direct mast cell activation (opioids, contrast media, vancomycin), complement activation and MRGPRX2 receptor pathways give clinically identical reactions. Tryptase may be normal, especially in food anaphylaxis, so a normal value does not exclude the diagnosis. Biphasic reactions occur in a minority; delayed or inadequate adrenaline and severe initial reactions are associated with them. Beta-blockers blunt the response to adrenaline and ACE inhibitors may worsen severity.",
  },
  normal: {
    beginner: "The immune system learns to ignore harmless things like food. Mast cells sit near the skin, gut and airways ready to sound the alarm against real threats.",
    student:
      "Tolerance to food and environmental proteins is maintained by regulatory T cells. Mast cells and basophils carry high-affinity IgE receptors (FcεRI); their granules store histamine and tryptase and they rapidly make leukotrienes, prostaglandins and platelet-activating factor (PAF).",
    advanced: "Vascular tone and permeability are regulated by endothelial nitric oxide and catecholamines; sympathetic reflexes maintain blood pressure when vessels dilate, but only within limits.",
  },
  keyPoints: [
    "Sudden airway, breathing or circulation problems, usually with skin changes: think anaphylaxis.",
    "IM adrenaline into the anterolateral thigh first: adult 500 micrograms (0.5 mL of 1 mg/mL), repeat after 5 minutes if needed.",
    "Skin features may be absent; hypotension alone can be the presentation.",
    "Antihistamines and steroids are not life-saving and must never delay adrenaline.",
    "Before discharge: auto-injectors with training, written plan, allergy clinic referral.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Allergen exposure in a sensitised person",
      why: {
        beginner: "A food, sting, medicine or latex that the body has learned to treat as dangerous.",
        student: "Prior sensitisation produces allergen-specific IgE that coats mast cells; foods, venom and drugs are commonest.",
      },
      claims: ["GM-ANA-010"],
    },
    {
      id: "degranulation",
      kind: "process",
      label: "Mast cell and basophil degranulation",
      from: [{ id: "trigger", verb: "cross-links IgE, triggering", type: "causes" }],
      why: {
        beginner: "The alarm cells burst open and pour out chemicals all over the body.",
        student: "Histamine, tryptase, leukotrienes, prostaglandins and PAF are released within minutes; non-IgE routes can activate mast cells directly.",
      },
      claims: ["GM-ANA-010"],
    },
    {
      id: "leak",
      kind: "process",
      label: "Vasodilatation and capillary leak",
      from: [{ id: "degranulation", verb: "causes", type: "causes" }],
      predict: "Up to a third of the circulating plasma volume can shift out of vessels in minutes. What happens to blood pressure and heart rate?",
      why: {
        beginner: "Blood vessels widen and leak fluid, so there is less blood to fill the heart.",
        student: "Distributive and hypovolaemic shock combine: low systemic resistance plus loss of intravascular volume into tissues.",
      },
      claims: ["GM-ANA-010"],
    },
    {
      id: "airway",
      kind: "sign",
      label: "Laryngeal oedema, bronchospasm, angio-oedema",
      from: [{ id: "degranulation", verb: "produces", type: "causes" }],
      why: {
        beginner: "The throat and tongue swell and the airways tighten, so breathing becomes noisy and hard.",
        student: "Hoarseness and stridor signal upper airway oedema; wheeze reflects bronchospasm, often severe in people with asthma.",
      },
      claims: ["GM-ANA-010"],
    },
    {
      id: "skin",
      kind: "symptom",
      label: "Urticaria, flushing and itch",
      from: [{ id: "degranulation", verb: "shows on the skin as", type: "causes" }],
      why: {
        beginner: "Itchy raised blotches and red skin are the most visible sign, but they can be missing.",
        student: "Present in most cases; absence does not exclude anaphylaxis, especially in drug-induced reactions under anaesthesia.",
      },
      claims: ["GM-ANA-010"],
    },
    {
      id: "shock",
      kind: "sign",
      label: "Hypotension and tachycardia",
      from: [{ id: "leak", verb: "leads to", type: "causes" }],
      why: {
        beginner: "The heart beats fast but the blood pressure falls and the person may faint or collapse.",
        student: "Reflex tachycardia; paradoxical bradycardia can occur late or with beta-blockade. Standing up can precipitate arrest.",
      },
      claims: ["GM-ANA-010"],
    },
    {
      id: "tryptase",
      kind: "lab",
      label: "Raised mast cell tryptase",
      from: [{ id: "degranulation", verb: "is shown by", type: "reveals" }],
      why: "Tryptase peaks about 1 to 2 hours after onset and is used to support the diagnosis afterwards; it does not guide immediate treatment and may be normal.",
      claims: ["GM-ANA-002"],
    },
    {
      id: "arrest",
      kind: "complication",
      label: "Airway obstruction, cardiac arrest, biphasic reaction",
      from: [
        { id: "airway", verb: "if untreated causes", type: "risk" },
        { id: "shock", verb: "if untreated causes", type: "risk" },
      ],
      why: {
        beginner: "Without fast treatment the airway can close or the heart can stop. Symptoms can also come back hours later.",
        student: "Death usually occurs within minutes to an hour. A biphasic reaction recurs after apparent resolution without further exposure.",
      },
      claims: ["GM-ANA-010"],
    },
  ],
  mindMap: [
    { label: "Triggers", items: ["Peanut and tree nuts", "Milk, egg, fish, shellfish", "Antibiotics", "Neuromuscular blockers", "NSAIDs", "Wasp and bee venom", "Latex"] },
    { label: "ABC features", items: ["Hoarseness, stridor", "Wheeze, hypoxia", "Hypotension, collapse"] },
    { label: "Skin and gut", items: ["Urticaria", "Angio-oedema", "Flushing", "Vomiting, abdominal pain"] },
    { label: "Treatment", items: ["IM adrenaline", "Lie flat or sit if breathless", "High-flow oxygen", "IV fluid bolus", "Adrenaline infusion if refractory"] },
    { label: "Afterwards", items: ["Mast cell tryptase", "Observation", "Two auto-injectors", "Allergy clinic"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden throat tightness, hoarse voice, difficulty swallowing", node: "airway", presents: ["anaphylaxis-presentation", "stridor"], claims: ["GM-ANA-010"] },
      { text: "Breathlessness and wheeze", node: "airway", presents: ["breathlessness", "wheeze"] },
      { text: "Itchy rash, flushing, swelling of lips or eyes", node: "skin", presents: ["allergy-allergic-reaction", "facial-periorbital-swelling"] },
      { text: "Light-headedness, collapse, sense of impending doom", node: "shock", presents: ["blackouts-and-faints"] },
      { text: "Abdominal cramps and vomiting, common with food and venom", node: "degranulation", presents: ["vomiting"] },
    ],
    signs: [
      { text: "Tachycardia and hypotension", node: "shock", presents: ["low-blood-pressure", "shock-presentation"] },
      { text: "Stridor, wheeze, falling oxygen saturations", node: "airway" },
      { text: "Urticaria and angio-oedema (may be absent)", node: "skin" },
    ],
    labs: [
      { text: "Mast cell tryptase raised (may be normal)", node: "tryptase" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis using an ABCDE assessment",
        shows: {
          beginner: "Doctors decide from what they see; tests must not delay the injection.",
          student: "Sudden onset, rapid progression, life-threatening airway, breathing or circulation problems, usually with skin changes, after a likely trigger.",
        },
        node: "shock",
        claims: ["GM-ANA-001"],
      },
      { test: "Continuous monitoring: pulse oximetry, ECG, blood pressure", shows: "Response to treatment and early deterioration.", node: "shock", claims: ["GM-ANA-001"] },
    ],
    confirmatory: [
      { test: "Mast cell tryptase samples", shows: "First as soon as possible after emergency treatment starts, a second ideally 1 to 2 hours (no later than 4 hours) after onset, and a baseline at allergy follow-up. A rise above baseline supports anaphylaxis.", node: "tryptase", claims: ["GM-ANA-002"] },
    ],
    definitive: [
      { test: "Specialist allergy assessment: skin prick tests, specific IgE, challenge where appropriate", shows: "Identifies the trigger so it can be avoided; done weeks after the reaction.", node: "trigger", claims: ["GM-ANA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Call for help, remove the trigger if possible (stop an infusion), lie the patient flat with legs raised; sit up if breathing is the main problem; left lateral in pregnancy. Do not stand them up", claims: ["GM-ANA-001"] },
      { action: "IM adrenaline into the anterolateral thigh: adult and child over 12 years 500 micrograms; child 6 to 12 years 300 micrograms; child 6 months to 6 years 150 micrograms; under 6 months 100 to 150 micrograms. Repeat after 5 minutes if no improvement", claims: ["GM-ANA-001"] },
    ],
    firstLine: [
      { action: "High-flow oxygen, IV access, IV crystalloid bolus if no response (adults 500 to 1,000 mL, children 10 mL/kg), continuous pulse oximetry, ECG and blood pressure monitoring", claims: ["GM-ANA-001"] },
      { action: "Antihistamines may help skin symptoms after stabilisation; corticosteroids are not routinely needed. Neither replaces adrenaline", claims: ["GM-ANA-020"] },
    ],
    definitive: [
      { action: "Observe before discharge: consider discharge 2 hours after resolution if one prompt dose worked fully; at least 6 hours if 2 doses were needed; at least 12 hours if more than 2 doses, severe respiratory compromise or out-of-hours; give two in-date adrenaline auto-injectors with training and a written emergency plan; refer to a specialist allergy service", claims: ["GM-ANA-002"] },
    ],
    escalation: [
      { action: "Refractory anaphylaxis (no improvement after two IM doses): critical care support, IV adrenaline infusion by experienced staff, further fluid; airway expertise early if stridor; start CPR if cardiac arrest", claims: ["GM-ANA-001", "GM-ANA-020"] },
    ],
  },
  reasoning: [
    { answer: "Mast cells hold stored mediators and respond to IgE-bound allergens; tolerance normally prevents responses to harmless proteins." },
    { answer: "In a sensitised person an allergen triggers sudden, widespread mast cell degranulation." },
    { answer: "Vessels dilate and leak, airways constrict and swell, and the circulation fails." },
    { answer: "Minutes after exposure: airway swelling, wheeze, hypotension and usually urticaria or flushing." },
    { answer: "Vasovagal faint, acute severe asthma, panic attack, isolated urticaria or angio-oedema (including bradykinin-mediated ACE inhibitor angio-oedema), septic shock." },
    { answer: "Hoarseness or stridor, hypoxia, hypotension or collapse: give IM adrenaline now." },
    { answer: "Adrenaline reverses every limb (alpha-1 vasoconstriction, beta-1 inotropy, beta-2 bronchodilation and mast cell stabilisation); fluid and oxygen support it." },
    { answer: "Failure after two doses, beta-blockade, pregnancy, a child, or cardiac arrest changes the plan; recurrence risk shapes observation and discharge." },
  ],
  twist: {
    change: "The same swelling of the lips and tongue occurs in a 68-year-old on ramipril, with no urticaria, no wheeze and normal blood pressure, and it has not responded to adrenaline.",
    consequence: "This suggests bradykinin-mediated angio-oedema from the ACE inhibitor, not mast cell anaphylaxis. Protect the airway, stop the ACE inhibitor and seek specialist advice; adrenaline and antihistamines work poorly.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how one injection of adrenaline treats wheeze, swelling and hypotension in anaphylaxis.",
      prompt: "Which receptors does adrenaline act on, and what does each do?",
      keyPoints: ["Alpha-1: vasoconstriction, less leak and oedema", "Beta-1: more contractility and heart rate", "Beta-2: bronchodilation", "Beta-2: reduces further mediator release"],
      model: "Adrenaline acts on alpha-1 receptors to constrict vessels, raising blood pressure and reducing mucosal oedema; on beta-1 receptors to strengthen the heart; and on beta-2 receptors to relax bronchial muscle and reduce further mast cell mediator release.",
      rule: "One drug, every limb.",
    },
    q2: {
      kind: "recognition",
      stem: "A 9-year-old stung by a wasp has a widespread itchy rash, a hoarse voice and audible wheeze. He weighs 30 kg.",
      prompt: "What is the first drug and dose?",
      keyPoints: ["Airway and breathing involved, so anaphylaxis", "IM adrenaline", "6 to 12 years: 300 micrograms", "Anterolateral thigh, repeat after 5 minutes if needed"],
      model: "Intramuscular adrenaline 300 micrograms into the anterolateral thigh, repeated after 5 minutes if there is no improvement.",
      answerLabel: "IM adrenaline 300 micrograms",
      rule: "Airway or breathing plus rash: adrenaline.",
    },
    q3: {
      kind: "management",
      stem: "Minutes after an IV antibiotic a man becomes wheezy, hypotensive (BP 70/40 mmHg) and flushed. The infusion has been stopped and help called.",
      lead: "What is the next step?",
      options: [
        { text: "IM adrenaline 500 micrograms into the anterolateral thigh", why: "Correct. First-line, life-saving, given without delay." },
        { text: "IV chlorphenamine", why: "Antihistamines do not treat shock or bronchospasm and must not delay adrenaline.", errorType: "sequencing" },
        { text: "IV hydrocortisone", why: "Not a first-line or life-saving treatment.", errorType: "sequencing" },
        { text: "IV adrenaline bolus 1 mg", why: "That is the cardiac arrest dose; an IV bolus in a patient with a pulse risks arrhythmia.", errorType: "threshold" },
        { text: "Nebulised salbutamol and observe", why: "Treats wheeze only and leaves the shock untreated.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Any airway, breathing or circulation problem in a suspected allergic reaction needs IM adrenaline first.",
      rule: "Adrenaline first, everything else second.",
    },
    q4: {
      kind: "investigation",
      stem: "A woman is stabilised after suspected anaphylaxis during surgery. The team wants evidence for the diagnosis to guide later allergy testing.",
      lead: "Which test should be taken?",
      options: [
        { text: "Timed mast cell tryptase samples", why: "Correct. A rise from baseline supports mast cell activation." },
        { text: "Skin prick testing now", why: "Done weeks later by an allergy service, not in the acute phase.", errorType: "sequencing" },
        { text: "Serum total IgE", why: "Does not show an acute reaction.", errorType: "knowledge" },
        { text: "C-reactive protein", why: "Non-specific inflammatory marker.", errorType: "discrimination" },
        { text: "Serum C1 esterase inhibitor", why: "For hereditary angio-oedema, which lacks urticaria and hypotension.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Take tryptase early after resuscitation starts, again at about 1 to 2 hours, and a baseline later.",
      rule: "Tryptase: early, 1 to 2 hours, baseline.",
    },
    q5: {
      kind: "discrimination",
      stem: "A man collapses after a blood test. He is pale and sweaty with a pulse of 45 per minute, no rash and no wheeze, and recovers within a minute of lying flat.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Vasovagal syncope", why: "Correct. Bradycardia, pallor and rapid recovery lying flat." },
        { text: "Anaphylaxis", why: "Anaphylaxis causes tachycardia and progresses rather than resolving on lying down.", errorType: "discrimination" },
        { text: "Acute severe asthma", why: "No wheeze or breathlessness.", errorType: "reading" },
        { text: "Hereditary angio-oedema", why: "No swelling.", errorType: "reading" },
        { text: "Panic attack", why: "Does not cause bradycardia with collapse.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Vasovagal faints have a slow pulse and quick recovery; anaphylaxis usually has tachycardia, progression and often skin signs.",
      rule: "Slow pulse, quick recovery: faint.",
    },
  },
  levels: {
    "Allergen exposure in a sensitised person": { beginner: "Contact with something the body is allergic to" },
    "Mast cell and basophil degranulation": { beginner: "Alarm cells release chemicals" },
    "Vasodilatation and capillary leak": { beginner: "Vessels widen and leak" },
    "Laryngeal oedema, bronchospasm, angio-oedema": { beginner: "Throat swells and airways tighten" },
    "Urticaria, flushing and itch": { beginner: "Itchy rash and red skin" },
    "Hypotension and tachycardia": { beginner: "Low blood pressure, fast heart" },
    "Raised mast cell tryptase": { beginner: "A blood test shows the alarm cells fired" },
    "Airway obstruction, cardiac arrest, biphasic reaction": { beginner: "Airway can close, heart can stop, symptoms can return" },
  },
  enquiry: {
    opening: "Most people with a food allergy never have anaphylaxis, and the same person can react mildly one day and severely the next.",
    questions: [
      {
        question: "What decides whether an allergic reaction becomes anaphylaxis?",
        status: "debated",
        answer: {
          beginner: "Nobody can yet predict it well. Exercise, alcohol, illness, asthma and some medicines seem to make reactions worse.",
          student: "Cofactors (exercise, alcohol, NSAIDs, infection, menstruation), poorly controlled asthma and the dose of allergen are associated with severity, but none predicts reliably; the size of a skin test or IgE level does not predict severity well.",
          advanced: "Candidate explanations include PAF levels and PAF-acetylhydrolase activity, mast cell burden (including clonal mast cell disorders in venom anaphylaxis) and component-specific IgE to stable proteins. How these combine in one person is unknown.",
        },
        discriminate: "Would measuring PAF or mast cell number before exposure separate people who later have severe reactions from those who do not?",
        limits: "Reactions are unpredictable and rare, so prospective data are limited and most evidence comes from registries.",
        claims: ["GM-ANA-010"],
      },
    ],
  },
  sources: [S.rcukAnaphylaxis, S.ng258, S.ukGuidance, S.textbook],
  claims: [
    { id: "GM-ANA-010", text: "IgE sensitisation and non-IgE mast cell activation; mediators (histamine, tryptase, leukotrienes, prostaglandins, PAF); vasodilatation and capillary leak causing distributive and hypovolaemic shock; laryngeal oedema and bronchospasm; skin features and their absence; biphasic reactions; receptor actions of adrenaline; bradykinin-mediated ACE inhibitor angio-oedema; cofactors and predictors of severity. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-ANA-001", text: "Recognition by sudden airway, breathing or circulation problems usually with skin changes; call for help, remove trigger, lie flat (sit if breathing easier, left side if pregnant); IM adrenaline 1 mg/mL into the anterolateral thigh: over 12 years 500 micrograms, 6 to 12 years 300, 6 months to 6 years 150, under 6 months 100 to 150; airway, high-flow oxygen, pulse oximetry, ECG and BP monitoring; repeat IM adrenaline after 5 minutes and give a crystalloid bolus (adults 500 to 1,000 mL, children 10 mL/kg); refractory algorithm if no improvement after two doses; IV adrenaline only by experienced specialists.", source: "rcuk-anaphylaxis-2021", locator: "Anaphylaxis algorithm 2021 (one-page algorithm and its footnotes 1 to 3)", review: "unreviewed" },
    { id: "GM-ANA-002", text: "Tryptase: first sample as soon as possible after emergency treatment starts, second ideally 1 to 2 hours (no later than 4 hours) from onset in people 16 and over, considered in under 16s for venom, drug or idiopathic causes; baseline at allergy follow-up. Observation: consider discharge 2 hours after resolution if a single prompt IM dose worked fully and two in-date auto-injectors are held; at least 6 hours if 2 doses were needed or previous biphasic reaction; at least 12 hours if more than 2 doses, severe asthma or severe respiratory compromise, continuing absorption, out-of-hours presentation or poor access to care. Discharge with information, a brand-specific auto-injector demonstration and 2 in-date auto-injectors (unless an easily avoided drug was the cause); referral to a specialist allergy service.", source: "nice-ng258", locator: "Recommendations 1.1.4 to 1.1.10, 1.1.14 to 1.1.16", review: "unreviewed" },
    { id: "GM-ANA-020", text: "Antihistamines and corticosteroids, inhaled bronchodilators, adrenaline infusion and critical care details for refractory anaphylaxis, airway expertise, glucagon with beta-blockers, specialist allergy testing and venom immunotherapy. Not in the parts of the Resuscitation Council UK algorithm or NICE NG258 that were read; not yet checked.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
