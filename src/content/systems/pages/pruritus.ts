import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pruritus: how itch is signalled from skin to brain and how skin disease, systemic disease (cholestasis, chronic
 * kidney disease, iron deficiency, thyroid disease, haematological malignancy), nerve damage, medicines and psychological
 * factors drive it, with the first assessment, red flags and referral. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const pruritus: TopicPage = {
  slug: "pruritus",
  vignette: {
    text:
      "A 27-year-old man has 3 months of generalised itch, worse at night and after hot showers. He has no rash apart from scratch marks. He has lost 6 kg without trying and wakes drenched in sweat several nights a week. There is a painless, rubbery 3 cm lymph node in his left supraclavicular fossa.",
    question: "What is the most important cause to exclude, and what are the first tests?",
    reveal:
      "Lymphoma, most likely Hodgkin lymphoma. Generalised itch without a primary rash, with weight loss, drenching night sweats and lymphadenopathy, suggests a systemic cause; cytokines released by the tumour and its reactive cells are thought to drive the itch. First tests are a full blood count with film, ferritin, renal and liver function, lactate dehydrogenase and a chest radiograph, with urgent referral on a suspected cancer pathway for lymph node biopsy. Itch without a rash is a reason to look inside, not just at the skin.",
  },
  summary: {
    beginner:
      "Itch is a sensation carried by special nerve fibres from the skin to the brain, and it makes us want to scratch. Most itch comes from skin problems such as eczema, hives or scabies, where there is a visible rash. Itch with no rash can come from illness inside the body, such as liver or kidney disease, low iron, thyroid problems or, rarely, blood cancers. Scratching damages the skin and makes the itch worse.",
    student:
      "First ask: is there a primary rash? Itch with a rash points to skin disease: atopic eczema, urticaria, scabies (burrows, finger webs, contacts itching), psoriasis, lichen planus, dermatitis herpetiformis, contact dermatitis. Itch without a primary rash (only excoriations, prurigo nodules or lichenification) suggests systemic causes: cholestasis (primary biliary cholangitis, obstruction, intrahepatic cholestasis of pregnancy), chronic kidney disease, iron deficiency, hyper- or hypothyroidism, polycythaemia vera (aquagenic itch), lymphoma, drugs (opioids), and in older people dry skin. Neuropathic itch (brachioradial, notalgia paraesthetica) and psychogenic itch are diagnoses of exclusion. Screen with full blood count (FBC), ferritin, urea and electrolytes (U&E), liver function tests (LFTs), thyroid function, and glucose; treat the cause, with emollients for all.",
    advanced:
      "Histaminergic itch (urticaria, insect bites) responds to H1 antihistamines; most chronic itch is non-histaminergic, carried by fibres activated by proteases (via protease-activated receptor 2), interleukin-31 and other cytokines, bile acid and lysophosphatidic acid pathways in cholestasis, and endogenous opioid imbalance in kidney and liver disease. Central sensitisation and the itch-scratch cycle sustain itch after the trigger fades. This is why non-sedating antihistamines often fail in chronic itch and why targeted therapies differ by cause.",
  },
  normal: {
    beginner: "Special nerve endings in the skin detect irritants and send an itch message to the brain, which prompts a scratch that briefly stops it.",
    student:
      "Itch is carried by unmyelinated C fibres and some thinly myelinated fibres, separate from but overlapping with pain fibres, via the dorsal horn and spinothalamic tract. Scratching activates pain pathways that inhibit itch at spinal level.",
    advanced: "Spinal inhibitory interneurones link pain and itch: opioids that reduce pain can increase itch, and loss of inhibition contributes to neuropathic itch.",
  },
  keyPoints: [
    "Is there a primary rash? With a rash think skin disease; without one think systemic, neuropathic, drug or psychogenic causes.",
    "Scabies: itch worse at night, burrows in finger webs and wrists, other household members itching; treat everyone at the same time.",
    "Generalised itch with weight loss, night sweats or lymphadenopathy: exclude lymphoma.",
    "Itch on the palms and soles in the third trimester: check LFTs and bile acids for intrahepatic cholestasis of pregnancy.",
    "Baseline tests for itch without rash: FBC, ferritin, U&E, LFTs, thyroid function, glucose.",
  ],
  mechanism: [
    {
      id: "fibres",
      kind: "trigger",
      label: "Itch receptors on C fibres signal to the spinal cord and brain",
      why: {
        beginner: "Itch has its own nerves; anything that switches them on, in the skin or from the blood, makes you itch.",
        student: "Mediators in the skin (histamine, proteases, cytokines) or pruritogens in the blood act on itch-selective fibres; nerve damage or central changes can generate itch without a peripheral trigger.",
      },
      claims: ["SKP-PRU-010"],
    },
    {
      id: "skin",
      kind: "process",
      label: "Inflamed or infested skin releases itch mediators (eczema, urticaria, scabies)",
      from: [{ id: "fibres", verb: "are activated when", type: "causes" }],
      why: {
        beginner: "Skin conditions like eczema, hives and scabies release chemicals that trigger itch.",
        student: "Mast cell histamine in urticaria; type 2 cytokines such as interleukin-31 in atopic eczema; delayed hypersensitivity to mites and their products in scabies, which is why the itch starts weeks after first infestation.",
      },
      claims: ["SKP-PRU-010"],
    },
    {
      id: "systemic",
      kind: "process",
      label: "Circulating pruritogens from liver, kidney, blood or thyroid disease",
      from: [{ id: "fibres", verb: "are activated when", type: "causes" }],
      predict: "Why does itch in cholestasis often start on the palms and soles?",
      why: {
        beginner: "When the liver or kidneys do not clear substances properly, or in some blood disorders, chemicals in the blood make the skin itch without a rash.",
        student: "Cholestasis (retained bile acids, lysophosphatidic acid, opioid tone), chronic kidney disease (uraemic toxins, immune dysregulation, dry skin), iron deficiency, thyroid disease, polycythaemia vera (mast cell and platelet mediators, worse after water) and lymphoma (cytokines).",
      },
      claims: ["SKP-PRU-010"],
    },
    {
      id: "neuro",
      kind: "process",
      label: "Nerve damage or central processing generates itch (neuropathic, drug, psychogenic)",
      from: [{ id: "fibres", verb: "are disinhibited when", type: "causes" }],
      why: {
        beginner: "Sometimes damaged nerves, medicines or stress make the brain feel itch with nothing wrong in the skin.",
        student: "Localised neuropathic itch (brachioradial pruritus, notalgia paraesthetica, post-herpetic), opioid-induced itch via central mu receptors, and itch amplified by anxiety and depression.",
      },
      uncertain: true,
      claims: ["SKP-PRU-010"],
    },
    {
      id: "rash",
      kind: "sign",
      label: "Primary rash present, or only scratch marks on otherwise normal skin",
      from: [
        { id: "skin", verb: "shows a primary rash in", type: "reveals" },
        { id: "systemic", verb: "shows only excoriations in", type: "reveals" },
      ],
      why: "A primary lesion (eczema, wheals, burrows, plaques, blisters) points to skin disease. Excoriations, prurigo nodules and lichenification are secondary to scratching and suggest a systemic cause. Look also for jaundice, pallor, lymphadenopathy, hepatosplenomegaly, goitre and a plethoric face.",
      claims: ["SKP-PRU-010"],
    },
    {
      id: "itch",
      kind: "symptom",
      label: "Itch worse at night, with heat or after bathing",
      from: [{ id: "fibres", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Itch is often worse at night and in warmth, and makes people scratch until the skin breaks.",
        student: "Nocturnal itch is typical of scabies and many chronic itch states; itch or prickling after water suggests polycythaemia vera; palm and sole itch suggests cholestasis.",
      },
      claims: ["SKP-PRU-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Abnormal FBC, ferritin, LFTs, bile acids, renal or thyroid tests",
      from: [{ id: "systemic", verb: "is detected by", type: "reveals" }],
      why: "Microcytic anaemia and low ferritin; raised haemoglobin and haematocrit in polycythaemia vera; cholestatic LFTs, raised bile acids or antimitochondrial antibodies; raised urea and creatinine; abnormal thyroid function; eosinophilia in drug reactions or parasites; raised lactate dehydrogenase in lymphoma.",
      claims: ["SKP-PRU-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Itch-scratch cycle, skin infection, sleep loss and missed systemic disease",
      from: [
        { id: "itch", verb: "drives", type: "risk" },
        { id: "systemic", verb: "can hide", type: "risk" },
      ],
      why: "Scratching breaks the barrier, causes secondary bacterial infection and lichenification and sustains itch. Chronic itch disturbs sleep and mood. Treating itch symptomatically without investigation can delay diagnosis of lymphoma, liver disease or cholestasis of pregnancy.",
      claims: ["SKP-PRU-010"],
    },
  ],
  mindMap: [
    { label: "Skin disease (rash)", items: ["Atopic eczema", "Urticaria", "Scabies", "Contact dermatitis", "Psoriasis", "Lichen planus", "Dermatitis herpetiformis", "Xerosis (dry skin) in older people"] },
    { label: "Systemic (no primary rash)", items: ["Cholestasis, including primary biliary cholangitis", "Chronic kidney disease", "Iron deficiency", "Hyper- and hypothyroidism", "Polycythaemia vera", "Lymphoma", "Diabetes"] },
    { label: "Pregnancy", items: ["Intrahepatic cholestasis of pregnancy", "Polymorphic eruption of pregnancy", "Pemphigoid gestationis"] },
    { label: "Neuropathic and other", items: ["Brachioradial pruritus", "Notalgia paraesthetica", "Opioids and other drugs", "Psychogenic (exclusion)"] },
    { label: "Red flags", items: ["Weight loss, night sweats, fever", "Lymphadenopathy or hepatosplenomegaly", "Jaundice", "Third-trimester palm and sole itch", "Aquagenic itch with plethora", "No cause found after screening"] },
    { label: "Key tests", items: ["FBC and film", "Ferritin", "U&E", "LFTs and bile acids", "Thyroid function", "Glucose", "Chest radiograph if lymphoma suspected", "Skin scraping for scabies"] },
  ],
  presentation: {
    symptoms: [
      { text: "Itch worse at night, household members also itching", node: "skin" },
      { text: "Itch with dry, scaly, inflamed skin in flexures, or transient wheals", node: "skin", presents: ["skin-rash-acute-and-chronic", "allergy-allergic-reaction"] },
      { text: "Generalised itch without rash, weight loss, night sweats or fever", node: "systemic", presents: ["weight-loss", "night-sweats", "fever"] },
      { text: "Itch with dark urine, pale stools or yellow eyes", node: "systemic", presents: ["jaundice"] },
      { text: "Itch or prickling after a bath or shower", node: "itch" },
      { text: "Itch on palms and soles late in pregnancy", node: "itch" },
      { text: "Localised itch in the genital or perianal area", node: "skin", presents: ["vulval-itching-lesion", "perianal-symptoms"] },
    ],
    signs: [
      { text: "Burrows in finger webs and wrists; papules on genitals", node: "rash" },
      { text: "Flexural eczema, wheals, plaques or blisters", node: "rash" },
      { text: "Excoriations and prurigo nodules only; lichenification", node: "rash" },
      { text: "Jaundice, pallor, lymphadenopathy, hepatosplenomegaly, plethoric face, goitre", node: "rash", presents: ["lymphadenopathy", "organomegaly", "pallor-of-the-skin-and-conjunctiva"] },
    ],
    labs: [
      { text: "Low ferritin or microcytic anaemia; raised haematocrit", node: "bloods", claims: ["SKP-PRU-020"] },
      { text: "Cholestatic LFTs or raised bile acids", node: "bloods", claims: ["SKP-PRU-020"] },
      { text: "Raised urea and creatinine; abnormal thyroid function", node: "bloods", claims: ["SKP-PRU-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History (onset, distribution, timing, contacts, medicines, pregnancy, systemic symptoms) and full skin and general examination",
        shows: {
          beginner: "Finds out whether the itch comes from the skin or from inside the body.",
          student: "A primary rash points to dermatological diagnosis; no rash with red flags points to systemic screening.",
        },
        node: "rash",
        claims: ["SKP-PRU-001"],
      },
      { test: "FBC with film, ferritin, U&E, LFTs, thyroid function, glucose or HbA1c for itch without a rash", shows: "Iron deficiency, polycythaemia, cholestasis, kidney disease, thyroid disease, diabetes.", node: "bloods", claims: ["SKP-PRU-001", "SKP-PRU-020"] },
      { test: "LFTs and serum bile acids in pregnancy with itch", shows: "Intrahepatic cholestasis of pregnancy.", node: "bloods", claims: ["SKP-PRU-020"] },
    ],
    confirmatory: [
      { test: "Skin scraping or dermoscopy of a burrow", shows: "Mites, eggs or faeces in scabies.", node: "skin", claims: ["SKP-PRU-020"] },
      { test: "Chest radiograph, lactate dehydrogenase and further tests if lymphoma suspected", shows: "Mediastinal lymphadenopathy.", node: "systemic", claims: ["SKP-PRU-020"] },
      { test: "Antimitochondrial antibodies and liver ultrasound for cholestasis", shows: "Primary biliary cholangitis or biliary obstruction.", node: "systemic", claims: ["SKP-PRU-020"] },
    ],
    definitive: [
      { test: "Skin biopsy with immunofluorescence for unexplained rash; lymph node biopsy for suspected lymphoma", shows: "Dermatitis herpetiformis, bullous pemphigoid, lymphoma.", node: "rash", claims: ["SKP-PRU-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Look for red flags: urgent suspected cancer referral for lymphadenopathy with systemic symptoms; same-day obstetric assessment for suspected cholestasis of pregnancy", claims: ["SKP-PRU-020"] },
    ],
    firstLine: [
      { action: "All patients: regular emollients and soap substitutes, cool environment, short lukewarm showers, keep nails short, cotton clothing", claims: ["SKP-PRU-001"] },
      { action: "Scabies: permethrin cream to the whole body (including scalp and face in young children and older people), repeated after a week, for the patient and all close contacts at the same time; wash bedding and clothes", claims: ["SKP-PRU-002"] },
      { action: "Urticaria: non-sedating H1 antihistamine; atopic eczema: emollients and topical corticosteroids", claims: ["SKP-PRU-020"] },
      { action: "Treat the systemic cause: iron replacement, thyroid treatment, review of culprit medicines", claims: ["SKP-PRU-001"] },
    ],
    definitive: [
      { action: "Cholestatic itch: colestyramine, with specialist options if it fails; chronic kidney disease itch: optimise dialysis and specialist treatment", claims: ["SKP-PRU-020"] },
      { action: "Neuropathic itch: topical or systemic neuromodulating treatment under specialist guidance", claims: ["SKP-PRU-020"] },
    ],
    escalation: [
      { action: "Refer to dermatology when the diagnosis is uncertain or itch persists despite treatment; to haematology, hepatology or renal services according to the cause; address sleep and mood", claims: ["SKP-PRU-001", "SKP-PRU-020"] },
    ],
  },
  reasoning: [
    { answer: "Itch-selective C fibres carry signals to the dorsal horn and brain; scratching activates pain fibres that inhibit itch at spinal level." },
    { answer: "Skin inflammation or infestation releases mediators; systemic disease adds circulating pruritogens; nerve damage, drugs or mood amplify central itch." },
    { answer: "An itch-scratch cycle, skin damage, infection, lichenification, sleep loss and distress; the underlying disease may go undetected." },
    { answer: "Itch with or without a primary rash; distribution, timing, contacts, medicines, pregnancy, and systemic symptoms." },
    { answer: "Most common: dry skin, atopic eczema, urticaria, scabies, contact dermatitis. Systemic: iron deficiency, chronic kidney disease, cholestasis, thyroid disease, diabetes. Most dangerous: lymphoma, polycythaemia vera, cholestasis of pregnancy, biliary obstruction." },
    { answer: "Weight loss, night sweats, lymphadenopathy, jaundice, third-trimester palm and sole itch, aquagenic itch with plethora, and itch unexplained after screening." },
    { answer: "Identify a primary rash or screen for systemic causes; treat the cause; emollients and skin care for all; treat contacts in scabies." },
    { answer: "A primary rash changes the plan to skin treatment; abnormal blood tests redirect to the organ involved; pregnancy, red flags or lymphadenopathy mean urgent referral." },
  ],
  twist: {
    change: "A 31-year-old woman at 34 weeks of pregnancy has intense itching of her palms and soles, worse at night, with no rash.",
    consequence: "Intrahepatic cholestasis of pregnancy must be excluded: check LFTs and serum bile acids and arrange same-day obstetric assessment, as the condition is associated with adverse fetal outcomes.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why non-sedating antihistamines relieve the itch of urticaria but often fail in the itch of chronic kidney disease or cholestasis.",
      prompt: "Which mediator drives each kind of itch?",
      keyPoints: ["Urticarial itch is histamine-driven", "H1 blockade stops it", "Chronic systemic itch is mostly non-histaminergic", "Bile acid, cytokine and opioid pathways", "Antihistamines do not block them"],
      model: "In urticaria, mast cells release histamine, which acts on H1 receptors on itch fibres, so antihistamines work. In chronic kidney disease and cholestasis, itch is driven mainly by non-histamine pathways such as cytokines, bile acid and lysophosphatidic acid signalling and opioid imbalance, which antihistamines do not block; any benefit is usually from sedation.",
      rule: "Histamine itch, antihistamine; other itch, treat the cause.",
    },
    q2: {
      kind: "recognition",
      stem: "A 65-year-old man has itch after hot baths for a year, red cheeks, headaches and a palpable spleen. Haemoglobin is high.",
      prompt: "What is the likely cause of the itch?",
      keyPoints: ["Aquagenic itch", "Plethora", "Splenomegaly", "Raised haemoglobin", "Polycythaemia vera"],
      model: "Polycythaemia vera, a myeloproliferative neoplasm. Aquagenic itch, plethora, splenomegaly and a raised haemoglobin together suggest it. Refer to haematology for JAK2 testing and management, which reduces thrombotic risk.",
      answerLabel: "Polycythaemia vera",
      rule: "Itch after a bath plus high haemoglobin: think polycythaemia vera.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 22-year-old student has 4 weeks of intensely itchy skin, worst at night. Her partner is also itching. There are small papules and short grey linear tracks between her fingers and on the wrists.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Scabies", why: "Correct. Nocturnal itch, an itching partner and burrows in finger webs and wrists." },
        { text: "Atopic eczema", why: "Flexural dry, inflamed skin without burrows or affected contacts.", errorType: "discrimination" },
        { text: "Urticaria", why: "Transient wheals lasting hours, not burrows.", errorType: "discrimination" },
        { text: "Contact dermatitis", why: "Localised to a contact site; not spread between partners.", errorType: "discrimination" },
        { text: "Iron deficiency", why: "Itch without a primary rash; burrows are a primary lesion.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Scabies is spread by close contact; treat everyone at the same time and decontaminate bedding and clothing.",
      rule: "Night itch, itchy partner, finger webs: scabies.",
    },
    q4: {
      kind: "investigation",
      stem: "A 70-year-old woman has 2 months of generalised itch. Apart from scratch marks her skin is normal. She is not on new medicines.",
      lead: "What is the most appropriate initial investigation?",
      options: [
        { text: "FBC, ferritin, U&E, LFTs, thyroid function and glucose", why: "Correct. Screens for the common systemic causes of itch without a rash." },
        { text: "Skin biopsy", why: "No primary lesion to biopsy.", errorType: "sequencing" },
        { text: "Patch testing", why: "For suspected allergic contact dermatitis with a rash.", errorType: "application" },
        { text: "Trial of oral antihistamine without tests", why: "Misses systemic disease in itch without a rash.", errorType: "threshold" },
        { text: "CT chest, abdomen and pelvis", why: "Considered if screening or red flags suggest malignancy, not first.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Itch without a primary rash needs baseline blood tests; dry skin in older people is common but is a diagnosis made after screening.",
      rule: "No rash: check the blood.",
    },
    q5: {
      kind: "management",
      stem: "A 30-year-old father has confirmed scabies. He lives with his partner and two children, who are also starting to itch.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Permethrin cream for the whole household at the same time, repeated after a week, and wash bedding and clothing", why: "Correct. Treating all contacts together prevents reinfestation." },
        { text: "Permethrin for the father only", why: "Untreated contacts reinfest him.", errorType: "application" },
        { text: "Oral antihistamine alone", why: "Relieves itch but does not kill mites.", errorType: "knowledge" },
        { text: "Potent topical corticosteroid", why: "May mask the infestation and allow spread.", errorType: "discrimination" },
        { text: "Oral antibiotics", why: "Only for secondary bacterial infection.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Treat all household and close contacts at once; itch may persist for some weeks after successful treatment.",
      rule: "Scabies: treat everyone, twice, together.",
    },
  },
  levels: {
    "Itch receptors on C fibres signal to the spinal cord and brain": { beginner: "Special nerves carry itch" },
    "Inflamed or infested skin releases itch mediators (eczema, urticaria, scabies)": { beginner: "Skin problems release itchy chemicals" },
    "Circulating pruritogens from liver, kidney, blood or thyroid disease": { beginner: "Illness inside makes the blood itchy" },
    "Nerve damage or central processing generates itch (neuropathic, drug, psychogenic)": { beginner: "Nerves or the brain make the itch" },
    "Primary rash present, or only scratch marks on otherwise normal skin": { beginner: "Rash or only scratch marks" },
    "Itch worse at night, with heat or after bathing": { beginner: "Itch worse at night or after a bath" },
    "Abnormal FBC, ferritin, LFTs, bile acids, renal or thyroid tests": { beginner: "Blood tests find a hidden cause" },
    "Itch-scratch cycle, skin infection, sleep loss and missed systemic disease": { beginner: "Scratching harms; causes can be missed" },
  },
  enquiry: {
    opening: "For a long time itch was thought to be a weak form of pain. It now looks more like a separate sense with its own nerve pathways.",
    questions: [
      {
        question: "Is itch carried by its own dedicated nerve pathway, separate from pain?",
        status: "debated",
        answer: {
          beginner: "There seem to be nerves that mostly carry itch, but itch and pain nerves are closely linked, which is why scratching (a mild pain) can stop an itch.",
          student: "Subsets of C fibres and spinal neurones respond preferentially to pruritogens, supporting a labelled-line view, but many itch-responsive neurones also respond to painful stimuli, supporting a pattern or population coding view.",
          advanced: "Animal work has identified spinal neurones and receptors needed for itch signalling, yet their human equivalents and how pattern and selectivity combine remain open questions. The answer matters for designing drugs that block itch without blocking protective pain.",
        },
        discriminate: "Can selectively blocking candidate itch neurones in humans abolish itch while leaving pain intact?",
        limits: "Most evidence comes from rodents, where itch is inferred from scratching behaviour rather than reported.",
        claims: ["SKP-PRU-010"],
      },
    ],
  },
  sources: [S.cksScabies, S.cksItch, S.ukGuidance, S.textbook],
  claims: [
    { id: "SKP-PRU-010", text: "Itch neurobiology (C fibres, spinal inhibition by scratching, histaminergic and non-histaminergic pathways); itch in eczema, urticaria and scabies; systemic causes (cholestasis, chronic kidney disease, iron deficiency, thyroid disease, polycythaemia vera, lymphoma, diabetes); neuropathic, drug-induced and psychogenic itch; primary versus secondary skin lesions; itch-scratch cycle and complications; labelled-line and pattern theories of itch. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SKP-PRU-001", text: "Itch is acute under 6 weeks and chronic over 6 weeks. Widespread itch without a rash may be idiopathic or linked to infestation (scabies), end-stage kidney disease, cholestasis, haematological malignancy or lymphoproliferative disease (lymphoma, polycythaemia vera), endocrine disease, neurological disease, drugs (opiates, statins, ACE inhibitors, calcium-channel blockers), psychogenic causes, and rarely solid tumours; prevalence rises with age. Assess the itch, systemic symptoms, medicines, contacts and travel; examine for scratch lesions, infestation, lymphadenopathy and hepatosplenomegaly; arrange initial blood tests by presentation. Manage the cause, support distress, treat scratch lesions, use emollients as soap substitute and moisturiser, consider a short trial of a non-sedating antihistamine (off-label) or a sedating one for troublesome night itch, and refer to dermatology if unexplained or persistent.", source: "nice-cks-itch-widespread", locator: "Summary", review: "unreviewed" },
    { id: "SKP-PRU-002", text: "Diagnosis is usually from history and examination, with skin scraping microscopy to confirm. Treat the person and all household members, sexual partners from the past month and close contacts, even without symptoms, with permethrin 5% cream or oral ivermectin 200 micrograms/kg repeated after 7 days (similar effectiveness, both licensed; consider ivermectin in eczema). Decontaminate bedding, clothing and towels at 60°C or above with hot drying, dry-cleaning, or sealing in a bag for at least 72 hours. Itch may last up to 4 weeks; crotamiton or, once mites are eradicated, hydrocortisone 1%, and a sedating antihistamine at night; retreat if symptoms persist beyond 2 to 4 weeks or new burrows appear. Suspected crusted scabies: dermatology advice, possible admission with isolation and barrier nursing, topical treatment plus oral ivermectin, and investigation for immunodeficiency. Seek specialist advice under 2 months.", source: "nice-cks-scabies", locator: "CKS Scabies: Summary; Scenario: Management of scabies", review: "unreviewed" },
    { id: "SKP-PRU-020", text: "Specific blood panel, bile acids in pregnancy, scraping, lymphoma and cholestasis work-up, biopsy; cooling measures; urticaria and eczema treatment; colestyramine for cholestatic itch; CKD and neuropathic itch; urgent referral for lymphadenopathy with systemic symptoms and same-day obstetric review for suspected cholestasis of pregnancy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
