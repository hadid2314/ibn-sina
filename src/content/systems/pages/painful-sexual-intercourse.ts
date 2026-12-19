import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Painful sexual intercourse (dyspareunia): how normal arousal prepares the vulva and vagina for penetration, and
 * how low oestrogen, infection and skin disease, pelvic floor overactivity and pain sensitisation (superficial), and
 * endometriosis, pelvic infection and masses (deep) cause pain. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK
 * guidance.
 */
export const painfulSexualIntercourse: TopicPage = {
  slug: "painful-sexual-intercourse",
  vignette: {
    text:
      "A 33-year-old woman, 5 months after a vaginal birth with a second-degree tear, says sex has been painful since she resumed it. The pain is at the entrance as penetration starts, with a feeling of dryness and burning. She is exclusively breastfeeding and has not had a period since the birth. She has no discharge, no pelvic pain at other times and feels safe at home.",
    question: "What is the most likely cause, and what should be done first?",
    reveal:
      "Superficial dyspareunia from low oestrogen: breastfeeding raises prolactin, which suppresses ovarian activity, so the vaginal epithelium is thin and poorly lubricated. A tender perineal scar can add to it, and pain can then trigger protective pelvic floor tightening that makes the next attempt worse. First take a careful history (site, timing, consent and safety) and examine the vulva, perineal scar and vagina, with swabs if there is any sign of infection. Treatment starts with lubricants and vaginal moisturisers, with vaginal oestrogen considered, and pelvic floor physiotherapy if muscle tension or the scar is contributing.",
  },
  summary: {
    beginner:
      "Pain during sex is common and treatable. Pain at the entrance can come from dryness (for example after childbirth or the menopause), infections such as thrush, skin conditions, tight pelvic floor muscles or oversensitive nerves. Deep pain inside can come from endometriosis, pelvic infection or a cyst. A gentle, careful history and examination usually show which.",
    student:
      "Dyspareunia is persistent or recurrent genital pain with intercourse. Divide by site: superficial (at the introitus on entry) and deep (with deep penetration). Superficial causes: genitourinary syndrome of menopause or lactational atrophy, inadequate arousal and lubrication, candidiasis, herpes, dermatoses (lichen sclerosus, lichen planus), vulvodynia, vaginismus (involuntary pelvic floor contraction), perineal scarring and female genital mutilation (FGM). Deep causes: endometriosis, pelvic inflammatory disease (PID), ovarian cysts, adhesions, fibroids, pelvic congestion and bowel or bladder disease. Ask about consent and abuse, examine the vulva and vagina, take swabs, and image if deep pain persists. Treat the cause, and address the pain cycle with physiotherapy and psychosexual support.",
    advanced:
      "Pain, anticipation and pelvic floor guarding form a loop: pain causes fear and muscle guarding, guarding causes more friction and pain, and repeated pain sensitises peripheral and central pathways. This is why long-standing dyspareunia often persists after the original cause has gone, and why treatment combines physical, psychological and relationship approaches rather than only treating tissue.",
  },
  normal: {
    beginner: "When someone is aroused, the vagina becomes moist, relaxes and lengthens, so penetration is comfortable.",
    student:
      "Parasympathetic activity during arousal increases vaginal blood flow, producing transudate lubrication; the upper vagina lengthens and widens and the uterus lifts. Oestrogen maintains a thick, elastic, glycogen-rich epithelium. The pelvic floor muscles relax voluntarily.",
    advanced: "The vestibule is derived from endoderm and has dense nociceptor innervation; vestibular pain fibres can become sensitised, which underlies provoked vestibulodynia.",
  },
  keyPoints: [
    "Ask where it hurts: at the entrance (superficial) or deep inside (deep).",
    "Superficial: dryness and atrophy, infection, skin disease, vaginismus, vulvodynia, scarring.",
    "Deep: endometriosis, PID, ovarian masses, adhesions.",
    "Always ask about consent, coercion and abuse; ask about FGM sensitively.",
    "Pain causes muscle guarding and fear, which cause more pain: treat the cycle as well as the cause.",
  ],
  mechanism: [
    {
      id: "arousal",
      kind: "trigger",
      label: "Arousal lubricates, relaxes and lengthens an oestrogen-supported vagina",
      why: {
        beginner: "Comfortable sex needs moisture, relaxed muscles and healthy vaginal skin.",
        student: "Vasocongestion produces lubrication; oestrogen keeps the epithelium thick and elastic; pelvic floor relaxation and vaginal tenting allow penetration without pain.",
      },
      claims: ["GYP-DPR-010"],
    },
    {
      id: "dry",
      kind: "process",
      label: "Low oestrogen or poor arousal thins and dries the vaginal epithelium",
      from: [{ id: "arousal", verb: "fails when", type: "causes" }],
      why: {
        beginner: "After the menopause, while breastfeeding, or on some medicines, the vagina becomes dry and fragile.",
        student: "Menopause, lactation (prolactin suppresses ovarian oestrogen), some hormonal treatments and anti-oestrogens (aromatase inhibitors) cause atrophy. Low desire, relationship difficulty or insufficient foreplay reduce lubrication.",
      },
      claims: ["GYP-DPR-010"],
    },
    {
      id: "skin",
      kind: "process",
      label: "Infection, dermatosis or scarring inflames the vulva and vagina",
      from: [{ id: "arousal", verb: "is disrupted when", type: "causes" }],
      why: {
        beginner: "Thrush, herpes, skin conditions or scars from tears or cutting make the entrance sore.",
        student: "Candidiasis, trichomoniasis and genital herpes; lichen sclerosus (narrowed introitus, fissures) and lichen planus; perineal scars from tears or episiotomy; FGM.",
      },
      claims: ["GYP-DPR-010"],
    },
    {
      id: "guard",
      kind: "process",
      label: "Pelvic floor guarding and nerve sensitisation (vaginismus, vulvodynia)",
      from: [
        { id: "arousal", verb: "is blocked when", type: "causes" },
        { id: "dry", verb: "can lead on to", type: "causes" },
      ],
      predict: "Why might pain persist after the original infection or dryness has been treated?",
      uncertain: true,
      why: {
        beginner: "After painful experiences, the muscles may tighten automatically and nerves may stay oversensitive.",
        student: "Vaginismus is involuntary pelvic floor contraction with fear of penetration. Provoked vestibulodynia is pain on touch of the vestibule without visible cause, with nociceptor sensitisation. Anxiety, past trauma and relationship factors contribute.",
      },
      claims: ["GYP-DPR-010"],
    },
    {
      id: "deep",
      kind: "process",
      label: "Deep pelvic disease stretched or struck on penetration",
      from: [{ id: "arousal", verb: "is painful deep inside when", type: "causes" }],
      why: {
        beginner: "Problems deep in the pelvis hurt when they are pressed during sex.",
        student: "Endometriosis of the uterosacral ligaments and pouch of Douglas, PID, ovarian cysts or masses, adhesions, fibroids, retroverted fixed uterus, and bowel or bladder conditions (irritable bowel, interstitial cystitis).",
      },
      claims: ["GYP-DPR-010"],
    },
    {
      id: "site",
      kind: "symptom",
      label: "Pain at entry versus pain on deep thrusting",
      from: [
        { id: "skin", verb: "is felt as", type: "causes" },
        { id: "deep", verb: "is felt as", type: "causes" },
      ],
      why: "Entry pain, burning and dryness suggest atrophy, infection, dermatosis or vestibulodynia; difficulty with any penetration (including tampons) suggests vaginismus; deep pain, often with dysmenorrhoea or pain afterwards, suggests endometriosis or PID.",
      claims: ["GYP-DPR-010"],
    },
    {
      id: "exam",
      kind: "sign",
      label: "Pale thin mucosa, lesions, tender vestibule, muscle spasm or pelvic tenderness",
      from: [
        { id: "dry", verb: "is seen as", type: "reveals" },
        { id: "guard", verb: "is felt as", type: "reveals" },
        { id: "deep", verb: "is found as", type: "reveals" },
      ],
      why: "Atrophy: pale, dry, thin mucosa. Lichen sclerosus: white, shiny, fragile skin with loss of architecture. Vestibulodynia: pain to light touch of the vestibule (cotton-swab test). Vaginismus: involuntary tightening. Deep causes: posterior fornix nodules, adnexal mass, cervical motion tenderness.",
      claims: ["GYP-DPR-010"],
    },
    {
      id: "swab",
      kind: "lab",
      label: "Swabs, STI tests or ultrasound identify infection or a pelvic lesion",
      from: [
        { id: "skin", verb: "is confirmed by", type: "reveals" },
        { id: "deep", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "Swabs check for infection; a scan looks for cysts and other problems deep inside.",
        student: "High vaginal swab for candida, trichomonas or bacterial vaginosis; nucleic acid amplification tests for chlamydia and gonorrhoea; herpes swab of ulcers; transvaginal ultrasound for endometrioma, cysts and fibroids; vulval biopsy for uncertain or suspicious lesions.",
      },
      claims: ["GYP-DPR-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Avoidance of sex, relationship strain, subfertility, or a missed cancer",
      from: [
        { id: "guard", verb: "can cause", type: "risk" },
        { id: "skin", verb: "rarely hides", type: "risk" },
      ],
      why: "Persistent pain leads to avoidance, low desire, relationship difficulty and distress; deep causes may also reduce fertility. Long-standing lichen sclerosus carries a small risk of vulval squamous cell carcinoma, and cervical or vaginal cancer can present with pain and bleeding.",
      claims: ["GYP-DPR-010"],
    },
  ],
  mindMap: [
    { label: "Superficial: tissue", items: ["Genitourinary syndrome of menopause", "Lactational atrophy", "Candidiasis", "Genital herpes", "Lichen sclerosus or planus", "Perineal scar", "Female genital mutilation"] },
    { label: "Superficial: pain and muscle", items: ["Vaginismus", "Provoked vestibulodynia", "Inadequate arousal"] },
    { label: "Deep", items: ["Endometriosis", "Pelvic inflammatory disease", "Ovarian cyst or mass", "Adhesions", "Fibroids", "Irritable bowel syndrome", "Interstitial cystitis"] },
    { label: "Red flags", items: ["Postcoital bleeding", "Persistent vulval ulcer or lump", "Fever with pelvic tenderness", "Pelvic mass", "Disclosure of abuse or coercion"] },
    { label: "Key tests", items: ["Vulval and speculum examination", "Vaginal swabs", "Chlamydia and gonorrhoea NAAT", "Transvaginal ultrasound", "Vulval biopsy", "Laparoscopy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Pain at entry, burning, dryness; postpartum, breastfeeding or after the menopause", node: "dry", presents: ["menopause-perimenopause-presentation"] },
      { text: "Itch, soreness, discharge or ulcers", node: "skin", presents: ["vulval-itching-lesion", "vaginal-discharge", "urethral-discharge-and-genital-ulcers-warts"] },
      { text: "Cannot insert anything, including tampons; fear of penetration", node: "guard", presents: ["sexual-dysfunction"] },
      { text: "Deep pain with painful periods or pain afterwards", node: "deep", presents: ["dysmenorrhea", "pelvic-pain"] },
      { text: "Bleeding after sex", node: "harm", presents: ["abnormal-vaginal-bleeding"] },
      { text: "Non-consensual sex, coercion or fear at home", node: "guard", presents: ["sexual-abuse", "domestic-abuse"] },
    ],
    signs: [
      { text: "Pale, thin, dry vaginal mucosa", node: "exam" },
      { text: "White, fragile vulval skin, fissures or narrowing of the introitus", node: "exam" },
      { text: "Pain to light touch of the vestibule; involuntary pelvic floor tightening", node: "exam" },
      { text: "Posterior fornix nodules, adnexal mass, cervical motion tenderness", node: "deep", presents: ["pelvic-mass"] },
    ],
    labs: [
      { text: "Candida, trichomonas or bacterial vaginosis on vaginal swab", node: "swab", claims: ["GYP-DPR-020"] },
      { text: "Positive chlamydia or gonorrhoea NAAT", node: "swab", claims: ["GYP-DPR-020"] },
      { text: "Endometrioma or ovarian cyst on ultrasound", node: "swab", claims: ["GYP-DPR-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Sensitive history: site (entry or deep), onset, timing, lubrication, contraception, childbirth, menopause, skin symptoms, consent and safety",
        shows: {
          beginner: "Where and when it hurts points to the cause.",
          student: "Lifelong entry pain with difficulty using tampons suggests vaginismus; new entry pain with dryness suggests atrophy; deep pain with dysmenorrhoea suggests endometriosis. Ask directly and privately about abuse and coercion.",
        },
        node: "site",
        claims: ["GYP-DPR-020"],
      },
      { test: "Chaperoned vulval, speculum and bimanual examination, at the patient's pace", shows: "Atrophy, dermatosis, lesions, scars, vestibular tenderness, muscle spasm, pelvic tenderness or masses.", node: "exam", claims: ["GYP-DPR-020"] },
    ],
    confirmatory: [
      { test: "Vaginal swabs and NAAT for chlamydia and gonorrhoea; herpes swab of ulcers", shows: "Infective causes to treat.", node: "swab", claims: ["GYP-DPR-020"] },
      { test: "Transvaginal ultrasound for deep dyspareunia", shows: "Endometrioma, ovarian cysts, fibroids, hydrosalpinx.", node: "swab", claims: ["GYP-DPR-002", "GYP-DPR-020"] },
    ],
    definitive: [
      { test: "Vulval biopsy for atypical or suspicious lesions; laparoscopy for suspected endometriosis or adhesions", shows: "Dermatosis or neoplasia; deep pelvic disease.", node: "harm", claims: ["GYP-DPR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Disclosure of sexual assault, abuse or coercion: ensure immediate safety, offer support and follow safeguarding procedures; refer to a sexual assault referral centre when appropriate", claims: ["GYP-DPR-020"] },
      { action: "Fever with pelvic tenderness: treat as PID with antibiotics and assess for abscess; persistent vulval ulcer or lump or postcoital bleeding: urgent suspected cancer referral", claims: ["GYP-DPR-020"] },
    ],
    firstLine: [
      { action: "Atrophy: vaginal lubricants and moisturisers; vaginal oestrogen for genitourinary syndrome of menopause", claims: ["GYP-DPR-001", "GYP-DPR-020"] },
      { action: "Treat infection (antifungal, antibiotics with partner notification, antivirals); lichen sclerosus: potent topical corticosteroid and emollients with follow-up", claims: ["GYP-DPR-020"] },
    ],
    definitive: [
      { action: "Vaginismus and vestibulodynia: explanation, pelvic floor physiotherapy, graded dilators, psychosexual therapy; topical anaesthetic before sex in some cases", claims: ["GYP-DPR-020"] },
      { action: "Deep dyspareunia: treat the cause (endometriosis by hormonal treatment or surgery; PID by antibiotics); refer to gynaecology if persistent", claims: ["GYP-DPR-002", "GYP-DPR-020"] },
    ],
    escalation: [
      { action: "Specialist vulval clinic for dermatoses and persistent vulval pain; psychosexual services; FGM specialist service where relevant; gynaecology for deep pelvic disease", claims: ["GYP-DPR-020"] },
    ],
  },
  reasoning: [
    { answer: "Arousal provides lubrication and vaginal lengthening, oestrogen keeps the epithelium healthy, and the pelvic floor relaxes for comfortable penetration." },
    { answer: "Low oestrogen or poor arousal, infection or skin disease, pelvic floor guarding and nerve sensitisation, or deep pelvic disease disrupt this." },
    { answer: "Avoidance of sex, relationship strain and distress, ongoing sensitisation, subfertility with deep causes, and rarely a missed cancer." },
    { answer: "Site of pain (entry or deep), onset, relation to menopause or childbirth, discharge or skin symptoms, dysmenorrhoea, and any difficulty with tampons or examination." },
    { answer: "Most likely superficial: atrophy (menopausal or lactational), candidiasis, vestibulodynia, vaginismus. Most likely deep: endometriosis, PID. Dangerous: PID with abscess, vulval or cervical cancer, and unrecognised abuse." },
    { answer: "Postcoital bleeding, persistent vulval ulcer or lump, fever with pelvic tenderness, a pelvic mass, and disclosure of abuse or coercion." },
    { answer: "Find the site and cause, treat tissue causes, break the pain and guarding cycle with physiotherapy and psychosexual support, and refer deep or persistent causes." },
    { answer: "Disclosure of abuse, a suspicious lesion, infection, or the patient's fertility plans change the order and the treatment." },
  ],
  twist: {
    change: "The same woman says the pain is now deep inside, has been present since before her pregnancy and is worse around her periods, which have always been very painful.",
    consequence: "Deep dyspareunia with dysmenorrhoea suggests endometriosis. Examine for posterior fornix tenderness and nodules, arrange transvaginal ultrasound, and refer to gynaecology if symptoms persist.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a painful episode of sex can lead to pain that persists after the original cause has gone.",
      prompt: "What do fear and pelvic floor muscles do in response to pain?",
      keyPoints: ["Initial pain from a tissue cause", "Anticipation and fear of pain", "Involuntary pelvic floor guarding", "Reduced arousal and lubrication increase friction", "Peripheral and central sensitisation maintain pain"],
      model: "An initial cause (for example dryness or infection) makes penetration painful. Anticipating pain reduces arousal and lubrication and triggers protective pelvic floor contraction, which increases friction and pain at the next attempt. Repeated pain sensitises vestibular nerves and central pain pathways, so the cycle can continue after the original cause has been treated.",
      rule: "Pain, fear, guarding, more pain.",
    },
    q2: {
      kind: "recognition",
      stem: "A 68-year-old woman with long-standing lichen sclerosus has painful intercourse and a raised, ulcerated area on the vulva that has not healed for 6 weeks despite her usual steroid cream.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Long-standing lichen sclerosus", "New persistent ulcer or lump", "Not responding to topical steroid", "Vulval squamous cell carcinoma", "Urgent suspected cancer referral and biopsy"],
      model: "Vulval squamous cell carcinoma arising in lichen sclerosus. She needs an urgent suspected cancer referral to gynaecology for biopsy.",
      answerLabel: "Vulval squamous cell carcinoma",
      rule: "Lichen sclerosus with a lump or ulcer that will not heal: biopsy for cancer.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 24-year-old woman has never been able to have penetrative sex or use tampons; attempts cause pain and her muscles tighten. On gentle examination the vulval skin is normal and there is involuntary contraction of the pelvic floor.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Vaginismus", why: "Correct. Lifelong difficulty with any penetration and involuntary pelvic floor contraction with normal tissues." },
        { text: "Genitourinary syndrome of menopause", why: "She is 24 and the mucosa is normal.", errorType: "discrimination" },
        { text: "Endometriosis", why: "Causes deep, not entry, pain and does not prevent tampon use.", errorType: "discrimination" },
        { text: "Vulvovaginal candidiasis", why: "Causes itch, discharge and inflamed skin.", errorType: "reading" },
        { text: "Lichen sclerosus", why: "Visible white, fragile skin changes would be expected.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Inability to tolerate any penetration with involuntary muscle contraction and normal skin is vaginismus.",
      rule: "Cannot insert anything, muscles clamp, skin normal: vaginismus.",
    },
    q4: {
      kind: "investigation",
      stem: "A 22-year-old woman with a new partner has 3 weeks of deep pain during sex, intermenstrual bleeding and a change in discharge. She is afebrile.",
      lead: "What is the most appropriate first investigation?",
      options: [
        { text: "NAAT swabs for chlamydia and gonorrhoea", why: "Correct. New partner, deep dyspareunia, intermenstrual bleeding and discharge suggest cervicitis or PID." },
        { text: "Diagnostic laparoscopy", why: "Invasive; not before simple tests for infection.", errorType: "sequencing" },
        { text: "Serum CA-125", why: "Not useful here.", errorType: "knowledge" },
        { text: "MRI pelvis", why: "Not a first-line test for suspected infection.", errorType: "sequencing" },
        { text: "Vulval biopsy", why: "For vulval lesions, not deep pain with discharge.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Sexually transmitted infection is the commonest serious cause of new deep dyspareunia in a young woman with a new partner.",
      rule: "New partner, new deep pain: swab for STI.",
    },
    q5: {
      kind: "management",
      stem: "A 60-year-old woman has dryness and pain on penetration, and recurrent urinary urgency. The vaginal mucosa is pale and thin. She has no history of hormone-sensitive cancer.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "Vaginal oestrogen, with lubricants during sex", why: "Correct. Treats genitourinary syndrome of menopause locally with minimal systemic absorption." },
        { text: "Oral antifungal", why: "No features of candidiasis.", errorType: "reading" },
        { text: "Potent topical corticosteroid", why: "For lichen sclerosus, not atrophy.", errorType: "discrimination" },
        { text: "Pelvic floor physiotherapy alone", why: "Does not correct the oestrogen-deficient epithelium.", errorType: "mechanism" },
        { text: "Referral for laparoscopy", why: "No deep pain or pelvic findings.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Local oestrogen restores epithelial thickness and lubrication and improves urinary symptoms.",
      rule: "Thin, dry and postmenopausal: vaginal oestrogen.",
    },
  },
  levels: {
    "Arousal lubricates, relaxes and lengthens an oestrogen-supported vagina": { beginner: "The body prepares for comfortable sex" },
    "Low oestrogen or poor arousal thins and dries the vaginal epithelium": { beginner: "Dryness and thin skin" },
    "Infection, dermatosis or scarring inflames the vulva and vagina": { beginner: "Infection, skin problems or scars" },
    "Pelvic floor guarding and nerve sensitisation (vaginismus, vulvodynia)": { beginner: "Tight muscles and sensitive nerves" },
    "Deep pelvic disease stretched or struck on penetration": { beginner: "A problem deep in the pelvis" },
    "Pain at entry versus pain on deep thrusting": { beginner: "Where the pain is felt" },
    "Pale thin mucosa, lesions, tender vestibule, muscle spasm or pelvic tenderness": { beginner: "What examination shows" },
    "Swabs, STI tests or ultrasound identify infection or a pelvic lesion": { beginner: "Tests find infection or a cyst" },
    "Avoidance of sex, relationship strain, subfertility, or a missed cancer": { beginner: "Effects on life, and rare dangers" },
  },
  enquiry: {
    opening: "Some women have vestibular pain to light touch with skin that looks entirely normal.",
    questions: [
      {
        question: "What causes provoked vestibulodynia?",
        status: "debated",
        answer: {
          beginner: "The nerves at the entrance seem to become oversensitive, but why this starts is not fully known.",
          student: "Proposed contributors include increased nerve fibre density in the vestibule, previous recurrent candidiasis or inflammation, early hormonal contraceptive use, pelvic floor overactivity and central pain processing differences.",
          advanced: "Tissue studies show increased nociceptor density and inflammatory markers in some women, and functional imaging suggests altered central processing, but the direction of cause and the role of each factor in individuals remain debated.",
        },
        discriminate: "Does vestibular nerve fibre density predict response to physiotherapy compared with psychological treatment?",
        limits: "Studies are small, definitions vary, and many rely on women attending specialist clinics.",
        claims: ["GYP-DPR-010"],
      },
    ],
  },
  sources: [S.ng73, S.ng23, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYP-DPR-010", text: "Physiology of sexual arousal, lubrication, oestrogen effects on the vaginal epithelium and pelvic floor relaxation; superficial causes (menopausal and lactational atrophy, poor arousal, candidiasis, herpes, trichomoniasis, lichen sclerosus and planus, perineal scarring, FGM, vaginismus, vestibulodynia) and deep causes (endometriosis, PID, ovarian masses, adhesions, fibroids, bowel and bladder disease); the pain, fear and guarding cycle; complications including vulval cancer in lichen sclerosus; mechanisms of vestibulodynia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYP-DPR-001", text: "Offer vaginal oestrogen for genitourinary symptoms associated with menopause, including in people using systemic HRT, choosing cream, gel, tablet, pessary or ring together, with regular review; serious adverse effects are very rare and absorption is minimal; symptoms often return on stopping. It can be used alone or with non-hormonal moisturisers or lubricants, which are considered alone if oestrogen is contraindicated or not wanted. Consider vaginal prasterone if these fail or are not tolerated, and oral ospemifene if local treatment is impractical. With a history of breast cancer, offer non-hormonal moisturisers or lubricants first, consider vaginal oestrogen if symptoms continue, and work with a breast cancer specialist for people on adjuvant aromatase inhibitors.", source: "nice-ng23", locator: "Recommendations 1.5.5 to 1.5.19", review: "unreviewed" },
    { id: "GYP-DPR-002", text: "Suspect with chronic pelvic pain, dysmenorrhoea affecting life, deep dyspareunia, cyclical bowel or urinary symptoms, or infertility with these; abdominal and pelvic examination; transvaginal ultrasound for all, a normal scan not excluding disease; no CA125; specialist ultrasound or MRI for deep disease; laparoscopy even with normal imaging; trial of paracetamol or NSAID; hormonal treatment; referral routes; laparoscopic surgery choices; GnRH agonist before deep surgery; no hormones when trying to conceive; fertility-sparing surgery.", source: "nice-ng73", locator: "Recommendations 1.3.1 to 1.3.6, 1.4.2 to 1.4.7, 1.5.1 to 1.5.15, 1.9.3 to 1.9.10, 1.10.1 to 1.10.4", review: "unreviewed" },
    { id: "GYP-DPR-020", text: "Sensitive history including site, timing, consent and safety; chaperoned examination; vaginal swabs, chlamydia and gonorrhoea NAAT, herpes swabs; transvaginal ultrasound; vulval biopsy; laparoscopy; safeguarding and sexual assault referral; antibiotics for PID; urgent referral for suspicious vulval lesions or postcoital bleeding; lubricants, moisturisers and vaginal oestrogen; treatment of infections; topical corticosteroid for lichen sclerosus; pelvic floor physiotherapy, dilators and psychosexual therapy; treatment of deep causes; specialist vulval, psychosexual, FGM and gynaecology services. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
