import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Scabies. Teaching draft, not clinically reviewed.
 * Fast pass: management written from general UK teaching and not yet checked against NICE.
 */
export const scabies: TopicPage = {
  slug: "scabies",
  vignette: {
    text:
      "A 21-year-old student has had an intense itch for three weeks that is worst in bed at night and after a hot shower. He has small red bumps and scratch marks on his wrists, between his fingers, around his waist and on his penis. Between two fingers there is a thin, wavy, greyish line a few millimetres long. His partner and a flatmate have both started itching.",
    question: "Why did the itch take weeks to start, and why are the people around him itching too?",
    reveal:
      "A mite that burrows into the outer layer of the skin and spreads by prolonged skin-to-skin contact. The itch is an allergic reaction to the mite and its products, which takes several weeks to develop the first time, so people are infectious before they itch. Treat him and all household and sexual contacts at the same time with permethrin cream to the whole body, repeated after a week, and wash bedding and clothes.",
  },
  summary: {
    beginner:
      "Scabies is an itchy rash caused by tiny mites that tunnel into the skin. It spreads through close skin contact, such as sharing a bed or holding hands for a long time. The itch is the body's allergic reaction to the mites and is worst at night. A cream kills the mites, and everyone in the household is treated together so it does not bounce back.",
    student:
      "Infestation with the mite Sarcoptes scabiei, spread by prolonged skin-to-skin contact (households, sexual partners, care homes). The female burrows in the stratum corneum and lays eggs; a delayed (type IV) hypersensitivity reaction to mites, eggs and faeces causes intense itch, worse at night, starting several weeks after a first infestation but within days on reinfestation. Signs: linear burrows in finger webs and on wrists, erythematous papules, excoriations, and itchy nodules on the genitals and axillae; in infants the face, scalp, palms and soles are involved. Crusted scabies in immunosuppressed or frail people: thick hyperkeratotic crusts, enormous mite numbers, highly contagious. Treatment: permethrin 5% cream to the whole body, repeated after one week; treat all close contacts simultaneously; launder bedding and clothing. Itch can persist for weeks after cure.",
    advanced:
      "Classical scabies involves only a handful of mites held in check by the immune response that also produces the symptoms; when that response fails, as in crusted scabies, mites multiply into the thousands or millions and itch may be slight. Post-treatment itch reflects residual antigen in the stratum corneum until it is shed, so it does not by itself mean failure. In settings where scabies is endemic, secondary streptococcal infection links it to glomerulonephritis.",
  },
  normal: {
    beginner: "The outer layer of skin is a tough, dead barrier that keeps germs and parasites out, and it is shed and renewed every few weeks.",
    student:
      "The stratum corneum is a continuously shed barrier. Antigens that breach it are taken up by skin dendritic cells and presented to T cells, generating a delayed hypersensitivity response over weeks on first exposure and within days thereafter.",
    advanced: "The skin immune response limits ectoparasite numbers; scratching also physically removes mites, at the cost of barrier damage.",
  },
  keyPoints: [
    "Intense itch worse at night, with itchy contacts: think scabies.",
    "Look for burrows in finger webs, wrists and on the genitals.",
    "Itch starts weeks after first infestation, so contacts are treated even if they have no symptoms.",
    "Permethrin 5% cream to the whole body, repeated after a week; treat everyone on the same day.",
    "Crusted scabies is highly contagious: isolate, use oral ivermectin with topical treatment, and manage the outbreak.",
  ],
  mechanism: [
    {
      id: "contact",
      kind: "trigger",
      label: "Prolonged skin-to-skin contact with an infested person",
      why: {
        beginner: "The mite crawls from one person's skin to another during long, close contact. A brief handshake is not enough.",
        student: "Transmission needs sustained contact: bed partners, households, carers and residents in care homes. Spread from bedding and clothing matters mainly in crusted scabies.",
      },
      claims: ["SK-SCA-010"],
    },
    {
      id: "burrow",
      kind: "process",
      label: "Female mite burrows and lays eggs",
      from: [{ id: "contact", verb: "transfers a mite, which", type: "causes" }],
      why: {
        beginner: "The female digs a tiny tunnel in the top layer of skin and lays eggs along it. The eggs hatch and the cycle repeats.",
        student: "She tunnels in the stratum corneum, laying a few eggs daily; larvae hatch and mature on the skin over about two weeks.",
      },
      claims: ["SK-SCA-010"],
    },
    {
      id: "sign",
      kind: "sign",
      label: "Burrows in finger webs, wrists and genitals",
      from: [{ id: "burrow", verb: "is visible as", type: "reveals" }],
      why: "A fine, wavy, grey or skin-coloured line a few millimetres long with the mite at one end. Sites with thin stratum corneum and few hair follicles are favoured.",
      claims: ["SK-SCA-010"],
    },
    {
      id: "allergy",
      kind: "process",
      label: "Delayed hypersensitivity to mite, eggs and faeces",
      from: [{ id: "burrow", verb: "antigens provoke", type: "causes" }],
      predict: "Sensitisation takes time. Would a person infested for the first time itch on day two?",
      why: {
        beginner: "The body becomes allergic to the mite and its droppings. The first time, this takes several weeks; the second time the body remembers and reacts within days.",
        student: "Type IV, T cell-mediated hypersensitivity. Asymptomatic incubation of several weeks in a first infestation; one to a few days on reinfestation.",
      },
      claims: ["SK-SCA-010"],
    },
    {
      id: "itch",
      kind: "symptom",
      label: "Intense itch, worse at night",
      from: [{ id: "allergy", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "The allergic reaction causes a widespread itch, far beyond the few tunnels, that is worst when warm in bed.",
        student: "Generalised pruritus with papules, excoriations and, on the genitals and axillae, persistent nodules. The rash is more extensive than the distribution of mites.",
      },
      claims: ["SK-SCA-010"],
    },
    {
      id: "micro",
      kind: "lab",
      label: "Mites, eggs or faeces on dermoscopy or microscopy",
      from: [{ id: "burrow", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A magnifier or a scraping looked at under a microscope can show the mite or its eggs.",
        student: "Dermoscopy shows a dark triangular structure (the mite's head) at the end of a burrow; microscopy of scrapings shows mites, eggs or faecal pellets. A negative result does not exclude scabies.",
      },
      claims: ["SK-SCA-010"],
    },
    {
      id: "infection",
      kind: "complication",
      label: "Secondary bacterial infection",
      from: [{ id: "itch", verb: "scratching breaks the skin, allowing", type: "risk" }],
      why: {
        beginner: "Scratching opens the skin and bacteria get in, causing crusted, weeping sores.",
        student: "Impetigo and cellulitis from Staphylococcus aureus and Streptococcus pyogenes; streptococcal infection can be followed by glomerulonephritis.",
      },
      claims: ["SK-SCA-010"],
    },
    {
      id: "crusted",
      kind: "complication",
      label: "Crusted scabies and outbreaks",
      from: [{ id: "burrow", verb: "unchecked by immunity multiplies into", type: "risk" }],
      why: {
        beginner: "In people with weak immunity the mites multiply into huge numbers under thick crusts. It spreads very easily to carers and other residents.",
        student: "Immunosuppression, frailty, learning disability or reduced sensation allow hyperinfestation with thick crusts on hands, feet and scalp; itch may be mild. It seeds institutional outbreaks.",
      },
      claims: ["SK-SCA-010"],
    },
  ],
  mindMap: [
    { label: "Sites", items: ["Finger webs", "Wrists", "Elbows", "Axillae", "Waist", "Genitals", "Nipples", "Infants: palms, soles, scalp"] },
    { label: "Lesions", items: ["Burrows", "Papules", "Excoriations", "Nodules", "Crusts"] },
    { label: "At risk", items: ["Households", "Sexual partners", "Care homes", "Overcrowding", "Immunosuppression"] },
    { label: "Treatment", items: ["Permethrin 5%", "Oral ivermectin", "Treat contacts", "Launder bedding"] },
    { label: "Mimics", items: ["Eczema", "Urticaria", "Insect bites", "Dermatitis herpetiformis", "Pruritus of systemic disease"] },
  ],
  presentation: {
    symptoms: [
      { text: "Intense itch, worse at night and after bathing", node: "itch", presents: ["pruritus"] },
      { text: "Close contacts who are also itching", node: "contact" },
      { text: "Rash on hands, wrists, waist and genitals", node: "itch", presents: ["skin-rash-acute-and-chronic"] },
    ],
    signs: [
      { text: "Linear burrows in finger webs and on the flexor wrists", node: "sign" },
      { text: "Papules, excoriations and itchy nodules on penis, scrotum or axillae", node: "itch" },
      { text: "Honey-coloured crusts or pustules from secondary infection", node: "infection" },
      { text: "Thick, grey, scaly crusts on hands and feet in a frail or immunosuppressed person", node: "crusted" },
    ],
    labs: [{ text: "Mite, eggs or faecal pellets seen on dermoscopy or in skin scrapings", node: "micro" }],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis: history of nocturnal itch and itchy contacts, search for burrows",
        shows: {
          beginner: "The story and the tiny tunnels in the skin are usually enough.",
          student: "Typical distribution with burrows is diagnostic; treatment is started on clinical grounds.",
        },
        node: "sign",
        claims: ["SK-SCA-001"],
      },
    ],
    confirmatory: [
      { test: "Dermoscopy, or the ink test on a suspected burrow", shows: "The mite at the end of a burrow; ink rubbed over the skin and wiped off tracks into the burrow.", node: "micro", claims: ["SK-SCA-020"] },
    ],
    definitive: [
      { test: "Microscopy of skin scrapings", shows: "Mites, eggs or faecal pellets. Useful in atypical or crusted disease and in outbreaks; sensitivity is low in classical scabies.", node: "micro", claims: ["SK-SCA-001", "SK-SCA-020"] },
      { test: "Sexual health screen when sexually acquired; consider testing for immunosuppression in crusted scabies", shows: "Coexisting sexually transmitted infection, or an underlying cause such as HIV.", node: "crusted", claims: ["SK-SCA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Crusted scabies: isolate with contact precautions, inform infection prevention and the health protection team, and seek specialist advice the same day", claims: ["SK-SCA-001", "SK-SCA-020"] },
    ],
    firstLine: [
      { action: "Permethrin 5% cream to the whole body, including between fingers and toes, under nails and the genitals, left on for the advised period (8 to 12 hours), washed off, and repeated after one week", claims: ["SK-SCA-001", "SK-SCA-020"] },
      { action: "Treat all household members and close contacts and sexual partners from the past month on the same day, whether or not they itch", claims: ["SK-SCA-001"] },
      { action: "Machine wash bedding, clothing and towels at 60°C or above and dry in a hot dryer (or dry-clean), or seal items in a plastic bag for at least 72 hours", claims: ["SK-SCA-001"] },
    ],
    definitive: [
      { action: "Oral ivermectin 200 micrograms/kg, repeated after 7 days, is an equally effective licensed alternative to permethrin; consider it first in eczema or other skin conditions", claims: ["SK-SCA-001"] },
      { action: "Explain that itch can continue for up to 4 weeks after successful treatment; crotamiton 10% cream (or hydrocortisone 1% once mites are eradicated) and a sedating antihistamine at night may help; retreat if symptoms persist beyond 2 to 4 weeks or new burrows appear", claims: ["SK-SCA-001"] },
      { action: "Treat secondary bacterial infection", claims: ["SK-SCA-001"] },
    ],
    escalation: [
      { action: "Oral ivermectin for crusted scabies (with topical treatment), with topical treatment for suspected resistance after retreatment, or in outbreaks, with dermatology advice", claims: ["SK-SCA-001", "SK-SCA-020"] },
      { action: "Care home or ward outbreak: coordinated treatment of residents and staff with the health protection team", claims: ["SK-SCA-020"] },
    ],
  },
  reasoning: [
    { answer: "The stratum corneum is a barrier that is constantly shed; skin immunity limits parasites and takes weeks to mount a first response." },
    { answer: "A mite transferred by prolonged contact burrows into the stratum corneum and lays eggs." },
    { answer: "Delayed hypersensitivity to mite products causes widespread itch and rash; scratching leads to bacterial infection, and failed immunity to crusted scabies." },
    { answer: "Severe itch worse at night with burrows in finger webs, wrists and genitals, and itching contacts." },
    { answer: "Atopic eczema, contact dermatitis, urticaria, insect bites, dermatitis herpetiformis, lichen planus, and generalised itch from liver, renal, thyroid or haematological disease." },
    { answer: "Crusted scabies, institutional outbreaks, and extensive secondary infection with systemic illness." },
    { answer: "Kill the mites on the person and on every close contact at the same time, deal with fabrics, and treat the itch and any infection separately." },
    { answer: "Infants (different sites, specialist dosing), immunosuppression or crusting, institutional settings, and symptoms continuing after treatment (reinfestation, poor application or post-scabetic itch)." },
  ],
  twist: {
    change: "Four weeks after two correctly applied treatments, the student still itches, though less, and no new burrows or lesions have appeared. His contacts were all treated and are well.",
    consequence: "This is most likely post-scabetic itch, a continuing reaction to dead mite material, rather than treatment failure. Symptomatic treatment and reassurance are appropriate; new burrows or untreated contacts would suggest reinfestation and prompt retreatment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person newly infested with scabies has no symptoms for several weeks, yet can pass it on.",
      prompt: "What causes the itch?",
      keyPoints: ["Mites burrow and reproduce from the start", "Itch is delayed (type IV) hypersensitivity", "Sensitisation takes weeks on first exposure", "Asymptomatic but infectious, so contacts are treated"],
      model: "Mites burrow and lay eggs from the first day, so the person is infectious. The itch is not caused by the burrowing but by a delayed T cell-mediated hypersensitivity to the mite, eggs and faeces, which takes several weeks to develop on first exposure. Contacts may therefore be infested without symptoms and must all be treated.",
      rule: "The itch is allergy, not the mite's bite.",
    },
    q2: {
      kind: "recognition",
      stem: "An 86-year-old care home resident with dementia has thick, greyish, scaly crusts over both hands and elbows with little itch. Three carers have developed an itchy rash on their forearms.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Frail or immunosuppressed person", "Thick hyperkeratotic crusts", "Little itch", "Contacts itching: highly contagious"],
      model: "Crusted scabies. Hyperinfestation in a frail person produces crusts teeming with mites and has started an outbreak among carers.",
      answerLabel: "Crusted scabies",
      rule: "Crusts plus itchy carers.",
    },
    q3: {
      kind: "management",
      stem: "A woman is diagnosed with scabies. She lives with her husband and two teenage children, none of whom has any symptoms.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Permethrin cream for her and all household members on the same day, repeated after a week", why: "Correct. Asymptomatic contacts may be incubating and would reinfest her." },
        { text: "Permethrin cream for her only", why: "Untreated contacts are the commonest reason for recurrence.", errorType: "application" },
        { text: "Treat family members only if they start to itch", why: "Itch is delayed by weeks, during which they are infectious.", errorType: "mechanism" },
        { text: "Potent topical corticosteroid", why: "Suppresses the rash without killing mites and may promote crusting.", errorType: "knowledge" },
        { text: "A single application to the hands and wrists", why: "The whole body must be treated and the application repeated.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Whole-body treatment for the index case and every close contact at the same time, with a second application a week later.",
      rule: "Treat the household, not the patient.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 30-year-old has a very itchy rash. Which feature most strongly favours scabies over atopic eczema?",
      lead: "Choose one.",
      options: [
        { text: "Burrows in the finger webs with itchy nodules on the scrotum", why: "Correct. Burrows are pathognomonic and genital nodules are characteristic." },
        { text: "Dry skin with lichenified patches behind the knees", why: "Typical of chronic eczema.", errorType: "discrimination" },
        { text: "A history of asthma", why: "Atopy points to eczema.", errorType: "knowledge" },
        { text: "Onset in early childhood with relapses each winter", why: "A chronic relapsing course suggests eczema.", errorType: "reading" },
        { text: "Improvement with emollients", why: "Non-specific, and more typical of eczema.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "New severe itch in an adult without previous skin disease, affected contacts, and burrows at typical sites point to scabies.",
      rule: "Find the burrow.",
    },
    q5: {
      kind: "management",
      stem: "A man with advanced HIV has crusted scabies confirmed on skin scrapings.",
      lead: "Which treatment approach is most appropriate?",
      options: [
        { text: "Oral ivermectin with topical permethrin, with isolation and contact tracing", why: "Correct. Topical treatment alone penetrates crusts poorly." },
        { text: "A single application of permethrin", why: "Insufficient for the mite burden in crusted disease.", errorType: "threshold" },
        { text: "Oral antihistamine alone", why: "Treats itch, not infestation.", errorType: "application" },
        { text: "Oral flucloxacillin alone", why: "Treats secondary infection only.", errorType: "discrimination" },
        { text: "Topical clobetasol", why: "Immunosuppression worsens hyperinfestation.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Crusted scabies needs combined oral and repeated topical treatment under specialist guidance, with infection control measures.",
      rule: "Crusted: oral plus topical, and isolate.",
    },
  },
  levels: {
    "Prolonged skin-to-skin contact with an infested person": { beginner: "Long, close skin contact" },
    "Female mite burrows and lays eggs": { beginner: "A mite tunnels in and lays eggs" },
    "Burrows in finger webs, wrists and genitals": { beginner: "Tiny wavy lines in the skin" },
    "Delayed hypersensitivity to mite, eggs and faeces": { beginner: "The body becomes allergic to the mite" },
    "Intense itch, worse at night": { beginner: "Fierce itch at night" },
    "Mites, eggs or faeces on dermoscopy or microscopy": { beginner: "The mite seen under magnification" },
    "Secondary bacterial infection": { beginner: "Scratched skin gets infected" },
    "Crusted scabies and outbreaks": { beginner: "Huge mite numbers and spread to others" },
  },
  enquiry: {
    opening: "Scabies outbreaks keep recurring even though an effective cream has been available for decades.",
    questions: [
      {
        question: "Are scabies mites becoming resistant to permethrin, or is treatment failing for other reasons?",
        status: "debated",
        answer: {
          beginner: "Some doctors report the cream working less well than it used to. It is not yet clear whether the mites have changed or whether the cream is often not put on thoroughly enough or contacts are missed.",
          student: "Apparent failure is commonly explained by incomplete application, missing the second dose, untreated contacts, reinfestation, or post-scabetic itch mistaken for active disease. Reduced mite susceptibility to permethrin has been reported in some countries and is under study.",
          advanced: "Resistance mechanisms described in other arthropods, such as target-site mutations in sodium channels and increased detoxification, have been investigated in scabies mites, but the clinical contribution relative to adherence and reinfestation is not established, partly because the mite cannot easily be cultured for susceptibility testing.",
        },
        discriminate: "Directly observed, correctly applied treatment of the person and all contacts, followed by a search for live mites, separates true resistance from application failure and reinfestation.",
        limits: "There is no routine laboratory test of mite drug susceptibility, and surveillance data are limited.",
        claims: ["SK-SCA-010"],
      },
    ],
  },
  sources: [S.cksScabies, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-SCA-010", text: "Sarcoptes scabiei life cycle and transmission; delayed hypersensitivity and the interval before symptoms; burrows, papules and nodules and their distribution, including in infants; dermoscopy and microscopy findings; secondary bacterial infection; crusted scabies; post-scabetic itch; the question of permethrin resistance. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-SCA-001", text: "Diagnosis is usually from history and examination, with skin scraping microscopy to confirm. Treat the person and all household members, sexual partners from the past month and close contacts, even without symptoms, with permethrin 5% cream or oral ivermectin 200 micrograms/kg repeated after 7 days (similar effectiveness, both licensed; consider ivermectin in eczema). Decontaminate bedding, clothing and towels at 60°C or above with hot drying, dry-cleaning, or sealing in a bag for at least 72 hours. Itch may last up to 4 weeks; crotamiton or, once mites are eradicated, hydrocortisone 1%, and a sedating antihistamine at night; retreat if symptoms persist beyond 2 to 4 weeks or new burrows appear. Suspected crusted scabies: dermatology advice, possible admission with isolation and barrier nursing, topical treatment plus oral ivermectin, and investigation for immunodeficiency. Seek specialist advice under 2 months.", source: "nice-cks-scabies", locator: "CKS Scabies: Summary; Scenario: Management of scabies", review: "unreviewed" },
    { id: "SK-SCA-020", text: "Dermoscopy and the ink test; sexual health screen; health protection team for crusted scabies and outbreaks; permethrin application time of 8 to 12 hours and repeat after one week. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
