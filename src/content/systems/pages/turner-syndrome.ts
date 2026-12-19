import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Turner syndrome (45,X). Teaching draft, not clinically reviewed.
 * Fast pass 2026-12-17: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const turnerSyndrome: TopicPage = {
  slug: "turner-syndrome",
  vignette: {
    text:
      "A 15-year-old girl is brought by her mother because she has not started her periods and has no breast development. She has always been the shortest in her class and her height is well below the lowest centile line, although both parents are of average height. She had puffy feet as a newborn and many ear infections. On examination she has a low hairline at the back of the neck, a broad chest with widely spaced nipples, and her forearms angle outward at the elbows. Blood pressure is higher in the right arm than in the legs.",
    question: "What single explanation covers her height, the absent puberty and the blood pressure finding?",
    reveal:
      "Turner syndrome, karyotype 45,X. One X chromosome is missing in all or some cells. Having only one copy of the SHOX growth gene causes short stature; the ovaries lose their eggs before birth and become fibrous streaks, so no oestrogen is made and puberty does not start, with high follicle-stimulating hormone (FSH). Left-sided heart defects are common, and arm-leg blood pressure difference suggests coarctation of the aorta. She needs a karyotype, cardiac imaging, renal ultrasound, and referral for growth and puberty treatment.",
  },
  summary: {
    beginner:
      "Girls usually have two X chromosomes. In Turner syndrome one is missing or incomplete. Girls are short, and the ovaries do not work, so puberty and periods do not start without hormone treatment and most cannot conceive with their own eggs. Some have heart or kidney differences from birth. Growth hormone, oestrogen and regular health checks allow a healthy adult life. Intelligence is usually normal.",
    student:
      "Turner syndrome affects phenotypic females with complete or partial absence of the second sex chromosome: 45,X, mosaicism (45,X/46,XX) or structural X abnormalities. It is sporadic and not related to maternal age. Features: short stature (SHOX haploinsufficiency), gonadal dysgenesis with streak ovaries causing delayed puberty, primary amenorrhoea and infertility with raised FSH and luteinising hormone (LH) and low oestradiol; neonatal lymphoedema of hands and feet, webbed neck, low posterior hairline, broad chest with widely spaced nipples, wide carrying angle (cubitus valgus), short fourth metacarpals, high-arched palate. Associations: bicuspid aortic valve, coarctation of the aorta, aortic dilatation and dissection, hypertension, horseshoe kidney, autoimmune hypothyroidism, coeliac disease, recurrent otitis media and hearing loss, impaired glucose tolerance, osteoporosis. Diagnose by karyotype. Treat with growth hormone in childhood, oestrogen to induce puberty then continued with a progestogen, and lifelong multidisciplinary surveillance. Y-chromosome material carries a risk of gonadoblastoma and warrants gonadectomy.",
    advanced:
      "Most 45,X conceptions miscarry; survival to term may depend on undetected mosaicism. The phenotype reflects haploinsufficiency of genes that normally escape X-inactivation and so need two active copies, of which SHOX is the best characterised; the genes behind lymphatic and cardiovascular features are not established. Oocyte loss is thought to result from failure of meiotic pairing of the unpaired X, with accelerated atresia rather than failure of formation. Mosaic girls may enter puberty and occasionally conceive spontaneously, so the 'always infertile, never menstruates' rule breaks down, and a normal blood karyotype on a limited cell count does not fully exclude tissue mosaicism.",
  },
  normal: {
    beginner: "Before birth the ovaries fill with eggs. At puberty the brain's hormones make the ovaries release oestrogen, which brings breast development, a growth spurt and periods.",
    student:
      "Two intact X chromosomes are needed in germ cells for normal oocyte survival. At puberty FSH and LH stimulate ovarian follicles to make oestradiol and inhibin, which feed back on the pituitary. Linear growth depends on growth hormone, sex steroids and local growth-plate genes including SHOX, present on both sex chromosomes.",
    advanced: "In somatic cells one X is inactivated, but genes in the pseudoautosomal regions and others escape and are normally expressed from both sex chromosomes.",
  },
  keyPoints: [
    "Short girl or delayed puberty: request a karyotype.",
    "Primary amenorrhoea with high FSH: ovarian failure; 45,X is the commonest chromosomal cause.",
    "Neonatal puffy hands and feet with a webbed neck is a classic early clue.",
    "Heart: bicuspid aortic valve and coarctation; lifelong risk of aortic dissection.",
    "Growth hormone for height, oestrogen for puberty and bones.",
    "Intelligence is usually normal; hearing, thyroid, coeliac and blood pressure need regular checks.",
  ],
  mechanism: [
    {
      id: "monosomy",
      kind: "trigger",
      label: "Loss of all or part of one sex chromosome (45,X)",
      why: {
        beginner: "One X chromosome was lost around conception, in every cell or just some.",
        student: "Non-disjunction or chromosome loss, most often of the paternal sex chromosome; sporadic, with low recurrence risk and no maternal age effect. Mosaic and structural variants give milder pictures.",
      },
      claims: ["GEN-TS-010"],
    },
    {
      id: "haplo",
      kind: "process",
      label: "Haploinsufficiency of genes needing two copies, including SHOX",
      from: [{ id: "monosomy", verb: "leaves a single copy, causing", type: "causes" }],
      why: {
        beginner: "Some genes need two working copies to do their job. With one X there is only half the dose.",
        student: "Genes that escape X-inactivation are normally expressed from both sex chromosomes; SHOX in the pseudoautosomal region regulates growth-plate chondrocytes.",
      },
      claims: ["GEN-TS-010"],
    },
    {
      id: "short",
      kind: "sign",
      label: "Short stature and skeletal features",
      from: [{ id: "haplo", verb: "impairs long-bone growth, causing", type: "causes" }],
      why: {
        beginner: "Bones grow more slowly, so height falls away from other girls through childhood and there is no pubertal growth spurt.",
        student: "Growth failure from early childhood, absent pubertal spurt, cubitus valgus, short fourth metacarpals, high-arched palate. Growth hormone secretion is normal; the defect is at the growth plate.",
      },
      claims: ["GEN-TS-010"],
    },
    {
      id: "ovary",
      kind: "process",
      label: "Accelerated oocyte loss: streak ovaries",
      from: [{ id: "monosomy", verb: "disrupts germ cell survival, causing", type: "causes" }],
      predict: "The ovaries contain no follicles. What will oestradiol and FSH be at the age of puberty?",
      why: {
        beginner: "The eggs form but die off before or soon after birth, leaving thin strands of tissue instead of working ovaries.",
        student: "Germ cells form normally but undergo accelerated atresia in fetal life and infancy; without follicles the ovaries become fibrous streaks and produce no oestradiol.",
      },
      claims: ["GEN-TS-010"],
    },
    {
      id: "amenorrhoea",
      kind: "symptom",
      label: "Absent puberty, primary amenorrhoea and infertility",
      from: [{ id: "ovary", verb: "means no oestrogen, causing", type: "causes" }],
      why: {
        beginner: "Without oestrogen the breasts do not develop and periods do not start; without eggs, pregnancy needs a donor egg.",
        student: "Absent or arrested breast development, primary (or in mosaics secondary) amenorrhoea. Pubic hair may appear because adrenal androgens are intact. The uterus is present and can carry a pregnancy.",
      },
      claims: ["GEN-TS-010"],
    },
    {
      id: "fsh",
      kind: "lab",
      label: "High FSH and LH with low oestradiol; karyotype 45,X",
      from: [
        { id: "ovary", verb: "removes negative feedback, shown by", type: "reveals" },
        { id: "monosomy", verb: "is confirmed by", type: "reveals" },
      ],
      why: {
        beginner: "The pituitary hormones are high because the ovaries do not answer, and a chromosome test shows the missing X.",
        student: "Hypergonadotrophic hypogonadism. A standard karyotype counts enough cells to detect most mosaicism; Y-chromosome material is sought because of tumour risk.",
      },
      claims: ["GEN-TS-010", "GEN-TS-020"],
    },
    {
      id: "lymph",
      kind: "sign",
      label: "Fetal lymphatic obstruction: webbed neck, puffy hands and feet",
      from: [{ id: "haplo", verb: "is thought to impair lymphatic development, causing", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Fluid collects under the skin before birth. It leaves loose neck skin, a low hairline and swollen hands and feet in the newborn.",
        student: "Fetal cystic hygroma and lymphoedema resolve into neck webbing, low posterior hairline, low-set ears, broad chest and nail dysplasia. The responsible genes are not identified.",
      },
      claims: ["GEN-TS-010"],
    },
    {
      id: "cardiac",
      kind: "complication",
      label: "Bicuspid aortic valve, coarctation and aortic dissection",
      from: [{ id: "haplo", verb: "is associated with", type: "risk" }],
      why: {
        beginner: "The main artery and its valve may be formed differently, which raises blood pressure and, rarely, lets the artery tear.",
        student: "Left-sided lesions predominate. Hypertension and aortic dilatation increase dissection risk, which is heightened in pregnancy; aortic size is indexed to body surface area because of short stature.",
      },
      claims: ["GEN-TS-010"],
    },
    {
      id: "longterm",
      kind: "complication",
      label: "Osteoporosis, hypothyroidism, hearing loss and metabolic disease",
      from: [{ id: "amenorrhoea", verb: "if oestrogen is not replaced contributes to", type: "risk" }],
      why: {
        beginner: "Lack of oestrogen thins the bones. Thyroid trouble, glue ear and diabetes are also more common.",
        student: "Oestrogen deficiency lowers bone mass; autoimmune thyroiditis and coeliac disease, recurrent otitis media with conductive and later sensorineural hearing loss, renal anomalies, impaired glucose tolerance and raised liver enzymes are over-represented.",
      },
      claims: ["GEN-TS-010"],
    },
  ],
  mindMap: [
    { label: "Karyotypes", items: ["45,X", "Mosaic 45,X/46,XX", "Isochromosome Xq", "Ring X", "Mosaic with Y material"] },
    { label: "Appearance", items: ["Short stature", "Webbed neck", "Low posterior hairline", "Widely spaced nipples", "Cubitus valgus", "Short fourth metacarpal", "Neonatal lymphoedema"] },
    { label: "Gonadal", items: ["Streak ovaries", "Delayed puberty", "Primary amenorrhoea", "Infertility", "High FSH"] },
    { label: "Heart and kidney", items: ["Bicuspid aortic valve", "Coarctation of the aorta", "Aortic dilatation and dissection", "Hypertension", "Horseshoe kidney"] },
    { label: "Associations", items: ["Autoimmune hypothyroidism", "Coeliac disease", "Otitis media and hearing loss", "Osteoporosis", "Impaired glucose tolerance", "Visuospatial and numeracy difficulties"] },
    { label: "Management", items: ["Growth hormone", "Oestrogen then combined replacement", "Cardiac imaging", "Blood pressure control", "Donor egg in vitro fertilisation", "Gonadectomy if Y material"] },
  ],
  presentation: {
    symptoms: [
      { text: "Short stature and slow growth", node: "short", presents: ["faltering-growth-failure-to-thrive-presentation"] },
      { text: "No breast development or periods", node: "amenorrhoea", presents: ["delayed-precocious-puberty", "amenorrhoea"] },
      { text: "Difficulty conceiving", node: "amenorrhoea", presents: ["infertility-subfertility-presentation"] },
      { text: "Recurrent ear infections and hearing difficulty", node: "longterm", presents: ["hearing-loss"] },
      { text: "Antenatal: increased nuchal translucency, cystic hygroma or hydrops on ultrasound", node: "lymph", presents: ["congenital-abnormalities"] },
    ],
    signs: [
      { text: "Newborn with puffy hands and feet and loose neck skin", node: "lymph", presents: ["dysmorphic-child", "peripheral-oedema-and-ankle-swelling"] },
      { text: "Webbed neck, low hairline, broad chest, widely spaced nipples, wide carrying angle", node: "lymph" },
      { text: "Ejection click or systolic murmur; weak or delayed femoral pulses; raised blood pressure", node: "cardiac", presents: ["heart-murmurs", "high-blood-pressure"] },
      { text: "Height below the lowest centile with normal body proportions for a short child", node: "short" },
    ],
    labs: [
      { text: "Raised FSH and LH, low oestradiol", node: "fsh" },
      { text: "Karyotype 45,X or variant", node: "fsh" },
      { text: "Raised thyroid-stimulating hormone or positive coeliac serology on screening", node: "longterm" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Height plotted on a growth chart against parental heights; pubertal staging; four-limb blood pressure",
        shows: {
          beginner: "Shows she is shorter than expected for her family, has not started puberty, and may have a narrowed aorta.",
          student: "Height below the mid-parental target range with falling centiles; Tanner staging; an arm-leg blood pressure gradient or weak femoral pulses suggests coarctation.",
        },
        node: "short",
        claims: ["GEN-TS-010"],
      },
      { test: "FSH, LH and oestradiol", shows: "Raised gonadotrophins with low oestradiol indicate primary ovarian failure.", node: "fsh", claims: ["GEN-TS-020"] },
    ],
    confirmatory: [
      { test: "Karyotype on peripheral blood", shows: "Confirms 45,X, mosaicism or a structural X abnormality, and identifies Y-chromosome material.", node: "fsh", claims: ["GEN-TS-020"] },
    ],
    definitive: [
      { test: "Echocardiogram and cardiac MRI", shows: "Bicuspid aortic valve, coarctation and aortic dimensions at diagnosis and at intervals through life.", node: "cardiac", claims: ["GEN-TS-020"] },
      { test: "Renal ultrasound, thyroid function, coeliac serology, audiology, and later bone density, glucose and liver tests", shows: "Screening for associated conditions at diagnosis and periodically.", node: "longterm", claims: ["GEN-TS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected coarctation or aortic dissection: urgent cardiology assessment; acute chest or back pain in a woman with Turner syndrome needs emergency aortic imaging", claims: ["GEN-TS-020"] },
    ],
    firstLine: [
      { action: "Recombinant growth hormone in childhood, under a paediatric endocrinologist, to improve final height", claims: ["GEN-TS-020"] },
      { action: "Oestrogen in gradually increasing doses to induce puberty at an age-appropriate time; add a progestogen once breakthrough bleeding occurs or after adequate oestrogen exposure, to protect the endometrium", claims: ["GEN-TS-020"] },
    ],
    definitive: [
      { action: "Continue combined hormone replacement until the usual age of menopause for bone, cardiovascular and uterine health", claims: ["GEN-TS-020"] },
      { action: "Fertility counselling: donor egg in vitro fertilisation after cardiac assessment; pregnancy is high risk and needs specialist joint care", claims: ["GEN-TS-020"] },
    ],
    escalation: [
      { action: "Y-chromosome material on karyotype: prophylactic gonadectomy because of gonadoblastoma risk", claims: ["GEN-TS-020"] },
      { action: "Lifelong multidisciplinary follow-up: blood pressure, aortic imaging, thyroid, hearing, glucose, lipids, liver and bone health; psychological and educational support", claims: ["GEN-TS-020"] },
    ],
  },
  reasoning: [
    { answer: "Two sex chromosomes supply a double dose of certain growth and developmental genes and sustain oocytes; ovarian oestrogen drives female puberty." },
    { answer: "One X is missing or incomplete, so those genes are at half dose and oocytes are lost early." },
    { answer: "Short stature, ovarian failure with absent puberty and infertility, lymphatic and left-heart anomalies, and later bone, thyroid and metabolic disease." },
    { answer: "A newborn with puffy feet and a webbed neck, a short child, or a teenager with no puberty or periods." },
    { answer: "Constitutional delay of growth and puberty, familial short stature, growth hormone deficiency, hypothyroidism, coeliac disease, Noonan syndrome (similar appearance, normal karyotype, right-sided heart lesions, affects both sexes), and hypogonadotrophic hypogonadism." },
    { answer: "Radio-femoral delay or arm-leg pressure difference, hypertension, chest or back pain, and pregnancy with a dilated aorta." },
    { answer: "Replace what is missing (growth hormone for height, oestrogen and progestogen for puberty, bone and uterus), find and monitor structural anomalies, and screen for acquired associations." },
    { answer: "Y-chromosome material (gonadectomy), mosaicism with spontaneous puberty (fertility preservation discussion), aortic dilatation (restricts pregnancy), and age at diagnosis (limits growth hormone benefit)." },
  ],
  twist: {
    change: "A short teenager has the same webbed neck and low hairline but is a boy, has pulmonary stenosis, and the karyotype is normal.",
    consequence: "This is Noonan syndrome, an autosomal dominant single-gene disorder of the RAS-MAPK pathway that affects both sexes. Turner syndrome occurs only in phenotypic females and its heart lesions are left-sided.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a girl with Turner syndrome has no pubertal development and a high FSH.",
      prompt: "Follow the path from the missing X to the pituitary.",
      keyPoints: ["Two X chromosomes are needed for oocyte survival", "Accelerated oocyte loss leaves streak ovaries without follicles", "No oestradiol or inhibin is produced", "Loss of negative feedback raises FSH and LH"],
      model: "With only one X, oocytes are lost before or soon after birth and the ovaries become fibrous streaks with no follicles. At the age of puberty the pituitary releases FSH and LH, but there are no follicles to make oestradiol, so breasts do not develop and periods do not begin. With no oestradiol or inhibin to feed back, FSH and LH rise.",
      rule: "No follicles, no oestrogen, high FSH.",
    },
    q2: {
      kind: "recognition",
      stem: "A newborn girl has swollen feet and hands, loose skin at the back of the neck and weak femoral pulses.",
      prompt: "What is the likely diagnosis and the confirmatory test?",
      keyPoints: ["Neonatal lymphoedema", "Nuchal skin folds", "Possible coarctation", "Karyotype"],
      model: "Turner syndrome with possible coarctation of the aorta. Confirm with a karyotype and arrange an urgent echocardiogram.",
      answerLabel: "Turner syndrome",
      rule: "Puffy feet and neck folds in a baby girl: karyotype.",
    },
    q3: {
      kind: "investigation",
      stem: "A 16-year-old girl has primary amenorrhoea, no breast development and height far below her parents' centiles. FSH is markedly raised.",
      lead: "Which investigation is most likely to give the diagnosis?",
      options: [
        { text: "Karyotype", why: "Correct. Short stature with primary ovarian failure suggests 45,X." },
        { text: "MRI of the pituitary", why: "A pituitary cause would give low, not high, gonadotrophins.", errorType: "mechanism" },
        { text: "Pelvic ultrasound alone", why: "May show a small uterus and streak ovaries but not the cause.", errorType: "application" },
        { text: "Serum prolactin", why: "Hyperprolactinaemia suppresses gonadotrophins.", errorType: "discrimination" },
        { text: "Bone age X-ray", why: "Shows delay but is not diagnostic.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "High FSH localises the problem to the ovary; short stature points to the chromosomal cause.",
      rule: "Short plus high FSH: karyotype.",
    },
    q4: {
      kind: "management",
      stem: "A 13-year-old girl with Turner syndrome has been on growth hormone and has no signs of puberty. FSH is high.",
      lead: "What is the appropriate hormonal treatment now?",
      options: [
        { text: "Low-dose oestrogen, increased gradually, with a progestogen added later", why: "Correct. This mimics normal puberty, allows breast and uterine development, and protects the endometrium once it is stimulated." },
        { text: "Full-dose combined oral contraceptive pill from the start", why: "Too rapid oestrogen exposure gives poor breast and uterine development and closes growth plates early.", errorType: "sequencing" },
        { text: "Progestogen alone", why: "Does not induce puberty or protect bone.", errorType: "mechanism" },
        { text: "Gonadotrophin injections", why: "The ovaries have no follicles to respond.", errorType: "mechanism" },
        { text: "Wait until 18 for spontaneous puberty", why: "With high FSH and streak ovaries, puberty will not occur and bone health suffers.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Induce puberty at a normal age with gradually increasing oestrogen, then add cyclical progestogen.",
      rule: "Oestrogen first and slowly; progestogen later.",
    },
    q5: {
      kind: "discrimination",
      stem: "A woman with Turner syndrome is found on karyotyping to have a cell line containing Y-chromosome material.",
      lead: "What is the main implication?",
      options: [
        { text: "Increased risk of gonadoblastoma, so gonadectomy is advised", why: "Correct. Dysgenetic gonads with Y material can become malignant." },
        { text: "She should be raised as male", why: "Phenotype and identity are female; the Y material does not change this.", errorType: "application" },
        { text: "She will be fertile without treatment", why: "The gonads are dysgenetic.", errorType: "knowledge" },
        { text: "Growth hormone is contraindicated", why: "It is not affected by the finding.", errorType: "guessing" },
        { text: "The diagnosis must be Klinefelter syndrome", why: "That is 47,XXY in a phenotypic male.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Y material in a streak gonad is the indication for prophylactic removal.",
      rule: "Turner plus Y material: remove the gonads.",
    },
  },
  levels: {
    "Loss of all or part of one sex chromosome (45,X)": { beginner: "One X chromosome is missing" },
    "Haploinsufficiency of genes needing two copies, including SHOX": { beginner: "Half the usual dose of some genes" },
    "Short stature and skeletal features": { beginner: "Short height and small differences in the bones" },
    "Accelerated oocyte loss: streak ovaries": { beginner: "The eggs are lost early and the ovaries do not work" },
    "Absent puberty, primary amenorrhoea and infertility": { beginner: "No puberty or periods without treatment" },
    "High FSH and LH with low oestradiol; karyotype 45,X": { beginner: "Hormone and chromosome tests give the answer" },
    "Fetal lymphatic obstruction: webbed neck, puffy hands and feet": { beginner: "Fluid before birth leaves neck folds and puffy feet" },
    "Bicuspid aortic valve, coarctation and aortic dissection": { beginner: "Heart valve and main artery differences" },
    "Osteoporosis, hypothyroidism, hearing loss and metabolic disease": { beginner: "Thin bones, thyroid, hearing and sugar problems" },
  },
  enquiry: {
    opening: "Most pregnancies with a 45,X karyotype end in miscarriage, yet the girls who are born are generally healthy and of normal intelligence.",
    questions: [
      {
        question: "Why do most 45,X conceptions miscarry while those who survive to birth do comparatively well?",
        status: "debated",
        answer: {
          beginner: "One idea is that the babies who survive have some cells with a second sex chromosome hidden somewhere in the body or the placenta, which is enough to get through pregnancy.",
          student: "The 'cryptic mosaicism' hypothesis proposes that liveborn girls with an apparently pure 45,X blood karyotype carry a second cell line in other tissues or had one in the placenta. Studies testing several tissues find mosaicism more often than blood alone, but not in everyone. An alternative is that severity of fetal lymphatic and cardiac malformation decides survival.",
          advanced: "Placental insufficiency from dosage-sensitive X-linked genes expressed in trophoblast is another proposed mechanism. Newer sequencing methods detect low-level mosaicism more often, supporting but not proving the rescue hypothesis; sampling every tissue is impossible, so absence of mosaicism cannot be shown.",
        },
        discriminate: "If hidden mosaicism is required for survival, sufficiently sensitive testing of multiple tissues should find a second cell line in nearly all liveborn girls; current studies fall short of this.",
        limits: "Tissue sampling is limited and miscarriage material is studied inconsistently.",
        claims: ["GEN-TS-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "GEN-TS-010", text: "45,X and variant karyotypes, sporadic origin; haploinsufficiency of X-inactivation escape genes including SHOX; oocyte atresia and streak gonads; hypergonadotrophic hypogonadism; lymphatic, skeletal, cardiovascular and renal features; autoimmune, otological, metabolic and bone associations; gonadoblastoma risk with Y material; distinction from Noonan syndrome and other causes of short stature or delayed puberty; hypotheses on fetal survival. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GEN-TS-020", text: "Gonadotrophins and oestradiol; karyotype for diagnosis; echocardiography and cardiac MRI; renal ultrasound, thyroid, coeliac, hearing, bone and metabolic screening; growth hormone in childhood; staged oestrogen induction of puberty with later progestogen and continued replacement; donor egg fertility treatment with cardiac assessment; gonadectomy for Y material; lifelong multidisciplinary surveillance. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
