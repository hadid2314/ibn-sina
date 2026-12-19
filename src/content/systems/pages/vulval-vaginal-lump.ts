import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Vulval or vaginal lump: how lumps arise from glands, skin, viral infection, pelvic support failure, veins and
 * neoplasia, and how to separate a Bartholin's cyst or abscess, warts, prolapse and cysts from vulval or vaginal
 * cancer. Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching
 * and have not yet been checked against UK guidance.
 */
export const vulvalVaginalLump: TopicPage = {
  slug: "vulval-vaginal-lump",
  vignette: {
    text:
      "A 27-year-old woman comes to the emergency department with three days of a painful swelling on one side of the vaginal opening. It is now so sore that she cannot sit or walk comfortably. On examination there is a hot, tense, tender, fluctuant swelling about 4 cm across in the lower part of the right labium majus, at the 7 o'clock position of the introitus, with surrounding redness. Temperature 37.8 °C.",
    question: "What is the most likely cause, and what should be done?",
    reveal:
      "A Bartholin's abscess: the duct of the right Bartholin's gland (at the 4 and 8 o'clock positions of the vestibule) has blocked, and the trapped secretions have become infected. A painless Bartholin's cyst is common; when infected it becomes a painful abscess. Treatment is drainage, usually by inserting a small balloon catheter (Word catheter) or by marsupialisation, with analgesia and antibiotics if there is spreading cellulitis. Swab the pus and offer STI testing. In women over about 40, a new Bartholin's swelling should be biopsied or excised to exclude the rare Bartholin's gland carcinoma.",
  },
  summary: {
    beginner:
      "Lumps around the vulva or inside the vagina are common and usually harmless. The most frequent are a blocked gland at the vaginal opening (Bartholin's cyst), which can become infected and very painful, skin cysts, genital warts and a dropped bladder or womb (prolapse). Rarely, a lump is a cancer, especially in older women, so any lump that grows, bleeds, ulcerates or does not go away should be checked.",
    student:
      "Causes: glandular (Bartholin's cyst and abscess, Skene's gland cyst), skin and adnexal (epidermoid and sebaceous cysts, folliculitis, hidradenitis suppurativa, lipoma, skin tags), infective (anogenital warts from HPV types 6 and 11, molluscum contagiosum, syphilitic condylomata lata), pelvic organ prolapse (cystocele, uterine prolapse, rectocele), embryological (Gartner's duct cyst), vascular (vulval varicosities, haematoma after trauma), urethral (caruncle, diverticulum, prolapse) and neoplastic (vulval squamous cell carcinoma, vaginal cancer, Bartholin's gland carcinoma, melanoma). Assess with history, examination of vulva, vagina and groin nodes, STI screening when relevant, and biopsy of any suspicious, persistent or atypical lump.",
    advanced:
      "Age changes the odds sharply: a Bartholin's swelling in a woman in her twenties is almost always benign, whereas a new solid vulval lump in a woman in her seventies is cancer until biopsy says otherwise. Vulval cancer is increasingly seen in younger women with HPV-associated disease, while in older women it usually arises in lichen sclerosus. Groin nodes are the first site of spread, so examining them is part of assessing any vulval lump.",
  },
  normal: {
    beginner: "The vulva has skin, small glands that keep it moist, hair follicles and fat. The vagina is a muscular tube supported by tissues around it.",
    student:
      "The paired Bartholin's (greater vestibular) glands lie in the posterior labia majora; their ducts open into the vestibule at about the 4 and 8 o'clock positions and secrete mucus during arousal. Skene's (paraurethral) glands lie beside the urethral meatus. The vaginal walls are supported by fascia and ligaments; Gartner's duct remnants run along the anterolateral vaginal wall.",
    advanced: "Lymph from the vulva drains to the superficial inguinal nodes (bilaterally for midline structures); the upper vagina drains to pelvic nodes and the lower vagina to inguinal nodes, which determines how cancer at each site is staged.",
  },
  keyPoints: [
    "Bartholin's cyst: painless lump at the 4 or 8 o'clock position; abscess: hot, tender and fluctuant.",
    "Drain a Bartholin's abscess with a Word catheter or marsupialisation, not needle aspiration alone.",
    "Lump that bulges on straining and reduces lying down: think prolapse.",
    "Persistent, growing, ulcerated, bleeding or hard lump, or groin nodes: urgent referral and biopsy.",
    "New Bartholin's swelling in an older woman: biopsy to exclude carcinoma.",
  ],
  mechanism: [
    {
      id: "tissues",
      kind: "trigger",
      label: "Vulval glands, skin, veins and vaginal supports",
      why: {
        beginner: "The vulva and vagina contain glands, skin, blood vessels and support tissues, and any of them can form a lump.",
        student: "Bartholin's and Skene's glands, hair-bearing skin with sebaceous and apocrine glands, a rich venous plexus, and fascial support of the vaginal walls.",
      },
      claims: ["GYP-VVL-010"],
    },
    {
      id: "gland",
      kind: "process",
      label: "Blocked Bartholin's duct fills with mucus or pus",
      from: [{ id: "tissues", verb: "form a lump when", type: "causes" }],
      predict: "Why does needle aspiration alone often fail to cure a Bartholin's abscess?",
      why: {
        beginner: "The opening of a gland at the vaginal entrance gets blocked, so fluid builds up into a cyst, which can then become infected.",
        student: "Duct obstruction (often unknown cause, sometimes trauma or infection) causes a cyst. Secondary infection, usually by skin or bowel flora and occasionally gonorrhoea or chlamydia, produces an abscess.",
      },
      claims: ["GYP-VVL-010"],
    },
    {
      id: "skin",
      kind: "process",
      label: "Skin cysts, warts and inflamed follicles form surface lumps",
      from: [{ id: "tissues", verb: "form a lump when", type: "causes" }],
      why: {
        beginner: "Blocked skin glands, infected hair roots or a virus can cause small lumps on the skin.",
        student: "Epidermoid and sebaceous cysts; folliculitis and furuncles; hidradenitis suppurativa (recurrent painful nodules and sinuses in skin folds); anogenital warts from HPV 6 and 11 (soft, cauliflower-like, often multiple); molluscum contagiosum (pearly umbilicated papules).",
      },
      claims: ["GYP-VVL-010"],
    },
    {
      id: "prolapse",
      kind: "process",
      label: "Weak support lets bladder, uterus or rectum bulge into the vagina",
      from: [{ id: "tissues", verb: "form a lump when", type: "causes" }],
      why: {
        beginner: "When support tissues weaken, the bladder, womb or bowel can push down into the vagina and feel like a lump.",
        student: "Cystocele, uterine prolapse and rectocele after childbirth and menopause: a soft, reducible bulge, worse on standing and straining, with urinary or bowel symptoms. Urethral prolapse and caruncle are small red lumps at the meatus.",
      },
      claims: ["GYP-VVL-010"],
    },
    {
      id: "neoplasm",
      kind: "process",
      label: "Malignant epithelium forms a solid, growing lump",
      from: [{ id: "tissues", verb: "form a lump when", type: "causes" }],
      why: {
        beginner: "Rarely, abnormal cells grow into a cancer that feels firm and does not go away.",
        student: "Vulval squamous cell carcinoma (most common, older women, often with lichen sclerosus; or HPV-associated in younger women), vaginal cancer, Bartholin's gland carcinoma, melanoma. Firm, fixed, irregular, ulcerated or bleeding; may be itchy or painful.",
      },
      claims: ["GYP-VVL-010"],
    },
    {
      id: "abscess",
      kind: "sign",
      label: "Hot, tender, fluctuant swelling at the posterior vestibule",
      from: [{ id: "gland", verb: "becomes, when infected,", type: "causes" }],
      why: {
        beginner: "A red, hot, very painful swelling to one side at the bottom of the vaginal opening.",
        student: "Bartholin's abscess sits in the posterior labium majus at the 4 or 8 o'clock position, is fluctuant and very tender, with surrounding cellulitis and sometimes fever. A cyst is the same site but painless.",
      },
      claims: ["GYP-VVL-010"],
    },
    {
      id: "lump",
      kind: "symptom",
      label: "Lump noticed, with or without pain, bleeding or dragging",
      from: [
        { id: "skin", verb: "is noticed as", type: "causes" },
        { id: "prolapse", verb: "is noticed as", type: "causes" },
        { id: "neoplasm", verb: "is noticed as", type: "causes" },
      ],
      why: {
        beginner: "A swelling found while washing, with sex or because it hurts, bleeds or drags.",
        student: "Painful and rapid: abscess, folliculitis, haematoma, thrombosed varicosity. Painless and slow: cysts, warts, lipoma, prolapse. Bleeding, ulceration, itch and age over 50: neoplasm.",
      },
      claims: ["GYP-VVL-010"],
    },
    {
      id: "biopsy",
      kind: "lab",
      label: "Biopsy, swabs and groin examination classify the lump",
      from: [{ id: "neoplasm", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A small tissue sample and swabs tell what the lump is; feeling the groin checks for spread.",
        student: "Biopsy any solid, persistent, ulcerated, pigmented or atypical lump, and new Bartholin's swellings in older women. Pus swab and NAAT for gonorrhoea and chlamydia; STI screen with warts. Palpate inguinal nodes; imaging for staging if cancer is confirmed.",
      },
      claims: ["GYP-VVL-020"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Recurrent abscess, cellulitis or nodal spread of cancer",
      from: [
        { id: "abscess", verb: "if poorly drained, recurs or spreads as", type: "risk" },
        { id: "neoplasm", verb: "spreads to", type: "risk" },
      ],
      why: "Incomplete drainage lets the cavity reseal and the abscess recur; infection can spread as cellulitis. Vulval cancer spreads first to the inguinal nodes, and late diagnosis worsens outcome.",
      claims: ["GYP-VVL-010"],
    },
  ],
  mindMap: [
    { label: "Glandular", items: ["Bartholin's cyst", "Bartholin's abscess", "Skene's gland cyst"] },
    { label: "Skin and soft tissue", items: ["Epidermoid or sebaceous cyst", "Folliculitis or furuncle", "Hidradenitis suppurativa", "Lipoma", "Skin tag"] },
    { label: "Infective", items: ["Anogenital warts", "Molluscum contagiosum", "Condylomata lata (secondary syphilis)"] },
    { label: "Support and structural", items: ["Cystocele", "Uterine prolapse", "Rectocele", "Urethral caruncle or prolapse", "Urethral diverticulum", "Gartner's duct cyst"] },
    { label: "Vascular", items: ["Vulval varicosities (often in pregnancy)", "Vulval haematoma"] },
    { label: "Neoplastic", items: ["Vulval squamous cell carcinoma", "Vaginal cancer", "Bartholin's gland carcinoma", "Melanoma"] },
    { label: "Red flags", items: ["Hard, fixed or growing lump", "Ulceration or bleeding", "Inguinal lymphadenopathy", "New Bartholin's swelling in an older woman", "Background lichen sclerosus"] },
    { label: "Key tests", items: ["Examination of vulva, vagina and groins", "Pus swab and STI NAAT", "Biopsy", "Imaging for staging"] },
  ],
  presentation: {
    symptoms: [
      { text: "Rapidly enlarging, very painful swelling at the vaginal opening; pain on sitting and walking", node: "abscess" },
      { text: "Painless smooth lump at the vaginal entrance", node: "gland" },
      { text: "Soft, painless, cauliflower-like bumps; partner with warts", node: "skin", presents: ["urethral-discharge-and-genital-ulcers-warts"] },
      { text: "Bulge felt or seen on straining, with dragging and urinary or bowel symptoms", node: "prolapse", presents: ["vaginal-prolapse-presentation", "urinary-symptoms"] },
      { text: "Lump that bleeds, ulcerates, itches or keeps growing", node: "neoplasm", presents: ["abnormal-vaginal-bleeding", "vulval-itching-lesion"] },
    ],
    signs: [
      { text: "Hot, tender, fluctuant swelling at the 4 or 8 o'clock position with cellulitis", node: "abscess" },
      { text: "Multiple soft papillomatous lesions; pearly umbilicated papules", node: "skin", presents: ["skin-lesion"] },
      { text: "Reducible bulge of the anterior or posterior wall or cervix on straining", node: "prolapse" },
      { text: "Firm, irregular, ulcerated or pigmented lesion; hard inguinal nodes", node: "spread", presents: ["lump-in-groin", "lymphadenopathy"] },
      { text: "Fever and spreading erythema", node: "spread", presents: ["fever"] },
    ],
    labs: [
      { text: "Organisms on pus swab; positive NAAT for gonorrhoea or chlamydia", node: "biopsy", claims: ["GYP-VVL-020"] },
      { text: "Histology: benign cyst, wart, VIN or carcinoma", node: "biopsy", claims: ["GYP-VVL-020"] },
      { text: "Positive syphilis serology with condylomata lata", node: "biopsy", claims: ["GYP-VVL-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and examination of vulva, vagina (speculum), perineum and both groins",
        shows: {
          beginner: "Where the lump is, what it feels like and whether the groin glands are swollen.",
          student: "Site (posterior vestibule for Bartholin's, meatus for urethral lesions, vaginal walls for prolapse or Gartner's cyst), consistency, tenderness, reducibility on straining, ulceration and nodes.",
        },
        node: "lump",
        claims: ["GYP-VVL-020"],
      },
      { test: "Pus swab and NAAT for gonorrhoea and chlamydia; full STI screen with warts or ulcers", shows: "Causative organism and coexisting STIs.", node: "biopsy", claims: ["GYP-VVL-020"] },
      { test: "Blood glucose if recurrent abscesses or skin infections", shows: "Diabetes predisposing to infection.", node: "abscess", claims: ["GYP-VVL-020"] },
    ],
    confirmatory: [
      { test: "Biopsy of any solid, persistent, ulcerated, pigmented or atypical lump, and of new Bartholin's swellings in older women", shows: "Excludes VIN, squamous cell carcinoma, Bartholin's gland carcinoma and melanoma.", node: "biopsy", claims: ["GYP-VVL-001", "GYP-VVL-020"] },
      { test: "Ultrasound or MRI if a deep, cystic or urethral lesion is unclear", shows: "Urethral diverticulum, Gartner's duct cyst, extent of a mass.", node: "lump", claims: ["GYP-VVL-020"] },
    ],
    definitive: [
      { test: "Staging imaging and groin node assessment for confirmed cancer", shows: "Extent of local and nodal spread for surgical planning.", node: "spread", claims: ["GYP-VVL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Bartholin's abscess: analgesia and drainage by Word catheter insertion or marsupialisation; antibiotics if cellulitis or systemic features; swab and STI testing", claims: ["GYP-VVL-020"] },
      { action: "Large or expanding vulval haematoma after trauma or birth: analgesia, ice, and surgical evacuation if expanding; consider safeguarding if the history does not fit", claims: ["GYP-VVL-020"] },
    ],
    firstLine: [
      { action: "Asymptomatic Bartholin's cyst in a younger woman: no treatment needed; warm baths; review if symptomatic", claims: ["GYP-VVL-020"] },
      { action: "Anogenital warts: topical treatment (podophyllotoxin or imiquimod) or cryotherapy via sexual health, with an STI screen", claims: ["GYP-VVL-020"] },
    ],
    definitive: [
      { action: "Recurrent Bartholin's abscess: marsupialisation or gland excision; prolapse: pelvic floor training, pessary or surgery by symptoms", claims: ["GYP-VVL-020"] },
      { action: "Vulval or vaginal cancer: management by a gynaecological oncology team, usually surgical excision with groin node assessment, with radiotherapy where appropriate", claims: ["GYP-VVL-020"] },
    ],
    escalation: [
      { action: "Urgent suspected cancer referral for an unexplained vulval lump, ulcer or bleeding; specialist referral for recurrent abscess, uncertain diagnosis or symptomatic prolapse; safeguarding for genital warts or lumps in a child", claims: ["GYP-VVL-001", "GYP-VVL-020"] },
    ],
  },
  reasoning: [
    { answer: "The vulva contains Bartholin's and Skene's glands, hair-bearing skin, fat and veins; the vagina is held up by fascial and ligamentous support." },
    { answer: "A gland duct blocks, skin glands or follicles block or become infected, HPV causes warts, support fails and organs bulge, veins dilate, or epithelium becomes malignant." },
    { answer: "Pain, abscess and cellulitis; discomfort with sitting and sex; prolapse symptoms; and in cancer, local invasion and inguinal node spread." },
    { answer: "A lump found incidentally or because of pain, bleeding, itch, dragging or difficulty with sex, urine or bowels." },
    { answer: "Most likely: Bartholin's cyst or abscess, sebaceous or epidermoid cyst, warts, prolapse. Less common: varicosities, Gartner's cyst, urethral caruncle or diverticulum. Dangerous: vulval squamous cell carcinoma, Bartholin's gland carcinoma, melanoma, vaginal cancer." },
    { answer: "Hard, fixed, growing, ulcerated or bleeding lump; groin nodes; age over 50; new Bartholin's swelling in an older woman; lichen sclerosus." },
    { answer: "Drain abscesses, treat infections specifically, manage prolapse by symptoms, and biopsy and refer anything suspicious for malignancy." },
    { answer: "Age, pain, fluctuance, reducibility, recurrence, histology and nodal status decide between reassurance, drainage, sexual health care, urogynaecology and gynaecological oncology." },
  ],
  twist: {
    change: "The patient is instead a 68-year-old woman with a painless, firm 2 cm swelling at the same site that has slowly grown over three months. There is no redness or fluctuance.",
    consequence: "A first Bartholin's swelling at this age is suspicious for Bartholin's gland carcinoma or another vulval cancer. Examine the groins and refer urgently for biopsy or excision rather than simply draining it.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a Bartholin's cyst forms and why it can turn into an abscess.",
      prompt: "Where does the gland drain, and what happens when the duct blocks?",
      keyPoints: ["Bartholin's glands lie in the posterior labia majora", "Ducts open into the vestibule at about 4 and 8 o'clock", "Duct obstruction traps mucus, forming a cyst", "Trapped secretions can become infected", "Infected cyst becomes a tense, painful abscess"],
      model: "The Bartholin's glands lie deep in the posterior labia majora and secrete mucus through ducts opening into the vestibule at about 4 and 8 o'clock. If a duct blocks, secretions accumulate and form a painless cyst. Bacteria, usually skin or bowel flora and sometimes sexually transmitted organisms, can infect the trapped fluid, producing a tense, very painful abscess.",
      rule: "Blocked duct makes a cyst; infection makes an abscess.",
    },
    q2: {
      kind: "recognition",
      stem: "A 76-year-old woman with long-standing vulval itch has a 2 cm firm, raised lump on the left labium majus that has bled on wiping for a month. There is a hard, fixed left inguinal lymph node.",
      prompt: "What is the most important diagnosis to recognise?",
      keyPoints: ["Older woman", "Long-standing itch suggests lichen sclerosus", "Firm, bleeding vulval lump", "Hard inguinal node", "Vulval squamous cell carcinoma"],
      model: "Vulval squamous cell carcinoma with probable inguinal node spread. Refer urgently on the suspected cancer pathway for biopsy and staging under a gynaecological oncology team.",
      answerLabel: "Vulval squamous cell carcinoma",
      rule: "Older woman, firm bleeding vulval lump, hard node: cancer until proved otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 62-year-old woman notices a soft lump at the vaginal entrance that appears when she stands or strains and disappears when she lies down. She has difficulty emptying her bladder.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Anterior vaginal wall prolapse (cystocele)", why: "Correct. A reducible bulge, worse on standing, with voiding difficulty." },
        { text: "Bartholin's cyst", why: "A fixed lump at the posterior vestibule that does not reduce on lying down.", errorType: "discrimination" },
        { text: "Vulval squamous cell carcinoma", why: "Firm, persistent and non-reducible, often with ulceration or bleeding.", errorType: "discrimination" },
        { text: "Gartner's duct cyst", why: "A fixed cystic lesion on the lateral vaginal wall that does not come and go with posture.", errorType: "knowledge" },
        { text: "Vulval varicosities", why: "Soft, bluish and worse on standing, but on the labia, not a vaginal wall bulge with voiding difficulty.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A lump that reduces on lying down and comes with bladder symptoms is an anterior wall prolapse.",
      rule: "Comes and goes with posture: prolapse.",
    },
    q4: {
      kind: "investigation",
      stem: "A 55-year-old woman has a firm, painless 1.5 cm lump in the right labium majus that has been present for two months. It is not fluctuant and the overlying skin looks thickened.",
      lead: "What is the most appropriate investigation?",
      options: [
        { text: "Biopsy of the lump, after examining both groins", why: "Correct. A persistent, solid vulval lump in an older woman needs histology to exclude cancer." },
        { text: "Pus swab", why: "There is no pus or fluctuance.", errorType: "reading" },
        { text: "Pelvic ultrasound", why: "Does not give a tissue diagnosis of a superficial vulval lesion.", errorType: "application" },
        { text: "Review in six months", why: "Delays diagnosis of a potentially malignant lesion.", errorType: "threshold" },
        { text: "Syphilis serology alone", why: "Condylomata lata are soft, moist and usually multiple; a single firm lump needs biopsy.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Persistent solid vulval lumps in older women are biopsied; the groins are examined for nodal spread.",
      rule: "Solid, persistent, older: biopsy.",
    },
    q5: {
      kind: "management",
      stem: "A 24-year-old woman has a 4 cm hot, tender, fluctuant swelling at the 8 o'clock position of the vestibule. She is systemically well.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Drainage with Word catheter insertion or marsupialisation", why: "Correct. Drainage with a method that keeps the tract open reduces recurrence." },
        { text: "Oral antibiotics alone", why: "An established abscess needs drainage; antibiotics are an adjunct.", errorType: "application" },
        { text: "Needle aspiration alone", why: "The cavity tends to reseal and the abscess recurs.", errorType: "knowledge" },
        { text: "Urgent excision biopsy for suspected cancer", why: "A tender, fluctuant swelling in a young woman is an abscess; cancer is rare at this age.", errorType: "discrimination" },
        { text: "Reassure and discharge", why: "A painful abscess needs drainage.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Bartholin's abscess: drain with a Word catheter or marsupialisation, swab for STIs, and give antibiotics if there is cellulitis.",
      rule: "Bartholin's abscess: drain and keep it draining.",
    },
  },
  levels: {
    "Vulval glands, skin, veins and vaginal supports": { beginner: "Many tissues can form a lump" },
    "Blocked Bartholin's duct fills with mucus or pus": { beginner: "A blocked gland fills up" },
    "Skin cysts, warts and inflamed follicles form surface lumps": { beginner: "Skin lumps and warts" },
    "Weak support lets bladder, uterus or rectum bulge into the vagina": { beginner: "Organs drop into the vagina" },
    "Malignant epithelium forms a solid, growing lump": { beginner: "A cancer grows" },
    "Hot, tender, fluctuant swelling at the posterior vestibule": { beginner: "A hot, painful swelling" },
    "Lump noticed, with or without pain, bleeding or dragging": { beginner: "A lump is noticed" },
    "Biopsy, swabs and groin examination classify the lump": { beginner: "Tests show what it is" },
    "Recurrent abscess, cellulitis or nodal spread of cancer": { beginner: "Infection returns or cancer spreads" },
  },
  enquiry: {
    opening: "Several ways of draining a Bartholin's abscess are in use, and none has clearly won.",
    questions: [
      {
        question: "Which drainage method gives the lowest chance of a Bartholin's abscess coming back?",
        status: "debated",
        answer: {
          beginner: "Doctors either place a tiny balloon to keep the gland open while it heals or stitch the gland open; both work, and it is not certain which is best.",
          student: "Word catheter insertion and marsupialisation both aim to create a lasting opening; studies comparing them report broadly similar recurrence, with the catheter often placed under local anaesthetic. Simple incision and drainage or needle aspiration alone has a higher recurrence rate.",
          advanced: "Trials are small, use different follow-up periods and definitions of recurrence, and include newer methods such as silver nitrate or alcohol sclerotherapy, so firm ranking is not possible.",
        },
        discriminate: "Would a large trial with standard follow-up show a clinically meaningful difference in recurrence or patient experience between methods?",
        limits: "Small trials, heterogeneous techniques and short follow-up.",
        claims: ["GYP-VVL-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYP-VVL-010", text: "Anatomy of the Bartholin's and Skene's glands, vulval skin, veins, vaginal support and lymphatic drainage; Bartholin's cyst and abscess formation and organisms; skin cysts, folliculitis, hidradenitis, warts and molluscum; prolapse, urethral lesions, Gartner's cyst and varicosities; vulval and vaginal cancers, Bartholin's gland carcinoma and melanoma; recurrence, cellulitis and nodal spread; the debate over drainage methods. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYP-VVL-001", text: "NICE NG12 (updated April 2026): consider a suspected cancer pathway referral for an unexplained vulval lump, ulceration or bleeding.", source: "nice-ng12", locator: "Recommendation 1.5.17", review: "unreviewed" },
    { id: "GYP-VVL-020", text: "Examination of vulva, vagina, perineum and groins; pus swab, NAAT and STI screen; blood glucose for recurrent infection; biopsy of solid, persistent, ulcerated, pigmented or atypical lumps and new Bartholin's swellings in older women; ultrasound or MRI for deep lesions; staging; Word catheter or marsupialisation for Bartholin's abscess with antibiotics if cellulitis; management of vulval haematoma; observation of asymptomatic cysts; topical treatment or cryotherapy for warts; marsupialisation or excision for recurrence; prolapse management; oncology-led surgery and radiotherapy for cancer; urgent suspected cancer, specialist and safeguarding referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
