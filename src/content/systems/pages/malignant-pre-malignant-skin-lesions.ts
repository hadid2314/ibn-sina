import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Malignant and pre-malignant skin lesions (actinic keratosis, Bowen disease, basal cell carcinoma,
 * squamous cell carcinoma, malignant melanoma). Teaching draft, not clinically reviewed.
 * Fast pass: management written from general UK teaching and not yet checked against NICE.
 */
export const malignantPreMalignantSkinLesions: TopicPage = {
  slug: "malignant-pre-malignant-skin-lesions",
  vignette: {
    text:
      "A 58-year-old woman with fair, freckled skin, who worked outdoors abroad for many years, shows her GP a mole on her calf. Her husband noticed that over four months it has grown, its edge has become notched and it now has three shades of brown and black within it. It measures 9 mm and has started to itch. Her other moles all look alike and unlike this one.",
    question: "Which features of this mole matter, and why does the depth of the lesion matter more than its width?",
    reveal:
      "A changing, irregular, multicoloured pigmented lesion that stands out from her other moles: a cancer of the pigment cells until proven otherwise. She needs an urgent suspected cancer referral, and the whole lesion is removed with a narrow margin so that its thickness can be measured under the microscope. Thickness predicts spread because the tumour first grows sideways within the epidermis and only later downwards towards lymphatics and blood vessels. Do not take a partial sample or shave it in primary care.",
  },
  summary: {
    beginner:
      "Years of sunlight damage the DNA of skin cells. Some damaged cells form rough, scaly patches that are not yet cancer but can become one. Others become one of three skin cancers. The commonest grows slowly and almost never spreads. The second can spread if left. The third, melanoma, starts in pigment cells and can spread early, so any mole that changes needs to be seen quickly. Most are cured by cutting them out.",
    student:
      "Ultraviolet (UV) radiation is the main cause of all of these. Pre-malignant: actinic keratosis (AK), a rough, scaly, sandpaper-like patch on sun-exposed skin with partial-thickness keratinocyte dysplasia; and Bowen disease, squamous cell carcinoma (SCC) in situ, a slowly enlarging well-defined red scaly plaque, often on the lower leg of an older woman, with full-thickness dysplasia. Malignant: basal cell carcinoma (BCC), the commonest, a pearly nodule with rolled edge, telangiectasia and central ulceration, locally invasive but very rarely metastatic; SCC, a firm keratotic or ulcerated nodule that may be tender and grows over weeks to months, with a real risk of nodal spread (higher on the ear and lip, in immunosuppression and in chronic wounds); and malignant melanoma, a changing pigmented lesion assessed by ABCDE (asymmetry, border, colour, diameter, evolution) or the weighted 7-point checklist, with prognosis set mainly by Breslow thickness. Suspected melanoma and SCC go on an urgent suspected cancer pathway; a typical low-risk BCC is referred routinely. Diagnosis is histological; treatment is mainly surgical.",
    advanced:
      "UVB produces signature C-to-T transitions at pyrimidine dimers; TP53 mutation is early in the keratinocyte pathway, PTCH1 and Hedgehog signalling drive BCC, and BRAF or NRAS mutations drive most cutaneous melanoma. The simple model of stepwise progression fits AK to SCC reasonably well, but most melanomas arise de novo rather than from a pre-existing naevus, and amelanotic, nodular and acral subtypes break the ABCDE rule. Solid organ transplant recipients have a greatly increased SCC risk, reversing the usual BCC to SCC ratio.",
  },
  normal: {
    beginner: "The top layer of skin is made of cells that divide at the bottom and move up to be shed. Pigment cells among them make melanin, which shields the DNA of the dividing cells from sunlight.",
    student:
      "Keratinocytes arise from the basal layer and differentiate as they move to the surface. Melanocytes sit in the basal layer and pass melanin to keratinocytes, where it caps the nucleus. UV-induced DNA damage is repaired by nucleotide excision repair, and badly damaged cells are removed by p53-dependent apoptosis.",
    advanced: "Immune surveillance removes many transformed clones, which is why immunosuppression raises skin cancer risk; fair skin makes less protective eumelanin and more pheomelanin.",
  },
  keyPoints: [
    "A mole that changes in size, shape or colour is melanoma until proven otherwise; the 'ugly duckling' that differs from the rest is suspicious.",
    "Pearly, rolled edge, telangiectasia: BCC. Firm, keratotic, growing over weeks, sometimes tender: SCC.",
    "Actinic keratosis and Bowen disease are confined to the epidermis and are treated to prevent SCC.",
    "Suspected melanoma or SCC: urgent suspected cancer referral. Remove suspected melanoma whole; do not shave or sample it in primary care.",
    "Breslow thickness is the main prognostic factor in melanoma.",
  ],
  mechanism: [
    {
      id: "uv",
      kind: "trigger",
      label: "UV exposure, fair skin, age, immunosuppression",
      why: {
        beginner: "Sunlight and sunbeds damage skin cells. Fair skin that burns easily has less protection, and the damage adds up over a lifetime.",
        student: "Cumulative exposure drives AK, SCC and most BCC; intermittent intense exposure and sunburn drive melanoma. Other risks: many or atypical naevi, family history, immunosuppression, chronic wounds and scars.",
      },
      claims: ["SK-MAL-010"],
    },
    {
      id: "dna",
      kind: "process",
      label: "DNA damage accumulates in keratinocytes and melanocytes",
      from: [{ id: "uv", verb: "causes mutations, so", type: "causes" }],
      why: {
        beginner: "Sunlight makes spelling mistakes in the cell's DNA. Most are repaired, but some stay and let the cell divide when it should not.",
        student: "Pyrimidine dimers that escape repair give mutations in tumour suppressors and growth pathways (TP53 in keratinocytes, PTCH1 in BCC, BRAF or NRAS in melanoma).",
      },
      claims: ["SK-MAL-010"],
    },
    {
      id: "insitu",
      kind: "process",
      label: "Dysplasia confined to the epidermis: actinic keratosis and Bowen disease",
      from: [{ id: "dna", verb: "in keratinocytes first produces", type: "causes" }],
      why: {
        beginner: "Abnormal cells build up in the top layer only. They show as rough or scaly red patches. They have not broken through, so they cannot spread yet.",
        student: "AK shows partial-thickness dysplasia; Bowen disease is full-thickness (SCC in situ). The basement membrane is intact. A minority progress to invasive SCC.",
      },
      claims: ["SK-MAL-010"],
    },
    {
      id: "scc",
      kind: "process",
      label: "Invasive squamous cell carcinoma",
      from: [{ id: "insitu", verb: "breaches the basement membrane to become", type: "risk" }],
      why: {
        beginner: "The abnormal cells push down into the deeper skin and form a firm, crusted or ulcerated lump that grows over weeks to months.",
        student: "Invasion gives access to lymphatics. Higher-risk features: ear, lip, scars and chronic ulcers, larger and thicker tumours, poor differentiation, perineural invasion, immunosuppression.",
      },
      claims: ["SK-MAL-010"],
    },
    {
      id: "bcc",
      kind: "process",
      label: "Basal cell carcinoma grows slowly and invades locally",
      from: [{ id: "dna", verb: "in basal-type cells produces", type: "causes" }],
      why: {
        beginner: "A slow-growing pearly lump, usually on the face. It almost never spreads round the body but, left for years, eats into the tissue around it.",
        student: "Nodular (pearly, rolled edge, telangiectasia, central ulcer: the 'rodent ulcer'), superficial (thin red scaly plaque on the trunk) and infiltrative or morphoeic (scar-like, ill-defined) types. Metastasis is very rare.",
      },
      claims: ["SK-MAL-010"],
    },
    {
      id: "mel",
      kind: "process",
      label: "Melanoma: radial then vertical growth",
      from: [{ id: "dna", verb: "in melanocytes produces", type: "causes" }],
      predict: "A melanoma spreads sideways in the epidermis before it grows downwards. Which measurement would you expect to predict metastasis best?",
      why: {
        beginner: "The cancer first spreads sideways as a flat, irregular patch. Later it grows downwards, and the deeper it goes the more likely it is to reach vessels and spread.",
        student: "Superficial spreading melanoma has a long radial growth phase; nodular melanoma is vertical from the start and often fails ABCDE. Lentigo maligna melanoma arises on chronically sun-damaged facial skin; acral lentiginous melanoma on palms, soles and under nails, in any skin colour.",
      },
      claims: ["SK-MAL-010"],
    },
    {
      id: "change",
      kind: "sign",
      label: "A new, changing or non-healing lesion",
      from: [
        { id: "mel", verb: "shows as", type: "causes" },
        { id: "scc", verb: "shows as", type: "causes" },
        { id: "bcc", verb: "shows as", type: "causes" },
      ],
      why: {
        beginner: "The warning sign is change: a mole that grows or alters in shape or colour, or a sore or lump that does not heal.",
        student: "7-point checklist: major features (change in size, irregular shape, irregular colour) score 2 each; minor features (diameter 7 mm or more, inflammation, oozing or crusting, change in sensation) score 1 each; a score of 3 or more prompts urgent referral.",
      },
      claims: ["SK-MAL-010", "SK-MAL-020"],
    },
    {
      id: "histo",
      kind: "lab",
      label: "Histology: type, Breslow thickness, margins",
      from: [{ id: "change", verb: "is diagnosed and staged by", type: "reveals" }],
      why: {
        beginner: "The removed lesion is examined under the microscope to name it, measure how deep it goes and check that it is all out.",
        student: "Breslow thickness is measured in millimetres from the granular layer to the deepest tumour cell; ulceration and mitoses add prognostic information. For SCC and BCC the report gives subtype, differentiation, depth, perineural invasion and margins.",
      },
      claims: ["SK-MAL-010"],
    },
    {
      id: "mets",
      kind: "complication",
      label: "Local destruction, nodal and distant metastasis",
      from: [
        { id: "mel", verb: "once deep can cause", type: "risk" },
        { id: "scc", verb: "can cause", type: "risk" },
        { id: "bcc", verb: "if neglected causes local", type: "risk" },
      ],
      why: {
        beginner: "Melanoma and, less often, squamous cancers can spread to lymph glands and other organs. Basal cell cancers destroy nearby tissue such as the nose or eyelid.",
        student: "Melanoma spreads to regional nodes, skin, lung, liver, brain and bone; SCC mainly to regional nodes.",
      },
      claims: ["SK-MAL-010"],
    },
  ],
  mindMap: [
    { label: "Pre-malignant", items: ["Actinic keratosis", "Bowen disease (SCC in situ)", "Lentigo maligna (melanoma in situ)"] },
    { label: "Malignant", items: ["Basal cell carcinoma", "Squamous cell carcinoma", "Malignant melanoma"] },
    { label: "Risk factors", items: ["UV and sunbeds", "Fair skin, red hair", "Many or atypical naevi", "Family history", "Immunosuppression", "Chronic ulcers and scars"] },
    { label: "Melanoma assessment", items: ["ABCDE", "7-point checklist", "Ugly duckling sign", "Dermoscopy", "Breslow thickness"] },
    { label: "Treatments", items: ["Excision", "Mohs micrographic surgery", "Cryotherapy", "Topical fluorouracil or imiquimod", "Photodynamic therapy", "Radiotherapy", "Immunotherapy and targeted therapy"] },
    { label: "Look-alikes", items: ["Seborrhoeic keratosis", "Benign naevus", "Dermatofibroma", "Keratoacanthoma", "Psoriasis or eczema patch"] },
  ],
  presentation: {
    symptoms: [
      { text: "A mole that has changed in size, shape or colour, or a new pigmented lesion in an adult", node: "change", presents: ["skin-lesion"], claims: ["SK-MAL-010"] },
      { text: "A sore, scab or lump that does not heal, or bleeds with minor trauma", node: "change", presents: ["skin-lesion", "skin-ulcer-s"] },
      { text: "Rough, scaly patches on the face, scalp or backs of the hands that are easier felt than seen", node: "insitu" },
      { text: "Itch, tenderness or bleeding in a lesion", node: "change", presents: ["pruritus"] },
    ],
    signs: [
      { text: "Pearly nodule with rolled edge, telangiectasia and central ulcer (BCC)", node: "bcc" },
      { text: "Firm, keratotic or ulcerated, sometimes tender nodule on sun-damaged skin (SCC)", node: "scc" },
      { text: "Well-defined red scaly plaque that does not respond to steroid or antifungal (Bowen disease)", node: "insitu", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Asymmetrical pigmented lesion with irregular border and several colours (melanoma)", node: "mel" },
      { text: "Enlarged regional lymph nodes", node: "mets", presents: ["lymphadenopathy"] },
    ],
    labs: [
      { text: "Histology gives the diagnosis; Breslow thickness stages melanoma", node: "histo" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, full skin examination and dermoscopy",
        shows: {
          beginner: "How the lesion has changed, what it looks like under a magnifying light, and whether there are others.",
          student: "Change over time, risk factors, ABCDE or 7-point checklist, comparison with the person's other naevi, and regional nodes. Dermoscopy by a trained clinician improves accuracy.",
        },
        node: "change",
        claims: ["SK-MAL-010", "SK-MAL-002", "SK-MAL-020"],
      },
    ],
    confirmatory: [
      {
        test: "Excision biopsy of a suspected melanoma (whole lesion, narrow margin), done in secondary care",
        shows: "The diagnosis and the Breslow thickness. Partial biopsies risk missing the thickest part.",
        node: "histo",
        claims: ["SK-MAL-020"],
      },
      { test: "Punch or incisional biopsy where the diagnosis of AK, Bowen disease, BCC or SCC is uncertain", shows: "Type and depth before choosing treatment; typical lesions may be excised directly.", node: "histo", claims: ["SK-MAL-020"] },
    ],
    definitive: [
      { test: "Staging: sentinel lymph node biopsy for thicker melanomas; imaging when spread is suspected", shows: "Microscopic nodal disease and distant metastases, which set the stage and the place of systemic treatment.", node: "mets", claims: ["SK-MAL-002"] },
      { test: "Tumour genetics (for example BRAF) in advanced melanoma", shows: "Whether targeted therapy is an option.", node: "mel", claims: ["SK-MAL-002"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected melanoma or SCC: urgent suspected cancer referral to dermatology; do not biopsy or shave a suspected melanoma in primary care", claims: ["SK-MAL-001", "SK-MAL-020"] },
      { action: "Suspected BCC: non-urgent referral; consider a suspected cancer pathway referral only if delay could matter because of site or size", claims: ["SK-MAL-001"] },
    ],
    firstLine: [
      { action: "Actinic keratosis: sun protection and emollient for mild lesions; topical fluorouracil, imiquimod or diclofenac gel for fields of lesions; cryotherapy for a few discrete lesions", claims: ["SK-MAL-020"] },
      { action: "Bowen disease: topical fluorouracil or imiquimod, cryotherapy, curettage, photodynamic therapy or excision, chosen by site and healing (the lower leg heals poorly)", claims: ["SK-MAL-020"] },
      { action: "BCC: surgical excision with a margin; Mohs micrographic surgery for high-risk facial, recurrent or ill-defined tumours; topical treatment or photodynamic therapy for superficial low-risk lesions; radiotherapy when surgery is unsuitable", claims: ["SK-MAL-020"] },
      { action: "SCC: surgical excision with a margin; radiotherapy as an alternative or adjuvant in selected cases; examine regional nodes", claims: ["SK-MAL-020"] },
    ],
    definitive: [
      { action: "Melanoma: wide local excision of the scar, with a clinical margin of 0.5 cm for stage 0, 1 cm for stage I and 2 cm for stage II, after discussion at a skin cancer multidisciplinary team meeting", claims: ["SK-MAL-002"] },
      { action: "Education on sun protection and skin self-examination; follow-up by stage; check vitamin D advice for people avoiding the sun", claims: ["SK-MAL-020"] },
    ],
    escalation: [
      { action: "Nodal or metastatic melanoma: immune checkpoint inhibitors, or BRAF and MEK inhibitors when a BRAF mutation is present; surgery or radiotherapy for selected sites", claims: ["SK-MAL-020"] },
      { action: "Immunosuppressed people (for example transplant recipients): regular skin surveillance and a low threshold for biopsy", claims: ["SK-MAL-020"] },
    ],
  },
  reasoning: [
    { answer: "Keratinocytes renew the epidermis from the basal layer; melanin from melanocytes shields their DNA, and repair and apoptosis remove UV damage." },
    { answer: "UV-induced mutations that escape repair let keratinocytes or melanocytes proliferate: first within the epidermis (AK, Bowen disease, in situ melanoma), then through the basement membrane." },
    { answer: "BCC destroys locally; SCC can reach regional nodes; melanoma metastasises early once it grows vertically, so thickness predicts outcome." },
    { answer: "A new, changing or non-healing lesion on sun-exposed skin: scaly patch, pearly nodule, keratotic nodule or irregular pigmented lesion." },
    { answer: "Seborrhoeic keratosis (stuck-on, waxy), benign naevus, dermatofibroma, keratoacanthoma, pyogenic granuloma, and a patch of psoriasis, eczema or tinea for Bowen disease." },
    { answer: "A changing pigmented lesion, a rapidly growing or tender keratotic nodule, a pigmented streak in a nail or a non-healing lesion on the sole, and any lesion in an immunosuppressed person." },
    { answer: "Refer by suspected type, confirm by histology, remove completely with a margin appropriate to the tumour, treat pre-malignant fields, and prevent the next lesion with sun protection." },
    { answer: "Thickness and nodal status in melanoma, high-risk site or histology in SCC and BCC, immunosuppression, and whether the site will heal or tolerate surgery." },
  ],
  twist: {
    change: "The lesion is instead a pink, dome-shaped, non-pigmented nodule on her calf that has doubled in size in six weeks and bleeds.",
    consequence: "Lack of pigment does not exclude melanoma: nodular and amelanotic melanomas grow vertically from the start and fail the ABCDE rule. A rapidly growing firm nodule still needs urgent referral and excision.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why Breslow thickness, rather than the diameter of a melanoma, predicts the risk of metastasis.",
      prompt: "Where does the tumour grow first, and where are the vessels?",
      keyPoints: ["Radial growth within the epidermis first", "The epidermis has no blood vessels or lymphatics", "Vertical growth takes cells into the dermis", "Deeper tumour means more access to lymphatics and blood vessels"],
      model: "Most melanomas first spread sideways within the epidermis, which has no lymphatics or blood vessels, so a wide thin lesion has had little chance to spread. Once cells grow vertically into the dermis they reach lymphatic and blood vessels, and the deeper the invasion the greater the chance of nodal and distant metastasis. Breslow thickness measures that depth.",
      rule: "Depth, not width, sets melanoma prognosis.",
    },
    q2: {
      kind: "recognition",
      stem: "A 74-year-old retired gardener has a slowly enlarging, shiny, pearly nodule beside his nose with fine blood vessels over it and a central crust that bleeds and never quite heals. It has been there for two years.",
      prompt: "What is the most likely diagnosis, and how does it behave?",
      keyPoints: ["Pearly nodule with telangiectasia", "Rolled edge and central ulcer", "Slow growth over years", "Locally invasive, very rarely metastatic"],
      model: "A nodular basal cell carcinoma. It grows slowly and almost never metastasises but invades and destroys local tissue, so on the central face it is removed with careful margin control.",
      answerLabel: "Basal cell carcinoma",
      rule: "Pearly, rolled edge, telangiectasia: BCC.",
    },
    q3: {
      kind: "management",
      stem: "A GP sees a 45-year-old man with a 10 mm pigmented lesion on his back that has an irregular outline, two colours and has grown over three months.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent suspected cancer referral to dermatology", why: "Correct. A changing irregular pigmented lesion is suspected melanoma and should be removed whole by a specialist." },
        { text: "Shave biopsy in the surgery", why: "A shave cuts through the lesion, so the thickness cannot be measured.", errorType: "sequencing" },
        { text: "Photograph and review in three months", why: "Delays diagnosis of a lesion that already meets referral features.", errorType: "application" },
        { text: "Cryotherapy", why: "Destroys the lesion without histology.", errorType: "knowledge" },
        { text: "Routine dermatology referral", why: "Routine referral suits a typical low-risk BCC, not suspected melanoma.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Change in size, irregular shape and irregular colour are all major features on the 7-point checklist.",
      rule: "Suspected melanoma: refer urgently, excise whole.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A 70-year-old woman has a 2 cm sharply defined, red, scaly, flat plaque on her shin that has enlarged slowly over three years. It is not itchy and has not changed with steroid cream or antifungal cream.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Bowen disease", why: "Correct. A solitary, persistent, well-defined scaly plaque on the lower leg of an older woman is typical of SCC in situ." },
        { text: "Discoid eczema", why: "Usually itchy, multiple and steroid-responsive.", errorType: "discrimination" },
        { text: "Tinea corporis", why: "Has a raised scaly edge with central clearing and responds to antifungal.", errorType: "discrimination" },
        { text: "Chronic plaque psoriasis", why: "Usually multiple symmetrical plaques on extensor surfaces with silvery scale.", errorType: "discrimination" },
        { text: "Superficial spreading melanoma", why: "Would be pigmented and irregular rather than a uniform red scaly plaque.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A single 'eczema' or 'psoriasis' patch that does not respond to treatment should be biopsied.",
      rule: "A lone scaly plaque that will not clear: think Bowen disease.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 52-year-old man had a kidney transplant eight years ago and takes long-term immunosuppression. He has a tender, firm, crusted nodule on the rim of his ear that has grown over six weeks.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Squamous cell carcinoma", why: "Correct. A rapidly growing tender keratotic nodule on the ear in an immunosuppressed person is SCC until proven otherwise." },
        { text: "Basal cell carcinoma", why: "Grows over years, is rarely tender and is typically pearly.", errorType: "discrimination" },
        { text: "Actinic keratosis", why: "A flat rough patch, not a firm growing nodule; tenderness and thickening suggest invasion.", errorType: "threshold" },
        { text: "Seborrhoeic keratosis", why: "Waxy, stuck-on and painless; uncommon on the ear rim.", errorType: "discrimination" },
        { text: "Chondrodermatitis nodularis helicis", why: "A tender ear nodule from pressure, but it is small and stable; rapid growth in a transplant recipient mandates biopsy.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Immunosuppression greatly raises SCC risk and the ear is a high-risk site for spread.",
      rule: "Transplant plus growing keratotic nodule: SCC.",
    },
  },
  levels: {
    "UV exposure, fair skin, age, immunosuppression": { beginner: "Years of sun on skin that burns easily" },
    "DNA damage accumulates in keratinocytes and melanocytes": { beginner: "Sun damage builds up in skin cells" },
    "Dysplasia confined to the epidermis: actinic keratosis and Bowen disease": { beginner: "Abnormal cells in the top layer only: rough or scaly patches" },
    "Invasive squamous cell carcinoma": { beginner: "A cancer that pushes into deeper skin" },
    "Basal cell carcinoma grows slowly and invades locally": { beginner: "A slow pearly lump that damages nearby tissue" },
    "Melanoma: radial then vertical growth": { beginner: "A pigment-cell cancer spreads sideways, then down" },
    "A new, changing or non-healing lesion": { beginner: "A mole that changes or a sore that will not heal" },
    "Histology: type, Breslow thickness, margins": { beginner: "The microscope names it and measures its depth" },
    "Local destruction, nodal and distant metastasis": { beginner: "Damage nearby or spread to glands and organs" },
  },
  enquiry: {
    opening: "People are told that moles turn into melanoma, yet most melanomas do not start in a mole at all.",
    questions: [
      {
        question: "If most melanomas arise on previously normal skin, why does having many moles raise the risk?",
        status: "established",
        answer: {
          beginner: "Having lots of moles shows that the skin's pigment cells are prone to overgrowing and have had a lot of sun. The risk is in the skin as a whole, not mainly in each mole.",
          student: "Naevus count is a marker of constitutional and UV-related melanocyte susceptibility. Only a minority of melanomas show an associated naevus on histology, so removing naevi prophylactically does not remove the risk; surveillance looks for new and changing lesions anywhere.",
          advanced: "Benign naevi commonly carry a BRAF mutation yet remain growth-arrested by oncogene-induced senescence; progression requires further events such as loss of CDKN2A or TERT promoter mutation. The fraction of melanomas that are naevus-associated varies between series and with how hard pathologists look.",
        },
        discriminate: "Sequential photography and histology showing whether a melanoma appeared within a documented naevus or on blank skin.",
        limits: "A growing melanoma can obliterate the naevus it arose from, so histology underestimates naevus-associated cases.",
        claims: ["SK-MAL-010"],
      },
    ],
  },
  sources: [S.ng14, S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-MAL-010", text: "UV-induced carcinogenesis in keratinocytes and melanocytes; clinical and histological features of actinic keratosis, Bowen disease, basal cell carcinoma, squamous cell carcinoma and melanoma subtypes; ABCDE and the weighted 7-point checklist; Breslow thickness as the main prognostic factor; risk in immunosuppression; naevi as risk markers. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-MAL-001", text: "NICE NG12 (updated April 2026): refer on the suspected cancer pathway for a suspicious pigmented lesion scoring 3 or more on the weighted 7-point checklist (major features 2 points each: change in size, irregular shape, irregular colour; minor 1 point each: diameter 7 mm or more, inflammation, oozing, change in sensation), or if dermoscopy suggests melanoma; consider it for a lesion suggesting nodular melanoma or squamous cell carcinoma. For suspected basal cell carcinoma (rolled edge ulcer, fine surface vessels, pearly nodule) consider non-urgent referral, and a suspected cancer pathway referral only if delay could matter because of site or size.", source: "nice-ng12", locator: "Recommendations 1.7.1 to 1.7.7", review: "unreviewed" },
    { id: "SK-MAL-002", text: "NICE NG14: assess pigmented lesions in secondary care with dermoscopy, using baseline photography and review at 3 months for an atypical lesion not needing excision. Do not offer imaging or sentinel lymph node biopsy for stage IA melanoma; consider sentinel node biopsy for Breslow thickness 0.8 to 1.0 mm with ulceration, lymphovascular invasion or mitotic index 2 or more, and above 1.0 mm. CT staging: consider for stage IIB, offer for stage IIC to IV. BRAF analysis: not for stage IA or IB, consider for IIA, do for IIB to IV. Excision clinical margins: at least 0.5 cm for stage 0, 1 cm for stage I, 2 cm for stage II (1 cm if 2 cm would cause unacceptable morbidity); consider topical imiquimod for stage 0 if surgery is unacceptable.", source: "nice-ng14", locator: "Recommendations 1.3.1 to 1.3.10, 1.4.1 to 1.4.7, 1.5.1 to 1.5.4", review: "unreviewed" },
    { id: "SK-MAL-020", text: "No partial biopsy of suspected melanoma in primary care; systemic therapy for advanced melanoma; topical, destructive and surgical options for actinic keratosis, Bowen disease, BCC and SCC; surveillance in immunosuppression. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
