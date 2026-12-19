import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Ovarian cysts (benign). Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 * Ovarian cancer and ovarian torsion have their own pages.
 */
export const ovarianCysts: TopicPage = {
  slug: "ovarian-cysts",
  vignette: {
    text:
      "A 27-year-old nurse has a pelvic ultrasound for a dull ache low on the left that has come and gone for a month. Her periods are regular and a pregnancy test is negative. The scan shows a 4 cm thin-walled, fluid-filled structure in the left ovary with a single compartment and no solid parts. She is worried that it is cancer and asks whether it should be removed.",
    question: "What is this most likely to be, how did it form, and what needs to be done about it?",
    reveal:
      "A simple functional ovarian cyst. A follicle that did not rupture at ovulation (or a corpus luteum that did not regress) has carried on filling with fluid. In a woman before the menopause a simple cyst under 5 cm is almost always physiological and resolves over a few cycles, so no treatment or follow-up scan is needed. She should know to return urgently with sudden severe pain, which would suggest torsion, rupture or bleeding into the cyst.",
  },
  summary: {
    beginner:
      "An ovarian cyst is a fluid-filled sac on the ovary. Most form as part of the monthly cycle when an egg sac does not burst or shrink as it should, and they go away on their own. Others are harmless growths that stay. Many cause no symptoms; some cause an ache, bloating or pressure. The main worries are twisting, bursting, bleeding and, mainly after the menopause, cancer.",
    student:
      "Ovarian cysts are common and mostly benign before the menopause. Functional cysts (follicular, corpus luteum) arise from the cycle and resolve. Benign neoplasms include the mature cystic teratoma (dermoid, the commonest in young women), serous and mucinous cystadenomas and fibroma; endometriomas arise from endometriosis. Presentation: incidental, pelvic pain or pressure, or acutely with torsion, rupture or haemorrhage. Assess with a pregnancy test and transvaginal ultrasound; the features that suggest malignancy are solid areas, multiple compartments, bilateral lesions, ascites and metastases. Before the menopause, a simple cyst under 5 cm needs no follow-up, 5 to 7 cm needs a yearly scan, and over 7 cm needs further imaging or surgery. After the menopause, measure cancer antigen 125 (CA125) and calculate the risk of malignancy index (RMI).",
    advanced:
      "The approach rests on prior probability: the same simple cyst is physiological in a 25-year-old and warrants a marker and follow-up in a 65-year-old, because functional cysts should not form without ovulation. CA125 is unhelpful before the menopause, when endometriosis, fibroids, infection and menstruation all raise it. Ultrasound pattern recognition (for example the IOTA simple rules) outperforms tumour markers for premenopausal masses. Cystectomy removes some ovarian cortex, so surgery for endometrioma in particular trades symptom relief against ovarian reserve.",
  },
  normal: {
    beginner: "Each month an egg ripens inside a small fluid-filled sac called a follicle. The sac bursts to release the egg, then turns into a yellow body that makes hormones for two weeks and shrinks.",
    student:
      "Under follicle-stimulating hormone a dominant follicle grows to about 2 cm; the luteinising hormone surge triggers rupture. The corpus luteum makes progesterone and involutes unless human chorionic gonadotrophin (hCG) maintains it. The ovary hangs on a pedicle carrying its vessels.",
    advanced: "Follicles under 3 cm in a cycling ovary are physiological and should not be reported as cysts.",
  },
  keyPoints: [
    "Before the menopause most ovarian cysts are functional and resolve without treatment.",
    "Simple cyst under 5 cm before the menopause: no follow-up. 5 to 7 cm: yearly ultrasound. Over 7 cm: MRI or surgery.",
    "Dermoid cysts are the commonest benign tumour in young women and are prone to torsion.",
    "Suspicious on ultrasound: solid areas, multilocular, bilateral, ascites, metastases.",
    "After the menopause any cyst needs CA125 and a risk of malignancy index.",
    "Sudden severe pain with a known cyst: torsion, rupture or haemorrhage.",
  ],
  mechanism: [
    {
      id: "cycle",
      kind: "trigger",
      label: "Ovulatory cycles, endometriosis or a benign neoplasm",
      why: {
        beginner: "Cysts grow from the monthly egg sac, from womb-lining tissue on the ovary, or from a harmless growth of ovarian cells.",
        student: "Functional cysts need ovulatory activity (so are rare on the combined pill and after the menopause). Ovulation induction and early pregnancy increase them. Neoplasms arise from epithelium, germ cells or stroma.",
      },
      claims: ["GYN-OVCY-010"],
    },
    {
      id: "functional",
      kind: "process",
      label: "Follicle fails to rupture or corpus luteum fails to regress",
      from: [{ id: "cycle", verb: "can leave a sac that keeps filling, when a", type: "causes" }],
      predict: "A follicle that does not rupture keeps its fluid-secreting lining. What will it look like on ultrasound?",
      why: {
        beginner: "The sac that should burst or shrink stays and fills with fluid or blood.",
        student: "Follicular cysts are thin-walled and unilocular. Corpus luteum cysts are vascular and may bleed into themselves, giving a haemorrhagic cyst with a lace-like pattern.",
      },
      claims: ["GYN-OVCY-010"],
    },
    {
      id: "neoplasm",
      kind: "process",
      label: "Persistent cyst: dermoid, cystadenoma or endometrioma",
      from: [{ id: "cycle", verb: "alternatively gives rise to a", type: "causes" }],
      why: {
        beginner: "Some cysts are growths that do not go away: one type contains hair and fat, another holds old blood.",
        student: "Mature cystic teratoma contains tissue from all germ layers (fat, hair, teeth). Serous cystadenomas are often unilocular; mucinous ones are multilocular and may be very large. Endometriomas contain altered blood.",
      },
      claims: ["GYN-OVCY-010"],
    },
    {
      id: "enlarge",
      kind: "symptom",
      label: "Pelvic ache, pressure, bloating or no symptoms",
      from: [
        { id: "functional", verb: "stretches the ovarian capsule, causing", type: "causes" },
        { id: "neoplasm", verb: "grows and presses on neighbours, causing", type: "causes" },
      ],
      why: {
        beginner: "A bigger cyst stretches the ovary and presses on the bladder and bowel.",
        student: "Dull unilateral ache, dyspareunia, urinary frequency or abdominal swelling. Many are incidental findings. Endometriomas add cyclical pain.",
      },
      claims: ["GYN-OVCY-010"],
    },
    {
      id: "scan",
      kind: "lab",
      label: "Ultrasound: simple or complex cyst",
      from: [
        { id: "functional", verb: "is shown by", type: "reveals" },
        { id: "neoplasm", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "The scan shows whether the cyst is a plain bag of fluid or has solid parts and walls inside.",
        student: "Simple: unilocular, thin smooth wall, anechoic. Complex: septa, solid components, papillary projections. Dermoids show bright fat and shadowing; endometriomas a ground-glass appearance.",
      },
      claims: ["GYN-OVCY-010"],
    },
    {
      id: "torsion",
      kind: "complication",
      label: "Ovarian torsion",
      from: [{ id: "enlarge", verb: "makes the ovary heavy on its pedicle, risking", type: "risk" }],
      why: {
        beginner: "A heavy ovary can twist on its stalk and cut off its own blood supply.",
        student: "Risk rises with cysts over about 5 cm, especially mobile dermoids. Sudden unilateral pain with vomiting.",
      },
      claims: ["GYN-OVCY-010"],
    },
    {
      id: "rupture",
      kind: "complication",
      label: "Rupture or haemorrhage",
      from: [{ id: "functional", verb: "has a thin, vascular wall, risking", type: "risk" }],
      why: {
        beginner: "The cyst can burst or bleed, often after sex or exercise, causing sudden pain.",
        student: "Fluid or blood irritates the peritoneum. Corpus luteum cysts can bleed enough to cause haemoperitoneum and shock; dermoid contents cause chemical peritonitis.",
      },
      claims: ["GYN-OVCY-010"],
    },
    {
      id: "malignant",
      kind: "complication",
      label: "Malignancy in a complex cyst",
      from: [{ id: "neoplasm", verb: "may be, or rarely become,", type: "risk" }],
      why: {
        beginner: "A small number of cysts are cancers, more often after the menopause.",
        student: "Risk rises sharply with age and complex features. Borderline tumours sit between benign cystadenoma and carcinoma.",
      },
      claims: ["GYN-OVCY-010"],
    },
  ],
  mindMap: [
    { label: "Functional", items: ["Follicular cyst", "Corpus luteum cyst", "Haemorrhagic cyst", "Theca lutein cysts (high hCG)"] },
    { label: "Benign neoplasms", items: ["Mature cystic teratoma (dermoid)", "Serous cystadenoma", "Mucinous cystadenoma", "Fibroma (Meigs syndrome)", "Endometrioma"] },
    { label: "Suspicious features", items: ["Solid areas", "Multilocular", "Bilateral", "Ascites", "Metastases", "Postmenopausal"] },
    { label: "Acute complications", items: ["Torsion", "Rupture", "Haemorrhage"] },
    { label: "Options", items: ["No follow-up", "Repeat ultrasound", "MRI", "Laparoscopic cystectomy", "Oophorectomy", "Refer to cancer team"] },
  ],
  presentation: {
    symptoms: [
      { text: "None: found on a scan done for another reason", node: "scan", presents: ["incidental-findings"] },
      { text: "Dull unilateral pelvic ache or pressure, pain on intercourse", node: "enlarge", presents: ["pelvic-pain", "painful-sexual-intercourse"] },
      { text: "Abdominal swelling or urinary frequency with a large cyst", node: "enlarge", presents: ["abdominal-distension", "urinary-symptoms"] },
      { text: "Sudden severe unilateral pain with vomiting", node: "torsion", presents: ["abdominal-pain"] },
      { text: "Sudden pain after intercourse or exercise, sometimes with faintness", node: "rupture" },
    ],
    signs: [
      { text: "Adnexal mass or fullness on bimanual examination", node: "enlarge", presents: ["pelvic-mass"] },
      { text: "Peritonism, tachycardia or hypotension after rupture with bleeding", node: "rupture", presents: ["shock-presentation"] },
      { text: "Ascites or a fixed irregular mass suggests malignancy", node: "malignant" },
    ],
    labs: [
      { text: "Negative pregnancy test (excludes ectopic pregnancy)", node: "scan" },
      { text: "Simple or complex cyst on transvaginal ultrasound", node: "scan" },
      { text: "Raised CA125 in a postmenopausal woman raises the risk of malignancy index", node: "malignant", claims: ["GYN-OVCY-020"] },
    ],
  },
  investigations: {
    initial: [
      { test: "Urine pregnancy test", shows: "Ectopic pregnancy must be excluded in any woman of reproductive age with pelvic pain or an adnexal mass.", node: "scan", claims: ["GYN-OVCY-020"] },
      {
        test: "Transvaginal pelvic ultrasound",
        shows: {
          beginner: "Shows the size of the cyst and whether it is a plain fluid sac.",
          student: "The single most useful test: size, locularity, solid areas, bilaterality, ascites. A simple cyst before the menopause needs no tumour marker.",
        },
        node: "scan",
        claims: ["GYN-OVCY-001", "GYN-OVCY-020"],
      },
    ],
    confirmatory: [
      { test: "CA125 and risk of malignancy index in postmenopausal women (and when the scan is not clearly benign)", shows: "Estimates the chance of cancer and decides who needs the specialist team.", node: "malignant", claims: ["GYN-OVCY-001", "GYN-OVCY-020"] },
      { test: "Alpha-fetoprotein, hCG and LDH in women under 40 with a complex mass", shows: "Germ cell tumour markers.", node: "malignant", claims: ["GYN-OVCY-002", "GYN-OVCY-020"] },
    ],
    definitive: [
      { test: "MRI pelvis for indeterminate or large cysts", shows: "Characterises fat, blood and solid tissue when ultrasound cannot.", node: "neoplasm", claims: ["GYN-OVCY-020"] },
      { test: "Histology after cystectomy or oophorectomy", shows: "The only definite diagnosis of cyst type.", node: "neoplasm", claims: ["GYN-OVCY-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute severe pain: assess airway, breathing and circulation, give analgesia, pregnancy test, urgent ultrasound and gynaecology review for torsion or haemorrhage", claims: ["GYN-OVCY-020"] },
      { action: "Haemodynamic instability from a bleeding cyst: resuscitate and arrange emergency laparoscopy or laparotomy", claims: ["GYN-OVCY-020"] },
    ],
    firstLine: [
      { action: "Premenopausal simple cyst under 5 cm: reassure, no follow-up", claims: ["GYN-OVCY-020"] },
      { action: "Premenopausal simple cyst of 5 to 7 cm: yearly ultrasound", claims: ["GYN-OVCY-020"] },
      { action: "Give safety-net advice about sudden severe pain", claims: ["GYN-OVCY-020"] },
    ],
    definitive: [
      { action: "Cyst over 7 cm, persistent, symptomatic or a dermoid: consider MRI and laparoscopic cystectomy, conserving ovarian tissue", claims: ["GYN-OVCY-020"] },
      { action: "Postmenopausal simple cyst under 5 cm with normal CA125: conservative management with repeat scan; otherwise surgery, usually bilateral salpingo-oophorectomy", claims: ["GYN-OVCY-020"] },
    ],
    escalation: [
      { action: "Suspicious features or a high risk of malignancy index: refer to the specialist gynaecological cancer multidisciplinary team; avoid spilling cyst contents at surgery", claims: ["GYN-OVCY-002", "GYN-OVCY-020"] },
    ],
  },
  reasoning: [
    { answer: "A follicle grows, ruptures at ovulation and becomes a corpus luteum that involutes." },
    { answer: "A follicle or corpus luteum persists and fills, or a benign growth or endometriotic deposit forms a lasting cyst." },
    { answer: "The enlarged ovary aches and presses on neighbours; it may twist, burst or bleed; a minority are malignant." },
    { answer: "Often incidental; otherwise a dull one-sided ache, or sudden severe pain when a complication occurs." },
    { answer: "Ectopic pregnancy, tubo-ovarian abscess, hydrosalpinx, pedunculated fibroid, ovarian cancer, appendix mass, paraovarian cyst." },
    { answer: "Sudden severe pain, vomiting, peritonism or shock; ascites, weight loss or a complex mass after the menopause." },
    { answer: "Risk-stratify by menopausal status, size and ultrasound appearance: leave physiological cysts alone, watch borderline sizes, remove large or persistent ones." },
    { answer: "Menopause, complex features, size over 7 cm, symptoms or an acute complication each move the plan from watching to markers, MRI, surgery or the cancer team." },
  ],
  twist: {
    change: "The same 4 cm simple cyst is found in a 64-year-old.",
    consequence: "Functional cysts should not form after the menopause, so she needs a CA125 and a risk of malignancy index. If both are reassuring, a repeat scan in a few months is reasonable; if not, referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why functional ovarian cysts are uncommon in women taking the combined oral contraceptive pill and after the menopause.",
      prompt: "What do functional cysts need in order to form?",
      keyPoints: ["Functional cysts arise from follicles and corpora lutea", "These need gonadotrophin-driven follicle growth and ovulation", "The combined pill suppresses gonadotrophins and ovulation", "After the menopause no follicles remain"],
      model: "Follicular and corpus luteum cysts are by-products of follicle growth and ovulation. The combined pill suppresses FSH and LH so no dominant follicle forms, and after the menopause there are no follicles to recruit, so a cyst in either setting is less likely to be functional.",
      rule: "No ovulation, no functional cyst.",
    },
    q2: {
      kind: "recognition",
      stem: "A 22-year-old on day 22 of her cycle has sudden lower abdominal pain during intercourse. She is pale, with a pulse of 118 beats per minute, blood pressure 92/58 mmHg and a tender, guarded abdomen. A pregnancy test is negative.",
      prompt: "What has happened and what does she need?",
      keyPoints: ["Luteal phase", "Sudden onset with intercourse", "Shock and peritonism", "Negative pregnancy test", "Ruptured haemorrhagic corpus luteum cyst: resuscitate and operate"],
      model: "A corpus luteum cyst has ruptured and bled into the peritoneum. She needs resuscitation, blood cross-matched, urgent gynaecology review and surgery to stop the bleeding.",
      answerLabel: "Ruptured haemorrhagic corpus luteum cyst",
      rule: "Luteal phase, sudden pain, shock: bleeding cyst (once ectopic is excluded).",
    },
    q3: {
      kind: "management",
      stem: "A 31-year-old has an incidental 6 cm simple unilocular ovarian cyst on ultrasound. She has no symptoms.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Repeat ultrasound in one year", why: "Correct. Simple cysts of 5 to 7 cm before the menopause are followed yearly." },
        { text: "Discharge with no follow-up", why: "That applies to simple cysts under 5 cm.", errorType: "threshold" },
        { text: "Urgent suspected cancer referral", why: "A simple cyst at this age is very unlikely to be malignant.", errorType: "discrimination" },
        { text: "Laparoscopic oophorectomy", why: "Removes a healthy ovary for a probably benign cyst.", errorType: "application" },
        { text: "Measure CA125", why: "Not needed for a simple cyst before the menopause, and often falsely raised.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Size bands for simple cysts before the menopause: under 5 cm no follow-up, 5 to 7 cm yearly scan, over 7 cm MRI or surgery.",
      rule: "5 to 7 cm: scan yearly.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 24-year-old has a 7 cm ovarian cyst. Ultrasound shows bright echogenic material with acoustic shadowing; a plain radiograph done for another reason shows a tooth-like calcification in the pelvis.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Mature cystic teratoma", why: "Correct. Fat, hair and teeth give this appearance." },
        { text: "Follicular cyst", why: "Thin-walled and anechoic, with no solid or calcified content.", errorType: "discrimination" },
        { text: "Endometrioma", why: "Homogeneous ground-glass contents, no calcified structures.", errorType: "discrimination" },
        { text: "Mucinous cystadenoma", why: "Large and multilocular without fat or teeth.", errorType: "knowledge" },
        { text: "Corpus luteum cyst", why: "Vascular rim with haemorrhagic contents that resolve.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Dermoids are the commonest benign ovarian tumour in young women, may be bilateral, and twist readily.",
      rule: "Fat, hair or teeth in a cyst: dermoid.",
    },
    q5: {
      kind: "investigation",
      stem: "A 23-year-old has mild left iliac fossa pain for two days. Her last period was six weeks ago. She is haemodynamically stable.",
      lead: "Which test must be done first?",
      options: [
        { text: "Urine pregnancy test", why: "Correct. Ectopic pregnancy must be excluded before attributing pain to a cyst." },
        { text: "CA125", why: "Not useful in a young woman with acute pain.", errorType: "application" },
        { text: "MRI pelvis", why: "A second-line test for indeterminate masses.", errorType: "sequencing" },
        { text: "Diagnostic laparoscopy", why: "Not before a pregnancy test and ultrasound in a stable patient.", errorType: "sequencing" },
        { text: "High vaginal swab", why: "May be needed later but does not exclude the dangerous diagnosis.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "A missed period with unilateral pain is an ectopic pregnancy until the test is negative.",
      rule: "Pelvic pain in a woman of reproductive age: pregnancy test first.",
      safetyCritical: true,
    },
  },
  levels: {
    "Ovulatory cycles, endometriosis or a benign neoplasm": { beginner: "The monthly cycle, or a harmless growth" },
    "Follicle fails to rupture or corpus luteum fails to regress": { beginner: "An egg sac does not burst or shrink" },
    "Persistent cyst: dermoid, cystadenoma or endometrioma": { beginner: "A lasting cyst of another kind" },
    "Pelvic ache, pressure, bloating or no symptoms": { beginner: "An ache, pressure, or nothing at all" },
    "Ultrasound: simple or complex cyst": { beginner: "A scan shows a plain or complicated sac" },
    "Ovarian torsion": { beginner: "The ovary twists" },
    "Rupture or haemorrhage": { beginner: "The cyst bursts or bleeds" },
    "Malignancy in a complex cyst": { beginner: "A few are cancers" },
  },
  enquiry: {
    opening: "The same cyst on the same scan can be ignored in one woman and investigated in another.",
    questions: [
      {
        question: "Why is CA125 left out for a simple cyst before the menopause but required after it?",
        status: "established",
        answer: {
          beginner: "In younger women cancer is rare and the blood test is often raised by harmless things like periods, so it causes false alarms. After the menopause cancer is commoner and those harmless causes have gone, so the test is more useful.",
          student: "A test's usefulness depends on how likely the disease was beforehand. Before the menopause the chance that a simple cyst is malignant is very low and CA125 is raised by endometriosis, fibroids, infection and menstruation, so most positives are false. After the menopause the prior chance is higher and benign causes are fewer, so a raised result carries weight.",
          advanced: "The risk of malignancy index builds this in by weighting menopausal status. Its sensitivity is still limited for early-stage and borderline tumours, and ultrasound-based rules applied by trained operators appear to perform better before the menopause. How best to combine markers and imaging is still being refined.",
        },
        discriminate: "Comparing the proportion of raised CA125 results that turn out to be cancer in women before and after the menopause shows the difference in predictive value directly.",
        limits: "Cut-offs and follow-up intervals are consensus-based rather than derived from trials of outcomes.",
        claims: ["GYN-OVCY-010", "GYN-OVCY-020"],
      },
    ],
  },
  sources: [S.cg122, S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYN-OVCY-010", text: "Follicle and corpus luteum physiology, formation of functional cysts, types of benign ovarian neoplasm and endometrioma, ultrasound appearances, mechanisms of torsion, rupture and haemorrhage, the relation of malignancy risk to age and complexity, and the reasoning about CA125 predictive value. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYN-OVCY-001", text: "NICE NG12 (updated April 2026): refer on the suspected cancer pathway if examination finds ascites or a pelvic or abdominal mass that is not obviously fibroids. For persistent or frequent (especially more than 12 times a month) bloating, early satiety or loss of appetite, pelvic or abdominal pain, or urinary urgency or frequency, and for new irritable bowel symptoms at 50 or over: at 40 or over measure CA125 and arrange urgent ultrasound if it reaches the age-specific threshold (35 IU/mL at 40 to 49, 31 at 50 to 59, 24 at 60 to 69, 25 at 70 to 79, 31 at 80 and over); at 39 or under do not use CA125 alone and consider urgent ultrasound. Refer if ultrasound suggests cancer; otherwise look for other causes and safety-net.", source: "nice-ng12", locator: "Recommendations 1.5.1 to 1.5.11 and table 1", review: "unreviewed" },
    { id: "GYN-OVCY-002", text: "NICE CG122: CA125 in secondary care if not already done, with AFP and beta-hCG under 40; ultrasound of abdomen and pelvis first; risk of malignancy index I with referral to the specialist team at 250 or more; CT abdomen and pelvis (thorax if indicated) if ovarian cancer is suggested; no routine MRI; tissue diagnosis (image-guided biopsy histology preferred) before chemotherapy except in exceptional cases. Apparent stage 1: retroperitoneal node assessment but not systematic lymphadenectomy; no adjuvant chemotherapy for optimally staged low-risk stage 1, 6 cycles of carboplatin for high-risk stage 1. Surgery aims for complete resection of macroscopic disease; first-line paclitaxel with platinum or platinum alone; PARP inhibitor maintenance (niraparib, olaparib, rucaparib) after response in advanced high-grade disease per technology appraisals.", source: "nice-cg122", locator: "Recommendations 1.2.1.1, 1.2.1.2, 1.2.2.1, 1.2.3.1 to 1.2.3.3, 1.2.4.1 to 1.2.4.3, 1.4.1.1, 1.4.1.2, 1.4.2.1, 1.4.2.2, 1.5.1.1, 1.5.3.1, 1.5.4.1 to 1.5.4.4", review: "unreviewed" },
    { id: "GYN-OVCY-020", text: "Pregnancy test and transvaginal ultrasound as first tests; no CA125 for simple premenopausal cysts; germ cell markers under 40 with a complex mass; premenopausal size bands (under 5 cm no follow-up, 5 to 7 cm yearly ultrasound, over 7 cm MRI or surgery); CA125 and risk of malignancy index after the menopause with conservative management of simple cysts under 5 cm and normal CA125; laparoscopic cystectomy; emergency management of rupture; referral to the cancer team. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
