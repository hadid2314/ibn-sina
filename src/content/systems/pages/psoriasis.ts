import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Psoriasis, centred on chronic plaque psoriasis. Teaching draft, not clinically reviewed.
 * Fast pass: management written from general UK teaching and not yet checked against NICE.
 */
export const psoriasis: TopicPage = {
  slug: "psoriasis",
  vignette: {
    text:
      "A 29-year-old man has had thick, red, well-defined patches on both elbows, both knees and his scalp for a year. They are covered in silvery-white scale and are mildly itchy. His fingernails have small pits, and a new patch has appeared along a recent scratch on his forearm. His father has the same rash.",
    question: "Why is the skin thick and scaly in such sharply defined patches, and why do the nails and the scratch matter?",
    reveal:
      "Chronic plaque psoriasis. Immune cells in the skin drive the outer layer to grow many times faster than normal, so immature cells pile up as thick scale over inflamed, dilated vessels. Nail pitting and new lesions at sites of injury (the Koebner phenomenon) support the diagnosis. Treat with emollients and a potent topical corticosteroid with a vitamin D analogue, ask about joint pain, and assess the effect on his life.",
  },
  summary: {
    beginner:
      "Psoriasis is a long-term condition in which the immune system makes skin cells grow too fast. They build up as raised, red, scaly patches, most often on the elbows, knees and scalp. It is not an infection and cannot be caught. Creams, light treatment and, for severe disease, tablets or injections keep it under control.",
    student:
      "A chronic, immune-mediated inflammatory skin disease with a genetic component. Chronic plaque psoriasis: symmetrical, well-demarcated erythematous plaques with silvery scale on extensor surfaces, scalp and lower back. Other forms: guttate (after streptococcal sore throat), flexural, palmoplantar and generalised pustular, and erythrodermic. Nail changes: pitting, onycholysis, subungual hyperkeratosis. Triggers: infection, skin trauma (Koebner), stress, alcohol, smoking, and drugs (lithium, beta-blockers, antimalarials, withdrawal of systemic corticosteroids). Associations: psoriatic arthritis, cardiovascular and metabolic disease, depression. Treatment: emollients; topical potent corticosteroid plus vitamin D analogue (calcipotriol); then phototherapy (narrowband ultraviolet B, UVB); then systemic drugs (methotrexate, ciclosporin, acitretin) and biologics.",
    advanced:
      "The dominant pathway is the interleukin (IL)-23 and T helper 17 axis: dendritic cells release IL-23 and tumour necrosis factor (TNF), Th17 cells release IL-17 and IL-22, and keratinocytes respond with proliferation and further cytokine and chemokine release, sustaining a loop. Generalised pustular psoriasis is partly distinct, with IL-36 signalling prominent. The simple view of a skin-only disease fails: systemic inflammation is linked with arthritis and cardiometabolic risk, though how far treatment of the skin lowers that risk is not settled.",
  },
  normal: {
    beginner: "New skin cells are made at the bottom of the outer layer and take about a month to rise to the surface, flatten and fall off unseen.",
    student:
      "Keratinocytes divide in the basal layer, differentiate as they ascend, lose their nuclei and form the cornified layer. Epidermal turnover takes roughly four weeks.",
    advanced: "Resident immune cells patrol the skin and respond to injury and microbes with short-lived inflammation that switches off once the stimulus has gone.",
  },
  keyPoints: [
    "Well-demarcated red plaques with silvery scale on extensor surfaces and scalp.",
    "Look at the nails, scalp, umbilicus and natal cleft, and ask about joints.",
    "Guttate psoriasis: a shower of small plaques after a streptococcal sore throat.",
    "Topical potent corticosteroid plus vitamin D analogue, then phototherapy, then systemic and biologic treatment.",
    "Erythroderma and generalised pustular psoriasis are emergencies: same-day dermatology.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Genetic susceptibility plus a trigger",
      why: {
        beginner: "Psoriasis runs in families. Infection, skin injury, stress, alcohol or certain medicines can set it off.",
        student: "Polygenic, with HLA-C associations. Triggers include streptococcal infection, trauma, stress, alcohol, smoking, lithium, beta-blockers, antimalarials and steroid withdrawal.",
      },
      claims: ["SK-PSO-010"],
    },
    {
      id: "immune",
      kind: "process",
      label: "Dendritic cells and T cells activated in the skin",
      from: [{ id: "trigger", verb: "activates", type: "causes" }],
      why: {
        beginner: "Immune cells in the skin switch on as if fighting an infection that is not there.",
        student: "Dendritic cells release IL-23 and TNF; Th17 cells respond with IL-17 and IL-22.",
      },
      claims: ["SK-PSO-010"],
    },
    {
      id: "prolif",
      kind: "process",
      label: "Keratinocyte hyperproliferation",
      from: [{ id: "immune", verb: "cytokines drive", type: "causes" }],
      predict: "Skin cells normally take about four weeks to reach the surface. What will the surface look like if they arrive in a few days?",
      why: {
        beginner: "Skin cells are made far too fast and reach the surface before they are ready.",
        student: "Turnover shortens from weeks to days. Cells reach the surface immature, keeping their nuclei, and release cytokines that sustain the loop.",
      },
      claims: ["SK-PSO-010"],
    },
    {
      id: "plaque",
      kind: "sign",
      label: "Red plaques with silvery scale",
      from: [{ id: "prolif", verb: "builds up as", type: "causes" }],
      why: {
        beginner: "The piled-up cells form thick scale; widened blood vessels underneath make the patch red.",
        student: "Thickened epidermis with loosely packed scale over dilated dermal capillaries; removing scale gives pinpoint bleeding (Auspitz sign). On darker skin plaques may look violaceous or dark brown with grey scale.",
      },
      claims: ["SK-PSO-010"],
    },
    {
      id: "itch",
      kind: "symptom",
      label: "Itch, soreness and distress",
      from: [{ id: "plaque", verb: "is felt as", type: "causes" }],
      why: "Itch is common though usually milder than in eczema; fissures on hands and feet are painful. Visible plaques cause embarrassment, low mood and avoidance.",
      claims: ["SK-PSO-010"],
    },
    {
      id: "histology",
      kind: "lab",
      label: "Biopsy: acanthosis, parakeratosis, neutrophils",
      from: [{ id: "prolif", verb: "is seen as", type: "reveals" }],
      why: {
        beginner: "Under the microscope the outer layer is thick and its top cells still have nuclei.",
        student: "Epidermal thickening with elongated rete ridges, retained nuclei in the cornified layer, collections of neutrophils and dilated papillary capillaries. Rarely needed.",
      },
      claims: ["SK-PSO-010"],
    },
    {
      id: "nails",
      kind: "sign",
      label: "Nail pitting and onycholysis",
      from: [{ id: "immune", verb: "in the nail unit causes", type: "causes" }],
      why: "Disease of the nail matrix causes pits and ridging; disease of the nail bed causes onycholysis, oil-drop discolouration and subungual hyperkeratosis. Nail disease is associated with arthritis.",
      claims: ["SK-PSO-010"],
    },
    {
      id: "arthritis",
      kind: "complication",
      label: "Psoriatic arthritis",
      from: [{ id: "immune", verb: "in joints and entheses causes", type: "risk" }],
      why: {
        beginner: "The same inflammation can attack joints and tendon attachments, causing pain, swelling and stiffness.",
        student: "An inflammatory seronegative arthritis with several patterns, dactylitis and enthesitis; it can cause permanent joint damage, so screen for it and refer early.",
      },
      claims: ["SK-PSO-010"],
    },
    {
      id: "erythroderma",
      kind: "complication",
      label: "Erythrodermic or generalised pustular psoriasis",
      from: [{ id: "immune", verb: "if uncontrolled can cause", type: "risk" }],
      why: {
        beginner: "Rarely almost all the skin becomes red or covered in pustules. The person loses heat and fluid and becomes very unwell.",
        student: "Skin failure: heat and fluid loss, high-output cardiac strain and infection. Can follow abrupt withdrawal of systemic or potent topical corticosteroids.",
      },
      claims: ["SK-PSO-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Chronic plaque", "Guttate", "Flexural", "Scalp", "Palmoplantar pustulosis", "Generalised pustular", "Erythrodermic"] },
    { label: "Triggers", items: ["Streptococcal infection", "Skin trauma (Koebner)", "Stress", "Alcohol", "Smoking", "Lithium", "Beta-blockers", "Antimalarials", "Steroid withdrawal"] },
    { label: "Nails", items: ["Pitting", "Onycholysis", "Subungual hyperkeratosis", "Oil-drop sign"] },
    { label: "Associations", items: ["Psoriatic arthritis", "Cardiovascular disease", "Metabolic syndrome", "Depression"] },
    { label: "Treatment ladder", items: ["Emollients", "Topical corticosteroid", "Vitamin D analogue", "Coal tar, dithranol", "Narrowband UVB, PUVA", "Methotrexate, ciclosporin, acitretin", "Biologics"] },
  ],
  presentation: {
    symptoms: [
      { text: "Scaly patches on elbows, knees, scalp and lower back, mildly itchy", node: "itch", presents: ["skin-rash-acute-and-chronic", "pruritus"] },
      { text: "Sudden crop of small scaly spots on the trunk after a sore throat (guttate)", node: "trigger", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Joint pain, swelling, morning stiffness, a swollen sausage digit", node: "arthritis", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "Low mood and social avoidance", node: "itch" },
    ],
    signs: [
      { text: "Symmetrical, well-demarcated erythematous plaques with silvery scale", node: "plaque" },
      { text: "Smooth, shiny red plaques without scale in flexures", node: "plaque" },
      { text: "Nail pitting, onycholysis, subungual hyperkeratosis", node: "nails", presents: ["nail-abnormalities"] },
      { text: "New lesions along scratches or scars (Koebner phenomenon)", node: "trigger" },
      { text: "Redness of nearly all the skin, or sheets of sterile pustules, with fever", node: "erythroderma", presents: ["fever"] },
    ],
    labs: [
      { text: "No test is needed for typical plaque psoriasis", node: "histology" },
      { text: "Biopsy when the diagnosis is uncertain", node: "histology" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis with full skin, scalp, nail and joint examination",
        shows: {
          beginner: "The look and position of the patches usually make the diagnosis.",
          student: "Morphology and distribution are diagnostic. Record severity (extent, for example body surface area or the Psoriasis Area and Severity Index) and impact (for example the Dermatology Life Quality Index).",
        },
        node: "plaque",
        claims: ["SK-PSO-001", "SK-PSO-020"],
      },
      { test: "Screen for psoriatic arthritis and cardiovascular risk", shows: "Annual psoriatic arthritis screening (for example the PEST questionnaire), with referral as soon as it is suspected; cardiovascular risk assessment at presentation and every 5 years in severe psoriasis, and lifestyle advice for all.", node: "arthritis", claims: ["SK-PSO-001"] },
    ],
    confirmatory: [
      { test: "Throat swab in guttate psoriasis; skin scrapings if fungal infection is possible", shows: "Streptococcal trigger, or tinea as an alternative cause of a scaly patch.", node: "trigger", claims: ["SK-PSO-020"] },
    ],
    definitive: [
      { test: "Skin biopsy when atypical", shows: "Psoriasiform epidermal thickening with parakeratosis and neutrophils; excludes mimics such as cutaneous lymphoma or lupus.", node: "histology", claims: ["SK-PSO-020"] },
      { test: "Baseline bloods and infection screening before systemic or biologic treatment", shows: "FBC, liver and renal function, and screening for hepatitis B and C, HIV and tuberculosis as the chosen drug requires.", node: "immune", claims: ["SK-PSO-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Erythrodermic or generalised pustular psoriasis: same-day dermatology assessment, usually admission for fluids, warmth, emollients and systemic treatment", claims: ["SK-PSO-020"] },
    ],
    firstLine: [
      { action: "Regular emollients; advice on triggers, smoking, alcohol and weight", claims: ["SK-PSO-020"] },
      { action: "Trunk and limbs (adults): a potent corticosteroid once daily plus a vitamin D analogue once daily at different times, for up to 4 weeks; if not controlled by 8 weeks, vitamin D analogue twice daily; then a twice-daily potent steroid for up to 4 weeks or coal tar; very potent steroids only in specialist care, maximum 4 weeks", claims: ["SK-PSO-001"] },
      { action: "Scalp: potent corticosteroid once daily for up to 4 weeks, then another formulation or a descaling agent, then calcipotriol with betamethasone. Face, flexures and genitals: mild or moderate corticosteroid for a maximum of 2 weeks, then a calcineurin inhibitor (specialist initiated)", claims: ["SK-PSO-001"] },
    ],
    definitive: [
      { action: "Narrowband UVB 2 or 3 times a week for plaque or guttate psoriasis not controlled topically; second-line treatment can start alongside topicals when disease is extensive (over 10% of body surface) or at least moderate", claims: ["SK-PSO-001"] },
      { action: "Conventional systemic treatment in specialist care: methotrexate first choice; ciclosporin first when rapid control is needed, in palmoplantar pustulosis or when planning conception; acitretin if these fail or for pustular psoriasis; with blood monitoring and contraception advice", claims: ["SK-PSO-001", "SK-PSO-020"] },
    ],
    escalation: [
      { action: "Biologic treatment (TNF, IL-17 or IL-23 pathway inhibitors) for severe disease that has not responded to standard systemic treatment", claims: ["SK-PSO-020"] },
      { action: "Refer to rheumatology as soon as psoriatic arthritis is suspected; ask about mood, distress and impact on daily life and offer support", claims: ["SK-PSO-001"] },
    ],
  },
  reasoning: [
    { answer: "Keratinocytes mature over about four weeks as they rise, forming a thin, smooth cornified layer." },
    { answer: "In a susceptible person a trigger activates the IL-23 and Th17 pathway, which drives keratinocytes to proliferate." },
    { answer: "Immature cells heap up as scale over dilated vessels; the same inflammation affects nails, joints and vascular risk." },
    { answer: "Symmetrical, sharply defined scaly plaques on extensor surfaces and scalp, with nail changes and sometimes arthritis." },
    { answer: "Eczema (ill-defined, flexural, itchier), tinea (asymmetrical, active edge), seborrhoeic dermatitis, lichen planus, pityriasis rosea, secondary syphilis, cutaneous T-cell lymphoma." },
    { answer: "Erythroderma, generalised pustular psoriasis, and inflammatory joint symptoms that risk permanent damage." },
    { answer: "Step up by extent and impact: topical treatment, then phototherapy, then systemic and biologic drugs, treating associated risks throughout." },
    { answer: "Site (face and flexures need weaker steroids), pregnancy or plans to conceive, arthritis, liver or kidney disease, and the impact on the person's life." },
  ],
  twist: {
    change: "A man with long-standing plaque psoriasis is given a course of oral prednisolone for something else. A week after it stops, his whole skin turns red, he is shivering and feels unwell.",
    consequence: "Withdrawal of systemic corticosteroids can precipitate erythrodermic or pustular psoriasis. This is an emergency needing same-day dermatology and admission, not more topical treatment at home.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a psoriatic plaque is thick, scaly and red.",
      prompt: "Link the immune signal to what the keratinocytes and vessels do.",
      keyPoints: ["IL-23 and Th17 cytokines", "Keratinocyte hyperproliferation, turnover in days", "Immature cells retained as scale", "Dilated dermal capillaries cause redness and pinpoint bleeding"],
      model: "Activated dendritic and Th17 cells release cytokines that drive keratinocytes to divide rapidly. Cells reach the surface in days rather than weeks, still immature, and accumulate as loosely packed scale on a thickened epidermis. Dilated capillaries in the dermis make the plaque red and bleed in pinpoints when scale is lifted.",
      rule: "Fast turnover makes scale.",
    },
    q2: {
      kind: "recognition",
      stem: "A 14-year-old develops dozens of small, red, scaly, drop-like lesions across the trunk two weeks after a sore throat.",
      prompt: "What is the diagnosis and the trigger?",
      keyPoints: ["Small drop-like scaly papules", "Trunk and proximal limbs", "Two weeks after sore throat", "Streptococcal trigger"],
      model: "Guttate psoriasis, typically triggered by streptococcal pharyngitis. It often resolves over weeks to months; some go on to chronic plaque psoriasis.",
      answerLabel: "Guttate psoriasis",
      rule: "Raindrops after a sore throat.",
    },
    q3: {
      kind: "management",
      stem: "A 35-year-old woman has chronic plaque psoriasis on her elbows, knees and lower back, covering a small area. She uses an emollient. She has no joint symptoms.",
      lead: "What is the most appropriate next treatment?",
      options: [
        { text: "Potent topical corticosteroid with a topical vitamin D analogue", why: "Correct. Standard first-line treatment for trunk and limb plaques." },
        { text: "Oral prednisolone", why: "Systemic corticosteroids are avoided; withdrawal can cause unstable psoriasis.", errorType: "application" },
        { text: "Methotrexate", why: "Systemic treatment follows failure of topical treatment and usually phototherapy.", errorType: "sequencing" },
        { text: "A TNF inhibitor", why: "Biologics are for severe disease after standard systemic treatment.", errorType: "sequencing" },
        { text: "Topical antifungal", why: "Symmetrical extensor plaques with silvery scale are not tinea.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Limited plaque psoriasis is treated topically first, with review of response and side effects.",
      rule: "Steroid plus vitamin D first.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 40-year-old man has a rash. Which finding points most strongly to psoriasis rather than atopic eczema?",
      lead: "Choose one.",
      options: [
        { text: "Well-demarcated plaques on the extensor surfaces with nail pitting", why: "Correct. Sharp borders, extensor sites and nail changes are typical." },
        { text: "Intense itch that disturbs sleep", why: "More typical of eczema or scabies.", errorType: "discrimination" },
        { text: "Ill-defined redness in the elbow and knee creases", why: "Flexural, poorly defined lesions suggest eczema.", errorType: "discrimination" },
        { text: "A personal history of asthma and hay fever", why: "Atopy is associated with eczema.", errorType: "knowledge" },
        { text: "Weeping and crusting", why: "Suggests acute or infected eczema.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Psoriasis: demarcated, extensor, silvery scale, nail and scalp disease. Eczema: ill-defined, flexural, very itchy, atopic history.",
      rule: "Sharp edge and nails: psoriasis.",
    },
    q5: {
      kind: "discrimination",
      stem: "A man with bipolar disorder notices his mild psoriasis has become much worse over three months since a new medicine was started.",
      lead: "Which medicine is most likely responsible?",
      options: [
        { text: "Lithium", why: "Correct. A recognised drug trigger for psoriasis." },
        { text: "Paracetamol", why: "Not a recognised trigger.", errorType: "knowledge" },
        { text: "Omeprazole", why: "Not a typical trigger.", errorType: "guessing" },
        { text: "Metformin", why: "Not a typical trigger.", errorType: "guessing" },
        { text: "Vitamin D supplement", why: "Vitamin D analogues are used as treatment.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Lithium, beta-blockers, antimalarials and withdrawal of systemic corticosteroids can provoke or worsen psoriasis. Any change is made with the prescriber, not by stopping lithium abruptly.",
      rule: "New flare: check the drug chart.",
    },
  },
  levels: {
    "Genetic susceptibility plus a trigger": { beginner: "Family tendency plus a trigger" },
    "Dendritic cells and T cells activated in the skin": { beginner: "Immune cells in the skin switch on" },
    "Keratinocyte hyperproliferation": { beginner: "Skin cells are made too fast" },
    "Red plaques with silvery scale": { beginner: "Raised red patches with silvery flakes" },
    "Itch, soreness and distress": { beginner: "Itchy, sore and upsetting" },
    "Biopsy: acanthosis, parakeratosis, neutrophils": { beginner: "Thick, immature skin under the microscope" },
    "Nail pitting and onycholysis": { beginner: "Pitted or lifting nails" },
    "Psoriatic arthritis": { beginner: "Joint inflammation" },
    "Erythrodermic or generalised pustular psoriasis": { beginner: "The whole skin becomes red or pustular" },
  },
  enquiry: {
    opening: "People with severe psoriasis have more heart attacks than expected. Whether the skin disease itself is to blame is harder to show.",
    questions: [
      {
        question: "Does psoriasis cause cardiovascular disease, or do the two share causes?",
        status: "debated",
        answer: {
          beginner: "People with bad psoriasis are more likely to have heart disease. Part of this is because smoking, weight and alcohol are commoner in psoriasis, and part may be the long-term inflammation itself.",
          student: "Observational studies link severe psoriasis with myocardial infarction and metabolic syndrome. Shared risk factors confound the association, but chronic systemic inflammation is a plausible independent contributor, so risk factors are assessed and treated in everyone with psoriasis.",
          advanced: "Whether controlling skin inflammation with systemic or biologic treatment lowers cardiovascular events is not established by randomised outcome trials; evidence rests on observational data and surrogate markers, which are prone to confounding by indication.",
        },
        discriminate: "A randomised trial of intensive versus standard skin-directed treatment with cardiovascular events as the outcome would separate inflammation from shared risk factors.",
        limits: "Severity, treatment and lifestyle are entangled in cohort data, and event rates in young patients are low.",
        claims: ["SK-PSO-010"],
      },
    ],
  },
  sources: [S.cg153, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-PSO-010", text: "Epidermal turnover; genetic susceptibility and triggers including drugs; the IL-23 and Th17 pathway and keratinocyte hyperproliferation; plaque morphology, Auspitz sign and Koebner phenomenon; histology; nail disease; clinical subtypes; psoriatic arthritis; erythroderma and pustular psoriasis; association with cardiometabolic disease. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-PSO-001", text: "Assessment of severity, impact, arthritis and comorbidities; annual psoriatic arthritis assessment and prompt rheumatology referral; cardiovascular risk assessment in severe psoriasis; topical first line; adult trunk and limb, scalp and face, flexure and genital topical steps with time limits; narrowband UVB; criteria for conventional systemic treatment with methotrexate first, ciclosporin in set situations and acitretin as an alternative.", source: "nice-cg153", locator: "Recommendations 1.2.1.1 to 1.2.1.8, 1.2.2.1 to 1.2.2.3, 1.2.3.1, 1.2.3.2, 1.3.1.1, 1.3.1.2, 1.3.2.1 to 1.3.2.5, 1.3.3.1 to 1.3.3.4, 1.3.4.1 to 1.3.4.3, 1.4.1.1, 1.5.1.1, 1.5.2.1 to 1.5.2.6", review: "unreviewed" },
    { id: "SK-PSO-020", text: "Throat swab, scrapings and biopsy; pre-treatment screening bloods; management of erythrodermic and generalised pustular psoriasis; emollients; biologic choices. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
