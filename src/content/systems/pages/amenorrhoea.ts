import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Amenorrhoea: how the hypothalamic-pituitary-ovarian axis, the endometrium and the outflow tract produce a period,
 * and how pregnancy, hypothalamic suppression, pituitary disease, ovarian causes and outflow obstruction stop it.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching and
 * have not yet been checked against UK guidance.
 */
export const amenorrhoea: TopicPage = {
  slug: "amenorrhoea",
  vignette: {
    text:
      "A 19-year-old university student who runs competitively has not had a period for 7 months. Her periods were regular from age 13. She has lost weight since increasing her training and eats little on rest days. She has no nipple discharge, headache or excess hair growth. Body mass index is low; the rest of the examination is normal.",
    question: "What is the most likely cause, and what is the first test?",
    reveal:
      "Functional hypothalamic amenorrhoea: low energy availability from heavy training and restricted eating suppresses pulsatile gonadotrophin-releasing hormone (GnRH), so follicle-stimulating hormone (FSH), luteinising hormone (LH) and oestradiol are low and the endometrium is not stimulated. The first test is still a pregnancy test. Then FSH, LH, oestradiol, prolactin and thyroid function confirm the pattern and exclude other causes. Low oestrogen threatens bone density, so she needs help to restore energy balance and screening for an eating disorder.",
  },
  summary: {
    beginner:
      "Amenorrhoea means periods have not started or have stopped. A period needs signals from the brain, an ovary that responds, a womb lining that grows, and an open passage for blood to leave. Pregnancy is the commonest reason periods stop. Other causes include low weight or heavy exercise, hormone problems from the pituitary gland, polycystic ovaries, early menopause and, rarely, a blockage.",
    student:
      "Primary amenorrhoea: no periods by 15 with normal secondary sexual characteristics, or by 13 without them. Secondary amenorrhoea: periods stop for 3 months in someone with regular cycles, or 6 months if previously irregular. Exclude pregnancy, then localise the level: hypothalamus (low energy, stress, weight loss; low FSH and LH), pituitary (prolactinoma, raised prolactin), thyroid, ovary (polycystic ovary syndrome, PCOS, with high LH to FSH ratio and raised testosterone; premature ovarian insufficiency, POI, with high FSH), or outflow tract (imperforate hymen, Mullerian agenesis, intrauterine adhesions). Primary amenorrhoea also raises Turner syndrome and androgen insensitivity.",
    advanced:
      "Hypo-oestrogenic amenorrhoea of any cause costs bone, because peak bone mass is laid down in adolescence and young adulthood; this links athletes, eating disorders and POI. The progestogen challenge test is less used now, as hormone profiles and ultrasound answer the same question. Hyperprolactinaemia has many causes beyond prolactinoma, including antipsychotics and primary hypothyroidism (thyrotrophin-releasing hormone stimulates prolactin), so a raised level is interpreted with the medicine list and TSH.",
  },
  normal: {
    beginner: "The brain sends hormone signals to the ovaries, the ovaries make hormones that build up the womb lining, and the lining comes away as a period through an open passage.",
    student:
      "Pulsatile GnRH from the hypothalamus drives FSH and LH release from the anterior pituitary. FSH recruits follicles that secrete oestradiol, which builds the endometrium; the LH surge triggers ovulation; the corpus luteum makes progesterone; its withdrawal causes menstruation through a patent cervix and vagina.",
    advanced: "GnRH pulse frequency is sensitive to leptin, kisspeptin signalling, cortisol and prolactin, which is how energy deficit, stress and hyperprolactinaemia all switch the axis off at the top.",
  },
  keyPoints: [
    "Exclude pregnancy first, every time.",
    "Primary: no periods by 15 (or 13 without breast development). Secondary: stopped for 3 months (6 if irregular).",
    "Low FSH and LH: hypothalamic or pituitary. High FSH: ovarian failure. High prolactin: check medicines, TSH and pituitary.",
    "PCOS is the commonest ovarian cause: irregular cycles, hyperandrogenism, polycystic ovaries.",
    "Low oestrogen threatens bone; protect it.",
  ],
  mechanism: [
    {
      id: "axis",
      kind: "trigger",
      label: "Hypothalamus, pituitary, ovary, endometrium and open outflow make a period",
      why: {
        beginner: "Each link in a chain from brain to womb has to work for a period to happen.",
        student: "Pulsatile GnRH, FSH and LH, ovarian oestradiol and progesterone, a responsive endometrium and a patent cervix and vagina are all required; a break at any level stops menstruation.",
      },
      claims: ["GYP-AMN-010"],
    },
    {
      id: "preg",
      kind: "process",
      label: "Pregnancy maintains the corpus luteum through hCG",
      from: [{ id: "axis", verb: "is interrupted when", type: "causes" }],
      why: {
        beginner: "In pregnancy the hormones keep the womb lining in place, so there is no period.",
        student: "Human chorionic gonadotrophin (hCG) from the trophoblast rescues the corpus luteum and progesterone stays high. The commonest cause of secondary amenorrhoea.",
      },
      claims: ["GYP-AMN-010"],
    },
    {
      id: "hypo",
      kind: "process",
      label: "Energy deficit or stress suppresses GnRH pulses",
      from: [{ id: "axis", verb: "is switched off at the top when", type: "causes" }],
      predict: "Why would FSH and LH be low rather than high in an athlete with no periods?",
      why: {
        beginner: "Too little food for the amount of exercise, weight loss or severe stress tell the brain to stop the cycle.",
        student: "Low energy availability, eating disorders, weight loss and psychological stress reduce GnRH pulsatility; FSH, LH and oestradiol are all low (hypogonadotrophic hypogonadism).",
      },
      claims: ["GYP-AMN-010"],
    },
    {
      id: "pit",
      kind: "process",
      label: "Raised prolactin or pituitary disease inhibits gonadotrophins",
      from: [{ id: "axis", verb: "is blocked when", type: "causes" }],
      why: {
        beginner: "A small growth in the pituitary gland or some medicines raise a hormone that turns off the cycle.",
        student: "Prolactinoma, dopamine-blocking medicines (antipsychotics, metoclopramide) and hypothyroidism raise prolactin, which suppresses GnRH. Pituitary tumours, apoplexy or postpartum necrosis (Sheehan syndrome) reduce gonadotrophin output.",
      },
      claims: ["GYP-AMN-010"],
    },
    {
      id: "ovary",
      kind: "process",
      label: "Ovary fails to ovulate (PCOS) or runs out of follicles (POI)",
      from: [{ id: "axis", verb: "fails at the ovary when", type: "causes" }],
      why: {
        beginner: "The ovaries may not release eggs regularly, or may stop working early.",
        student: "In PCOS, high LH and insulin drive ovarian androgen production and follicles arrest without ovulating. In POI (before 40), follicles are depleted, oestradiol is low and FSH rises from lost negative feedback. Turner syndrome is a cause of primary ovarian failure.",
      },
      claims: ["GYP-AMN-010"],
    },
    {
      id: "outflow",
      kind: "process",
      label: "Endometrium scarred or outflow tract absent or blocked",
      from: [{ id: "axis", verb: "fails at the end organ when", type: "causes" }],
      why: {
        beginner: "Sometimes the hormones are normal but the womb lining is scarred or blood has no way out.",
        student: "Intrauterine adhesions after curettage (Asherman syndrome), cervical stenosis, imperforate hymen or transverse vaginal septum (cyclical pain, haematocolpos), Mullerian agenesis, and androgen insensitivity (absent uterus with breast development).",
      },
      claims: ["GYP-AMN-010"],
    },
    {
      id: "clues",
      kind: "sign",
      label: "Low BMI, galactorrhoea, hirsutism or absent secondary sexual characteristics",
      from: [
        { id: "hypo", verb: "shows as", type: "reveals" },
        { id: "pit", verb: "shows as", type: "reveals" },
        { id: "ovary", verb: "shows as", type: "reveals" },
      ],
      why: "Low body mass index points to the hypothalamus; nipple discharge, headache or visual field loss to the pituitary; hirsutism, acne and acanthosis nigricans to PCOS; short stature and absent breast development to Turner syndrome; hot flushes to POI.",
      claims: ["GYP-AMN-010"],
    },
    {
      id: "hormones",
      kind: "lab",
      label: "hCG, FSH, LH, oestradiol, prolactin, TSH and testosterone pattern",
      from: [{ id: "axis", verb: "is localised by", type: "reveals" }],
      why: {
        beginner: "Blood tests show which link in the chain has broken.",
        student: "Positive hCG: pregnancy. Low FSH and LH with low oestradiol: hypothalamic or pituitary. High FSH: ovarian insufficiency. Raised prolactin: medicines, hypothyroidism or prolactinoma. Raised testosterone with LH higher than FSH: PCOS. Normal hormones: think outflow.",
      },
      claims: ["GYP-AMN-001"],
    },
    {
      id: "bone",
      kind: "complication",
      label: "Bone loss, infertility and endometrial hyperplasia",
      from: [
        { id: "hypo", verb: "with low oestrogen causes", type: "risk" },
        { id: "ovary", verb: "can cause", type: "risk" },
      ],
      why: "Low oestrogen reduces bone mineral density and raises cardiovascular risk; anovulation causes subfertility; in PCOS, unopposed oestrogen without regular withdrawal bleeds risks endometrial hyperplasia.",
      claims: ["GYP-AMN-010"],
    },
  ],
  mindMap: [
    { label: "Physiological", items: ["Pregnancy", "Breastfeeding", "Menopause", "Hormonal contraception"] },
    { label: "Hypothalamic", items: ["Low energy availability", "Eating disorder", "Weight loss", "Stress", "Kallmann syndrome"] },
    { label: "Pituitary and endocrine", items: ["Prolactinoma", "Dopamine-blocking medicines", "Hypothyroidism", "Sheehan syndrome", "Cushing syndrome"] },
    { label: "Ovarian", items: ["Polycystic ovary syndrome", "Premature ovarian insufficiency", "Turner syndrome", "After chemotherapy or radiotherapy"] },
    { label: "Uterine and outflow", items: ["Asherman syndrome", "Imperforate hymen", "Transverse vaginal septum", "Mullerian agenesis", "Androgen insensitivity"] },
    { label: "Red flags", items: ["Headache or visual field loss", "Very low BMI or eating disorder", "Cyclical pelvic pain without bleeding", "No secondary sexual characteristics", "Virilisation"] },
    { label: "Key tests", items: ["Pregnancy test", "FSH, LH, oestradiol", "Prolactin", "TSH", "Testosterone", "Pelvic ultrasound", "Karyotype in primary amenorrhoea"] },
  ],
  presentation: {
    symptoms: [
      { text: "No periods by 15, or no breast development by 13", node: "ovary", presents: ["delayed-precocious-puberty"] },
      { text: "Periods stopped; possible pregnancy, breastfeeding or contraception", node: "preg" },
      { text: "Weight loss, heavy exercise, restricted eating or stress", node: "hypo", presents: ["weight-loss", "abnormal-eating-or-exercising-behaviour"] },
      { text: "Milky nipple discharge, headache or problems with vision", node: "pit", presents: ["nipple-discharge", "headache", "vision-change-loss-acute-and-gradual"] },
      { text: "Excess hair, acne, weight gain, difficulty conceiving", node: "ovary", presents: ["excess-hair", "infertility-subfertility-presentation"] },
      { text: "Hot flushes and night sweats in a young woman", node: "ovary", presents: ["menopause-perimenopause-presentation"] },
      { text: "Monthly lower abdominal pain without bleeding", node: "outflow", presents: ["pelvic-pain"] },
    ],
    signs: [
      { text: "Low BMI, lanugo hair, bradycardia (eating disorder)", node: "clues" },
      { text: "Hirsutism, acne, acanthosis nigricans", node: "clues" },
      { text: "Bitemporal hemianopia; galactorrhoea", node: "clues" },
      { text: "Short stature, webbed neck, absent breast development", node: "clues" },
      { text: "Bulging bluish membrane at the introitus (imperforate hymen)", node: "outflow" },
    ],
    labs: [
      { text: "Positive pregnancy test", node: "hormones", claims: ["GYP-AMN-020"] },
      { text: "Low FSH, LH and oestradiol", node: "hormones", claims: ["GYP-AMN-001"] },
      { text: "Raised FSH on repeated samples", node: "hormones", claims: ["GYP-AMN-020"] },
      { text: "Raised prolactin; raised testosterone", node: "hormones", claims: ["GYP-AMN-001"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Pregnancy test",
        shows: {
          beginner: "Pregnancy is the commonest reason for periods to stop.",
          student: "Do it first in every case of secondary amenorrhoea, even if the history makes pregnancy seem unlikely.",
        },
        node: "preg",
        claims: ["GYP-AMN-020"],
      },
      { test: "FSH, LH, oestradiol, prolactin, TSH and free T4, testosterone", shows: "Localises the level of the problem: hypothalamic, pituitary, thyroid, ovarian or end organ.", node: "hormones", claims: ["GYP-AMN-001"] },
      { test: "Height, weight and BMI, blood pressure, visual fields, signs of androgen excess, pubertal staging", shows: "Clinical clues to the level and the cause.", node: "clues", claims: ["GYP-AMN-001", "GYP-AMN-020"] },
    ],
    confirmatory: [
      { test: "Pelvic ultrasound", shows: "Presence of a uterus; polycystic ovarian morphology; haematocolpos; endometrial thickness.", node: "outflow", claims: ["GYP-AMN-001"] },
      { test: "Repeat FSH weeks later if raised; MRI pituitary if prolactin is high without another explanation", shows: "Confirms ovarian insufficiency; identifies a pituitary adenoma.", node: "pit", claims: ["GYP-AMN-020"] },
    ],
    definitive: [
      { test: "Karyotype in primary amenorrhoea or POI; DEXA bone density scan in prolonged hypo-oestrogenism", shows: "Turner syndrome (45,X) or androgen insensitivity (46,XY); degree of bone loss.", node: "bone", claims: ["GYP-AMN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Positive pregnancy test: confirm viability and location and discuss options", claims: ["GYP-AMN-020"] },
      { action: "Headache with visual field loss, or features of pituitary apoplexy: urgent endocrine and neurosurgical assessment", claims: ["GYP-AMN-020"] },
      { action: "Very low BMI with bradycardia, hypotension or electrolyte disturbance: urgent eating disorder and medical risk assessment", claims: ["GYP-AMN-020"] },
    ],
    firstLine: [
      { action: "Functional hypothalamic amenorrhoea: restore energy balance (more food, less training), address stress, dietitian and eating disorder support", claims: ["GYP-AMN-001"] },
      { action: "PCOS: weight loss if overweight; combined hormonal contraception or cyclical progestogen to protect the endometrium; treat hirsutism", claims: ["GYP-AMN-020"] },
      { action: "Hyperprolactinaemia: stop the causative medicine if safe, treat hypothyroidism; prolactinoma: dopamine agonist such as cabergoline", claims: ["GYP-AMN-020"] },
    ],
    definitive: [
      { action: "POI: hormone replacement until the usual age of the menopause, for symptoms and bone and cardiovascular protection; fertility counselling", claims: ["GYP-AMN-020"] },
      { action: "Outflow obstruction: surgical correction (for example incision of an imperforate hymen); Asherman syndrome: hysteroscopic adhesiolysis", claims: ["GYP-AMN-020"] },
    ],
    escalation: [
      { action: "Primary amenorrhoea, suspected POI, pituitary tumour or complex PCOS: refer to gynaecology, reproductive medicine or endocrinology; adolescent services for delayed puberty", claims: ["GYP-AMN-001"] },
    ],
  },
  reasoning: [
    { answer: "Pulsatile GnRH drives FSH and LH, the ovary makes oestradiol and progesterone, the endometrium grows and sheds, and blood leaves through a patent outflow tract." },
    { answer: "Pregnancy, hypothalamic suppression, raised prolactin or pituitary disease, ovarian dysfunction or failure, or end-organ and outflow problems break that chain." },
    { answer: "No periods, subfertility, low oestrogen with bone loss, or unopposed oestrogen with endometrial hyperplasia; cyclical pain if outflow is blocked." },
    { answer: "Primary or secondary; weight, exercise and eating; galactorrhoea, headache and vision; hyperandrogenism; menopausal symptoms; medicines; pubertal development." },
    { answer: "Most likely: pregnancy, PCOS, hypothalamic amenorrhoea, hyperprolactinaemia. Dangerous or important: pituitary tumour, eating disorder, POI. Primary: Turner syndrome, outflow anomalies, androgen insensitivity." },
    { answer: "Visual field loss or headache, very low BMI or medical instability, cyclical pain without bleeding, virilisation, absent secondary sexual characteristics." },
    { answer: "Exclude pregnancy, localise with hormones and ultrasound, treat the cause, and replace oestrogen or protect the endometrium as needed." },
    { answer: "A positive pregnancy test, raised prolactin with a pituitary lesion, raised FSH meaning POI, or an anatomical cause each send management in a different direction." },
  ],
  twist: {
    change: "The same student's blood tests show a markedly raised FSH on two samples weeks apart and low oestradiol. She mentions hot flushes.",
    consequence: "This is premature ovarian insufficiency rather than hypothalamic amenorrhoea. She needs a karyotype, specialist referral, hormone replacement until the usual age of the menopause, bone protection and sensitive discussion of fertility.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why heavy training with low food intake stops periods.",
      prompt: "Where in the reproductive axis does energy deficit act?",
      keyPoints: ["Low energy availability", "Reduced GnRH pulsatility", "Low FSH and LH", "Low oestradiol and no follicle development", "No endometrial growth or ovulation"],
      model: "Energy deficit lowers signals such as leptin that permit GnRH pulsatility. Fewer GnRH pulses mean low FSH and LH, so follicles do not mature, oestradiol stays low, ovulation does not happen and the endometrium is not built up. The result is hypogonadotrophic amenorrhoea with a risk to bone.",
      rule: "Not enough fuel: the hypothalamus switches the cycle off.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old woman has 8 months of amenorrhoea, milky nipple discharge and headaches. She bumps into door frames. Pregnancy test is negative.",
      prompt: "What is the most dangerous likely cause?",
      keyPoints: ["Secondary amenorrhoea", "Galactorrhoea", "Headache", "Bitemporal field loss", "Pituitary macroadenoma, often a prolactinoma"],
      model: "A pituitary macroadenoma, most likely a prolactinoma, compressing the optic chiasm. Check prolactin and other pituitary hormones, formal visual fields and MRI pituitary, and refer urgently to endocrinology.",
      answerLabel: "Pituitary macroadenoma",
      rule: "Amenorrhoea plus galactorrhoea plus field loss: pituitary tumour.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 34-year-old woman has had no periods for 6 months, with hot flushes and night sweats. Pregnancy test negative. FSH is markedly raised on two samples, oestradiol low, prolactin and TSH normal.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Premature ovarian insufficiency", why: "Correct. Raised FSH with low oestradiol under 40 means ovarian failure." },
        { text: "Functional hypothalamic amenorrhoea", why: "That causes low, not high, FSH.", errorType: "mechanism" },
        { text: "Polycystic ovary syndrome", why: "FSH is usually normal, with raised LH and androgens.", errorType: "discrimination" },
        { text: "Prolactinoma", why: "Prolactin is normal.", errorType: "reading" },
        { text: "Asherman syndrome", why: "Hormones are normal in an end-organ cause.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Loss of ovarian negative feedback raises FSH; under 40 this is premature ovarian insufficiency.",
      rule: "High FSH, young woman: the ovary has failed.",
    },
    q4: {
      kind: "investigation",
      stem: "A 27-year-old woman has had no period for 4 months after previously regular cycles. She uses condoms.",
      lead: "What is the first investigation?",
      options: [
        { text: "Pregnancy test", why: "Correct. Pregnancy is the commonest cause of secondary amenorrhoea." },
        { text: "Serum prolactin", why: "Part of the work-up, after pregnancy is excluded.", errorType: "sequencing" },
        { text: "Pelvic ultrasound", why: "Not before a pregnancy test.", errorType: "sequencing" },
        { text: "MRI pituitary", why: "Only if prolactin is raised or there are pituitary features.", errorType: "sequencing" },
        { text: "Karyotype", why: "For primary amenorrhoea or POI.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Contraception reduces but does not remove the chance of pregnancy; test first.",
      rule: "No period: pregnancy test before anything else.",
    },
    q5: {
      kind: "management",
      stem: "A 28-year-old woman with secondary amenorrhoea and galactorrhoea has a raised prolactin, normal TSH, takes no medicines, and MRI shows a pituitary microadenoma. Visual fields are normal.",
      lead: "What is the most appropriate first treatment?",
      options: [
        { text: "Dopamine agonist such as cabergoline", why: "Correct. Medical treatment shrinks prolactinomas and restores cycles in most." },
        { text: "Transsphenoidal surgery", why: "Reserved for intolerance or resistance to medical treatment, or specific complications.", errorType: "sequencing" },
        { text: "Combined oral contraceptive", why: "Replaces oestrogen but does not treat the tumour.", errorType: "application" },
        { text: "Pituitary radiotherapy", why: "Not first line for a microprolactinoma.", errorType: "sequencing" },
        { text: "Metoclopramide", why: "A dopamine antagonist; it would raise prolactin further.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Dopamine inhibits prolactin secretion; a dopamine agonist lowers prolactin and usually shrinks the adenoma.",
      rule: "Prolactinoma: medicine before the knife.",
    },
  },
  levels: {
    "Hypothalamus, pituitary, ovary, endometrium and open outflow make a period": { beginner: "A chain from brain to womb" },
    "Pregnancy maintains the corpus luteum through hCG": { beginner: "Pregnancy stops periods" },
    "Energy deficit or stress suppresses GnRH pulses": { beginner: "Not enough food or too much stress" },
    "Raised prolactin or pituitary disease inhibits gonadotrophins": { beginner: "A pituitary problem" },
    "Ovary fails to ovulate (PCOS) or runs out of follicles (POI)": { beginner: "The ovaries are not working normally" },
    "Endometrium scarred or outflow tract absent or blocked": { beginner: "The womb or passage is blocked" },
    "Low BMI, galactorrhoea, hirsutism or absent secondary sexual characteristics": { beginner: "Clues on examination" },
    "hCG, FSH, LH, oestradiol, prolactin, TSH and testosterone pattern": { beginner: "Blood tests find the broken link" },
    "Bone loss, infertility and endometrial hyperplasia": { beginner: "Weak bones and other risks" },
  },
  enquiry: {
    opening: "Two athletes can train equally hard; one keeps regular periods and the other loses them.",
    questions: [
      {
        question: "Why are some people more susceptible to functional hypothalamic amenorrhoea than others?",
        status: "emerging",
        answer: {
          beginner: "The brain's sensitivity to energy shortage and stress seems to vary, partly by inheritance.",
          student: "Low energy availability is the main driver, but stress responses (cortisol) and genetic variants in genes controlling GnRH neurone development have been reported more often in affected women.",
          advanced: "Variants in genes linked to congenital hypogonadotrophic hypogonadism have been found in some women with functional amenorrhoea, suggesting a spectrum of axis resilience; how much this explains in the general population is not known.",
        },
        discriminate: "Does a measure of axis reserve predict amenorrhoea under a standard energy deficit, independently of psychological stress?",
        limits: "Energy availability is hard to measure outside research settings, and genetic studies are small.",
        claims: ["GYP-AMN-010"],
      },
    ],
  },
  sources: [S.cksAmenorrhoea, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYP-AMN-010", text: "Hypothalamic-pituitary-ovarian axis and menstruation; definitions of primary and secondary amenorrhoea; mechanisms of amenorrhoea in pregnancy, functional hypothalamic suppression, hyperprolactinaemia and pituitary disease, PCOS, premature ovarian insufficiency, Turner syndrome, outflow tract anomalies, Asherman syndrome and androgen insensitivity; clinical clues; bone loss and endometrial consequences; susceptibility to hypothalamic amenorrhoea. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYP-AMN-001", text: "Primary amenorrhoea: no menstruation by 15 or 16 with normal secondary sexual characteristics, or by 13 or 14 without them. Secondary: cessation for 3 cycles or 6 or more months. Common secondary causes: PCOS, functional hypothalamic amenorrhoea, premature ovarian insufficiency, hyperprolactinaemia. Primary care tests: ultrasound, prolactin, TSH, FSH and LH, oestradiol, total testosterone if androgen excess. Refer all primary amenorrhoea. Secondary: gynaecology for raised FSH and LH under 40, recent uterine or cervical surgery or severe pelvic infection, infertility, or unclear or complicated PCOS; endocrinology for hyperprolactinaemia, low FSH and LH, testosterone not explained by PCOS, or features of Cushing syndrome or late-onset CAH. PCOS, hypothyroidism, menopause and pregnancy are managed in primary care; weight loss, exercise or stress amenorrhoea after endocrine exclusion of pituitary causes; suspected eating disorder needs prompt referral to an eating disorder service.", source: "nice-cks-amenorrhoea", locator: "Summary", review: "unreviewed" },
    { id: "GYP-AMN-020", text: "Pregnancy test first; repeat FSH; MRI pituitary for unexplained hyperprolactinaemia; karyotype; DEXA; urgent assessment for visual field loss or medical instability; treatment of POI, prolactinoma and outflow obstruction. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
