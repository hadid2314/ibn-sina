import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Benign skin lesions: melanocytic naevi, epidermoid cyst, dermatofibroma, seborrhoeic keratosis and
 * actinic keratosis (which is pre-malignant but grouped here by the content map).
 * Teaching draft, not clinically reviewed. Investigation and management are general UK teaching,
 * not yet checked against guidance.
 */
export const benignSkinLesion: TopicPage = {
  slug: "benign-skin-lesion",
  vignette: {
    text:
      "A 68-year-old retired gardener asks about several 'new moles'. On his back are a dozen brown, warty, greasy-looking plaques that seem stuck on to the skin; he says they have appeared slowly over ten years and sometimes catch on his shirt. On his bald scalp are several rough, sandpaper-like pink patches that are easier to feel than to see. A firm brown nodule on his shin, present for years, dimples inwards when pinched.",
    question: "Which of these can be left alone, and which one carries a risk that needs treating?",
    reveal:
      "Three different lesions. The stuck-on warty plaques are seborrhoeic keratoses and the dimpling nodule is a dermatofibroma: both are harmless overgrowths that need only reassurance. The rough scalp patches are actinic keratoses: sun-damaged keratinocytes with a small risk of becoming squamous cell carcinoma, so they are treated and the whole sun-exposed skin is checked and protected.",
  },
  summary: {
    beginner:
      "Most lumps, bumps and moles on the skin are harmless overgrowths of one type of skin cell. The common ones are moles, seborrhoeic keratoses ('stuck-on' warty patches of older age), dermatofibromas (firm bumps on the legs) and skin cysts. Actinic keratoses are rough sun-damage patches that can occasionally turn into skin cancer. The skill is recognising the harmless ones and spotting the lesion that is changing.",
    student:
      "Benign lesions are named by their cell of origin. Melanocytic naevi: nests of melanocytes (junctional flat, compound raised and pigmented, intradermal skin-coloured dome). Seborrhoeic keratosis: benign keratinocyte proliferation, stuck-on, warty, with keratin plugs. Dermatofibroma: dermal fibrohistiocytic nodule, dimple sign. Epidermoid cyst: keratin-filled cyst lined by epidermis with a central punctum. Actinic keratosis (AK): ultraviolet (UV) induced keratinocyte dysplasia, pre-malignant. Diagnosis is clinical with dermoscopy; assess pigmented lesions with ABCDE or the weighted 7-point checklist and refer suspected melanoma on an urgent suspected cancer pathway. Treat benign lesions only for symptoms or doubt; treat AK and protect from sun.",
    advanced:
      "The benign and malignant categories are ends of a spectrum. Benign naevi carry the same driver mutations (for example in BRAF) as many melanomas but are held in oncogene-induced senescence; seborrhoeic keratoses carry oncogenic mutations yet essentially never become malignant; and AK is regarded by many pathologists as squamous cell carcinoma in situ at its earliest stage. Mutation alone therefore does not define malignancy.",
  },
  normal: {
    beginner: "Skin has an outer layer of cells that make keratin, pigment cells scattered along its base, and a deeper layer of fibres, hair follicles and glands. Each cell type normally divides only enough to replace itself.",
    student:
      "Keratinocytes mature upward from the basal layer and are shed. Melanocytes sit singly along the basal layer and pass melanin to keratinocytes. Dermal fibroblasts maintain collagen. Hair follicles open at the surface through the infundibulum.",
    advanced: "UV-induced DNA damage is normally repaired or the cell is removed by p53-dependent apoptosis.",
  },
  keyPoints: [
    "Stuck-on, warty, greasy plaque in an older adult: seborrhoeic keratosis.",
    "Firm leg nodule that dimples when pinched: dermatofibroma.",
    "Mobile lump with a central punctum: epidermoid cyst.",
    "Rough, gritty patch on sun-exposed skin: actinic keratosis, pre-malignant.",
    "A changing or 'ugly duckling' pigmented lesion: urgent suspected cancer referral, not a shave biopsy.",
  ],
  mechanism: [
    {
      id: "causes",
      kind: "trigger",
      label: "Genes, age, sunlight and minor injury",
      why: {
        beginner: "Moles are largely inherited and brought out by sun in childhood. Sun damage and age bring the others.",
        student: "Naevus count reflects genetics, fair skin and childhood sun exposure. Seborrhoeic keratoses rise with age; cumulative UV causes AK; dermatofibromas may follow insect bites or minor trauma.",
      },
      claims: ["SK-BSL-010"],
    },
    {
      id: "clone",
      kind: "process",
      label: "Limited overgrowth of one skin cell type",
      from: [{ id: "causes", verb: "prompt", type: "causes" }],
      predict: "The cells carry a growth mutation, yet the lesion stops growing. What does that tell you?",
      why: {
        beginner: "One kind of cell multiplies for a while, then stops. The cells stay in place and do not invade.",
        student: "A clonal proliferation that remains symmetrical, ordered and confined, with growth arrested by senescence. This is the difference from malignancy.",
      },
      claims: ["SK-BSL-010"],
    },
    {
      id: "naevus",
      kind: "sign",
      label: "Melanocytic naevus (mole)",
      from: [{ id: "clone", verb: "of melanocytes forms", type: "causes" }],
      why: {
        beginner: "A cluster of pigment cells. Moles are usually even in colour and shape and stay the same for years.",
        student: "Nests at the dermo-epidermal junction (junctional: flat, brown), in both layers (compound: raised, pigmented) or dermis only (intradermal: dome-shaped, skin-coloured). Naevi mature and fade with age.",
      },
      claims: ["SK-BSL-010"],
    },
    {
      id: "sebk",
      kind: "sign",
      label: "Seborrhoeic keratosis",
      from: [{ id: "clone", verb: "of keratinocytes forms", type: "causes" }],
      why: "A benign epidermal thickening: well-defined, stuck-on, warty or greasy surface with keratin-filled pits, colour from tan to black, usually multiple on the trunk and face of older adults. No malignant potential.",
      claims: ["SK-BSL-010"],
    },
    {
      id: "df",
      kind: "sign",
      label: "Dermatofibroma",
      from: [{ id: "clone", verb: "of dermal fibroblasts forms", type: "causes" }],
      why: "A firm dermal nodule, often on the lower leg, tethered to the overlying skin so that squeezing the sides makes it dimple downward. Often a pale centre with a brown rim.",
      claims: ["SK-BSL-010"],
    },
    {
      id: "cyst",
      kind: "sign",
      label: "Epidermoid cyst",
      from: [{ id: "clone", verb: "of follicle-opening epidermis makes", type: "causes" }],
      why: {
        beginner: "A small sac under the skin lined with skin cells that fills with cheesy keratin. It often has a tiny dark opening on top.",
        student: "A cyst lined by stratified squamous epithelium derived from the follicular infundibulum, attached to the skin, with a central punctum. Rupture releases keratin and causes painful inflammation that mimics, and can become, an abscess.",
      },
      claims: ["SK-BSL-010"],
    },
    {
      id: "ak",
      kind: "process",
      label: "Actinic keratosis: sun-damaged, dysplastic keratinocytes",
      from: [{ id: "causes", verb: "years of UV mutate keratinocytes, giving", type: "causes" }],
      why: {
        beginner: "Years of sun damage the DNA of surface skin cells. They grow in a disordered way and make a rough, scaly patch.",
        student: "UV signature mutations (including in p53) produce partial-thickness epidermal dysplasia: rough, adherent scale on an erythematous base on the scalp, face, ears and backs of hands. Many regress; a few progress.",
      },
      claims: ["SK-BSL-010"],
    },
    {
      id: "dermoscopy",
      kind: "lab",
      label: "Dermoscopy and histology: symmetry and order",
      from: [{ id: "clone", verb: "is confirmed by", type: "reveals" }],
      why: "Benign lesions show a regular, symmetrical pattern on dermoscopy and orderly, non-invasive architecture on histology. Asymmetry of structure and colour raises suspicion.",
      claims: ["SK-BSL-020"],
    },
    {
      id: "malignant",
      kind: "complication",
      label: "Malignant change or a missed skin cancer",
      from: [
        { id: "ak", verb: "can progress to squamous cell carcinoma", type: "risk" },
        { id: "naevus", verb: "rarely transforms to, or is mimicked by, melanoma", type: "risk" },
      ],
      why: {
        beginner: "A sun-damage patch that thickens or becomes sore may have become a skin cancer. A mole that changes may be a melanoma.",
        student: "AK that becomes indurated, tender, ulcerated or rapidly growing suggests invasive squamous cell carcinoma. Melanoma can arise within a naevus but more often appears as a new lesion; the practical danger is false reassurance.",
      },
      claims: ["SK-BSL-010"],
    },
  ],
  mindMap: [
    { label: "By cell of origin", items: ["Melanocyte: naevus", "Keratinocyte: seborrhoeic keratosis, actinic keratosis", "Fibroblast: dermatofibroma", "Follicle: epidermoid cyst"] },
    { label: "Naevus types", items: ["Congenital", "Junctional", "Compound", "Intradermal", "Atypical (dysplastic)", "Halo", "Blue"] },
    { label: "ABCDE", items: ["Asymmetry", "Border irregular", "Colour variation", "Diameter enlarging", "Evolving"] },
    { label: "7-point checklist", items: ["Major: change in size", "Major: irregular shape", "Major: irregular colour", "Minor: diameter 7 mm or more", "Minor: inflammation", "Minor: oozing", "Minor: change in sensation"] },
    { label: "Actinic keratosis treatment", items: ["Sun protection", "Topical fluorouracil", "Imiquimod", "Cryotherapy", "Photodynamic therapy"] },
    { label: "Must not miss", items: ["Melanoma", "Squamous cell carcinoma", "Basal cell carcinoma", "Bowen disease"] },
  ],
  presentation: {
    symptoms: [
      { text: "A new or long-standing spot, mole or lump noticed by the patient or a relative", node: "clone", presents: ["skin-lesion"] },
      { text: "Catching on clothing, itching or cosmetic concern", node: "sebk" },
      { text: "A lump under the skin that intermittently discharges or becomes red and painful", node: "cyst", presents: ["subcutaneous-lump"] },
      { text: "A mole that has changed in size, shape or colour", node: "malignant" },
    ],
    signs: [
      { text: "Symmetrical, evenly pigmented macule or papule, similar to the patient's other moles", node: "naevus" },
      { text: "Stuck-on warty plaque with keratin plugs", node: "sebk" },
      { text: "Firm dermal nodule with the dimple sign", node: "df" },
      { text: "Dome-shaped mobile lump with a central punctum", node: "cyst" },
      { text: "Rough scaly erythematous patches on sun-exposed skin", node: "ak" },
    ],
    labs: [
      { text: "Regular, symmetrical dermoscopic pattern", node: "dermoscopy" },
      { text: "Histology after excision: orderly, non-invasive proliferation", node: "dermoscopy" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of change and risk (skin type, sun and sunbed exposure, immunosuppression, family or personal history of skin cancer) and full skin examination",
        shows: {
          beginner: "Whether the spot is new or changing, and whether this person is at higher risk of skin cancer.",
          student: "Change is the most important symptom. Compare with the patient's other lesions: the 'ugly duckling' that differs from the rest deserves attention.",
        },
        node: "malignant",
        claims: ["SK-BSL-020"],
      },
      { test: "ABCDE or weighted 7-point checklist for pigmented lesions (major features score 2, minor 1; 3 or more is suspicious)", shows: "A structured threshold for referral. Refer on clinical suspicion even with a low score.", node: "naevus", claims: ["SK-BSL-001", "SK-BSL-020"] },
    ],
    confirmatory: [
      { test: "Dermoscopy by a trained clinician; clinical photography for monitoring", shows: "Pattern features that separate seborrhoeic keratosis, naevus, dermatofibroma and melanoma more accurately than the naked eye.", node: "dermoscopy", claims: ["SK-BSL-002", "SK-BSL-020"] },
    ],
    definitive: [
      { test: "Complete excision biopsy with histology when there is diagnostic doubt", shows: "The diagnosis and, for melanoma, the thickness. Do not shave, punch or partly sample a suspected melanoma outside specialist care.", node: "dermoscopy", claims: ["SK-BSL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected melanoma or squamous cell carcinoma: urgent suspected cancer referral to dermatology", claims: ["SK-BSL-001", "SK-BSL-020"] },
      { action: "Acutely inflamed or infected cyst: incision and drainage if there is an abscess; antibiotics if there is surrounding cellulitis; excise later when settled", claims: ["SK-BSL-020"] },
    ],
    firstLine: [
      { action: "Confidently benign naevus, seborrhoeic keratosis or dermatofibroma: explain, reassure, advise on self-monitoring and when to return", claims: ["SK-BSL-020"] },
      { action: "Actinic keratosis: sun protection and emollient; lesion-directed cryotherapy, or field treatment with topical fluorouracil or imiquimod for multiple lesions", claims: ["SK-BSL-020"] },
    ],
    definitive: [
      { action: "Symptomatic benign lesions: cryotherapy or curettage for seborrhoeic keratosis; excision of a cyst with its entire wall to prevent recurrence", claims: ["SK-BSL-020"] },
      { action: "Send every excised pigmented lesion for histology", claims: ["SK-BSL-020"] },
    ],
    escalation: [
      { action: "Refer if the diagnosis is uncertain, an actinic keratosis is thick, tender or not responding (possible squamous cell carcinoma), or the patient is immunosuppressed with many lesions", claims: ["SK-BSL-020"] },
      { action: "People with many or atypical naevi or a strong family history: specialist surveillance and sun-protection advice", claims: ["SK-BSL-020"] },
    ],
  },
  reasoning: [
    { answer: "Each skin cell type divides only to replace itself, and UV damage is repaired or the cell removed." },
    { answer: "One cell type overgrows locally but stays ordered and confined; in actinic keratosis UV-mutated keratinocytes become dysplastic." },
    { answer: "Most do nothing; cysts can rupture and inflame; actinic keratosis can become squamous cell carcinoma; a melanoma can be mistaken for a mole." },
    { answer: "A stable, symmetrical lesion with the pattern of its type: stuck-on plaque, dimpling nodule, punctum, rough sun-exposed patch." },
    { answer: "Melanoma, pigmented basal cell carcinoma, squamous cell carcinoma, Bowen disease, viral wart, lipoma." },
    { answer: "Change in size, shape or colour, an ugly duckling, bleeding or ulceration, a new pigmented lesion in an adult, a tender thickened keratosis." },
    { answer: "Recognise and reassure when confident; treat for symptoms; treat actinic damage as a field; excise completely when in doubt." },
    { answer: "Any suspicion of melanoma changes the route to urgent specialist assessment; immunosuppression lowers every threshold." },
  ],
  twist: {
    change: "One of the brown lesions on the gardener's back is flat rather than stuck-on, has three shades of brown and a notched edge, and his wife says it was not there last year.",
    consequence: "A new, asymmetrical, multicoloured lesion that differs from its neighbours is a melanoma until proven otherwise. He needs an urgent suspected cancer referral; freezing or shaving it would destroy the information needed for staging.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why actinic keratosis is treated while seborrhoeic keratosis is left alone, although both arise from keratinocytes.",
      prompt: "What is different about the cells?",
      keyPoints: ["Seborrhoeic keratosis: ordered benign proliferation, no dysplasia", "Actinic keratosis: UV-induced mutations and dysplasia", "AK can progress to invasive squamous cell carcinoma", "AK marks field damage across sun-exposed skin"],
      model: "A seborrhoeic keratosis is an orderly thickening of normal-looking keratinocytes with no malignant potential. An actinic keratosis is made of UV-mutated, dysplastic keratinocytes confined to the epidermis; a small proportion invade to become squamous cell carcinoma, and its presence signals that the surrounding sun-exposed skin carries the same damage.",
      rule: "Order is safe; dysplasia is not.",
    },
    q2: {
      kind: "recognition",
      stem: "A 35-year-old woman has a 6 mm firm brown nodule on her shin for three years. Pinching the skin either side makes it sink inward.",
      prompt: "What is it and what should be done?",
      keyPoints: ["Firm dermal nodule on the leg", "Dimple sign", "Stable for years", "Reassure"],
      model: "A dermatofibroma. The dimple sign and long stability are characteristic; reassurance is all that is needed unless it changes.",
      answerLabel: "Dermatofibroma",
      rule: "Pinch and it dimples.",
    },
    q3: {
      kind: "management",
      stem: "A 40-year-old has a 9 mm mole on his calf that has grown and darkened at one edge over three months.",
      lead: "What is the most appropriate action in primary care?",
      options: [
        { text: "Urgent suspected cancer referral to dermatology", why: "Correct. A changing pigmented lesion needs specialist assessment and complete excision." },
        { text: "Shave biopsy in the surgery", why: "Partial sampling prevents accurate measurement of thickness.", errorType: "application" },
        { text: "Cryotherapy", why: "Destroys the lesion without histology.", errorType: "application" },
        { text: "Photograph and review in six months", why: "Change has already been documented; delay risks deeper invasion.", errorType: "sequencing" },
        { text: "Reassure because it is under 10 mm", why: "Size alone never excludes melanoma; change is the key feature.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Change in size and colour are major features on the 7-point checklist; refer urgently and do not partially biopsy.",
      rule: "Changing mole: refer, do not shave.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A 72-year-old woman has a 2 cm dark brown plaque on her back with a waxy, warty surface, a sharply defined edge and small keratin-filled pits. It looks as if it could be picked off. She has several similar lesions.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Seborrhoeic keratosis", why: "Correct. Stuck-on, warty, keratin plugs, multiple, older adult." },
        { text: "Malignant melanoma", why: "Melanoma is usually smooth-surfaced, asymmetrical and unlike the neighbours; refer if in doubt.", errorType: "discrimination" },
        { text: "Actinic keratosis", why: "Rough pink scale on sun-exposed sites, not a dark stuck-on plaque.", errorType: "discrimination" },
        { text: "Dermatofibroma", why: "A firm dermal nodule that dimples, typically on the leg.", errorType: "discrimination" },
        { text: "Epidermoid cyst", why: "A subcutaneous lump with a punctum, not a surface plaque.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "The stuck-on appearance with keratin plugs and multiple similar lesions defines seborrhoeic keratosis.",
      rule: "Stuck-on and warty: seborrhoeic keratosis.",
    },
    q5: {
      kind: "management",
      stem: "A 70-year-old man has six thin, rough, scaly pink patches across his bald scalp. None is thickened or tender.",
      lead: "Which is the most appropriate management?",
      options: [
        { text: "Sun protection and field treatment with topical fluorouracil", why: "Correct. Multiple thin actinic keratoses are treated as a field." },
        { text: "Reassure and discharge without advice", why: "They are pre-malignant and mark sun-damaged skin.", errorType: "knowledge" },
        { text: "Urgent wide local excision of each lesion", why: "Excessive for thin, non-suspicious actinic keratoses.", errorType: "threshold" },
        { text: "Oral antifungal", why: "This is not a fungal infection.", errorType: "guessing" },
        { text: "Potent topical corticosteroid long term", why: "Does not treat dysplasia.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Treat the field and protect from sun; a lesion that thickens, ulcerates or becomes tender needs assessment for squamous cell carcinoma.",
      rule: "Many keratoses: treat the field.",
    },
  },
  levels: {
    "Genes, age, sunlight and minor injury": { beginner: "Genes, age, sun and small injuries" },
    "Limited overgrowth of one skin cell type": { beginner: "One kind of skin cell overgrows, then stops" },
    "Melanocytic naevus (mole)": { beginner: "A mole" },
    "Seborrhoeic keratosis": { beginner: "A stuck-on warty patch of older age" },
    "Dermatofibroma": { beginner: "A firm harmless bump, often on the leg" },
    "Epidermoid cyst": { beginner: "A skin cyst filled with keratin" },
    "Actinic keratosis: sun-damaged, dysplastic keratinocytes": { beginner: "A rough sun-damage patch" },
    "Dermoscopy and histology: symmetry and order": { beginner: "A magnified look shows a regular pattern" },
    "Malignant change or a missed skin cancer": { beginner: "A few change into, or hide, skin cancer" },
  },
  enquiry: {
    opening: "Patients are told to watch their moles, which implies that melanoma grows out of them.",
    questions: [
      {
        question: "Do most melanomas arise from an existing mole?",
        status: "established",
        answer: {
          beginner: "No. Most melanomas appear as a new spot on skin that looked normal. Having lots of moles still matters, because it shows the skin is at higher risk overall.",
          student: "Histological series find remnants of a naevus in only a minority of melanomas; most arise de novo. A high naevus count and atypical naevi are markers of risk for the person rather than each mole being a precursor, which is why prophylactic removal of ordinary moles is not done.",
          advanced: "The exact proportion varies between series, partly because a growing melanoma can obliterate its precursor. The risk that any single common naevus transforms over a lifetime is very low. Surveillance therefore looks for new and changing lesions across the whole skin, not only at existing moles.",
        },
        discriminate: "Serial total-body photography shows whether a melanoma occupies the site of a previously photographed naevus or previously clear skin.",
        limits: "Histology underestimates naevus origin when the precursor has been overgrown; no figures are quoted here.",
        claims: ["SK-BSL-010"],
      },
    ],
  },
  sources: [S.ng14, S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-BSL-010", text: "Normal epidermal and dermal cell populations; cell of origin, appearance and natural history of melanocytic naevi, seborrhoeic keratosis, dermatofibroma, epidermoid cyst and actinic keratosis; senescence in benign naevi; progression of actinic keratosis to squamous cell carcinoma; relation of naevi to melanoma; differential diagnosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-BSL-001", text: "NICE NG12 (updated April 2026): refer on the suspected cancer pathway for a suspicious pigmented lesion scoring 3 or more on the weighted 7-point checklist (major features 2 points each: change in size, irregular shape, irregular colour; minor 1 point each: diameter 7 mm or more, inflammation, oozing, change in sensation), or if dermoscopy suggests melanoma; consider it for a lesion suggesting nodular melanoma or squamous cell carcinoma. For suspected basal cell carcinoma (rolled edge ulcer, fine surface vessels, pearly nodule) consider non-urgent referral, and a suspected cancer pathway referral only if delay could matter because of site or size.", source: "nice-ng12", locator: "Recommendations 1.7.1 to 1.7.7", review: "unreviewed" },
    { id: "SK-BSL-002", text: "NICE NG14: assess pigmented lesions in secondary care with dermoscopy, using baseline photography and review at 3 months for an atypical lesion not needing excision. Do not offer imaging or sentinel lymph node biopsy for stage IA melanoma; consider sentinel node biopsy for Breslow thickness 0.8 to 1.0 mm with ulceration, lymphovascular invasion or mitotic index 2 or more, and above 1.0 mm. CT staging: consider for stage IIB, offer for stage IIC to IV. BRAF analysis: not for stage IA or IB, consider for IIA, do for IIB to IV. Excision clinical margins: at least 0.5 cm for stage 0, 1 cm for stage I, 2 cm for stage II (1 cm if 2 cm would cause unacceptable morbidity); consider topical imiquimod for stage 0 if surgery is unacceptable.", source: "nice-ng14", locator: "Recommendations 1.3.1 to 1.3.10, 1.4.1 to 1.4.7, 1.5.1 to 1.5.4", review: "unreviewed" },
    { id: "SK-BSL-020", text: "History and full skin examination; ABCDE and the weighted 7-point checklist with a score of 3 or more as suspicious; dermoscopy and photography; complete excision biopsy and avoidance of partial biopsy of suspected melanoma; urgent suspected cancer referral; reassurance for benign lesions; cryotherapy, curettage and cyst excision; sun protection and lesion or field treatment of actinic keratosis; management of an inflamed cyst; referral and surveillance criteria. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
