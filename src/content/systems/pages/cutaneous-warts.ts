import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cutaneous warts (common, plantar and plane warts). Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management not yet checked against guidance.
 * Anogenital warts belong to the sexual health pages.
 */
export const cutaneousWarts: TopicPage = {
  slug: "cutaneous-warts",
  vignette: {
    text:
      "A 9-year-old girl who swims twice a week has three rough, skin-coloured, dome-shaped lumps on her fingers and a flat, tender, thickened patch on the ball of her right foot. When the foot lesion is pared down, tiny black dots appear and the normal skin lines are seen to stop at its edge and resume on the other side. She bites her nails, and a new lesion has appeared beside one nail. She is otherwise well.",
    question: "What are the black dots, and why do new lesions keep appearing nearby?",
    reveal:
      "Viral warts (common warts on the fingers and a plantar wart, or verruca). Human papillomavirus infects the basal layer of the epidermis through tiny breaks and makes keratinocytes multiply, producing a rough overgrowth. The black dots are thrombosed capillaries in the elongated dermal papillae. Nail biting and picking spread virus to adjacent broken skin (autoinoculation). Most warts in children clear by themselves within a couple of years, so no treatment is reasonable; if the verruca is painful, daily topical salicylic acid is first line, with cryotherapy as an alternative.",
  },
  summary: {
    beginner:
      "Warts are small, rough skin growths caused by a virus called human papillomavirus. The virus gets into the skin through tiny scratches and makes the outer skin grow thicker. Warts are common in children, are harmless and usually go away on their own as the immune system learns to clear the virus. Those on the sole of the foot are called verrucas and can hurt to walk on. They can be left alone or treated with a wart paint or freezing.",
    student:
      "Benign epidermal proliferations caused by human papillomavirus (HPV), a double-stranded DNA virus spread by direct contact or contaminated surfaces and entering through microtrauma. Types: common warts (verruca vulgaris; firm hyperkeratotic papules, often on hands), plantar warts (verrucae; inward-growing, painful, on pressure areas, sometimes coalescing as mosaic warts), plane warts (flat-topped, on face and backs of hands) and filiform and periungual warts. Clues: interruption of skin lines and pinpoint black dots (thrombosed capillaries) on paring. Diagnosis is clinical. Most resolve spontaneously, particularly in children, so treatment is optional: topical salicylic acid with regular paring, or cryotherapy with liquid nitrogen. Refer if the diagnosis is uncertain, for facial or extensive warts, and in immunosuppressed people, in whom warts are numerous, persistent and need distinguishing from squamous cell carcinoma.",
    advanced:
      "HPV completes its life cycle only in differentiating keratinocytes, without cell lysis or viraemia, and shields itself from immune recognition, which explains persistence for months before a cell-mediated response clears it. Cutaneous types (for example 1, 2, 4, 27, 57 and, for plane warts, 3 and 10) differ from the high-risk mucosal types and carry negligible malignant potential in immunocompetent people; in organ transplant recipients and in the rare epidermodysplasia verruciformis, HPV-associated lesions on sun-exposed skin can progress to squamous cell carcinoma. Evidence for most destructive treatments beyond salicylic acid is modest.",
  },
  normal: {
    beginner: "Skin renews itself from a bottom layer of dividing cells, which move up, harden and flake off. Unbroken skin keeps viruses out.",
    student:
      "Basal keratinocytes divide and their daughters differentiate through the spinous and granular layers to the stratum corneum over several weeks. An intact stratum corneum prevents viral access to the basal layer; cell-mediated immunity clears virally infected keratinocytes.",
    advanced: "Because keratinocytes are destined to be shed, a virus that replicates only in the upper layers exposes little antigen to dendritic cells and causes no inflammation.",
  },
  keyPoints: [
    "Caused by human papillomavirus infecting basal keratinocytes through microtrauma.",
    "Black dots on paring and interrupted skin lines distinguish a wart from a corn.",
    "Most clear spontaneously in children: no treatment is an acceptable choice.",
    "Salicylic acid first; cryotherapy is an alternative and is painful.",
    "Many persistent warts in an immunosuppressed adult, or an atypical lesion: refer.",
  ],
  mechanism: [
    {
      id: "exposure",
      kind: "trigger",
      label: "HPV contact plus broken or macerated skin",
      why: {
        beginner: "The virus is picked up from other people's warts or from wet floors, and gets in through tiny breaks or soggy skin.",
        student: "Transmission is by direct contact and fomites (swimming pools, communal showers). Risk rises with skin trauma, nail biting, wet hands, occupational meat handling and immunosuppression.",
      },
      claims: ["SK-WRT-010"],
    },
    {
      id: "basal",
      kind: "process",
      label: "Virus infects basal keratinocytes",
      from: [{ id: "exposure", verb: "allows", type: "causes" }],
      why: {
        beginner: "The virus reaches the bottom layer of the skin, where new skin cells are made, and settles into them.",
        student: "HPV reaches the basal layer through microabrasions and persists as episomal DNA in dividing basal cells; there is a latent period of weeks to months.",
      },
      claims: ["SK-WRT-010"],
    },
    {
      id: "prolif",
      kind: "process",
      label: "Keratinocyte proliferation and thickened epidermis",
      from: [{ id: "basal", verb: "drives", type: "causes" }],
      predict: "The epidermis thickens and dermal papillae with their capillaries are drawn up into it. What will you see when you pare the surface?",
      why: {
        beginner: "The virus makes skin cells multiply and pile up into a hard lump.",
        student: "Early viral proteins delay differentiation and promote cell cycling, giving acanthosis, papillomatosis and hyperkeratosis with elongated dermal papillae containing dilated capillaries. New virions assemble in the upper layers and are shed with scale.",
      },
      claims: ["SK-WRT-010"],
    },
    {
      id: "papule",
      kind: "sign",
      label: "Rough hyperkeratotic papule that interrupts skin lines",
      from: [{ id: "prolif", verb: "is seen as", type: "causes" }],
      why: "The overgrowth replaces the normal dermatoglyphic pattern. On the sole, pressure pushes it inwards to form a flat, callused plaque.",
      claims: ["SK-WRT-010"],
    },
    {
      id: "dots",
      kind: "lab",
      label: "Paring or dermoscopy: black dots (thrombosed capillaries)",
      from: [{ id: "prolif", verb: "is revealed by", type: "reveals" }],
      why: {
        beginner: "Shaving the top off shows tiny black dots or pinpoint bleeding: these are small blood vessels inside the wart.",
        student: "Capillary loops in the elongated papillae thrombose or bleed when pared. Histology, rarely needed, shows koilocytes in the upper epidermis.",
      },
      claims: ["SK-WRT-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Pain on walking or pressure (plantar warts)",
      from: [{ id: "papule", verb: "on weight-bearing skin causes", type: "causes" }],
      why: "A plantar wart is pressed into the dermis with each step. It is typically more tender when squeezed from the sides than on direct pressure.",
      claims: ["SK-WRT-010"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Autoinoculation: periungual, linear and mosaic warts",
      from: [{ id: "prolif", verb: "sheds virus, causing", type: "risk" }],
      why: {
        beginner: "Picking, biting or shaving carries the virus to nearby skin, so new warts appear in lines or clusters.",
        student: "Virus-laden scale seeds adjacent traumatised skin (pseudo-Koebner phenomenon). Periungual warts can distort the nail.",
      },
      claims: ["SK-WRT-010"],
    },
    {
      id: "clear",
      kind: "compensation",
      label: "Cell-mediated immunity clears the infection",
      from: [{ id: "basal", verb: "is eventually recognised, so", type: "compensates" }],
      why: {
        beginner: "In time the immune system notices the virus and gets rid of it, and the wart disappears without a scar.",
        student: "T-cell responses bring spontaneous regression, in most children within about two years; clearance is slower in adults.",
      },
      claims: ["SK-WRT-010"],
    },
    {
      id: "immuno",
      kind: "complication",
      label: "Extensive, persistent warts and skin cancer risk in immunosuppression",
      from: [{ id: "basal", verb: "without effective T-cell immunity leads to", type: "risk" }],
      why: "Organ transplant recipients and others with impaired cell-mediated immunity develop numerous recalcitrant warts, and warty lesions on sun-exposed skin may be or become squamous cell carcinoma.",
      claims: ["SK-WRT-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Common wart", "Plantar wart (verruca)", "Mosaic wart", "Plane wart", "Filiform wart", "Periungual wart"] },
    { label: "Spread", items: ["Direct contact", "Pools and communal showers", "Nail biting and picking", "Shaving"] },
    { label: "Clinical clues", items: ["Rough surface", "Black dots on paring", "Skin lines interrupted", "Tender on lateral squeeze"] },
    { label: "Treatment", items: ["No treatment", "Salicylic acid", "Paring or filing", "Cryotherapy", "Specialist options"] },
    { label: "Differentials", items: ["Corn or callus", "Seborrhoeic keratosis", "Molluscum contagiosum", "Squamous cell carcinoma", "Amelanotic melanoma", "Actinic keratosis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Rough lumps on the hands or around the nails, often noticed for appearance", node: "papule", presents: ["skin-lesion"] },
      { text: "Painful spot on the sole when walking", node: "pain" },
      { text: "New lesions appearing next to old ones", node: "spread" },
      { text: "Parental worry about a child's warts or exclusion from swimming", node: "clear" },
    ],
    signs: [
      { text: "Firm, hyperkeratotic, skin-coloured papule with a rough surface", node: "papule" },
      { text: "Flat, callused plantar plaque with skin lines running round rather than through it", node: "papule" },
      { text: "Smooth, flat-topped, skin-coloured or brown papules on the face or backs of hands, sometimes in a scratch line (plane warts)", node: "spread" },
      { text: "Periungual wart with nail distortion", node: "spread", presents: ["nail-abnormalities"] },
    ],
    labs: [
      { text: "Pinpoint black dots or bleeding points on paring", node: "dots" },
      { text: "Dermoscopy: thrombosed capillaries within a papillomatous surface", node: "dots" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination, with paring of a plantar lesion if needed",
        shows: {
          beginner: "Warts are diagnosed by their look. Shaving the surface shows black dots in a wart but a smooth clear core in a corn.",
          student: "Diagnosis is clinical: papillomatous surface, interrupted skin lines and thrombosed capillaries. No test is needed for typical warts.",
        },
        node: "dots",
        claims: ["SK-WRT-001", "SK-WRT-020"],
      },
    ],
    confirmatory: [
      { test: "Dermoscopy", shows: "Dotted or looped vessels and haemorrhages support a wart and help separate it from a corn, seborrhoeic keratosis or pigmented lesion.", node: "dots", claims: ["SK-WRT-020"] },
    ],
    definitive: [
      {
        test: "Skin biopsy of an atypical, solitary, ulcerated, bleeding or treatment-resistant lesion, especially in an older or immunosuppressed person",
        shows: "Excludes squamous cell carcinoma and amelanotic melanoma; a wart shows hyperkeratosis, papillomatosis and koilocytes.",
        node: "immuno",
        claims: ["SK-WRT-020"],
      },
      { test: "Consider underlying immunodeficiency when warts are unusually numerous or persistent", shows: "A cause of impaired cell-mediated immunity.", node: "immuno", claims: ["SK-WRT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Explain that warts are benign and usually clear without treatment or scarring; offering no treatment is appropriate, especially in children", claims: ["SK-WRT-001", "SK-WRT-020"] },
      { action: "Reduce spread: do not pick or bite, cover with a waterproof plaster or wear verruca socks for swimming, do not share towels; children need not be kept out of school or sport", claims: ["SK-WRT-001", "SK-WRT-020"] },
    ],
    firstLine: [
      { action: "If treatment is wanted: daily topical salicylic acid after soaking and paring or filing, continued for up to about three months; protect surrounding skin and avoid on the face", claims: ["SK-WRT-001", "SK-WRT-020"] },
    ],
    definitive: [
      { action: "Cryotherapy with liquid nitrogen, repeated at intervals of a few weeks; it is painful, can blister and cause pigment change, and is poorly tolerated by young children", claims: ["SK-WRT-001", "SK-WRT-020"] },
    ],
    escalation: [
      { action: "Refer to dermatology for diagnostic doubt, facial warts needing treatment, extensive or recalcitrant warts, and immunosuppressed patients; specialist options include other topical agents and contact immunotherapy", claims: ["SK-WRT-001", "SK-WRT-020"] },
      { action: "Avoid salicylic acid and cryotherapy on feet with poor circulation or neuropathy (for example in diabetes) without podiatry or specialist advice", claims: ["SK-WRT-020"] },
    ],
  },
  reasoning: [
    { answer: "The epidermis renews from its basal layer, and an intact surface keeps viruses away from those cells." },
    { answer: "HPV enters through microtrauma, infects basal keratinocytes and drives them to proliferate." },
    { answer: "A hyperkeratotic papillomatous growth forms, sheds virus to nearby skin, and persists until cell-mediated immunity clears it." },
    { answer: "Rough papules on hands, painful callused plaques on soles or flat papules on the face, with black dots and interrupted skin lines." },
    { answer: "Corn or callus, seborrhoeic keratosis, molluscum contagiosum, actinic keratosis, squamous cell carcinoma and amelanotic melanoma." },
    { answer: "A solitary, growing, ulcerated or bleeding 'wart' in an older or immunosuppressed adult may be a skin cancer and needs biopsy." },
    { answer: "Because warts self-resolve, treatment is optional; when used it destroys infected epidermis, starting with salicylic acid, then cryotherapy." },
    { answer: "Pain, site (face, feet with poor circulation), age, immunosuppression and diagnostic doubt change whether and how to treat or refer." },
  ],
  twist: {
    change: "The patient is a 62-year-old kidney transplant recipient with a single, enlarging, crusted, tender 'wart' on the back of his hand that bleeds.",
    consequence: "In an immunosuppressed adult on sun-exposed skin this must be treated as possible squamous cell carcinoma: do not freeze it, refer urgently for assessment and biopsy.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how human papillomavirus produces a wart and why it can persist for months without inflammation.",
      prompt: "Follow the virus from entry to shedding.",
      keyPoints: ["Entry through microtrauma to basal keratinocytes", "Viral proteins drive proliferation: acanthosis, papillomatosis, hyperkeratosis", "Virions assembled in upper layers and shed with scale", "No cell lysis or viraemia, so little immune signal until T cells respond"],
      model: "HPV reaches basal keratinocytes through small breaks and persists in them. Viral proteins push infected cells to keep dividing as they move upwards, thickening the epidermis and elongating the dermal papillae. New virus is made only in the superficial, soon-to-be-shed cells, without killing them or entering the blood, so the immune system is slow to detect it. Regression follows once a cell-mediated response develops.",
      rule: "A quiet infection of skin that is about to be shed.",
    },
    q2: {
      kind: "recognition",
      stem: "A runner has a tender, hard lesion under the head of a metatarsal. On paring it has a smooth, translucent central core, no black dots, and skin lines pass through it. It hurts most on direct pressure.",
      prompt: "Is this a plantar wart? What is it?",
      keyPoints: ["Skin lines preserved", "No thrombosed capillaries", "Central keratin core", "Pain on direct pressure rather than lateral squeeze"],
      model: "No. This is a corn: a cone of compacted keratin from pressure. Warts interrupt skin lines, show black dots or pinpoint bleeding on paring and are more tender when squeezed from the sides.",
      answerLabel: "Corn, not a wart",
      rule: "Lines through and no dots: corn.",
    },
    q3: {
      kind: "management",
      stem: "A healthy 7-year-old has two painless common warts on one hand. They do not bother her; her father asks what should be done.",
      lead: "Which is the most appropriate advice?",
      options: [
        { text: "No treatment is needed; they are likely to clear on their own", why: "Correct. Spontaneous resolution is usual in children and treatments can hurt." },
        { text: "Surgical excision", why: "Scars, and warts often recur in the scar.", errorType: "application" },
        { text: "Oral aciclovir", why: "Active against herpes viruses, not HPV.", errorType: "knowledge" },
        { text: "Exclude her from swimming lessons", why: "Not necessary; cover the wart if desired.", errorType: "application" },
        { text: "Urgent dermatology referral", why: "Typical warts in a well child do not need referral.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Asymptomatic warts in an immunocompetent child can be left; salicylic acid is offered if treatment is wanted.",
      rule: "Harmless and self-limiting: leaving alone is a treatment plan.",
    },
    q4: {
      kind: "management",
      stem: "A 28-year-old chef has a painful plantar wart and wants treatment. He is otherwise well with normal foot pulses and sensation.",
      lead: "Which is the most appropriate first-line treatment?",
      options: [
        { text: "Daily topical salicylic acid with regular paring", why: "Correct. First-line, self-applied and at least as well supported as other options." },
        { text: "Topical hydrocortisone", why: "No antiviral or keratolytic effect.", errorType: "mechanism" },
        { text: "Oral terbinafine", why: "An antifungal; warts are viral.", errorType: "knowledge" },
        { text: "Wide surgical excision", why: "Leaves a painful scar on a weight-bearing surface.", errorType: "sequencing" },
        { text: "Oral antibiotics", why: "Not a bacterial infection.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Salicylic acid softens and removes infected keratin; cryotherapy is an alternative if it fails or is preferred.",
      rule: "Salicylic acid before the freezer.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 4-year-old has a dozen small, smooth, pearly, dome-shaped papules on the trunk, each with a central dimple.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Molluscum contagiosum", why: "Correct. Smooth umbilicated papules caused by a poxvirus." },
        { text: "Common warts", why: "Warts are rough and hyperkeratotic without a central dimple.", errorType: "discrimination" },
        { text: "Plane warts", why: "Flat-topped, not pearly or umbilicated.", errorType: "discrimination" },
        { text: "Chickenpox", why: "Itchy vesicles in crops with systemic illness.", errorType: "reading" },
        { text: "Milia", why: "Tiny white facial cysts without umbilication.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Surface texture and umbilication separate molluscum from warts; both are self-limiting viral infections of childhood.",
      rule: "Rough is wart; pearly with a dimple is molluscum.",
    },
  },
  levels: {
    "HPV contact plus broken or macerated skin": { beginner: "Wart virus meets a tiny break in the skin" },
    "Virus infects basal keratinocytes": { beginner: "The virus settles in the bottom skin layer" },
    "Keratinocyte proliferation and thickened epidermis": { beginner: "Skin cells multiply and pile up" },
    "Rough hyperkeratotic papule that interrupts skin lines": { beginner: "A rough, hard lump" },
    "Paring or dermoscopy: black dots (thrombosed capillaries)": { beginner: "Tiny black dots inside" },
    "Pain on walking or pressure (plantar warts)": { beginner: "A sore spot on the sole" },
    "Autoinoculation: periungual, linear and mosaic warts": { beginner: "Picking spreads new warts nearby" },
    "Cell-mediated immunity clears the infection": { beginner: "The immune system clears it in time" },
    "Extensive, persistent warts and skin cancer risk in immunosuppression": { beginner: "Many stubborn warts when immunity is low" },
  },
  enquiry: {
    opening: "A wart can sit unchanged for a year and then vanish in a few weeks, sometimes along with every other wart on the body.",
    questions: [
      {
        question: "What finally makes the immune system notice a wart it has ignored for months?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows exactly. The virus hides in skin cells that cause no alarm, and something, perhaps minor damage to the wart, eventually tips off the immune system.",
          student: "HPV avoids detection by not killing cells, not entering the blood and making most of its proteins in superficial cells. Regressing warts contain T-cell infiltrates, and regression of several warts together suggests a systemic cell-mediated response, but the trigger is not defined.",
          advanced: "One hypothesis is that tissue injury, including that from destructive treatments, releases viral antigen with danger signals and so primes T cells; this would explain why treating one wart is sometimes followed by clearance of others, and it underlies contact immunotherapy. The evidence is suggestive rather than conclusive.",
        },
        discriminate: "If injury-driven priming matters, treating a single wart should raise clearance of distant untreated warts compared with no treatment.",
        limits: "High spontaneous clearance makes controlled comparison difficult, and cutaneous HPV immunology is less studied than that of mucosal types.",
        claims: ["SK-WRT-010"],
      },
    ],
  },
  sources: [S.cksWarts, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-WRT-010", text: "Epidermal renewal; HPV transmission, entry through microtrauma and infection of basal keratinocytes; viral life cycle tied to keratinocyte differentiation; histology and clinical types of cutaneous wart; thrombosed capillaries and interrupted skin lines; distinction from corns and molluscum; autoinoculation; spontaneous regression through cell-mediated immunity; behaviour in immunosuppression and link to squamous cell carcinoma. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-WRT-001", text: "Cutaneous warts are HPV infection of keratinocytes, spread by skin contact or contaminated floors; they peak in school years and early adulthood, may resolve at any time (faster in children) and almost never become malignant in immunocompetent people. Diagnosis is clinical by type: common, periungual, plane, filiform, palmar and plantar (verrucae, with dark dots from thrombosed capillaries) and mosaic. Most resolve without treatment; advise on reducing spread. Consider treatment if painful, unsightly, persistent or requested: topical salicylic acid, cryotherapy, or both for non-facial warts in adults and older children (cryotherapy is not recommended for younger children). Refer to dermatology for diagnostic doubt, facial warts, multiple recalcitrant warts with immunocompromise, extensive warts or failure of primary care treatment.", source: "nice-cks-warts-verrucae", locator: "CKS Warts and verrucae: Summary", review: "unreviewed" },
    { id: "SK-WRT-020", text: "Dermoscopy; biopsy of atypical lesions; testing for immunodeficiency; school attendance; salicylic acid duration of about three months and cryotherapy intervals; specialist options; avoiding treatment of feet with poor circulation or neuropathy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
