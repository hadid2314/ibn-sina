import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Uterine fibroids (leiomyomas). Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const fibroids: TopicPage = {
  slug: "fibroids",
  vignette: {
    text:
      "A 41-year-old woman of Black Caribbean heritage has had increasingly heavy periods for two years. She now passes clots, floods through pads at night and feels exhausted. She passes urine more often than she used to. Her cycle is regular and there is no bleeding between periods. On examination she is pale, and a firm, irregular, non-tender mass rises from the pelvis to midway to the umbilicus and moves with the cervix.",
    question: "How can one benign growth explain the heavy bleeding, the tiredness and the urinary frequency?",
    reveal:
      "Uterine fibroids. Benign smooth muscle tumours enlarge the uterus and its cavity, so there is more lining to shed and the muscle cannot clamp down on its vessels; the result is heavy bleeding and iron deficiency anaemia. The bulky uterus presses on the bladder. She needs a pregnancy test, a full blood count and a pelvic ultrasound, iron replacement, and treatment chosen by fibroid size and position and by her wish for future pregnancy.",
  },
  summary: {
    beginner:
      "Fibroids are non-cancerous lumps of muscle that grow in the wall of the womb. They are very common and many cause no trouble. They grow under the influence of the female hormones and shrink after the menopause. Larger ones, or ones that bulge into the womb cavity, cause heavy periods, tiredness from low iron, a feeling of pressure, and sometimes difficulty with pregnancy. Treatment ranges from tablets and a hormone coil to procedures that shrink or remove them.",
    student:
      "Fibroids (uterine leiomyomas) are benign, oestrogen- and progesterone-dependent smooth muscle tumours of the myometrium, classed by position as submucosal, intramural or subserosal (either may be pedunculated). They are commoner with increasing age until the menopause, in Black women, with obesity and with a family history. Many are asymptomatic. They cause heavy menstrual bleeding (HMB) with iron deficiency anaemia, pressure symptoms, a pelvic mass, subfertility and pregnancy complications. Investigate with a full blood count (FBC) and pelvic ultrasound. Treat HMB medically (levonorgestrel intrauterine system, tranexamic acid, non-steroidal anti-inflammatory drugs, hormonal contraception) when fibroids are small and do not distort the cavity; otherwise refer for hysteroscopic resection, myomectomy, uterine artery embolisation (UAE) or hysterectomy. Gonadotrophin-releasing hormone (GnRH) analogues shrink fibroids before surgery.",
    advanced:
      "Each fibroid is a monoclonal tumour, commonly with a MED12 mutation, embedded in abundant extracellular matrix; progesterone is at least as important as oestrogen for growth. Symptoms depend on position more than size: a small submucosal fibroid can cause severe bleeding while a large subserosal one causes none. Malignant change is thought to be very rare, and leiomyosarcoma probably arises separately, which is why a rapidly growing or postmenopausal growing mass is treated with suspicion.",
  },
  normal: {
    beginner:
      "The womb is a muscular bag with a soft lining. During a period the muscle squeezes to close off the bleeding vessels and push the lining out.",
    student:
      "The myometrium is smooth muscle whose contraction compresses the spiral arteries at menstruation; with local vasoconstriction and clotting this limits blood loss. The endometrial surface area sets how much tissue is shed.",
    advanced:
      "Myometrial smooth muscle cells express oestrogen and progesterone receptors and undergo physiological hypertrophy in pregnancy; fibroid cells over-express these receptors and aromatase.",
  },
  keyPoints: [
    "Benign smooth muscle tumours of the myometrium; hormone dependent, so they shrink after the menopause.",
    "Position predicts symptoms: submucosal fibroids bleed and affect fertility; subserosal fibroids press.",
    "Heavy regular periods with a firm, irregular, enlarged uterus that moves with the cervix.",
    "Check the full blood count; confirm by pelvic ultrasound.",
    "Treatment depends on symptoms, size, cavity distortion and wish for fertility. No symptoms, no treatment.",
  ],
  mechanism: [
    {
      id: "hormones",
      kind: "trigger",
      label: "Oestrogen and progesterone in a susceptible myometrium",
      why: {
        beginner: "The female hormones make certain muscle cells in the womb wall multiply. This is commoner in Black women and runs in families.",
        student: "Risk rises with age to the menopause, Black ethnicity, obesity, early menarche and family history; parity is protective. Fibroids do not appear before puberty and regress after the menopause.",
      },
      claims: ["GYN-FIB-010"],
    },
    {
      id: "tumour",
      kind: "process",
      label: "Benign smooth muscle tumour grows in the uterine wall",
      from: [{ id: "hormones", verb: "drive clonal growth of a", type: "causes" }],
      why: {
        beginner: "One cell multiplies into a firm, round, whorled lump of muscle and fibre.",
        student: "A monoclonal proliferation of smooth muscle with dense extracellular matrix and a pseudocapsule. Submucosal, intramural or subserosal according to where it lies.",
      },
      claims: ["GYN-FIB-010"],
    },
    {
      id: "cavity",
      kind: "process",
      label: "Enlarged, distorted cavity and impaired contraction",
      from: [{ id: "tumour", verb: "if submucosal or intramural causes", type: "causes" }],
      predict: "At menstruation the muscle normally squeezes its vessels shut. What happens when a firm lump sits in the wall and stretches the lining over it?",
      why: {
        beginner: "The lump stretches the lining, so there is more to shed, and stops the muscle squeezing the blood vessels closed.",
        student: "Greater endometrial surface area, congested and dilated endometrial veins over the fibroid, and less effective myometrial compression of vessels.",
      },
      claims: ["GYN-FIB-010"],
    },
    {
      id: "hmb",
      kind: "symptom",
      label: "Heavy, prolonged but regular periods",
      from: [{ id: "cavity", verb: "causes", type: "causes" }],
      why: {
        beginner: "Periods become heavier and longer, with clots and flooding, but still come on time.",
        student: "Menorrhagia with a regular cycle. Intermenstrual or postcoital bleeding is not typical and needs another explanation sought.",
      },
      claims: ["GYN-FIB-010"],
    },
    {
      id: "anaemia",
      kind: "lab",
      label: "Iron deficiency anaemia",
      from: [{ id: "hmb", verb: "depletes iron, shown as", type: "reveals" }],
      why: {
        beginner: "Losing more blood each month than the diet can replace runs down the body's iron, so the blood count falls.",
        student: "Low haemoglobin, low mean cell volume and low ferritin. Rarely a fibroid secretes erythropoietin and causes polycythaemia.",
      },
      claims: ["GYN-FIB-010"],
    },
    {
      id: "bulk",
      kind: "sign",
      label: "Firm, irregular pelvic mass with pressure effects",
      from: [{ id: "tumour", verb: "as it enlarges produces", type: "causes" }],
      why: {
        beginner: "A big womb can be felt through the tummy and presses on the bladder and bowel.",
        student: "A non-tender mass arising from the pelvis that moves with the cervix. Pressure causes urinary frequency or retention, constipation, bloating and, rarely, hydronephrosis.",
      },
      claims: ["GYN-FIB-010"],
    },
    {
      id: "fertility",
      kind: "complication",
      label: "Subfertility, miscarriage and pregnancy complications",
      from: [{ id: "cavity", verb: "interferes with implantation, risking", type: "risk" }],
      why: {
        beginner: "A lump bulging into the cavity can stop a pregnancy settling or get in the way of the baby.",
        student: "Submucosal fibroids reduce implantation and raise miscarriage risk. In pregnancy fibroids may cause malpresentation, obstructed labour, preterm labour and postpartum haemorrhage.",
      },
      claims: ["GYN-FIB-010"],
    },
    {
      id: "degeneration",
      kind: "complication",
      label: "Red degeneration; torsion of a pedunculated fibroid",
      from: [{ id: "tumour", verb: "can outgrow its blood supply or twist, causing", type: "risk" }],
      why: {
        beginner: "A fast-growing fibroid can run short of blood and become very painful, most often in pregnancy.",
        student: "Red degeneration is haemorrhagic infarction, classically in mid-pregnancy, with acute pain, low-grade fever and a tender fibroid; it is managed with rest and analgesia. A stalked fibroid can twist and present as an acute abdomen.",
      },
      claims: ["GYN-FIB-010"],
    },
  ],
  mindMap: [
    { label: "Types by position", items: ["Submucosal", "Intramural", "Subserosal", "Pedunculated", "Cervical"] },
    { label: "Risk factors", items: ["Increasing age to menopause", "Black ethnicity", "Obesity", "Early menarche", "Family history", "Parity protects"] },
    { label: "Symptoms", items: ["None", "Heavy menstrual bleeding", "Pressure and bloating", "Urinary frequency", "Constipation", "Subfertility", "Acute pain (degeneration, torsion)"] },
    { label: "Medical treatment", items: ["Levonorgestrel intrauterine system", "Tranexamic acid", "NSAIDs", "Combined pill or progestogen", "GnRH analogue before surgery"] },
    { label: "Procedures", items: ["Hysteroscopic resection", "Myomectomy", "Uterine artery embolisation", "Hysterectomy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Often none: found incidentally on examination or scan", node: "tumour", presents: ["incidental-findings"] },
      { text: "Heavy, prolonged, regular periods with clots or flooding", node: "hmb", presents: ["abnormal-vaginal-bleeding"], claims: ["GYN-FIB-010"] },
      { text: "Pelvic pressure, bloating, urinary frequency, constipation", node: "bulk", presents: ["urinary-symptoms", "abdominal-distension", "constipation-presentation"] },
      { text: "Tiredness and breathlessness on exertion", node: "anaemia", presents: ["fatigue"] },
      { text: "Difficulty conceiving or recurrent miscarriage", node: "fertility", presents: ["infertility-subfertility-presentation"] },
      { text: "Acute pelvic pain, especially in pregnancy", node: "degeneration", presents: ["pelvic-pain"] },
    ],
    signs: [
      { text: "Firm, irregular, non-tender mass arising from the pelvis that moves with the cervix", node: "bulk", presents: ["pelvic-mass", "abdominal-mass"] },
      { text: "Pallor", node: "anaemia", presents: ["pallor-of-the-skin-and-conjunctiva"] },
    ],
    labs: [
      { text: "Microcytic anaemia with low ferritin", node: "anaemia", presents: ["anaemia-presentation"] },
      { text: "Ultrasound: well-defined, hypoechoic masses in the uterine wall", node: "tumour", claims: ["GYN-FIB-001", "GYN-FIB-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full blood count (and pregnancy test where relevant)",
        shows: {
          beginner: "Shows whether the heavy bleeding has caused a low blood count.",
          student: "An FBC is the one blood test for every woman with heavy menstrual bleeding. Ferritin, clotting and thyroid tests are done only if the history points to them.",
        },
        node: "anaemia",
        claims: ["GYN-FIB-001"],
      },
      {
        test: "Abdominal and bimanual examination",
        shows: "An enlarged, irregular uterus that moves with the cervix; separates a uterine from an adnexal mass.",
        node: "bulk",
        claims: ["GYN-FIB-001"],
      },
    ],
    confirmatory: [
      {
        test: "Pelvic ultrasound (transvaginal, with transabdominal for a large uterus)",
        shows: {
          beginner: "Shows the lumps, how many there are, how big, and where they sit.",
          student: "Number, size and position of fibroids, and whether the cavity is distorted. Also assesses the ovaries and endometrium.",
        },
        node: "tumour",
        claims: ["GYN-FIB-001"],
      },
    ],
    definitive: [
      { test: "Hysteroscopy", shows: "Direct view of submucosal fibroids and polyps, with endometrial biopsy if bleeding is irregular or there are risk factors for endometrial disease; allows resection.", node: "cavity", claims: ["GYN-FIB-001"] },
      { test: "MRI of the pelvis", shows: "Maps fibroids before myomectomy or embolisation and helps when ultrasound is inconclusive or the mass is growing rapidly.", node: "tumour", claims: ["GYN-FIB-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Replace iron and treat anaemia; tranexamic acid during bleeding to reduce loss; resuscitate and transfuse if bleeding is torrential", claims: ["GYN-FIB-001", "GYN-FIB-020"] },
      { action: "Asymptomatic fibroids need no treatment; explain that they usually shrink after the menopause", claims: ["GYN-FIB-020"] },
    ],
    firstLine: [
      { action: "Heavy bleeding with small fibroids (under 3 cm) and no cavity distortion: levonorgestrel intrauterine system first; otherwise tranexamic acid or an NSAID such as mefenamic acid (non-hormonal), or combined hormonal contraception or cyclical oral progestogen", claims: ["GYN-FIB-001"] },
      { action: "Refer to gynaecology for larger fibroids, cavity distortion, pressure symptoms, subfertility or failure of medical treatment", claims: ["GYN-FIB-001"] },
    ],
    definitive: [
      { action: "Fertility to be kept: hysteroscopic resection of submucosal fibroids, or myomectomy (open or laparoscopic)", claims: ["GYN-FIB-001"] },
      { action: "Family complete: uterine artery embolisation or hysterectomy, chosen with the woman; a GnRH analogue before surgery shrinks fibroids and allows anaemia to be corrected", claims: ["GYN-FIB-001", "GYN-FIB-020"] },
    ],
    escalation: [
      { action: "Rapid growth, growth or new symptoms after the menopause, or atypical imaging: urgent assessment for possible sarcoma", claims: ["GYN-FIB-020"] },
      { action: "Red degeneration in pregnancy: admit, analgesia, fluids and rest; it usually settles without surgery", claims: ["GYN-FIB-020"] },
    ],
  },
  reasoning: [
    { answer: "The myometrium contracts at menstruation to compress vessels and limit blood loss from the shed endometrium." },
    { answer: "A hormone-dependent benign smooth muscle tumour grows in the uterine wall." },
    { answer: "It enlarges and distorts the cavity, causing heavy bleeding and anaemia; bulk presses on bladder and bowel; a distorted cavity impairs fertility." },
    { answer: "Heavy regular periods, pressure symptoms and a firm irregular uterus in a woman in her thirties or forties, or an incidental finding." },
    { answer: "Adenomyosis, endometrial polyp, endometrial hyperplasia or cancer, ovarian tumour, pregnancy, bleeding disorders and hypothyroidism." },
    { answer: "Intermenstrual, postcoital or postmenopausal bleeding, rapid growth, growth after the menopause, urinary retention and acute severe pain." },
    { answer: "Treat anaemia; reduce bleeding medically if the cavity is normal and fibroids small; otherwise shrink, remove or embolise the fibroids, or remove the uterus." },
    { answer: "A wish for pregnancy excludes hysterectomy and favours myomectomy; submucosal position favours hysteroscopic resection; nearness to the menopause favours waiting." },
  ],
  twist: {
    change: "A 58-year-old woman, six years past the menopause and not on hormone replacement, has a known fibroid that has clearly grown on a repeat scan and has had some vaginal bleeding.",
    consequence: "Fibroids should shrink without oestrogen. Growth after the menopause raises concern about leiomyosarcoma, and bleeding needs endometrial cancer excluded, so she needs urgent referral rather than reassurance.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a submucosal fibroid causes heavy menstrual bleeding.",
      prompt: "Think about the lining, the vessels and the muscle.",
      keyPoints: ["Increased endometrial surface area", "Dilated, congested endometrial vessels over the fibroid", "Impaired myometrial contraction fails to compress vessels", "Chronic loss leads to iron deficiency"],
      model: "A fibroid bulging into the cavity stretches the endometrium, so more lining is shed. The veins over it are dilated and congested, and the rigid mass prevents the surrounding myometrium contracting evenly to compress the spiral arteries. Blood loss per cycle rises and, month after month, iron stores are exhausted.",
      rule: "Position, not size, predicts bleeding.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman who is 22 weeks pregnant with a known fibroid develops acute, localised abdominal pain, a low-grade fever and vomiting. The uterus is soft except for one very tender area. The fetal heart is normal.",
      prompt: "What has happened, and how is it managed?",
      keyPoints: ["Red degeneration", "Fibroid outgrows its blood supply in pregnancy", "Haemorrhagic infarction", "Rest, analgesia and fluids"],
      model: "Red degeneration of the fibroid: rapid growth in pregnancy outstrips its blood supply, causing haemorrhagic infarction. It is managed conservatively with rest, analgesia and fluids, after other causes of an acute abdomen in pregnancy are considered.",
      answerLabel: "Red degeneration",
      rule: "Painful fibroid in mid-pregnancy: red degeneration.",
    },
    q3: {
      kind: "investigation",
      stem: "A 44-year-old woman has heavy regular periods and a uterus enlarged to the size of a 14-week pregnancy. Her haemoglobin is low.",
      lead: "Which investigation best confirms the cause?",
      options: [
        { text: "Pelvic ultrasound", why: "Correct. First-line imaging for a palpable uterine mass; shows fibroids and the cavity." },
        { text: "Serum follicle stimulating hormone", why: "Does not explain a mass or heavy regular bleeding.", errorType: "knowledge" },
        { text: "CT of the abdomen and pelvis", why: "Less good than ultrasound or MRI for the uterus, with radiation.", errorType: "application" },
        { text: "Coagulation screen", why: "For a history suggesting a bleeding disorder since menarche, not for a pelvic mass.", errorType: "discrimination" },
        { text: "Cervical screening test", why: "Screens for cervical precancer; it does not image the uterus.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Examination suggests fibroids; ultrasound confirms them and assesses the ovaries and endometrium.",
      rule: "Palpable uterine mass: ultrasound.",
    },
    q4: {
      kind: "management",
      stem: "A 33-year-old woman has heavy periods and has been trying to conceive for a year. Ultrasound and hysteroscopy show a single 2.5 cm submucosal fibroid distorting the cavity.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "Hysteroscopic resection of the fibroid", why: "Correct. Removes the lesion causing bleeding and impairing implantation, and keeps the uterus." },
        { text: "Levonorgestrel intrauterine system", why: "Contraceptive, and less suitable when the cavity is distorted.", errorType: "application" },
        { text: "Uterine artery embolisation", why: "Not preferred when pregnancy is planned.", errorType: "application" },
        { text: "Hysterectomy", why: "Ends fertility.", errorType: "reading" },
        { text: "Long-term GnRH analogue", why: "Suppresses ovulation, and fibroids regrow when it stops.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Submucosal fibroids are reached through the cervix. Treatment follows the woman's fertility wishes.",
      rule: "Submucosal and wants pregnancy: resect hysteroscopically.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 45-year-old woman has a firm pelvic mass. The examiner wants to decide whether it is uterine or ovarian.",
      lead: "Which finding most suggests a fibroid uterus rather than an ovarian mass?",
      options: [
        { text: "The mass moves when the cervix is moved", why: "Correct. A uterine mass is continuous with the cervix." },
        { text: "The mass is felt separately from the uterus, in one adnexa", why: "Suggests an ovarian origin.", errorType: "discrimination" },
        { text: "Ascites", why: "Suggests ovarian malignancy.", errorType: "discrimination" },
        { text: "Early satiety and persistent bloating", why: "Symptoms that prompt assessment for ovarian cancer.", errorType: "discrimination" },
        { text: "A raised CA125", why: "Points towards ovarian pathology, though it is not specific.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Bimanual examination separates uterine from adnexal masses; ultrasound then confirms.",
      rule: "Moves with the cervix: uterine.",
    },
  },
  levels: {
    "Oestrogen and progesterone in a susceptible myometrium": { beginner: "Female hormones act on the womb muscle" },
    "Benign smooth muscle tumour grows in the uterine wall": { beginner: "A harmless lump of muscle grows in the womb wall" },
    "Enlarged, distorted cavity and impaired contraction": { beginner: "The womb cavity is stretched and cannot squeeze well" },
    "Heavy, prolonged but regular periods": { beginner: "Heavy, long periods that still come on time" },
    "Iron deficiency anaemia": { beginner: "Low iron and low blood count" },
    "Firm, irregular pelvic mass with pressure effects": { beginner: "A lump in the lower tummy that presses on the bladder" },
    "Subfertility, miscarriage and pregnancy complications": { beginner: "Problems getting or staying pregnant" },
    "Red degeneration; torsion of a pedunculated fibroid": { beginner: "A fibroid that loses its blood supply and hurts" },
  },
  enquiry: {
    opening: "Fibroids are found far more often, and earlier in life, in Black women than in white women.",
    questions: [
      {
        question: "Why are fibroids commoner, larger and earlier in women of African ancestry?",
        status: "unknown",
        answer: {
          beginner: "The difference is real and large, but the reason is not known. Genes, vitamin D levels and life circumstances have all been suggested, and none has been proved.",
          student: "The observation is well established. Proposed explanations include inherited susceptibility, lower vitamin D levels, differences in hormone metabolism, and social and environmental exposures including chronic stress. No single factor accounts for the difference.",
          advanced: "Because fibroids are often silent, apparent differences can be inflated by who gets scanned, but studies that scan all participants still find the difference. Separating ancestry from social exposure is difficult, and associations with vitamin D or particular exposures come from observational data open to confounding.",
        },
        discriminate: "Does the difference persist when women with the same exposures and vitamin D status are compared by ultrasound screening?",
        limits: "Most data are observational and come from a small number of countries; no intervention has been shown to prevent fibroids.",
        claims: ["GYN-FIB-010"],
      },
    ],
  },
  sources: [S.ng88, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYN-FIB-010", text: "Myometrial function at menstruation, hormone dependence and clonal origin of leiomyomas, risk and protective factors including ethnicity, classification by position, mechanisms of heavy bleeding and anaemia, pressure effects, effects on fertility and pregnancy, red degeneration, torsion, rarity of sarcoma, and the examination findings that separate uterine from ovarian masses. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYN-FIB-001", text: "NICE NG88: full blood count for all women with heavy menstrual bleeding; examination before investigations or LNG-IUS fitting; pelvic ultrasound if the uterus is palpable, a pelvic mass is suggested or examination is difficult; outpatient hysteroscopy if submucosal fibroids, polyps or endometrial pathology are suspected, with biopsy only at hysteroscopy for those at high risk; ultrasound before embolisation or myomectomy, with MRI if more detail is needed. No pathology or fibroids under 3 cm without cavity distortion: consider an LNG-IUS first, otherwise tranexamic acid, NSAIDs, combined hormonal contraception or cyclical oral progestogens; hysteroscopic removal of submucosal fibroids. Fibroids 3 cm or more: consider specialist referral, with tranexamic acid and/or NSAIDs meanwhile; options include GnRH antagonists (technology appraisals), second-generation ablation, myomectomy, uterine artery embolisation or hysterectomy; ulipristal acetate only intermittently when surgery and embolisation are unsuitable, because of serious liver injury. Consider GnRH analogue pretreatment before hysterectomy or myomectomy for an enlarged or distorted uterus; embolisation or myomectomy may preserve fertility.", source: "nice-ng88", locator: "Recommendations 1.2.5, 1.2.6, 1.3.4, 1.3.10 to 1.3.12, 1.4.5, 1.5.2, 1.5.3, 1.5.7 to 1.5.11, 1.5.13 to 1.5.17, 1.5.19", review: "unreviewed" },
    { id: "GYN-FIB-020", text: "Ultrasound appearance of fibroids; iron replacement and transfusion for anaemia; no treatment for asymptomatic fibroids and shrinkage after the menopause; assessment for sarcoma with rapid or postmenopausal growth; red degeneration in pregnancy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
