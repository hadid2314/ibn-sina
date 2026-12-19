import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Food allergy and/or intolerance (presentation). Fast-pass teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against NICE or other UK guidance.
 */
export const foodAllergyIntolerance: TopicPage = {
  slug: "food-allergy-intolerance",
  vignette: {
    text:
      "A 19-year-old student ate a satay curry at a restaurant. Within ten minutes his lips swelled, he developed itchy raised welts over his chest and now feels his throat is tight. He has an audible wheeze, his pulse is 124 per minute and blood pressure 86/50 mmHg. He had mild lip tingling after peanut butter as a child.",
    question: "What is happening, and what is the first thing to do?",
    reveal:
      "Anaphylaxis from an IgE-mediated peanut allergy. Peanut protein cross-links IgE on mast cells, which release histamine and other mediators, causing swelling, urticaria, bronchospasm and leaky, dilated vessels. Give intramuscular adrenaline at once (0.5 mg, 0.5 mL of 1 in 1,000, into the anterolateral thigh for an adult), call for help, lie him flat with legs raised if possible, give oxygen and intravenous fluid, and repeat adrenaline after 5 minutes if there is no improvement.",
  },
  summary: {
    beginner:
      "A food allergy is the immune system overreacting to a food, usually within minutes, with hives, swelling, vomiting or breathing trouble; a severe reaction (anaphylaxis) can kill. A food intolerance is not an immune reaction: the body cannot handle a food well, as when it lacks the enzyme for milk sugar, causing bloating and diarrhoea hours later. Telling them apart matters because only allergy needs an adrenaline pen.",
    student:
      "Food allergy: an immune reaction to a food protein. IgE-mediated allergy is rapid (minutes to about 2 hours) with urticaria, angioedema, vomiting, wheeze and anaphylaxis; common triggers are peanut, tree nuts, milk, egg, fish, shellfish, sesame and wheat. Non-IgE-mediated allergy is delayed (hours to days) with gut symptoms or eczema, for example cow's milk protein allergy in infants and food protein-induced enterocolitis syndrome. Food intolerance is non-immune: lactose intolerance (lactase deficiency), pharmacological reactions, and food-triggered IBS symptoms. Coeliac disease is an immune enteropathy to gluten, not an allergy. Diagnosis rests on the allergy-focused history, supported by skin prick tests or specific IgE (IgE-mediated) or by elimination and reintroduction (non-IgE and intolerance). Management: avoidance, an emergency plan and adrenaline auto-injectors for those at risk of anaphylaxis, dietetic support.",
    advanced:
      "Sensitisation (detectable IgE) is not the same as allergy: many sensitised people tolerate the food, so testing without a suggestive history misleads. Component-resolved testing (for example peanut storage proteins versus cross-reactive pollen-related proteins) separates risk of systemic reaction from oral allergy syndrome. Cofactors such as exercise, alcohol, NSAIDs and infection lower the threshold for a reaction.",
  },
  normal: {
    beginner: "Normally the gut and immune system learn to ignore food proteins, so eating them causes no reaction. Enzymes in the gut break foods down so they can be absorbed.",
    student:
      "Oral tolerance: dietary antigens sampled by gut-associated lymphoid tissue induce regulatory T cells and suppress allergic responses. Brush-border enzymes such as lactase split disaccharides for absorption; lactase activity falls after childhood in many populations.",
    advanced: "Early oral exposure to allergens favours tolerance, while exposure through inflamed skin in infants with eczema favours sensitisation (the dual-allergen exposure hypothesis).",
  },
  keyPoints: [
    "Allergy is immune; intolerance is not.",
    "IgE-mediated reactions are rapid: urticaria, angioedema, vomiting, wheeze, anaphylaxis.",
    "Anaphylaxis: intramuscular adrenaline first, repeat after 5 minutes if no improvement.",
    "Test only when the history suggests allergy; a positive test alone is sensitisation, not allergy.",
    "Lactose intolerance gives bloating, wind and diarrhoea hours after milk, without urticaria.",
  ],
  mechanism: [
    {
      id: "tolerance",
      kind: "trigger",
      label: "Gut tolerates and digests food proteins and sugars",
      why: {
        beginner: "Normally the body ignores food and breaks it down safely.",
        student: "Oral tolerance via regulatory T cells; brush-border enzymes digest sugars before absorption.",
      },
      claims: ["GIP-FAI-010"],
    },
    {
      id: "ige",
      kind: "process",
      label: "IgE-mediated: mast cells degranulate within minutes",
      from: [{ id: "tolerance", verb: "is lost when sensitisation causes", type: "causes" }],
      predict: "Why does an IgE reaction start within minutes of eating, while lactose intolerance takes hours?",
      why: {
        beginner: "The immune system has made antibodies against the food, and next time it triggers a sudden release of chemicals like histamine.",
        student: "Allergen cross-links IgE on mast cells and basophils, releasing histamine, tryptase and leukotrienes: vasodilatation, leaky vessels, smooth muscle contraction.",
      },
      claims: ["GIP-FAI-010"],
    },
    {
      id: "nonige",
      kind: "process",
      label: "Non-IgE: delayed cell-mediated gut inflammation",
      from: [{ id: "tolerance", verb: "is lost in another way when", type: "causes" }],
      why: {
        beginner: "Some allergies work more slowly, causing tummy symptoms or eczema hours or days later.",
        student: "T cell-mediated; cow's milk protein allergy (reflux, diarrhoea, blood in stool, eczema in infants), food protein-induced enterocolitis syndrome (repeated vomiting hours after the food), eosinophilic oesophagitis (dysphagia, food bolus).",
      },
      claims: ["GIP-FAI-010"],
    },
    {
      id: "intolerance",
      kind: "process",
      label: "Intolerance: undigested sugar ferments in the colon",
      from: [{ id: "tolerance", verb: "is not immune when enzyme lack causes", type: "causes" }],
      why: {
        beginner: "Without the enzyme, milk sugar reaches the large bowel and germs ferment it, making gas and drawing in water.",
        student: "Lactase deficiency (primary, or secondary to gastroenteritis or coeliac disease): osmotic diarrhoea, gas from bacterial fermentation. Dose-related; small amounts are often tolerated.",
      },
      claims: ["GIP-FAI-010"],
    },
    {
      id: "rapid",
      kind: "symptom",
      label: "Urticaria, angioedema, vomiting and wheeze within minutes",
      from: [{ id: "ige", verb: "causes", type: "causes" }],
      why: {
        beginner: "Itchy hives, swollen lips or eyes, sickness and wheeze come on quickly after the food.",
        student: "Skin, gut, respiratory and cardiovascular signs within minutes to about 2 hours; oral allergy syndrome gives itching of the mouth only with raw fruit cross-reacting with pollen.",
      },
      claims: ["GIP-FAI-010"],
    },
    {
      id: "delayed",
      kind: "symptom",
      label: "Bloating, diarrhoea or eczema hours later",
      from: [
        { id: "nonige", verb: "causes", type: "causes" },
        { id: "intolerance", verb: "causes", type: "causes" },
      ],
      why: {
        beginner: "Slower reactions cause tummy upset or skin problems later, never sudden breathing trouble.",
        student: "No urticaria or anaphylaxis; symptoms track the dose and timing of the food. Faltering growth in infants suggests non-IgE allergy.",
      },
      claims: ["GIP-FAI-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Skin prick or specific IgE; elimination and reintroduction",
      from: [
        { id: "rapid", verb: "is supported by", type: "reveals" },
        { id: "delayed", verb: "is confirmed by", type: "reveals" },
      ],
      why: {
        beginner: "Skin or blood tests help for quick allergies; cutting out the food and bringing it back helps for slow ones.",
        student: "Skin prick tests and specific IgE support IgE-mediated allergy only alongside a typical history. Non-IgE allergy and intolerance: supervised elimination then reintroduction. Oral food challenge is the reference test, in a specialist setting.",
      },
      claims: ["GIP-FAI-020"],
    },
    {
      id: "anaphylaxis",
      kind: "complication",
      label: "Anaphylaxis: airway, breathing or circulation compromise",
      from: [{ id: "ige", verb: "when severe causes", type: "risk" }],
      why: {
        beginner: "A severe allergy can swell the throat, tighten the chest and drop the blood pressure. It can kill without quick treatment.",
        student: "Rapid onset of airway swelling, bronchospasm or hypotension, usually with skin features (which can be absent). Asthma raises the risk of a fatal reaction. Mast cell tryptase supports the diagnosis.",
      },
      claims: ["GIP-FAI-010"],
    },
  ],
  mindMap: [
    { label: "IgE-mediated", items: ["Peanut and tree nut", "Cow's milk", "Egg", "Fish and shellfish", "Sesame", "Wheat", "Oral allergy syndrome"] },
    { label: "Non-IgE-mediated", items: ["Cow's milk protein allergy", "Food protein-induced enterocolitis syndrome", "Eosinophilic oesophagitis"] },
    { label: "Intolerance (non-immune)", items: ["Lactose intolerance", "Pharmacological reactions (caffeine, histamine-rich foods)", "Food-triggered IBS symptoms"] },
    { label: "Look-alikes", items: ["Coeliac disease", "Inflammatory bowel disease", "Infective gastroenteritis"] },
    { label: "Red flags", items: ["Throat tightness or stridor", "Wheeze", "Hypotension or collapse", "Faltering growth in a child"] },
    { label: "Key tests", items: ["Allergy-focused history", "Skin prick test", "Specific IgE", "Mast cell tryptase", "Elimination and reintroduction", "Coeliac serology"] },
  ],
  presentation: {
    symptoms: [
      { text: "Which food, how much, how soon after eating, and whether it happens every time", node: "tests", claims: ["GIP-FAI-010"] },
      { text: "Rapid itching, hives, lip or eye swelling, vomiting", node: "rapid", presents: ["allergy-allergic-reaction", "facial-periorbital-swelling", "vomiting"] },
      { text: "Throat tightness, hoarse voice, breathlessness, faintness", node: "anaphylaxis", presents: ["anaphylaxis-presentation", "breathlessness"] },
      { text: "Bloating, wind and loose stools hours after milk", node: "intolerance", presents: ["diarrhoea", "abdominal-distension"] },
      { text: "Infant with reflux, diarrhoea, blood in stool or eczema on cow's milk", node: "nonige", presents: ["infant-feeding-problems", "crying-baby"] },
      { text: "Food sticking on swallowing in an atopic young adult", node: "nonige", presents: ["swallowing-problems"] },
    ],
    signs: [
      { text: "Urticaria and angioedema", node: "rapid", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Wheeze or stridor", node: "anaphylaxis", presents: ["wheeze", "stridor"] },
      { text: "Tachycardia and hypotension", node: "anaphylaxis", presents: ["shock-presentation", "low-blood-pressure"] },
      { text: "Eczema and faltering growth in an infant", node: "delayed", presents: ["faltering-growth-failure-to-thrive-presentation"] },
    ],
    labs: [
      { text: "Raised mast cell tryptase after a reaction", node: "anaphylaxis" },
      { text: "Positive skin prick test or specific IgE matching the history", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Allergy-focused clinical history",
        shows: {
          beginner: "The story of what was eaten and what happened is the most important test.",
          student: "Timing, symptoms, food and dose, reproducibility, atopic history and cofactors decide whether allergy is IgE-mediated, non-IgE or intolerance.",
        },
        node: "tests",
        claims: ["GIP-FAI-003", "GIP-FAI-020"],
      },
      { test: "Mast cell tryptase after suspected anaphylaxis (timed samples)", shows: "Supports mast cell activation; a normal value does not exclude anaphylaxis.", node: "anaphylaxis", claims: ["GIP-FAI-002"] },
    ],
    confirmatory: [
      { test: "Skin prick test or specific IgE to suspected foods", shows: "Sensitisation consistent with IgE-mediated allergy when the history fits; not for screening.", node: "tests", claims: ["GIP-FAI-003", "GIP-FAI-020"] },
      { test: "Elimination for a set period then reintroduction", shows: "Non-IgE allergy or intolerance if symptoms settle and return.", node: "delayed", claims: ["GIP-FAI-003", "GIP-FAI-020"] },
    ],
    definitive: [
      { test: "Supervised oral food challenge in a specialist allergy service", shows: "Confirms or excludes allergy when history and tests disagree.", node: "tests", claims: ["GIP-FAI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Anaphylaxis: intramuscular adrenaline 0.5 mg (0.5 mL of 1 in 1,000) into the anterolateral thigh for an adult, call for help, high-flow oxygen, lie flat with legs raised, intravenous fluid; repeat adrenaline after 5 minutes if no improvement", claims: ["GIP-FAI-001", "GIP-FAI-020"] },
      { action: "Observe after anaphylaxis before discharge; refer to a specialist allergy clinic", claims: ["GIP-FAI-002", "GIP-FAI-020"] },
    ],
    firstLine: [
      { action: "Avoid the confirmed food with dietitian support, and read food labels", claims: ["GIP-FAI-020"] },
      { action: "Non-sedating antihistamine for mild skin reactions", claims: ["GIP-FAI-020"] },
    ],
    definitive: [
      { action: "Adrenaline auto-injectors (two carried at all times), training and a written emergency plan for those at risk of anaphylaxis; control asthma", claims: ["GIP-FAI-020"] },
      { action: "Lactose intolerance: reduce lactose to the tolerated amount or use lactose-free products; keep calcium intake", claims: ["GIP-FAI-020"] },
    ],
    escalation: [
      { action: "Specialist allergy referral for anaphylaxis, uncertain diagnosis, multiple allergies or faltering growth; oral immunotherapy is a specialist option", claims: ["GIP-FAI-003", "GIP-FAI-020"] },
    ],
  },
  reasoning: [
    { answer: "The gut tolerates food proteins immunologically and digests sugars with brush-border enzymes." },
    { answer: "Allergy: the immune system reacts to a food protein (IgE or cell-mediated). Intolerance: a non-immune failure, such as lactase deficiency." },
    { answer: "IgE reactions release mediators within minutes; non-IgE and intolerance cause gut or skin symptoms hours later." },
    { answer: "Rapid urticaria, angioedema, vomiting and wheeze; or delayed bloating, diarrhoea, reflux or eczema." },
    { answer: "IgE-mediated allergy, lactose intolerance, IBS, non-IgE allergy in infants, coeliac disease, gastroenteritis; anaphylaxis is the danger." },
    { answer: "Airway swelling, stridor, wheeze, hypotension or collapse; faltering growth in a child." },
    { answer: "Treat anaphylaxis with adrenaline first; then confirm the mechanism from the history, test selectively, avoid the food and plan for emergencies." },
    { answer: "Asthma, previous anaphylaxis, peanut or tree nut allergy, or uncertainty about the diagnosis change the plan towards specialist care." },
  ],
  twist: {
    change: "A 30-year-old says bread makes her bloated and tired. She has iron deficiency anaemia and her sister has type 1 diabetes.",
    consequence: "This may be coeliac disease rather than allergy or intolerance: check coeliac serology while she is still eating gluten, before any exclusion diet.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why an IgE-mediated food allergy can cause collapse within minutes, while lactose intolerance never does.",
      prompt: "Which cells are involved in each, if any?",
      keyPoints: ["Sensitisation produces IgE bound to mast cells", "Allergen cross-links IgE", "Mediators cause vasodilatation, leak and bronchospasm", "Lactose intolerance is enzyme lack with colonic fermentation, not immune"],
      model: "In IgE-mediated allergy, the food cross-links IgE already bound to mast cells, which release histamine and other mediators within minutes, dilating and leaking vessels and constricting airways. Lactose intolerance is a lack of lactase: undigested lactose reaches the colon, draws in water and is fermented, causing bloating and diarrhoea hours later but no systemic reaction.",
      rule: "Immune and fast: allergy. Enzyme and slow: intolerance.",
    },
    q2: {
      kind: "recognition",
      stem: "A child eating at a party develops hives, swollen lips, a hoarse voice and becomes floppy and pale.",
      prompt: "What is this and what is the first treatment?",
      keyPoints: ["Skin features", "Airway (hoarse voice)", "Circulation (floppy, pale)", "Intramuscular adrenaline"],
      model: "Anaphylaxis: give intramuscular adrenaline at once at the dose for the child's age, call for help, and support airway, breathing and circulation.",
      answerLabel: "Anaphylaxis",
      rule: "Airway, breathing or circulation problem with an allergen: adrenaline.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 25-year-old has bloating, wind and loose stools 2 to 3 hours after milky coffee. She has never had hives or swelling. Symptoms are less with small amounts.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Lactose intolerance", why: "Correct. Dose-related, delayed gut symptoms without allergic features." },
        { text: "IgE-mediated cow's milk allergy", why: "Would be rapid with urticaria or angioedema.", errorType: "discrimination" },
        { text: "Coeliac disease", why: "Triggered by gluten, not milk.", errorType: "knowledge" },
        { text: "Oral allergy syndrome", why: "Mouth itching with raw fruit.", errorType: "knowledge" },
        { text: "Eosinophilic oesophagitis", why: "Presents with dysphagia and food bolus.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Lactase deficiency causes osmotic and fermentative symptoms that track the dose of lactose.",
      rule: "Milk, hours, no hives, dose-related: lactose intolerance.",
    },
    q4: {
      kind: "investigation",
      stem: "A 6-year-old has never had a reaction to any food. His mother wants a panel of allergy blood tests to 'see what he is allergic to'.",
      lead: "What is the best response?",
      options: [
        { text: "Explain that tests are chosen from the history, and a positive test without symptoms can mislead", why: "Correct. Sensitisation is not allergy; screening panels cause false positives and needless avoidance." },
        { text: "Send specific IgE to the common food allergens", why: "Screening without a suggestive history gives misleading positives.", errorType: "application" },
        { text: "Arrange skin prick tests to 20 foods", why: "Same problem as screening blood tests.", errorType: "application" },
        { text: "Arrange an oral food challenge to each food", why: "Not needed without symptoms.", errorType: "threshold" },
        { text: "Measure total IgE", why: "Does not identify food allergy.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Allergy testing supports a history; it does not replace one.",
      rule: "No history, no test.",
    },
    q5: {
      kind: "management",
      stem: "A woman with known shellfish allergy has throat tightness, wheeze and a blood pressure of 80/45 mmHg after a meal.",
      lead: "What is the first treatment?",
      options: [
        { text: "Intramuscular adrenaline", why: "Correct. First-line treatment for anaphylaxis." },
        { text: "Intravenous chlorphenamine", why: "Antihistamines do not treat airway or circulatory compromise.", errorType: "sequencing" },
        { text: "Intravenous hydrocortisone", why: "Not a first-line emergency treatment.", errorType: "sequencing" },
        { text: "Nebulised salbutamol alone", why: "Treats wheeze only; adrenaline comes first.", errorType: "application" },
        { text: "Intravenous adrenaline bolus on the ward", why: "Intravenous adrenaline is for specialists with monitoring.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Adrenaline treats every component of anaphylaxis and is given intramuscularly first.",
      rule: "Anaphylaxis: adrenaline IM, first.",
      safetyCritical: true,
    },
  },
  levels: {
    "Gut tolerates and digests food proteins and sugars": { beginner: "The body ignores and digests food" },
    "IgE-mediated: mast cells degranulate within minutes": { beginner: "Allergy cells burst open quickly" },
    "Non-IgE: delayed cell-mediated gut inflammation": { beginner: "Slow allergy inflames the gut" },
    "Intolerance: undigested sugar ferments in the colon": { beginner: "Undigested milk sugar ferments" },
    "Urticaria, angioedema, vomiting and wheeze within minutes": { beginner: "Hives, swelling and wheeze, fast" },
    "Bloating, diarrhoea or eczema hours later": { beginner: "Tummy upset or eczema later" },
    "Skin prick or specific IgE; elimination and reintroduction": { beginner: "Skin, blood or diet tests" },
    "Anaphylaxis: airway, breathing or circulation compromise": { beginner: "Severe, life-threatening reaction" },
  },
  enquiry: {
    opening: "Food allergy, especially to peanut, became more common in children in many countries over a few decades.",
    questions: [
      {
        question: "Why might eating peanut early in infancy protect against peanut allergy, when avoiding it was once advised?",
        status: "emerging",
        answer: {
          beginner: "Meeting peanut first through the gut seems to teach the body to accept it, while meeting it first through sore skin seems to teach it to react.",
          student: "Oral exposure induces tolerance, while early exposure through skin broken by eczema favours sensitisation. Randomised trials of early peanut introduction in high-risk infants reduced peanut allergy.",
          advanced: "The dual-allergen exposure hypothesis fits the trial data, but how long tolerance lasts, the ideal timing and dose, and whether it applies to every food are still being studied.",
        },
        discriminate: "Compare allergy rates in infants with eczema randomised to early skin barrier treatment, early oral exposure, both or neither.",
        limits: "Trials enrolled selected infants; findings may not transfer to every population or allergen.",
        claims: ["GIP-FAI-010"],
      },
    ],
  },
  sources: [S.cg116, S.ng258, S.rcukAnaphylaxis, S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-FAI-010", text: "Oral tolerance; IgE-mediated mast cell degranulation and its timing and features; non-IgE food allergy (cow's milk protein allergy, food protein-induced enterocolitis syndrome, eosinophilic oesophagitis); lactase deficiency and fermentation; sensitisation versus allergy; anaphylaxis features and risk factors; coeliac disease as a non-allergic look-alike; the hypothesis and trial evidence on early peanut introduction. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-FAI-001", text: "Recognition by sudden airway, breathing or circulation problems usually with skin changes; call for help, remove trigger, lie flat (sit if breathing easier, left side if pregnant); IM adrenaline 1 mg/mL into the anterolateral thigh: over 12 years 500 micrograms, 6 to 12 years 300, 6 months to 6 years 150, under 6 months 100 to 150; airway, high-flow oxygen, pulse oximetry, ECG and BP monitoring; repeat IM adrenaline after 5 minutes and give a crystalloid bolus (adults 500 to 1,000 mL, children 10 mL/kg); refractory algorithm if no improvement after two doses; IV adrenaline only by experienced specialists.", source: "rcuk-anaphylaxis-2021", locator: "Anaphylaxis algorithm 2021 (one-page algorithm and its footnotes 1 to 3)", review: "unreviewed" },
    { id: "GIP-FAI-002", text: "Tryptase: first sample as soon as possible after emergency treatment starts, second ideally 1 to 2 hours (no later than 4 hours) from onset in people 16 and over, considered in under 16s for venom, drug or idiopathic causes; baseline at allergy follow-up. Observation: consider discharge 2 hours after resolution if a single prompt IM dose worked fully and two in-date auto-injectors are held; at least 6 hours if 2 doses were needed or previous biphasic reaction; at least 12 hours if more than 2 doses, severe asthma or severe respiratory compromise, continuing absorption, out-of-hours presentation or poor access to care. Discharge with information, a brand-specific auto-injector demonstration and 2 in-date auto-injectors (unless an easily avoided drug was the cause); referral to a specialist allergy service.", source: "nice-ng258", locator: "Recommendations 1.1.4 to 1.1.10, 1.1.14 to 1.1.16", review: "unreviewed" },
    { id: "GIP-FAI-003", text: "NICE CG116 (under 19s): take an allergy-focused clinical history and examine before testing; offer skin prick and/or specific IgE tests for suspected IgE-mediated food allergy, interpreted with the history (skin prick only where anaphylaxis can be managed); for suspected non-IgE-mediated allergy trial elimination for 2 to 6 weeks then reintroduce with dietitian advice; refer for systemic or severe delayed reactions, faltering growth, IgE allergy with asthma, suspected multiple allergies or persisting concern; do not use vega testing, applied kinesiology, hair analysis or IgG testing.", source: "nice-cg116", locator: "Recommendations 1.1.1 to 1.1.19", review: "unreviewed" },
    { id: "GIP-FAI-020", text: "Allergy-focused history as the basis of diagnosis; timed mast cell tryptase after anaphylaxis; skin prick or specific IgE only when the history suggests IgE allergy; elimination and reintroduction for non-IgE allergy and intolerance; oral food challenge in specialist care; anaphylaxis treatment with intramuscular adrenaline (adult 0.5 mg, repeat after 5 minutes), oxygen, positioning and fluid; observation and specialist referral; avoidance with dietetic support; antihistamine for mild reactions; two adrenaline auto-injectors and an emergency plan; lactose reduction. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
