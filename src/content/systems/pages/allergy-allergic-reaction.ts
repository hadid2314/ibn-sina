import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Allergy and allergic reaction: immediate IgE-mediated reactions, delayed T-cell reactions and non-allergic
 * mimics (direct mast cell activation, bradykinin angioedema), with anaphylaxis as the emergency to exclude.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching and
 * have not yet been checked against UK guidance.
 */
export const allergyAllergicReaction: TopicPage = {
  slug: "allergy-allergic-reaction",
  vignette: {
    text:
      "A 34-year-old man comes to the emergency department 40 minutes after eating a takeaway curry. He has itchy raised weals over his trunk and arms and his lips feel tingly, but his voice is normal, he is not wheezy and his blood pressure and oxygen saturation are normal. He had a similar, milder rash after cashew nuts last year.",
    question: "What kind of reaction is this, what must you rule out, and what should happen before he goes home?",
    reveal:
      "This is an immediate (IgE-mediated) allergic reaction, probably to tree nut in the meal, with urticaria and mild lip symptoms but no airway, breathing or circulation problem, so it is not anaphylaxis at present. He needs a full ABCDE assessment, a non-sedating oral antihistamine and a period of observation because reactions can progress. Before discharge he should be told what to avoid, given written advice on what to do if symptoms recur, and referred to an allergy service; whether he also needs adrenaline auto-injectors depends on his risk, which a clinician should judge (a nut allergy with lip involvement often leads to that decision).",
  },
  summary: {
    beginner:
      "An allergic reaction is the immune system overreacting to something harmless, such as a food, a medicine, a sting or a plant. Quick reactions cause an itchy raised rash (hives), swelling and sometimes wheeze or collapse; slow reactions cause a rash a day or more later. Some reactions look allergic but are not, such as lip swelling from a blood pressure tablet. The key job is to spot the rare reaction that is turning into anaphylaxis.",
    student:
      "Allergic reactions are hypersensitivity responses to normally harmless antigens. Immediate (type I) reactions follow cross-linking of allergen-specific IgE on mast cells and basophils within minutes to about two hours: urticaria, angioedema, rhinoconjunctivitis, vomiting, wheeze, and at worst anaphylaxis. Delayed (type IV, T-cell mediated) reactions appear after days: allergic contact dermatitis, morbilliform drug eruptions, and rarely severe cutaneous adverse reactions such as Stevens-Johnson syndrome/toxic epidermal necrolysis (SJS/TEN) or DRESS (drug reaction with eosinophilia and systemic symptoms). Non-allergic mimics include direct mast cell activation (opioids, radiocontrast), NSAID (non-steroidal anti-inflammatory drug) hypersensitivity and bradykinin angioedema (ACE (angiotensin-converting enzyme) inhibitors, hereditary angioedema), which swells without hives. Assess ABCDE, treat anaphylaxis with intramuscular adrenaline, give antihistamines for skin-only reactions, record the reaction and refer for specialist allergy testing.",
    advanced:
      "Timing and morphology are the best discriminators. Urticaria with angioedema points to mast cells and usually responds to antihistamine; isolated angioedema without urticaria should prompt a bradykinin cause, which responds poorly to adrenaline, antihistamine and corticosteroid. Sensitisation is not allergy: a positive skin prick test or specific IgE shows only that IgE exists, and many sensitised people tolerate the food, so tests are interpreted against the clinical history. Cofactors (exercise, alcohol, NSAIDs, infection) can lower the threshold so that a food tolerated on one day provokes a reaction on another.",
  },
  normal: {
    beginner: "The immune system normally learns to ignore harmless things such as foods and pollen while still fighting germs.",
    student:
      "Oral and mucosal tolerance, regulatory T cells and IgG4 responses normally keep reactions to food, pollen and drugs silent. Mast cells sit at body surfaces holding histamine and other mediators for defence against parasites and for local inflammation.",
    advanced: "Atopy reflects a tendency to T-helper 2 responses with IgE class switching; barrier defects (for example in eczema) favour sensitisation through the skin rather than tolerance through the gut.",
  },
  keyPoints: [
    "First question in any allergic reaction: is there an airway, breathing or circulation problem? If so, treat as anaphylaxis.",
    "Hives with or without swelling within minutes to hours of exposure: immediate IgE-mediated reaction.",
    "Swelling of lips or tongue without hives in someone on an ACE inhibitor: bradykinin angioedema, not histamine.",
    "Rash appearing days into a new medicine is delayed; look for blistering, mucosal involvement, fever or organ upset.",
    "A positive allergy test shows sensitisation, not proof of clinical allergy.",
  ],
  mechanism: [
    {
      id: "tolerance",
      kind: "trigger",
      label: "Tolerance keeps harmless antigens quiet",
      why: {
        beginner: "Normally the immune system sees food, pollen and medicines and decides to leave them alone.",
        student: "Regulatory T cells and mucosal tolerance suppress responses to harmless antigens; mast cells wait at skin, gut and airway surfaces loaded with mediators.",
      },
      claims: ["GMP-ALG-010"],
    },
    {
      id: "ige",
      kind: "process",
      label: "IgE on mast cells is cross-linked (immediate, type I)",
      from: [{ id: "tolerance", verb: "is lost when sensitisation leads to", type: "causes" }],
      predict: "If the same allergen is met again, how fast would you expect symptoms to start, and why?",
      why: {
        beginner: "After an earlier meeting, the body has made allergy antibodies. The next contact makes alarm cells burst open and release histamine within minutes.",
        student: "Prior sensitisation produces allergen-specific IgE bound to mast cells and basophils. Re-exposure cross-links it and releases preformed histamine and tryptase, then leukotrienes and prostaglandins, within minutes. Common triggers: foods (peanut, tree nut, milk, egg, shellfish), insect venom, drugs (penicillins), latex.",
      },
      claims: ["GMP-ALG-010"],
    },
    {
      id: "delayed",
      kind: "process",
      label: "Sensitised T cells react days later (delayed, type IV)",
      from: [{ id: "tolerance", verb: "is lost in a slower, cell-mediated", type: "causes" }],
      why: {
        beginner: "Some reactions are run by slower immune cells, so the rash appears a day or more after contact or after starting a medicine.",
        student: "Memory T cells recognise hapten or drug and recruit inflammation over 48 hours or more: allergic contact dermatitis (nickel, fragrance), morbilliform drug eruptions, and rarely SJS/TEN or DRESS with fever, mucosal involvement, blistering or organ injury.",
      },
      claims: ["GMP-ALG-010"],
    },
    {
      id: "nonallergic",
      kind: "process",
      label: "Non-allergic mimics: direct mast cell activation or bradykinin",
      from: [{ id: "tolerance", verb: "is bypassed without IgE by", type: "causes" }],
      why: {
        beginner: "Some medicines set off the same alarm cells directly, and some blood pressure tablets cause swelling through a different chemical.",
        student: "Opioids, vancomycin and radiocontrast can degranulate mast cells directly; NSAIDs shift arachidonic acid metabolism towards leukotrienes. ACE inhibitors block bradykinin breakdown and hereditary angioedema (C1 esterase inhibitor deficiency) overproduces it, causing deep swelling without hives.",
      },
      claims: ["GMP-ALG-010"],
    },
    {
      id: "urticaria",
      kind: "symptom",
      label: "Itchy weals and swelling within minutes to hours",
      from: [
        { id: "ige", verb: "releases histamine, causing", type: "causes" },
        { id: "nonallergic", verb: "via mast cells can also cause", type: "causes" },
      ],
      why: {
        beginner: "Histamine makes small vessels leak, so the skin swells into itchy raised patches that come and go.",
        student: "Histamine increases dermal vascular permeability (weals) and stimulates itch nerves; deeper leak causes angioedema. Individual weals fade within 24 hours. Rhinitis, conjunctivitis, abdominal cramp and vomiting may accompany it.",
      },
      claims: ["GMP-ALG-010"],
    },
    {
      id: "angio",
      kind: "sign",
      label: "Swelling of lips, tongue or face without hives",
      from: [{ id: "nonallergic", verb: "through bradykinin shows as", type: "reveals" }],
      why: {
        beginner: "Swelling with no itchy rash points to a different chemical, bradykinin, and antiallergy medicines work poorly.",
        student: "Bradykinin angioedema is non-pitting, non-itchy and slower to build and settle, and may involve the bowel. Suspect it with an ACE inhibitor (even after years of use) or a family history; urticaria is absent.",
      },
      claims: ["GMP-ALG-010"],
    },
    {
      id: "eczema",
      kind: "sign",
      label: "Delayed rash: eczema at the contact site or a widespread drug eruption",
      from: [{ id: "delayed", verb: "shows days later as", type: "reveals" }],
      why: {
        beginner: "A red, itchy, scaly patch where something touched the skin, or a spreading rash a week into a new medicine.",
        student: "Contact dermatitis is shaped by the exposure (watch strap, earrings). A morbilliform eruption typically starts days after a new drug. Red flags: painful skin, blisters, skin peeling, mucosal erosions, fever, lymphadenopathy, abnormal liver tests or eosinophilia.",
      },
      claims: ["GMP-ALG-010", "GMP-ALG-020"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Mast cell tryptase, specific IgE, skin prick or patch testing",
      from: [
        { id: "ige", verb: "may be confirmed by", type: "reveals" },
        { id: "delayed", verb: "is tested later by patch testing in", type: "reveals" },
      ],
      why: {
        beginner: "A blood test taken soon after a severe reaction shows whether alarm cells burst. Later, allergy tests look for antibodies or a skin response.",
        student: "Serum tryptase rises after systemic mast cell degranulation and supports anaphylaxis when timed samples are taken. Specific IgE and skin prick testing show sensitisation; patch testing is for delayed contact allergy. In bradykinin angioedema, a low C4 suggests hereditary or acquired C1 inhibitor deficiency.",
      },
      claims: ["GMP-ALG-010", "GMP-ALG-020"],
    },
    {
      id: "anaphylaxis",
      kind: "complication",
      label: "Anaphylaxis, or a severe cutaneous drug reaction",
      from: [
        { id: "ige", verb: "when systemic can progress to", type: "risk" },
        { id: "delayed", verb: "rarely progresses to", type: "risk" },
      ],
      why: {
        beginner: "A quick reaction can spread to the throat, lungs and blood pressure; a slow drug rash can rarely become a life-threatening skin peeling illness.",
        student: "Systemic mediator release causes airway oedema, bronchospasm and distributive shock (anaphylaxis). SJS/TEN causes epidermal necrosis and mucosal erosions with a high mortality and needs the drug stopped and specialist care.",
      },
      claims: ["GMP-ALG-010"],
    },
  ],
  mindMap: [
    { label: "Immediate (IgE)", items: ["Food: peanut, tree nut, milk, egg, shellfish", "Insect venom", "Drugs: penicillins, neuromuscular blockers", "Latex", "Pollen, animal dander (rhinoconjunctivitis)"] },
    { label: "Delayed (T cell)", items: ["Allergic contact dermatitis", "Morbilliform drug eruption", "SJS/TEN", "DRESS"] },
    { label: "Non-allergic mimics", items: ["ACE inhibitor angioedema", "Hereditary angioedema", "Opioid or contrast mast cell activation", "NSAID hypersensitivity", "Chronic spontaneous urticaria"] },
    { label: "Red flags", items: ["Hoarse voice or stridor", "Wheeze or breathlessness", "Hypotension or collapse", "Blistering, skin pain or mucosal erosions", "Fever with rash on a new drug"] },
    { label: "Key tests", items: ["ABCDE assessment and observations", "Timed mast cell tryptase after a severe reaction", "Specific IgE or skin prick test (allergy clinic)", "Patch testing", "C4 in isolated angioedema"] },
  ],
  presentation: {
    symptoms: [
      { text: "Itchy raised rash, lip tingling or swelling within minutes of a food, sting or drug", node: "urticaria", presents: ["skin-rash-acute-and-chronic", "pruritus", "food-allergy-intolerance"] },
      { text: "Hoarse voice, throat tightness, wheeze, breathlessness or feeling faint", node: "anaphylaxis", presents: ["anaphylaxis-presentation", "wheeze", "stridor"], claims: ["GMP-ALG-020"] },
      { text: "Facial or tongue swelling with no itch, on an ACE inhibitor", node: "angio", presents: ["facial-periorbital-swelling"] },
      { text: "Itchy eczematous rash where jewellery, cosmetics or gloves touch", node: "eczema" },
      { text: "Rash starting days after a new medicine, with fever or sore mouth", node: "eczema", claims: ["GMP-ALG-003", "GMP-ALG-020"] },
    ],
    signs: [
      { text: "Transient weals on any part of the skin, each fading within a day", node: "urticaria" },
      { text: "Non-pitting swelling of lips, eyelids or tongue", node: "angio" },
      { text: "Blistering, skin pain, mucosal erosions or skin detaching", node: "anaphylaxis", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Stridor, wheeze, hypotension or tachycardia", node: "anaphylaxis", presents: ["anaphylaxis-presentation", "low-blood-pressure"] },
    ],
    labs: [
      { text: "Raised mast cell tryptase after a systemic reaction", node: "tests", claims: ["GMP-ALG-002", "GMP-ALG-020"] },
      { text: "Specific IgE or skin prick wheal to the suspected allergen (sensitisation)", node: "tests" },
      { text: "Low C4 in recurrent angioedema without hives", node: "angio" },
      { text: "Eosinophilia and abnormal liver tests with a drug rash (DRESS)", node: "eczema" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment, full observations and a careful exposure history",
        shows: {
          beginner: "Checks whether breathing or circulation is affected and pins down what was eaten, touched, stung or taken.",
          student: "Separates a skin-only reaction from anaphylaxis. Record timing, route, dose of exposure, cofactors (exercise, alcohol, NSAIDs), previous reactions and all medicines including ACE inhibitors.",
        },
        node: "ige",
        claims: ["GMP-ALG-020"],
      },
      { test: "Timed mast cell tryptase samples if the reaction was severe or possibly anaphylaxis", shows: "A rise above the person's baseline supports systemic mast cell activation; a normal value does not exclude anaphylaxis.", node: "tests", claims: ["GMP-ALG-002"] },
      { test: "Full blood count, liver and renal function if a drug rash with fever or mucosal involvement", shows: "Eosinophilia, hepatitis or kidney injury point to DRESS; widespread skin loss needs urgent specialist care.", node: "eczema", claims: ["GMP-ALG-020"] },
    ],
    confirmatory: [
      { test: "Specialist allergy assessment: skin prick test or specific IgE chosen by the history", shows: "Confirms sensitisation to the suspected trigger; interpreted against the story, never alone.", node: "tests", claims: ["GMP-ALG-020"] },
      { test: "Patch testing for suspected contact dermatitis", shows: "A delayed eczematous reaction at the test site identifies the contact allergen.", node: "delayed", claims: ["GMP-ALG-020"] },
    ],
    definitive: [
      { test: "Supervised challenge (food or drug) in a specialist setting when the diagnosis remains uncertain", shows: "The reference standard: shows whether the person truly reacts, and often removes an unnecessary penicillin allergy label.", node: "ige", claims: ["GMP-ALG-020"] },
      { test: "C4 and C1 esterase inhibitor level and function in recurrent angioedema without urticaria", shows: "Low values point to hereditary or acquired angioedema.", node: "angio", claims: ["GMP-ALG-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Any airway, breathing or circulation problem: treat as anaphylaxis with intramuscular adrenaline, call for help and follow the anaphylaxis algorithm", claims: ["GMP-ALG-001", "GMP-ALG-020"] },
      { action: "Remove or stop the trigger: stop an infusion, remove a sting, wash off a contact allergen", claims: ["GMP-ALG-020"] },
    ],
    firstLine: [
      { action: "Skin-only immediate reaction: non-sedating oral antihistamine, observe for progression, then give written advice before discharge", claims: ["GMP-ALG-020"] },
      { action: "Stop the suspected drug, record the reaction and the drug clearly in the notes as an allergy or intolerance, and tell the patient and GP", claims: ["GMP-ALG-003"] },
      { action: "Contact dermatitis: avoid the allergen, emollients and a topical corticosteroid", claims: ["GMP-ALG-020"] },
    ],
    definitive: [
      { action: "Refer to an allergy service after a suspected systemic, food, venom or drug reaction for diagnosis, avoidance advice and a written management plan; consider adrenaline auto-injectors for those at risk", claims: ["GMP-ALG-002", "GMP-ALG-020"] },
      { action: "ACE inhibitor angioedema: stop the ACE inhibitor permanently; it does not respond reliably to adrenaline or antihistamine, so secure the airway early if it is involved", claims: ["GMP-ALG-020"] },
    ],
    escalation: [
      { action: "Stridor, rapidly spreading oral swelling or hypotension: senior and anaesthetic help immediately", claims: ["GMP-ALG-001", "GMP-ALG-020"] },
      { action: "Blistering, skin pain, mucosal erosions or systemic upset with a drug rash: stop all suspect drugs and refer urgently to dermatology; widespread skin loss needs burns-unit or intensive care", claims: ["GMP-ALG-003", "GMP-ALG-020"] },
    ],
  },
  reasoning: [
    { answer: "The immune system tolerates harmless antigens while mast cells wait at body surfaces with histamine for local defence." },
    { answer: "After sensitisation, IgE cross-linking releases mediators within minutes; sensitised T cells cause reactions days later; some drugs trigger mast cells or bradykinin directly." },
    { answer: "Vessels leak and itch nerves fire, giving hives and swelling; if the response is systemic, airway, breathing and circulation fail (anaphylaxis); delayed reactions can rarely destroy skin." },
    { answer: "Hives, itch, swelling, rhinitis or vomiting soon after a food, sting or drug; or an eczematous or widespread rash days after contact or a new medicine." },
    { answer: "Most likely: food or drug immediate reaction, contact dermatitis, viral or idiopathic urticaria. Most dangerous: anaphylaxis, bradykinin angioedema of the airway, SJS/TEN, DRESS." },
    { answer: "Hoarseness, stridor, wheeze, hypotension or collapse; isolated tongue swelling on an ACE inhibitor; blistering, mucosal involvement or fever with a drug rash." },
    { answer: "ABCDE first; adrenaline for anaphylaxis; antihistamine for skin-only reactions; stop and record the trigger; refer for specialist testing and a plan." },
    { answer: "Airway involvement escalates to emergency care; absent hives switches thinking to bradykinin; a severe drug rash moves care to dermatology or intensive care; an uncertain label leads to specialist challenge." },
  ],
  twist: {
    change: "The same man is on ramipril, and his tongue and lips swell slowly over several hours with no itch and no hives after the meal.",
    consequence: "This is probably bradykinin angioedema from the ACE inhibitor: antihistamine will not help much, the airway must be watched closely with early anaesthetic involvement, and ramipril must be stopped for good.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why an IgE-mediated food allergy causes symptoms within minutes of eating, while nickel allergy from a watch strap takes days.",
      prompt: "Which cells hold the mediators ready, and which have to be recruited?",
      keyPoints: ["Immediate reaction needs prior sensitisation and IgE", "IgE is already bound to mast cells", "Cross-linking releases preformed histamine at once", "Delayed reaction relies on memory T cells", "T cells must be activated and recruit inflammation over days"],
      model: "In immediate allergy, IgE made at an earlier exposure already coats mast cells, so the allergen cross-links it and preformed histamine is released within minutes. In contact allergy, the hapten must be processed and presented to memory T cells, which then multiply and recruit inflammatory cells to the site, so the eczema appears after a day or more.",
      rule: "Minutes: IgE and mast cells. Days: T cells.",
    },
    q2: {
      kind: "recognition",
      stem: "A 22-year-old woman develops hives after a wasp sting. Ten minutes later her voice becomes hoarse, she feels faint and her blood pressure is 80/45 mmHg.",
      prompt: "What is happening and what is the first treatment?",
      keyPoints: ["Immediate reaction after a sting", "Airway sign: hoarse voice", "Circulation sign: hypotension", "Anaphylaxis", "Intramuscular adrenaline immediately"],
      model: "Anaphylaxis to wasp venom: a systemic IgE-mediated reaction affecting airway and circulation. Call for help, lie her flat (sitting if breathing is difficult) and give intramuscular adrenaline at once, then oxygen and fluids, repeating adrenaline if she does not improve.",
      answerLabel: "Anaphylaxis",
      rule: "Allergic reaction plus an ABC problem is anaphylaxis: adrenaline first.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 67-year-old man on ramipril for three years wakes with a swollen lower lip and tongue. There is no itch, no rash and no new food or drug. His observations are normal.",
      lead: "Which is the most likely mechanism?",
      options: [
        { text: "Bradykinin excess from ACE inhibition", why: "Correct. Swelling without hives on an ACE inhibitor, even after years, is typical." },
        { text: "IgE-mediated food allergy", why: "There is no exposure and no urticaria; IgE reactions usually include hives.", errorType: "discrimination" },
        { text: "Allergic contact dermatitis", why: "Contact dermatitis is eczematous and itchy, not deep swelling.", errorType: "knowledge" },
        { text: "Hereditary angioedema presenting for the first time", why: "Possible but rare and usually starts much earlier in life; the drug is the obvious cause.", errorType: "application" },
        { text: "Direct mast cell activation by an opioid", why: "He has taken no opioid, and mast cell activation causes hives and itch.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "No hives and an ACE inhibitor point to bradykinin angioedema, which responds poorly to standard allergy treatment.",
      rule: "Swelling without hives: think bradykinin.",
    },
    q4: {
      kind: "investigation",
      stem: "A 40-year-old woman had hypotension and wheeze during induction of anaesthesia; she was resuscitated successfully. The anaesthetist suspects anaphylaxis.",
      lead: "Which blood test best supports the diagnosis at this point?",
      options: [
        { text: "Timed serum mast cell tryptase", why: "Correct. A rise from baseline supports systemic mast cell degranulation." },
        { text: "Total IgE", why: "Raised in atopy generally; it does not show that a reaction occurred.", errorType: "knowledge" },
        { text: "C-reactive protein", why: "An inflammation marker that does not distinguish anaphylaxis.", errorType: "application" },
        { text: "Eosinophil count", why: "Not reliably changed in acute anaphylaxis.", errorType: "knowledge" },
        { text: "Skin prick tests to all drugs given, now", why: "Testing is done weeks later in a specialist clinic, not during recovery.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Tryptase taken soon after the event and compared with a later baseline supports anaphylaxis; specialist testing to identify the drug comes later.",
      rule: "After suspected anaphylaxis: timed tryptase, then specialist referral.",
    },
    q5: {
      kind: "management",
      stem: "A 28-year-old man has widespread itchy weals 30 minutes after eating prawns. His voice, breathing, oxygen saturation and blood pressure are normal.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Non-sedating oral antihistamine and a period of observation", why: "Correct. A skin-only reaction needs symptom relief and watching for progression." },
        { text: "Intramuscular adrenaline", why: "For anaphylaxis with an ABC problem; he has none at present, though it must be given if one appears.", errorType: "threshold" },
        { text: "Intravenous hydrocortisone as first treatment", why: "Corticosteroids do not act quickly and are not the first treatment.", errorType: "sequencing" },
        { text: "Discharge immediately with no advice", why: "Ignores the risk of progression and the need for advice and referral.", errorType: "application" },
        { text: "Oral prednisolone and an ACE inhibitor review", why: "He is not on an ACE inhibitor and steroids are not first line.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Treat skin-only reactions with antihistamine and observation; give adrenaline immediately if airway, breathing or circulation becomes involved.",
      rule: "Skin only: antihistamine and watch. ABC involved: adrenaline.",
      safetyCritical: true,
    },
  },
  levels: {
    "Tolerance keeps harmless antigens quiet": { beginner: "The immune system ignores harmless things" },
    "IgE on mast cells is cross-linked (immediate, type I)": { beginner: "Allergy antibodies set off alarm cells fast" },
    "Sensitised T cells react days later (delayed, type IV)": { beginner: "Slower immune cells react days later" },
    "Non-allergic mimics: direct mast cell activation or bradykinin": { beginner: "Reactions that only look allergic" },
    "Itchy weals and swelling within minutes to hours": { beginner: "Hives and swelling" },
    "Swelling of lips, tongue or face without hives": { beginner: "Swelling with no rash" },
    "Delayed rash: eczema at the contact site or a widespread drug eruption": { beginner: "A slow rash" },
    "Mast cell tryptase, specific IgE, skin prick or patch testing": { beginner: "Blood and allergy tests" },
    "Anaphylaxis, or a severe cutaneous drug reaction": { beginner: "Life-threatening reaction" },
  },
  enquiry: {
    opening: "Food allergy in children has become much more common in many countries over a few decades, far too fast for genes alone to explain.",
    questions: [
      {
        question: "Why has food allergy become more common?",
        status: "debated",
        answer: {
          beginner: "Nobody is sure. Ideas include changes in diet, cleaner surroundings and meeting foods through damaged skin before the gut.",
          student: "Leading ideas are the dual-allergen exposure hypothesis (skin exposure through an eczematous barrier sensitises, early oral exposure tolerises), reduced microbial exposure (the hygiene or 'old friends' idea) and vitamin D and dietary changes. Early introduction of peanut in high-risk infants reducing peanut allergy supports the oral tolerance part.",
          advanced: "The relative weight of each factor is unsettled and probably differs by population; microbiome studies show associations but causation is hard to prove.",
        },
        discriminate: "Does protecting the skin barrier from early infancy reduce food sensitisation independent of diet?",
        limits: "Trends partly reflect better recognition, and most data are observational.",
        claims: ["GMP-ALG-010"],
      },
    ],
  },
  sources: [S.cg183, S.ng258, S.rcukAnaphylaxis, S.ukGuidance, S.textbook],
  claims: [
    { id: "GMP-ALG-010", text: "Immune tolerance; IgE-mediated mast cell degranulation and its mediators; delayed T-cell hypersensitivity including contact dermatitis, morbilliform drug eruptions, SJS/TEN and DRESS; non-allergic mast cell activation and bradykinin angioedema (ACE inhibitors, hereditary angioedema); sensitisation versus clinical allergy; and hypotheses for the rise in food allergy. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GMP-ALG-001", text: "Recognition by sudden airway, breathing or circulation problems usually with skin changes; call for help, remove trigger, lie flat (sit if breathing easier, left side if pregnant); IM adrenaline 1 mg/mL into the anterolateral thigh: over 12 years 500 micrograms, 6 to 12 years 300, 6 months to 6 years 150, under 6 months 100 to 150; airway, high-flow oxygen, pulse oximetry, ECG and BP monitoring; repeat IM adrenaline after 5 minutes and give a crystalloid bolus (adults 500 to 1,000 mL, children 10 mL/kg); refractory algorithm if no improvement after two doses; IV adrenaline only by experienced specialists.", source: "rcuk-anaphylaxis-2021", locator: "Anaphylaxis algorithm 2021 (one-page algorithm and its footnotes 1 to 3)", review: "unreviewed" },
    { id: "GMP-ALG-002", text: "Tryptase: first sample as soon as possible after emergency treatment starts, second ideally 1 to 2 hours (no later than 4 hours) from onset in people 16 and over, considered in under 16s for venom, drug or idiopathic causes; baseline at allergy follow-up. Observation: consider discharge 2 hours after resolution if a single prompt IM dose worked fully and two in-date auto-injectors are held; at least 6 hours if 2 doses were needed or previous biphasic reaction; at least 12 hours if more than 2 doses, severe asthma or severe respiratory compromise, continuing absorption, out-of-hours presentation or poor access to care. Discharge with information, a brand-specific auto-injector demonstration and 2 in-date auto-injectors (unless an easily avoided drug was the cause); referral to a specialist allergy service.", source: "nice-ng258", locator: "Recommendations 1.1.4 to 1.1.10, 1.1.14 to 1.1.16", review: "unreviewed" },
    { id: "GMP-ALG-003", text: "NICE CG183: suspect drug allergy from the history, examination and timing (anaphylaxis or urticaria usually within 1 hour; exanthem or fixed drug eruption 6 to 10 days after first exposure; DRESS 2 to 6 weeks; Stevens-Johnson syndrome or toxic epidermal necrolysis 7 to 14 days; within 3 days of re-exposure). Allergy is more likely if the drug is known to cause that reaction or a similar reaction occurred before, and less likely with a possible non-drug cause or gastrointestinal symptoms alone. After suspected drug anaphylaxis take 2 timed mast cell tryptase samples; do not use specific IgE testing outside specialist settings. Consider stopping the drug, treat the reaction, send severe reactions to hospital, and document the drug, reaction, date and drugs to avoid, recording allergy separately from adverse drug reactions and checking allergy status before every prescription. Refer to a specialist drug allergy service after suspected anaphylaxis or a severe non-immediate cutaneous reaction (DRESS, Stevens-Johnson syndrome, toxic epidermal necrolysis), and for suspected beta-lactam allergy when a beta-lactam is needed or likely to be needed often. After a non-selective NSAID reaction avoid all non-selective NSAIDs; asthma with nasal polyps suggests NSAID-sensitive asthma.", source: "nice-cg183", locator: "Recommendations 1.1 to 1.4", review: "unreviewed" },
    { id: "GMP-ALG-020", text: "ABCDE assessment of allergic reactions and treatment of any airway, breathing or circulation problem as anaphylaxis with intramuscular adrenaline; non-sedating antihistamine and observation for skin-only reactions; timed tryptase after suspected anaphylaxis; documenting drug allergy; allergy service referral, skin prick, specific IgE, patch and challenge testing; adrenaline auto-injectors for those at risk; stopping ACE inhibitors in angioedema and C4 testing; urgent dermatology or intensive care referral for severe cutaneous drug reactions. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
