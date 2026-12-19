import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Vulval itching or lesion: how vulval skin produces itch and soreness, and how infection, dermatoses (lichen
 * sclerosus, lichen planus, eczema, lichen simplex), ulcerating infections and premalignant or malignant disease are
 * told apart. Teaching draft, not clinically reviewed. Investigation and management points come from general UK
 * teaching and have not yet been checked against UK guidance.
 */
export const vulvalItchingLesion: TopicPage = {
  slug: "vulval-itching-lesion",
  vignette: {
    text:
      "A 62-year-old woman has had vulval itching for over a year, worse at night, which has not improved with several courses of antifungal cream bought from a pharmacy. Sex has become painful and she has noticed the skin splitting. On examination there are white, shiny, crinkled patches around the vulva and the anus in a figure-of-eight pattern, with some loss of the labia minora and small areas of bruising. There is no lump or ulcer.",
    question: "What is the most likely cause, and what should be done first?",
    reveal:
      "Lichen sclerosus: a chronic inflammatory skin condition, probably autoimmune, causing itch, fragile white sclerotic skin, bruising, fissures and loss of normal architecture (fusion of the labia minora, narrowing of the introitus). The typical appearance in a figure-of-eight around vulva and anus is often enough to diagnose it; biopsy is needed if the picture is atypical or there is a persistent lump, ulcer or thickened area. Treatment is a potent topical corticosteroid (clobetasol propionate), with emollients and soap substitutes, and long-term follow-up because of a small increased risk of vulval squamous cell carcinoma.",
  },
  summary: {
    beginner:
      "Vulval itching is common. Short-lived itching with discharge is often thrush. Itching that lasts months, especially with white or thickened skin, may be a skin condition such as lichen sclerosus or eczema. Painful sores are often from herpes. A lump, sore or patch that does not heal, especially in an older woman, needs checking for cancer.",
    student:
      "Causes: infection (vulvovaginal candidiasis, herpes simplex virus (HSV), trichomonas, threadworm in children, scabies, tinea), dermatoses (lichen sclerosus, lichen planus, irritant or allergic contact dermatitis, atopic eczema, lichen simplex chronicus, psoriasis), atrophy after the menopause, and premalignant or malignant disease (vulval intraepithelial neoplasia (VIN), squamous cell carcinoma (SCC), Paget's disease of the vulva, melanoma). Also systemic causes of itch (diabetes, iron deficiency, liver or renal disease). Assess with history, examination of vulva and perianal skin (and mouth in lichen planus), swabs, glucose and biopsy of any persistent or suspicious lesion. Ulcers need HSV testing and an STI screen.",
    advanced:
      "Differentiated VIN arises in lichen sclerosus or lichen planus, is not HPV-related, is hard to see and carries a higher risk of progression than HPV-associated VIN (vulval high-grade squamous intraepithelial lesion), which affects younger women and smokers. Well-controlled lichen sclerosus on maintenance steroid appears to carry a lower cancer risk than poorly controlled disease, which is one argument for long-term maintenance rather than treating flares only.",
  },
  normal: {
    beginner: "The skin of the vulva is thin, warm and moist, so it is easily irritated by soaps, sweat, rubbing and infection.",
    student:
      "The labia majora are hair-bearing keratinised skin with sebaceous and apocrine glands; the labia minora and vestibule are less keratinised. Occlusion, moisture and friction weaken the barrier. Itch is carried by C fibres; scratching damages the barrier further and drives an itch-scratch cycle.",
    advanced: "Oestrogen maintains the thickness and moisture of vestibular and vaginal epithelium; after the menopause, atrophy lowers the threshold for irritation and changes the appearance of other dermatoses.",
  },
  keyPoints: [
    "Recurrent 'thrush' that does not respond to antifungals: examine and think of a dermatosis.",
    "White, shiny, figure-of-eight skin with loss of architecture: lichen sclerosus; treat with a potent topical steroid.",
    "Painful multiple ulcers: test for herpes simplex and screen for STIs.",
    "Persistent lump, ulcer, thickened or pigmented area, especially in older women: biopsy and urgent referral.",
    "Avoid irritants: soaps, wipes, perfumed products; use emollients and soap substitutes.",
  ],
  mechanism: [
    {
      id: "barrier",
      kind: "trigger",
      label: "Thin, moist vulval skin with a fragile barrier and itch fibres",
      why: {
        beginner: "Vulval skin is delicate, so irritation, infection or skin disease easily cause itch or soreness.",
        student: "Occlusion, moisture and friction weaken the barrier; C fibre itch signals provoke scratching, which damages skin further and sustains itch.",
      },
      claims: ["GYP-VIL-010"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Infection inflames or ulcerates the skin (candida, HSV, parasites)",
      from: [{ id: "barrier", verb: "is breached when", type: "causes" }],
      why: {
        beginner: "Thrush, herpes, worms or mites can infect the area and cause itch, soreness or sores.",
        student: "Candida: itch, erythema, satellite lesions, discharge. HSV: tingling then painful vesicles that burst into shallow ulcers, with dysuria and inguinal lymphadenopathy in primary infection. Threadworm (children, nocturnal perianal itch), scabies and tinea.",
      },
      claims: ["GYP-VIL-010"],
    },
    {
      id: "ls",
      kind: "process",
      label: "Autoimmune inflammation scars the dermis (lichen sclerosus)",
      from: [{ id: "barrier", verb: "is damaged when", type: "causes" }],
      predict: "Why does lichen sclerosus cause bruising and splitting of the skin?",
      why: {
        beginner: "The body's immune system attacks the skin, making it thin, white and scarred.",
        student: "Probably autoimmune, with associations with thyroid disease and other autoimmunity. Dermal collagen becomes homogenised and sclerotic, the epidermis thins, and small vessels are fragile: itch, purpura, fissures, fusion of labia minora, burying of the clitoris and introital narrowing.",
      },
      claims: ["GYP-VIL-010"],
    },
    {
      id: "derm",
      kind: "process",
      label: "Eczema, contact dermatitis, lichen planus or lichen simplex",
      from: [{ id: "barrier", verb: "is inflamed when", type: "causes" }],
      why: {
        beginner: "Other skin conditions, and reactions to soaps, wipes or creams, also cause itching and thickened or sore skin.",
        student: "Irritant dermatitis from soaps, wipes, incontinence, sweat; allergic contact dermatitis to fragrances, preservatives or topical anaesthetics; lichen simplex chronicus from the itch-scratch cycle (thickened lichenified skin); lichen planus (erosive vestibule with white lacy edges, often with oral involvement and vaginal scarring); psoriasis (well-demarcated red plaques without scale in skin folds).",
      },
      claims: ["GYP-VIL-010"],
    },
    {
      id: "neoplasia",
      kind: "process",
      label: "Abnormal epithelium grows (VIN and vulval cancer)",
      from: [{ id: "barrier", verb: "is transformed when", type: "causes" }],
      why: {
        beginner: "Rarely, the skin cells change and can become a cancer, often after long-standing itching or a skin condition.",
        student: "HPV-associated VIN in younger women and smokers; differentiated VIN arising in lichen sclerosus or lichen planus in older women. Vulval SCC presents as a persistent lump, ulcer, bleeding or itch, most often in older women. Also Paget's disease of the vulva and melanoma.",
      },
      claims: ["GYP-VIL-010"],
    },
    {
      id: "itch",
      kind: "symptom",
      label: "Itch, soreness, splitting, painful sex or a sore",
      from: [
        { id: "ls", verb: "is felt as", type: "causes" },
        { id: "derm", verb: "is felt as", type: "causes" },
        { id: "infect", verb: "is felt as", type: "causes" },
      ],
      why: {
        beginner: "Itching, burning, sore splits in the skin, pain with sex or passing urine, or a painful sore.",
        student: "Chronic nocturnal itch suggests a dermatosis; acute itch with discharge suggests candida; pain with ulcers suggests HSV; superficial dyspareunia from fissures or introital narrowing.",
      },
      claims: ["GYP-VIL-010"],
    },
    {
      id: "look",
      kind: "sign",
      label: "Pattern on examination: white sclerosis, erosions, plaques or a lump",
      from: [
        { id: "ls", verb: "is seen as", type: "reveals" },
        { id: "neoplasia", verb: "is seen as", type: "reveals" },
      ],
      why: {
        beginner: "What the skin looks like (white and shiny, red and raw, thick, or with a lump) points to the cause.",
        student: "Lichen sclerosus: white, shiny, crinkled figure-of-eight around vulva and anus, purpura, fissures, loss of architecture; vagina spared. Lichen planus: erosions with lacy white edges, vagina may be involved. Lichen simplex: thick, leathery skin. VIN or SCC: raised, thickened, ulcerated, warty or pigmented area.",
      },
      claims: ["GYP-VIL-010"],
    },
    {
      id: "biopsy",
      kind: "lab",
      label: "Swabs, glucose and biopsy confirm the cause",
      from: [{ id: "look", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "Swabs check for infection, a blood test checks for diabetes, and a small skin sample shows the diagnosis if it is unclear.",
        student: "Vaginal swabs for candida; viral PCR from an ulcer for HSV with an STI screen; blood glucose or HbA1c for recurrent candida; punch biopsy for atypical dermatoses, treatment failure or any persistent lump, ulcer, thickened or pigmented area.",
      },
      claims: ["GYP-VIL-020"],
    },
    {
      id: "scc",
      kind: "complication",
      label: "Scarring, introital narrowing and vulval squamous cell carcinoma",
      from: [
        { id: "ls", verb: "if untreated, leads to", type: "risk" },
        { id: "neoplasia", verb: "can progress to", type: "risk" },
      ],
      why: "Untreated lichen sclerosus and lichen planus scar the vulva, narrowing the introitus and burying the clitoris. Both carry a small increased risk of vulval SCC, which spreads to inguinal nodes; a new lump, ulcer or persistent thickening needs biopsy.",
      claims: ["GYP-VIL-010"],
    },
  ],
  mindMap: [
    { label: "Infection", items: ["Vulvovaginal candidiasis", "Herpes simplex", "Trichomonas", "Threadworm (children)", "Scabies", "Tinea cruris"] },
    { label: "Dermatoses", items: ["Lichen sclerosus", "Lichen planus", "Lichen simplex chronicus", "Irritant or allergic contact dermatitis", "Psoriasis", "Atopic eczema"] },
    { label: "Hormonal and systemic", items: ["Genitourinary syndrome of menopause (atrophy)", "Diabetes", "Iron deficiency", "Liver or renal disease"] },
    { label: "Neoplastic", items: ["Vulval intraepithelial neoplasia", "Vulval squamous cell carcinoma", "Paget's disease of the vulva", "Melanoma"] },
    { label: "Red flags", items: ["Persistent lump or ulcer", "Bleeding from vulval skin", "Thickened, warty or pigmented area", "Failure of treatment", "Inguinal lymphadenopathy", "Vulval lesion in a child (consider safeguarding)"] },
    { label: "Key tests", items: ["Examination of vulva, perianal skin and mouth", "Vaginal swabs", "HSV PCR and STI screen", "Glucose or HbA1c", "Punch biopsy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Chronic itch worse at night, splitting skin, painful sex", node: "ls", presents: ["painful-sexual-intercourse", "pruritus"] },
      { text: "Itch with thick white discharge", node: "infect", presents: ["vaginal-discharge"] },
      { text: "Painful blisters or sores, pain passing urine", node: "infect", presents: ["urethral-discharge-and-genital-ulcers-warts", "urinary-symptoms"] },
      { text: "Burning and soreness after new soaps, wipes or creams", node: "derm" },
      { text: "A lump, sore or bleeding area that does not heal", node: "neoplasia", presents: ["vulval-vaginal-lump", "skin-lesion"] },
    ],
    signs: [
      { text: "White, shiny, crinkled skin in a figure-of-eight; purpura; fusion of labia minora", node: "look" },
      { text: "Glazed erosions with lacy white borders; oral lichen planus", node: "derm" },
      { text: "Thickened, leathery skin with excoriations", node: "derm" },
      { text: "Shallow painful ulcers with tender inguinal lymph nodes", node: "infect", presents: ["lymphadenopathy"] },
      { text: "Raised, ulcerated, warty or pigmented lesion; hard inguinal nodes", node: "scc", presents: ["lump-in-groin"] },
    ],
    labs: [
      { text: "Candida on vaginal swab; raised glucose or HbA1c in recurrence", node: "biopsy", claims: ["GYP-VIL-020"] },
      { text: "HSV detected on PCR from an ulcer", node: "biopsy", claims: ["GYP-VIL-020"] },
      { text: "Histology: lichen sclerosus, lichen planus, VIN or squamous cell carcinoma", node: "biopsy", claims: ["GYP-VIL-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History (duration, discharge, products used, skin disease elsewhere, sexual history) and examination of vulva, perianal skin and mouth",
        shows: {
          beginner: "The story and a careful look usually point to the cause.",
          student: "Pattern recognition: figure-of-eight sclerosis, erosions, lichenification, ulcers, lumps. Examine the vagina (spared in lichen sclerosus, involved in lichen planus) and groin nodes.",
        },
        node: "look",
        claims: ["GYP-VIL-001", "GYP-VIL-020"],
      },
      { test: "Vaginal swab for candida; HSV PCR and STI screen if ulcers", shows: "Confirms infection before treatment, especially when 'thrush' keeps recurring.", node: "biopsy", claims: ["GYP-VIL-020"] },
      { test: "Blood glucose or HbA1c; ferritin, liver and renal function if itch is generalised", shows: "Diabetes driving recurrent candida; systemic causes of itch.", node: "biopsy", claims: ["GYP-VIL-020"] },
    ],
    confirmatory: [
      { test: "Punch biopsy of atypical, persistent or treatment-resistant areas", shows: "Distinguishes lichen sclerosus, lichen planus and eczema, and detects VIN or carcinoma.", node: "biopsy", claims: ["GYP-VIL-020"] },
      { test: "Patch testing when allergic contact dermatitis is suspected", shows: "Identifies allergens such as fragrances, preservatives and topical medicines.", node: "derm", claims: ["GYP-VIL-020"] },
    ],
    definitive: [
      { test: "Excision biopsy and imaging of the groin and pelvis for suspected vulval cancer", shows: "Histological diagnosis, depth of invasion and nodal staging.", node: "scc", claims: ["GYP-VIL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Primary genital herpes: oral aciclovir started promptly, analgesia, salt baths; catheterise if urinary retention; STI screen", claims: ["GYP-VIL-020"] },
    ],
    firstLine: [
      { action: "All: avoid soap, washes, wet wipes, fragranced products and tight or synthetic underwear; shower with an emollient ointment and clean once a day; consider a 1 to 2 week trial of a low-potency topical corticosteroid for itch without a specific cause", claims: ["GYP-VIL-001"] },
      { action: "Lichen sclerosus: potent topical corticosteroid (clobetasol propionate) with a reducing course then maintenance as needed", claims: ["GYP-VIL-020"] },
      { action: "Candida: topical or oral azole; recurrent: confirm with culture, check for diabetes, consider suppressive treatment", claims: ["GYP-VIL-020"] },
    ],
    definitive: [
      { action: "Lichen planus and resistant dermatoses: specialist vulval clinic, potent topical steroids and other immunomodulators; vaginal dilators for scarring", claims: ["GYP-VIL-020"] },
      { action: "VIN: excision, laser or topical treatment with long-term surveillance; vulval cancer: wide local excision with groin node assessment, under a gynaecological oncology team", claims: ["GYP-VIL-020"] },
    ],
    escalation: [
      { action: "Urgent suspected cancer referral for an unexplained vulval lump, ulcer or bleeding; specialist vulval clinic for diagnostic uncertainty or treatment failure; safeguarding referral for genital lesions in a child where abuse is possible", claims: ["GYP-VIL-001", "GYP-VIL-020"] },
    ],
  },
  reasoning: [
    { answer: "Vulval skin is thin, moist and occluded, with a fragile barrier; C fibres carry itch and scratching sustains the cycle." },
    { answer: "Infection, inflammatory dermatoses (lichen sclerosus, lichen planus, eczema, contact dermatitis), atrophy or abnormal epithelial growth disrupt the skin." },
    { answer: "Persistent itch and soreness, fissures, painful sex, scarring and loss of architecture, and a small risk of squamous cell carcinoma." },
    { answer: "Itch with or without discharge, soreness, splitting, ulcers, a lump, or skin colour and texture change." },
    { answer: "Most likely: candida, irritant dermatitis, lichen sclerosus, atrophy. Also lichen simplex, lichen planus, psoriasis, HSV. Dangerous: VIN, vulval SCC, melanoma." },
    { answer: "Persistent lump or ulcer, bleeding, a thickened, warty or pigmented area, failure of treatment, groin nodes, any lesion in a child." },
    { answer: "Identify the cause, remove irritants, restore the barrier, treat infection specifically, control dermatoses with potent topical steroids, and biopsy anything persistent." },
    { answer: "Biopsy results, response to treatment, age and the presence of a lump or ulcer decide between primary care, a specialist vulval clinic and gynaecological oncology." },
  ],
  twist: {
    change: "Two years later, despite treatment, she notices a firm, raised, painless area on the left labium majus that bleeds when touched, and there is a hard node in the left groin.",
    consequence: "Vulval squamous cell carcinoma arising in lichen sclerosus is now the main concern. Refer urgently under the suspected cancer pathway for biopsy and staging; management is surgical with groin node assessment under a gynaecological oncology team.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why scratching makes vulval itch worse and can lead to thickened skin.",
      prompt: "What does scratching do to the skin barrier and to itch nerves?",
      keyPoints: ["Itch carried by C fibres", "Scratching briefly relieves itch", "Scratching damages the barrier and releases inflammatory mediators", "More inflammation, more itch", "Repeated rubbing thickens the epidermis (lichenification)"],
      model: "Itch is carried by C fibres, and scratching briefly relieves it by activating pain pathways. But scratching damages the thin vulval barrier, lets irritants in and releases inflammatory mediators, which cause more itch. Repeated rubbing thickens the epidermis, giving lichen simplex chronicus, which itches more readily, completing the itch-scratch cycle.",
      rule: "Scratch, damage, itch again.",
    },
    q2: {
      kind: "recognition",
      stem: "A 74-year-old woman has a vulval sore that has not healed for two months. She has a long history of vulval itching. There is a 1.5 cm firm ulcer with raised edges on the right labium majus and a hard right inguinal node.",
      prompt: "What is the most important diagnosis to recognise?",
      keyPoints: ["Older woman", "Long history of itch (likely lichen sclerosus)", "Non-healing ulcer with raised edges", "Hard inguinal node", "Vulval squamous cell carcinoma"],
      model: "Vulval squamous cell carcinoma, probably arising in long-standing lichen sclerosus, with possible nodal spread. Refer urgently on the suspected cancer pathway for biopsy and staging.",
      answerLabel: "Vulval squamous cell carcinoma",
      rule: "Non-healing vulval ulcer in an older woman: biopsy.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 45-year-old woman has painful vulval soreness and painful sex. Examination shows glazed red erosions at the vestibule with lacy white margins, and the vagina is inflamed with adhesions. She also has white lacy patches inside her cheeks.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Erosive lichen planus", why: "Correct. Vestibular erosions with lacy white borders, vaginal involvement and oral lesions." },
        { text: "Lichen sclerosus", why: "Causes white sclerotic skin but spares the vagina and the mouth.", errorType: "discrimination" },
        { text: "Vulvovaginal candidiasis", why: "Causes erythema and discharge, not erosions with lacy margins or vaginal adhesions.", errorType: "discrimination" },
        { text: "Lichen simplex chronicus", why: "Thickened leathery skin from scratching, not erosions.", errorType: "discrimination" },
        { text: "Primary herpes simplex", why: "Multiple painful ulcers with systemic upset, without lacy white margins or oral striae.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Erosive lichen planus involves the vestibule, vagina and mouth; lichen sclerosus spares the vagina.",
      rule: "Vagina and mouth involved: lichen planus.",
    },
    q4: {
      kind: "investigation",
      stem: "A 38-year-old woman has a 3-month itchy, raised, slightly thickened white area on the vulva that has not responded to a potent topical steroid. She smokes.",
      lead: "What is the most appropriate investigation?",
      options: [
        { text: "Punch biopsy of the lesion", why: "Correct. A persistent, raised lesion unresponsive to treatment needs histology to exclude VIN." },
        { text: "Repeat vaginal swab for candida", why: "Candida does not cause a raised, localised thickened lesion unresponsive to treatment.", errorType: "discrimination" },
        { text: "Patch testing", why: "For suspected allergic contact dermatitis, not a persistent localised lesion.", errorType: "application" },
        { text: "Pelvic ultrasound", why: "Does not assess vulval skin lesions.", errorType: "knowledge" },
        { text: "Continue steroid for six more months", why: "Treatment failure is an indication for biopsy, not prolonged treatment.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Any persistent or atypical vulval lesion, especially in a smoker (HPV-associated VIN risk), needs biopsy.",
      rule: "Not getting better: biopsy.",
    },
    q5: {
      kind: "management",
      stem: "A 58-year-old woman has typical lichen sclerosus with itch, white figure-of-eight skin and fissures, and no lump or ulcer.",
      lead: "What is the most appropriate first-line treatment?",
      options: [
        { text: "Potent topical corticosteroid such as clobetasol propionate, with emollients", why: "Correct. First-line treatment controlling inflammation and symptoms." },
        { text: "Topical clotrimazole", why: "Treats candida, not lichen sclerosus.", errorType: "knowledge" },
        { text: "Mild topical hydrocortisone only", why: "Too weak to control lichen sclerosus.", errorType: "threshold" },
        { text: "Wide local excision", why: "Surgery is not treatment for uncomplicated lichen sclerosus.", errorType: "application" },
        { text: "Oral aciclovir", why: "For herpes simplex, which this is not.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Lichen sclerosus responds to a potent topical steroid; long-term follow-up is advised because of the small risk of SCC.",
      rule: "Lichen sclerosus: strong steroid, long follow-up.",
    },
  },
  levels: {
    "Thin, moist vulval skin with a fragile barrier and itch fibres": { beginner: "Delicate skin itches easily" },
    "Infection inflames or ulcerates the skin (candida, HSV, parasites)": { beginner: "Thrush, herpes or worms" },
    "Autoimmune inflammation scars the dermis (lichen sclerosus)": { beginner: "The skin turns white and scarred" },
    "Eczema, contact dermatitis, lichen planus or lichen simplex": { beginner: "Other skin conditions" },
    "Abnormal epithelium grows (VIN and vulval cancer)": { beginner: "Skin cells change" },
    "Itch, soreness, splitting, painful sex or a sore": { beginner: "Itch, soreness or a sore" },
    "Pattern on examination: white sclerosis, erosions, plaques or a lump": { beginner: "What the skin looks like" },
    "Swabs, glucose and biopsy confirm the cause": { beginner: "Swabs and a skin sample" },
    "Scarring, introital narrowing and vulval squamous cell carcinoma": { beginner: "Scarring or cancer" },
  },
  enquiry: {
    opening: "Lichen sclerosus is often treated as recurrent thrush for years before it is recognised.",
    questions: [
      {
        question: "Does long-term maintenance steroid treatment of lichen sclerosus reduce the risk of vulval cancer?",
        status: "emerging",
        answer: {
          beginner: "Keeping lichen sclerosus well controlled with regular cream may lower the small risk of cancer, but this is not yet certain.",
          student: "Observational cohorts suggest that women whose lichen sclerosus is kept in remission with ongoing topical steroid have fewer cancers and less scarring than those treated only for flares. This supports maintenance treatment, but the evidence is not from randomised trials.",
          advanced: "The link fits the idea that chronic inflammation drives differentiated VIN, but women who adhere to treatment may differ in other ways from those who do not, so confounding cannot be excluded.",
        },
        discriminate: "Would a randomised comparison of maintenance versus flare-only treatment show a difference in cancer incidence over long follow-up?",
        limits: "Cancer is uncommon, so studies need large numbers and many years; existing data are observational.",
        claims: ["GYP-VIL-010"],
      },
    ],
  },
  sources: [S.cksPruritusVulvae, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYP-VIL-010", text: "Vulval skin structure, barrier and the itch-scratch cycle; candida, herpes simplex, parasites and tinea; lichen sclerosus pathology and features; lichen planus, contact dermatitis, eczema, lichen simplex chronicus and psoriasis; atrophy and systemic causes of itch; HPV-associated and differentiated VIN, vulval squamous cell carcinoma, Paget's disease and melanoma; scarring and cancer risk in lichen sclerosus and lichen planus; the maintenance treatment debate. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYP-VIL-001", text: "Pruritus vulvae is a symptom with causes that are usually identifiable from history and examination: dermatological, infections and infestations, neoplastic, hormonal (atrophy around the menopause), gastrointestinal disease and urinary incontinence, neurological and systemic. Small risk of squamous cell carcinoma with lichen sclerosus and lichen planus; VIN may progress to cancer; chronic itch causes psychological, sexual and sleep problems, lichen simplex, scarring and secondary infection. History covers onset, triggers, associated symptoms, hygiene products, medicines, contraception, atopy; confirm itch rather than pain; examine the anogenital region and other skin sites. Advise showering with an emollient ointment, cleaning once daily, patting dry; avoid soap, water-only washing, shampoo, bubble bath, washes, wet wipes, tight or synthetic clothing, fragranced laundry products, spermicidal condoms, scented toilet paper and scratching. Treat the cause; emollient for symptoms; consider an antihistamine or tricyclic for sleep, a 1 to 2 week trial of low-potency topical corticosteroid, or a combined steroid with antifungal or antibacterial if infection. Refer to dermatology or gynaecology if persistent, uncertain or possibly premalignant; urgent referral within 2 weeks if vulval cancer is suspected.", source: "nice-cks-pruritus-vulvae", locator: "CKS Pruritus vulvae: Summary", review: "unreviewed" },
    { id: "GYP-VIL-020", text: "History and examination of vulva, perianal skin, vagina, mouth and groin; vaginal swabs; HSV PCR and STI screen for ulcers; glucose or HbA1c and bloods for generalised itch; punch biopsy for atypical, persistent or resistant lesions; patch testing; excision biopsy and staging for suspected cancer; aciclovir and supportive care for primary herpes; irritant avoidance, soap substitutes and emollients; potent topical corticosteroid (clobetasol propionate) for lichen sclerosus; azoles for candida and assessment of recurrence; specialist vulval clinic care; treatment of VIN and surgical management of vulval cancer; urgent suspected cancer and safeguarding referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
