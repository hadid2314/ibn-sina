import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Breast tenderness or pain (mastalgia): how hormonal, focal breast, infective and extramammary causes produce breast
 * pain and how to tell them apart. Teaching draft, not clinically reviewed. Investigation and management points come
 * from general UK teaching and have not yet been checked against UK guidance.
 */
export const breastTendernessPain: TopicPage = {
  slug: "breast-tenderness-pain",
  vignette: {
    text:
      "A 29-year-old woman has had aching, heavy pain in both breasts for several months. It builds in the week before each period, is worst in the upper outer parts of both breasts and eases once bleeding starts. She is not breastfeeding and has no fever. Examination shows diffusely tender, slightly nodular breasts with no discrete lump, skin change or nipple discharge, and no axillary nodes.",
    question: "What is the most likely cause, and what should be done first?",
    reveal:
      "Cyclical mastalgia: hormonally driven breast tenderness that rises in the luteal phase and settles with menstruation. Examination shows no discrete lump or red flag, so she does not need imaging or referral. First steps are explanation and reassurance that pain alone is rarely a sign of cancer, a well-fitting supportive bra, simple analgesia such as paracetamol or a topical non-steroidal anti-inflammatory drug (NSAID), a pain diary to confirm the pattern, and a review of any hormonal medicines.",
  },
  summary: {
    beginner:
      "Breast pain is very common and is rarely caused by cancer. Most often it comes and goes with the monthly cycle, affecting both breasts. Pain in one spot, a red hot breast while breastfeeding, or pain from the chest wall underneath are the other main patterns. A lump, skin changes or a breast that looks infected but is not getting better need checking.",
    student:
      "Mastalgia is cyclical (bilateral, diffuse, luteal phase, younger women) or non-cyclical (often unilateral and focal: cysts, duct ectasia, periductal mastitis, medicines, pregnancy). Infection (lactational mastitis or abscess) gives a red, hot, tender wedge with fever. Extramammary pain (costochondritis, musculoskeletal strain, shingles, cardiac, gallbladder) is felt in the breast but arises elsewhere. Pain alone is a weak marker of cancer; a lump, skin or nipple change, or unresolving inflammation needs triple assessment. Most mastalgia is managed with reassurance, a supportive bra and simple analgesia.",
    advanced:
      "Women with cyclical mastalgia do not have consistently abnormal circulating hormone levels; increased end-organ sensitivity to normal fluctuations and changes in prolactin dynamics have been proposed. Inflammatory breast cancer can mimic mastitis, and unresolving 'infection' in a non-lactating woman needs biopsy. Specialist hormonal treatments have significant adverse effects and are reserved for severe, persistent pain after simpler measures.",
  },
  normal: {
    beginner: "Breast tissue swells a little before each period because of hormones, so some tenderness then is normal.",
    student:
      "Oestrogen promotes ductal growth and progesterone lobular development in the luteal phase, with increased stromal fluid and blood flow. Breast skin and parenchyma are supplied by branches of the intercostal nerves, which also supply the chest wall, so chest wall pain is easily felt as breast pain.",
    advanced: "Mild premenstrual fullness is physiological; it becomes mastalgia when it is severe enough to interfere with sleep, work, exercise or relationships.",
  },
  keyPoints: [
    "Cyclical, bilateral, diffuse pain worse before periods: hormonal mastalgia; reassure and support.",
    "Focal, persistent pain in one place: examine carefully for a lump and consider chest wall causes.",
    "Red, hot, tender breast in a breastfeeding woman with fever: mastitis; continue breastfeeding.",
    "Red breast that does not settle with antibiotics, especially if not lactating: exclude inflammatory cancer.",
    "Pain alone is rarely cancer; a lump, skin or nipple change triggers triple assessment.",
  ],
  mechanism: [
    {
      id: "nerve",
      kind: "trigger",
      label: "Hormone-responsive breast tissue supplied by intercostal nerves",
      why: {
        beginner: "Breast tissue swells with monthly hormones, and the same nerves serve the breast and the chest wall beneath it.",
        student: "Cyclical oestrogen and progesterone change breast volume and stromal fluid; intercostal nerve branches carry pain from both breast and chest wall, so the source can be hard to place.",
      },
      claims: ["BRP-BTP-010"],
    },
    {
      id: "cyclic",
      kind: "process",
      label: "Luteal-phase swelling and sensitivity of glandular tissue (cyclical mastalgia)",
      from: [{ id: "nerve", verb: "are stimulated when", type: "causes" }],
      predict: "Why does cyclical breast pain usually stop after the menopause?",
      why: {
        beginner: "Before a period the breasts fill with fluid and become sore; this settles when bleeding starts.",
        student: "Exaggerated end-organ response to normal cyclical hormones causes stromal oedema and tenderness, bilateral and diffuse, worst in the upper outer quadrants. It can also occur with combined hormonal contraception or hormone replacement therapy.",
      },
      claims: ["BRP-BTP-010"],
    },
    {
      id: "focal",
      kind: "process",
      label: "Focal breast pathology or medicines stretch or inflame tissue (non-cyclical mastalgia)",
      from: [{ id: "nerve", verb: "are stimulated when", type: "causes" }],
      why: {
        beginner: "A cyst, inflamed duct or certain medicines can make one area of the breast sore all the time.",
        student: "Tense cysts, duct ectasia and periductal mastitis, early pregnancy, and medicines (hormonal treatments, some antidepressants and antipsychotics, spironolactone) cause persistent pain unrelated to the cycle.",
      },
      claims: ["BRP-BTP-010"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Milk stasis and bacterial infection inflame the breast (mastitis)",
      from: [{ id: "nerve", verb: "are stimulated when", type: "causes" }],
      why: {
        beginner: "When milk is not drained well a part of the breast becomes inflamed and can get infected.",
        student: "Milk stasis causes non-infective inflammation; bacteria, most often Staphylococcus aureus entering through a cracked nipple, cause infective mastitis, which can progress to abscess. Non-lactational periductal infection is linked to smoking.",
      },
      claims: ["BRP-BTP-010"],
    },
    {
      id: "extra",
      kind: "process",
      label: "Pain arises outside the breast and is felt there (extramammary)",
      from: [{ id: "nerve", verb: "are mimicked when", type: "causes" }],
      why: {
        beginner: "Sore ribs, muscles or even the heart can make the breast feel painful.",
        student: "Costochondritis and Tietze syndrome, muscle strain, cervical or thoracic root pain, shingles before the rash, and occasionally cardiac, pleural, oesophageal or gallbladder pain are referred to the breast region.",
      },
      claims: ["BRP-BTP-010"],
    },
    {
      id: "cycsym",
      kind: "symptom",
      label: "Bilateral aching pain building before periods",
      from: [{ id: "cyclic", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Both breasts feel heavy and sore in the days before a period.",
        student: "A pain diary over two or more cycles confirms the pattern; non-cyclical pain is constant or random and often localised to one point.",
      },
      claims: ["BRP-BTP-010"],
    },
    {
      id: "red",
      kind: "sign",
      label: "Red, hot, tender wedge of breast with fever",
      from: [{ id: "infect", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "Part of the breast turns red, hot and painful and the woman may feel feverish.",
        student: "Wedge-shaped erythema following a segment, with fever and malaise, suggests mastitis; a fluctuant tender mass suggests abscess. Erythema with peau d'orange and no fever in a non-lactating woman suggests inflammatory cancer.",
      },
      claims: ["BRP-BTP-010"],
    },
    {
      id: "us",
      kind: "lab",
      label: "Ultrasound shows a collection, cyst or a lesion needing biopsy",
      from: [
        { id: "infect", verb: "is clarified by", type: "reveals" },
        { id: "focal", verb: "is clarified by", type: "reveals" },
      ],
      why: {
        beginner: "A scan can show a pocket of pus, a fluid sac or something that needs sampling.",
        student: "Ultrasound is used for a palpable lump, a suspected abscess or focal pain with a clinical abnormality; imaging is not needed for cyclical pain with a normal examination.",
      },
      claims: ["BRP-BTP-020"],
    },
    {
      id: "abscess",
      kind: "complication",
      label: "Breast abscess, sepsis, or a missed inflammatory cancer",
      from: [{ id: "infect", verb: "can progress to", type: "risk" }],
      why: "Untreated or poorly drained mastitis can form an abscess or cause sepsis; treating an inflammatory cancer repeatedly as infection delays its diagnosis.",
      claims: ["BRP-BTP-010"],
    },
  ],
  mindMap: [
    { label: "Cyclical", items: ["Cyclical mastalgia", "Premenstrual breast fullness"] },
    { label: "Non-cyclical breast", items: ["Breast cyst", "Duct ectasia", "Periductal mastitis", "Pregnancy", "Medicines (hormonal therapy, some antidepressants, spironolactone)"] },
    { label: "Infective", items: ["Lactational mastitis", "Breast abscess", "Non-lactational abscess"] },
    { label: "Extramammary", items: ["Costochondritis", "Muscle strain", "Cervical or thoracic root pain", "Shingles", "Cardiac or gallbladder pain"] },
    { label: "Red flags", items: ["Discrete lump", "Skin dimpling or peau d'orange", "Nipple inversion or bloody discharge", "Redness not settling on antibiotics", "Systemic sepsis", "Exertional chest pain"] },
    { label: "Key tests", items: ["Examination of breasts, axillae and chest wall", "Pain diary", "Pregnancy test", "Ultrasound if lump or abscess", "Milk culture if mastitis is severe or recurrent"] },
  ],
  presentation: {
    symptoms: [
      { text: "Timing in relation to periods; one or both breasts; diffuse or focal", node: "cycsym" },
      { text: "Missed period, nausea or new contraception or hormone therapy", node: "focal", presents: ["amenorrhoea"] },
      { text: "Breastfeeding with a painful red area, fever and flu-like illness", node: "red", presents: ["fever"] },
      { text: "Pain on moving the arm or twisting, or a band-like burning pain before a rash", node: "extra", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Exertional chest discomfort, breathlessness or sweating", node: "extra", presents: ["chest-pain"] },
      { text: "A lump or nipple discharge noticed with the pain", node: "focal", presents: ["breast-lump", "nipple-discharge"] },
    ],
    signs: [
      { text: "Diffusely tender, nodular breasts with no discrete lump", node: "cyclic" },
      { text: "Wedge-shaped erythema, warmth, a fluctuant mass or cracked nipple", node: "red" },
      { text: "Tenderness reproduced by pressing on costal cartilage or ribs", node: "extra" },
      { text: "Peau d'orange or erythema without fever in a non-lactating woman", node: "abscess", claims: ["BRP-BTP-010"] },
    ],
    labs: [
      { text: "Positive pregnancy test", node: "focal" },
      { text: "Ultrasound: abscess cavity, cyst, or a solid lesion needing biopsy", node: "us", claims: ["BRP-BTP-020"] },
      { text: "Milk or pus culture growing Staphylococcus aureus", node: "infect", claims: ["BRP-BTP-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Examination of both breasts, axillae and chest wall; pregnancy test where relevant",
        shows: {
          beginner: "Looks for a lump, infection or chest wall soreness, and checks for pregnancy.",
          student: "Separates cyclical, focal, infective and extramammary pain and identifies red flags that need referral.",
        },
        node: "cycsym",
        claims: ["BRP-BTP-020"],
      },
      { test: "Pain diary over two or more menstrual cycles", shows: "Confirms a cyclical pattern and tracks response to simple measures.", node: "cycsym", claims: ["BRP-BTP-001"] },
    ],
    confirmatory: [
      { test: "Ultrasound for suspected abscess or a focal abnormality on examination", shows: "Collection suitable for aspiration, a cyst, or a solid lesion.", node: "us", claims: ["BRP-BTP-020"] },
      { test: "Milk or pus culture if mastitis is severe, recurrent or not responding", shows: "Organism and sensitivities, including resistant strains.", node: "infect", claims: ["BRP-BTP-002", "BRP-BTP-020"] },
    ],
    definitive: [
      { test: "Breast clinic triple assessment (examination, imaging, biopsy) if a lump, skin change or unresolving inflammation", shows: "Excludes or diagnoses carcinoma, including inflammatory cancer.", node: "abscess", claims: ["BRP-BTP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Exclude red flags; if systemically unwell with mastitis or a suspected abscess, assess same day for sepsis, antibiotics and drainage", claims: ["BRP-BTP-020"] },
    ],
    firstLine: [
      { action: "Cyclical or non-cyclical mastalgia with a normal examination: explanation and reassurance, a well-fitting supportive bra, topical NSAID or oral paracetamol or ibuprofen as needed; evening primrose oil, diet changes and stopping contraceptives are not routinely recommended", claims: ["BRP-BTP-001", "BRP-BTP-020"] },
      { action: "Lactational mastitis: continue breastfeeding or expressing from the affected side, analgesia and warm or cold compresses; an antibiotic active against Staphylococcus aureus (flucloxacillin in standard UK teaching) if symptoms persist or infection is likely", claims: ["BRP-BTP-002", "BRP-BTP-020"] },
    ],
    definitive: [
      { action: "Breast abscess: needle aspiration (often ultrasound guided) or incision and drainage, with antibiotics; chest wall pain: analgesia and explanation", claims: ["BRP-BTP-002", "BRP-BTP-020"] },
    ],
    escalation: [
      { action: "Refer to a breast clinic for a lump, skin or nipple changes, or inflammation not settling on antibiotics; consider specialist referral for pain affecting quality of life and sleep despite 3 months of first-line treatment, who may consider hormonal treatments with significant side effects", claims: ["BRP-BTP-001", "BRP-BTP-020"] },
    ],
  },
  reasoning: [
    { answer: "Breast tissue swells and becomes more sensitive under cyclical hormones; intercostal nerves carry pain from breast and chest wall." },
    { answer: "Exaggerated cyclical response, focal pathology or medicines, infection, or extramammary pain stimulate those nerves." },
    { answer: "Pain disrupts sleep, work and exercise; infection can form an abscess or cause sepsis; anxiety about cancer is common." },
    { answer: "Timing with the cycle, laterality, focality, lactation, fever, medicines, pregnancy, and associated lump, skin or nipple change." },
    { answer: "Common: cyclical mastalgia, musculoskeletal chest wall pain, mastitis in lactation, pregnancy. Dangerous: abscess with sepsis, inflammatory breast cancer, cardiac pain felt in the breast. Also cysts, duct ectasia, shingles, medicines." },
    { answer: "Discrete lump; skin dimpling or peau d'orange; nipple inversion or bloody discharge; redness not responding to antibiotics; systemic sepsis; exertional or cardiac-type pain." },
    { answer: "Examine, exclude red flags and pregnancy, then reassure, support and give simple analgesia; treat infection and drain abscesses; refer anything suspicious for triple assessment." },
    { answer: "A lump or skin change, failure of treatment for presumed mastitis, lactation status, and pain arising from the heart or chest wall change the plan." },
  ],
  twist: {
    change: "The woman is 3 weeks postpartum and breastfeeding, with 2 days of a painful red wedge in the left breast, temperature 38.5 °C and a fluctuant tender mass under the erythema.",
    consequence: "This is lactational mastitis that has progressed to an abscess. She needs ultrasound and aspiration or drainage with antibiotics, and should keep emptying the breast; check for sepsis.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why cyclical breast pain is worst in the week before a period and settles when bleeding starts.",
      prompt: "What do oestrogen and progesterone do to breast tissue in the luteal phase?",
      keyPoints: ["Luteal rise in oestrogen and progesterone", "Glandular proliferation and stromal fluid", "Increased tissue volume and tension", "Heightened end-organ sensitivity", "Hormone withdrawal at menstruation reverses it"],
      model: "In the luteal phase, oestrogen and progesterone stimulate lobular proliferation and increase stromal fluid and blood flow, so the breasts swell and become tender. In mastalgia the tissue seems to respond more strongly to normal hormone levels. At menstruation the hormones fall, the oedema resolves and the pain settles.",
      rule: "Pain that follows the cycle is driven by the cycle.",
    },
    q2: {
      kind: "recognition",
      stem: "A 55-year-old woman, not breastfeeding, has had a red, warm, swollen right breast for four weeks despite two courses of antibiotics. She has no fever. The skin is thickened and pitted.",
      prompt: "What is the most dangerous likely cause?",
      keyPoints: ["Not lactating", "No fever", "No response to antibiotics", "Peau d'orange", "Inflammatory breast cancer needs urgent referral"],
      model: "Inflammatory breast cancer: tumour in the dermal lymphatics causes erythema, oedema and peau d'orange that mimic infection. She needs urgent breast clinic referral for triple assessment and biopsy.",
      answerLabel: "Inflammatory breast cancer",
      rule: "Mastitis that will not settle: biopsy, do not keep treating.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 40-year-old woman has sharp pain at one spot on the inner left breast, worse when lifting her toddler. Pressing on the adjacent costal cartilage reproduces the pain exactly. Breast examination is otherwise normal.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Costochondritis", why: "Correct. Focal pain reproduced by pressure on the costal cartilage, worse with movement." },
        { text: "Cyclical mastalgia", why: "Cyclical pain is bilateral, diffuse and related to the cycle.", errorType: "discrimination" },
        { text: "Lactational mastitis", why: "No lactation, redness or fever.", errorType: "reading" },
        { text: "Breast carcinoma", why: "No lump or skin change; pain alone is a weak marker of cancer.", errorType: "threshold" },
        { text: "Duct ectasia", why: "Usually gives nipple discharge or retraction near the areola, not reproducible chest wall pain.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Pain reproduced exactly by pressing on the costal cartilage with a normal breast examination points to an extramammary chest wall cause.",
      rule: "Press and it hurts the same: chest wall.",
    },
    q4: {
      kind: "investigation",
      stem: "A 26-year-old woman has bilateral breast pain worse before each period. Examination is normal with no lump, skin change or discharge.",
      lead: "What is the most appropriate next step in assessment?",
      options: [
        { text: "A pain diary over two or more cycles, without imaging", why: "Correct. Confirms a cyclical pattern; imaging is not indicated with a normal examination." },
        { text: "Mammography", why: "Not indicated for pain alone in a young woman with a normal examination; dense tissue also limits it.", errorType: "application" },
        { text: "Urgent suspected cancer referral", why: "No red flags; pain alone does not meet the threshold.", errorType: "threshold" },
        { text: "Serum prolactin and sex hormone levels", why: "Hormone levels are usually normal and do not change management.", errorType: "knowledge" },
        { text: "Core needle biopsy", why: "There is nothing to sample.", errorType: "application" },
      ],
      correct: 0,
      explanation: "With a typical history and normal examination, document the pattern and manage in primary care.",
      rule: "Normal breasts, cyclical pain: diary, not scans.",
    },
    q5: {
      kind: "management",
      stem: "A woman 2 weeks postpartum has a painful, red, warm area in one breast for 24 hours with mild fever. There is no fluctuant mass. She asks whether to stop breastfeeding.",
      lead: "What is the most appropriate advice?",
      options: [
        { text: "Continue feeding or expressing from the affected breast, with analgesia, and start an antibiotic if it does not improve quickly or infection is likely", why: "Correct. Effective milk removal is central; antibiotics if not settling or infective." },
        { text: "Stop breastfeeding from the affected side until it settles", why: "Milk stasis worsens mastitis and raises the risk of abscess.", errorType: "mechanism" },
        { text: "Urgent surgical incision and drainage", why: "No abscess is present.", errorType: "sequencing" },
        { text: "Urgent suspected cancer referral", why: "A typical lactational mastitis; reassess if it does not resolve.", errorType: "threshold" },
        { text: "No action; mastitis always resolves", why: "Untreated infective mastitis can progress to abscess or sepsis.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Mastitis is driven by milk stasis, so keep the breast emptying, treat pain, and add an anti-staphylococcal antibiotic if it does not settle.",
      rule: "Mastitis: keep the milk moving.",
    },
  },
  levels: {
    "Hormone-responsive breast tissue supplied by intercostal nerves": { beginner: "Breast tissue changes with hormones" },
    "Luteal-phase swelling and sensitivity of glandular tissue (cyclical mastalgia)": { beginner: "Breasts swell before a period" },
    "Focal breast pathology or medicines stretch or inflame tissue (non-cyclical mastalgia)": { beginner: "One area is sore all the time" },
    "Milk stasis and bacterial infection inflame the breast (mastitis)": { beginner: "Blocked milk gets infected" },
    "Pain arises outside the breast and is felt there (extramammary)": { beginner: "Pain from the chest wall" },
    "Bilateral aching pain building before periods": { beginner: "Both breasts sore before a period" },
    "Red, hot, tender wedge of breast with fever": { beginner: "Red hot breast with fever" },
    "Ultrasound shows a collection, cyst or a lesion needing biopsy": { beginner: "A scan shows pus or a lump" },
    "Breast abscess, sepsis, or a missed inflammatory cancer": { beginner: "Abscess or a missed cancer" },
  },
  enquiry: {
    opening: "Women with cyclical mastalgia usually have normal blood hormone levels, yet their breasts hurt far more than other women's at the same point in the cycle.",
    questions: [
      {
        question: "Why do some women have severe cyclical breast pain when their hormone levels are normal?",
        status: "debated",
        answer: {
          beginner: "Their breast tissue may simply react more strongly to the same hormones, but nobody is quite sure why.",
          student: "Proposed explanations include increased receptor sensitivity in breast tissue, altered prolactin responses, differences in fatty acid composition affecting tissue sensitivity, and central pain processing. None is consistently supported.",
          advanced: "Studies of hormone levels, prolactin dynamics and essential fatty acids have given inconsistent results, and treatments based on these ideas have had mixed trial evidence; mastalgia may be several conditions sharing one symptom.",
        },
        discriminate: "Do markers of tissue receptor expression or central pain sensitisation separate women with severe cyclical mastalgia from those without?",
        limits: "Small studies, varied definitions of mastalgia and a high placebo response make findings hard to compare.",
        claims: ["BRP-BTP-010"],
      },
    ],
  },
  sources: [S.cksMastitis, S.cksBreastPain, S.ukGuidance, S.textbook],
  claims: [
    { id: "BRP-BTP-010", text: "Hormonal effects on breast tissue across the menstrual cycle and intercostal innervation; mechanisms of cyclical and non-cyclical mastalgia, medicine-induced breast pain, lactational and periductal mastitis and abscess, extramammary causes; inflammatory breast cancer mimicking infection; proposed explanations for cyclical mastalgia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "BRP-BTP-001", text: "Cyclical breast pain is common (breast pain affects up to 80% of women; cyclical is two-thirds of presentations): starts in the luteal phase, eases after menses, dull or heavy, usually bilateral and diffuse, often upper outer quadrant extending to the axilla. History and examination exclude malignancy, infection and pregnancy; without a lump, skin change or nipple discharge cancer is very unlikely. A pain diary over at least two cycles helps. Reassure; well-fitted bra by day, supportive in exercise, soft at night; topical NSAID or oral paracetamol and/or ibuprofen first line. Consider specialist referral if pain affecting quality of life and sleep persists after 3 months of first-line treatment. Evening primrose oil, flaxseed, low-fat or low-caffeine diets, vitamins B6 and E and stopping or changing contraceptives are not routinely recommended.", source: "nice-cks-breast-pain-cyclical", locator: "CKS Breast pain - cyclical: Summary", review: "unreviewed" },
    { id: "BRP-BTP-002", text: "Lactational mastitis is usually caused by milk stasis, with or without infection (most often Staphylococcus aureus); non-lactational mastitis is usually infective (S aureus, enterococci, anaerobes), central from periductal mastitis or peripheral. Suspect mastitis with a painful, tender, red, hard, often wedge-shaped area with fever or malaise. Infection is more likely with an infected nipple fissure, no improvement after 24 hours of self-care, or positive milk culture. Suspect an abscess with recent mastitis and a painful swollen lump with overlying redness and fever: refer urgently to a general surgeon. Use a suspected cancer referral for an underlying mass. First line: reassurance, simple analgesia and a cold compress, continue breastfeeding including from the affected side, manage predisposing factors (attachment, nipple damage, smoking), oral antibiotics if indicated, and advice to prevent recurrence.", source: "nice-cks-mastitis-breast-abscess", locator: "CKS Mastitis and breast abscess: Summary", review: "unreviewed" },
    { id: "BRP-BTP-020", text: "Examination of breasts, axillae and chest wall; pregnancy test; pain diary; no imaging for cyclical pain with a normal examination; ultrasound for abscess or focal abnormality; milk culture; triple assessment for red flags or unresolving inflammation; reassurance, supportive bra, paracetamol or topical NSAID, medicine review; continued breastfeeding and anti-staphylococcal antibiotic (flucloxacillin) for mastitis; aspiration or drainage of abscess; specialist referral for severe persistent mastalgia. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
