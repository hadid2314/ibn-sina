import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Skin lesion: how a single spot, mole or growth arises from the cells of the skin, and how to separate common benign
 * lesions from melanoma, squamous cell carcinoma and basal cell carcinoma. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const skinLesion: TopicPage = {
  slug: "skin-lesion",
  vignette: {
    text:
      "A 52-year-old woman who spent years sunbathing shows her GP a mole on the back of her calf. Her partner noticed it has grown over the last few months. It is about 8 mm across, with an irregular outline and patches of dark brown, black and pink. It itched last week. She has many other moles, which all look alike and have not changed.",
    question: "What is the most likely cause of this lesion, and what should the GP do?",
    reveal:
      "This is likely to be a melanoma: a malignant growth of melanocytes. It has changed in size, shape and colour, is larger than her other moles and stands out from them (the 'ugly duckling' sign), and it itched. She needs referral on the urgent suspected skin cancer pathway, where a dermatologist will examine it with a dermatoscope and arrange excision biopsy. The GP should not remove it with a shave or punch biopsy, because full-thickness histology is needed to measure depth (Breslow thickness), which drives staging and further treatment.",
  },
  summary: {
    beginner:
      "A skin lesion is any spot, mole, lump or patch on the skin. Most are harmless, such as ordinary moles, warty 'age spots' and small cysts. A few are skin cancers. The warning signs are a lesion that is new, changing, bleeding, not healing or looks different from the person's other moles.",
    student:
      "Describe the lesion precisely: site, size, shape, colour, surface, border, whether it is flat (macule, patch) or raised (papule, nodule, plaque), and change over time. Benign: melanocytic naevi, seborrhoeic keratosis, dermatofibroma, epidermoid cyst, cherry angioma, viral wart. Pre-malignant: actinic keratosis, Bowen disease (squamous cell carcinoma in situ). Malignant: melanoma, squamous cell carcinoma (SCC) and basal cell carcinoma (BCC). Pigmented lesions are assessed with the weighted 7-point checklist (major: change in size, irregular shape, irregular colour; minor: diameter 7 mm or more, inflammation, oozing, change in sensation) or ABCDE (asymmetry, border, colour, diameter over 6 mm, evolution). Suspected melanoma and SCC go on the urgent suspected cancer pathway; BCC is usually referred routinely unless there is concern about site or size. Diagnosis is histological.",
    advanced:
      "Ultraviolet radiation causes characteristic DNA damage in keratinocytes and melanocytes; intermittent intense exposure and sunburn are linked to melanoma, cumulative exposure to SCC. Immunosuppression, particularly after organ transplantation, greatly increases SCC risk and aggressiveness. Amelanotic melanoma lacks pigment and is easily mistaken for a benign pink papule, and nodular melanoma often breaks the ABCD rules, which is why change (evolution) and the ugly duckling sign carry so much weight.",
  },
  normal: {
    beginner: "Skin has an outer layer made of tough cells that are constantly renewed, pigment cells that give colour, and a deeper layer with glands, hair roots and blood vessels.",
    student:
      "The epidermis is mostly keratinocytes maturing from the basal layer to the surface over a few weeks; melanocytes in the basal layer pass melanin to keratinocytes to shield their nuclei from ultraviolet light. The dermis holds fibroblasts, vessels, nerves, hair follicles and sebaceous and sweat glands.",
    advanced: "Each type of cell gives its own family of lesions, benign and malignant: keratinocytes (seborrhoeic keratosis, actinic keratosis, SCC), basal and follicular cells (BCC), melanocytes (naevi, melanoma), dermal cells (dermatofibroma, angioma).",
  },
  keyPoints: [
    "Describe lesions precisely: site, size, shape, colour, surface, border, and change over time.",
    "Change is the most important warning sign of melanoma; also the 'ugly duckling'.",
    "Weighted 7-point checklist score of 3 or more: refer as suspected melanoma.",
    "Suspected melanoma and SCC: urgent suspected cancer pathway. BCC: usually routine.",
    "Never shave or punch a suspected melanoma; excision biopsy gives Breslow thickness.",
  ],
  mechanism: [
    {
      id: "cells",
      kind: "trigger",
      label: "Skin cells divide and mature under ultraviolet and genetic influences",
      why: {
        beginner: "Skin cells renew all the time; sunlight and genes can make some grow where they should not.",
        student: "Keratinocytes, melanocytes, adnexal and dermal cells each proliferate in a controlled way. Ultraviolet light, age, genes and immunosuppression push some into benign or malignant overgrowth.",
      },
      claims: ["SKP-SLN-010"],
    },
    {
      id: "melano",
      kind: "process",
      label: "Melanocytes proliferate (naevus or melanoma)",
      from: [{ id: "cells", verb: "can give rise to", type: "causes" }],
      predict: "Which feature of a mole matters most when deciding whether it might be a melanoma?",
      why: {
        beginner: "Pigment cells gather into a mole; rarely they turn cancerous and grow uncontrollably.",
        student: "Benign naevi are stable, symmetrical clusters of melanocytes. Melanoma arises from accumulated mutations, often in a background of ultraviolet damage, and invades the dermis, where lymphatic and blood spread become possible.",
      },
      claims: ["SKP-SLN-010"],
    },
    {
      id: "kera",
      kind: "process",
      label: "Keratinocytes overgrow, benign or malignant (seborrhoeic keratosis, actinic keratosis, SCC)",
      from: [{ id: "cells", verb: "can give rise to", type: "causes" }],
      why: {
        beginner: "Surface skin cells can form rough, warty or crusty growths, a few of which become cancer.",
        student: "Seborrhoeic keratoses are benign, 'stuck-on', warty and common with age. Actinic keratoses are rough, sun-damaged patches that can progress to Bowen disease and invasive SCC, which presents as a growing, keratotic, sometimes tender nodule that may ulcerate.",
      },
      claims: ["SKP-SLN-010"],
    },
    {
      id: "basal",
      kind: "process",
      label: "Basal cells grow slowly and invade locally (BCC)",
      from: [{ id: "cells", verb: "can give rise to", type: "causes" }],
      why: {
        beginner: "A slow-growing skin cancer that rarely spreads but can eat into nearby tissue.",
        student: "BCC is the commonest skin cancer, usually on sun-exposed head and neck. It is a pearly papule with rolled edges and surface telangiectasia, often with central ulceration; it almost never metastasises but destroys locally.",
      },
      claims: ["SKP-SLN-010"],
    },
    {
      id: "dermal",
      kind: "process",
      label: "Dermal, adnexal, vascular or infective growths (dermatofibroma, cyst, angioma, wart)",
      from: [{ id: "cells", verb: "can give rise to", type: "causes" }],
      why: {
        beginner: "Deeper skin parts, blood vessels or viruses can also make small lumps and spots, nearly all harmless.",
        student: "Dermatofibroma is a firm papule that dimples when pinched; epidermoid cysts have a punctum; cherry angiomas are red papules; viral warts and molluscum are infective. Pyogenic granuloma is a fast-growing, bleeding vascular nodule that mimics amelanotic melanoma.",
      },
      claims: ["SKP-SLN-010"],
    },
    {
      id: "change",
      kind: "sign",
      label: "Changing, irregular or 'ugly duckling' pigmented lesion",
      from: [{ id: "melano", verb: "is suggested by", type: "reveals" }],
      why: {
        beginner: "A mole that grows, changes shape or colour, itches or bleeds, or looks unlike the others, needs checking.",
        student: "Weighted 7-point checklist: change in size, irregular shape, irregular colour (2 points each); diameter 7 mm or more, inflammation, oozing, change in sensation (1 point each). A score of 3 or more prompts urgent referral. ABCDE is the alternative aid.",
      },
      claims: ["SKP-SLN-010", "SKP-SLN-020"],
    },
    {
      id: "histo",
      kind: "lab",
      label: "Dermoscopy and histology confirm the lesion type and depth",
      from: [{ id: "change", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A special magnifier helps the specialist, and looking at the removed lesion under a microscope gives the answer.",
        student: "Dermoscopy shows pigment network, vessels and structures invisible to the eye. Excision biopsy gives the diagnosis and, for melanoma, the Breslow thickness (depth of invasion), the strongest prognostic factor.",
      },
      claims: ["SKP-SLN-020"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Metastatic spread (melanoma, SCC) or local destruction (BCC)",
      from: [
        { id: "melano", verb: "can lead to", type: "risk" },
        { id: "kera", verb: "can lead to", type: "risk" },
        { id: "basal", verb: "can cause", type: "risk" },
      ],
      why: {
        beginner: "Some skin cancers spread through the body; others destroy nearby tissue if left untreated.",
        student: "Melanoma spreads to lymph nodes, lungs, liver, brain and bone; SCC spreads to regional nodes, more often from lips, ears and in immunosuppressed people. Neglected BCC can invade cartilage, bone and the orbit.",
      },
      claims: ["SKP-SLN-010"],
    },
  ],
  mindMap: [
    { label: "Melanocytic", items: ["Common naevus", "Dysplastic (atypical) naevus", "Melanoma (superficial spreading, nodular, lentigo maligna, acral)"] },
    { label: "Keratinocyte", items: ["Seborrhoeic keratosis", "Actinic keratosis", "Bowen disease", "Squamous cell carcinoma", "Keratoacanthoma"] },
    { label: "Basal cell", items: ["Nodular BCC", "Superficial BCC", "Morphoeic BCC"] },
    { label: "Dermal, vascular, infective", items: ["Dermatofibroma", "Epidermoid cyst", "Cherry angioma", "Pyogenic granuloma", "Viral wart", "Molluscum contagiosum"] },
    { label: "Red flags", items: ["Change in size, shape or colour", "Ugly duckling", "Bleeding or ulcerating", "Rapid growth", "Not healing", "Immunosuppression"] },
    { label: "Key tests", items: ["Full skin examination", "Dermoscopy", "Photographs", "Excision biopsy", "Punch or incisional biopsy (non-melanocytic)"] },
  ],
  presentation: {
    symptoms: [
      { text: "New lesion or change in size, shape or colour of an existing one", node: "change", claims: ["SKP-SLN-020"] },
      { text: "Itching, bleeding, crusting or a sore that will not heal", node: "kera", presents: ["skin-ulcer-s"] },
      { text: "Sun exposure, sunburn, sunbed use, outdoor work, previous skin cancer, family history, immunosuppression", node: "cells" },
      { text: "Weight loss or new lumps elsewhere", node: "spread", presents: ["weight-loss", "lymphadenopathy"] },
    ],
    signs: [
      { text: "Asymmetric pigmented lesion with irregular border and several colours, unlike the person's other moles", node: "change" },
      { text: "Pearly papule with rolled edge and telangiectasia, sometimes ulcerated, on the face", node: "basal" },
      { text: "Rough scaly patch or growing keratotic, tender nodule on sun-exposed skin", node: "kera" },
      { text: "Stuck-on warty plaque; firm dimpling papule; cyst with a punctum", node: "dermal", presents: ["subcutaneous-lump"] },
      { text: "Enlarged regional lymph nodes", node: "spread" },
    ],
    labs: [
      { text: "Dermoscopy pattern (specialist)", node: "histo", claims: ["SKP-SLN-020"] },
      { text: "Histology: lesion type, margins and Breslow thickness", node: "histo", claims: ["SKP-SLN-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of change and risk factors, full skin examination and regional lymph nodes",
        shows: {
          beginner: "Finds out whether the spot has changed and compares it with the person's other spots.",
          student: "Score pigmented lesions with the weighted 7-point checklist or ABCDE; look for the ugly duckling; examine all skin and the draining lymph nodes.",
        },
        node: "change",
        claims: ["SKP-SLN-001", "SKP-SLN-020"],
      },
      { test: "Dermoscopy and medical photography where available", shows: "Structures that separate benign from malignant lesions, and a baseline for monitoring change.", node: "histo", claims: ["SKP-SLN-002", "SKP-SLN-020"] },
    ],
    confirmatory: [
      { test: "Excision biopsy of a suspected melanoma, with a narrow margin, by the specialist team", shows: "Diagnosis and Breslow thickness, which set staging and the definitive excision margin.", node: "histo", claims: ["SKP-SLN-020"] },
      { test: "Punch or incisional biopsy for non-melanocytic lesions when the diagnosis is uncertain", shows: "BCC subtype, SCC or Bowen disease.", node: "histo", claims: ["SKP-SLN-020"] },
    ],
    definitive: [
      { test: "Staging (sentinel lymph node biopsy, cross-sectional imaging) for melanoma and high-risk SCC as decided by the skin cancer team", shows: "Nodal and distant spread.", node: "spread", claims: ["SKP-SLN-002", "SKP-SLN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected melanoma or SCC: refer on the urgent suspected skin cancer pathway; do not shave, punch or treat it in primary care", claims: ["SKP-SLN-001", "SKP-SLN-020"] },
    ],
    firstLine: [
      { action: "Benign lesions: explain and reassure; remove only if symptomatic or diagnosis uncertain; give advice on what change to look for", claims: ["SKP-SLN-020"] },
      { action: "Actinic keratoses: sun protection and topical field treatment or cryotherapy; review lesions that thicken, grow or become tender", claims: ["SKP-SLN-020"] },
      { action: "Suspected BCC: usually routine referral, sooner if size or site (for example near the eye or nose) makes treatment difficult", claims: ["SKP-SLN-001", "SKP-SLN-020"] },
    ],
    definitive: [
      { action: "Melanoma and SCC: wide local excision with margins set by histology, with staging and multidisciplinary team care", claims: ["SKP-SLN-020"] },
      { action: "BCC: surgical excision, Mohs micrographic surgery for high-risk facial sites, or non-surgical options for superficial types", claims: ["SKP-SLN-020"] },
    ],
    escalation: [
      { action: "Metastatic melanoma or SCC: oncology for systemic treatment. All skin cancer: sun protection advice and skin self-examination", claims: ["SKP-SLN-020"] },
    ],
  },
  reasoning: [
    { answer: "Keratinocytes, melanocytes, basal and dermal cells renew in a controlled way; melanin protects keratinocyte DNA from ultraviolet light." },
    { answer: "Ultraviolet damage, age, genes and immunosuppression drive benign or malignant overgrowth of one cell type." },
    { answer: "Benign lesions are cosmetic or symptomatic; melanoma and SCC can metastasise; BCC destroys locally." },
    { answer: "A spot, mole or growth that is new or changing; describe site, size, shape, colour, surface, border and symptoms." },
    { answer: "Common: naevus, seborrhoeic keratosis, actinic keratosis, viral wart, cyst, dermatofibroma, BCC. Dangerous: melanoma, SCC (and amelanotic melanoma, which mimics benign pink lesions)." },
    { answer: "Change in size, shape or colour, ugly duckling, bleeding or ulceration, rapid growth, a non-healing sore, immunosuppression." },
    { answer: "Score pigmented lesions, refer suspected melanoma and SCC urgently without interfering, and obtain full-thickness histology." },
    { answer: "Histology, Breslow thickness and nodal status determine excision margins, staging and need for systemic treatment." },
  ],
  twist: {
    change: "The lesion is instead a 6 mm pearly papule with rolled edges and fine surface vessels at the side of her nose, slowly growing over a year.",
    consequence: "This is most likely a basal cell carcinoma. It rarely spreads, so referral is usually routine, but its site near the nose favours specialist surgery such as Mohs to spare tissue.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the depth of a melanoma matters more than its width.",
      prompt: "Where are the lymphatics and blood vessels?",
      keyPoints: ["The epidermis has no blood vessels or lymphatics", "Melanoma confined to the epidermis cannot spread", "Invasion into the dermis reaches lymphatics and vessels", "Deeper invasion means more chance of spread", "Breslow thickness measures this and predicts prognosis"],
      model: "The epidermis has no vessels or lymphatics, so melanoma in situ cannot metastasise. Once it invades the dermis it reaches lymphatic and blood vessels, and the deeper it goes the greater the chance of spread. Breslow thickness, measured on excision histology, is therefore the strongest prognostic factor.",
      rule: "Deep, not wide, predicts spread.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old man has a new, rapidly growing, firm, dark blue-black dome-shaped nodule on his back that bled last week. It is symmetrical and 5 mm across.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["New and rapidly growing", "Bleeding", "Raised nodule", "May not meet ABCD rules", "Nodular melanoma"],
      model: "Nodular melanoma. It often lacks asymmetry and border irregularity, but rapid growth, elevation and bleeding are warning features. Urgent suspected cancer referral for excision biopsy.",
      answerLabel: "Nodular melanoma",
      rule: "Elevated, firm, growing: think nodular melanoma.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 70-year-old man has several brown, warty, greasy-looking plaques on his back that look 'stuck on'. They have appeared slowly over years and none has changed recently.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Seborrhoeic keratoses", why: "Correct. Benign, stuck-on, warty plaques that increase with age." },
        { text: "Superficial spreading melanoma", why: "No change, multiple identical lesions and a warty surface favour seborrhoeic keratoses.", errorType: "discrimination" },
        { text: "Actinic keratoses", why: "Rough, scaly patches on sun-exposed skin, not greasy stuck-on plaques on the back.", errorType: "discrimination" },
        { text: "Basal cell carcinoma", why: "Pearly with telangiectasia, usually single and on the face.", errorType: "discrimination" },
        { text: "Viral warts", why: "Rare in this pattern at this age and lack the stuck-on look.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Multiple, unchanging, stuck-on warty plaques in an older adult are seborrhoeic keratoses; one that stands out or changes still needs review.",
      rule: "Stuck on and greasy: seborrhoeic keratosis.",
    },
    q4: {
      kind: "investigation",
      stem: "A dermatologist assesses a 7 mm irregular, multicoloured mole on a woman's thigh and suspects melanoma.",
      lead: "What is the most appropriate diagnostic procedure?",
      options: [
        { text: "Excision biopsy with a narrow margin", why: "Correct. Removes the whole lesion so histology can measure Breslow thickness." },
        { text: "Shave biopsy", why: "Cuts across the lesion and prevents accurate depth measurement.", errorType: "knowledge" },
        { text: "Cryotherapy", why: "Destroys the lesion without any histology.", errorType: "application" },
        { text: "Wide local excision with large margins straight away", why: "Margins are chosen after histology gives the depth.", errorType: "sequencing" },
        { text: "Review in six months", why: "Delays diagnosis of a probable melanoma.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Full excision gives the diagnosis and Breslow thickness; the definitive margin follows histology.",
      rule: "Suspect melanoma: excise whole, then widen.",
    },
    q5: {
      kind: "management",
      stem: "A GP sees a 60-year-old man with an 11 mm pigmented lesion that has grown and developed an irregular outline. His weighted 7-point checklist score is 5.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Refer on the urgent suspected skin cancer pathway", why: "Correct. A score of 3 or more prompts urgent referral for suspected melanoma." },
        { text: "Shave it off in the surgery and send for histology", why: "Compromises depth measurement and delays specialist care.", errorType: "application" },
        { text: "Routine dermatology referral", why: "Suspected melanoma needs the urgent pathway.", errorType: "threshold" },
        { text: "Photograph and review in three months", why: "Monitoring is not appropriate for a high score.", errorType: "threshold" },
        { text: "Prescribe a topical steroid and review", why: "No role in a suspected melanoma.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "A high checklist score with change in size and shape means suspected melanoma and urgent referral.",
      rule: "Score 3 or more: refer urgently.",
      safetyCritical: true,
    },
  },
  levels: {
    "Skin cells divide and mature under ultraviolet and genetic influences": { beginner: "Skin cells grow and sunlight can harm them" },
    "Melanocytes proliferate (naevus or melanoma)": { beginner: "Pigment cells form a mole" },
    "Keratinocytes overgrow, benign or malignant (seborrhoeic keratosis, actinic keratosis, SCC)": { beginner: "Surface cells form rough growths" },
    "Basal cells grow slowly and invade locally (BCC)": { beginner: "A slow, local skin cancer" },
    "Dermal, adnexal, vascular or infective growths (dermatofibroma, cyst, angioma, wart)": { beginner: "Harmless lumps and spots" },
    "Changing, irregular or 'ugly duckling' pigmented lesion": { beginner: "A mole that changes or stands out" },
    "Dermoscopy and histology confirm the lesion type and depth": { beginner: "Magnifier and microscope give the answer" },
    "Metastatic spread (melanoma, SCC) or local destruction (BCC)": { beginner: "Cancer can spread or eat into tissue" },
  },
  enquiry: {
    opening: "Most melanomas are thought to arise as new lesions rather than from existing moles, yet people with many moles have a higher risk.",
    questions: [
      {
        question: "Why does having many moles raise melanoma risk if most melanomas do not start in a mole?",
        status: "emerging",
        answer: {
          beginner: "Lots of moles seem to be a sign that a person's pigment cells are more easily pushed to grow, rather than each mole being a danger in itself.",
          student: "A high naevus count reflects genetic and environmental susceptibility of melanocytes to proliferate; the same susceptibility raises the chance of a new melanoma anywhere. Only a minority of melanomas arise within a pre-existing naevus.",
          advanced: "Naevi carry driver mutations but enter growth arrest; why a few escape it while new melanomas arise from apparently normal skin, and how much each pathway contributes in different body sites and ages, is still being worked out.",
        },
        discriminate: "Does the mutation profile of melanomas that arise within naevi differ consistently from those arising de novo?",
        limits: "Histological evidence of a pre-existing naevus can be destroyed by the tumour, so the proportion is uncertain.",
        claims: ["SKP-SLN-010"],
      },
    ],
  },
  sources: [S.ng14, S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "SKP-SLN-010", text: "Cell types of the epidermis and dermis and the lesions each gives rise to; ultraviolet damage and other risk factors; features of naevi, melanoma, seborrhoeic and actinic keratosis, Bowen disease, SCC, BCC, dermatofibroma, cysts, angiomas and warts; patterns of spread; the relation between naevus count and melanoma. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SKP-SLN-001", text: "NICE NG12 (updated April 2026): refer on the suspected cancer pathway for a suspicious pigmented lesion scoring 3 or more on the weighted 7-point checklist (major features 2 points each: change in size, irregular shape, irregular colour; minor 1 point each: diameter 7 mm or more, inflammation, oozing, change in sensation), or if dermoscopy suggests melanoma; consider it for a lesion suggesting nodular melanoma or squamous cell carcinoma. For suspected basal cell carcinoma (rolled edge ulcer, fine surface vessels, pearly nodule) consider non-urgent referral, and a suspected cancer pathway referral only if delay could matter because of site or size.", source: "nice-ng12", locator: "Recommendations 1.7.1 to 1.7.7", review: "unreviewed" },
    { id: "SKP-SLN-002", text: "NICE NG14: assess pigmented lesions in secondary care with dermoscopy, using baseline photography and review at 3 months for an atypical lesion not needing excision. Do not offer imaging or sentinel lymph node biopsy for stage IA melanoma; consider sentinel node biopsy for Breslow thickness 0.8 to 1.0 mm with ulceration, lymphovascular invasion or mitotic index 2 or more, and above 1.0 mm. CT staging: consider for stage IIB, offer for stage IIC to IV. BRAF analysis: not for stage IA or IB, consider for IIA, do for IIB to IV. Excision clinical margins: at least 0.5 cm for stage 0, 1 cm for stage I, 2 cm for stage II (1 cm if 2 cm would cause unacceptable morbidity); consider topical imiquimod for stage 0 if surgery is unacceptable.", source: "nice-ng14", locator: "Recommendations 1.3.1 to 1.3.10, 1.4.1 to 1.4.7, 1.5.1 to 1.5.4", review: "unreviewed" },
    { id: "SKP-SLN-020", text: "Weighted 7-point checklist (major: change in size, irregular shape, irregular colour, 2 points each; minor: diameter 7 mm or more, inflammation, oozing, change in sensation, 1 point each; 3 or more prompts referral) and ABCDE; full skin and node examination; dermoscopy and photography; urgent suspected cancer referral for melanoma and SCC, usually routine referral for BCC; excision biopsy with narrow margin for suspected melanoma and no shave or punch biopsy; Breslow thickness; wide local excision, Mohs surgery, staging and oncology; treatment of actinic keratoses. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
