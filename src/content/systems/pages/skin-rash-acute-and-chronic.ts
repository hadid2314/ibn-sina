import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Skin rash (acute and chronic): how rashes arise from barrier failure, immune activation, infection, drug
 * hypersensitivity and vascular damage, and how to spot the dangerous ones (meningococcal sepsis, Stevens-Johnson
 * syndrome and toxic epidermal necrolysis, erythroderma, eczema herpeticum). Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const skinRashAcuteAndChronic: TopicPage = {
  slug: "skin-rash-acute-and-chronic",
  vignette: {
    text:
      "A 46-year-old woman started a new medicine for epilepsy three weeks ago. For two days she has had a fever, sore eyes and a painful mouth, and now has dusky red patches on her chest and face that are spreading and starting to blister. The skin is very painful to touch, and gentle sideways pressure makes the top layer slide off. Her lips are crusted and bleeding.",
    question: "What is the most likely cause of this rash, and what should be done first?",
    reveal:
      "This is Stevens-Johnson syndrome or toxic epidermal necrolysis (SJS/TEN): a severe drug reaction in which the immune system kills keratinocytes, so the epidermis separates from the dermis. Painful skin, blistering, a positive Nikolsky sign and involvement of the mouth and eyes in the weeks after starting a high-risk drug (here an anticonvulsant such as lamotrigine or carbamazepine) are typical. Stop the suspected drug immediately, start ABCDE resuscitation with fluids, analgesia and temperature control, and arrange urgent transfer to a burns unit or intensive care with dermatology and ophthalmology input.",
  },
  summary: {
    beginner:
      "A rash is a change in the colour or texture of the skin. Most are caused by dry, irritated skin, allergies or common infections and settle with simple treatment. A few are emergencies: a rash that does not fade when pressed with a glass in someone who is unwell, a blistering rash where skin peels off, or red, hot skin covering almost the whole body.",
    student:
      "Describe the rash: distribution, morphology (macules, papules, plaques, vesicles, bullae, pustules, wheals, purpura), colour, scale and whether it blanches. Ask about onset, itch, pain, systemic symptoms, new medicines, contacts, travel and atopy. Acute: viral exanthems, urticaria, cellulitis, impetigo, drug eruptions, erythema multiforme, meningococcal sepsis, SJS/TEN. Chronic: atopic and contact dermatitis, psoriasis, seborrhoeic dermatitis, tinea, scabies, acne, rosacea, lichen planus, and skin signs of systemic disease. Emergencies: non-blanching rash with fever, SJS/TEN, erythroderma, eczema herpeticum and necrotising fasciitis. Chronic inflammatory rashes are managed with emollients and topical corticosteroids matched to site and severity; infections with the right antimicrobial; drug reactions by stopping the drug.",
    advanced:
      "Morphology maps to the level of the skin involved: epidermal disease scales, dermal inflammation gives papules and plaques without scale, vessel damage gives purpura, and cleavage at different depths gives flaccid (intraepidermal) or tense (subepidermal) blisters. Erythema is harder to see on dark skin, where inflammation may look violaceous or grey-brown, so texture, warmth and the patient's own description matter more. Severe cutaneous drug reactions are T-cell mediated and some are strongly associated with particular human leucocyte antigen (HLA) types, which is the basis for genetic screening before certain drugs in some populations.",
  },
  normal: {
    beginner: "Healthy skin keeps water in and germs out, and has its own immune guards that usually stay calm.",
    student:
      "The stratum corneum (corneocytes in a lipid matrix, held by filaggrin-derived proteins) is the barrier. Langerhans cells and resident T cells survey for antigen; dermal vessels dilate and leak in inflammation, and mast cells release histamine in urticaria.",
    advanced: "A defective barrier lets allergens and irritants in and water out, priming type 2 inflammation (atopic dermatitis); psoriasis is driven largely by the interleukin-23 and interleukin-17 axis causing keratinocyte hyperproliferation.",
  },
  keyPoints: [
    "Describe distribution and morphology first; they narrow the differential more than anything else.",
    "Non-blanching rash with fever: suspect meningococcal sepsis and treat immediately.",
    "Painful skin, blistering, mucosal involvement after a new drug: SJS/TEN, stop the drug.",
    "Red skin over most of the body (erythroderma): skin failure, admit.",
    "Chronic inflammatory rashes: emollients plus the right strength of topical steroid.",
  ],
  mechanism: [
    {
      id: "skin",
      kind: "trigger",
      label: "Skin barrier and immune surveillance",
      why: {
        beginner: "Skin is a wall and a guard post; a rash appears when the wall fails or the guards overreact.",
        student: "The stratum corneum limits water loss and entry of irritants and microbes; skin immune cells and vessels respond to injury, infection and antigen with inflammation that is visible as a rash.",
      },
      claims: ["SKP-RSH-010"],
    },
    {
      id: "barrier",
      kind: "process",
      label: "Barrier fails and type 2 inflammation follows (eczema, contact dermatitis)",
      from: [{ id: "skin", verb: "is disrupted when", type: "causes" }],
      why: {
        beginner: "Dry, leaky skin lets irritants in, making it itchy, red and sore.",
        student: "Filaggrin variants, soaps and irritants weaken the barrier; allergens trigger type 2 inflammation (atopic dermatitis) or delayed hypersensitivity (allergic contact dermatitis). Itch and scratching worsen the barrier further.",
      },
      claims: ["SKP-RSH-010"],
    },
    {
      id: "prolif",
      kind: "process",
      label: "Immune signals drive keratinocyte overgrowth (psoriasis)",
      from: [{ id: "skin", verb: "is driven when", type: "causes" }],
      why: {
        beginner: "The skin is told to make new cells far too fast, so thick, scaly patches build up.",
        student: "T-cell cytokines (interleukin-17 and interleukin-23) accelerate keratinocyte turnover, producing well-demarcated red plaques with silvery scale on extensor surfaces and scalp, with nail pitting.",
      },
      claims: ["SKP-RSH-010"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Microbes invade or infest the skin (cellulitis, impetigo, tinea, scabies, viral exanthems)",
      from: [{ id: "skin", verb: "is breached when", type: "causes" }],
      why: {
        beginner: "Germs or tiny mites get into or onto the skin, or a virus in the blood shows up as a rash.",
        student: "Bacteria (Staphylococcus aureus, streptococci) cause impetigo and cellulitis; dermatophytes cause scaly annular tinea; scabies mites cause itchy burrows in finger webs and wrists; viruses cause widespread exanthems.",
      },
      claims: ["SKP-RSH-010"],
    },
    {
      id: "drug",
      kind: "process",
      label: "Hypersensitivity to drugs or allergens (urticaria, drug eruption, SJS/TEN)",
      from: [{ id: "skin", verb: "is attacked when", type: "causes" }],
      predict: "Why does a severe drug rash usually begin days to weeks after the drug is started rather than within minutes?",
      why: {
        beginner: "The body reacts against a medicine or allergen, from mild itchy wheals to skin dying and peeling off.",
        student: "Mast cell degranulation gives short-lived wheals (urticaria). T-cell mediated reactions give morbilliform drug eruptions or, at the severe end, keratinocyte death in SJS/TEN, typically 4 to 28 days after a new drug.",
      },
      claims: ["SKP-RSH-010"],
    },
    {
      id: "vessel",
      kind: "process",
      label: "Vessel wall damage or clotting leaks blood into the skin (vasculitis, meningococcal sepsis)",
      from: [{ id: "skin", verb: "is damaged when", type: "causes" }],
      why: {
        beginner: "Damaged small blood vessels leak blood into the skin, making spots that do not fade when pressed.",
        student: "Bacterial toxins and disseminated intravascular coagulation (DIC) in meningococcal sepsis, immune-complex vasculitis and low platelets cause petechiae and purpura, which do not blanch.",
      },
      claims: ["SKP-RSH-010"],
    },
    {
      id: "nonblanch",
      kind: "sign",
      label: "Non-blanching purpura, or blistering with a positive Nikolsky sign",
      from: [
        { id: "vessel", verb: "is shown by", type: "reveals" },
        { id: "drug", verb: "at its most severe shows", type: "reveals" },
      ],
      why: {
        beginner: "Spots that stay visible under a pressed glass, or skin that slides off with gentle rubbing, mean danger.",
        student: "The glass test separates purpura (non-blanching, blood outside vessels) from erythema. A positive Nikolsky sign means the epidermis separates with lateral pressure: SJS/TEN or staphylococcal scalded skin syndrome.",
      },
      claims: ["SKP-RSH-010", "SKP-RSH-020"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Scrapings, swabs, bloods and biopsy identify the cause",
      from: [{ id: "infect", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "Simple tests on skin flakes, swabs and blood, and sometimes a small skin sample, find the cause.",
        student: "Skin scrapings and nail clippings for fungus; swabs for bacteria and herpes simplex virus PCR; full blood count, CRP, blood cultures and clotting in unwell patients; skin biopsy for uncertain or blistering rashes.",
      },
      claims: ["SKP-RSH-020"],
    },
    {
      id: "failure",
      kind: "complication",
      label: "Skin failure, sepsis and shock (erythroderma, SJS/TEN, meningococcal disease)",
      from: [
        { id: "nonblanch", verb: "can progress to", type: "risk" },
        { id: "barrier", verb: "if extensive can cause", type: "risk" },
      ],
      why: {
        beginner: "When large areas of skin fail, the body loses fluid and heat and germs get in, which can be fatal.",
        student: "Erythroderma (inflamed skin over most of the body surface) and SJS/TEN cause fluid and protein loss, hypothermia, high-output cardiac strain and infection. Meningococcal sepsis can cause shock and death within hours. Eczema herpeticum spreads rapidly in eczematous skin.",
      },
      claims: ["SKP-RSH-010"],
    },
  ],
  mindMap: [
    { label: "Inflammatory (often chronic)", items: ["Atopic dermatitis", "Contact dermatitis", "Psoriasis", "Seborrhoeic dermatitis", "Lichen planus", "Acne and rosacea"] },
    { label: "Infective", items: ["Cellulitis", "Impetigo", "Tinea", "Scabies", "Viral exanthems", "Shingles", "Eczema herpeticum"] },
    { label: "Hypersensitivity", items: ["Urticaria", "Morbilliform drug eruption", "Erythema multiforme", "SJS/TEN", "DRESS"] },
    { label: "Vascular and systemic", items: ["Meningococcal sepsis", "Vasculitis", "Thrombocytopenic purpura", "Lupus", "Erythema nodosum"] },
    { label: "Red flags", items: ["Non-blanching rash with fever", "Mucosal involvement", "Blistering or skin peeling", "Erythroderma", "Systemically unwell", "Rapid spread"] },
    { label: "Key tests", items: ["Glass test", "Skin scrapings and swabs", "Full blood count and CRP", "Blood cultures", "Skin biopsy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Onset, spread, itch or pain; duration (days versus months)", node: "skin", presents: ["pruritus"] },
      { text: "New medicines in the last weeks, including over-the-counter", node: "drug", presents: ["allergy-allergic-reaction"] },
      { text: "Fever, feeling very unwell, headache or neck stiffness", node: "vessel", presents: ["fever", "purpuric-petechial-rash"] },
      { text: "Sore mouth, eyes or genitals", node: "drug" },
      { text: "Atopy, family history, contacts with similar rash, travel, occupation and irritants", node: "barrier" },
      { text: "Joint pain or nail changes", node: "prolif", presents: ["joint-pain-swelling-stiffness-acute-and-chronic", "nail-abnormalities"] },
    ],
    signs: [
      { text: "Distribution: flexural (atopic eczema), extensor and scalp (psoriasis), sun-exposed, contact site, dermatomal (shingles)", node: "barrier" },
      { text: "Well-demarcated plaques with silvery scale; nail pitting", node: "prolif" },
      { text: "Hot, tender, spreading erythema; golden crusts; annular scaly edge; burrows in finger webs", node: "infect" },
      { text: "Transient wheals; target lesions; widespread blotchy erythema after a new drug", node: "drug", presents: ["anaphylaxis-presentation"] },
      { text: "Non-blanching petechiae or purpura; blisters and peeling; mucosal erosions", node: "nonblanch" },
    ],
    labs: [
      { text: "Raised white cell count and CRP; positive blood cultures; abnormal clotting in sepsis", node: "failure", claims: ["SKP-RSH-020"] },
      { text: "Fungal hyphae on scrapings; herpes simplex on swab PCR", node: "tests", claims: ["SKP-RSH-020"] },
      { text: "Biopsy: full-thickness epidermal necrosis (SJS/TEN), vasculitis, or features of a specific dermatosis", node: "tests", claims: ["SKP-RSH-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE and observations; glass test on any red spots in an unwell patient",
        shows: {
          beginner: "Checks how unwell the person is and whether spots fade when pressed.",
          student: "Non-blanching rash with fever or shock is treated as meningococcal sepsis without waiting for tests; record mucosal involvement and percentage of skin affected in blistering rashes.",
        },
        node: "nonblanch",
        claims: ["SKP-RSH-020"],
      },
      { test: "Full blood count, CRP, renal and liver function, blood cultures and clotting when systemically unwell", shows: "Sepsis, DIC, organ involvement (for example eosinophilia and liver involvement in severe drug reactions).", node: "failure", claims: ["SKP-RSH-020"] },
    ],
    confirmatory: [
      { test: "Skin scrapings, nail clippings and swabs (bacterial culture, viral PCR)", shows: "Dermatophyte, bacterial or herpes simplex infection.", node: "tests", claims: ["SKP-RSH-020"] },
      { test: "Patch testing (specialist) for suspected allergic contact dermatitis", shows: "The specific contact allergen.", node: "barrier", claims: ["SKP-RSH-006", "SKP-RSH-020"] },
    ],
    definitive: [
      { test: "Skin biopsy for histology and immunofluorescence", shows: "Diagnosis of uncertain, blistering, vasculitic or persistent rashes.", node: "tests", claims: ["SKP-RSH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected meningococcal sepsis: immediate parenteral antibiotics (benzylpenicillin in the community if it will not delay transfer) and emergency admission", claims: ["SKP-RSH-001", "SKP-RSH-020"] },
      { action: "Suspected SJS/TEN: stop all suspect drugs, resuscitate, analgesia, keep warm, and transfer to a burns unit or intensive care with dermatology and ophthalmology review", claims: ["SKP-RSH-002", "SKP-RSH-020"] },
      { action: "Erythroderma or eczema herpeticum: admit; fluids, temperature control, emollients; systemic aciclovir for eczema herpeticum", claims: ["SKP-RSH-020"] },
    ],
    firstLine: [
      { action: "Eczema: liberal emollients and soap substitutes; topical corticosteroid of the lowest potency that controls flares, matched to site", claims: ["SKP-RSH-003", "SKP-RSH-020"] },
      { action: "Psoriasis: emollients, topical vitamin D analogue and corticosteroid; treat infections with the appropriate antibiotic, antifungal or scabicide (treating all close contacts for scabies)", claims: ["SKP-RSH-004", "SKP-RSH-020"] },
      { action: "Urticaria and mild drug eruptions: stop the culprit, non-sedating antihistamine; check for anaphylaxis features", claims: ["SKP-RSH-005", "SKP-RSH-020"] },
    ],
    definitive: [
      { action: "Moderate to severe chronic inflammatory disease: dermatology for phototherapy or systemic immunomodulators and biologics", claims: ["SKP-RSH-020"] },
      { action: "Record the culprit drug clearly as an allergy after a severe drug reaction", claims: ["SKP-RSH-002", "SKP-RSH-020"] },
    ],
    escalation: [
      { action: "Same-day dermatology or emergency referral for blistering, mucosal involvement, erythroderma, suspected eczema herpeticum or a rash in a systemically unwell patient", claims: ["SKP-RSH-020"] },
    ],
  },
  reasoning: [
    { answer: "The stratum corneum keeps water in and microbes out; skin immune cells and vessels respond to threats with inflammation." },
    { answer: "Barrier failure, immune-driven keratinocyte overgrowth, infection or infestation, hypersensitivity, or vessel damage produce visible change." },
    { answer: "Itch and sleep loss in chronic rashes; at the severe end, fluid loss, sepsis, shock and skin failure." },
    { answer: "Distribution, morphology, time course, itch or pain, systemic symptoms, new drugs, contacts and atopy." },
    { answer: "Common: atopic and contact dermatitis, viral exanthems, urticaria, psoriasis, tinea, impetigo, scabies. Dangerous: meningococcal sepsis, SJS/TEN, erythroderma, eczema herpeticum, necrotising fasciitis, vasculitis." },
    { answer: "Non-blanching rash with fever, mucosal involvement, blistering or skin peeling, erythroderma, rapid spread, a systemically unwell patient." },
    { answer: "Identify emergencies first and treat them; then restore the barrier, calm inflammation, treat infection and remove the trigger." },
    { answer: "A new drug, mucosal involvement or a positive Nikolsky sign changes the plan to stopping drugs and emergency care; a non-blanching rash changes it to immediate antibiotics." },
  ],
  twist: {
    change: "Instead, a 3-year-old with known atopic eczema has a rapidly worsening flare with clusters of painful, punched-out erosions on her face, a fever and is irritable.",
    consequence: "This suggests eczema herpeticum: herpes simplex spreading across eczematous skin. It needs same-day assessment, systemic aciclovir and urgent ophthalmology review if the skin around the eyes is involved.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why purpura does not blanch when pressed with a glass but erythema does.",
      prompt: "Where is the blood in each case?",
      keyPoints: ["Erythema is blood inside dilated vessels", "Pressure empties those vessels, so the redness fades", "Purpura is blood that has leaked out of vessels", "Extravasated blood cannot be pushed away", "So purpura stays visible under pressure"],
      model: "In erythema the redness comes from blood inside dilated dermal vessels, which pressure squeezes empty, so it fades. In purpura blood has leaked out of damaged vessels into the tissue, where pressure cannot move it, so it remains visible.",
      rule: "In the vessel: blanches. Out of the vessel: does not.",
    },
    q2: {
      kind: "recognition",
      stem: "A 17-year-old student has had a fever and leg pains for 12 hours. He now has cold hands, a heart rate of 130 per minute and a few dark red spots on his legs that do not fade under a glass.",
      prompt: "What is the most dangerous diagnosis and what must happen now?",
      keyPoints: ["Fever with non-blanching rash", "Early signs of shock (cold peripheries, tachycardia)", "Leg pain is an early feature of sepsis", "Meningococcal sepsis", "Immediate antibiotics and emergency care"],
      model: "Meningococcal sepsis. Give parenteral antibiotics immediately (benzylpenicillin in the community if it will not delay transfer), start resuscitation and transfer as an emergency; do not wait for tests.",
      answerLabel: "Meningococcal sepsis",
      rule: "Fever plus non-blanching rash: antibiotics now.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old man has well-demarcated red plaques with thick silvery scale on his elbows, knees and scalp, and pitting of his fingernails.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Chronic plaque psoriasis", why: "Correct. Extensor plaques with silvery scale, scalp involvement and nail pitting." },
        { text: "Atopic eczema", why: "Affects flexures in adults, with poorly defined borders and lichenification.", errorType: "discrimination" },
        { text: "Tinea corporis", why: "Annular lesions with an active scaly edge and central clearing, usually not symmetrical extensor plaques.", errorType: "discrimination" },
        { text: "Seborrhoeic dermatitis", why: "Greasy scale on scalp, eyebrows and nasolabial folds, not thick extensor plaques.", errorType: "discrimination" },
        { text: "Lichen planus", why: "Purple, flat-topped, itchy papules on the wrists, not thick scaly plaques.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Distribution and morphology point to psoriasis; nail pitting supports it.",
      rule: "Extensor, silvery, sharp edge: psoriasis.",
    },
    q4: {
      kind: "investigation",
      stem: "A 40-year-old woman has a slowly enlarging, itchy, ring-shaped patch on her thigh with a scaly red edge and a clearer centre. It has worsened with a topical steroid.",
      lead: "What is the most useful investigation?",
      options: [
        { text: "Skin scrapings for fungal microscopy and culture", why: "Correct. Annular scaly lesion worsened by steroid suggests tinea." },
        { text: "Skin biopsy", why: "Too invasive as a first step for likely tinea.", errorType: "sequencing" },
        { text: "Patch testing", why: "For allergic contact dermatitis, not an annular scaly lesion.", errorType: "application" },
        { text: "Antinuclear antibodies", why: "Not the first test for this picture.", errorType: "application" },
        { text: "Bacterial swab", why: "Tinea is fungal.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Scrapings confirm dermatophyte infection; topical steroids can mask and spread tinea (tinea incognito).",
      rule: "Ring with scale, worse with steroid: scrape it.",
    },
    q5: {
      kind: "management",
      stem: "A 55-year-old man started allopurinol two weeks ago. He now has a fever, painful red skin over a large area with blisters, erosions in his mouth and red eyes.",
      lead: "What is the most important first step?",
      options: [
        { text: "Stop allopurinol and arrange emergency care in a burns unit or intensive care", why: "Correct. Suspected SJS/TEN: stop the culprit and give specialist supportive care." },
        { text: "Prescribe a potent topical corticosteroid and review in a week", why: "Fails to recognise a life-threatening reaction.", errorType: "threshold" },
        { text: "Continue allopurinol and add an antihistamine", why: "Continuing the culprit drug worsens the reaction.", errorType: "knowledge" },
        { text: "Oral flucloxacillin for impetigo", why: "Mucosal involvement and painful blistering after a new drug point to SJS/TEN.", errorType: "discrimination" },
        { text: "Arrange a routine skin biopsy in clinic", why: "Biopsy may confirm, but the patient needs emergency care first.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Withdrawing the drug quickly and moving the patient to specialist supportive care are the key early steps in SJS/TEN.",
      rule: "New drug, blisters, sore mouth: stop it, admit.",
      safetyCritical: true,
    },
  },
  levels: {
    "Skin barrier and immune surveillance": { beginner: "Skin is a wall and a guard" },
    "Barrier fails and type 2 inflammation follows (eczema, contact dermatitis)": { beginner: "Leaky skin gets itchy and red" },
    "Immune signals drive keratinocyte overgrowth (psoriasis)": { beginner: "Skin cells grow too fast" },
    "Microbes invade or infest the skin (cellulitis, impetigo, tinea, scabies, viral exanthems)": { beginner: "Germs or mites get in" },
    "Hypersensitivity to drugs or allergens (urticaria, drug eruption, SJS/TEN)": { beginner: "The body reacts against a drug" },
    "Vessel wall damage or clotting leaks blood into the skin (vasculitis, meningococcal sepsis)": { beginner: "Small vessels leak blood" },
    "Non-blanching purpura, or blistering with a positive Nikolsky sign": { beginner: "Spots that stay, or skin that peels" },
    "Scrapings, swabs, bloods and biopsy identify the cause": { beginner: "Tests find the cause" },
    "Skin failure, sepsis and shock (erythroderma, SJS/TEN, meningococcal disease)": { beginner: "The skin fails and the body is in danger" },
  },
  enquiry: {
    opening: "The same drug can be taken safely by millions, yet in a few people it causes the skin to die and peel away.",
    questions: [
      {
        question: "Why do only some people develop SJS/TEN from a given drug?",
        status: "emerging",
        answer: {
          beginner: "Some people inherit immune system types that recognise a particular drug as a threat, so their immune cells attack their own skin.",
          student: "Specific HLA types are strongly associated with SJS/TEN from particular drugs in certain populations; the drug is thought to alter how HLA presents peptides to T cells, which then kill keratinocytes.",
          advanced: "Carrying the risk HLA type is necessary but not sufficient for most associations, so other factors (T-cell receptor repertoire, drug metabolism, concurrent infection) must contribute; the frequency of risk alleles varies between populations, limiting universal screening.",
        },
        discriminate: "Among carriers of a risk HLA type who take the drug, what distinguishes the few who react from those who do not?",
        limits: "Severe reactions are rare, so studies are small and often confined to particular ancestries.",
        claims: ["SKP-RSH-010"],
      },
    ],
  },
  sources: [S.cksContactDerm, S.cksUrticaria, S.cg153, S.cg57, S.cg183, S.ng240, S.ukGuidance, S.textbook],
  claims: [
    { id: "SKP-RSH-010", text: "Skin barrier and cutaneous immunity; mechanisms of atopic and contact dermatitis, psoriasis, skin infections and infestations, urticaria, drug eruptions and SJS/TEN, vasculitis and meningococcal purpura; morphology and blanching; erythroderma, eczema herpeticum and skin failure; HLA associations with severe drug reactions. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SKP-RSH-001", text: "Emergency transfer; pre-hospital IV or IM ceftriaxone or benzylpenicillin for strongly suspected meningococcal disease unless it delays transfer, and for meningitis only if transfer is significantly delayed; senior assessment; antibiotics within 1 hour of arrival after bloods and, if safe and not delaying, LP; blood tests including whole-blood PCR and HIV test; throat swab; no routine imaging before LP, imaging criteria and LP contraindications; CSF tests within 4 hours; ceftriaxone (cefotaxime if contraindicated), amoxicillin for Listeria risk, no routine aciclovir; organism-specific durations; IV ceftriaxone 5 days for meningococcal disease; dexamethasone over 3 months, continued only for pneumococcus or Hib; no routine steroids in meningococcal disease.", source: "nice-ng240", locator: "Recommendations 1.2.1 to 1.8.7", review: "unreviewed" },
    { id: "SKP-RSH-002", text: "NICE CG183: suspect drug allergy from the history, examination and timing (anaphylaxis or urticaria usually within 1 hour; exanthem or fixed drug eruption 6 to 10 days after first exposure; DRESS 2 to 6 weeks; Stevens-Johnson syndrome or toxic epidermal necrolysis 7 to 14 days; within 3 days of re-exposure). Allergy is more likely if the drug is known to cause that reaction or a similar reaction occurred before, and less likely with a possible non-drug cause or gastrointestinal symptoms alone. After suspected drug anaphylaxis take 2 timed mast cell tryptase samples; do not use specific IgE testing outside specialist settings. Consider stopping the drug, treat the reaction, send severe reactions to hospital, and document the drug, reaction, date and drugs to avoid, recording allergy separately from adverse drug reactions and checking allergy status before every prescription. Refer to a specialist drug allergy service after suspected anaphylaxis or a severe non-immediate cutaneous reaction (DRESS, Stevens-Johnson syndrome, toxic epidermal necrolysis), and for suspected beta-lactam allergy when a beta-lactam is needed or likely to be needed often. After a non-selective NSAID reaction avoid all non-selective NSAIDs; asthma with nasal polyps suggests NSAID-sensitive asthma.", source: "nice-cg183", locator: "Recommendations 1.1 to 1.4", review: "unreviewed" },
    { id: "SKP-RSH-003", text: "CG57 (children under 12): diagnose atopic eczema from itchy skin plus 3 or more criteria (flexural dermatitis now or previously, dry skin in 12 months, asthma or allergic rhinitis or family atopy under 4, onset under 2). Stepped care: emollients always; mild, moderate or potent topical corticosteroid matched to severity, mild on face and neck; topical calcineurin inhibitors second line from age 2 with specialist advice; bandages; phototherapy and systemic therapy for severe disease under specialist care. Most children with mild eczema need no allergy tests. Eczema herpeticum: immediate systemic aciclovir and same-day specialist referral. Consider topical corticosteroid on 2 consecutive days a week for frequent flares. Urgent referral if severe and unresponsive after 1 week.", source: "nice-cg57", locator: "Recommendations 1.1.1.2, 1.4.1.2, 1.4.1.5, table 2, 1.5.1.4, 1.5.1.11, 1.5.1.13, 1.5.1.17, 1.5.1.19, 1.5.1.21 to 1.5.1.24, 1.5.1.40, 1.5.1.41, 1.5.1.43, 1.7.1.1 to 1.7.1.3", review: "unreviewed" },
    { id: "SKP-RSH-004", text: "Assessment of severity, impact, arthritis and comorbidities; annual psoriatic arthritis assessment and prompt rheumatology referral; cardiovascular risk assessment in severe psoriasis; topical first line; adult trunk and limb, scalp and face, flexure and genital topical steps with time limits; narrowband UVB; criteria for conventional systemic treatment with methotrexate first, ciclosporin in set situations and acitretin as an alternative.", source: "nice-cg153", locator: "Recommendations 1.2.1.1 to 1.2.1.8, 1.2.2.1 to 1.2.2.3, 1.2.3.1, 1.2.3.2, 1.3.1.1, 1.3.1.2, 1.3.2.1 to 1.3.2.5, 1.3.3.1 to 1.3.3.4, 1.3.4.1 to 1.3.4.3, 1.4.1.1, 1.5.1.1, 1.5.2.1 to 1.5.2.6", review: "unreviewed" },
    { id: "SKP-RSH-005", text: "Acute urticaria lasts under 6 weeks; chronic urticaria persists for 6 weeks or longer on a nearly daily basis (spontaneous, autoimmune or inducible). Investigations are not usually required. Acute urticaria is likely to be self-limiting. Offer a daily non-sedating antihistamine for up to 6 weeks, plus a short course (up to 7 days) of oral corticosteroid for severe symptoms; continue daily for 3 to 6 months if persistent or recurrent. If inadequate response: increase the antihistamine up to four times the licensed dose (off-label), switch antihistamine, add calamine or a sedating antihistamine at night, or refer to dermatology or immunology. Also refer suspected urticarial vasculitis (painful, persistent), food or latex allergy, or hard-to-manage inducible urticaria such as solar or cold; refer to a clinical psychologist when quality of life is badly affected.", source: "nice-cks-urticaria", locator: "CKS Urticaria: Summary", review: "unreviewed" },
    { id: "SKP-RSH-006", text: "Allergic contact dermatitis is a type IV (delayed) hypersensitivity after sensitisation (cosmetics, fragrances, hair dye, nickel, topical medicines, plants); irritant contact dermatitis is non-immunological and needs no sensitisation (wet work, detergents, acids and alkalis). Atopic, allergic and irritant dermatitis are hard to tell apart and may coexist. Acute disease shows erythema and vesicles; chronic disease dryness, lichenification and fissuring; distribution helps (finger webs suggest irritant). Patch testing may be needed to identify the cause. Treat by avoiding the stimulus, liberal emollients, topical corticosteroids as appropriate, and treating secondary infection. Consider dermatology referral for occupational dermatitis (employers must report occupational skin disease to the Health and Safety Executive), severe, chronic or recurrent dermatitis especially of hands and face, loss of control, or atypical or unresponsive disease.", source: "nice-cks-dermatitis-contact", locator: "CKS Dermatitis - contact: Summary", review: "unreviewed" },
    { id: "SKP-RSH-020", text: "ABCDE and glass test; bloods and blood cultures when unwell; scrapings, swabs, patch testing and biopsy; immediate parenteral antibiotics (benzylpenicillin in the community) and admission for suspected meningococcal sepsis; stopping suspect drugs and burns unit or intensive care for SJS/TEN; admission for erythroderma and aciclovir for eczema herpeticum; emollients and topical corticosteroids for eczema; topical treatments for psoriasis; antimicrobials and contact treatment for infections and scabies; antihistamines for urticaria; dermatology referral and systemic treatment; recording drug allergy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
