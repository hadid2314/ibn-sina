import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Impetigo. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management not yet checked against UK guidance.
 */
export const impetigo: TopicPage = {
  slug: "impetigo",
  vignette: {
    text:
      "A four-year-old boy is brought from nursery with a rash around his nose and mouth for three days. It began as a small red sore beside one nostril, which blistered, burst and is now covered by a yellow-gold crust. Two more patches have appeared on his chin and one on his hand. He has a cold and keeps rubbing his nose. He is playing happily and has no fever.",
    question: "Why is the rash spreading to new places on his own skin, and what does that mean for nursery?",
    reveal:
      "Non-bullous impetigo. Bacteria, usually Staphylococcus aureus, have infected the very top layer of skin that was made sore by his runny nose. The fluid under the crusts is full of bacteria, so his fingers carry it to new sites and to other children. Because it is localised and he is well, standard UK teaching is a short course of hydrogen peroxide 1% cream (a topical antibiotic if that is unsuitable), good hand hygiene, and staying away from nursery until the lesions are crusted and healed or 48 hours after starting antibiotic treatment.",
  },
  summary: {
    beginner:
      "Impetigo is a common, catching skin infection, mostly in young children. Bacteria get into the top layer of skin through a small break, causing sores that burst and dry into golden crusts, usually around the nose and mouth. It spreads by touch. It normally clears with a cream, or with antibiotic medicine if there is a lot of it, and heals without scars.",
    student:
      "Impetigo is a contagious superficial bacterial infection of the epidermis, caused mainly by Staphylococcus aureus and less often Streptococcus pyogenes. Non-bullous impetigo (most cases) gives thin-walled vesicles or pustules that rupture to leave golden (honey-coloured) crusts, typically on the face and limbs. Bullous impetigo is always staphylococcal: exfoliative toxins split the upper epidermis, giving flaccid blisters, often in infants and in flexures. It may be primary or complicate eczema, scabies, bites or grazes. Diagnosis is clinical. Treatment by standard UK teaching: hydrogen peroxide 1% cream for localised non-bullous disease in people who are well; a topical antibiotic (fusidic acid) if that is unsuitable or the disease is more widespread; an oral antibiotic (flucloxacillin) for bullous impetigo, widespread disease or systemic illness. Exclude from school until lesions are crusted and healed or 48 hours after starting antibiotics.",
    advanced:
      "The exfoliative toxins are serine proteases that cleave desmoglein 1, the adhesion molecule of the upper epidermis; when toxin spreads through the blood in a young child or someone with renal impairment, the same mechanism gives staphylococcal scalded skin syndrome. Scarring does not occur because the split is above the basement membrane (ecthyma, a deeper ulcerating form, does scar). Post-streptococcal glomerulonephritis can follow streptococcal skin infection, but acute rheumatic fever classically follows pharyngitis. Fusidic acid resistance and Panton-Valentine leukocidin (PVL) producing or meticillin-resistant strains complicate recurrent or household disease.",
  },
  normal: {
    beginner: "The outer skin is a tough wall of flattened cells stuck firmly together. Harmless bacteria live on top of it, but cannot get in while the wall is whole and dry.",
    student:
      "The stratum corneum, tight cell adhesion by desmosomes, an acidic dry surface, antimicrobial peptides and commensal flora keep pathogens out. Staphylococcus aureus is carried in the nose and skin folds of many healthy people without disease.",
    advanced: "Desmoglein 1 is the main desmosomal cadherin of the superficial epidermis, while desmoglein 3 predominates deeper and in mucosa, which is why toxin-mediated blisters are superficial and spare the mouth.",
  },
  keyPoints: [
    "Golden crusts around the nose and mouth in a well child: non-bullous impetigo.",
    "Flaccid blisters mean bullous impetigo, which is staphylococcal toxin-mediated and needs an oral antibiotic.",
    "Localised and well: hydrogen peroxide 1% cream; widespread, bullous or unwell: oral flucloxacillin.",
    "Contagious: hand washing, own towel, and off school until crusted and healed or 48 hours after starting antibiotics.",
    "Look for the underlying skin problem: eczema, scabies, head lice, bites.",
  ],
  mechanism: [
    {
      id: "breach",
      kind: "trigger",
      label: "Bacteria meet broken skin",
      why: {
        beginner: "A graze, insect bite, scratched eczema or a nose made sore by a cold gives bacteria a way in. Crowded, warm settings like nurseries help it pass between children.",
        student: "Staphylococcus aureus (often from nasal carriage) or Streptococcus pyogenes enter through minor trauma, eczema, scabies, bites or maceration. Close contact, warmth, humidity and crowding favour spread.",
      },
      claims: ["SK-IMP-010"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Infection of the superficial epidermis",
      from: [{ id: "breach", verb: "allows", type: "causes" }],
      why: {
        beginner: "The bacteria multiply just under the dead surface layer of the skin, and pus collects there.",
        student: "Bacteria adhere and multiply beneath the stratum corneum; neutrophils form subcorneal pustules. The dermis is not involved.",
      },
      claims: ["SK-IMP-010"],
    },
    {
      id: "crust",
      kind: "sign",
      label: "Vesicles rupture into golden crusts",
      from: [{ id: "infect", verb: "produces", type: "causes" }],
      why: {
        beginner: "The thin blisters burst almost at once and the fluid dries into a yellow-gold, stuck-on crust.",
        student: "Thin-roofed vesicles and pustules rupture quickly; dried serum gives the honey-coloured crust on an erythematous base, most often around the nose and mouth.",
      },
      claims: ["SK-IMP-010"],
    },
    {
      id: "toxin",
      kind: "process",
      label: "Exfoliative toxin splits the upper epidermis",
      from: [{ id: "infect", verb: "with toxin-producing staphylococci leads to", type: "causes" }],
      predict: "The toxin cuts the protein that holds only the uppermost skin cells together. Will the blister roof be thick and tense or thin and floppy?",
      why: {
        beginner: "Some staphylococci make a toxin that unsticks the top skin cells from each other, so fluid lifts the surface into a blister.",
        student: "Exfoliative toxins cleave desmoglein 1, separating cells within the granular layer. The split is high in the epidermis, so the roof is thin.",
      },
      claims: ["SK-IMP-010"],
    },
    {
      id: "bullae",
      kind: "sign",
      label: "Flaccid blisters (bullous impetigo)",
      from: [{ id: "toxin", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "Large, floppy blisters filled with clear then cloudy fluid, which burst to leave a raw patch with a thin brown crust.",
        student: "Flaccid bullae that rupture leaving an erosion with a collarette of scale, often in infants and in flexures or the nappy area; systemic upset is commoner than in non-bullous disease.",
      },
      claims: ["SK-IMP-010"],
    },
    {
      id: "itch",
      kind: "symptom",
      label: "Itch, soreness and spread by touch",
      from: [{ id: "crust", verb: "is itchy, so scratching causes", type: "worsens" }],
      why: {
        beginner: "The sores itch. Fingers pick up the bacteria and plant them on other bits of skin and on other people.",
        student: "Autoinoculation produces satellite lesions; transmission to contacts is by direct touch and shared towels, clothing and toys.",
      },
      claims: ["SK-IMP-010"],
    },
    {
      id: "swab",
      kind: "lab",
      label: "Swab grows Staphylococcus aureus",
      from: [{ id: "infect", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A swab is not usually needed. If the infection keeps returning or does not clear, a swab shows which bacteria it is and which antibiotic works.",
        student: "Culture and sensitivities are for recurrent, widespread, treatment-resistant or outbreak cases, to detect resistance (including fusidic acid resistance and MRSA) and guide decolonisation.",
      },
      claims: ["SK-IMP-010"],
    },
    {
      id: "comps",
      kind: "complication",
      label: "Cellulitis, scalded skin syndrome, glomerulonephritis",
      from: [
        { id: "infect", verb: "can spread deeper or trigger", type: "risk" },
        { id: "toxin", verb: "if toxin reaches the blood causes", type: "risk" },
      ],
      why: {
        beginner: "Rarely the infection goes deeper, the toxin spreads through the body and makes large areas of skin peel, or a streptococcal infection inflames the kidneys a few weeks later.",
        student: "Cellulitis, lymphangitis and ecthyma by local extension; staphylococcal scalded skin syndrome from circulating exfoliative toxin in young children; post-streptococcal glomerulonephritis after streptococcal strains.",
      },
      claims: ["SK-IMP-010"],
    },
  ],
  mindMap: [
    { label: "Organisms", items: ["Staphylococcus aureus", "Streptococcus pyogenes"] },
    { label: "Types", items: ["Non-bullous (golden crusts)", "Bullous (flaccid blisters)", "Ecthyma (deep, ulcerated)"] },
    { label: "Underlying skin problem", items: ["Atopic eczema", "Scabies", "Head lice", "Insect bites", "Grazes", "Herpes simplex"] },
    { label: "Treatment", items: ["Hydrogen peroxide 1% cream", "Topical fusidic acid", "Oral flucloxacillin", "Clarithromycin if penicillin allergic"] },
    { label: "Stopping spread", items: ["Hand washing", "Own towel and flannel", "Do not scratch", "Off school until healed or 48 hours of antibiotics"] },
    { label: "Complications", items: ["Cellulitis", "Scalded skin syndrome", "Post-streptococcal glomerulonephritis", "Scarlet fever"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sores around the nose and mouth that burst and crust", node: "crust", presents: ["skin-rash-acute-and-chronic"], claims: ["SK-IMP-010"] },
      { text: "Itch and mild soreness; new patches at scratched sites", node: "itch", presents: ["pruritus"] },
      { text: "Usually well; fever and malaise suggest bullous or widespread disease or a complication", node: "comps", presents: ["fever"] },
      { text: "Other children or family members affected", node: "itch" },
    ],
    signs: [
      { text: "Golden, stuck-on crusts on a red base, face and limbs", node: "crust", presents: ["skin-lesion"] },
      { text: "Flaccid blisters and erosions with a rim of scale, flexures or nappy area", node: "bullae" },
      { text: "Underlying eczema, scabies burrows or bites", node: "breach" },
      { text: "Regional lymphadenopathy", node: "infect", presents: ["lymphadenopathy"] },
    ],
    labs: [
      { text: "Swab (when taken): Staphylococcus aureus, sometimes Streptococcus pyogenes", node: "swab" },
      { text: "Blood and protein on urinalysis weeks later suggests post-streptococcal glomerulonephritis", node: "comps" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis; no tests in a typical first episode",
        shows: {
          beginner: "Golden crusts in a well child are recognised by eye. Tests are not needed the first time.",
          student: "Diagnosis rests on appearance and distribution. Assess extent, bullae, systemic features and any underlying dermatosis.",
        },
        node: "crust",
        claims: ["SK-IMP-020"],
      },
    ],
    confirmatory: [
      { test: "Skin swab for culture and sensitivities", shows: "The organism and its resistances, when impetigo is recurrent, widespread, not responding or part of an outbreak.", node: "swab", claims: ["SK-IMP-001", "SK-IMP-020"] },
    ],
    definitive: [
      { test: "Nasal swab for staphylococcal carriage in recurrent impetigo", shows: "Carriage that may be treated with decolonisation of the patient and sometimes the household.", node: "swab", claims: ["SK-IMP-001"] },
      { test: "Urinalysis and blood pressure if oedema or dark urine follows an episode", shows: "Evidence of post-streptococcal glomerulonephritis.", node: "comps", claims: ["SK-IMP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Hygiene advice to limit spread: wash hands after touching lesions, own towel and flannel, wash bedding, avoid scratching, keep nails short", claims: ["SK-IMP-001", "SK-IMP-020"] },
      { action: "Systemically unwell infant, widespread skin tenderness or peeling, or deep infection: same-day hospital assessment", claims: ["SK-IMP-001", "SK-IMP-020"] },
    ],
    firstLine: [
      { action: "Localised non-bullous impetigo in someone who is well: consider hydrogen peroxide 1% cream two or three times a day for 5 days", claims: ["SK-IMP-001"] },
      { action: "If hydrogen peroxide is unsuitable (for example around the eyes) or has not worked: fusidic acid 2% cream three times a day for 5 days (mupirocin 2% if fusidic acid resistance is suspected or confirmed)", claims: ["SK-IMP-001"] },
    ],
    definitive: [
      { action: "Widespread non-bullous impetigo in someone who is well: a 5-day topical or oral antibiotic. Bullous impetigo, or anyone systemically unwell or at high risk of complications: oral flucloxacillin for 5 days (clarithromycin if penicillin allergic, erythromycin in pregnancy). Never combine topical and oral antibiotics", claims: ["SK-IMP-001"] },
      { action: "Treat the underlying dermatosis (eczema, scabies, head lice); stay away from school, nursery or work until lesions are crusted and healed or 48 hours after starting antibiotic treatment", claims: ["SK-IMP-020"] },
    ],
    escalation: [
      { action: "Not improving or recurrent: check adherence, send skin and nasal swabs, treat by sensitivities, consider decolonisation, and seek microbiology advice for MRSA or suspected PVL-producing strains", claims: ["SK-IMP-001", "SK-IMP-020"] },
    ],
  },
  reasoning: [
    { answer: "An intact, dry stratum corneum with tightly joined cells and commensal flora keeps pathogens on the surface." },
    { answer: "Staphylococcus aureus or Streptococcus pyogenes enters through a small breach and infects the superficial epidermis; some staphylococci add a toxin that splits it." },
    { answer: "Pustules rupture to golden crusts or flaccid blisters form; scratching spreads it; rarely deeper infection, scalded skin syndrome or glomerulonephritis follows." },
    { answer: "A well young child with golden crusted sores around the nose and mouth, sometimes with affected contacts." },
    { answer: "Herpes simplex (cold sores, eczema herpeticum), infected eczema, scabies, chickenpox, tinea, contact dermatitis, and in blistering disease burns or scalded skin syndrome." },
    { answer: "Fever with widespread tender red peeling skin in an infant, punched-out clustered erosions in a child with eczema, spreading cellulitis, or immunosuppression." },
    { answer: "Match treatment to extent: antiseptic cream when localised, topical antibiotic next, oral antibiotic when bullous, widespread or unwell; always limit spread." },
    { answer: "Bullae, extent, systemic illness, recurrence and resistance move treatment from topical to oral and prompt swabs; an underlying dermatosis must be treated or it returns." },
  ],
  twist: {
    change: "A two-year-old with atopic eczema has rapidly spreading clusters of small, uniform, punched-out erosions over her face and arms, with fever and misery, rather than golden crusts.",
    consequence: "This is eczema herpeticum (herpes simplex infection of eczematous skin), not impetigo. It is an emergency needing same-day hospital assessment and systemic aciclovir; an antiseptic cream or antibacterial alone would miss it.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why bullous impetigo produces flaccid blisters that heal without scarring.",
      prompt: "What does the toxin cut, and at what level?",
      keyPoints: ["Staphylococcal exfoliative toxin", "Cleaves desmoglein 1", "Split within the upper epidermis gives a thin roof", "Basement membrane intact, so no scar"],
      model: "Bullous impetigo is caused by Staphylococcus aureus strains producing exfoliative toxins. These proteases cleave desmoglein 1, which holds cells of the superficial epidermis together, so the skin splits within the granular layer. The blister roof is only a few cells thick, so it is flaccid and ruptures easily. Because the split is well above the basement membrane and dermis, the erosion re-epithelialises without scarring.",
      rule: "High split, thin roof, no scar.",
    },
    q2: {
      kind: "recognition",
      stem: "A five-year-old girl has three patches of golden crust on a red base beside her nostril and on her chin. She is well and afebrile.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Golden (honey-coloured) crusts", "Perioral and perinasal site", "Well child", "Non-bullous impetigo"],
      model: "Non-bullous impetigo, most often due to Staphylococcus aureus. The diagnosis is clinical.",
      answerLabel: "Non-bullous impetigo",
      rule: "Golden crust on a well child's face: impetigo.",
    },
    q3: {
      kind: "management",
      stem: "A six-year-old boy has two small patches of crusted non-bullous impetigo on his chin. He is well, has no other skin disease and this is his first episode.",
      lead: "Which treatment is most appropriate by standard UK teaching?",
      options: [
        { text: "Hydrogen peroxide 1% cream", why: "Correct. An antiseptic cream is first choice for localised non-bullous impetigo in someone who is well." },
        { text: "Oral flucloxacillin", why: "Reserved for bullous or widespread disease or systemic illness.", errorType: "sequencing" },
        { text: "Topical hydrocortisone", why: "A steroid does not treat bacterial infection.", errorType: "mechanism" },
        { text: "Topical aciclovir", why: "Treats herpes simplex, not impetigo.", errorType: "discrimination" },
        { text: "Oral co-amoxiclav", why: "Unnecessarily broad for a localised staphylococcal skin infection.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Using an antiseptic first for limited disease spares antibiotics and limits resistance.",
      rule: "Localised and well: antiseptic cream first.",
    },
    q4: {
      kind: "management",
      stem: "The mother of a child started today on topical treatment for impetigo asks when he can go back to primary school.",
      lead: "What is the most appropriate advice?",
      options: [
        { text: "When the lesions are crusted and healed, or 48 hours after starting antibiotic treatment", why: "Correct. This is the standard UK exclusion advice." },
        { text: "Immediately, as long as the lesions are covered", why: "He remains contagious early in treatment.", errorType: "knowledge" },
        { text: "After a full week of treatment in every case", why: "Longer than needed once treatment is established.", errorType: "threshold" },
        { text: "Only after a negative skin swab", why: "A swab of clearance is not required.", errorType: "application" },
        { text: "Once all family members have completed antibiotics", why: "Contacts are treated only if affected.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Exclusion limits spread during the contagious period and is paired with hygiene advice.",
      rule: "Healed, or 48 hours of antibiotics.",
    },
    q5: {
      kind: "discrimination",
      stem: "A nine-month-old girl has had flaccid blisters in the nappy area for two days. Today she is febrile and irritable, with widespread red, tender skin that wrinkles and peels with gentle rubbing. Her mouth is spared.",
      lead: "What is the most likely diagnosis?",
      safetyCritical: true,
      options: [
        { text: "Staphylococcal scalded skin syndrome", why: "Correct. Circulating exfoliative toxin causes widespread superficial peeling with mucosal sparing; she needs hospital admission." },
        { text: "Localised bullous impetigo", why: "Was the starting point, but widespread tender erythema and fever mean toxin has spread.", errorType: "threshold" },
        { text: "Toxic epidermal necrolysis", why: "Involves mucous membranes, follows a medicine, and is rare in infants.", errorType: "discrimination" },
        { text: "Nappy candidiasis", why: "Gives a red rash with satellite pustules, not fever and peeling.", errorType: "discrimination" },
        { text: "Chickenpox", why: "Gives crops of itchy vesicles at different stages, not sheet-like peeling.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "The same toxin that causes a local blister causes generalised superficial peeling when it circulates in a young child.",
      rule: "Blisters, then fever and tender peeling skin in an infant: scalded skin syndrome.",
    },
  },
  levels: {
    "Bacteria meet broken skin": { beginner: "Germs find a break in the skin" },
    "Infection of the superficial epidermis": { beginner: "The top layer of skin is infected" },
    "Vesicles rupture into golden crusts": { beginner: "Sores burst and dry into golden crusts" },
    "Exfoliative toxin splits the upper epidermis": { beginner: "A toxin unsticks the top skin cells" },
    "Flaccid blisters (bullous impetigo)": { beginner: "Large floppy blisters" },
    "Itch, soreness and spread by touch": { beginner: "Itchy sores spread by fingers" },
    "Swab grows Staphylococcus aureus": { beginner: "A swab can show which germ it is" },
    "Cellulitis, scalded skin syndrome, glomerulonephritis": { beginner: "Rare deeper or body-wide problems" },
  },
  enquiry: {
    opening: "Many healthy people carry Staphylococcus aureus in the nose all the time, yet only some develop impetigo.",
    questions: [
      {
        question: "Why does the same bacterium live harmlessly on one child and cause impetigo in another?",
        status: "emerging",
        answer: {
          beginner: "It depends on the germ, the skin and the surroundings. A break in the skin, a particularly aggressive strain, or lots of close contact can tip harmless carriage into infection.",
          student: "Disease reflects the balance of barrier integrity (eczema, trauma, maceration), bacterial load and strain virulence (adhesins, exfoliative toxins, PVL), host immunity and exposure intensity. Carriage is a risk factor for infection, but most carriers never develop disease.",
          advanced: "The skin microbiome appears to matter: some commensal staphylococci produce antimicrobial substances that inhibit Staphylococcus aureus, and their relative loss is described in atopic eczema. How far this explains individual susceptibility to impetigo, and whether restoring commensals prevents infection, is not established.",
        },
        discriminate: "If commensal protection is important, children with a given commensal profile should show lower rates of impetigo after matching for carriage, eczema and exposure.",
        limits: "Most microbiome evidence comes from atopic eczema rather than impetigo, and is largely observational.",
        claims: ["SK-IMP-010"],
      },
    ],
  },
  sources: [S.ng153, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-IMP-010", text: "Skin barrier defences; impetigo as superficial epidermal infection with Staphylococcus aureus or Streptococcus pyogenes; non-bullous and bullous forms; exfoliative toxin cleavage of desmoglein 1 and its relation to staphylococcal scalded skin syndrome; predisposing skin disease, autoinoculation and transmission; complications including cellulitis and post-streptococcal glomerulonephritis; differential diagnosis including eczema herpeticum. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-IMP-001", text: "NICE NG153: advise on hygiene; localised non-bullous impetigo in someone well: consider hydrogen peroxide 1% cream (2 to 3 times a day for 5 days), and if unsuitable (for example near the eyes) or ineffective a topical antibiotic (fusidic acid 2% three times a day for 5 days; mupirocin 2% if fusidic acid resistance); widespread non-bullous: topical or oral antibiotic; bullous, systemically unwell or high risk: oral antibiotic (flucloxacillin for 5 days; clarithromycin for penicillin allergy, erythromycin in pregnancy); do not combine topical and oral antibiotics; swab if not improving after topical or oral antibiotics; for frequent recurrence swab skin, consider a nasal swab and decolonisation; refer to hospital if cellulitis or other serious illness is suspected or if widespread in someone immunocompromised; consider specialist advice for bullous impetigo in babies aged 1 year and under.", source: "nice-ng153", locator: "Recommendations 1.1.1-1.1.16, 1.2.1 (tables 1 and 2)", review: "unreviewed" },
    { id: "SK-IMP-020", text: "No tests in a typical first episode; urinalysis and blood pressure after a possible post-streptococcal complication; exclusion from school until lesions crust or 48 hours after starting antibiotics; treating the underlying skin condition. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
