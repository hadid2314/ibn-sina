import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Endometriosis. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const endometriosis: TopicPage = {
  slug: "endometriosis",
  vignette: {
    text:
      "A 27-year-old woman has had painful periods since her teens that now start two days before bleeding and keep her off work each month. Ibuprofen no longer helps. She has deep pain during sex and pain on opening her bowels during her period. She and her partner have been trying to conceive for 18 months. On bimanual examination the uterus is retroverted and hard to move, with tender nodules felt behind the cervix.",
    question: "What single process could explain cyclical pain, pain on intercourse and difficulty conceiving?",
    reveal:
      "Endometriosis. Tissue like the womb lining is growing on the pelvic peritoneum and ligaments behind the uterus. It responds to the monthly hormone cycle, bleeds and inflames where it lies, and heals with scarring that tethers the pelvic organs. She needs a transvaginal ultrasound, referral to gynaecology, and a plan that respects her wish to conceive: hormonal treatments control pain but prevent pregnancy, so surgery and fertility treatment are the options to discuss.",
  },
  summary: {
    beginner:
      "In endometriosis, tissue like the lining of the womb grows in the wrong places, usually around the ovaries and the back of the pelvis. It reacts to the monthly hormones just as the womb lining does, causing inflammation, pain and scarring. It causes very painful periods, pain during sex and sometimes difficulty getting pregnant. Painkillers, hormone treatments and keyhole surgery all help, but it often comes back.",
    student:
      "Endometriosis is oestrogen-dependent endometrial-like tissue outside the uterus, on the ovaries (endometriomas), pelvic peritoneum, uterosacral ligaments and rectovaginal septum. It causes secondary dysmenorrhoea, deep dyspareunia, chronic pelvic pain, cyclical bowel or bladder symptoms and subfertility. Examination may show a fixed retroverted uterus and uterosacral nodules or may be normal. Transvaginal ultrasound (TVUS) shows endometriomas and deep disease but a normal scan does not exclude it; laparoscopy with biopsy is the definitive test. Treat with analgesia, hormonal suppression (combined pill or progestogens), gonadotrophin-releasing hormone (GnRH) analogues in specialist care, and laparoscopic excision or ablation. Hormonal treatment does not improve fertility.",
    advanced:
      "Retrograde menstruation occurs in most women yet only a minority develop disease, so implantation theory alone is insufficient: altered immune clearance, local aromatase expression, progesterone resistance and genetic susceptibility are invoked. Symptom severity correlates poorly with the visible extent of disease, and central sensitisation contributes to pain that persists after complete excision.",
  },
  normal: {
    beginner:
      "The womb lining thickens each month under the hormone oestrogen and is shed as a period if there is no pregnancy. The blood leaves through the cervix and vagina. A little can pass backwards through the tubes into the pelvis, where the body normally clears it away.",
    student:
      "Endometrium proliferates under oestradiol, differentiates under progesterone and is shed when progesterone falls. Prostaglandins released at menstruation cause uterine contraction and primary dysmenorrhoea. Peritoneal macrophages clear menstrual debris refluxed through the tubes.",
    advanced:
      "Normal endometrium inactivates oestradiol under progesterone control; ectopic lesions express aromatase and resist progesterone, creating a local oestrogenic, inflammatory environment.",
  },
  keyPoints: [
    "Secondary dysmenorrhoea, deep dyspareunia, chronic pelvic pain and subfertility: think endometriosis.",
    "A normal examination and a normal ultrasound do not exclude it.",
    "Laparoscopy is the definitive test.",
    "Hormonal treatments suppress pain but are contraceptive and do not improve fertility.",
    "Severity of pain does not match the amount of visible disease.",
  ],
  mechanism: [
    {
      id: "reflux",
      kind: "trigger",
      label: "Retrograde menstruation in a susceptible woman",
      why: {
        beginner: "Some period blood flows backwards through the tubes into the pelvis. In some women the cells in it survive.",
        student: "Sampson's implantation theory. Risk rises with more menstruation (early menarche, short cycles, heavy periods, nulliparity) and with a family history. Other theories include coelomic metaplasia and lymphatic or vascular spread.",
      },
      claims: ["GYN-ENDO-010"],
    },
    {
      id: "implants",
      kind: "process",
      label: "Ectopic endometrial-like tissue implants on ovaries and peritoneum",
      from: [{ id: "reflux", verb: "seeds", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The cells stick to the ovaries and the lining of the pelvis and grow their own blood supply. Why this happens in some women and not others is not fully known.",
        student: "Implants favour the ovaries, pouch of Douglas, uterosacral ligaments and rectovaginal septum. Failure of immune clearance and local oestrogen production are proposed, as reflux alone is near universal.",
      },
      claims: ["GYN-ENDO-010"],
    },
    {
      id: "cycle",
      kind: "process",
      label: "Cyclical bleeding and inflammation at the implants",
      from: [{ id: "implants", verb: "respond to ovarian hormones with", type: "causes" }],
      predict: "This tissue behaves like womb lining but has no way out of the body. What happens when it bleeds each month?",
      why: {
        beginner: "Each month the patches swell and bleed, but the blood is trapped and irritates the tissues around it.",
        student: "Oestrogen-driven growth and menstrual-type bleeding release prostaglandins and cytokines, recruit macrophages and stimulate new nerve fibres in and around lesions.",
      },
      claims: ["GYN-ENDO-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Dysmenorrhoea, deep dyspareunia, chronic pelvic pain",
      from: [{ id: "cycle", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Inflamed patches hurt most around the period, and those behind the womb hurt when pressed during sex or when the bowel moves.",
        student: "Pain typically starts before bleeding. Deposits on the uterosacral ligaments and rectovaginal septum cause deep dyspareunia and dyschezia; bladder deposits cause cyclical dysuria or haematuria. Central sensitisation can make pain constant.",
      },
      claims: ["GYN-ENDO-010"],
    },
    {
      id: "fibrosis",
      kind: "process",
      label: "Fibrosis and adhesions distort the pelvis",
      from: [{ id: "cycle", verb: "repeated over years heals by", type: "causes" }],
      why: {
        beginner: "Repeated inflammation heals with scar tissue that sticks organs together.",
        student: "Adhesions tether the ovaries, tubes, bowel and uterus and can obliterate the pouch of Douglas.",
      },
      claims: ["GYN-ENDO-010"],
    },
    {
      id: "fixed",
      kind: "sign",
      label: "Fixed retroverted uterus, uterosacral nodules",
      from: [{ id: "fibrosis", verb: "is felt on examination as", type: "reveals" }],
      why: "Adhesions pull the uterus backwards and hold it there; deep nodules are felt in the posterior fornix and are tender.",
      claims: ["GYN-ENDO-010"],
    },
    {
      id: "endometrioma",
      kind: "lab",
      label: "Endometrioma on ultrasound; implants at laparoscopy",
      from: [{ id: "implants", verb: "are shown by", type: "reveals" }],
      why: {
        beginner: "A scan may show a cyst on the ovary filled with old blood. Small patches are only seen by looking inside with a camera.",
        student: "An ovarian endometrioma (chocolate cyst) has a ground-glass appearance on TVUS. Superficial peritoneal disease is invisible on imaging and is seen at laparoscopy as powder-burn, red or clear lesions.",
      },
      claims: ["GYN-ENDO-020"],
    },
    {
      id: "subfertility",
      kind: "complication",
      label: "Subfertility",
      from: [{ id: "fibrosis", verb: "impairs egg pick-up and transport, causing", type: "risk" }, { id: "cycle", verb: "creates a hostile peritoneal environment, adding to", type: "risk" }],
      why: {
        beginner: "Scarring can stop the egg reaching the tube, and inflammation may harm eggs and sperm.",
        student: "Distorted tubo-ovarian anatomy, reduced ovarian reserve from endometriomas and their surgery, and inflammatory peritoneal fluid. Mild disease is also associated with subfertility, by less certain mechanisms.",
      },
      claims: ["GYN-ENDO-010"],
    },
  ],
  mindMap: [
    { label: "Sites", items: ["Ovary (endometrioma)", "Pouch of Douglas", "Uterosacral ligaments", "Rectovaginal septum", "Bladder and bowel", "Rare: scars, lung"] },
    { label: "Symptoms", items: ["Secondary dysmenorrhoea", "Deep dyspareunia", "Chronic pelvic pain", "Painful bowel movements with periods", "Cyclical urinary symptoms", "Subfertility", "Fatigue"] },
    { label: "Tests", items: ["Pelvic examination", "Transvaginal ultrasound", "MRI for deep disease", "Laparoscopy and biopsy"] },
    { label: "Treatment", items: ["Paracetamol and NSAIDs", "Combined pill", "Progestogens, including intrauterine system", "GnRH analogues", "Laparoscopic excision or ablation", "Hysterectomy with oophorectomy"] },
    { label: "Differentials", items: ["Primary dysmenorrhoea", "Adenomyosis", "Pelvic inflammatory disease", "Irritable bowel syndrome", "Ovarian cyst", "Interstitial cystitis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painful periods that begin before bleeding and worsen over the years", node: "pain", presents: ["dysmenorrhea", "pelvic-pain"], claims: ["GYN-ENDO-010"] },
      { text: "Deep pain during or after intercourse", node: "pain", presents: ["painful-sexual-intercourse"] },
      { text: "Chronic pelvic pain", node: "pain", presents: ["pelvic-pain", "pain-management-acute-and-chronic"] },
      { text: "Cyclical pain on defaecation, rectal bleeding, dysuria or haematuria", node: "pain", presents: ["bleeding-per-rectum", "urinary-symptoms"] },
      { text: "Difficulty conceiving", node: "subfertility", presents: ["infertility-subfertility-presentation"] },
    ],
    signs: [
      { text: "Often a normal examination", node: "implants" },
      { text: "Fixed, retroverted uterus", node: "fixed" },
      { text: "Tender nodules in the posterior fornix or on the uterosacral ligaments", node: "fixed" },
      { text: "Tender adnexal mass (endometrioma)", node: "endometrioma", presents: ["pelvic-mass"] },
    ],
    labs: [
      { text: "Transvaginal ultrasound: endometrioma with ground-glass contents, or normal", node: "endometrioma", claims: ["GYN-ENDO-001"] },
      { text: "CA125 may be mildly raised; it is not a diagnostic test for endometriosis", node: "endometrioma" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History (a pain and symptom diary helps) with abdominal and pelvic examination",
        shows: {
          beginner: "The pattern of pain over the month is the main clue.",
          student: "Cyclical pattern, bowel and bladder symptoms, effect on life and fertility wishes. Examination looks for a fixed uterus, nodules and masses; it is often normal.",
        },
        node: "pain",
        claims: ["GYN-ENDO-001"],
      },
      {
        test: "Transvaginal ultrasound",
        shows: {
          beginner: "Looks for blood-filled cysts on the ovaries and deep patches. A normal scan does not rule it out.",
          student: "Identifies endometriomas and deep disease involving bowel, bladder or ureter. Superficial peritoneal disease is not seen, so a normal scan does not exclude endometriosis. NICE offers it to everyone with suspected endometriosis, arranged by the GP.",
        },
        node: "endometrioma",
        claims: ["GYN-ENDO-001"],
      },
    ],
    confirmatory: [
      { test: "Specialist transvaginal ultrasound or pelvic MRI", shows: "Diagnoses and maps deep endometriosis of bowel, bladder or ureter before operative laparoscopy. CA125 is not used for diagnosis.", node: "fibrosis", claims: ["GYN-ENDO-001"] },
    ],
    definitive: [
      { test: "Diagnostic laparoscopy, with biopsy of suspicious lesions", shows: "Considered even when imaging is normal; a systematic inspection with recorded images; a normal laparoscopy makes endometriosis unlikely, and a negative biopsy does not exclude it. Treatment can be given at the same operation.", node: "implants", claims: ["GYN-ENDO-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Analgesia: consider a short trial (for example 3 months) of paracetamol, an NSAID or both", claims: ["GYN-ENDO-001"] },
      { action: "Start treatment while ultrasound and any referral proceed in parallel, without waiting for a diagnosis; ask about fertility plans first", claims: ["GYN-ENDO-001"] },
    ],
    firstLine: [
      { action: "Offer hormonal treatment if pregnancy is not wanted: combined oral contraceptive or a progestogen (oral, injectable, implant or levonorgestrel intrauterine system); it reduces pain with no lasting effect on fertility", claims: ["GYN-ENDO-001", "GYN-ENDO-020"] },
      { action: "Refer to gynaecology if initial treatment fails or is unsuitable, symptoms affect daily life or persist or recur, or there are pelvic signs; refer to a specialist endometriosis centre for an endometrioma, deep or extrapelvic disease; under 18s to paediatric and adolescent gynaecology", claims: ["GYN-ENDO-001"] },
    ],
    definitive: [
      { action: "Laparoscopic excision or ablation of endometriosis, with excision rather than ablation for endometriomas (weighing ovarian reserve); consider hormonal treatment afterwards to prolong benefit", claims: ["GYN-ENDO-001"] },
      { action: "Consider 3 months of a GnRH agonist before surgery for deep disease; GnRH antagonists with add-back therapy after medical or surgical treatment under NICE technology appraisals", claims: ["GYN-ENDO-001", "GYN-ENDO-020"] },
    ],
    escalation: [
      { action: "Deep disease of bowel, bladder or ureter: specialist endometriosis centre with a multidisciplinary team", claims: ["GYN-ENDO-001"] },
      { action: "Subfertility: no hormonal treatment, alone or with surgery; offer excision or ablation with adhesiolysis, and cystectomy or drainage and ablation of endometriomas, to improve spontaneous pregnancy, with fertility specialist input. If hysterectomy is done, excise all visible disease at the same time", claims: ["GYN-ENDO-001", "GYN-ENDO-020"] },
    ],
  },
  reasoning: [
    { answer: "Endometrium grows and sheds under ovarian hormones and leaves through the cervix; refluxed debris in the pelvis is cleared." },
    { answer: "Endometrial-like tissue survives outside the uterus and keeps responding to oestrogen." },
    { answer: "Cyclical bleeding and inflammation cause pain, then fibrosis and adhesions that distort the pelvis and impair fertility." },
    { answer: "Progressive secondary dysmenorrhoea, deep dyspareunia, chronic pelvic pain, cyclical bowel or bladder symptoms and subfertility in a woman of reproductive age." },
    { answer: "Primary dysmenorrhoea, adenomyosis, pelvic inflammatory disease, irritable bowel syndrome, ovarian cysts, fibroids and bladder pain syndrome." },
    { answer: "Acute severe pain suggests a ruptured or twisted endometrioma. Loin pain or hydronephrosis suggests ureteric involvement. Cyclical rectal bleeding still needs bowel pathology considered." },
    { answer: "Relieve pain, suppress ovarian hormone cycling to quieten lesions, and remove disease surgically when medicines fail or fertility is the priority." },
    { answer: "A wish to conceive rules out hormonal suppression; deep disease needs a specialist centre; an endometrioma changes the surgical plan because of ovarian reserve." },
  ],
  twist: {
    change: "The same woman does not want a pregnancy for several years and her main problem is pain.",
    consequence: "Hormonal suppression becomes first line: a combined pill, often taken continuously, or a progestogen. Because fertility is not the immediate aim, there is no need to move straight to surgery.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why endometriosis causes pain that is worst around menstruation and may later become constant.",
      prompt: "Follow the tissue through one cycle, then through years.",
      keyPoints: ["Ectopic tissue responds to oestrogen and progesterone withdrawal", "Bleeding with no exit causes local inflammation and prostaglandin release", "Repeated cycles cause fibrosis, adhesions and nerve ingrowth", "Central sensitisation makes pain persistent"],
      model: "Ectopic endometrial-like tissue proliferates under oestrogen and bleeds when progesterone falls. The blood cannot escape, so it provokes inflammation with prostaglandin and cytokine release, giving pain that begins before the period. Over years, repeated inflammation leads to fibrosis, adhesions and new nerve fibres in lesions, and the nervous system becomes sensitised, so pain can become constant.",
      rule: "Womb lining in the wrong place still follows the cycle.",
    },
    q2: {
      kind: "recognition",
      stem: "A 31-year-old has worsening period pain, deep dyspareunia and pain on defaecation during menses. The uterus is fixed and retroverted. Pelvic ultrasound is normal.",
      prompt: "What is the likely diagnosis, and does the normal scan exclude it?",
      keyPoints: ["Endometriosis", "Classic symptom triad with fixed retroverted uterus", "Normal ultrasound does not exclude it", "Laparoscopy is definitive"],
      model: "Endometriosis. Peritoneal disease is not visible on ultrasound, so a normal scan does not exclude it; laparoscopy is the definitive test.",
      answerLabel: "Endometriosis",
      rule: "A normal scan does not rule it out.",
    },
    q3: {
      kind: "investigation",
      stem: "A 29-year-old woman has suspected endometriosis that has not responded to analgesia and a combined pill. Ultrasound is normal.",
      lead: "Which investigation gives a definitive diagnosis?",
      options: [
        { text: "Diagnostic laparoscopy", why: "Correct. Direct visualisation, with biopsy, and treatment at the same time." },
        { text: "Serum CA125", why: "May be raised but is neither sensitive nor specific.", errorType: "knowledge" },
        { text: "Hysteroscopy", why: "Views the uterine cavity, not the peritoneum.", errorType: "discrimination" },
        { text: "CT of the abdomen and pelvis", why: "Poor at showing peritoneal implants and gives radiation to a young woman.", errorType: "application" },
        { text: "High vaginal swab", why: "Tests for infection.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Imaging can show endometriomas and deep disease, but only laparoscopy shows superficial peritoneal lesions.",
      rule: "Laparoscopy is the definitive test.",
    },
    q4: {
      kind: "management",
      stem: "A 30-year-old woman with laparoscopically confirmed endometriosis has been trying to conceive for two years. Her pain is controlled with simple analgesia.",
      lead: "Which statement about her treatment is correct?",
      options: [
        { text: "Hormonal treatment will not improve her fertility", why: "Correct. It suppresses ovulation and does not raise pregnancy rates afterwards." },
        { text: "A continuous combined pill for six months will improve conception afterwards", why: "Delays attempts to conceive without benefit.", errorType: "application" },
        { text: "A GnRH analogue should be given first to shrink the disease", why: "Suppresses ovulation and has no fertility benefit.", errorType: "mechanism" },
        { text: "Hysterectomy is the next step", why: "Ends fertility.", errorType: "reading" },
        { text: "A levonorgestrel intrauterine system is first line", why: "A contraceptive.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "For fertility the options are surgical treatment of disease and assisted conception.",
      rule: "Hormones for pain, not for fertility.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 42-year-old woman who has had three children has heavy, painful periods. The uterus is uniformly enlarged, soft ('boggy') and tender but mobile. There is no dyspareunia.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Adenomyosis", why: "Correct. Endometrial tissue within the myometrium gives a bulky, tender, mobile uterus with heavy painful periods in an older multiparous woman." },
        { text: "Endometriosis", why: "Typically a younger woman, with a fixed uterus and normal uterine size; heavy bleeding is not a core feature.", errorType: "discrimination" },
        { text: "Primary dysmenorrhoea", why: "Starts soon after menarche with a normal pelvis.", errorType: "discrimination" },
        { text: "Pelvic inflammatory disease", why: "Would give discharge, cervical excitation and often fever.", errorType: "discrimination" },
        { text: "Endometrial cancer", why: "Usually postmenopausal bleeding, and pain is a late feature.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Both conditions involve misplaced endometrial tissue, but adenomyosis lies within the uterine wall and enlarges it.",
      rule: "Bulky boggy uterus: adenomyosis. Fixed uterus with nodules: endometriosis.",
    },
  },
  levels: {
    "Retrograde menstruation in a susceptible woman": { beginner: "Period blood flows backwards into the pelvis" },
    "Ectopic endometrial-like tissue implants on ovaries and peritoneum": { beginner: "Womb-lining cells settle outside the womb" },
    "Cyclical bleeding and inflammation at the implants": { beginner: "The patches bleed and inflame each month" },
    "Dysmenorrhoea, deep dyspareunia, chronic pelvic pain": { beginner: "Painful periods, painful sex, lasting pelvic pain" },
    "Fibrosis and adhesions distort the pelvis": { beginner: "Scar tissue sticks organs together" },
    "Fixed retroverted uterus, uterosacral nodules": { beginner: "A womb that is tilted back and stuck" },
    "Endometrioma on ultrasound; implants at laparoscopy": { beginner: "A blood-filled cyst on scan; patches seen with a camera" },
    "Subfertility": { beginner: "Difficulty getting pregnant" },
  },
  enquiry: {
    opening: "Backward flow of menstrual blood happens in most women, yet only some develop endometriosis.",
    questions: [
      {
        question: "If retrograde menstruation is almost universal, why do only some women get endometriosis?",
        status: "debated",
        answer: {
          beginner: "Backward flow seems to be needed but is not enough. Something about the cells, or about how the body clears them, must differ in women who get the disease. Nobody yet knows exactly what.",
          student: "Proposed additions to implantation theory include impaired immune clearance of refluxed cells, intrinsic differences in the endometrium (aromatase expression, progesterone resistance), inherited susceptibility, and metaplasia of peritoneal cells. None alone explains all forms, such as disease at distant sites.",
          advanced: "Superficial peritoneal, ovarian and deep disease may have different origins. Family clustering supports a heritable component, and the same somatic mutations found in lesions also occur in normal endometrium, so their causal role is uncertain. Whether immune changes are cause or consequence of lesions remains unresolved.",
        },
        discriminate: "Do immune or endometrial differences exist before lesions appear, or only afterwards?",
        limits: "Diagnosis needs surgery, so studies start late in the disease and healthy comparison groups are hard to define.",
        claims: ["GYN-ENDO-010"],
      },
    ],
  },
  sources: [S.ng73, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYN-ENDO-010", text: "Endometrial cycle, theories of origin including retrograde menstruation, sites of disease, hormone dependence, inflammatory and neural mechanisms of pain, fibrosis and adhesions, examination findings, mechanisms of subfertility, the distinction from adenomyosis, and the poor correlation between extent and symptoms. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYN-ENDO-001", text: "Suspect with chronic pelvic pain, dysmenorrhoea affecting life, deep dyspareunia, cyclical bowel or urinary symptoms, or infertility with these; abdominal and pelvic examination; transvaginal ultrasound for all, a normal scan not excluding disease; no CA125; specialist ultrasound or MRI for deep disease; laparoscopy even with normal imaging; trial of paracetamol or NSAID; hormonal treatment; referral routes; laparoscopic surgery choices; GnRH agonist before deep surgery; no hormones when trying to conceive; fertility-sparing surgery.", source: "nice-ng73", locator: "Recommendations 1.3.1 to 1.3.6, 1.4.2 to 1.4.7, 1.5.1 to 1.5.15, 1.9.3 to 1.9.10, 1.10.1 to 1.10.4", review: "unreviewed" },
    { id: "GYN-ENDO-020", text: "Laparoscopic oophorectomy decisions and hysterectomy as a last resort. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
