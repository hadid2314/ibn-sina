import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hypopituitarism. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management have not been checked against guidance.
 */
export const hypopituitarism: TopicPage = {
  slug: "hypopituitarism",
  vignette: {
    text:
      "A 54-year-old man has felt increasingly tired and cold over two years. He has stopped needing to shave daily, has no interest in sex and has put on weight round his middle. He gets light-headed on standing and has frontal headaches. His skin is pale and fine, with sparse body hair. Blood pressure is 98/60 mmHg. Sodium is 128 mmol/L with normal potassium. Free T4 is low and thyroid stimulating hormone (TSH) is in the lower part of the normal range. Testosterone is low with low LH and FSH.",
    question: "Two glands are underactive, yet the hormones that should be driving them are not raised. Where is the fault?",
    reveal:
      "Hypopituitarism, most likely from a non-functioning pituitary macroadenoma compressing the normal gland. The thyroid and testes are failing because their pituitary signals are missing, and the low sodium and low blood pressure suggest cortisol deficiency as well. He needs an urgent morning cortisol, MRI of the pituitary and visual field testing. Hydrocortisone must be started before levothyroxine, because thyroxine given first can provoke an adrenal crisis.",
  },
  summary: {
    beginner:
      "The pituitary is a pea-sized gland under the brain that sends out the signals controlling the thyroid, the adrenal glands, the ovaries or testes, and growth. If it is squashed by a growth, damaged by surgery or radiotherapy, or loses its blood supply, those signals fade. The person becomes tired, cold and pale, loses sex drive and periods, and copes badly with illness. The missing hormones are replaced with tablets and injections.",
    student:
      "Hypopituitarism is deficiency of one or more pituitary hormones. Causes: pituitary adenoma (commonest), surgery and radiotherapy, apoplexy, Sheehan syndrome (postpartum infarction), infiltration and inflammation (hypophysitis, sarcoidosis, haemochromatosis), craniopharyngioma, and head injury. Growth hormone and gonadotrophins are usually lost first, then TSH and adrenocorticotrophic hormone (ACTH). The pattern is a low target hormone with a low or inappropriately normal pituitary hormone. Secondary adrenal insufficiency lacks pigmentation and hyperkalaemia. Investigate with basal hormones, dynamic tests, pituitary MRI and visual fields. Replace hydrocortisone first, then levothyroxine guided by free T4, sex steroids and sometimes growth hormone; teach sick day rules.",
    advanced:
      "A short Synacthen test can be falsely reassuring soon after acute ACTH loss, because the adrenal cortex has not yet atrophied and still responds to synthetic ACTH. TSH cannot be used to diagnose or monitor central hypothyroidism. Cortisol is needed to excrete free water, so cortisol deficiency can mask arginine vasopressin deficiency (cranial diabetes insipidus), which declares itself as polyuria when hydrocortisone is started. Immune checkpoint inhibitors are an increasingly recognised cause of hypophysitis, often with isolated ACTH deficiency.",
  },
  normal: {
    beginner: "The hypothalamus tells the pituitary what to release, and the pituitary's hormones tell the other glands what to make. Each gland's product feeds back to turn the signal down.",
    student:
      "The anterior pituitary secretes ACTH, TSH, LH and FSH, growth hormone and prolactin under hypothalamic control through the portal vessels of the stalk. The posterior pituitary releases vasopressin and oxytocin made in the hypothalamus.",
    advanced: "Aldosterone is controlled mainly by the renin-angiotensin system and potassium, not ACTH, so mineralocorticoid secretion is preserved in pituitary disease.",
  },
  keyPoints: [
    "Low target hormone with a pituitary hormone that is not raised: the fault is central.",
    "Pituitary adenoma, surgery and radiotherapy are the common causes.",
    "No pigmentation and normal potassium distinguish secondary from primary adrenal insufficiency.",
    "Replace hydrocortisone before levothyroxine.",
    "Sudden headache with visual loss or ophthalmoplegia: pituitary apoplexy; give hydrocortisone.",
  ],
  mechanism: [
    {
      id: "insult",
      kind: "trigger",
      label: "Pituitary mass, surgery, radiotherapy, infarction or inflammation",
      why: {
        beginner: "Something squashes, removes, starves or inflames the gland.",
        student: "Macroadenoma compressing normal gland or stalk; surgery; radiotherapy (deficits appear over years); apoplexy; Sheehan syndrome after obstetric haemorrhage; hypophysitis; infiltration; traumatic brain injury.",
      },
      claims: ["EN-HPIT-010"],
    },
    {
      id: "loss",
      kind: "process",
      label: "Anterior pituitary hormone secretion fails",
      from: [{ id: "insult", verb: "destroys or disconnects pituitary cells, so", type: "causes" }],
      predict: "Aldosterone is not controlled by the pituitary. How will the electrolytes differ from Addison disease?",
      why: {
        beginner: "The gland's signals fade, usually one after another over months or years.",
        student: "With slowly growing lesions growth hormone and gonadotrophins usually fail first, then TSH and ACTH; prolactin deficiency is rare and late. Acute insults can remove everything at once.",
      },
      claims: ["EN-HPIT-010"],
    },
    {
      id: "pattern",
      kind: "lab",
      label: "Low target hormones with low or normal pituitary hormones",
      from: [{ id: "loss", verb: "is recognised by", type: "reveals" }],
      why: {
        beginner: "The glands downstream are underactive, but the pituitary is not shouting at them as it should.",
        student: "Low free T4 with TSH not raised; low cortisol with ACTH not raised; low testosterone or oestradiol with LH and FSH not raised; low IGF-1. A 'normal' pituitary hormone with a low target hormone is inappropriate.",
      },
      claims: ["EN-HPIT-010"],
    },
    {
      id: "gonad",
      kind: "symptom",
      label: "Loss of libido, absent periods, infertility",
      from: [{ id: "loss", verb: "of LH and FSH causes", type: "causes" }],
      why: {
        beginner: "Without the pituitary signal the ovaries or testes go quiet.",
        student: "Hypogonadotrophic hypogonadism: amenorrhoea, erectile dysfunction, reduced body hair and shaving, and later bone loss. Growth hormone deficiency adds fatigue, central fat and reduced muscle.",
      },
      claims: ["EN-HPIT-010"],
    },
    {
      id: "thyroid",
      kind: "symptom",
      label: "Tiredness, cold intolerance, weight gain",
      from: [{ id: "loss", verb: "of TSH causes", type: "causes" }],
      why: {
        beginner: "The thyroid slows down because nothing is telling it to work.",
        student: "Central hypothyroidism: the features of hypothyroidism, usually milder than in primary disease and without a goitre.",
      },
      claims: ["EN-HPIT-010"],
    },
    {
      id: "cortisol",
      kind: "sign",
      label: "Pallor, postural hypotension, low sodium",
      from: [{ id: "loss", verb: "of ACTH lowers cortisol, giving", type: "causes" }],
      why: {
        beginner: "Without cortisol the person is weak, light-headed and pale, and the blood sodium drifts down.",
        student: "Secondary adrenal insufficiency: fatigue, weight loss, hypotension and hypoglycaemia. Hyponatraemia arises from vasopressin excess and impaired water excretion. No hyperpigmentation because ACTH is low; no hyperkalaemia because aldosterone is preserved.",
      },
      claims: ["EN-HPIT-010"],
    },
    {
      id: "crisis",
      kind: "complication",
      label: "Adrenal crisis during illness, surgery or after starting levothyroxine",
      from: [{ id: "cortisol", verb: "under stress progresses to", type: "risk" }],
      why: {
        beginner: "The body cannot raise its cortisol to meet a stress, and blood pressure and sugar collapse.",
        student: "Hypotension, vomiting, hypoglycaemia and collapse when cortisol demand rises. Levothyroxine accelerates cortisol metabolism and raises metabolic demand, so replacing it first can precipitate a crisis.",
      },
      claims: ["EN-HPIT-010"],
    },
    {
      id: "mass",
      kind: "complication",
      label: "Chiasm compression and pituitary apoplexy",
      from: [{ id: "insult", verb: "when a tumour expands or bleeds, causes", type: "risk" }],
      why: {
        beginner: "A growth can press on the nerves of sight. If it bleeds suddenly there is a severe headache, loss of vision and collapse.",
        student: "Suprasellar extension gives bitemporal hemianopia. Apoplexy is haemorrhage or infarction of a pituitary tumour: thunderclap headache, vomiting, visual loss, ophthalmoplegia and acute cortisol deficiency.",
      },
      claims: ["EN-HPIT-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Pituitary adenoma", "Surgery", "Radiotherapy", "Apoplexy", "Sheehan syndrome", "Hypophysitis", "Sarcoidosis and haemochromatosis", "Craniopharyngioma", "Head injury"] },
    { label: "Hormones lost", items: ["Growth hormone", "LH and FSH", "TSH", "ACTH", "Prolactin", "Vasopressin if the stalk or hypothalamus is involved"] },
    { label: "Tests", items: ["9 a.m. cortisol", "Short Synacthen test", "Free T4 with TSH", "LH, FSH and sex steroid", "IGF-1", "Prolactin", "Pituitary MRI", "Visual fields"] },
    { label: "Replacement", items: ["Hydrocortisone", "Levothyroxine", "Testosterone or oestrogen", "Growth hormone", "Desmopressin"] },
    { label: "Safety", items: ["Sick day rules", "Steroid emergency card", "Emergency hydrocortisone injection", "Hydrocortisone before levothyroxine"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fatigue, weakness, poor recovery from minor illness", node: "cortisol", presents: ["fatigue"] },
      { text: "Loss of libido, erectile dysfunction, absent periods, infertility", node: "gonad", presents: ["sexual-dysfunction", "amenorrhoea", "infertility-subfertility-presentation"] },
      { text: "Feeling cold, weight gain, constipation, low mood", node: "thyroid", presents: ["weight-gain", "altered-mood"] },
      { text: "Headache and loss of peripheral vision", node: "mass", presents: ["headache", "vision-change-loss-acute-and-gradual"] },
      { text: "Failure to breastfeed and no return of periods after a major obstetric haemorrhage", node: "insult", presents: ["infant-feeding-problems"] },
    ],
    signs: [
      { text: "Pale, fine, dry skin with loss of axillary and pubic hair; no hyperpigmentation", node: "cortisol", presents: ["pallor-of-the-skin-and-conjunctiva", "hair-loss"] },
      { text: "Postural hypotension", node: "cortisol", presents: ["low-blood-pressure", "dizziness"] },
      { text: "Bitemporal hemianopia", node: "mass" },
      { text: "Small soft testes, gynaecomastia, breast atrophy", node: "gonad", presents: ["gynaecomastia"] },
    ],
    labs: [
      { text: "Low free T4 with low or normal TSH; low sex steroid with low or normal LH and FSH", node: "pattern" },
      { text: "Low 9 a.m. cortisol; hyponatraemia with normal potassium; sometimes hypoglycaemia", node: "cortisol", presents: ["electrolyte-abnormalities"] },
      { text: "Mild normocytic anaemia", node: "pattern", presents: ["anaemia-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "9 a.m. cortisol, free T4 with TSH, LH, FSH and testosterone or oestradiol, prolactin, IGF-1, urea and electrolytes, glucose",
        shows: {
          beginner: "Each downstream hormone measured alongside the pituitary signal that should be driving it.",
          student: "Paired results reveal central deficiency. A very low morning cortisol confirms adrenal insufficiency; an indeterminate value needs a stimulation test. Prolactin may be mildly raised by stalk compression.",
        },
        node: "pattern",
        claims: ["EN-HPIT-020"],
      },
    ],
    confirmatory: [
      { test: "Short Synacthen test", shows: "A subnormal cortisol response indicates adrenal insufficiency. It may be normal in the first weeks after acute ACTH loss.", node: "cortisol", claims: ["EN-HPIT-020"] },
      { test: "Insulin tolerance test or glucagon stimulation test in a specialist unit", shows: "ACTH and growth hormone reserve. Insulin-induced hypoglycaemia is avoided in ischaemic heart disease and epilepsy.", node: "loss", claims: ["EN-HPIT-020"] },
    ],
    definitive: [
      { test: "MRI of the pituitary with contrast", shows: "A tumour, haemorrhage, an empty sella, stalk thickening or infiltration.", node: "insult", claims: ["EN-HPIT-020"] },
      { test: "Formal visual field testing", shows: "Compression of the optic chiasm.", node: "mass", claims: ["EN-HPIT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected adrenal crisis or apoplexy: hydrocortisone 100 mg intravenously or intramuscularly without waiting for results, intravenous 0.9% sodium chloride, glucose if low, and urgent endocrine and neurosurgical advice", claims: ["EN-HPIT-020"] },
    ],
    firstLine: [
      { action: "Hydrocortisone replacement in divided daily doses, started before any thyroid hormone", claims: ["EN-HPIT-020"] },
      { action: "Sick day rules (double the dose during febrile illness; injectable hydrocortisone and urgent help if vomiting), a steroid emergency card and an emergency injection kit", claims: ["EN-HPIT-020"] },
      { action: "Levothyroxine once cortisol is replaced, titrated to free T4 because TSH is uninformative", claims: ["EN-HPIT-020"] },
    ],
    definitive: [
      { action: "Sex hormone replacement: testosterone in men; oestrogen with a progestogen if the uterus is present in women up to the usual age of menopause", claims: ["EN-HPIT-020"] },
      { action: "Treat the cause: trans-sphenoidal surgery for a compressive adenoma, a dopamine agonist for a prolactinoma; lifelong endocrine follow-up", claims: ["EN-HPIT-020"] },
    ],
    escalation: [
      { action: "Growth hormone replacement in selected adults with severe deficiency and impaired quality of life, through a specialist", claims: ["EN-HPIT-020"] },
      { action: "Fertility: gonadotrophin treatment through specialist services. Desmopressin if vasopressin deficiency emerges after cortisol replacement", claims: ["EN-HPIT-020"] },
    ],
  },
  reasoning: [
    { answer: "The pituitary drives the thyroid, adrenal cortex, gonads and growth, each of which feeds back on it." },
    { answer: "The gland is compressed, removed, irradiated, infarcted or inflamed and its secretions fail." },
    { answer: "Hypogonadism, central hypothyroidism and cortisol deficiency, with vulnerability to adrenal crisis." },
    { answer: "Insidious tiredness, loss of libido or periods, cold intolerance, pallor and low blood pressure, sometimes with headache and field loss." },
    { answer: "Primary failure of each gland, depression, chronic illness, anorexia nervosa and non-thyroidal illness." },
    { answer: "Hypotension, vomiting or hypoglycaemia suggesting adrenal crisis; sudden headache with visual loss suggesting apoplexy." },
    { answer: "Replace cortisol first, then thyroxine, then sex steroids, and remove or shrink the cause." },
    { answer: "Any acute illness or surgery means more hydrocortisone; a wish for fertility changes sex steroid replacement to gonadotrophins." },
  ],
  twist: {
    change: "The same tired, pale man is assumed to have simple hypothyroidism on the strength of the low free T4 and is started on levothyroxine alone. A week later he collapses with vomiting and a systolic blood pressure of 70 mmHg.",
    consequence: "Levothyroxine has unmasked his cortisol deficiency and precipitated an adrenal crisis. He needs immediate hydrocortisone and fluids. A low free T4 without a raised TSH should always prompt a cortisol before thyroid replacement.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why secondary adrenal insufficiency from pituitary disease does not cause hyperpigmentation or hyperkalaemia, whereas Addison disease does.",
      prompt: "Consider what happens to ACTH and to aldosterone in each.",
      keyPoints: ["ACTH is low in pituitary disease, high in Addison disease", "Pigmentation comes from ACTH and related peptides acting on melanocytes", "Aldosterone is controlled by renin-angiotensin and potassium", "Aldosterone preserved, so potassium is normal", "Hyponatraemia can still occur from cortisol deficiency"],
      model: "In Addison disease the adrenal cortex is destroyed, so ACTH rises and stimulates melanocytes, and loss of aldosterone causes hyperkalaemia and salt wasting. In pituitary disease ACTH is low, so there is no pigmentation, and the zona glomerulosa still makes aldosterone under the renin-angiotensin system, so potassium is normal. Sodium may still be low because cortisol deficiency impairs water excretion.",
      rule: "Pale with normal potassium: the fault is above the adrenal.",
    },
    q2: {
      kind: "recognition",
      stem: "A 61-year-old man with a known pituitary macroadenoma develops a sudden severe headache with vomiting. He has double vision, a drooping right eyelid and a blood pressure of 84/50 mmHg.",
      prompt: "What has happened and what is the first treatment?",
      keyPoints: ["Known pituitary tumour", "Thunderclap headache", "Ophthalmoplegia and visual symptoms", "Hypotension from acute cortisol deficiency", "Immediate hydrocortisone"],
      model: "Pituitary apoplexy: haemorrhage or infarction of the tumour, compressing the nerves in the cavernous sinus and causing acute ACTH deficiency. Give hydrocortisone 100 mg intravenously at once with fluids, then arrange urgent imaging and neurosurgical review.",
      answerLabel: "Pituitary apoplexy",
      rule: "Pituitary tumour plus sudden headache: steroids first.",
    },
    q3: {
      kind: "investigation",
      stem: "A 45-year-old woman treated with radiotherapy for a brain tumour ten years ago is tired and cold. Free T4 is low and TSH is in the middle of the reference range.",
      lead: "Which test is most important before starting levothyroxine?",
      options: [
        { text: "9 a.m. cortisol", why: "Correct. Central hypothyroidism implies pituitary disease, and unrecognised cortisol deficiency must be treated first." },
        { text: "Thyroid peroxidase antibodies", why: "Relevant to primary autoimmune hypothyroidism, where TSH would be raised.", errorType: "discrimination" },
        { text: "Thyroid ultrasound", why: "The thyroid is not the site of the problem.", errorType: "application" },
        { text: "Repeat TSH in three months", why: "TSH is unreliable in pituitary disease and delay is unsafe.", errorType: "sequencing" },
        { text: "Serum calcitonin", why: "Unrelated to pituitary function.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "A low free T4 with a TSH that is not raised is central hypothyroidism until proved otherwise. Assess the adrenal axis and the rest of the pituitary before giving thyroxine.",
      rule: "Low T4, TSH not raised: check cortisol before thyroxine.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 38-year-old woman with hypopituitarism taking hydrocortisone and levothyroxine has had vomiting and diarrhoea for 24 hours and cannot keep her tablets down. She is light-headed.",
      lead: "What is the most appropriate advice?",
      options: [
        { text: "Use her emergency intramuscular hydrocortisone and seek urgent medical help", why: "Correct. She cannot absorb oral steroid and is at risk of adrenal crisis." },
        { text: "Double her oral hydrocortisone and review in three days", why: "Doubling is right for febrile illness when tablets are absorbed, not when vomiting.", errorType: "application" },
        { text: "Omit hydrocortisone until the vomiting stops", why: "Stopping steroid during illness is dangerous.", errorType: "mechanism" },
        { text: "Double her levothyroxine", why: "Raises cortisol requirements and does not address the problem.", errorType: "knowledge" },
        { text: "Take an antiemetic and rest", why: "Does not replace the missing cortisol.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Sick day rules: increase oral hydrocortisone for intercurrent illness; if vomiting or unable to take tablets, inject hydrocortisone and go to hospital.",
      rule: "Vomiting on steroid replacement: inject and attend.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 33-year-old woman had a major postpartum haemorrhage needing transfusion. Eight months later she has not been able to breastfeed, her periods have not returned, and she is tired and cold.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Sheehan syndrome", why: "Correct. Infarction of the pituitary, enlarged in pregnancy, after severe obstetric hypotension." },
        { text: "Postpartum thyroiditis", why: "Could cause tiredness but not failure of lactation and persistent amenorrhoea.", errorType: "discrimination" },
        { text: "Prolactinoma", why: "Would cause amenorrhoea with milk production, not failure to lactate.", errorType: "mechanism" },
        { text: "Postnatal depression", why: "Should be considered, but does not explain the hormonal features.", errorType: "discrimination" },
        { text: "Asherman syndrome", why: "Uterine adhesions cause amenorrhoea alone, with normal lactation and energy.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Failure of lactation (prolactin deficiency) and amenorrhoea after obstetric haemorrhage point to pituitary infarction; the adrenal and thyroid axes must be tested.",
      rule: "Haemorrhage, no milk, no periods: Sheehan.",
    },
  },
  levels: {
    "Pituitary mass, surgery, radiotherapy, infarction or inflammation": { beginner: "The pituitary is damaged" },
    "Anterior pituitary hormone secretion fails": { beginner: "The gland's signals fade" },
    "Low target hormones with low or normal pituitary hormones": { beginner: "Blood tests: glands quiet and no signal driving them" },
    "Loss of libido, absent periods, infertility": { beginner: "Sex drive and periods are lost" },
    "Tiredness, cold intolerance, weight gain": { beginner: "Tired, cold, gaining weight" },
    "Pallor, postural hypotension, low sodium": { beginner: "Pale, light-headed, low blood salt" },
    "Adrenal crisis during illness, surgery or after starting levothyroxine": { beginner: "Collapse under stress" },
    "Chiasm compression and pituitary apoplexy": { beginner: "Pressure on sight or a sudden bleed" },
  },
  enquiry: {
    opening: "The standard test of the adrenal axis injects ACTH and measures the adrenal's reply, which is an odd way to test a pituitary that has stopped making ACTH.",
    questions: [
      {
        question: "Why can a short Synacthen test be normal in someone who has just lost pituitary function?",
        status: "established",
        answer: {
          beginner: "The test checks whether the adrenal glands can respond. Just after the pituitary fails they still can; only after some weeks without a signal do they shrink and stop responding.",
          student: "The adrenal cortex atrophies gradually once ACTH is withdrawn. Soon after surgery, apoplexy or other acute injury the adrenals still respond to synthetic ACTH, giving a false-normal result. Clinical judgement, a morning cortisol and, where needed, an insulin tolerance test are used instead.",
          advanced: "The test therefore measures a downstream consequence of ACTH deficiency, not ACTH reserve itself. Its sensitivity for mild or recent secondary adrenal insufficiency is limited, and cortisol cut-offs depend on the assay in use.",
        },
        discriminate: "A test that stimulates the whole axis, such as insulin-induced hypoglycaemia, fails when ACTH reserve is lost regardless of timing.",
        limits: "Cut-off values vary between laboratories and assays.",
        claims: ["EN-HPIT-010", "EN-HPIT-020"],
      },
      {
        question: "Does replacing growth hormone in adults improve long-term health?",
        status: "debated",
        answer: {
          beginner: "Some adults feel more energetic and gain muscle on growth hormone, but it is less clear that it helps them live longer or prevents heart disease, and it is a daily injection.",
          student: "Replacement improves body composition, lipids and, in some, quality of life. Evidence that it reduces cardiovascular events or mortality is lacking, so it is offered to selected adults with severe deficiency and impaired quality of life and continued only if they benefit.",
        },
        discriminate: "Long-term outcome data comparing treated and untreated adults with matched severity would answer it.",
        limits: "Randomised trials are short and use surrogate outcomes.",
        claims: ["EN-HPIT-020"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-HPIT-010", text: "Pituitary and hypothalamic control of target glands, causes of hypopituitarism, the usual order of hormone loss, the biochemical pattern of central deficiency, clinical features of each deficiency, differences between secondary and primary adrenal insufficiency, precipitation of adrenal crisis by levothyroxine, masking of vasopressin deficiency, mass effects and apoplexy, Sheehan syndrome, and why the short Synacthen test can be normal early. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-HPIT-020", text: "Paired basal hormone tests, short Synacthen and specialist dynamic tests, pituitary MRI and visual fields; emergency hydrocortisone 100 mg and fluids for adrenal crisis or apoplexy; hydrocortisone before levothyroxine; titration of levothyroxine to free T4; sick day rules and steroid card; sex steroid, growth hormone and desmopressin replacement; fertility treatment; treatment of the underlying lesion. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
