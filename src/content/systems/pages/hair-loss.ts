import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hair loss: how the hair cycle normally works and how it fails (androgenetic miniaturisation, telogen effluvium,
 * autoimmune attack in alopecia areata, fungal infection and permanent follicle destruction in scarring alopecia),
 * with the first assessment and when to refer. Teaching draft, not clinically reviewed. Investigation and management
 * points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const hairLoss: TopicPage = {
  slug: "hair-loss",
  vignette: {
    text:
      "A 29-year-old woman notices handfuls of hair coming out in the shower and on her pillow for the past month. She had a baby 3 months ago. Her scalp looks normal, with no patches, scale or redness, and her parting is not wider than before. A gentle pull on a bunch of hairs releases several hairs with a small white bulb at the root. She feels tired.",
    question: "What is the most likely cause, and what should be checked first?",
    reveal:
      "Telogen effluvium after childbirth. A major physiological stress shifts many growing (anagen) follicles into the resting (telogen) phase at the same time; they are shed together about 2 to 3 months later, producing diffuse shedding of club hairs from a normal scalp. It usually recovers over months without treatment. Check for other contributors to shedding and to her tiredness: full blood count, ferritin and thyroid function (postpartum thyroiditis is common). Reassure and explain that regrowth takes months.",
  },
  summary: {
    beginner:
      "Each hair grows for years, rests, falls out and is replaced. Hair loss happens when hairs grow thinner (as in pattern baldness), when many hairs rest and fall at once (after illness or childbirth), when the immune system attacks hair roots (patchy alopecia areata), when fungus infects the scalp, or when the roots are scarred and destroyed. Scarring hair loss is permanent, so it needs early specialist care.",
    student:
      "First decide whether the hair loss is non-scarring (follicular openings preserved) or scarring (smooth, shiny skin with loss of follicular ostia), and whether it is diffuse or patchy. Non-scarring diffuse: androgenetic alopecia (male or female pattern), telogen effluvium, and anagen effluvium from chemotherapy. Non-scarring patchy: alopecia areata (exclamation mark hairs), tinea capitis (scale, broken hairs, often in children), traction alopecia and trichotillomania. Scarring: lichen planopilaris, discoid lupus erythematosus, folliculitis decalvans. Check full blood count (FBC), ferritin and thyroid function tests (TFTs) for diffuse loss, send scalp scrapings and plucked hairs for mycology when scale is present, and refer scarring alopecia urgently to dermatology.",
    advanced:
      "Androgenetic alopecia reflects follicle sensitivity to dihydrotestosterone (DHT) in genetically susceptible scalp, shortening anagen and miniaturising terminal into vellus-like hairs; circulating androgens are usually normal, but female pattern loss with virilisation, menstrual disturbance or acne needs an androgen screen. Alopecia areata is T-cell mediated loss of the follicle's immune privilege; the stem cell niche survives, which is why regrowth is possible. In scarring alopecias the inflammation targets the bulge stem cells, so lost follicles do not return.",
  },
  normal: {
    beginner: "Hair grows for years, rests for a few months, then falls out as a new hair starts to grow underneath. Losing some hairs every day is normal.",
    student:
      "The hair cycle has anagen (growth, years on the scalp; most follicles at any time), catagen (involution, weeks) and telogen (rest, a few months), after which the club hair is shed as a new anagen hair forms. Stem cells in the follicle bulge regenerate the follicle each cycle.",
    advanced: "Each follicle cycles independently, giving a mosaic of phases; synchronisation by a shared stimulus produces effluvium. Androgens enlarge follicles in the beard but miniaturise them on the susceptible scalp.",
  },
  keyPoints: [
    "Scarring or not? Loss of follicular openings means scarring alopecia, which is permanent: refer early.",
    "Diffuse shedding 2 to 3 months after illness, surgery, childbirth or crash dieting suggests telogen effluvium.",
    "Well-defined bald patches with exclamation mark hairs: alopecia areata.",
    "Scaly patches with broken hairs in a child: tinea capitis needs oral antifungal treatment after mycology.",
    "Check FBC, ferritin and thyroid function in diffuse hair loss; acknowledge the psychological impact.",
  ],
  mechanism: [
    {
      id: "cycle",
      kind: "trigger",
      label: "Follicles cycle through growth, involution and rest, then shed hair",
      why: {
        beginner: "Every hair has a life cycle; losing hair is normal until the balance between falling and regrowing tips.",
        student: "Most scalp follicles are in anagen; hair loss follows shortened anagen, synchronised entry into telogen, damage to the dividing matrix, inflammation of the bulb, or destruction of the bulge stem cells.",
      },
      claims: ["SKP-HAL-010"],
    },
    {
      id: "androgen",
      kind: "process",
      label: "DHT miniaturises susceptible follicles (androgenetic alopecia)",
      from: [{ id: "cycle", verb: "is shortened when", type: "causes" }],
      why: {
        beginner: "In pattern hair loss, hormones make the hairs grow back thinner and shorter each time.",
        student: "In genetically susceptible scalp, DHT (from testosterone via 5-alpha reductase) shortens anagen and shrinks follicles; men lose hair at the temples and crown, women show widening of the central parting with a preserved frontal hairline.",
      },
      claims: ["SKP-HAL-010"],
    },
    {
      id: "telogen",
      kind: "process",
      label: "A stressor pushes many follicles into telogen together (telogen effluvium)",
      from: [{ id: "cycle", verb: "is synchronised when", type: "causes" }],
      predict: "Why does shedding start two to three months after the illness or childbirth rather than at once?",
      why: {
        beginner: "A big shock to the body, such as a fever, an operation or having a baby, makes lots of hairs stop growing at the same time; they fall out a few months later.",
        student: "Triggers include febrile illness, surgery, childbirth, crash dieting, iron deficiency, thyroid disease and some medicines. Club hairs shed when the telogen phase ends.",
      },
      claims: ["SKP-HAL-010"],
    },
    {
      id: "areata",
      kind: "process",
      label: "T cells attack the bulb after loss of immune privilege (alopecia areata)",
      from: [{ id: "cycle", verb: "is interrupted when", type: "causes" }],
      why: {
        beginner: "The immune system attacks the roots of hairs in patches, but the roots are not destroyed, so hair can grow back.",
        student: "Autoimmune attack on anagen bulbs causes abrupt, well-demarcated non-scarring patches; associated with atopy, thyroid disease and vitiligo. It can extend to the whole scalp (totalis) or body (universalis).",
      },
      claims: ["SKP-HAL-010"],
    },
    {
      id: "scar",
      kind: "process",
      label: "Inflammation or fungus damages follicles (tinea capitis, scarring alopecia)",
      from: [{ id: "cycle", verb: "is ended when", type: "causes" }],
      why: {
        beginner: "A fungus or inflammation can damage hair roots; if the roots are scarred, hair cannot grow back.",
        student: "Dermatophytes (often Trichophyton tonsurans in UK children) invade hair shafts, causing scaly patches and broken hairs. In lichen planopilaris and discoid lupus, inflammation destroys the bulge stem cells.",
      },
      claims: ["SKP-HAL-010"],
    },
    {
      id: "pattern",
      kind: "sign",
      label: "Pattern on the scalp: diffuse thinning, exclamation mark hairs, scale, or smooth scarred skin",
      from: [
        { id: "areata", verb: "shows as", type: "reveals" },
        { id: "scar", verb: "shows as", type: "reveals" },
        { id: "androgen", verb: "shows as", type: "reveals" },
      ],
      why: "Pattern thinning at the vertex or parting; a positive pull test with club hairs in active telogen effluvium; exclamation mark hairs at the edge of areata patches; scale, broken hairs and lymph nodes in tinea; loss of follicular openings, redness around follicles or atrophy in scarring alopecia.",
      claims: ["SKP-HAL-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Low ferritin or abnormal thyroid function; positive scalp mycology; biopsy for scarring",
      from: [
        { id: "telogen", verb: "is supported by", type: "reveals" },
        { id: "scar", verb: "is confirmed by", type: "reveals" },
      ],
      why: "FBC, ferritin and TFTs find treatable contributors. Mycology of scrapings and plucked hairs confirms tinea. Scalp biopsy defines scarring alopecia. Androgen screening in women with signs of hyperandrogenism.",
      claims: ["SKP-HAL-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Permanent hair loss, kerion and psychological distress",
      from: [
        { id: "scar", verb: "can cause", type: "risk" },
        { id: "areata", verb: "can cause", type: "risk" },
      ],
      why: "Delay in scarring alopecia means permanent loss. A kerion (boggy inflammatory tinea mass) can scar if treated as an abscess rather than with antifungals. Hair loss of any cause can cause marked anxiety, low mood and social withdrawal.",
      claims: ["SKP-HAL-010"],
    },
  ],
  mindMap: [
    { label: "Non-scarring, diffuse", items: ["Androgenetic alopecia", "Telogen effluvium", "Anagen effluvium (chemotherapy)", "Iron deficiency", "Thyroid disease", "Drugs"] },
    { label: "Non-scarring, patchy", items: ["Alopecia areata", "Tinea capitis", "Traction alopecia", "Trichotillomania", "Secondary syphilis (moth-eaten)"] },
    { label: "Scarring", items: ["Lichen planopilaris", "Frontal fibrosing alopecia", "Discoid lupus erythematosus", "Folliculitis decalvans", "Kerion if untreated"] },
    { label: "Red flags", items: ["Loss of follicular openings", "Scalp pain, burning or redness", "Virilisation in women", "Kerion", "Rapid total loss", "Distress or low mood"] },
    { label: "Key tests", items: ["Pull test", "Dermoscopy", "FBC and ferritin", "Thyroid function", "Scalp mycology", "Scalp biopsy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Gradual thinning at the crown or parting over years; family history", node: "androgen" },
      { text: "Sudden diffuse shedding 2 to 3 months after illness, surgery, childbirth or weight loss", node: "telogen" },
      { text: "Tiredness, heavy periods, weight change or cold intolerance", node: "tests", presents: ["fatigue", "weight-gain", "anaemia-presentation"] },
      { text: "Sudden round bald patches; history of atopy or autoimmune disease", node: "areata" },
      { text: "Itchy or painful scalp, or hair-pulling behaviour", node: "scar", presents: ["pruritus", "altered-mood"] },
    ],
    signs: [
      { text: "Widened parting or vertex thinning with miniaturised hairs", node: "pattern" },
      { text: "Smooth bald patches with exclamation mark hairs at the margin", node: "pattern" },
      { text: "Scale, broken hairs, pustules or a boggy mass, with occipital lymph nodes", node: "scar", presents: ["lymphadenopathy"] },
      { text: "Shiny skin without follicular openings, redness or scale around follicles", node: "pattern" },
      { text: "Acne, hirsutism or menstrual disturbance in a woman with thinning", node: "androgen", presents: ["excess-hair"] },
    ],
    labs: [
      { text: "Low ferritin, anaemia or abnormal thyroid function", node: "tests", claims: ["SKP-HAL-020"] },
      { text: "Fungal elements and culture from scalp scrapings and plucked hairs", node: "tests", claims: ["SKP-HAL-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of timing, triggers, medicines and family history; examine scalp, hair, nails and skin; pull test",
        shows: {
          beginner: "Works out whether the hair loss is all over or in patches and whether the scalp is scarred.",
          student: "Scarring versus non-scarring and diffuse versus patchy narrows the differential; nail pitting supports alopecia areata.",
        },
        node: "pattern",
        claims: ["SKP-HAL-001", "SKP-HAL-020"],
      },
      { test: "FBC, ferritin and thyroid function in diffuse hair loss", shows: "Iron deficiency and thyroid disease as treatable contributors.", node: "tests", claims: ["SKP-HAL-020"] },
      { test: "Scalp scrapings, brushings and plucked hairs for mycology if scaling", shows: "Confirms tinea capitis and the organism before oral treatment.", node: "tests", claims: ["SKP-HAL-020"] },
    ],
    confirmatory: [
      { test: "Androgen screen in women with signs of hyperandrogenism", shows: "Polycystic ovary syndrome or, rarely, an androgen-secreting tumour.", node: "androgen", claims: ["SKP-HAL-020"] },
      { test: "Syphilis serology if patchy moth-eaten loss and risk factors", shows: "Secondary syphilis.", node: "pattern", claims: ["SKP-HAL-020"] },
    ],
    definitive: [
      { test: "Scalp biopsy by dermatology", shows: "Type of scarring alopecia, or differentiates difficult non-scarring cases.", node: "scar", claims: ["SKP-HAL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected scarring alopecia: refer urgently to dermatology, because early treatment limits permanent loss", claims: ["SKP-HAL-020"] },
      { action: "Kerion: treat with oral antifungal, not incision and drainage", claims: ["SKP-HAL-020"] },
    ],
    firstLine: [
      { action: "Telogen effluvium: explain and reassure; correct iron deficiency or thyroid disease; regrowth usually over months", claims: ["SKP-HAL-020"] },
      { action: "Androgenetic alopecia: topical minoxidil (men and women); oral finasteride is an option for men; neither is usually available on the NHS for this indication; camouflage and wigs", claims: ["SKP-HAL-020"] },
      { action: "Alopecia areata: up to half regrow within a year without treatment; no treatment is an option; adults may try a 3-month course of a potent or very potent topical corticosteroid; camouflage, wigs and psychological support", claims: ["SKP-HAL-001"] },
      { action: "Tinea capitis: oral antifungal (for example terbinafine or griseofulvin) plus an antifungal shampoo; check and treat household contacts", claims: ["SKP-HAL-020"] },
    ],
    definitive: [
      { action: "Specialist dermatology treatment for extensive alopecia areata and for scarring alopecias", claims: ["SKP-HAL-001", "SKP-HAL-020"] },
      { action: "Stop or change a culprit medicine where possible", claims: ["SKP-HAL-020"] },
    ],
    escalation: [
      { action: "Refer: scarring alopecia, diagnostic uncertainty, extensive or rapidly progressive alopecia areata, signs of virilisation, or failure of first-line treatment. Assess and support psychological impact, and offer referral to wig services and support groups", claims: ["SKP-HAL-001", "SKP-HAL-020"] },
    ],
  },
  reasoning: [
    { answer: "Follicles cycle through anagen, catagen and telogen; bulge stem cells regenerate each cycle, and daily shedding is balanced by regrowth." },
    { answer: "Anagen is shortened (androgens), follicles enter telogen together (effluvium), the bulb is attacked (alopecia areata, chemotherapy, fungus), or stem cells are destroyed (scarring)." },
    { answer: "Thinning or bald patches; permanent loss in scarring disease; kerion; psychological distress." },
    { answer: "Diffuse or patchy, gradual or sudden; scale, redness or scarring; associated symptoms of iron deficiency, thyroid disease or hyperandrogenism." },
    { answer: "Most common: androgenetic alopecia, telogen effluvium, alopecia areata. In children: tinea capitis. Less common but important: scarring alopecias, secondary syphilis, trichotillomania, drug-induced loss and virilising disorders." },
    { answer: "Loss of follicular openings, scalp pain or redness, kerion, virilisation, rapid extensive loss and significant psychological distress." },
    { answer: "Classify first, check simple treatable contributors, treat the specific cause, refer scarring disease early and support the person." },
    { answer: "Scarring means urgent referral; scale means mycology and oral antifungal; virilisation means an androgen screen; low ferritin or thyroid disease changes the plan." },
  ],
  twist: {
    change: "The woman in the vignette returns a year later with a band of hair loss along her frontal hairline and loss of her eyebrows. The skin in the band is smooth and shiny, with redness around the remaining follicles.",
    consequence: "This suggests frontal fibrosing alopecia, a scarring alopecia. Refer urgently to dermatology for biopsy and treatment to halt progression; lost follicles will not regrow.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why hair loss after a serious illness starts several weeks to months later, and why it usually recovers.",
      prompt: "Think about the phases of the hair cycle and how long each lasts.",
      keyPoints: ["The stress pushes many anagen follicles into telogen together", "Telogen lasts a few months", "Club hairs shed at the end of telogen", "Stem cells are intact", "New anagen hairs regrow"],
      model: "A major stressor causes many growing follicles to enter catagen and then telogen at the same time. The resting club hairs stay in place for the few months of telogen, then are shed together as new anagen hairs push them out. Because the follicle stem cells are unharmed, the follicles re-enter anagen and hair regrows over months.",
      rule: "Shock now, shed later, regrow after.",
    },
    q2: {
      kind: "recognition",
      stem: "A 58-year-old woman has 6 months of hair loss with an itchy, burning scalp. There are patches of shiny skin with no visible follicular openings and redness and scale around the remaining hairs.",
      prompt: "What type of hair loss is this, and why does it matter?",
      keyPoints: ["Loss of follicular openings", "Perifollicular redness and scale", "Symptomatic scalp", "Scarring alopecia, such as lichen planopilaris", "Permanent: urgent dermatology"],
      model: "Scarring (cicatricial) alopecia, such as lichen planopilaris. Inflammation is destroying follicle stem cells, so lost hair will not regrow. She needs urgent dermatology referral for biopsy and treatment to stop further loss.",
      answerLabel: "Scarring alopecia",
      rule: "No follicle openings: scarring, refer early.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 7-year-old boy has a 3 cm patch of hair loss on the scalp with fine scale, broken hairs and an enlarged occipital lymph node. Two classmates have similar patches.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Tinea capitis", why: "Correct. Scale, broken hairs, lymphadenopathy and contacts in a child." },
        { text: "Alopecia areata", why: "Smooth patches without scale or lymph nodes, with exclamation mark hairs.", errorType: "discrimination" },
        { text: "Trichotillomania", why: "Broken hairs of varying length, but no scale or lymphadenopathy and not contagious.", errorType: "discrimination" },
        { text: "Seborrhoeic dermatitis", why: "Causes scale but not patchy hair loss with broken hairs.", errorType: "knowledge" },
        { text: "Telogen effluvium", why: "Diffuse, not patchy, with a normal scalp.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Tinea capitis is a common cause of patchy scaly hair loss in children and needs mycology and oral antifungal treatment.",
      rule: "Scaly patch, broken hairs, a node: fungus.",
    },
    q4: {
      kind: "investigation",
      stem: "A 35-year-old woman has 4 months of diffuse hair shedding, fatigue and heavy periods. The scalp is normal and the pull test is positive.",
      lead: "Which initial investigations are most useful?",
      options: [
        { text: "FBC, ferritin and thyroid function", why: "Correct. Iron deficiency and thyroid disease are common treatable contributors." },
        { text: "Scalp biopsy", why: "Reserved for scarring or uncertain cases.", errorType: "sequencing" },
        { text: "Scalp mycology", why: "No scale or patchiness to suggest tinea.", errorType: "application" },
        { text: "Antinuclear antibodies only", why: "Does not address the likely causes in this history.", errorType: "application" },
        { text: "No tests; reassure", why: "The heavy periods and fatigue point to iron deficiency.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "In diffuse non-scarring loss, check FBC, ferritin and thyroid function before reassuring.",
      rule: "Diffuse shedding: iron and thyroid.",
    },
    q5: {
      kind: "management",
      stem: "A 9-year-old girl has confirmed Trichophyton tonsurans tinea capitis on scalp mycology.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "Oral antifungal, with antifungal shampoo for her and household contacts", why: "Correct. Topical treatment alone cannot reach fungus within the hair shaft." },
        { text: "Topical antifungal cream alone", why: "Does not penetrate the follicle.", errorType: "knowledge" },
        { text: "Potent topical corticosteroid", why: "Treats inflammation, not infection, and may worsen it.", errorType: "discrimination" },
        { text: "Oral flucloxacillin", why: "Antibacterial; this is a fungal infection.", errorType: "knowledge" },
        { text: "Shave the scalp", why: "Unnecessary and stigmatising.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Tinea capitis needs systemic antifungal therapy; antifungal shampoo reduces spread to others.",
      rule: "Fungus in the hair shaft: treat by mouth.",
    },
  },
  levels: {
    "Follicles cycle through growth, involution and rest, then shed hair": { beginner: "Hairs grow, rest and fall out" },
    "DHT miniaturises susceptible follicles (androgenetic alopecia)": { beginner: "Hormones thin the hairs" },
    "A stressor pushes many follicles into telogen together (telogen effluvium)": { beginner: "A shock makes many hairs rest at once" },
    "T cells attack the bulb after loss of immune privilege (alopecia areata)": { beginner: "The immune system attacks hair roots" },
    "Inflammation or fungus damages follicles (tinea capitis, scarring alopecia)": { beginner: "Fungus or scarring harms the roots" },
    "Pattern on the scalp: diffuse thinning, exclamation mark hairs, scale, or smooth scarred skin": { beginner: "The scalp shows the cause" },
    "Low ferritin or abnormal thyroid function; positive scalp mycology; biopsy for scarring": { beginner: "Tests find iron, thyroid or fungus" },
    "Permanent hair loss, kerion and psychological distress": { beginner: "Some loss is permanent and upsetting" },
  },
  enquiry: {
    opening: "In alopecia areata a bald patch can look completely smooth for years and then fill with hair. The follicles were there all along.",
    questions: [
      {
        question: "Why does alopecia areata spare the follicle's stem cells, while scarring alopecias destroy them?",
        status: "emerging",
        answer: {
          beginner: "In alopecia areata the immune attack hits the lower, growing part of the hair root. In scarring hair loss it hits the higher part where the root's repair cells live.",
          student: "Alopecia areata targets the anagen bulb after collapse of its immune privilege; the bulge stays intact. In lichen planopilaris, inflammation concentrates around the bulge, destroying the stem cells and replacing the follicle with fibrous tissue.",
          advanced: "Collapse of immune privilege at the bulb versus the bulge is a leading model, supported by the success of Janus kinase inhibitors in alopecia areata. Why different diseases target different follicle levels, and what initiates each, is still not understood.",
        },
        discriminate: "Can markers of immune privilege collapse at the bulge identify scarring alopecia before follicles are lost?",
        limits: "Human tissue studies are cross-sectional biopsies, and mouse models do not fully reproduce human disease.",
        claims: ["SKP-HAL-010"],
      },
    ],
  },
  sources: [S.cksAlopeciaAreata, S.ukGuidance, S.textbook],
  claims: [
    { id: "SKP-HAL-010", text: "Hair cycle (anagen, catagen, telogen) and bulge stem cells; androgen-driven miniaturisation; telogen effluvium and its timing; alopecia areata as T-cell attack after loss of immune privilege; tinea capitis; scarring alopecias destroying bulge stem cells; clinical signs (pull test, exclamation mark hairs, loss of follicular openings); complications including kerion and psychological distress; immune privilege at bulb and bulge. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SKP-HAL-001", text: "Alopecia areata: chronic inflammatory, probably autoimmune, non-scarring hair loss, usually circular or oval patches with exclamation mark hairs at the margin during active disease; scalp or beard most often; nail changes in 10 to 15%; lifetime incidence about 2%. Spontaneous remission within a year in up to half, but relapse is common; extensive loss at onset predicts a worse outcome. Assess extent, nails and other sites, psychological impact, past episodes and treatments, family or personal history of atopy or autoimmune disease, and look for scarring or inflammation suggesting another diagnosis. Options: no treatment, a 3-month trial of potent or very potent topical corticosteroid in adults, camouflage, wigs, support (for example Alopecia UK) and psychological support. Refer to dermatology (paediatric dermatology for children) if the diagnosis is uncertain, the person is a child or pregnant or breastfeeding, wants specialist treatment, or does not respond in primary care.", source: "nice-cks-alopecia-areata", locator: "CKS Alopecia areata: Summary", review: "unreviewed" },
    { id: "SKP-HAL-020", text: "History and scalp examination with pull test; FBC, ferritin and thyroid function for diffuse loss; scalp mycology for scaling; androgen screen with hyperandrogenism; syphilis serology when indicated; scalp biopsy; urgent dermatology referral for scarring alopecia; oral antifungal for kerion and tinea capitis with antifungal shampoo and contact screening; reassurance and correction of contributors in telogen effluvium; topical minoxidil and finasteride in men for androgenetic alopecia, not usually NHS-funded; observation, topical or intralesional corticosteroid for alopecia areata; referral criteria and psychological support. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
