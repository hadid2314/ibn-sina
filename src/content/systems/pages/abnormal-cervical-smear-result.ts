import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Abnormal cervical smear result: how high-risk human papillomavirus (HPV) infection of the transformation zone
 * produces the results reported by cervical screening, what each result means, and the route from result to
 * repeat test, colposcopy or treatment. Teaching draft, not clinically reviewed. Screening and management points come
 * from general UK teaching and have not yet been checked against UK guidance or programme standards.
 */
export const abnormalCervicalSmearResult: TopicPage = {
  slug: "abnormal-cervical-smear-result",
  vignette: {
    text:
      "A 29-year-old woman comes to her GP holding a screening letter. It says high-risk HPV was found and the cells showed low-grade changes. She has no bleeding after sex or between periods, no pain and no unusual discharge. She smokes and is worried the letter means she has cancer.",
    question: "What does this result mean, and what happens next?",
    reveal:
      "She has a persistent-type infection with high-risk human papillomavirus and low-grade dyskaryosis, which reflects cell changes in the transformation zone of the cervix. It is not a cancer diagnosis: most HPV infections and low-grade changes clear on their own. Because HPV is present and the cells are abnormal, she is referred for colposcopy, where the cervix is examined under magnification and any abnormal area is biopsied. High-grade cervical intraepithelial neoplasia (CIN) is treated by excising the transformation zone. Stopping smoking helps the immune system clear HPV.",
  },
  summary: {
    beginner:
      "The cervical screening test looks for a common virus, human papillomavirus (HPV), that can slowly change cells at the neck of the womb. An abnormal result usually means the virus or early cell changes were found, not cancer. Most of these clear without treatment, so the next step is either a repeat test or a closer look at the cervix with a magnifier (colposcopy).",
    student:
      "UK cervical screening tests first for high-risk HPV (hrHPV); only HPV-positive samples go on to cytology. HPV negative: routine recall. HPV positive with normal cytology: repeat HPV testing after about a year, then colposcopy if it persists. HPV positive with any dyskaryosis (borderline, low-grade or high-grade) or glandular abnormality: colposcopy. Colposcopy uses acetic acid and iodine to show abnormal epithelium and directs biopsy. Cervical intraepithelial neoplasia (CIN) 1 is usually watched; CIN2 and CIN3 are usually treated by large loop excision of the transformation zone (LLETZ), followed by an HPV test of cure. Symptoms such as postcoital bleeding need clinical assessment whatever the last screening result.",
    advanced:
      "Cytology grades (dyskaryosis) and histology grades (CIN) are different measurements: cytology looks at shed cells, histology at tissue architecture, and they disagree often enough that colposcopic biopsy, not the smear, defines the lesion. HPV primary screening is more sensitive than cytology alone, which is why negative results allow longer recall intervals, but positive results are common in younger women and most reflect transient infection. Glandular lesions (cervical glandular intraepithelial neoplasia) can sit high in the canal, out of colposcopic view, and are managed more cautiously.",
  },
  normal: {
    beginner: "The cervix has a zone where one type of lining cell slowly changes into another. These changing cells are where the virus most easily takes hold.",
    student:
      "The ectocervix is covered by squamous epithelium and the endocervical canal by columnar epithelium. At the transformation zone, between the original and current squamocolumnar junctions, columnar cells undergo squamous metaplasia, especially after puberty and in pregnancy. Immature metaplastic cells are the main target of HPV.",
    advanced: "The transformation zone moves outwards with oestrogen exposure (ectropion) and back into the canal after the menopause, which is why colposcopy can be unsatisfactory in older women: the junction is no longer visible.",
  },
  keyPoints: [
    "An abnormal screening result is usually HPV or precancerous change, not cancer.",
    "HPV negative: routine recall. HPV positive, normal cytology: repeat HPV test after about a year.",
    "HPV positive with any dyskaryosis: refer for colposcopy.",
    "CIN2 or CIN3 on biopsy: usually treated by LLETZ, then an HPV test of cure.",
    "Postcoital or intermenstrual bleeding, or a suspicious cervix, needs examination regardless of screening history.",
  ],
  mechanism: [
    {
      id: "tz",
      kind: "trigger",
      label: "Metaplastic cells of the transformation zone exposed to high-risk HPV",
      why: {
        beginner: "The virus is caught through sexual contact and settles in the changing cells at the neck of the womb.",
        student: "Sexually acquired hrHPV (most often types 16 and 18) infects basal cells of metaplastic squamous epithelium through micro-abrasions at the transformation zone.",
      },
      claims: ["GYP-CER-010"],
    },
    {
      id: "clear",
      kind: "process",
      label: "Immune system clears the infection in most people",
      from: [{ id: "tz", verb: "is usually followed when", type: "causes" }],
      why: {
        beginner: "Most people fight the virus off within a year or two without knowing they had it.",
        student: "Cell-mediated immunity clears most infections. Smoking and immunosuppression (for example HIV or transplant medicines) reduce clearance and raise the risk of persistence.",
      },
      claims: ["GYP-CER-010"],
    },
    {
      id: "persist",
      kind: "process",
      label: "Persistent HPV drives low-grade cell change (CIN1)",
      from: [{ id: "tz", verb: "progresses when infection persists and", type: "causes" }],
      why: {
        beginner: "If the virus stays, the cells start to look a little abnormal.",
        student: "Productive viral infection causes koilocytosis and disordered maturation in the lower third of the epithelium. CIN1 often regresses.",
      },
      claims: ["GYP-CER-010"],
    },
    {
      id: "high",
      kind: "process",
      label: "Viral oncoproteins disable tumour suppressors (CIN2 and CIN3)",
      from: [{ id: "persist", verb: "can progress when", type: "causes" }],
      predict: "Which two host proteins do the HPV oncoproteins E6 and E7 inactivate?",
      why: {
        beginner: "The virus switches off the cell's brakes, so abnormal cells pile up through more of the lining.",
        student: "Integration of viral DNA increases E6 and E7 expression; E6 promotes degradation of p53 and E7 inactivates retinoblastoma protein (pRb), allowing unchecked proliferation. Atypia extends through two thirds (CIN2) or the full thickness (CIN3) of the epithelium.",
      },
      claims: ["GYP-CER-010"],
    },
    {
      id: "gland",
      kind: "process",
      label: "Endocervical glandular cells transformed (CGIN)",
      from: [{ id: "tz", verb: "less often affects", type: "causes" }],
      why: {
        beginner: "Sometimes the virus changes the gland cells higher up inside the cervix instead.",
        student: "Cervical glandular intraepithelial neoplasia is the precursor of adenocarcinoma; it may lie within the canal and be missed by colposcopy.",
      },
      claims: ["GYP-CER-010"],
    },
    {
      id: "result",
      kind: "lab",
      label: "hrHPV positive, with cytology graded normal, borderline, low-grade or high-grade",
      from: [
        { id: "persist", verb: "is reported as", type: "reveals" },
        { id: "high", verb: "is reported as", type: "reveals" },
      ],
      why: {
        beginner: "The lab reports whether the virus was found and, if so, how abnormal the cells look.",
        student: "Cytology reports borderline change, low-grade or high-grade dyskaryosis (moderate or severe), or glandular neoplasia. The grade of dyskaryosis predicts but does not define the CIN grade.",
      },
      claims: ["GYP-CER-020"],
    },
    {
      id: "colpo",
      kind: "sign",
      label: "Acetowhite, iodine-negative area with abnormal vessels at colposcopy",
      from: [{ id: "high", verb: "is seen as", type: "reveals" }],
      why: {
        beginner: "When vinegar is painted on, abnormal areas turn white so they can be sampled.",
        student: "Dysplastic cells have a high nuclear to cytoplasmic ratio and turn white with acetic acid; they lack glycogen, so do not stain with Lugol's iodine. Punctation and mosaicism suggest higher grade.",
      },
      claims: ["GYP-CER-020"],
    },
    {
      id: "bleed",
      kind: "symptom",
      label: "Usually no symptoms; contact bleeding if invasive disease",
      from: [{ id: "high", verb: "is usually silent until", type: "causes" }],
      why: "Precancerous change causes no symptoms, which is why screening exists. Postcoital or intermenstrual bleeding, offensive discharge or pelvic pain suggest invasion and need examination now, not a wait for the next screening test.",
      claims: ["GYP-CER-010"],
    },
    {
      id: "cancer",
      kind: "complication",
      label: "Invasive cervical cancer through the basement membrane",
      from: [
        { id: "high", verb: "can become, over years,", type: "risk" },
        { id: "gland", verb: "can become", type: "risk" },
      ],
      why: "Untreated CIN3 can invade over years; squamous cell carcinoma follows CIN and adenocarcinoma follows CGIN. Missed follow-up is the main avoidable route to cancer after an abnormal result.",
      claims: ["GYP-CER-010"],
    },
  ],
  mindMap: [
    { label: "Screening results", items: ["HPV negative", "HPV positive, normal cytology", "Borderline or low-grade dyskaryosis", "High-grade dyskaryosis", "Glandular neoplasia", "Inadequate sample"] },
    { label: "Histology", items: ["CIN1", "CIN2", "CIN3", "CGIN", "Invasive squamous carcinoma", "Adenocarcinoma"] },
    { label: "Risk factors for persistence", items: ["Smoking", "Immunosuppression, including HIV", "Unvaccinated", "Missed screening"] },
    { label: "Red flags", items: ["Postcoital bleeding", "Intermenstrual or postmenopausal bleeding", "Visible or palpable cervical mass", "Offensive bloody discharge"] },
    { label: "Key tests", items: ["hrHPV test", "Liquid-based cytology", "Colposcopy", "Punch biopsy", "LLETZ histology"] },
  ],
  presentation: {
    symptoms: [
      { text: "Usually none: the result comes from routine screening", node: "result" },
      { text: "Bleeding after sex, between periods or after the menopause", node: "bleed", presents: ["abnormal-vaginal-bleeding"] },
      { text: "Offensive or blood-stained discharge, pelvic pain", node: "cancer", presents: ["vaginal-discharge", "pelvic-pain"] },
      { text: "Anxiety about cancer and about fertility after treatment", node: "result" },
    ],
    signs: [
      { text: "Cervix usually looks normal to the naked eye", node: "colpo" },
      { text: "Acetowhite, iodine-negative area with punctation or mosaicism at colposcopy", node: "colpo", claims: ["GYP-CER-020"] },
      { text: "Friable, ulcerated or bleeding cervical mass on speculum examination", node: "cancer" },
    ],
    labs: [
      { text: "hrHPV detected with normal cytology", node: "result", claims: ["GYP-CER-020"] },
      { text: "hrHPV detected with borderline, low-grade or high-grade dyskaryosis", node: "result", claims: ["GYP-CER-020"] },
      { text: "Biopsy showing CIN1, CIN2, CIN3 or CGIN", node: "high", claims: ["GYP-CER-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Read the result: HPV status, cytology grade, and screening history",
        shows: {
          beginner: "Tells whether a repeat test or a closer look is needed.",
          student: "HPV negative returns to routine recall; HPV positive with normal cytology needs a repeat HPV test after about a year; HPV positive with any dyskaryosis needs colposcopy. Repeated inadequate samples also lead to colposcopy.",
        },
        node: "result",
        claims: ["GYP-CER-020"],
      },
      { test: "Ask about symptoms and examine with a speculum if there is any abnormal bleeding or discharge", shows: "A visible lesion or contact bleeding needs an urgent suspected cancer referral, not a wait for screening.", node: "bleed", claims: ["GYP-CER-020"] },
    ],
    confirmatory: [
      { test: "Colposcopy with acetic acid and iodine", shows: "Locates the transformation zone and any abnormal area, and judges grade.", node: "colpo", claims: ["GYP-CER-020"] },
      { test: "Colposcopically directed punch biopsy", shows: "Histological grade: CIN1, CIN2, CIN3, CGIN or invasion.", node: "high", claims: ["GYP-CER-020"] },
    ],
    definitive: [
      { test: "Histology of the excised transformation zone (LLETZ)", shows: "Confirms the grade, whether margins are clear and whether there is unexpected invasion.", node: "cancer", claims: ["GYP-CER-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Explain clearly that an abnormal result is usually HPV or precancerous change, that most clears, and what the next step is; give written information", claims: ["GYP-CER-001", "GYP-CER-020"] },
      { action: "Symptoms or a suspicious-looking cervix: urgent suspected cancer referral to gynaecology", claims: ["GYP-CER-001"] },
    ],
    firstLine: [
      { action: "HPV positive with normal cytology: repeat HPV test after about a year; refer to colposcopy if HPV persists at the later repeat", claims: ["GYP-CER-020"] },
      { action: "HPV positive with any dyskaryosis or glandular abnormality: refer for colposcopy (high-grade change more urgently)", claims: ["GYP-CER-020"] },
      { action: "Support smoking cessation, which improves viral clearance", claims: ["GYP-CER-001", "GYP-CER-020"] },
    ],
    definitive: [
      { action: "CIN1: usually observation with repeat testing, as most regress", claims: ["GYP-CER-001", "GYP-CER-020"] },
      { action: "CIN2 and CIN3: large loop excision of the transformation zone, usually under local anaesthetic; CIN2 may be observed in selected younger women", claims: ["GYP-CER-020"] },
      { action: "After treatment: HPV test of cure at follow-up; discuss the small increase in preterm birth risk after excision", claims: ["GYP-CER-020"] },
    ],
    escalation: [
      { action: "Suspected or proven invasion: gynaecological oncology multidisciplinary team. Glandular abnormality: specialist colposcopy, sometimes cone biopsy. Pregnancy: colposcopy can proceed, with treatment usually deferred until after delivery unless invasion is suspected", claims: ["GYP-CER-020"] },
    ],
  },
  reasoning: [
    { answer: "The transformation zone is a band of metaplastic squamous cells that renews constantly and is the target of high-risk HPV." },
    { answer: "Persistent hrHPV makes cells express E6 and E7, which inactivate p53 and pRb and allow dysplasia (CIN) to develop." },
    { answer: "Most infections clear; persistent high-grade lesions can invade over years and become cervical cancer." },
    { answer: "Usually no symptoms: the abnormality is found by screening. Bleeding after sex or between periods suggests invasive disease." },
    { answer: "Most likely: transient HPV infection or low-grade change (CIN1). Important: high-grade CIN. Less common: glandular neoplasia. Most dangerous: invasive cancer, especially if symptomatic." },
    { answer: "Postcoital, intermenstrual or postmenopausal bleeding, a visible cervical lesion, high-grade or glandular cytology, and missed follow-up." },
    { answer: "Match the step to the result: recall, repeat HPV test, colposcopy, then treat by histology grade; excise high-grade disease and check cure with HPV testing." },
    { answer: "Symptoms override the screening pathway; pregnancy defers treatment; immunosuppression and glandular lesions need closer follow-up; invasion moves care to oncology." },
  ],
  twist: {
    change: "The same woman mentions that for 2 months she has bled after sex, and on speculum examination the cervix bleeds on contact from an irregular area.",
    consequence: "This is no longer a screening question. She needs an urgent suspected cancer referral to gynaecology for assessment and biopsy, regardless of the screening result.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how persistent high-risk HPV infection leads to high-grade cervical intraepithelial neoplasia.",
      prompt: "What do the viral proteins E6 and E7 do?",
      keyPoints: ["Infects metaplastic cells of the transformation zone", "Persistence rather than clearance", "Viral DNA integration increases E6 and E7", "E6 degrades p53; E7 inactivates pRb", "Unchecked proliferation and atypia through the epithelium"],
      model: "High-risk HPV infects immature metaplastic cells in the transformation zone. Most infections are cleared, but when the virus persists and its DNA integrates, E6 and E7 are overexpressed. E6 targets p53 for degradation and E7 binds pRb, removing cell-cycle checkpoints. Atypical cells then occupy more of the epithelial thickness: CIN2 and CIN3.",
      rule: "E6 eats p53, E7 binds Rb.",
    },
    q2: {
      kind: "recognition",
      stem: "A 38-year-old woman who has not attended screening for 10 years has bleeding after sex and a blood-stained, offensive discharge. The cervix looks irregular and bleeds on touch.",
      prompt: "What is the most dangerous likely diagnosis and what is the next step?",
      keyPoints: ["Postcoital bleeding", "Missed screening", "Friable irregular cervix", "Invasive cervical cancer", "Urgent suspected cancer referral, not a screening test"],
      model: "Invasive cervical cancer until proven otherwise. A screening sample is not the right test for a symptomatic woman with a visible lesion; she needs an urgent suspected cancer referral to gynaecology for colposcopy and biopsy.",
      answerLabel: "Invasive cervical cancer",
      rule: "Symptoms and a visible lesion: refer, do not screen.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 34-year-old woman's routine screening shows high-risk HPV detected and normal cytology. Her previous screening was normal.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Repeat HPV test after about a year", why: "Correct. Most such infections clear; colposcopy follows only if HPV persists." },
        { text: "Urgent colposcopy", why: "Colposcopy is for HPV positive with abnormal cytology or persistent HPV.", errorType: "threshold" },
        { text: "Return to routine recall", why: "That applies to an HPV-negative result.", errorType: "reading" },
        { text: "Large loop excision of the transformation zone", why: "Treatment needs histological high-grade disease first.", errorType: "sequencing" },
        { text: "Repeat cytology in 6 weeks", why: "Early repeat is for an inadequate sample, not an HPV-positive normal result.", errorType: "application" },
      ],
      correct: 0,
      explanation: "HPV positive with normal cytology means infection without visible cell change, which usually clears; an early repeat HPV test checks for persistence.",
      rule: "HPV yes, cells fine: test again later.",
    },
    q4: {
      kind: "investigation",
      stem: "A 27-year-old woman's screening shows high-risk HPV detected with low-grade dyskaryosis. She has no symptoms.",
      lead: "What is the next investigation?",
      options: [
        { text: "Colposcopy", why: "Correct. HPV positive with any grade of dyskaryosis needs colposcopic assessment." },
        { text: "Repeat screening test in 12 months", why: "That is the pathway for HPV positive with normal cytology.", errorType: "discrimination" },
        { text: "Pelvic ultrasound", why: "Does not assess the cervical epithelium.", errorType: "knowledge" },
        { text: "MRI pelvis", why: "Used for staging invasive cancer, not for assessing dyskaryosis.", errorType: "sequencing" },
        { text: "Serum tumour markers", why: "Have no role in assessing an abnormal screening result.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Any dyskaryosis with HPV present means colposcopy, where biopsy defines the histological grade.",
      rule: "HPV plus abnormal cells: colposcopy.",
    },
    q5: {
      kind: "management",
      stem: "A 32-year-old woman has colposcopic biopsy showing CIN3. She is not pregnant.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Large loop excision of the transformation zone", why: "Correct. Excision treats CIN3 and gives tissue to confirm the grade and margins." },
        { text: "Repeat screening in 3 years", why: "CIN3 is high grade and has real potential to progress.", errorType: "threshold" },
        { text: "Radical hysterectomy", why: "For invasive disease, not pre-invasive CIN.", errorType: "application" },
        { text: "Observation with repeat colposcopy in 6 months", why: "Observation is for CIN1 (and selected CIN2), not CIN3.", errorType: "threshold" },
        { text: "Chemoradiotherapy", why: "Treatment for locally advanced invasive cancer.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "High-grade CIN is treated by excising the transformation zone, followed by an HPV test of cure.",
      rule: "CIN3: cut it out, then test of cure.",
    },
  },
  levels: {
    "Metaplastic cells of the transformation zone exposed to high-risk HPV": { beginner: "The virus reaches the changing cells" },
    "Immune system clears the infection in most people": { beginner: "Most people clear the virus" },
    "Persistent HPV drives low-grade cell change (CIN1)": { beginner: "The virus stays and cells change a little" },
    "Viral oncoproteins disable tumour suppressors (CIN2 and CIN3)": { beginner: "The cells' brakes are switched off" },
    "Endocervical glandular cells transformed (CGIN)": { beginner: "Gland cells inside the cervix change" },
    "hrHPV positive, with cytology graded normal, borderline, low-grade or high-grade": { beginner: "The lab reports virus and cell changes" },
    "Acetowhite, iodine-negative area with abnormal vessels at colposcopy": { beginner: "Abnormal areas turn white" },
    "Usually no symptoms; contact bleeding if invasive disease": { beginner: "Usually no symptoms at all" },
    "Invasive cervical cancer through the basement membrane": { beginner: "It can slowly become cancer" },
  },
  enquiry: {
    opening: "Most people infected with high-risk HPV clear it, yet a few carry it for years and develop high-grade change.",
    questions: [
      {
        question: "Why does HPV persist in some people and not in others?",
        status: "emerging",
        answer: {
          beginner: "A strong immune response usually clears the virus. Smoking, a weaker immune system and the particular type of virus all make it more likely to stay.",
          student: "Persistence is linked to HPV type (16 and 18 especially), smoking, immunosuppression such as HIV, and host immune factors. The virus also reduces its own visibility to the immune system by limiting viral protein expression in lower epithelial layers.",
          advanced: "Host genetic variation in immune genes, the cervicovaginal microbiome and viral strain variants have all been associated with persistence, but which of these act causally and how they combine is not settled; most data come from observational cohorts.",
        },
        discriminate: "Does a measurable immune signature at first detection predict which infections will persist, independently of HPV type and smoking?",
        limits: "Infection timing is rarely known, and cohorts differ in testing intervals and populations.",
        claims: ["GYP-CER-010"],
      },
    ],
  },
  sources: [S.cksCervicalCancer, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYP-CER-010", text: "Cervical transformation zone and squamous metaplasia; sexual transmission of high-risk HPV; immune clearance and factors favouring persistence; E6 and E7 inactivation of p53 and pRb; CIN grades and CGIN; progression to squamous carcinoma or adenocarcinoma; symptoms of invasive disease. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYP-CER-001", text: "Cervical cancer arises in the transformation zone; CIN1 usually regresses but can progress to CIN2 or 3; cancer is high-grade dysplasia breaching the basement membrane, mostly squamous cell carcinoma or adenocarcinoma. Persistent infection with one of about 15 high-risk HPV types is the main cause (HPV in 99%; types 16 and 18 at least two-thirds); only about 10% of infections persist, with 1 to 10 years to precancer. Risks: greater HPV exposure (early first intercourse) and impaired immunity (transplant, HIV). UK peak incidence 30 to 34 years. Suspect with abnormal bleeding or discharge not due to infection, pelvic pain or dyspareunia, postmenopausal bleeding not due to HRT, or an abnormal-looking cervix: urgent suspected cancer referral to colposcopy or gynaecological oncology. After diagnosis consider HIV testing and advise stopping smoking. Prevention: cervical screening, HPV vaccination, condoms and safer sex.", source: "nice-cks-cervical-cancer-hpv", locator: "CKS Cervical cancer and HPV: Summary", review: "unreviewed" },
    { id: "GYP-CER-020", text: "Primary hrHPV screening with reflex cytology; routine recall if HPV negative; repeat HPV testing after about a year if HPV positive with normal cytology; colposcopy for HPV positive with dyskaryosis or glandular abnormality, or persistent HPV; colposcopic biopsy; observation of CIN1; LLETZ for CIN2 and CIN3; HPV test of cure; urgent suspected cancer referral for symptoms or a visible lesion; deferral of treatment in pregnancy; smoking cessation; oncology referral for invasion. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
