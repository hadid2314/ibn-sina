import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Delayed and precocious puberty: how the hypothalamic-pituitary-gonadal axis switches on, and how to separate
 * constitutional delay, hypogonadism, central (gonadotrophin-dependent) and peripheral (gonadotrophin-independent)
 * early puberty. Teaching draft, not clinically reviewed. Investigation and management points come from general UK
 * teaching and have not yet been checked against UK guidance.
 */
export const delayedPrecociousPuberty: TopicPage = {
  slug: "delayed-precocious-puberty",
  vignette: {
    text:
      "A 14-year-old boy is brought by his mother because he is the shortest in his class and has no pubic hair. He is well, eats normally and plays football. His father says he 'shot up late' and kept growing after leaving school. Height is on a low centile but parallel to it for years; testes feel small. He has a normal sense of smell and no headaches.",
    question: "What is the most likely cause, and what is the first step?",
    reveal:
      "Constitutional delay of growth and puberty: the gonadotrophin-releasing hormone pulse generator is simply switching on late. A family history of late development, steady growth along a centile and a normal examination support it. The first steps are an accurate growth and pubertal assessment plotted on a chart, a bone age (delayed bone age means growth potential remains), and simple bloods to exclude chronic disease, hypothyroidism and hypogonadism. A normal sense of smell makes Kallmann syndrome less likely.",
  },
  summary: {
    beginner:
      "Puberty starts when a part of the brain begins sending hormone pulses that tell the testes or ovaries to make sex hormones. If this happens much later than usual, puberty is delayed; if it happens much earlier, puberty is early (precocious). Most late starters are healthy and simply late, like a parent was; early puberty in a young girl is also usually harmless, but early puberty in a boy more often has a cause that needs finding.",
    student:
      "Delayed puberty is no signs of puberty by about 13 years in girls or 14 years in boys. Causes: constitutional delay (commonest, especially in boys), functional hypogonadotrophic hypogonadism from chronic illness, undernutrition, excessive exercise or hypothyroidism, permanent hypogonadotrophic hypogonadism (Kallmann syndrome, pituitary tumours) and hypergonadotrophic hypogonadism (Turner syndrome, Klinefelter syndrome, gonadal damage). Precocious puberty is signs before about 8 years in girls or 9 years in boys: central (gonadotrophin-dependent, GnRH-driven, often idiopathic in girls but needing brain imaging, especially in boys) or peripheral (gonadotrophin-independent: congenital adrenal hyperplasia (CAH), adrenal or gonadal tumours, McCune-Albright syndrome, exogenous sex steroids). Luteinising hormone (LH), follicle-stimulating hormone (FSH), sex steroids and bone age are the core tests.",
    advanced:
      "Basal gonadotrophins overlap between constitutional delay and permanent hypogonadotrophic hypogonadism, so the distinction is often made only by watching for spontaneous progression over time. In precocious puberty, isolated breast development (premature thelarche) or isolated pubic hair from adrenal androgens (premature adrenarche) can be benign variants that do not progress; the tempo of change and bone age advancement matter more than a single finding. Consonance matters: testicular enlargement points to a central cause, whereas virilisation with small testes points to an adrenal or exogenous androgen source.",
  },
  normal: {
    beginner: "A brain clock starts sending hormone pulses, which wake up the testes or ovaries; their hormones then drive body changes and a growth spurt.",
    student:
      "Pulsatile GnRH from the hypothalamus drives LH and FSH from the anterior pituitary, which stimulate gonadal sex steroid production and gametogenesis. The first sign is usually breast budding in girls and testicular enlargement (to about 4 mL) in boys. Sex steroids cause the growth spurt and then fuse the growth plates.",
    advanced: "Kisspeptin signalling and metabolic cues such as leptin help to time GnRH pulse generator reactivation; adrenarche (adrenal androgen production) is a separate process that can occur independently of gonadarche.",
  },
  keyPoints: [
    "Delayed: no signs by about 13 (girls) or 14 (boys). Precocious: signs before about 8 (girls) or 9 (boys).",
    "Constitutional delay is the commonest cause of delayed puberty, especially in boys with a family history.",
    "Precocious puberty in a boy, or rapid progression in a young girl, needs a cause found, including brain imaging.",
    "Testicular volume separates central (enlarged testes) from peripheral (small testes) causes in boys.",
    "LH, FSH, sex steroids and bone age are the core tests; anosmia suggests Kallmann syndrome.",
  ],
  mechanism: [
    {
      id: "axis",
      kind: "trigger",
      label: "Hypothalamic GnRH pulses switch on the gonadal axis",
      why: {
        beginner: "Puberty starts when the brain begins sending regular hormone pulses to the pituitary gland.",
        student: "Pulsatile GnRH drives LH and FSH, which stimulate the gonads to make oestradiol or testosterone. Timing depends on genes, nutrition and general health.",
      },
      claims: ["EDP-PUB-010"],
    },
    {
      id: "late",
      kind: "process",
      label: "Pulse generator starts late or is suppressed (constitutional delay, chronic illness)",
      from: [{ id: "axis", verb: "is delayed when", type: "causes" }],
      predict: "Why does a boy with constitutional delay often reach a normal adult height?",
      why: {
        beginner: "The brain clock is simply late, or illness, low weight or heavy training holds it back.",
        student: "Constitutional delay is a normal variant, often familial. Functional suppression occurs with chronic disease (coeliac disease, inflammatory bowel disease, cystic fibrosis), undernutrition, eating disorders, excessive exercise and hypothyroidism.",
      },
      claims: ["EDP-PUB-010"],
    },
    {
      id: "hypo",
      kind: "process",
      label: "Pituitary or gonad cannot respond (hypogonadotrophic or hypergonadotrophic hypogonadism)",
      from: [{ id: "axis", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Either the pituitary cannot send the signal, or the testes or ovaries cannot answer it.",
        student: "Low LH and FSH: Kallmann syndrome (GnRH deficiency with anosmia), pituitary tumours such as craniopharyngioma, hypopituitarism. High LH and FSH (gonadal failure): Turner syndrome, Klinefelter syndrome, chemotherapy or radiotherapy, gonadal damage.",
      },
      claims: ["EDP-PUB-010"],
    },
    {
      id: "central",
      kind: "process",
      label: "Pulse generator switches on early (central precocious puberty)",
      from: [{ id: "axis", verb: "starts too early in", type: "causes" }],
      why: {
        beginner: "The brain clock starts too soon, so normal puberty happens at a young age.",
        student: "Gonadotrophin-dependent. Often idiopathic in girls; in boys more often due to a lesion such as a hypothalamic hamartoma, tumour, hydrocephalus or previous cranial irradiation.",
      },
      claims: ["EDP-PUB-010"],
    },
    {
      id: "periph",
      kind: "process",
      label: "Sex steroids made outside the axis (peripheral precocious puberty)",
      from: [{ id: "axis", verb: "is bypassed when", type: "causes" }],
      why: {
        beginner: "Sex hormones come from somewhere other than the normal brain signal, such as the adrenal glands, a tumour or a cream.",
        student: "Gonadotrophin-independent: CAH, adrenal tumours, gonadal tumours, human chorionic gonadotrophin-secreting tumours, McCune-Albright syndrome, exogenous testosterone or oestrogen. Gonadotrophins are suppressed.",
      },
      claims: ["EDP-PUB-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Pubertal stage and testicular volume out of step with age",
      from: [
        { id: "late", verb: "shows as", type: "reveals" },
        { id: "central", verb: "shows as", type: "reveals" },
      ],
      why: {
        beginner: "The doctor checks body changes and, in boys, the size of the testes.",
        student: "Tanner staging. In boys, enlarged testes with early puberty suggest a central cause; small testes with virilisation suggest an adrenal or exogenous source. Height velocity and growth chart pattern matter.",
      },
      claims: ["EDP-PUB-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "LH, FSH, sex steroids and bone age",
      from: [
        { id: "hypo", verb: "is sorted by", type: "reveals" },
        { id: "periph", verb: "is sorted by", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests show where the problem is, and a hand X-ray shows how mature the bones are.",
        student: "High LH and FSH with low sex steroids: gonadal failure (karyotype). Low or normal gonadotrophins: constitutional delay, functional or permanent hypogonadotrophic hypogonadism. Suppressed gonadotrophins with high sex steroids: peripheral precocity. Bone age is delayed in constitutional delay and advanced in precocity.",
      },
      claims: ["EDP-PUB-020"],
    },
    {
      id: "height",
      kind: "complication",
      label: "Short adult height, low bone density and psychological distress",
      from: [
        { id: "central", verb: "can lead to", type: "risk" },
        { id: "hypo", verb: "can lead to", type: "risk" },
      ],
      why: {
        beginner: "Starting too early can stop growth early; starting too late or not at all can weaken bones and upset a young person.",
        student: "Early sex steroid exposure fuses growth plates early, reducing final height. Untreated hypogonadism reduces bone mineral density and fertility. Both cause teasing, low self-esteem and distress.",
      },
      claims: ["EDP-PUB-010"],
    },
    {
      id: "tumour",
      kind: "complication",
      label: "Missed intracranial or adrenal tumour",
      from: [
        { id: "central", verb: "may hide", type: "risk" },
        { id: "periph", verb: "may hide", type: "risk" },
      ],
      why: "A hypothalamic or pituitary lesion can present with early or absent puberty, headache, visual field loss or other pituitary deficits; an adrenal tumour can present with rapid virilisation.",
      claims: ["EDP-PUB-010"],
    },
  ],
  mindMap: [
    { label: "Delayed: functional or variant", items: ["Constitutional delay", "Chronic illness (coeliac, IBD, cystic fibrosis)", "Undernutrition or eating disorder", "Excessive exercise", "Hypothyroidism"] },
    { label: "Delayed: permanent", items: ["Kallmann syndrome", "Pituitary tumour or hypopituitarism", "Turner syndrome", "Klinefelter syndrome", "Gonadal damage"] },
    { label: "Precocious: central", items: ["Idiopathic (mostly girls)", "Hypothalamic hamartoma", "Brain tumour", "Hydrocephalus", "Cranial irradiation"] },
    { label: "Precocious: peripheral", items: ["Congenital adrenal hyperplasia", "Adrenal or gonadal tumour", "McCune-Albright syndrome", "Exogenous sex steroids"] },
    { label: "Benign variants", items: ["Premature thelarche", "Premature adrenarche"] },
    { label: "Red flags", items: ["Precocity in a boy", "Rapid progression", "Headache or visual loss", "Anosmia", "Neurological signs", "Rapid virilisation"] },
    { label: "Key tests", items: ["Growth chart and Tanner staging", "LH, FSH, sex steroids", "Bone age", "Thyroid function", "Karyotype", "MRI brain", "Pelvic ultrasound"] },
  ],
  presentation: {
    symptoms: [
      { text: "No breast development, periods or pubic hair at the expected age; short compared with peers", node: "late", presents: ["amenorrhoea"] },
      { text: "Family history of late puberty", node: "late" },
      { text: "Weight loss, diarrhoea, poor appetite or intense training", node: "late", presents: ["weight-loss", "abnormal-eating-or-exercising-behaviour"] },
      { text: "Poor or absent sense of smell", node: "hypo", presents: ["anosmia"] },
      { text: "Breast development, pubic hair or a growth spurt in a young child", node: "central" },
      { text: "Headache, visual change or vomiting", node: "tumour", presents: ["headache", "vision-change-loss-acute-and-gradual"] },
    ],
    signs: [
      { text: "Tanner stage behind or ahead of age; height velocity and centile pattern on the growth chart", node: "signs", claims: ["EDP-PUB-010"] },
      { text: "Testicular volume: enlarged (central) or small despite virilisation (peripheral)", node: "signs" },
      { text: "Short stature, wide-spaced nipples, webbed neck (Turner syndrome); tall with small testes (Klinefelter syndrome)", node: "hypo" },
      { text: "Café-au-lait patches with irregular borders (McCune-Albright syndrome); clitoromegaly or rapid virilisation", node: "periph" },
      { text: "Visual field defect or other neurological signs", node: "tumour" },
    ],
    labs: [
      { text: "LH and FSH high (gonadal failure), low or normal (central or functional) or suppressed (peripheral)", node: "labs", claims: ["EDP-PUB-020"] },
      { text: "Bone age delayed (constitutional delay) or advanced (precocity)", node: "labs", claims: ["EDP-PUB-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Accurate height, weight, Tanner stage and testicular volume plotted on a growth chart, with parents' heights",
        shows: {
          beginner: "Shows whether growth and development are truly out of step and how quickly they are changing.",
          student: "Growth along a centile with a family history suggests constitutional delay; crossing centiles suggests illness or a hormone problem.",
        },
        node: "signs",
        claims: ["EDP-PUB-020"],
      },
      { test: "Bloods: full blood count, renal and liver function, coeliac serology, inflammatory markers, thyroid function, prolactin", shows: "Chronic illness, hypothyroidism and hyperprolactinaemia that suppress the axis.", node: "late", claims: ["EDP-PUB-020"] },
      { test: "LH, FSH, oestradiol or testosterone, and bone age (left hand and wrist radiograph)", shows: "Locates the level of the problem and the remaining growth potential.", node: "labs", claims: ["EDP-PUB-020"] },
    ],
    confirmatory: [
      { test: "Karyotype when gonadotrophins are raised, or in a short girl with delayed puberty", shows: "Turner syndrome (45,X and variants) or Klinefelter syndrome (47,XXY).", node: "hypo", claims: ["EDP-PUB-020"] },
      { test: "GnRH stimulation test (specialist), adrenal androgens and 17-hydroxyprogesterone", shows: "Confirms central activation; points to CAH or an adrenal source in peripheral precocity.", node: "periph", claims: ["EDP-PUB-020"] },
      { test: "Pelvic ultrasound in girls; testicular or adrenal imaging when a tumour is suspected", shows: "Uterine and ovarian maturity; gonadal or adrenal masses.", node: "periph", claims: ["EDP-PUB-020"] },
    ],
    definitive: [
      { test: "MRI of the brain and pituitary", shows: "Hypothalamic hamartoma, tumour or other lesion in central precocity (especially boys and young girls) and in hypogonadotrophic hypogonadism.", node: "tumour", claims: ["EDP-PUB-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Urgent assessment and imaging for headache, visual loss, neurological signs or rapid virilisation", claims: ["EDP-PUB-020"] },
    ],
    firstLine: [
      { action: "Constitutional delay: explanation and reassurance with growth monitoring; a short course of low-dose sex steroid can be offered by a specialist when distress is significant", claims: ["EDP-PUB-020"] },
      { action: "Treat any underlying chronic illness, nutritional deficit or hypothyroidism", claims: ["EDP-PUB-020"] },
    ],
    definitive: [
      { action: "Permanent hypogonadism: specialist-led induction of puberty with gradually increasing sex steroids, then long-term replacement; fertility advice", claims: ["EDP-PUB-020"] },
      { action: "Progressive central precocious puberty: GnRH agonist to pause puberty, under a paediatric endocrinologist", claims: ["EDP-PUB-020"] },
      { action: "Peripheral precocity: treat the source (for example CAH treatment, tumour removal, stopping exogenous hormones)", claims: ["EDP-PUB-020"] },
    ],
    escalation: [
      { action: "Refer to paediatric endocrinology for any precocity in a boy, rapid or progressive precocity in a girl, raised gonadotrophins or suspected permanent hypogonadism; neurosurgery or oncology for a lesion", claims: ["EDP-PUB-020"] },
    ],
  },
  reasoning: [
    { answer: "Pulsatile hypothalamic GnRH drives LH and FSH, which drive gonadal sex steroids, body changes and the growth spurt." },
    { answer: "The pulse generator starts late, is suppressed, cannot be answered by the gonads, starts early, or is bypassed by sex steroids from elsewhere." },
    { answer: "Short adult height, low bone density, infertility and psychological distress; a hidden brain or adrenal tumour." },
    { answer: "Absent or early breast development, pubic hair, periods or testicular growth, with the growth pattern and family history." },
    { answer: "Delayed: constitutional delay, then chronic illness and undernutrition, then hypothyroidism, Turner, Klinefelter and Kallmann syndromes, pituitary tumour. Precocious: idiopathic central (girls), benign variants, then brain lesions, CAH, adrenal and gonadal tumours, McCune-Albright syndrome." },
    { answer: "Precocity in a boy, rapid progression, headache, visual loss, neurological signs, anosmia and rapid virilisation." },
    { answer: "Find the level (hypothalamus, pituitary, gonad or outside the axis) from gonadotrophins and sex steroids, then treat the cause or replace or pause the hormones." },
    { answer: "Raised gonadotrophins lead to a karyotype; a central cause in a boy leads to MRI; suppressed gonadotrophins with virilisation lead to adrenal and gonadal tests." },
  ],
  twist: {
    change: "The boy has never been able to smell his mother's cooking and his testes have not changed at all by 16 years.",
    consequence: "Kallmann syndrome (hypogonadotrophic hypogonadism with anosmia) becomes likely. He needs specialist referral, pituitary imaging and induction of puberty with sex steroids rather than watchful waiting.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a child with early puberty may end up shorter as an adult than expected.",
      prompt: "What do sex steroids do to the growth plates?",
      keyPoints: ["Sex steroids drive the growth spurt", "Oestrogen also matures and fuses the growth plates", "Early exposure starts the spurt early", "Growth plates close early", "Less total growing time, so shorter final height"],
      model: "Sex steroids, mainly through oestrogen in both sexes, cause the pubertal growth spurt and also mature the growth plates until they fuse. Starting this early makes the child tall for age at first but closes the plates sooner, so total growing time and final height are reduced.",
      rule: "Tall child, short adult.",
    },
    q2: {
      kind: "recognition",
      stem: "A 6-year-old boy has pubic hair, acne and a rapid growth spurt over 6 months. He has had morning headaches. Both testes are enlarged.",
      prompt: "What is the most important cause to exclude?",
      keyPoints: ["Precocious puberty in a boy", "Enlarged testes mean a central cause", "Headaches suggest an intracranial lesion", "Brain imaging needed", "Hypothalamic hamartoma or tumour"],
      model: "Central precocious puberty caused by an intracranial lesion such as a hypothalamic hamartoma or tumour. He needs urgent paediatric endocrinology review and MRI of the brain and pituitary.",
      answerLabel: "Intracranial lesion causing central precocious puberty",
      rule: "Early puberty in a boy: image the brain.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 15-year-old girl has no breast development. She is short with a webbed neck and widely spaced nipples. LH and FSH are high.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Turner syndrome", why: "Correct. Gonadal failure (high gonadotrophins) with short stature and typical features." },
        { text: "Constitutional delay", why: "Gonadotrophins are low or normal, not high.", errorType: "reading" },
        { text: "Kallmann syndrome", why: "Low gonadotrophins and anosmia; not short with dysmorphic features.", errorType: "discrimination" },
        { text: "Anorexia nervosa", why: "Functional suppression lowers gonadotrophins.", errorType: "mechanism" },
        { text: "Prolactinoma", why: "Suppresses gonadotrophins rather than raising them.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "High LH and FSH mean the ovaries are not responding; with short stature and these features Turner syndrome is the diagnosis, confirmed by karyotype.",
      rule: "High LH and FSH, no puberty: gonadal failure.",
    },
    q4: {
      kind: "investigation",
      stem: "A 14-year-old boy is short and has no signs of puberty. He has grown steadily along the 2nd centile and his father was a late developer. Examination is otherwise normal.",
      lead: "Which single investigation best supports the likely diagnosis?",
      options: [
        { text: "Bone age radiograph of the left hand and wrist", why: "Correct. A delayed bone age supports constitutional delay and shows remaining growth potential." },
        { text: "MRI of the pituitary", why: "Not first-line when the story fits constitutional delay and examination is normal.", errorType: "sequencing" },
        { text: "Karyotype", why: "Used when gonadotrophins are high or features suggest a chromosomal cause.", errorType: "application" },
        { text: "GnRH stimulation test", why: "Specialist test; does not reliably separate delay from hypogonadism at this stage.", errorType: "sequencing" },
        { text: "Testicular ultrasound", why: "No mass or asymmetry to investigate.", errorType: "application" },
      ],
      correct: 0,
      explanation: "In constitutional delay the bone age lags behind chronological age, matching height age, and growth continues later than in peers.",
      rule: "Late and steady: check the bone age.",
    },
    q5: {
      kind: "management",
      stem: "A 7-year-old girl has progressive breast development and a growth spurt over 6 months. LH rises after GnRH stimulation and MRI of the brain is normal.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "GnRH agonist under a paediatric endocrinologist", why: "Correct. Progressive idiopathic central precocity: pausing the axis protects height and wellbeing." },
        { text: "Reassure and discharge", why: "Progressive central precocity needs specialist follow-up and usually treatment.", errorType: "threshold" },
        { text: "Oral oestrogen", why: "Would worsen puberty.", errorType: "mechanism" },
        { text: "Hydrocortisone", why: "Treats CAH, a peripheral cause, not central precocity.", errorType: "discrimination" },
        { text: "Surgical exploration of the ovaries", why: "No ovarian mass; the drive is central.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Continuous GnRH agonist stimulation desensitises pituitary GnRH receptors, so LH and FSH fall and puberty pauses.",
      rule: "Central and progressing: pause with GnRH agonist.",
    },
  },
  levels: {
    "Hypothalamic GnRH pulses switch on the gonadal axis": { beginner: "A brain clock starts puberty" },
    "Pulse generator starts late or is suppressed (constitutional delay, chronic illness)": { beginner: "The clock starts late or is held back" },
    "Pituitary or gonad cannot respond (hypogonadotrophic or hypergonadotrophic hypogonadism)": { beginner: "The signal or the answer is missing" },
    "Pulse generator switches on early (central precocious puberty)": { beginner: "The clock starts too early" },
    "Sex steroids made outside the axis (peripheral precocious puberty)": { beginner: "Hormones come from somewhere else" },
    "Pubertal stage and testicular volume out of step with age": { beginner: "Body changes do not match age" },
    "LH, FSH, sex steroids and bone age": { beginner: "Hormone tests and a hand X-ray" },
    "Short adult height, low bone density and psychological distress": { beginner: "Shorter adult height, weak bones, upset" },
    "Missed intracranial or adrenal tumour": { beginner: "A hidden growth can be missed" },
  },
  enquiry: {
    opening: "Across many countries, girls now begin breast development earlier on average than girls did a few generations ago.",
    questions: [
      {
        question: "Why has the average age of puberty onset in girls fallen?",
        status: "debated",
        answer: {
          beginner: "Better nutrition and more body fat probably play a part, and some people think chemicals in the environment might too, but nobody is sure how much each matters.",
          student: "Improved nutrition and rising childhood adiposity are the leading explanations, because fat tissue signals energy reserve (for example via leptin) and is linked with earlier onset. Endocrine-disrupting chemicals are proposed but less certain.",
          advanced: "Breast budding appears to have shifted earlier more than menarche has, which suggests partly separate influences; adiposity can also raise oestrogen through aromatisation and may cause breast tissue that is hard to tell from fat clinically. Measurement methods differ between studies, which complicates comparison over time.",
        },
        discriminate: "Does the shift persist after adjusting for body mass index, and does it involve earlier GnRH activation or only peripheral oestrogen effects?",
        limits: "Evidence is largely observational and cross-sectional, with differing definitions of onset.",
        claims: ["EDP-PUB-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "EDP-PUB-010", text: "Control of puberty by pulsatile GnRH, LH and FSH and sex steroids; normal first signs; definitions of delayed and precocious puberty; constitutional delay, functional and permanent hypogonadotrophic hypogonadism, hypergonadotrophic hypogonadism (Turner and Klinefelter syndromes), central and peripheral precocious puberty and benign variants; effects on growth, bone density, fertility and wellbeing; secular trends in puberty timing. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EDP-PUB-020", text: "Growth and pubertal assessment on a growth chart; bloods for chronic illness, thyroid function and prolactin; LH, FSH, sex steroids and bone age; karyotype when gonadotrophins are high; GnRH stimulation, adrenal androgen and 17-hydroxyprogesterone tests; pelvic, gonadal and adrenal imaging; MRI of the brain and pituitary; reassurance and monitoring or short sex steroid courses for constitutional delay; puberty induction for hypogonadism; GnRH agonist for progressive central precocity; treating peripheral causes; referral to paediatric endocrinology. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
