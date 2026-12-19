import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Contact dermatitis (irritant and allergic). Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management not yet checked against guidance.
 */
export const contactDermatitis: TopicPage = {
  slug: "contact-dermatitis",
  vignette: {
    text:
      "A 24-year-old hairdresser has had sore, dry, cracked skin on the backs of both hands and in the finger webs for three months. It improves when she is on holiday and flares within days of returning to work. Recently she has also developed an itchy, blistering rash on her wrists where her gloves end, and itchy earlobes when she wears cheap earrings.",
    question: "Why are there two patterns of rash, and what does the timing tell you?",
    reveal:
      "Contact dermatitis, with both irritant and allergic components. Repeated wet work and shampoo strip the skin barrier and damage it directly (irritant). The itchy, vesicular rash at sites of contact with specific substances, appearing a day or two after exposure, is a delayed (type IV) allergic reaction: nickel in the earrings and probably a hair dye or rubber chemical at work. Improvement away from work points to an occupational cause. Avoid the triggers, protect the hands, use emollients and a topical corticosteroid, and refer for patch testing.",
  },
  summary: {
    beginner:
      "Contact dermatitis is a skin rash caused by something touching the skin. Most often a substance such as soap, water or a chemical wears down the skin's protective layer (irritant type). Less often the immune system becomes allergic to a particular substance such as nickel or perfume (allergic type). The skin becomes red, itchy, dry and cracked where the contact happened. Finding and avoiding the cause is the cure.",
    student:
      "Eczematous inflammation caused by an external agent. Irritant contact dermatitis (about four in five cases) is direct, non-immune damage to the epidermal barrier by water, detergents, solvents or friction; it can affect anyone, needs no prior sensitisation, and causes burning, dryness and fissuring, typically on the hands. Allergic contact dermatitis is a type IV (delayed, T-cell mediated) hypersensitivity to a hapten such as nickel, fragrance, preservatives, hair dye (paraphenylenediamine), rubber accelerators or topical medicines; it needs sensitisation, appears 24 to 72 hours after re-exposure, is very itchy and may spread beyond the contact site. Diagnosis is clinical, guided by distribution and exposure history; patch testing identifies allergens. Management: avoidance, soap substitutes and emollients, topical corticosteroids, and occupational advice.",
    advanced:
      "The two forms overlap: irritant damage increases hapten penetration and supplies the innate 'danger' signals needed for sensitisation, so wet-work irritant dermatitis often precedes allergy. Atopic dermatitis (including filaggrin loss-of-function) raises the risk of irritant dermatitis. Patch tests detect type IV allergy only; they do not diagnose irritant dermatitis or type I reactions such as latex contact urticaria, and a positive result must be judged for relevance to the patient's exposures.",
  },
  normal: {
    beginner: "The outer layer of skin is like a brick wall with oily mortar. It keeps water in and chemicals out.",
    student:
      "The stratum corneum (corneocytes in a lipid matrix) limits water loss and penetration of chemicals. Langerhans and dermal dendritic cells sample antigens that cross it and present them to T cells in regional lymph nodes.",
    advanced: "Most contact allergens are small, reactive molecules (haptens) that are not immunogenic until they bind self proteins in the skin.",
  },
  keyPoints: [
    "Irritant: direct barrier damage, anyone, burning and fissuring, usually hands.",
    "Allergic: type IV hypersensitivity, needs sensitisation, itchy, delayed 24 to 72 hours.",
    "The distribution maps the exposure: earlobes, wrist, waistband, eyelids, hands.",
    "Ask about work: does it improve on days off and holidays?",
    "Patch testing identifies allergens; avoidance is the treatment.",
  ],
  mechanism: [
    {
      id: "exposure",
      kind: "trigger",
      label: "Skin contact with an irritant or a sensitising chemical",
      why: {
        beginner: "Wet work, soaps and solvents, or substances such as nickel, perfume and hair dye, touch the skin again and again.",
        student: "Risk rises with wet work (hairdressing, catering, healthcare, cleaning), atopic dermatitis and occlusion under gloves.",
      },
      claims: ["SK-CD-010"],
    },
    {
      id: "barrier",
      kind: "process",
      label: "Irritant strips lipids and damages keratinocytes",
      from: [{ id: "exposure", verb: "repeatedly", type: "causes" }],
      why: {
        beginner: "Soap and water wash away the skin's natural oils, and the cells underneath are injured.",
        student: "Direct, dose-dependent, non-immune injury: loss of barrier lipids, increased water loss and keratinocyte release of IL-1 and TNF. No sensitisation is needed.",
      },
      claims: ["SK-CD-010"],
    },
    {
      id: "sensitise",
      kind: "process",
      label: "Hapten sensitises T cells (first exposures)",
      from: [
        { id: "exposure", verb: "in some people", type: "causes" },
        { id: "barrier", verb: "lets more allergen through, promoting", type: "worsens" },
      ],
      why: {
        beginner: "In some people the immune system learns to treat a harmless chemical as an enemy. This takes at least a week or two and causes no rash at first.",
        student: "The hapten binds skin proteins, is taken up by Langerhans cells and presented in the draining node, generating hapten-specific memory T cells. Sensitisation is usually lifelong.",
      },
      claims: ["SK-CD-010"],
    },
    {
      id: "elicit",
      kind: "process",
      label: "Re-exposure: delayed T-cell (type IV) reaction",
      from: [{ id: "sensitise", verb: "on later contact produces", type: "causes" }],
      predict: "Memory T cells have to travel to the skin and recruit other cells. How soon after contact will the rash appear?",
      why: {
        beginner: "The next time the substance touches the skin, immune cells attack that patch. It takes a day or two to show.",
        student: "Memory T cells release interferon-gamma and other cytokines and kill keratinocytes; the reaction peaks at 24 to 72 hours.",
      },
      claims: ["SK-CD-010"],
    },
    {
      id: "eczema",
      kind: "process",
      label: "Epidermal inflammation and oedema (spongiosis)",
      from: [
        { id: "barrier", verb: "causes", type: "causes" },
        { id: "elicit", verb: "causes", type: "causes" },
      ],
      why: "Both routes end in the same eczematous tissue reaction: fluid between keratinocytes, a lymphocytic infiltrate and, if it persists, epidermal thickening.",
      claims: ["SK-CD-010"],
    },
    {
      id: "rash",
      kind: "sign",
      label: "Erythema, vesicles, scale and fissures at the contact site",
      from: [{ id: "eczema", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "The skin is red, may blister and weep, then becomes dry, scaly and cracked, in the shape of whatever touched it.",
        student: "Acute: erythema, vesicles and weeping. Chronic: dryness, scale, lichenification and fissures. Irritant rashes stay confined to the contact area; allergic rashes may spread beyond it.",
      },
      claims: ["SK-CD-010"],
    },
    {
      id: "itch",
      kind: "symptom",
      label: "Itch (allergic) or burning and soreness (irritant)",
      from: [{ id: "eczema", verb: "is felt as", type: "causes" }],
      why: "Itch dominates in allergic disease; stinging, burning and pain from fissures dominate in irritant disease.",
      claims: ["SK-CD-010"],
    },
    {
      id: "patch",
      kind: "lab",
      label: "Positive patch test to the relevant allergen",
      from: [{ id: "sensitise", verb: "is revealed by", type: "reveals" }],
      why: {
        beginner: "Small amounts of common allergens are taped to the back; a red, raised patch a few days later shows an allergy.",
        student: "Allergens are applied under occlusion for 48 hours and read at removal and again around 96 hours. Negative in purely irritant dermatitis.",
      },
      claims: ["SK-CD-010"],
    },
    {
      id: "chronic",
      kind: "complication",
      label: "Chronic hand dermatitis, infection and loss of work",
      from: [{ id: "eczema", verb: "if exposure continues leads to", type: "risk" }],
      why: "Broken skin becomes secondarily infected (often Staphylococcus aureus), lichenifies and may force a change of occupation.",
      claims: ["SK-CD-010"],
    },
  ],
  mindMap: [
    { label: "Irritants", items: ["Water and wet work", "Soaps and detergents", "Solvents", "Acids and alkalis", "Friction", "Urine and faeces (nappy area)"] },
    { label: "Allergens", items: ["Nickel", "Fragrance", "Preservatives", "Hair dye (paraphenylenediamine)", "Rubber accelerators", "Chromate in cement", "Topical medicines", "Plants"] },
    { label: "Site clues", items: ["Earlobes and wrist: metal", "Eyelids: cosmetics, nail varnish", "Hands: work", "Scalp margin: hair dye", "Feet: shoe rubber or leather"] },
    { label: "Treatment", items: ["Avoidance", "Soap substitute", "Emollients", "Topical corticosteroid", "Gloves with cotton liners", "Patch testing"] },
    { label: "Differentials", items: ["Atopic dermatitis", "Psoriasis", "Tinea", "Scabies", "Pompholyx", "Cellulitis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Itchy rash where a substance touched the skin, a day or more after contact", node: "itch", presents: ["pruritus", "skin-rash-acute-and-chronic"] },
      { text: "Sore, burning, dry and cracked hands that improve away from work", node: "barrier" },
      { text: "Rash after jewellery, cosmetics, hair dye, plasters or a new cream", node: "elicit", presents: ["allergy-allergic-reaction"] },
    ],
    signs: [
      { text: "Erythema, vesicles and weeping (acute) or scale, lichenification and fissures (chronic)", node: "rash" },
      { text: "Sharp cut-off, linear streaks or a shape that matches the object", node: "rash" },
      { text: "Finger webs and backs of hands in irritant disease; eyelids, earlobes, neck and wrists in allergic disease", node: "exposure" },
      { text: "Crusting, pustules or golden exudate suggesting secondary infection", node: "chronic" },
    ],
    labs: [
      { text: "Patch tests positive in allergic, negative in irritant dermatitis", node: "patch" },
      { text: "Skin scrapings negative for fungus (to exclude tinea)", node: "rash" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Exposure history and examination of the distribution",
        shows: {
          beginner: "Where the rash is and what the person handles at work and at home usually reveal the cause.",
          student: "Ask about occupation, hobbies, cosmetics, jewellery, gloves, topical medicines, timing after contact and change on days off. Diagnosis is clinical.",
        },
        node: "exposure",
        claims: ["SK-CD-001"],
      },
    ],
    confirmatory: [
      {
        test: "Patch testing (dermatology)",
        shows: "Identifies the allergen in suspected allergic contact dermatitis, in persistent or occupational hand dermatitis and when eczema does not respond to treatment.",
        node: "patch",
        claims: ["SK-CD-001"],
      },
    ],
    definitive: [
      { test: "Skin scrapings for mycology, bacterial swab, or skin biopsy when the diagnosis is uncertain", shows: "Excludes tinea, infection and psoriasis; histology shows spongiotic dermatitis but cannot separate irritant from allergic.", node: "eczema", claims: ["SK-CD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Identify and stop contact with the suspected irritant or allergen", claims: ["SK-CD-001"] },
      { action: "Severe acute blistering or facial reaction (for example to hair dye): a potent topical corticosteroid or a short oral corticosteroid course, and check for airway or systemic involvement", claims: ["SK-CD-020"] },
    ],
    firstLine: [
      { action: "Soap substitute and frequent emollients to restore the barrier", claims: ["SK-CD-001"] },
      { action: "Topical corticosteroid matched in potency to site and severity (potent for hands, mild for face and flexures) until settled", claims: ["SK-CD-001", "SK-CD-020"] },
      { action: "Hand protection: appropriate gloves with cotton liners for wet work, dried hands, and reduced wet-work time", claims: ["SK-CD-020"] },
    ],
    definitive: [
      { action: "Refer for patch testing, then give written advice on avoiding each relevant allergen and where it is found", claims: ["SK-CD-001", "SK-CD-020"] },
      { action: "Occupational health involvement and workplace changes; occupational dermatitis is reportable by the employer", claims: ["SK-CD-001", "SK-CD-020"] },
    ],
    escalation: [
      { action: "Chronic hand dermatitis not controlled by avoidance and topical treatment: dermatology for topical calcineurin inhibitors, phototherapy or systemic treatment such as alitretinoin", claims: ["SK-CD-001", "SK-CD-020"] },
      { action: "Treat secondary bacterial infection", claims: ["SK-CD-001"] },
    ],
  },
  reasoning: [
    { answer: "The stratum corneum keeps water in and chemicals out; skin dendritic cells survey what crosses it." },
    { answer: "Irritants damage the barrier directly; in sensitised people a hapten triggers a delayed T-cell reaction." },
    { answer: "Both produce eczematous inflammation, which with continued exposure becomes chronic, fissured and prone to infection." },
    { answer: "An itchy or sore eczematous rash whose site and shape match an exposure and whose timing follows it." },
    { answer: "Atopic dermatitis, psoriasis, tinea, scabies, pompholyx, seborrhoeic dermatitis and cellulitis." },
    { answer: "Severe facial swelling after hair dye, widespread blistering, secondary infection, and rashes threatening a person's livelihood need prompt action." },
    { answer: "Remove the cause, repair the barrier with emollients, calm inflammation with a topical corticosteroid and prove allergy by patch testing." },
    { answer: "An occupational pattern, failure to respond, or unusual sites such as the eyelids prompt referral for patch testing and workplace assessment." },
  ],
  twist: {
    change: "Instead of a rash developing over a day or two, a nurse's hands itch and come up in weals within minutes of putting on latex gloves, and she feels wheezy.",
    consequence: "This is immediate (type I, IgE-mediated) latex allergy, not contact dermatitis. Patch tests will not detect it; she needs latex avoidance, assessment for specific IgE or skin prick testing, and a plan for anaphylaxis.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a nickel-allergic person develops a rash under a watch buckle one to two days after wearing it, but had no reaction the first few times.",
      prompt: "Separate sensitisation from elicitation.",
      keyPoints: ["Nickel acts as a hapten binding skin proteins", "First exposures sensitise: dendritic cells prime T cells in the node", "Re-exposure activates memory T cells", "Cell recruitment takes 24 to 72 hours (type IV)"],
      model: "Nickel ions bind skin proteins and are presented by Langerhans cells to naive T cells in the lymph node, producing memory T cells without a rash. On later contact these cells are recruited to the skin, release cytokines and damage keratinocytes, giving eczema that peaks one to three days later.",
      rule: "No rash on first contact; delayed rash on re-exposure.",
    },
    q2: {
      kind: "recognition",
      stem: "A kitchen porter has dry, red, fissured skin on the backs of his hands and finger webs. It burns rather than itches, started within weeks of the job and patch tests are negative.",
      prompt: "Which type of contact dermatitis is this, and why?",
      keyPoints: ["Wet work and detergents", "Burning and fissuring more than itch", "Confined to the exposed area", "Negative patch tests"],
      model: "Irritant contact dermatitis: cumulative barrier damage from water and detergents, with no immune sensitisation, so patch tests are negative.",
      answerLabel: "Irritant contact dermatitis",
      rule: "Wet work, sore webs, negative patches: irritant.",
    },
    q3: {
      kind: "investigation",
      stem: "A 35-year-old beautician has six months of itchy eczema on her eyelids and fingertips that has not settled with emollients and topical corticosteroid.",
      lead: "Which investigation is most likely to identify the cause?",
      options: [
        { text: "Patch testing", why: "Correct. It detects delayed (type IV) contact allergy, for example to acrylates or fragrance." },
        { text: "Skin prick testing", why: "Tests immediate IgE-mediated allergy, not delayed contact allergy.", errorType: "mechanism" },
        { text: "Total serum IgE", why: "Non-specific and unrelated to type IV reactions.", errorType: "knowledge" },
        { text: "Skin biopsy", why: "Shows spongiotic dermatitis but not the allergen.", errorType: "application" },
        { text: "Antinuclear antibody", why: "No features of connective tissue disease.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Persistent eczema at contact sites, especially eyelids and hands, is an indication for patch testing.",
      rule: "Patch for type IV, prick for type I.",
    },
    q4: {
      kind: "discrimination",
      stem: "Which feature most favours allergic over irritant contact dermatitis?",
      lead: "Choose one.",
      options: [
        { text: "Rash appearing two days after contact and spreading beyond the contact site", why: "Correct. Delayed onset and spread reflect a T-cell response." },
        { text: "Onset within minutes of exposure to a strong alkali", why: "Immediate chemical injury is irritant.", errorType: "mechanism" },
        { text: "Burning and stinging more than itch", why: "Typical of irritant disease.", errorType: "discrimination" },
        { text: "Affecting most workers doing the same wet work", why: "Irritant reactions are dose-dependent and can affect anyone.", errorType: "discrimination" },
        { text: "Occurring on first ever exposure to the substance", why: "Allergy needs prior sensitisation.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Allergic contact dermatitis needs sensitisation, is delayed, itchy and can extend beyond the area of contact.",
      rule: "Delayed, itchy and spreading: allergic.",
    },
    q5: {
      kind: "management",
      stem: "A cleaner has mild irritant hand dermatitis.",
      lead: "Which is the most important element of management?",
      options: [
        { text: "Reduce wet work and irritant contact, with gloves, soap substitutes and regular emollients", why: "Correct. Removing the cause and restoring the barrier are the treatment." },
        { text: "Oral antihistamine alone", why: "Does not treat barrier damage.", errorType: "mechanism" },
        { text: "Long-term oral prednisolone", why: "Harms outweigh benefit and the cause persists.", errorType: "application" },
        { text: "Oral flucloxacillin", why: "Only if secondarily infected.", errorType: "discrimination" },
        { text: "Topical antifungal cream", why: "This is not tinea.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Topical corticosteroids help flares, but without avoidance and emollients the dermatitis recurs.",
      rule: "Avoid, protect, moisturise.",
    },
  },
  levels: {
    "Skin contact with an irritant or a sensitising chemical": { beginner: "Something harsh or allergy-causing touches the skin" },
    "Irritant strips lipids and damages keratinocytes": { beginner: "The skin's oily barrier is worn away" },
    "Hapten sensitises T cells (first exposures)": { beginner: "The immune system learns to react" },
    "Re-exposure: delayed T-cell (type IV) reaction": { beginner: "Next contact sets off a delayed attack" },
    "Epidermal inflammation and oedema (spongiosis)": { beginner: "The outer skin becomes inflamed" },
    "Erythema, vesicles, scale and fissures at the contact site": { beginner: "Red, blistered, dry or cracked skin where it touched" },
    "Itch (allergic) or burning and soreness (irritant)": { beginner: "Itching or burning" },
    "Positive patch test to the relevant allergen": { beginner: "A patch test finds the culprit" },
    "Chronic hand dermatitis, infection and loss of work": { beginner: "Long-lasting, infected or disabling rash" },
  },
  enquiry: {
    opening: "Millions of people wear nickel against their skin, but only some become allergic to it.",
    questions: [
      {
        question: "Why does one person become sensitised to a contact allergen while another, with the same exposure, never does?",
        status: "emerging",
        answer: {
          beginner: "It depends partly on how much gets through the skin and partly on how each person's immune system responds. Damaged skin lets more in.",
          student: "Sensitisation depends on the dose per unit area, the potency of the hapten, barrier integrity and a concurrent 'danger' signal from irritation or inflammation. Ear piercing, for example, delivers nickel past the barrier.",
          advanced: "Innate immune activation appears to be required alongside antigen presentation, and tolerance can follow some routes of early exposure. Genetic variation in barrier proteins and immune regulation probably contributes, but no single factor reliably predicts who will be sensitised.",
        },
        discriminate: "Comparing sensitisation rates in people with matched exposure but intact versus damaged skin barriers would separate dose and barrier effects from immune predisposition.",
        limits: "Human sensitisation cannot ethically be studied experimentally for most allergens, so much rests on animal models and population observation.",
        claims: ["SK-CD-010"],
      },
    ],
  },
  sources: [S.cksContactDerm, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-CD-010", text: "Epidermal barrier function; irritant contact dermatitis as direct non-immune barrier injury; allergic contact dermatitis as hapten-driven type IV hypersensitivity with sensitisation and elicitation phases; common irritants and allergens; clinical features and distribution; principle of patch testing; distinction from type I latex allergy; factors influencing sensitisation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-CD-001", text: "Allergic contact dermatitis is a type IV (delayed) hypersensitivity after sensitisation (cosmetics, fragrances, hair dye, nickel, topical medicines, plants); irritant contact dermatitis is non-immunological and needs no sensitisation (wet work, detergents, acids and alkalis). Atopic, allergic and irritant dermatitis are hard to tell apart and may coexist. Acute disease shows erythema and vesicles; chronic disease dryness, lichenification and fissuring; distribution helps (finger webs suggest irritant). Patch testing may be needed to identify the cause. Treat by avoiding the stimulus, liberal emollients, topical corticosteroids as appropriate, and treating secondary infection. Consider dermatology referral for occupational dermatitis (employers must report occupational skin disease to the Health and Safety Executive), severe, chronic or recurrent dermatitis especially of hands and face, loss of control, or atypical or unresponsive disease.", source: "nice-cks-dermatitis-contact", locator: "CKS Dermatitis - contact: Summary", review: "unreviewed" },
    { id: "SK-CD-020", text: "Mycology, swabs and biopsy; severe facial or blistering reactions and oral corticosteroids; corticosteroid potency by site; glove advice; calcineurin inhibitors, phototherapy and systemic treatment. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
