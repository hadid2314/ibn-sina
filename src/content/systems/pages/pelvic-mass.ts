import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pelvic mass: how a mass arises in the pelvis (pregnancy, uterine, ovarian, tubal and non-gynaecological causes) and
 * how to separate benign from malignant and emergency causes. Teaching draft, not clinically reviewed. Investigation
 * and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const pelvicMass: TopicPage = {
  slug: "pelvic-mass",
  vignette: {
    text:
      "A 63-year-old woman sees her GP with three months of bloating, feeling full after small meals and needing to pass urine more often. She went through the menopause 12 years ago and has no bleeding. On examination there is a firm, irregular, non-tender mass arising from the pelvis and reaching halfway to the umbilicus, and shifting dullness in the flanks. Her weight has fallen by 4 kg.",
    question: "What is the most likely cause, and what should be done first?",
    reveal:
      "Ovarian cancer is the leading concern: a postmenopausal woman with persistent bloating, early satiety, urinary frequency, weight loss, an irregular pelvic mass and ascites. A pregnancy test is irrelevant here, but in anyone who could be pregnant it comes first. The next steps are a serum CA-125 and urgent pelvic and abdominal ultrasound, and with a palpable mass and ascites she meets criteria for an urgent suspected cancer referral to gynaecological oncology without waiting for results.",
  },
  summary: {
    beginner:
      "A pelvic mass is a swelling low in the tummy, between the hip bones. It most often comes from the womb (a pregnancy or a fibroid) or an ovary (a cyst), and less often from the bladder or bowel. Most are harmless, but a few are cancer or can twist or burst. A pregnancy test and an ultrasound scan sort out most of them.",
    student:
      "Causes by organ: uterus (pregnancy, fibroids, adenomyosis, endometrial cancer), ovary (functional cyst, endometrioma, dermoid cyst, cystadenoma, ovarian cancer), fallopian tube (ectopic pregnancy, hydrosalpinx, tubo-ovarian abscess) and non-gynaecological (full bladder, faecal loading, colorectal cancer, appendix mass, pelvic kidney). Start with a urine or serum human chorionic gonadotrophin (hCG) test, then transvaginal and transabdominal ultrasound (USS). In postmenopausal women add cancer antigen 125 (CA-125) and calculate a risk of malignancy index (RMI); in young women with a complex mass, check tumour markers for germ cell tumours (alpha-fetoprotein, hCG, lactate dehydrogenase). Acute pain with a mass suggests torsion, rupture, haemorrhage or ectopic pregnancy.",
    advanced:
      "CA-125 is neither sensitive for early ovarian cancer nor specific: it rises with endometriosis, fibroids, pelvic inflammatory disease, pregnancy, menstruation, liver disease and any cause of peritoneal irritation, so it is most useful in postmenopausal women and as part of a combined score. Ultrasound morphology (solid areas, papillary projections, multilocularity, bilaterality, ascites, metastases) carries more weight than size. Many high-grade serous 'ovarian' cancers are thought to start in the fallopian tube, which is why symptoms appear late.",
  },
  normal: {
    beginner: "The womb, two ovaries and two tubes sit deep in the pelvis behind the bladder and in front of the bowel. Normally they are too small to feel through the tummy.",
    student:
      "The non-pregnant uterus is pelvic and not palpable abdominally; ovaries are about the size of an almond and change with the cycle (follicles up to a few centimetres, then a corpus luteum). The pelvis is a closed bowl, so a mass grows upward into the abdomen and presses on the bladder, rectum and pelvic veins.",
    advanced: "Size alone is a weak guide: functional cysts come and go within a few cycles, while a solid ovarian lesion in a postmenopausal woman has no physiological explanation and needs assessment.",
  },
  keyPoints: [
    "Pregnancy test first in anyone who could be pregnant.",
    "Ultrasound (transvaginal and transabdominal) is the first imaging for a pelvic mass.",
    "Postmenopausal woman with a mass: CA-125 and ultrasound, and refer urgently if a mass or ascites is found.",
    "Persistent bloating, early satiety, pelvic pain or urinary frequency in a woman aged 40 or over: check CA-125 and think ovarian cancer.",
    "Sudden pain with an ovarian mass: torsion until proved otherwise; it is a surgical emergency.",
  ],
  mechanism: [
    {
      id: "organs",
      kind: "trigger",
      label: "Pelvic organs grow in a closed bony bowl",
      why: {
        beginner: "Anything in the pelvis that grows has nowhere to go but up into the tummy, pressing on the bladder and bowel on the way.",
        student: "The uterus, adnexa, bladder and rectosigmoid share a confined space; an enlarging mass rises out of the pelvis and compresses neighbouring hollow organs and veins.",
      },
      claims: ["GYP-QPM-010"],
    },
    {
      id: "uterus",
      kind: "process",
      label: "Uterus enlarges (pregnancy, fibroids, adenomyosis)",
      from: [{ id: "organs", verb: "fills with", type: "causes" }],
      why: {
        beginner: "The womb grows with a baby, with benign muscle lumps (fibroids) or when its lining grows into the wall.",
        student: "Pregnancy is the commonest cause in reproductive years. Fibroids (leiomyomas) are oestrogen-dependent smooth muscle tumours that make the uterus bulky and irregular; adenomyosis gives a uniformly enlarged, tender uterus. Endometrial cancer rarely presents as a mass.",
      },
      claims: ["GYP-QPM-010"],
    },
    {
      id: "ovary",
      kind: "process",
      label: "Ovary forms a cyst or tumour",
      from: [{ id: "organs", verb: "fills with", type: "causes" }],
      predict: "Why does ovarian cancer usually present with bloating rather than pain?",
      why: {
        beginner: "An ovary can hold a fluid bubble (cyst), a harmless growth or, less often, a cancer.",
        student: "Functional (follicular, corpus luteum) cysts in reproductive years; endometrioma; mature cystic teratoma (dermoid) in young women; epithelial tumours (serous, mucinous) and ovarian cancer, mostly after the menopause. Ovarian cancer seeds the peritoneum early, causing ascites.",
      },
      claims: ["GYP-QPM-010"],
    },
    {
      id: "tube",
      kind: "process",
      label: "Tube distends with pregnancy, fluid or pus",
      from: [{ id: "organs", verb: "fills with", type: "causes" }],
      why: {
        beginner: "A pregnancy in the tube, trapped fluid or an infection collection can make a lump beside the womb.",
        student: "Ectopic pregnancy; hydrosalpinx after tubal damage; tubo-ovarian abscess as a complication of pelvic inflammatory disease, with fever and tenderness.",
      },
      claims: ["GYP-QPM-010"],
    },
    {
      id: "other",
      kind: "process",
      label: "Bladder, bowel or kidney mimics a gynaecological mass",
      from: [{ id: "organs", verb: "fills with", type: "causes" }],
      why: {
        beginner: "A full bladder, a bowel growth or a kidney sitting low can feel like a lump from the womb or ovaries.",
        student: "Urinary retention (always ask the patient to empty the bladder before examining), faecal loading, colorectal cancer, an appendix mass or abscess, diverticular mass and a pelvic kidney.",
      },
      claims: ["GYP-QPM-010"],
    },
    {
      id: "pressure",
      kind: "symptom",
      label: "Bloating, early fullness, urinary frequency and a palpable mass",
      from: [
        { id: "ovary", verb: "is felt as", type: "causes" },
        { id: "uterus", verb: "is felt as", type: "causes" },
      ],
      why: {
        beginner: "The swelling presses on the bladder and stomach, so people feel bloated, full quickly and need to pass urine often.",
        student: "Pressure symptoms and abdominal distension. Ascites with an irregular fixed mass suggests malignancy; a smooth, mobile, cystic mass suggests a benign cyst; a firm, irregular, central mass moving with the cervix suggests fibroids.",
      },
      claims: ["GYP-QPM-010"],
    },
    {
      id: "markers",
      kind: "lab",
      label: "Ultrasound features and tumour markers grade the risk",
      from: [{ id: "ovary", verb: "is assessed by", type: "reveals" }],
      why: {
        beginner: "A scan shows what the lump is made of, and blood tests help judge whether it may be cancer.",
        student: "Ultrasound: solid areas, multiple loculi, bilateral lesions, ascites or metastases raise suspicion. CA-125 with ultrasound score and menopausal status gives the RMI. Under 40 with a complex mass: alpha-fetoprotein, hCG and lactate dehydrogenase.",
      },
      claims: ["GYP-QPM-020"],
    },
    {
      id: "torsion",
      kind: "complication",
      label: "Torsion, rupture or haemorrhage of the mass",
      from: [{ id: "ovary", verb: "can twist or burst, causing", type: "risk" }],
      why: "A cyst or dermoid can twist the ovary on its pedicle, cutting off venous then arterial flow: sudden severe one-sided pain with vomiting. A cyst can rupture or bleed into the peritoneum; a ruptured ectopic pregnancy causes haemorrhagic shock.",
      claims: ["GYP-QPM-010"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Peritoneal spread, bowel obstruction or venous thrombosis",
      from: [{ id: "ovary", verb: "if malignant, can cause", type: "risk" }],
      why: "Ovarian cancer spreads across the peritoneum and omentum, causing ascites and bowel obstruction; pelvic masses compress the iliac veins and cancer is prothrombotic, so leg swelling or venous thromboembolism can be the first sign.",
      claims: ["GYP-QPM-010"],
    },
  ],
  mindMap: [
    { label: "Uterine", items: ["Pregnancy", "Fibroids", "Adenomyosis", "Endometrial cancer", "Uterine sarcoma (rare)"] },
    { label: "Ovarian", items: ["Functional cyst", "Endometrioma", "Dermoid cyst", "Cystadenoma", "Ovarian cancer", "Polycystic ovaries (rarely palpable)"] },
    { label: "Tubal", items: ["Ectopic pregnancy", "Hydrosalpinx", "Tubo-ovarian abscess"] },
    { label: "Non-gynaecological", items: ["Full bladder", "Faecal loading", "Colorectal cancer", "Appendix or diverticular mass", "Pelvic kidney"] },
    { label: "Red flags", items: ["Age over 50 with new bloating", "Ascites", "Weight loss", "Solid or bilateral mass", "Sudden severe pain", "Positive pregnancy test with pain"] },
    { label: "Key tests", items: ["Pregnancy test", "Transvaginal ultrasound", "CA-125", "Risk of malignancy index", "Germ cell markers if young", "CT for staging"] },
  ],
  presentation: {
    symptoms: [
      { text: "Persistent bloating, early satiety, loss of appetite or change in bowel habit", node: "pressure", presents: ["abdominal-distension", "appetite-change", "bowel-habit-change"] },
      { text: "Urinary frequency or urgency from bladder compression", node: "pressure", presents: ["urinary-symptoms"] },
      { text: "Heavy periods or a missed period", node: "uterus", presents: ["abnormal-vaginal-bleeding", "amenorrhoea"] },
      { text: "Sudden severe one-sided pain with vomiting", node: "torsion", presents: ["abdominal-pain", "vomiting"] },
      { text: "Weight loss and fatigue", node: "spread", presents: ["weight-loss", "fatigue"] },
    ],
    signs: [
      { text: "Mass arising from the pelvis (you cannot get below it); mobile or fixed, smooth or irregular", node: "pressure", presents: ["abdominal-mass"] },
      { text: "Shifting dullness from ascites", node: "spread" },
      { text: "Fever and adnexal tenderness (tubo-ovarian abscess)", node: "tube", presents: ["fever"] },
      { text: "Tachycardia and hypotension with peritonism (rupture or haemorrhage)", node: "torsion", presents: ["shock-presentation"] },
      { text: "Unilateral leg swelling", node: "spread", presents: ["swollen-limb-s"] },
    ],
    labs: [
      { text: "Positive hCG (intrauterine or ectopic pregnancy)", node: "uterus", claims: ["GYP-QPM-020"] },
      { text: "Raised CA-125; raised alpha-fetoprotein or lactate dehydrogenase in germ cell tumours", node: "markers", claims: ["GYP-QPM-020"] },
      { text: "Complex, solid or bilateral adnexal mass with ascites on ultrasound", node: "markers", claims: ["GYP-QPM-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urine or serum pregnancy test, and ask the patient to empty her bladder before examining",
        shows: {
          beginner: "Rules pregnancy in or out and stops a full bladder being mistaken for a lump.",
          student: "A positive hCG redirects to intrauterine versus ectopic pregnancy; a mass that disappears after voiding was the bladder.",
        },
        node: "uterus",
        claims: ["GYP-QPM-020"],
      },
      { test: "Abdominal, speculum and bimanual examination", shows: "Origin of the mass, whether it moves with the cervix (uterine) or separately (adnexal), tenderness, ascites.", node: "pressure", claims: ["GYP-QPM-020"] },
      { test: "Full blood count, renal function, CRP; CA-125 in women aged 40 or over with persistent symptoms, or with suspicious features", shows: "Anaemia from heavy bleeding, infection markers, renal function before contrast; CA-125 for malignancy risk.", node: "markers", claims: ["GYP-QPM-001", "GYP-QPM-020"] },
    ],
    confirmatory: [
      { test: "Transvaginal and transabdominal pelvic ultrasound", shows: "Uterine versus adnexal origin, cystic versus solid, septa and papillary projections, ascites; fibroids and their position.", node: "markers", claims: ["GYP-QPM-001", "GYP-QPM-020"] },
      { test: "Risk of malignancy index from ultrasound score, menopausal status and CA-125", shows: "Stratifies adnexal masses for referral to a gynaecological oncology centre.", node: "markers", claims: ["GYP-QPM-020"] },
    ],
    definitive: [
      { test: "CT chest, abdomen and pelvis (or MRI pelvis) and histology from surgery or biopsy", shows: "Staging of suspected cancer; histology gives the diagnosis.", node: "spread", claims: ["GYP-QPM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute pain or shock: ABCDE, IV access, bloods including group and save, analgesia, pregnancy test, and urgent gynaecology review", claims: ["GYP-QPM-020"] },
      { action: "Suspected torsion: urgent laparoscopy to untwist and preserve the ovary; do not wait for imaging if the story is convincing", claims: ["GYP-QPM-020"] },
    ],
    firstLine: [
      { action: "Small simple cyst in a premenopausal woman: usually functional; repeat ultrasound after a few cycles and safety-net", claims: ["GYP-QPM-020"] },
      { action: "Fibroids: treat by symptoms (heavy bleeding, pressure), from medical treatment to myomectomy, embolisation or hysterectomy", claims: ["GYP-QPM-020"] },
    ],
    definitive: [
      { action: "Persistent, large or complex benign cyst: laparoscopic cystectomy, preserving ovarian tissue in younger women", claims: ["GYP-QPM-020"] },
      { action: "Suspected ovarian cancer: multidisciplinary team management, usually cytoreductive surgery with platinum-based chemotherapy", claims: ["GYP-QPM-020"] },
    ],
    escalation: [
      { action: "Palpable mass or ascites not obviously fibroids, or high-risk ultrasound and CA-125: urgent suspected cancer referral to gynaecological oncology. Shock or suspected ectopic or torsion: emergency gynaecology", claims: ["GYP-QPM-001", "GYP-QPM-020"] },
    ],
  },
  reasoning: [
    { answer: "The uterus, ovaries and tubes lie deep in a bony pelvis and are not normally palpable abdominally; the ovaries change size through the cycle." },
    { answer: "The uterus enlarges (pregnancy, fibroids), an ovary forms a cyst or tumour, a tube fills with pregnancy, fluid or pus, or a non-gynaecological organ mimics one." },
    { answer: "The mass compresses bladder, bowel and veins; it can twist, rupture or bleed; malignant masses spread across the peritoneum and cause ascites." },
    { answer: "Bloating, early satiety, urinary frequency, menstrual change, pain, or a lump found on examination or a scan done for something else." },
    { answer: "Most likely: pregnancy, fibroids, functional ovarian cyst. Dangerous: ectopic pregnancy, ovarian torsion, ovarian cancer, tubo-ovarian abscess. Also endometrioma, dermoid, full bladder, colorectal cancer." },
    { answer: "Positive pregnancy test with pain, sudden severe pain with vomiting, shock, fever with adnexal tenderness, age over 50 with ascites or a solid mass, weight loss." },
    { answer: "Pregnancy test first, then ultrasound; grade malignancy risk with CA-125 and the RMI; operate urgently for torsion or rupture; refer suspected cancer to a gynaecological oncology team." },
    { answer: "Pregnancy status, menopausal status, ultrasound morphology, CA-125 and acute symptoms decide between watchful waiting, benign surgery, emergency surgery and cancer referral." },
  ],
  twist: {
    change: "The patient is instead a 24-year-old woman with a known 6 cm right ovarian cyst who develops sudden severe right iliac fossa pain and vomiting while playing football. Pregnancy test is negative.",
    consequence: "Ovarian torsion becomes the leading diagnosis. Give analgesia and arrange urgent laparoscopy to detort and preserve the ovary; Doppler flow on ultrasound can be normal and must not delay surgery.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why ovarian cancer often presents with bloating and early satiety rather than a painful lump.",
      prompt: "Where does ovarian cancer spread first, and what does that do to the abdomen?",
      keyPoints: ["Ovary lies free in the peritoneal cavity", "Tumour cells shed onto the peritoneum early", "Peritoneal deposits produce ascites", "Ascites and omental disease distend the abdomen and press on the stomach", "Visceral stretch gives vague discomfort, not sharp pain"],
      model: "The ovary sits free in the peritoneal cavity, so cancer cells shed early onto the peritoneum and omentum. Peritoneal deposits produce ascites and omental thickening, which distend the abdomen and compress the stomach and bladder. The result is vague bloating, early satiety and urinary frequency rather than sharp localised pain, so the diagnosis is often made late.",
      rule: "Persistent bloating at 40 or over: CA-125, then ultrasound if raised.",
    },
    q2: {
      kind: "recognition",
      stem: "A 27-year-old woman has sudden severe left-sided lower abdominal pain and vomiting. She is pale and sweaty with a heart rate of 118 per minute and blood pressure of 92/60 mmHg. Her last period was 7 weeks ago. There is a tender left adnexal mass.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Missed period", "Adnexal mass and pain", "Tachycardia and hypotension", "Intraperitoneal haemorrhage", "Ruptured ectopic pregnancy"],
      model: "Ruptured ectopic pregnancy until proved otherwise: a woman of reproductive age with a missed period, adnexal mass, pain and signs of shock. Resuscitate, send group and crossmatch and a pregnancy test, and take her to theatre for laparoscopy or laparotomy.",
      answerLabel: "Ruptured ectopic pregnancy",
      rule: "Pelvic mass, pain and shock: ectopic until proved otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 45-year-old woman has heavy periods and a feeling of pressure on her bladder. Examination finds a firm, irregular, non-tender mass arising from the pelvis that moves with the cervix. Pregnancy test is negative.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Uterine fibroids", why: "Correct. Firm, irregular, central mass moving with the cervix, with heavy menstrual bleeding." },
        { text: "Ovarian cancer", why: "Usually adnexal, moves separately from the cervix, and presents with bloating rather than heavy periods.", errorType: "discrimination" },
        { text: "Functional ovarian cyst", why: "Smooth, adnexal and usually small; does not cause heavy periods.", errorType: "discrimination" },
        { text: "Tubo-ovarian abscess", why: "Tender, with fever and a history of pelvic infection.", errorType: "reading" },
        { text: "Full bladder", why: "Smooth, central and disappears after voiding; not irregular.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "A mass that moves with the cervix is uterine, and an irregular bulky uterus with heavy bleeding is typical of fibroids.",
      rule: "Moves with the cervix: think uterus.",
    },
    q4: {
      kind: "investigation",
      stem: "A 66-year-old woman has had persistent bloating for two months. Abdominal examination is unremarkable.",
      lead: "What is the most appropriate first investigation in primary care?",
      options: [
        { text: "Serum CA-125", why: "Correct. Standard UK teaching: in a woman with persistent symptoms suggesting ovarian cancer and no palpable mass or ascites, measure CA-125 first and arrange ultrasound if raised." },
        { text: "CT chest, abdomen and pelvis", why: "Used for staging once cancer is suspected, not as the first test.", errorType: "sequencing" },
        { text: "Alpha-fetoprotein", why: "A germ cell marker used in younger women with a complex mass.", errorType: "application" },
        { text: "Colonoscopy", why: "Does not assess the ovary; bloating alone in this age group should prompt CA-125.", errorType: "discrimination" },
        { text: "Reassure and review in six months", why: "Persistent bloating in a woman over 50 needs investigation for ovarian cancer.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Persistent bloating in a woman over 50 is a classic early ovarian cancer symptom; CA-125 is the first test, followed by ultrasound if it is raised.",
      rule: "Over 50 and bloated: CA-125.",
    },
    q5: {
      kind: "management",
      stem: "A 19-year-old woman has sudden severe right iliac fossa pain with vomiting. Pregnancy test is negative. Ultrasound shows a 7 cm right adnexal mass with fat and calcification; Doppler shows some ovarian flow.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent diagnostic laparoscopy", why: "Correct. Suspected torsion of a dermoid cyst: detort and preserve the ovary; Doppler flow does not exclude torsion." },
        { text: "Repeat ultrasound in six weeks", why: "Appropriate for a simple asymptomatic cyst, not acute pain.", errorType: "application" },
        { text: "Discharge with analgesia because Doppler flow is present", why: "Doppler flow can persist in torsion; clinical suspicion decides.", errorType: "threshold" },
        { text: "CA-125 and tumour markers before any decision", why: "Markers do not change the need for urgent surgery and would delay it.", errorType: "sequencing" },
        { text: "IV antibiotics for pelvic inflammatory disease", why: "No fever, discharge or cervical tenderness; the mass and sudden onset point to torsion.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Ovarian torsion is a clinical diagnosis; prompt laparoscopy saves the ovary.",
      rule: "Sudden pain plus ovarian mass: theatre, not the scan list.",
      safetyCritical: true,
    },
  },
  levels: {
    "Pelvic organs grow in a closed bony bowl": { beginner: "Pelvic lumps push up and press" },
    "Uterus enlarges (pregnancy, fibroids, adenomyosis)": { beginner: "The womb gets bigger" },
    "Ovary forms a cyst or tumour": { beginner: "An ovary grows a cyst or growth" },
    "Tube distends with pregnancy, fluid or pus": { beginner: "A tube swells" },
    "Bladder, bowel or kidney mimics a gynaecological mass": { beginner: "Bladder or bowel lumps look similar" },
    "Bloating, early fullness, urinary frequency and a palpable mass": { beginner: "Bloating, fullness and a lump" },
    "Ultrasound features and tumour markers grade the risk": { beginner: "Scan and blood tests judge risk" },
    "Torsion, rupture or haemorrhage of the mass": { beginner: "The lump twists or bursts" },
    "Peritoneal spread, bowel obstruction or venous thrombosis": { beginner: "Cancer spreads or causes clots" },
  },
  enquiry: {
    opening: "Ovarian cancer is often found late, even though women frequently report symptoms for months beforehand.",
    questions: [
      {
        question: "Can screening find ovarian cancer early enough to save lives?",
        status: "debated",
        answer: {
          beginner: "Doctors have tried checking healthy women with blood tests and scans, but so far this has not clearly helped people live longer, so there is no routine screening.",
          student: "Population screening with CA-125 and transvaginal ultrasound has been tested in large trials; it can detect some cancers earlier but has not shown a clear reduction in deaths, and false positives lead to unnecessary surgery. Women at high genetic risk (for example BRCA carriers) are offered risk-reducing surgery instead.",
          advanced: "If many high-grade serous cancers start in the fallopian tube and spread early to the peritoneum, there may be little time when a detectable lesion is still curable, which would explain why stage shift has not reliably translated into survival benefit.",
        },
        discriminate: "Would a test aimed at tubal precursor lesions, rather than ovarian enlargement, change outcomes?",
        limits: "Trials differ in populations and protocols, and long follow-up is needed to see any mortality effect.",
        claims: ["GYP-QPM-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYP-QPM-010", text: "Pelvic anatomy and the normal size of the uterus and ovaries; causes of pelvic masses by organ (pregnancy, fibroids, adenomyosis, functional and neoplastic ovarian cysts, ectopic pregnancy, hydrosalpinx, tubo-ovarian abscess, bladder, bowel and kidney mimics); pressure symptoms; peritoneal spread of ovarian cancer and ascites; torsion, rupture and haemorrhage; venous compression and thrombosis; tubal origin of high-grade serous cancer and the screening debate. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYP-QPM-001", text: "NICE NG12 (updated April 2026): refer on the suspected cancer pathway if examination finds ascites or a pelvic or abdominal mass that is not obviously fibroids. For persistent or frequent (especially more than 12 times a month) bloating, early satiety or loss of appetite, pelvic or abdominal pain, or urinary urgency or frequency, and for new irritable bowel symptoms at 50 or over: at 40 or over measure CA125 and arrange urgent ultrasound if it reaches the age-specific threshold (35 IU/mL at 40 to 49, 31 at 50 to 59, 24 at 60 to 69, 25 at 70 to 79, 31 at 80 and over); at 39 or under do not use CA125 alone and consider urgent ultrasound. Refer if ultrasound suggests cancer; otherwise look for other causes and safety-net.", source: "nice-ng12", locator: "Recommendations 1.5.1 to 1.5.11 and table 1", review: "unreviewed" },
    { id: "GYP-QPM-020", text: "Pregnancy test first and empty bladder before examination; examination; full blood count, renal function, CRP; CA-125 in women with persistent symptoms, then ultrasound if it reaches the age-specific threshold (NICE NG12, April 2026); transvaginal and transabdominal ultrasound; risk of malignancy index; germ cell tumour markers in younger women with a complex mass; CT staging and histology; resuscitation and urgent laparoscopy for torsion or rupture; repeat ultrasound for small simple premenopausal cysts; symptom-based fibroid treatment; cystectomy for persistent benign cysts; surgery and chemotherapy for ovarian cancer; urgent suspected cancer referral for a mass or ascites. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
