import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Graves disease, including thyroid eye disease. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management have not been checked against guidance.
 * Other causes of thyrotoxicosis and thyroid storm are on the hyperthyroidism page.
 */
export const gravesDisease: TopicPage = {
  slug: "graves-disease",
  vignette: {
    text:
      "A 34-year-old woman who smokes has lost 6 kg over three months despite eating more than usual. She feels hot when others are comfortable, her hands shake and her periods have become light. Her partner says her eyes look as if she is staring, and they feel gritty. Her pulse is 112 beats per minute, her neck is smoothly swollen and a bruit is heard over it.",
    question: "What single process explains the overactive thyroid, the smooth swelling and the eyes?",
    reveal:
      "Graves disease. An antibody that switches on the thyroid stimulating hormone (TSH) receptor drives the whole gland to grow and to make hormone without control, and the same immune reaction acts on the tissue behind the eyes. TSH is suppressed with raised free T4 and T3, and TSH receptor antibodies are positive. A beta-blocker eases symptoms while carbimazole takes effect; the definitive choices are radioiodine or thyroidectomy. Stopping smoking matters for her eyes.",
  },
  summary: {
    beginner:
      "The thyroid gland in the neck sets the pace of the body. In Graves disease the immune system makes an antibody that presses the gland's accelerator all the time, so the body runs too fast: weight loss, heat, shaking and a racing heart. The same reaction can swell the tissue behind the eyes and push them forward. Tablets, a radioactive iodine capsule or an operation bring the gland under control.",
    student:
      "Graves disease is the commonest cause of thyrotoxicosis in the UK: autoimmune thyroid stimulating hormone (TSH) receptor antibodies (TRAb) stimulate the gland, giving a diffuse goitre, suppressed TSH and raised free thyroxine (T4) and triiodothyronine (T3). Features specific to Graves are thyroid eye disease, pretibial myxoedema and thyroid acropachy. Treat symptoms with a beta-blocker; control the gland with carbimazole (titration or block and replace), then offer definitive treatment with radioiodine or total thyroidectomy if it relapses or as a first choice. Warn about agranulocytosis: sore throat or fever needs an urgent full blood count. Smoking and radioiodine can worsen eye disease; reduced colour vision or loss of acuity is an emergency.",
    advanced:
      "Thyroid hormone excess and eye disease run separate courses: orbitopathy can appear before, with or years after thyrotoxicosis, and occasionally in euthyroid or hypothyroid people. Orbital fibroblasts express the TSH receptor and respond with glycosaminoglycan deposition and fat expansion inside a rigid bony box. Antibody titres fall with antithyroid treatment in some people, which is why remission is possible, but about half relapse after a course of tablets.",
  },
  normal: {
    beginner: "The pituitary gland sends a signal, TSH, telling the thyroid how much hormone to make. When there is enough hormone the pituitary turns the signal down.",
    student:
      "TSH binds its receptor on follicular cells and stimulates iodide uptake, hormone synthesis and release, and gland growth. T4 and T3 feed back on the pituitary and hypothalamus to suppress TSH.",
    advanced: "Most circulating T3 comes from peripheral deiodination of T4. Feedback sets TSH on a log-linear scale, so TSH changes long before free hormone leaves the reference range.",
  },
  keyPoints: [
    "Thyrotoxicosis with a diffuse goitre and eye signs is Graves disease.",
    "TSH receptor antibodies confirm it.",
    "Lid lag and lid retraction occur in any thyrotoxicosis; proptosis and diplopia are specific to Graves.",
    "Carbimazole: sore throat or fever means stop and check a full blood count.",
    "Loss of colour vision or acuity in thyroid eye disease is an emergency.",
  ],
  mechanism: [
    {
      id: "autoimmunity",
      kind: "trigger",
      label: "Loss of tolerance to the TSH receptor",
      why: {
        beginner: "The immune system mistakes part of the thyroid for a target. It is commoner in women, runs in families and is made worse by smoking.",
        student: "Genetic susceptibility plus triggers; female sex, family or personal history of autoimmunity, smoking and the postpartum period raise risk.",
      },
      claims: ["EN-GD-010"],
    },
    {
      id: "trab",
      kind: "process",
      label: "Stimulating TSH receptor antibodies",
      from: [{ id: "autoimmunity", verb: "produces", type: "causes" }],
      why: {
        beginner: "The antibody fits the lock that TSH normally opens and holds it open.",
        student: "IgG antibodies bind and activate the TSH receptor. Unlike TSH they are not switched off by feedback.",
      },
      claims: ["EN-GD-010"],
    },
    {
      id: "gland",
      kind: "sign",
      label: "Diffuse goitre with a bruit",
      from: [{ id: "trab", verb: "make every follicle grow, giving", type: "causes" }],
      why: {
        beginner: "The whole gland is stimulated, so it swells evenly and its blood flow rises.",
        student: "Uniform hyperplasia and increased vascularity; a thyroid bruit is characteristic.",
      },
      claims: ["EN-GD-010"],
    },
    {
      id: "hormone",
      kind: "process",
      label: "Excess T4 and T3",
      from: [{ id: "trab", verb: "drive unregulated release of", type: "causes" }],
      predict: "The antibody is doing the job of TSH. What will the pituitary do to its own TSH?",
      why: {
        beginner: "The gland makes hormone flat out, whatever the body needs.",
        student: "Synthesis and release are increased across the gland; T3 may rise before or more than T4.",
      },
      claims: ["EN-GD-010"],
    },
    {
      id: "tfts",
      kind: "lab",
      label: "Suppressed TSH, raised free T4 and T3, TRAb positive",
      from: [{ id: "hormone", verb: "feeds back, shown as", type: "reveals" }],
      why: {
        beginner: "The pituitary sees too much hormone and stops sending its signal, so TSH is very low.",
        student: "Negative feedback suppresses TSH. A positive TRAb separates Graves from nodular disease and thyroiditis.",
      },
      claims: ["EN-GD-010"],
    },
    {
      id: "toxic",
      kind: "symptom",
      label: "Weight loss, heat intolerance, tremor, palpitations",
      from: [{ id: "hormone", verb: "raises metabolic rate and adrenergic sensitivity, causing", type: "causes" }],
      why: {
        beginner: "Every tissue burns fuel faster and the heart and nerves become jumpy.",
        student: "Increased basal metabolic rate and up-regulated beta-adrenergic responses; also anxiety, diarrhoea, light periods and proximal weakness.",
      },
      claims: ["EN-GD-010"],
    },
    {
      id: "orbit",
      kind: "process",
      label: "Orbital fibroblasts activated: muscle and fat swell",
      from: [{ id: "autoimmunity", verb: "also targets the orbit, where", type: "causes" }],
      why: {
        beginner: "The tissue behind the eye carries the same target. It becomes inflamed and waterlogged and there is no room in the bony socket.",
        student: "Fibroblasts expressing the TSH receptor lay down glycosaminoglycans and differentiate into fat; extraocular muscles enlarge. Smoking increases risk and severity.",
      },
      claims: ["EN-GD-010"],
    },
    {
      id: "eyes",
      kind: "sign",
      label: "Proptosis, periorbital swelling, diplopia",
      from: [{ id: "orbit", verb: "pushes the globe forward, giving", type: "causes" }],
      why: {
        beginner: "The eyes are pushed forward, the lids swell and tight muscles stop the eyes moving together.",
        student: "Exophthalmos, chemosis and restrictive ophthalmoplegia; upgaze is often limited first because the inferior rectus is tethered.",
      },
      claims: ["EN-GD-010"],
    },
    {
      id: "sight",
      kind: "complication",
      label: "Exposure keratopathy and optic nerve compression",
      from: [{ id: "eyes", verb: "if severe leads to", type: "risk" }],
      why: {
        beginner: "Lids that cannot close let the front of the eye dry and ulcerate, and swollen muscles can squeeze the nerve of sight.",
        student: "Corneal exposure from lagophthalmos, and dysthyroid optic neuropathy from crowding at the orbital apex: reduced colour vision, acuity loss and a relative afferent pupillary defect.",
      },
      claims: ["EN-GD-010"],
    },
  ],
  mindMap: [
    { label: "Specific to Graves", items: ["Thyroid eye disease", "Pretibial myxoedema", "Thyroid acropachy", "Diffuse goitre with bruit"] },
    { label: "Any thyrotoxicosis", items: ["Weight loss", "Heat intolerance", "Tremor", "Atrial fibrillation", "Lid lag and lid retraction", "Light or absent periods"] },
    { label: "Tests", items: ["TSH, free T4, free T3", "TSH receptor antibodies", "Isotope uptake scan if unclear"] },
    { label: "Treatment", items: ["Beta-blocker", "Carbimazole", "Propylthiouracil", "Radioiodine", "Total thyroidectomy"] },
    { label: "Eye care", items: ["Stop smoking", "Lubricants", "Keep thyroid function normal", "Intravenous steroids for active disease", "Orbital decompression"] },
  ],
  presentation: {
    symptoms: [
      { text: "Weight loss with a good appetite", node: "toxic", presents: ["weight-loss"] },
      { text: "Palpitations, tremor, anxiety, heat intolerance and sweating", node: "toxic", presents: ["palpitations", "tremor"] },
      { text: "Gritty, watering, red eyes; pain on eye movement", node: "orbit", presents: ["eye-pain-discomfort", "red-eye"] },
      { text: "Double vision, worse on looking up", node: "eyes", presents: ["diplopia"] },
      { text: "Blurred vision or colours looking washed out: urgent", node: "sight", presents: ["vision-change-loss-acute-and-gradual"] },
    ],
    signs: [
      { text: "Smooth, diffusely enlarged thyroid, sometimes with a bruit", node: "gland", presents: ["neck-lump"] },
      { text: "Tachycardia or atrial fibrillation, fine tremor, warm moist skin", node: "toxic" },
      { text: "Proptosis, lid retraction, periorbital oedema, chemosis, restricted eye movements", node: "eyes" },
      { text: "Pretibial myxoedema (firm plaques over the shins) and acropachy (clubbing-like change): uncommon", node: "autoimmunity" },
    ],
    labs: [
      { text: "TSH suppressed with raised free T4 and free T3", node: "tfts" },
      { text: "TSH receptor antibodies positive", node: "tfts" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "TSH, with free T4 and free T3 if TSH is low",
        shows: {
          beginner: "A very low signal from the pituitary with high thyroid hormone shows the gland is overactive on its own.",
          student: "Suppressed TSH with raised free T4 and T3 confirms primary thyrotoxicosis. A raised T3 alone (T3 toxicosis) still counts.",
        },
        node: "tfts",
        claims: ["EN-GD-020"],
      },
      { test: "Full blood count and liver function tests before antithyroid tablets", shows: "A baseline, because the tablets can rarely lower the white cell count or upset the liver, and thyrotoxicosis itself can alter both.", node: "hormone", claims: ["EN-GD-001"] },
    ],
    confirmatory: [
      { test: "TSH receptor antibodies", shows: "Positive in Graves disease; distinguishes it from toxic nodular disease and thyroiditis.", node: "trab", claims: ["EN-GD-001"] },
      { test: "Isotope (technetium) uptake scan when antibodies are negative or the picture is unclear", shows: "Diffuse increased uptake in Graves; patchy or single hot areas in nodular disease; low uptake in thyroiditis.", node: "gland", claims: ["EN-GD-001"] },
    ],
    definitive: [
      { test: "Ophthalmology assessment with orbital CT or MRI for significant eye disease", shows: "Activity and severity, enlarged extraocular muscles and crowding of the optic nerve at the orbital apex.", node: "sight", claims: ["EN-GD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Beta-blocker (propranolol) for tremor, palpitations and anxiety while awaiting control", claims: ["EN-GD-020"] },
      { action: "Reduced colour vision, falling acuity or a cornea that cannot be covered: same-day ophthalmology", claims: ["EN-GD-020"] },
    ],
    firstLine: [
      { action: "Carbimazole for 12 to 18 months, titrated or as block and replace, then review: offered as a choice alongside radioiodine when remission is likely (mild, uncomplicated disease), or when radioiodine and surgery are unsuitable; propylthiouracil instead after carbimazole side effects, pancreatitis, or pregnancy within 6 months", claims: ["EN-GD-001"] },
      { action: "Safety advice with carbimazole: sore throat, mouth ulcers or fever means stop the tablets and have an urgent full blood count for agranulocytosis; after agranulocytosis no antithyroid drug is restarted", claims: ["EN-GD-001", "EN-GD-020"] },
      { action: "Eye care: stop smoking, lubricating drops, raise the head of the bed, prisms for diplopia, and keep thyroid function normal", claims: ["EN-GD-020"] },
    ],
    definitive: [
      { action: "Radioiodine: first-line definitive treatment for most adults, usually followed by lifelong levothyroxine; unsuitable with compression, suspected cancer, pregnancy or planned conception within 4 to 6 months, or active eye disease; thyroid tests every 6 weeks for 6 months afterwards", claims: ["EN-GD-001", "EN-GD-020"] },
      { action: "Total thyroidectomy for compression, suspected malignancy, or when radioiodine and tablets are unsuitable, after making the person euthyroid; radioiodine or surgery for relapse after tablets", claims: ["EN-GD-001", "EN-GD-020"] },
    ],
    escalation: [
      { action: "Active moderate to severe eye disease: specialist thyroid eye clinic, intravenous methylprednisolone; urgent decompression if the optic nerve is threatened", claims: ["EN-GD-020"] },
      { action: "Pregnancy or planning pregnancy: specialist care; consider propylthiouracil when pregnant or trying to conceive within 6 months", claims: ["EN-GD-001", "EN-GD-020"] },
    ],
  },
  reasoning: [
    { answer: "TSH sets thyroid hormone output and the hormone switches TSH off again." },
    { answer: "An antibody stimulates the TSH receptor continuously and ignores feedback." },
    { answer: "The whole gland enlarges and overproduces hormone; the orbit is inflamed by the same immune process." },
    { answer: "Weight loss, heat intolerance, tremor and palpitations with a smooth goitre and eye signs." },
    { answer: "Toxic multinodular goitre, toxic adenoma, thyroiditis, excess levothyroxine, anxiety, phaeochromocytoma." },
    { answer: "Loss of colour vision or acuity, a cornea left exposed, fever or sore throat on carbimazole, and thyroid storm." },
    { answer: "Block the symptoms, switch off hormone production, then decide whether to remove or ablate the gland." },
    { answer: "Active eye disease, pregnancy, a large goitre and relapse after tablets all change the choice of definitive treatment." },
  ],
  twist: {
    change: "Four weeks after starting carbimazole the same woman develops a sore throat and a temperature of 38.6 degrees.",
    consequence: "This is agranulocytosis until proved otherwise: stop carbimazole and check a full blood count the same day. If the neutrophil count is very low she needs admission and antibiotics, and she must never have carbimazole or propylthiouracil again, so definitive treatment is brought forward.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why TSH is undetectable in Graves disease although the thyroid behaves as if it were being strongly stimulated.",
      prompt: "What is doing the stimulating?",
      keyPoints: ["Antibody binds and activates the TSH receptor", "Thyroid hormone rises", "Feedback suppresses pituitary TSH", "The antibody is not subject to feedback"],
      model: "An IgG antibody activates the TSH receptor, so the gland grows and releases T4 and T3. The high hormone level suppresses pituitary TSH through normal negative feedback, but the antibody carries on regardless, so stimulation continues with no measurable TSH.",
      rule: "The antibody replaces TSH and cannot be switched off.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with known thyroid eye disease says that reds look dull in his right eye and the vision has blurred over a week. The eye is proptosed and a relative afferent pupillary defect is present.",
      prompt: "What is happening and how soon must he be seen?",
      keyPoints: ["Reduced colour vision", "Falling acuity", "Relative afferent pupillary defect", "Optic nerve compression: same-day ophthalmology"],
      model: "Dysthyroid optic neuropathy: swollen muscles are compressing the optic nerve at the back of the orbit. He needs same-day ophthalmology assessment for high-dose intravenous steroids and possible surgical decompression.",
      answerLabel: "Optic nerve compression",
      rule: "Colour fades first: treat as an emergency.",
    },
    q3: {
      kind: "investigation",
      stem: "A 30-year-old woman has a suppressed TSH and raised free T4. She has a small smooth goitre and no eye signs.",
      lead: "Which test best establishes the cause?",
      options: [
        { text: "TSH receptor antibodies", why: "Correct. A positive result confirms Graves disease." },
        { text: "Thyroid peroxidase antibodies", why: "Often positive in Graves but also in Hashimoto thyroiditis and in healthy people, so they do not settle the cause.", errorType: "discrimination" },
        { text: "Fine needle aspiration of the thyroid", why: "For a suspicious nodule, not for a diffuse toxic goitre.", errorType: "application" },
        { text: "Serum thyroglobulin", why: "Used in thyroid cancer follow-up and occasionally to detect factitious thyrotoxicosis, not as the first test of cause.", errorType: "knowledge" },
        { text: "Repeat TSH in six weeks", why: "The biochemistry is already clear; waiting delays treatment.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "TRAb is specific for Graves disease. An isotope uptake scan is used when antibodies are negative or the picture is unclear.",
      rule: "Thyrotoxic and unsure why: send TRAb.",
    },
    q4: {
      kind: "management",
      stem: "A 28-year-old woman with Graves disease on carbimazole is planning a pregnancy in the next few months.",
      lead: "What is the most appropriate step?",
      options: [
        { text: "Refer for specialist advice; propylthiouracil is preferred around conception and in early pregnancy", why: "Correct. Carbimazole is linked to congenital malformations in the first trimester." },
        { text: "Arrange radioiodine and advise her to conceive the following month", why: "Pregnancy must be avoided for several months after radioiodine.", errorType: "sequencing" },
        { text: "Stop all antithyroid treatment now", why: "Uncontrolled thyrotoxicosis harms both mother and fetus.", errorType: "application" },
        { text: "Continue carbimazole and add levothyroxine (block and replace)", why: "Block and replace needs higher antithyroid doses and is avoided in pregnancy.", errorType: "knowledge" },
        { text: "Switch to propranolol alone", why: "A beta-blocker treats symptoms but does not control hormone production.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Planning matters: specialist review before conception, the lowest effective dose, and propylthiouracil in the first trimester. Antibodies that cross the placenta can also affect the baby.",
      rule: "Planning pregnancy on carbimazole: specialist review first.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "Four patients are thyrotoxic. One has Graves disease.",
      lead: "Which finding points specifically to Graves disease rather than another cause?",
      options: [
        { text: "Proptosis with restricted upgaze", why: "Correct. Orbitopathy is caused by the autoimmune process, not by thyroid hormone." },
        { text: "Lid lag", why: "Caused by sympathetic overactivity in any thyrotoxicosis.", errorType: "discrimination" },
        { text: "Fine tremor", why: "A feature of thyroid hormone excess from any cause.", errorType: "discrimination" },
        { text: "Atrial fibrillation", why: "Occurs with any thyrotoxicosis, especially in older people.", errorType: "discrimination" },
        { text: "Suppressed TSH", why: "Present in every primary cause of thyrotoxicosis.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Lid retraction and lid lag reflect hormone excess. Proptosis, ophthalmoplegia, pretibial myxoedema and acropachy reflect Graves autoimmunity.",
      rule: "Hormone signs are shared; orbit and shin signs are Graves.",
    },
  },
  levels: {
    "Loss of tolerance to the TSH receptor": { beginner: "The immune system targets the thyroid" },
    "Stimulating TSH receptor antibodies": { beginner: "An antibody holds the thyroid's switch on" },
    "Diffuse goitre with a bruit": { beginner: "The whole gland swells" },
    "Excess T4 and T3": { beginner: "Too much thyroid hormone" },
    "Suppressed TSH, raised free T4 and T3, TRAb positive": { beginner: "Blood tests: low signal, high hormone, antibody found" },
    "Weight loss, heat intolerance, tremor, palpitations": { beginner: "Thin, hot, shaky, racing heart" },
    "Orbital fibroblasts activated: muscle and fat swell": { beginner: "Tissue behind the eyes swells" },
    "Proptosis, periorbital swelling, diplopia": { beginner: "Bulging eyes and double vision" },
    "Exposure keratopathy and optic nerve compression": { beginner: "Sight can be threatened" },
  },
  enquiry: {
    opening: "Thyroid hormone circulates everywhere, yet the eyes and the shins are singled out, and the eye disease does not track the hormone level.",
    questions: [
      {
        question: "Why does an antibody against a thyroid receptor damage the orbit?",
        status: "emerging",
        answer: {
          beginner: "The tissue behind the eyes seems to carry the same target as the thyroid, so the immune system reacts to both. Exactly how is still being worked out.",
          student: "Orbital fibroblasts express the TSH receptor and respond to antibodies and cytokines by making glycosaminoglycans and new fat. Signalling through the insulin-like growth factor 1 receptor appears to cooperate with the TSH receptor.",
          advanced: "The shared-antigen model explains the association but not why only some people develop orbitopathy, why it can be unilateral, or why its course is independent of thyroid function. Treatments aimed at the insulin-like growth factor 1 receptor and at the TSH receptor itself are under study.",
        },
        discriminate: "If the TSH receptor is the key antigen, antibody titre should predict eye disease activity; it does so only loosely.",
        limits: "Most mechanistic evidence comes from cultured orbital fibroblasts and small tissue series.",
        claims: ["EN-GD-010"],
      },
      {
        question: "Should definitive treatment come first, or after a trial of tablets?",
        status: "debated",
        answer: {
          beginner: "Tablets can settle the disease for good in some people but it often comes back. Radioiodine or surgery are more certain but usually mean thyroid tablets for life.",
          student: "A course of antithyroid medicine gives lasting remission in roughly half. Relapse is more likely with a large goitre, high antibody titres, severe thyrotoxicosis, smoking and male sex, so these favour early definitive treatment.",
          advanced: "The choice balances the chance of remission against lifelong hypothyroidism, the small risks of agranulocytosis and surgery, and the effect of radioiodine on eye disease. Practice differs between countries.",
        },
        discriminate: "Long-term comparisons of quality of life and cardiovascular outcomes between strategies would settle it.",
        limits: "Long-term randomised comparisons are few.",
        claims: ["EN-GD-020"],
      },
    ],
  },
  sources: [S.ng145, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-GD-010", text: "TSH receptor antibodies as the cause of Graves disease, diffuse goitre, feedback suppression of TSH, features of thyrotoxicosis, features specific to Graves (orbitopathy, pretibial myxoedema, acropachy), the orbital fibroblast model, smoking as a risk factor for eye disease, and sight-threatening complications. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-GD-001", text: "TSH receptor antibodies to confirm Graves disease, technetium scan if negative; full blood count and liver tests before antithyroid drugs; radioiodine as first-line definitive treatment unless remission with tablets is likely or it is unsuitable; carbimazole for 12 to 18 months by titration or block and replace; propylthiouracil after carbimazole reactions, with pancreatitis or around pregnancy; total thyroidectomy criteria; treatment of relapse; monitoring after radioiodine; no restart after agranulocytosis.", source: "nice-ng145", locator: "Recommendations 1.6.1, 1.6.10 to 1.6.14, 1.6.21, 1.6.22, 1.6.25, 1.6.26, 1.7.1", review: "unreviewed" },
    { id: "EN-GD-020", text: "Thyroid function tests and isotope scan interpretation; beta-blocker for symptoms; carbimazole sore throat warning; same-day ophthalmology for sight threat; eye care and intravenous methylprednisolone for active eye disease; specialist pregnancy care; relapse rate after tablets; orbital imaging. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
