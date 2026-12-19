import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Nail abnormalities: how the nail unit makes the nail plate and how local disease (fungal infection, psoriasis,
 * trauma, paronychia), systemic disease (clubbing, koilonychia, Beau's lines, splinter haemorrhages, leukonychia) and
 * subungual melanoma change it, with the first assessment and when to refer. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const nailAbnormalities: TopicPage = {
  slug: "nail-abnormalities",
  vignette: {
    text:
      "A 64-year-old man who has smoked for 45 years sees his GP because his wife noticed his fingertips look swollen. He has had a cough for 3 months and has lost 5 kg without trying. His fingertips are bulbous, the angle between the nail fold and nail plate is lost, and the nail bed feels spongy. There is no cyanosis.",
    question: "What is this nail sign, what is the most important cause to exclude, and what is the first test?",
    reveal:
      "Finger clubbing. With a smoking history, persistent cough and weight loss, lung cancer is the leading cause to exclude. Clubbing is a proliferation of connective tissue in the nail bed, probably driven by growth factors from platelet clumps or megakaryocytes that bypass the lung capillary filter. He needs an urgent chest radiograph and referral on a suspected cancer pathway if it is abnormal or the suspicion remains. Other causes include interstitial lung disease, bronchiectasis, cyanotic heart disease, infective endocarditis, inflammatory bowel disease and cirrhosis.",
  },
  summary: {
    beginner:
      "Nails grow slowly from a root under the skin at the base of the nail. Because they keep a record of the last few months, changes in shape, colour or surface can point to skin disease, infection, injury or illness elsewhere in the body. A few changes are serious: new swelling of the fingertips (clubbing) can mean lung disease or cancer, and a new dark stripe in one nail can be a melanoma.",
    student:
      "Examine all nails and the skin. Local causes: onychomycosis (thickened, discoloured, crumbly nails with subungual debris, commoner in toenails), psoriasis (pitting, onycholysis, oil-drop discolouration, subungual hyperkeratosis), trauma (subungual haematoma), and acute or chronic paronychia. Systemic signs: clubbing (lung cancer, interstitial lung disease, bronchiectasis, cyanotic heart disease, endocarditis, inflammatory bowel disease, cirrhosis), koilonychia (iron deficiency), Beau's lines (a past severe illness or chemotherapy), splinter haemorrhages (endocarditis, but often trauma), leukonychia (hypoalbuminaemia) and half-and-half nails (chronic kidney disease). Send clippings for mycology before oral antifungals, and refer a new or changing pigmented band urgently.",
    advanced:
      "Nail signs are sensitive to timing: the position of a Beau's line along the plate dates the insult, because the plate grows out over months. Most nail signs have poor specificity (splinter haemorrhages and leukonychia are common in healthy people), so they raise or lower probability rather than diagnose. Longitudinal melanonychia is common and benign in people with darker skin; features that suggest melanoma include a single digit, a broad or widening band, irregular or blurred pigment, nail dystrophy and pigment spreading onto the nail fold (Hutchinson sign).",
  },
  normal: {
    beginner: "A nail grows out from a root under the skin and slides along the pink nail bed.",
    student:
      "The nail matrix under the proximal nail fold makes the nail plate; the nail bed anchors it; the cuticle seals the space beneath the fold. The lunula is the visible part of the matrix. Fingernails grow faster than toenails, and full regrowth takes months.",
    advanced: "The proximal matrix forms the upper surface of the plate and the distal matrix the lower surface, so pitting reflects proximal matrix disease and leukonychia reflects distal matrix or nail bed changes.",
  },
  keyPoints: [
    "New clubbing: think lung cancer, interstitial lung disease, cyanotic heart disease, endocarditis, inflammatory bowel disease, cirrhosis; chest radiograph.",
    "A new or changing pigmented band in a single nail, or pigment on the nail fold: refer urgently for possible subungual melanoma.",
    "Thick, discoloured, crumbly nail: confirm fungal infection with clippings before oral antifungal treatment.",
    "Pitting and onycholysis: look for psoriasis and ask about joint pain.",
    "Koilonychia suggests iron deficiency; Beau's lines date a past illness.",
  ],
  mechanism: [
    {
      id: "matrix",
      kind: "trigger",
      label: "The nail matrix builds the plate, which grows out over months on the nail bed",
      why: {
        beginner: "The nail root makes new nail all the time, so anything that upsets the root or the bed underneath shows in the nail.",
        student: "Matrix injury changes the plate (pits, ridges, lines); nail bed changes alter colour or attachment (onycholysis, haemorrhages); tissue changes around the nail alter its shape (clubbing, paronychia).",
      },
      claims: ["SKP-NAI-010"],
    },
    {
      id: "fungus",
      kind: "process",
      label: "Dermatophytes invade the nail bed and plate (onychomycosis)",
      from: [{ id: "matrix", verb: "is damaged when", type: "causes" }],
      why: {
        beginner: "A fungus grows under and inside the nail, making it thick, yellow and crumbly.",
        student: "Usually Trichophyton rubrum, starting at the distal edge, often with tinea pedis. Risk factors include age, diabetes, peripheral vascular disease and immunosuppression.",
      },
      claims: ["SKP-NAI-010"],
    },
    {
      id: "psoriasis",
      kind: "process",
      label: "Psoriatic inflammation affects matrix and bed (pitting, onycholysis)",
      from: [{ id: "matrix", verb: "is inflamed when", type: "causes" }],
      why: {
        beginner: "Psoriasis can make small dents in the nail and lift it off the skin underneath.",
        student: "Proximal matrix foci produce pits; nail bed psoriasis produces oil-drop discolouration, onycholysis and subungual hyperkeratosis. Nail involvement is associated with psoriatic arthritis.",
      },
      claims: ["SKP-NAI-010"],
    },
    {
      id: "systemic",
      kind: "process",
      label: "Systemic disease alters nail bed tissue or matrix growth",
      from: [{ id: "matrix", verb: "is affected when", type: "causes" }],
      predict: "Why might clubbing appear in lung cancer but not in uncomplicated COPD?",
      why: {
        beginner: "Illness elsewhere in the body can change how the nail grows or the tissue under it.",
        student: "Clubbing: connective tissue proliferation in the nail bed, probably from growth factors released by platelet clumps lodging in the fingertips. Koilonychia: thin, spoon-shaped nails with iron deficiency. Beau's lines: temporary matrix arrest during severe illness or chemotherapy. Leukonychia: nail bed oedema with low albumin.",
      },
      claims: ["SKP-NAI-010"],
    },
    {
      id: "melanocyte",
      kind: "process",
      label: "Matrix melanocytes proliferate and pigment the plate (melanonychia, melanoma)",
      from: [{ id: "matrix", verb: "is pigmented when", type: "causes" }],
      why: {
        beginner: "Pigment cells in the nail root can make a brown stripe; usually harmless, but sometimes a cancer.",
        student: "Benign melanocyte activation (ethnic, drug-related, trauma) or a naevus produces a longitudinal band. Subungual melanoma typically affects one digit, often thumb or big toe, in older adults.",
      },
      claims: ["SKP-NAI-010"],
    },
    {
      id: "look",
      kind: "sign",
      label: "Nail findings that separate causes: debris, pits, clubbing, spoons, lines, bands",
      from: [
        { id: "fungus", verb: "shows as", type: "reveals" },
        { id: "psoriasis", verb: "shows as", type: "reveals" },
        { id: "systemic", verb: "shows as", type: "reveals" },
      ],
      why: "Onychomycosis: asymmetric, thick, yellow, crumbly, with debris and often toe involvement. Psoriasis: pits, oil drops, onycholysis, symmetrical, with skin plaques. Clubbing: loss of the nail fold angle and Schamroth window, spongy nail bed. Koilonychia: spoon shape. Beau's lines: transverse grooves on all nails.",
      claims: ["SKP-NAI-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Positive nail mycology; low ferritin; abnormal chest radiograph",
      from: [
        { id: "fungus", verb: "is confirmed by", type: "reveals" },
        { id: "systemic", verb: "is explained by", type: "reveals" },
      ],
      why: "Clippings and subungual debris for microscopy and culture confirm fungal infection. FBC and ferritin confirm iron deficiency. A chest radiograph is the first test for new clubbing; albumin, liver and renal tests for white or half-and-half nails.",
      claims: ["SKP-NAI-020"],
    },
    {
      id: "danger",
      kind: "complication",
      label: "Missed lung cancer, endocarditis or subungual melanoma",
      from: [
        { id: "systemic", verb: "can signal", type: "risk" },
        { id: "melanocyte", verb: "can be", type: "risk" },
      ],
      why: "Nail signs are often the first visible clue to serious disease. Subungual melanoma is often diagnosed late because it is mistaken for a bruise or fungal infection.",
      claims: ["SKP-NAI-010"],
    },
  ],
  mindMap: [
    { label: "Local", items: ["Onychomycosis", "Psoriasis", "Lichen planus", "Trauma and subungual haematoma", "Acute and chronic paronychia", "Ingrown toenail"] },
    { label: "Respiratory and cardiac", items: ["Clubbing: lung cancer, interstitial lung disease, bronchiectasis, cystic fibrosis, empyema", "Cyanotic congenital heart disease", "Infective endocarditis (clubbing, splinters)"] },
    { label: "Other systemic", items: ["Koilonychia (iron deficiency)", "Leukonychia (low albumin)", "Half-and-half nails (chronic kidney disease)", "Beau's lines (severe illness, chemotherapy)", "Clubbing in IBD, cirrhosis, thyroid acropachy"] },
    { label: "Pigment", items: ["Benign longitudinal melanonychia", "Subungual haematoma", "Subungual melanoma"] },
    { label: "Red flags", items: ["New clubbing", "Single new or widening dark band", "Hutchinson sign", "Nail destruction with a mass", "Splinters with fever and a murmur"] },
    { label: "Key tests", items: ["Nail clippings for mycology", "FBC and ferritin", "Chest radiograph", "Blood cultures and echo if endocarditis suspected", "Nail matrix biopsy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Thickened, discoloured toenails with athlete's foot", node: "fungus" },
      { text: "Pitted nails with scaly skin plaques or joint pain", node: "psoriasis", presents: ["skin-rash-acute-and-chronic", "joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "Cough, haemoptysis, weight loss or breathlessness with new clubbing", node: "systemic", presents: ["cough", "haemoptysis", "weight-loss", "breathlessness"] },
      { text: "Tiredness and spoon-shaped nails", node: "systemic", presents: ["fatigue", "anaemia-presentation"] },
      { text: "A new or changing dark stripe in one nail, without injury", node: "melanocyte", presents: ["skin-lesion"] },
    ],
    signs: [
      { text: "Thick, crumbly nail with subungual debris", node: "look" },
      { text: "Pits, oil-drop discolouration and onycholysis", node: "look" },
      { text: "Loss of nail fold angle, spongy nail bed, absent Schamroth window", node: "look" },
      { text: "Splinter haemorrhages with fever and a new murmur", node: "systemic", presents: ["fever", "heart-murmurs"] },
      { text: "Pigment spreading onto the nail fold (Hutchinson sign)", node: "danger" },
      { text: "Red, swollen, tender nail fold with pus", node: "matrix" },
    ],
    labs: [
      { text: "Fungal hyphae on microscopy and dermatophyte on culture", node: "tests", claims: ["SKP-NAI-020"] },
      { text: "Low ferritin and microcytic anaemia", node: "tests", claims: ["SKP-NAI-020"] },
      { text: "Mass, fibrosis or bronchiectasis on chest imaging", node: "tests", claims: ["SKP-NAI-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Examine all fingernails and toenails, skin, joints, chest and heart",
        shows: {
          beginner: "Looks at all the nails and the rest of the body for clues.",
          student: "One nail or many; symmetrical or not; skin and joint psoriasis; clubbing with chest or cardiac signs.",
        },
        node: "look",
        claims: ["SKP-NAI-020"],
      },
      { test: "Nail clippings and subungual debris for microscopy and culture", shows: "Confirms fungal infection before committing to months of oral treatment.", node: "tests", claims: ["SKP-NAI-001", "SKP-NAI-020"] },
      { test: "FBC and ferritin for koilonychia; albumin, liver and renal tests for white nails", shows: "Iron deficiency, hypoalbuminaemia, chronic kidney disease.", node: "tests", claims: ["SKP-NAI-020"] },
    ],
    confirmatory: [
      { test: "Chest radiograph for new clubbing, then CT if indicated", shows: "Lung cancer, interstitial lung disease, bronchiectasis, empyema.", node: "tests", claims: ["SKP-NAI-003", "SKP-NAI-020"] },
      { test: "Blood cultures and echocardiography if endocarditis suspected", shows: "Bacteraemia and valve vegetations.", node: "systemic", claims: ["SKP-NAI-020"] },
    ],
    definitive: [
      { test: "Nail matrix biopsy by dermatology for a suspicious pigmented band", shows: "Benign melanocytic activation or naevus versus subungual melanoma.", node: "melanocyte", claims: ["SKP-NAI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected subungual melanoma: refer on the urgent suspected skin cancer pathway", claims: ["SKP-NAI-002", "SKP-NAI-020"] },
      { action: "New clubbing with features of lung cancer: urgent chest radiograph and suspected cancer referral if indicated", claims: ["SKP-NAI-003", "SKP-NAI-020"] },
      { action: "Splinter haemorrhages with fever and a murmur: same-day hospital assessment for endocarditis", claims: ["SKP-NAI-020"] },
    ],
    firstLine: [
      { action: "Confirmed dermatophyte onychomycosis: oral terbinafine for some months (longer for toenails); topical treatment for limited distal disease; treatment is optional if mild and asymptomatic", claims: ["SKP-NAI-001", "SKP-NAI-020"] },
      { action: "Nail psoriasis: keep nails short, avoid trauma; topical treatment; assess for psoriatic arthritis", claims: ["SKP-NAI-004", "SKP-NAI-020"] },
      { action: "Koilonychia: investigate and treat the cause of iron deficiency", claims: ["SKP-NAI-020"] },
      { action: "Acute paronychia: warm soaks, drainage of pus; antibiotics if spreading cellulitis", claims: ["SKP-NAI-020"] },
    ],
    definitive: [
      { action: "Treat the underlying disease for systemic nail signs; most nail changes recover only as the nail grows out", claims: ["SKP-NAI-020"] },
    ],
    escalation: [
      { action: "Dermatology referral: pigmented band of concern, diagnostic uncertainty, severe nail psoriasis, failed antifungal treatment. Respiratory, cardiology or gastroenterology according to the cause of clubbing", claims: ["SKP-NAI-001", "SKP-NAI-020"] },
    ],
  },
  reasoning: [
    { answer: "The matrix makes the nail plate, which grows out over months on the nail bed; the folds and cuticle protect it." },
    { answer: "Fungus invades the plate; psoriasis inflames matrix and bed; systemic disease alters the bed or arrests the matrix; melanocytes pigment the plate." },
    { answer: "Thickening, pits, lifting, shape change and pigment; they may be the first sign of lung, heart, gut, liver or kidney disease or of melanoma." },
    { answer: "Which nails, how many, how long; associated skin, joint, chest, cardiac and constitutional symptoms." },
    { answer: "Most common: onychomycosis, psoriasis, trauma, paronychia. Systemic: clubbing, koilonychia, Beau's lines, leukonychia. Most dangerous: subungual melanoma, clubbing from lung cancer, splinters from endocarditis." },
    { answer: "New clubbing, a single new or changing dark band, Hutchinson sign, a nail-destroying mass, splinters with fever." },
    { answer: "Identify local versus systemic cause, confirm fungal infection before treating, refer pigment and clubbing promptly." },
    { answer: "A chest radiograph abnormality or features of cancer mean a cancer pathway; positive mycology means antifungal treatment; a suspicious band means biopsy." },
  ],
  twist: {
    change: "A 70-year-old woman has a 4 mm brown band in her right thumbnail that has widened over a year, with brown pigment spreading onto the proximal nail fold. She thought it was a bruise.",
    consequence: "Widening single-digit pigment with Hutchinson sign suggests subungual melanoma. Refer urgently on the suspected skin cancer pathway for nail matrix biopsy.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a transverse groove across all the fingernails can show when a person was seriously ill.",
      prompt: "What does the matrix do during a severe illness?",
      keyPoints: ["Matrix growth slows or stops in severe illness", "A groove forms in the plate", "The groove grows out with the nail", "Distance from the cuticle reflects time since the illness", "All nails affected together"],
      model: "During severe illness, chemotherapy or a major stress, the nail matrix temporarily slows or stops making nail. When it resumes, a transverse depression (Beau's line) is left in the plate. The line then moves out with the growing nail, so its distance from the cuticle reflects how long ago the illness was, and it appears on all nails at the same level.",
      rule: "Beau's line: a timestamp in the nail.",
    },
    q2: {
      kind: "recognition",
      stem: "A 71-year-old man has a dark brown band in one big toenail that has widened over 8 months. Pigment extends onto the skin of the nail fold. There is no history of injury.",
      prompt: "What must be excluded, and how?",
      keyPoints: ["Single digit", "Widening band", "Pigment on the nail fold (Hutchinson sign)", "Subungual melanoma", "Urgent referral for biopsy"],
      model: "Subungual melanoma. Hutchinson sign and a widening band in one digit are concerning features. Refer urgently on the suspected skin cancer pathway for dermatology assessment and nail matrix biopsy.",
      answerLabel: "Subungual melanoma",
      rule: "One nail, widening dark band, fold pigment: melanoma until proved otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 45-year-old woman has small pits in several fingernails, with yellow-brown patches under the nails and lifting of the distal plate. She has scaly plaques on her elbows.",
      lead: "What is the most likely cause of her nail changes?",
      options: [
        { text: "Psoriasis", why: "Correct. Pits, oil-drop discolouration and onycholysis with skin plaques." },
        { text: "Onychomycosis", why: "Causes thickening and debris, usually asymmetric and often toenails, but not pits.", errorType: "discrimination" },
        { text: "Iron deficiency", why: "Causes koilonychia, not pits.", errorType: "knowledge" },
        { text: "Lichen planus", why: "Causes thinning, ridging and pterygium rather than pits and oil drops.", errorType: "discrimination" },
        { text: "Chronic paronychia", why: "Affects the nail fold, causing swelling and loss of cuticle.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Nail psoriasis is common in people with skin psoriasis and is associated with psoriatic arthritis.",
      rule: "Pits plus plaques: psoriasis.",
    },
    q4: {
      kind: "investigation",
      stem: "A 60-year-old man with diabetes has a thick, yellow, crumbly left big toenail with subungual debris and wants treatment.",
      lead: "What should be done before starting oral treatment?",
      options: [
        { text: "Send nail clippings for microscopy and culture", why: "Correct. Confirms fungal infection and the organism before months of treatment." },
        { text: "Start oral terbinafine without testing", why: "Many dystrophic nails are not fungal; confirm first.", errorType: "sequencing" },
        { text: "Nail matrix biopsy", why: "For pigmented or suspicious lesions, not straightforward dystrophy.", errorType: "application" },
        { text: "Chest radiograph", why: "For clubbing, not toenail dystrophy.", errorType: "discrimination" },
        { text: "Serum ferritin", why: "For koilonychia.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Mycology confirms dermatophyte infection; liver function is usually checked before oral terbinafine.",
      rule: "Prove the fungus before you treat it.",
    },
    q5: {
      kind: "management",
      stem: "A 58-year-old woman who smokes has new finger clubbing, a 2-month cough and one episode of blood-stained sputum.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent chest radiograph and suspected lung cancer pathway", why: "Correct. Clubbing with haemoptysis in a smoker needs urgent assessment." },
        { text: "Reassure: clubbing is common in smokers", why: "Smoking and COPD alone do not cause clubbing.", errorType: "knowledge" },
        { text: "Oral antibiotics and review in 6 weeks", why: "Delays investigation of possible cancer.", errorType: "sequencing" },
        { text: "Nail clippings for mycology", why: "Clubbing is not a fungal problem.", errorType: "discrimination" },
        { text: "Echocardiography first", why: "Endocarditis is less likely without fever or a murmur.", errorType: "application" },
      ],
      correct: 0,
      explanation: "New clubbing should prompt a search for its cause; with haemoptysis in a smoker, lung cancer comes first.",
      rule: "New clubbing: film the chest.",
      safetyCritical: true,
    },
  },
  levels: {
    "The nail matrix builds the plate, which grows out over months on the nail bed": { beginner: "The nail root makes the nail" },
    "Dermatophytes invade the nail bed and plate (onychomycosis)": { beginner: "Fungus infects the nail" },
    "Psoriatic inflammation affects matrix and bed (pitting, onycholysis)": { beginner: "Psoriasis dents and lifts the nail" },
    "Systemic disease alters nail bed tissue or matrix growth": { beginner: "Illness elsewhere changes the nail" },
    "Matrix melanocytes proliferate and pigment the plate (melanonychia, melanoma)": { beginner: "Pigment cells make a dark stripe" },
    "Nail findings that separate causes: debris, pits, clubbing, spoons, lines, bands": { beginner: "The look of the nail gives clues" },
    "Positive nail mycology; low ferritin; abnormal chest radiograph": { beginner: "Tests find fungus, low iron or lung disease" },
    "Missed lung cancer, endocarditis or subungual melanoma": { beginner: "Nails can hint at serious illness" },
  },
  enquiry: {
    opening: "Finger clubbing has been recognised for centuries, yet doctors still argue about exactly what causes it.",
    questions: [
      {
        question: "What causes finger clubbing?",
        status: "debated",
        answer: {
          beginner: "Something in the blood makes the tissue under the nails grow. The leading idea is that tiny clumps of blood cells that normally get trapped in the lungs reach the fingertips instead.",
          student: "The megakaryocyte or platelet clump hypothesis proposes that these cells bypass the lung capillary filter (through shunts or abnormal lung circulation), lodge in fingertip capillaries and release growth factors such as platelet-derived growth factor and vascular endothelial growth factor, causing connective tissue proliferation.",
          advanced: "The hypothesis fits clubbing in cyanotic heart disease and lung disease, but not every cause equally well. Primary hypertrophic osteoarthropathy linked to prostaglandin E2 pathway mutations shows prostaglandins also contribute, and the relative roles of these pathways in acquired clubbing are not settled.",
        },
        discriminate: "Do growth factor or prostaglandin levels in fingertip tissue differ between people with and without clubbing who have the same lung disease?",
        limits: "Tissue studies are small and much of the reasoning is indirect.",
        claims: ["SKP-NAI-010"],
      },
    ],
  },
  sources: [S.cg153, S.ng12, S.cksFungalNail, S.ukGuidance, S.textbook],
  claims: [
    { id: "SKP-NAI-010", text: "Nail unit anatomy and growth (matrix, bed, folds, lunula); onychomycosis; nail psoriasis and its link with psoriatic arthritis; systemic nail signs (clubbing and its causes, koilonychia, Beau's lines, leukonychia, half-and-half nails, splinter haemorrhages); longitudinal melanonychia and subungual melanoma with Hutchinson sign; mechanisms of clubbing including the platelet clump hypothesis and prostaglandin pathways. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SKP-NAI-001", text: "CKS fungal nail infection: toenails about seven times more often than fingernails; dermatophytes cause about 90%. Send nail clippings or scrapings for microscopy and culture to confirm the cause if the person wishes to start antifungal treatment. Self-care (short nails, non-occlusive footwear, treat tinea pedis); topical amorolfine only for early, limited or superficial infection. Oral terbinafine first line for confirmed dermatophyte infection; itraconazole or fluconazole (off-label) for Candida or non-dermatophyte infection. Assess regrowth 3 to 6 months after starting. Refer to dermatology for a child needing oral treatment, uncertain diagnosis, failed treatment, co-existing nail disease (psoriasis, lichen planus) or immunocompromise; podiatry for painful thickened toenails.", source: "nice-cks-fungal-nail-infection", locator: "Summary", review: "unreviewed" },
    { id: "SKP-NAI-002", text: "NICE NG12 (updated April 2026): refer on the suspected cancer pathway for a suspicious pigmented lesion scoring 3 or more on the weighted 7-point checklist (major features 2 points each: change in size, irregular shape, irregular colour; minor 1 point each: diameter 7 mm or more, inflammation, oozing, change in sensation), or if dermoscopy suggests melanoma; consider it for a lesion suggesting nodular melanoma or squamous cell carcinoma. For suspected basal cell carcinoma (rolled edge ulcer, fine surface vessels, pearly nodule) consider non-urgent referral, and a suspected cancer pathway referral only if delay could matter because of site or size.", source: "nice-ng12", locator: "Recommendations 1.7.1 to 1.7.7", review: "unreviewed" },
    { id: "SKP-NAI-003", text: "NICE NG12 (read 2026-12-19): refer on a suspected cancer pathway for lung cancer if the chest X-ray suggests lung cancer or the person is 40 or over with unexplained haemoptysis; offer an urgent direct access chest X-ray at 40 and over with 2 or more unexplained symptoms (cough, fatigue, breathlessness, chest pain, weight loss, appetite loss), or 1 or more if they have ever smoked; consider one at 40 and over for persistent or recurrent chest infection, clubbing, supraclavicular or persistent cervical lymphadenopathy, chest signs of lung cancer or thrombocytosis.", source: "nice-ng12", locator: "Recommendations 1.1.1 to 1.1.3", review: "unreviewed" },
    { id: "SKP-NAI-004", text: "Assessment of severity, impact, arthritis and comorbidities; annual psoriatic arthritis assessment and prompt rheumatology referral; cardiovascular risk assessment in severe psoriasis; topical first line; adult trunk and limb, scalp and face, flexure and genital topical steps with time limits; narrowband UVB; criteria for conventional systemic treatment with methotrexate first, ciclosporin in set situations and acitretin as an alternative.", source: "nice-cg153", locator: "Recommendations 1.2.1.1 to 1.2.1.8, 1.2.2.1 to 1.2.2.3, 1.2.3.1, 1.2.3.2, 1.3.1.1, 1.3.1.2, 1.3.2.1 to 1.3.2.5, 1.3.3.1 to 1.3.3.4, 1.3.4.1 to 1.3.4.3, 1.4.1.1, 1.5.1.1, 1.5.2.1 to 1.5.2.6", review: "unreviewed" },
    { id: "SKP-NAI-020", text: "Examination of all nails, skin, joints, chest and heart; nail clippings for mycology before oral treatment; FBC and ferritin; albumin, liver and renal tests; chest radiograph and CT for new clubbing; blood cultures and echocardiography for suspected endocarditis; nail matrix biopsy; urgent suspected skin cancer referral for suspicious pigmented bands; suspected lung cancer pathway; oral terbinafine for confirmed dermatophyte onychomycosis, topical for limited disease; nail psoriasis care; paronychia management; specialist referral criteria. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
