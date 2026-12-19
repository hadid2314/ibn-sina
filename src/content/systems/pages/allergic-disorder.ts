import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Allergic disorder, including food allergy. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 * Anaphylaxis, asthma, atopic dermatitis and allergic rhinitis detail sit on their own pages.
 */
export const allergicDisorder: TopicPage = {
  slug: "allergic-disorder",
  vignette: {
    text:
      "A 14-month-old boy with eczema since early infancy is given scrambled egg for the first time. Within 15 minutes red raised itchy weals appear around his mouth and spread over his face and chest, and he vomits once. He is alert, breathing comfortably with no wheeze, and the rash fades over the next two hours.",
    question: "Why did the reaction start within minutes of the first proper taste, and why does his eczema matter?",
    reveal:
      "An IgE-mediated egg allergy. Inflamed eczematous skin let egg protein in through the skin earlier in life, so his immune system made IgE against it. When he swallowed egg, the IgE on mast cells was cross-linked and histamine was released within minutes. This was a mild to moderate reaction without airway, breathing or circulation problems. He needs avoidance advice, an antihistamine plan, referral to a children's allergy service and testing to confirm the allergen.",
  },
  summary: {
    beginner:
      "An allergy is when the immune system treats something harmless, such as a food, pollen or dust mite, as a threat. Reactions range from sneezing, itchy eyes and rashes to dangerous swelling and collapse. Food allergy is different from food intolerance, which upsets the gut but does not involve the immune system in the same way.",
    student:
      "Allergic disorders are immune-mediated hypersensitivity responses to normally harmless antigens. IgE-mediated (type I) reactions are rapid, usually within minutes to 2 hours: urticaria, angio-oedema, itch, vomiting, wheeze, rhinitis and anaphylaxis. Non-IgE-mediated food allergy is delayed by hours to days and mainly gastrointestinal or skin (for example cow's milk protein allergy with reflux, colic, diarrhoea or eczema; food protein-induced enterocolitis syndrome (FPIES); eosinophilic oesophagitis). Atopy links eczema, food allergy, asthma and allergic rhinitis. Diagnosis rests on an allergy-focused history; skin prick tests (SPT) and specific IgE show sensitisation, not allergy, and are interpreted only with the history; oral food challenge confirms. Management: avoidance, dietitian support, antihistamines for mild reactions, a written plan and adrenaline auto-injectors for those at risk of anaphylaxis.",
    advanced:
      "Sensitisation is not allergy: many people with positive tests tolerate the food. Component-resolved diagnostics separate stable storage proteins (for example Ara h 2 in peanut, linked to systemic reactions) from labile pollen-related proteins that cause oral allergy syndrome. Early dietary introduction of allergenic foods in infancy is associated with less peanut and egg allergy, supporting the dual-allergen exposure hypothesis. Oral immunotherapy can raise the threshold of reaction but does not reliably produce lasting tolerance.",
  },
  normal: {
    beginner: "The immune system normally learns that foods, pollen and pets are safe, especially when they are first met through eating.",
    student:
      "Oral tolerance is induced by gut dendritic cells presenting dietary antigen to naive T cells, generating regulatory T cells. Antigen met through inflamed skin favours a T helper 2 (Th2) response, IL-4 and IL-13 driven class switching to IgE, and sensitisation.",
    advanced: "Barrier function (filaggrin), the microbiome and the timing and route of exposure together shape whether tolerance or sensitisation develops.",
  },
  keyPoints: [
    "IgE-mediated: minutes to 2 hours, urticaria, angio-oedema, vomiting, wheeze. Non-IgE: hours to days, mainly gut and skin.",
    "Positive skin prick test or specific IgE shows sensitisation; it means allergy only with a matching history.",
    "Oral food challenge is the reference test for food allergy.",
    "Anyone with airway, breathing or circulation features is having anaphylaxis and needs IM adrenaline.",
    "Food intolerance (for example lactose intolerance) is not immune-mediated and does not cause anaphylaxis.",
  ],
  mechanism: [
    {
      id: "barrier",
      kind: "trigger",
      label: "Atopic predisposition and early skin exposure",
      why: {
        beginner: "Some families are prone to allergy, and broken eczematous skin lets food proteins in the wrong way.",
        student: "Family history of atopy, filaggrin mutations and early eczema raise the risk of food sensitisation through the skin.",
      },
      claims: ["GM-ALL-010"],
    },
    {
      id: "th2",
      kind: "process",
      label: "Th2 response and IgE sensitisation",
      from: [{ id: "barrier", verb: "drives", type: "causes" }],
      why: {
        beginner: "The immune system makes special antibodies (IgE) against the harmless protein.",
        student: "IL-4 and IL-13 drive B cells to switch to allergen-specific IgE, which binds FcεRI on mast cells and basophils.",
      },
      claims: ["GM-ALL-010"],
    },
    {
      id: "reexposure",
      kind: "process",
      label: "Re-exposure cross-links IgE on mast cells",
      from: [{ id: "th2", verb: "primes mast cells so that", type: "causes" }],
      predict: "Why does a first-ever known meal of egg sometimes cause a reaction, if sensitisation needs prior exposure?",
      why: {
        beginner: "Next time the food is eaten, the primed cells recognise it at once and release histamine.",
        student: "The first oral exposure often follows hidden earlier exposure through skin or breast milk. Histamine and leukotrienes act within minutes.",
      },
      claims: ["GM-ALL-010"],
    },
    {
      id: "acute",
      kind: "symptom",
      label: "Urticaria, angio-oedema, itch, vomiting",
      from: [{ id: "reexposure", verb: "produces", type: "causes" }],
      why: {
        beginner: "Itchy raised weals, lip or eye swelling, tummy pain and vomiting soon after eating.",
        student: "Typical mild to moderate IgE-mediated food reaction; oral itching alone suggests pollen-food (oral allergy) syndrome.",
      },
      claims: ["GM-ALL-010"],
    },
    {
      id: "chronic",
      kind: "symptom",
      label: "Rhinitis, conjunctivitis, wheeze, eczema flares",
      from: [{ id: "th2", verb: "to airborne allergens causes", type: "causes" }],
      why: {
        beginner: "Pollen, dust mite or pets cause sneezing, a blocked nose, itchy eyes or wheeze.",
        student: "Late-phase reactions with eosinophils sustain chronic inflammation in nose, eyes, airways and skin (the atopic march).",
      },
      claims: ["GM-ALL-010"],
    },
    {
      id: "nonige",
      kind: "process",
      label: "Non-IgE (cell-mediated) food allergy",
      from: [{ id: "barrier", verb: "in some children instead causes", type: "causes" }],
      why: {
        beginner: "Some food allergies work more slowly, causing tummy and skin problems hours or days later.",
        student: "T cell and eosinophil mediated: cow's milk protein allergy with reflux, colic, loose stools or blood in stool, FPIES with profuse vomiting, eosinophilic oesophagitis.",
      },
      claims: ["GM-ALL-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Positive skin prick test or specific IgE",
      from: [{ id: "th2", verb: "is detected by", type: "reveals" }],
      why: "Shows sensitisation only. Interpreted with the history; tests are usually unhelpful in non-IgE allergy.",
      claims: ["GM-ALL-020"],
    },
    {
      id: "anaph",
      kind: "complication",
      label: "Anaphylaxis",
      from: [{ id: "reexposure", verb: "when generalised and severe causes", type: "risk" }],
      why: {
        beginner: "Sometimes the reaction spreads to the throat, breathing or blood pressure and is life-threatening.",
        student: "Higher risk with peanut and tree nut allergy, previous severe reactions, asthma (especially poorly controlled) and adolescence.",
      },
      claims: ["GM-ALL-010"],
    },
  ],
  mindMap: [
    { label: "IgE-mediated", items: ["Urticaria", "Angio-oedema", "Vomiting", "Wheeze", "Anaphylaxis", "Oral allergy syndrome"] },
    { label: "Non-IgE", items: ["Cow's milk protein allergy", "FPIES", "Eosinophilic oesophagitis", "Eczema flares"] },
    { label: "Common foods", items: ["Milk", "Egg", "Peanut", "Tree nuts", "Fish and shellfish", "Sesame", "Wheat", "Soya"] },
    { label: "Airborne", items: ["Pollen", "House dust mite", "Animal dander", "Moulds"] },
    { label: "Tests", items: ["Allergy-focused history", "Skin prick test", "Specific IgE", "Oral food challenge", "Elimination and reintroduction"] },
    { label: "Management", items: ["Avoidance and dietitian", "Antihistamines", "Intranasal corticosteroid", "Written plan", "Adrenaline auto-injector", "Immunotherapy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Itchy rash, lip or eye swelling soon after a food, sting or medicine", node: "acute", presents: ["allergy-allergic-reaction", "food-allergy-intolerance", "facial-periorbital-swelling"], claims: ["GM-ALL-010"] },
      { text: "Vomiting, abdominal pain, diarrhoea after a food (immediate or delayed)", node: "nonige", presents: ["vomiting", "diarrhoea"] },
      { text: "Sneezing, blocked runny nose, itchy eyes", node: "chronic", presents: ["nasal-obstruction"] },
      { text: "Wheeze and cough", node: "chronic", presents: ["wheeze", "cough"] },
      { text: "Faltering growth with feeding problems in an infant", node: "nonige", presents: ["faltering-growth-failure-to-thrive-presentation", "infant-feeding-problems"] },
    ],
    signs: [
      { text: "Urticaria and angio-oedema", node: "acute", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Eczema, pale swollen nasal turbinates, allergic shiners", node: "chronic" },
      { text: "Stridor, wheeze or hypotension: anaphylaxis", node: "anaph", presents: ["anaphylaxis-presentation"] },
    ],
    labs: [
      { text: "Skin prick test weal or raised specific IgE to the suspected allergen", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Allergy-focused clinical history",
        shows: {
          beginner: "What was eaten, how much, how quickly symptoms came and what they were.",
          student: "Timing, symptoms, reproducibility, amount, cofactors, atopic history and family history decide whether IgE or non-IgE allergy is likely and which tests help.",
        },
        node: "acute",
        claims: ["GM-ALL-001", "GM-ALL-020"],
      },
    ],
    confirmatory: [
      { test: "Skin prick test or serum specific IgE (suspected IgE-mediated allergy)", shows: "Sensitisation to the suspected allergen; a negative result makes IgE allergy unlikely. Antihistamines must be stopped before skin testing.", node: "tests", claims: ["GM-ALL-001", "GM-ALL-020"] },
      { test: "Elimination of the suspected food then planned reintroduction (suspected non-IgE allergy)", shows: "Resolution and return of symptoms confirm the link.", node: "nonige", claims: ["GM-ALL-001", "GM-ALL-020"] },
    ],
    definitive: [
      { test: "Supervised oral food challenge", shows: "Reference standard: confirms or excludes allergy, or shows tolerance as a child outgrows it.", node: "reexposure", claims: ["GM-ALL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Any airway, breathing or circulation problem: treat as anaphylaxis with IM adrenaline. Mild to moderate reaction: non-sedating oral antihistamine and observe", claims: ["GM-ALL-020"] },
    ],
    firstLine: [
      { action: "Avoid the confirmed allergen; dietitian support so the diet stays nutritionally complete (especially in milk allergy, using an extensively hydrolysed or amino acid formula for infants who need one)", claims: ["GM-ALL-020"] },
      { action: "Written allergy action plan; adrenaline auto-injectors and training for those at risk of anaphylaxis; optimise asthma control", claims: ["GM-ALL-020"] },
      { action: "Allergic rhinitis: allergen avoidance, non-sedating antihistamine, intranasal corticosteroid", claims: ["GM-ALL-020"] },
    ],
    definitive: [
      { action: "Refer to a specialist allergy service for confirmation, challenge and planned reintroduction (for example a milk or egg ladder in non-IgE or mild IgE allergy, under guidance)", claims: ["GM-ALL-001", "GM-ALL-020"] },
    ],
    escalation: [
      { action: "Specialist immunotherapy (sublingual or subcutaneous for pollen or venom allergy; oral immunotherapy for selected food allergy); investigate unusual patterns such as suspected mast cell disorder", claims: ["GM-ALL-020"] },
    ],
  },
  reasoning: [
    { answer: "The immune system normally tolerates eaten and inhaled harmless proteins." },
    { answer: "In atopic people, especially through inflamed skin, a Th2 response produces IgE (or a cell-mediated response) against the protein." },
    { answer: "Re-exposure releases mast cell mediators quickly, or drives slower eosinophil inflammation." },
    { answer: "Immediate urticaria, swelling and vomiting; or delayed gut and skin symptoms; or chronic rhinitis, wheeze and eczema." },
    { answer: "Food intolerance (lactose), coeliac disease, infection, irritant reactions, viral urticaria, bradykinin-mediated angio-oedema." },
    { answer: "Throat swelling, stridor, wheeze, collapse or hypotension mean anaphylaxis." },
    { answer: "Confirm the trigger, avoid it safely, treat reactions and plan for emergencies." },
    { answer: "Previous anaphylaxis, asthma, peanut or tree nut allergy, adolescence or nutritional risk raise the level of care and support." },
  ],
  twist: {
    change: "A 30-year-old with hay fever gets an itchy mouth and lips each time she eats a raw apple, but has no symptoms when the apple is cooked.",
    consequence: "This is pollen-food (oral allergy) syndrome: birch pollen IgE cross-reacts with a heat-labile apple protein. Systemic reactions are uncommon and cooked fruit is tolerated, so the advice differs from peanut allergy.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a skin prick test can be positive in a child who eats the food without symptoms.",
      prompt: "What does the test actually measure?",
      keyPoints: ["Test detects IgE on skin mast cells", "Sensitisation is not clinical allergy", "Tolerance can coexist with IgE", "History decides the meaning"],
      model: "A skin prick test shows that allergen-specific IgE is present on skin mast cells. Many people are sensitised without reacting when they eat the food, so a positive test means allergy only when it matches a convincing history or a positive challenge.",
      rule: "Test shows sensitisation; history shows allergy.",
    },
    q2: {
      kind: "recognition",
      stem: "A 6-week-old formula-fed baby has reflux, irritability, loose stools with streaks of blood and eczema. He is gaining weight slowly.",
      prompt: "What is the likely diagnosis?",
      keyPoints: ["Delayed gut and skin symptoms", "Formula-fed infant", "Non-IgE-mediated", "Trial of extensively hydrolysed formula with planned reintroduction"],
      model: "Non-IgE-mediated cow's milk protein allergy: try an extensively hydrolysed formula, then reintroduce to confirm.",
      answerLabel: "Non-IgE cow's milk protein allergy",
      rule: "Delayed gut and skin symptoms in an infant: think non-IgE milk allergy.",
    },
    q3: {
      kind: "investigation",
      stem: "A child had a convincing immediate reaction to peanut, but skin prick test and specific IgE give borderline results.",
      lead: "Which test best confirms or excludes peanut allergy?",
      options: [
        { text: "Supervised oral food challenge", why: "Correct. The reference standard." },
        { text: "Total serum IgE", why: "Does not identify the allergen or confirm allergy.", errorType: "knowledge" },
        { text: "IgG to peanut", why: "Reflects exposure, not allergy; not a valid test.", errorType: "knowledge" },
        { text: "Home trial of peanut butter", why: "Unsafe after an immediate reaction.", errorType: "application" },
        { text: "Mast cell tryptase", why: "Supports anaphylaxis acutely; does not identify the allergen.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "A supervised challenge settles the question when history and tests disagree.",
      rule: "Unclear tests: challenge under supervision.",
    },
    q4: {
      kind: "management",
      stem: "A 10-year-old with asthma had lip swelling and wheeze after eating cashew nuts, which settled with treatment in hospital.",
      lead: "Which is most important before discharge?",
      options: [
        { text: "Adrenaline auto-injectors with training, a written plan and allergy referral", why: "Correct. Wheeze makes this anaphylaxis, and asthma raises the risk next time." },
        { text: "A prescription for oral antihistamine only", why: "Inadequate after a reaction with breathing involvement.", errorType: "threshold" },
        { text: "Advice to avoid all foods containing nuts until adulthood, no follow-up", why: "Needs specialist assessment and a plan.", errorType: "application" },
        { text: "Long-term oral corticosteroid", why: "No role.", errorType: "knowledge" },
        { text: "Repeat cashew exposure at home to build tolerance", why: "Unsafe; immunotherapy is specialist-led only.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Breathing involvement means anaphylaxis: equip, educate and refer.",
      rule: "Breathing involved: auto-injector and plan.",
    },
    q5: {
      kind: "discrimination",
      stem: "An adult gets bloating, cramps and loose stools a few hours after drinking milk. There is no rash, swelling or wheeze.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Lactose intolerance", why: "Correct. Enzyme deficiency, not immune-mediated." },
        { text: "IgE-mediated milk allergy", why: "Would cause rapid urticaria, swelling or vomiting, usually within 2 hours.", errorType: "discrimination" },
        { text: "Anaphylaxis", why: "No airway, breathing or circulation features.", errorType: "reading" },
        { text: "Oral allergy syndrome", why: "Causes oral itching with raw fruit or vegetables.", errorType: "discrimination" },
        { text: "FPIES", why: "An infant disorder with profuse vomiting.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Intolerance has gut symptoms without immune features; allergy testing is not needed.",
      rule: "Gut symptoms only, no skin or airway: think intolerance.",
    },
  },
  levels: {
    "Atopic predisposition and early skin exposure": { beginner: "Allergy-prone family and broken skin" },
    "Th2 response and IgE sensitisation": { beginner: "Body makes allergy antibodies" },
    "Re-exposure cross-links IgE on mast cells": { beginner: "Meeting the food again sets off the alarm" },
    "Urticaria, angio-oedema, itch, vomiting": { beginner: "Itchy rash, swelling, sickness" },
    "Rhinitis, conjunctivitis, wheeze, eczema flares": { beginner: "Sneezing, itchy eyes, wheeze, eczema" },
    "Non-IgE (cell-mediated) food allergy": { beginner: "Slower food allergy" },
    "Positive skin prick test or specific IgE": { beginner: "Tests show the body has allergy antibodies" },
    "Anaphylaxis": { beginner: "A severe, life-threatening reaction" },
  },
  enquiry: {
    opening: "Food allergy in children has become more common in many countries over a few decades, too fast for genes alone to explain.",
    questions: [
      {
        question: "Does eating allergenic foods early in infancy prevent food allergy?",
        status: "emerging",
        answer: {
          beginner: "It seems that giving babies foods like peanut and egg early, in a safe form, makes allergy less likely, especially in babies with eczema.",
          student: "Randomised trials of early peanut introduction in high-risk infants reduced peanut allergy, and early egg introduction shows a similar direction. This supports the idea that oral exposure builds tolerance while skin exposure sensitises.",
          advanced: "The size and durability of the effect for other foods, the best timing and dose, and whether population-wide advice changes rates are still being studied.",
        },
        discriminate: "Do allergy rates fall in populations after advice changes to early introduction, compared with those that keep later introduction?",
        limits: "Trials enrolled selected infants; adherence was demanding; long-term follow-up is limited.",
        claims: ["GM-ALL-010"],
      },
    ],
  },
  sources: [S.cg116, S.ukGuidance, S.textbook],
  claims: [
    { id: "GM-ALL-010", text: "Oral tolerance and regulatory T cells; Th2 sensitisation through inflamed skin and filaggrin; IgE class switching and mast cell activation; immediate versus delayed reactions; non-IgE food allergy (cow's milk protein allergy, FPIES, eosinophilic oesophagitis); the atopic march; pollen-food syndrome and component allergens; risk factors for anaphylaxis; distinction from food intolerance; evidence on early introduction of allergenic foods. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-ALL-001", text: "NICE CG116 (under 19s): take an allergy-focused clinical history and examine before testing; offer skin prick and/or specific IgE tests for suspected IgE-mediated food allergy, interpreted with the history (skin prick only where anaphylaxis can be managed); for suspected non-IgE-mediated allergy trial elimination for 2 to 6 weeks then reintroduce with dietitian advice; refer for systemic or severe delayed reactions, faltering growth, IgE allergy with asthma, suspected multiple allergies or persisting concern; do not use vega testing, applied kinesiology, hair analysis or IgG testing.", source: "nice-cg116", locator: "Recommendations 1.1.1 to 1.1.19", review: "unreviewed" },
    { id: "GM-ALL-020", text: "Allergy-focused history; skin prick test and specific IgE for suspected IgE allergy, interpreted with the history; elimination and reintroduction for non-IgE allergy; supervised oral food challenge as reference standard; IM adrenaline for anaphylaxis and antihistamines for mild reactions; avoidance with dietitian support and hydrolysed or amino acid formula in infant milk allergy; written plans and auto-injectors for those at risk; allergic rhinitis with antihistamine and intranasal corticosteroid; specialist referral, milk and egg ladders and immunotherapy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
