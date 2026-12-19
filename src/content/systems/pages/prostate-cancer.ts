import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Prostate cancer. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against NICE.
 */
export const prostateCancer: TopicPage = {
  slug: "prostate-cancer",
  vignette: {
    text:
      "A 71-year-old man of Black Caribbean heritage has had a deep, constant ache in his lower back for two months that wakes him at night and is not eased by rest. He has lost some weight. He has had a slow urinary stream for years and thought nothing of it. His brother was treated for a 'prostate problem' in his sixties. On rectal examination one side of the prostate is hard and craggy and the central groove cannot be felt. His alkaline phosphatase is raised and his calcium is normal.",
    question: "Why did this disease cause so little trouble in the gland itself, and why has it gone to his spine?",
    reveal:
      "Metastatic prostate cancer. Most tumours start in the outer zone of the gland, away from the urethra, so they cause no urinary symptoms until late but can be felt by the examining finger. The cancer spreads to pelvic nodes and, through the veins around the spine, to the bones of the back and pelvis, where it lays down dense new bone. He needs a prostate-specific antigen (PSA) test, urgent referral, imaging and biopsy. Treatment is hormone therapy that removes the androgen drive. Any leg weakness or change in bladder or bowel control would need same-day spinal imaging.",
  },
  summary: {
    beginner:
      "Prostate cancer is the commonest cancer in men in the UK. It usually grows slowly at the back of the gland, where it causes no symptoms, so many men never know they have it. Some cancers grow faster and spread to the bones. It is found with a blood test (PSA), a scan and a biopsy. Small slow cancers can simply be watched; others are treated with surgery, radiotherapy or medicines that switch off male hormones.",
    student:
      "Prostate cancer is an adenocarcinoma arising mostly in the peripheral zone. Risk rises with age, Black ethnicity and family history (including BRCA2 mutations). It is often asymptomatic; it may present with lower urinary tract symptoms (LUTS), haematuria or haematospermia, an abnormal digital rectal examination (DRE: hard, irregular, loss of the median sulcus) or bone metastases. PSA is sensitive but not specific. Suspected cancer is assessed with multiparametric MRI before biopsy; histology is graded by the Gleason score. Risk is stratified by PSA, Gleason score and stage. Options for localised disease are active surveillance, radical prostatectomy or radical radiotherapy; locally advanced disease is treated with radiotherapy and androgen deprivation therapy (ADT); metastatic disease with ADT, usually combined with further systemic treatment. Metastatic spinal cord compression is the key emergency.",
    advanced:
      "The clinical problem is heterogeneity: a large reservoir of indolent disease coexists with a lethal minority, and PSA does not tell them apart. This drives overdiagnosis and overtreatment, and explains the move to MRI before biopsy and to active surveillance for low-risk disease. Androgen deprivation initially works in nearly all men, but clones emerge that maintain androgen receptor signalling despite castrate testosterone (castration-resistant disease), which is the rationale for androgen receptor pathway inhibitors and for combining treatments early.",
  },
  normal: {
    beginner: "The prostate is a walnut-sized gland below the bladder that adds fluid to semen. It needs male hormones to grow and work.",
    student:
      "The peripheral zone forms the back and sides of the gland and lies against the rectum; the transition zone surrounds the urethra. Prostatic epithelium depends on androgens: testosterone is converted to dihydrotestosterone, which acts on the androgen receptor. The epithelium secretes PSA, a protease that liquefies semen; a little leaks into blood.",
    advanced: "The prostatic venous plexus communicates with the vertebral venous plexus, giving a low-pressure, valveless route to the axial skeleton.",
  },
  keyPoints: [
    "Peripheral zone tumour: palpable on DRE but silent in the urinary stream until late.",
    "PSA is raised by cancer, benign enlargement, infection, retention and instrumentation; a normal PSA does not exclude cancer.",
    "MRI comes before biopsy; the Gleason score from biopsy grades the tumour.",
    "Low-risk localised disease can be watched; androgen deprivation is the backbone of treatment for advanced disease.",
    "Back pain with leg weakness, sensory change or sphincter disturbance in a man with prostate cancer is cord compression until proven otherwise.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Age, family history, Black ethnicity",
      why: {
        beginner: "The older a man is, the more likely it is. It is commoner in Black men and in men whose father or brother had it.",
        student: "Age is the strongest factor. Risk is higher in Black men and with a first-degree relative affected, particularly at a young age; germline BRCA2 mutations confer higher risk and more aggressive disease.",
      },
      claims: ["MH-PCA-010"],
    },
    {
      id: "tumour",
      kind: "process",
      label: "Adenocarcinoma in the peripheral zone",
      from: [{ id: "risk", verb: "with androgen drive, leads to", type: "causes" }],
      predict: "The tumour starts at the back of the gland, far from the urethra. What will the man notice early on?",
      why: {
        beginner: "Gland cells at the back of the prostate start to grow out of control. Because this is away from the urine tube, nothing is felt at first.",
        student: "Androgen-dependent malignant glandular proliferation, often multifocal, mostly in the peripheral zone. Early disease is asymptomatic because the urethra is not compressed.",
      },
      claims: ["MH-PCA-010"],
    },
    {
      id: "dre",
      kind: "sign",
      label: "Hard, irregular prostate on rectal examination",
      from: [{ id: "tumour", verb: "is felt as", type: "causes" }],
      why: "The peripheral zone lies against the rectal wall, so a tumour there is felt as a hard nodule, asymmetry or a craggy gland with loss of the median sulcus. A normal-feeling gland does not exclude cancer.",
      claims: ["MH-PCA-010"],
    },
    {
      id: "psa",
      kind: "lab",
      label: "Raised PSA",
      from: [{ id: "tumour", verb: "disrupts gland architecture, giving", type: "reveals" }],
      why: {
        beginner: "A protein made by the prostate leaks into the blood in larger amounts. Other prostate problems can raise it too.",
        student: "Loss of the normal basal layer lets more PSA reach the blood. It is also raised by benign hyperplasia, prostatitis and urinary infection, retention, catheterisation, biopsy, and transiently by ejaculation and vigorous exercise.",
      },
      claims: ["MH-PCA-010"],
    },
    {
      id: "local",
      kind: "process",
      label: "Local extension through the capsule",
      from: [{ id: "tumour", verb: "grows to cause", type: "causes" }],
      why: "Growth through the capsule into the seminal vesicles, bladder neck, urethra and, less often, the ureteric orifices and rectum.",
      claims: ["MH-PCA-010"],
    },
    {
      id: "luts",
      kind: "symptom",
      label: "Urinary symptoms, haematuria, haematospermia",
      from: [{ id: "local", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Once the growth reaches the urine tube the stream weakens, and there may be blood in the urine or semen.",
        student: "Obstructive and storage LUTS indistinguishable from benign hyperplasia (which usually coexists), haematuria, haematospermia and erectile dysfunction.",
      },
      claims: ["MH-PCA-010"],
    },
    {
      id: "mets",
      kind: "process",
      label: "Spread to pelvic nodes and bone",
      from: [{ id: "local", verb: "by lymphatics and veins leads to", type: "causes" }],
      why: {
        beginner: "Cancer cells travel to nearby glands and through veins to the bones of the spine and pelvis.",
        student: "Lymphatic spread to obturator and iliac nodes; haematogenous spread through the vertebral venous plexus to the lumbar spine, pelvis, ribs and proximal femora. Deposits are typically osteoblastic (sclerotic).",
      },
      claims: ["MH-PCA-010"],
    },
    {
      id: "bone",
      kind: "symptom",
      label: "Bone pain with raised alkaline phosphatase",
      from: [{ id: "mets", verb: "is felt as", type: "causes" }],
      why: "Constant, progressive pain that is worse at night. Osteoblastic activity raises alkaline phosphatase; calcium is usually normal, unlike in lytic metastases.",
      claims: ["MH-PCA-010"],
    },
    {
      id: "cord",
      kind: "complication",
      label: "Spinal cord compression, fracture, ureteric obstruction",
      from: [
        { id: "mets", verb: "in the spine can cause", type: "risk" },
        { id: "local", verb: "at the bladder base can cause", type: "risk" },
      ],
      why: {
        beginner: "A deposit in the spine can press on the nerves to the legs and bladder. The growth can also block the tubes from the kidneys.",
        student: "Vertebral collapse or epidural extension compresses the cord or cauda equina. Local tumour or nodes obstruct the ureters, causing hydronephrosis and renal impairment. Marrow infiltration can cause anaemia.",
      },
      claims: ["MH-PCA-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Increasing age", "Black ethnicity", "Family history", "BRCA2 mutation"] },
    { label: "Raises PSA", items: ["Prostate cancer", "Benign prostatic hyperplasia", "Prostatitis and urinary infection", "Urinary retention", "Catheterisation and biopsy", "Recent ejaculation or vigorous exercise"] },
    { label: "Diagnosis", items: ["PSA", "DRE", "Multiparametric MRI", "Prostate biopsy", "Gleason score", "Bone scan or CT"] },
    { label: "Localised disease", items: ["Active surveillance", "Radical prostatectomy", "External beam radiotherapy", "Brachytherapy", "Watchful waiting"] },
    { label: "Androgen deprivation", items: ["GnRH agonist", "GnRH antagonist", "Anti-androgen", "Bilateral orchidectomy"] },
    { label: "Harms of treatment", items: ["Erectile dysfunction", "Urinary incontinence", "Radiation proctitis", "Hot flushes", "Osteoporosis", "Gynaecomastia"] },
  ],
  presentation: {
    symptoms: [
      { text: "No symptoms: found after a PSA test or rectal examination", node: "tumour", presents: ["incidental-findings"] },
      { text: "Hesitancy, weak stream, frequency, nocturia", node: "luts", presents: ["urinary-symptoms"] },
      { text: "Visible haematuria or blood in the semen", node: "luts", presents: ["haematuria"] },
      { text: "Persistent back, pelvic or hip pain, worse at night", node: "bone", presents: ["bone-pain", "back-pain"] },
      { text: "Weight loss and fatigue", node: "mets", presents: ["weight-loss", "fatigue"] },
      { text: "Leg weakness, numbness, or new bladder or bowel disturbance", node: "cord", presents: ["limb-weakness"] },
    ],
    signs: [
      { text: "Hard, irregular or asymmetrical prostate; nodule; loss of the median sulcus", node: "dre" },
      { text: "Spinal tenderness; neurological signs in the legs", node: "cord" },
      { text: "Palpable bladder or lower limb oedema in advanced pelvic disease", node: "local" },
    ],
    labs: [
      { text: "PSA above the age-specific range", node: "psa" },
      { text: "Raised alkaline phosphatase with normal calcium", node: "bone" },
      { text: "Raised creatinine from ureteric obstruction; anaemia from marrow infiltration", node: "cord" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "PSA and digital rectal examination, after counselling",
        shows: {
          beginner: "A blood test and a finger examination together decide who needs a scan. Neither proves or rules out cancer.",
          student: "Explain the limits of PSA first: false positives, false negatives and the chance of finding a cancer that would never have caused harm. Exclude urinary infection, and avoid testing soon after ejaculation, vigorous exercise, infection or instrumentation. Refer on the suspected cancer pathway for an abnormal-feeling prostate or a PSA above the age-specific range.",
        },
        node: "psa",
        claims: ["MH-PCA-020"],
      },
      { test: "Urinalysis, renal function, full blood count, alkaline phosphatase and calcium", shows: "Infection, obstruction, marrow involvement and bone turnover.", node: "bone", claims: ["MH-PCA-020"] },
    ],
    confirmatory: [
      { test: "Multiparametric MRI of the prostate before biopsy", shows: "First-line test for suspected localised cancer, reported on a 5-point Likert scale: biopsy at 3 or more; at 1 or 2 biopsy can be omitted after a shared decision.", node: "tumour", claims: ["MH-PCA-001"] },
      { test: "MRI-influenced prostate biopsy (transperineal or transrectal, ultrasound-guided); not on PSA alone", shows: "Histological diagnosis and Gleason score: the two commonest patterns are each graded and added; a higher score means more aggressive disease.", node: "tumour", claims: ["MH-PCA-001"] },
    ],
    definitive: [
      { test: "Staging and risk group: Cambridge Prognostic Group (CPG) 1 to 5 from Gleason grade group, PSA and T stage; bone scan, CT or PET-CT, not routinely for CPG 1 or 2", shows: "Nodal and bone metastases; bone deposits are sclerotic.", node: "mets", claims: ["MH-PCA-001","MH-PCA-020"] },
      { test: "Urgent whole-spine MRI (within 24 hours) when cord compression is suspected", shows: "Level and extent of compression; more than one level is common.", node: "cord", claims: ["MH-PCA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected metastatic spinal cord compression: nurse flat if the spine may be unstable, give high-dose dexamethasone with gastric protection, arrange whole-spine MRI within 24 hours and discuss urgently with oncology and spinal surgery for radiotherapy or decompression", claims: ["MH-PCA-020"] },
      { action: "Obstructive renal impairment: relieve with a catheter if the bladder is obstructed, or nephrostomy or stents for ureteric obstruction", claims: ["MH-PCA-020"] },
    ],
    firstLine: [
      { action: "CPG 1: offer active surveillance (PSA every 3 to 4 months in year 1, repeat MRI, radical treatment if it progresses); radical treatment only if surveillance is not suitable or wanted. CPG 2: a choice of active surveillance, radical prostatectomy or radical radiotherapy", claims: ["MH-PCA-001"] },
      { action: "CPG 3: offer radical prostatectomy or radical radiotherapy (consider surveillance if immediate treatment is declined). CPG 4 and 5: no active surveillance; radical treatment if the cancer can be controlled long term. External beam radiotherapy comes with 6 months of androgen deprivation, chosen with the man after discussing effects on continence, erections and bowel function", claims: ["MH-PCA-001"] },
    ],
    definitive: [
      { action: "Locally advanced disease: radiotherapy combined with androgen deprivation therapy (consider continuing it up to 3 years for CPG 4 and 5); discuss docetaxel if high risk and fit", claims: ["MH-PCA-001"] },
      { action: "Metastatic disease: androgen deprivation with a GnRH agonist (covering the initial testosterone flare with an anti-androgen), a GnRH antagonist or bilateral orchidectomy, plus docetaxel (six 3-weekly cycles, started within 12 weeks of androgen deprivation) if no significant comorbidities, or an androgen receptor pathway inhibitor; no combined androgen blockade first line", claims: ["MH-PCA-001","MH-PCA-020"] },
    ],
    escalation: [
      { action: "Castration-resistant disease: further systemic therapy through the oncology multidisciplinary team; palliative radiotherapy and bone-protecting agents for painful bone metastases; early palliative care involvement", claims: ["MH-PCA-020"] },
      { action: "Men unfit for radical treatment: watchful waiting, with hormone treatment started when symptoms develop", claims: ["MH-PCA-020"] },
      { action: "Manage effects of androgen deprivation: assess fracture risk (bisphosphonate if osteoporotic), cardiovascular risk and mood; supervised resistance and aerobic exercise twice a week for 12 weeks for fatigue; PDE5 inhibitor and erectile dysfunction services; support for hot flushes", claims: ["MH-PCA-001","MH-PCA-020"] },
    ],
  },
  reasoning: [
    { answer: "The prostate is an androgen-dependent gland; its peripheral zone lies against the rectum and its epithelium secretes PSA." },
    { answer: "Adenocarcinoma arises in the peripheral zone under androgen drive and may stay indolent or invade and spread." },
    { answer: "Local extension obstructs the urethra and ureters; spread goes to pelvic nodes and the axial skeleton as sclerotic deposits, risking cord compression." },
    { answer: "Often no symptoms: a raised PSA or abnormal DRE. Otherwise LUTS, haematuria, or bone pain and weight loss in advanced disease." },
    { answer: "Benign prostatic hyperplasia, prostatitis, urinary infection, bladder cancer; for bone pain, myeloma, other metastatic cancers and degenerative spinal disease." },
    { answer: "Back pain with neurological symptoms or sphincter disturbance, obstructive renal impairment, and hypercalcaemia or marrow failure in widespread disease." },
    { answer: "Match treatment to risk: watch low-risk disease, treat significant localised disease radically, and remove the androgen drive in advanced disease." },
    { answer: "Risk group (PSA, Gleason score, stage), life expectancy and comorbidity, the man's priorities about side effects, and whether disease has become castration-resistant." },
  ],
  twist: {
    change: "A week later the same man reports that his legs feel heavy on the stairs, there is a band of numbness around his waist and he has difficulty starting to pass urine.",
    consequence: "This is metastatic spinal cord compression until proven otherwise. He needs same-day assessment, dexamethasone and whole-spine MRI within 24 hours; function at the time of treatment predicts function afterwards, so delay costs the ability to walk.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why early prostate cancer is usually silent while benign prostatic hyperplasia of similar size causes urinary symptoms.",
      prompt: "Where in the gland does each arise?",
      keyPoints: ["Cancer arises mostly in the peripheral zone", "Peripheral zone is away from the urethra but next to the rectum", "Benign hyperplasia arises in the transition zone around the urethra", "So cancer is palpable but silent early; hyperplasia obstructs early"],
      model: "Benign hyperplasia develops in the transition zone that surrounds the urethra, so it narrows the outlet early. Cancer arises mostly in the peripheral zone at the back and sides of the gland, away from the urethra, so it causes no urinary symptoms until it is large or has invaded locally, although it may be felt through the rectal wall.",
      rule: "Transition zone obstructs; peripheral zone hides.",
    },
    q2: {
      kind: "recognition",
      stem: "A 76-year-old man treated for prostate cancer has worsening thoracic back pain, a band-like tightness around his chest and unsteady legs over three days.",
      prompt: "What is the diagnosis to exclude and what are the first actions?",
      keyPoints: ["Known prostate cancer with bone-seeking spread", "Back pain plus radicular band and leg signs", "Metastatic spinal cord compression", "Dexamethasone and whole-spine MRI within 24 hours, urgent oncology and spinal discussion"],
      model: "Metastatic spinal cord compression. Give high-dose dexamethasone, keep him flat if instability is suspected, arrange whole-spine MRI within 24 hours and contact oncology and the spinal team for urgent radiotherapy or surgery.",
      answerLabel: "Metastatic spinal cord compression",
      rule: "Cancer plus back pain plus leg signs: MRI today.",
    },
    q3: {
      kind: "investigation",
      stem: "A 62-year-old man has a PSA above the range for his age on two occasions with a sterile urine culture. His prostate feels normal. He has been referred on the suspected cancer pathway.",
      lead: "Which investigation is the most appropriate first step in secondary care?",
      options: [
        { text: "Multiparametric MRI of the prostate", why: "Correct. MRI before biopsy identifies and targets suspicious lesions and may avoid biopsy." },
        { text: "Isotope bone scan", why: "A staging test once significant cancer is confirmed.", errorType: "sequencing" },
        { text: "Systematic transrectal biopsy without imaging", why: "The older pathway; it misses anterior tumours and overdiagnoses insignificant ones.", errorType: "sequencing" },
        { text: "CT of the abdomen and pelvis", why: "Poor at showing cancer within the prostate.", errorType: "knowledge" },
        { text: "Repeat PSA every month for a year", why: "Delays diagnosis when the threshold for investigation is already met.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "MRI first, then targeted biopsy, then staging according to risk.",
      rule: "MRI before biopsy.",
    },
    q4: {
      kind: "management",
      stem: "A man with newly diagnosed metastatic prostate cancer and painful vertebral deposits is to start a GnRH agonist.",
      lead: "What should be prescribed alongside it at the start?",
      options: [
        { text: "A short course of an anti-androgen", why: "Correct. GnRH agonists cause an initial surge of testosterone that can worsen bone pain or precipitate cord compression; an anti-androgen blocks this flare." },
        { text: "Testosterone gel", why: "Would stimulate the tumour.", errorType: "mechanism" },
        { text: "A 5-alpha reductase inhibitor", why: "A treatment for benign hyperplasia; it does not prevent tumour flare.", errorType: "discrimination" },
        { text: "An alpha-blocker", why: "Helps urinary symptoms, not flare.", errorType: "application" },
        { text: "Nothing; the agonist lowers testosterone immediately", why: "Testosterone rises first, before pituitary receptors are downregulated.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Continuous GnRH receptor stimulation first increases luteinising hormone and testosterone, then suppresses them. GnRH antagonists and orchidectomy do not cause a flare.",
      rule: "Agonist first causes a flare: cover it.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 66-year-old man asks for a PSA test. He completed antibiotics for a urinary tract infection last week.",
      lead: "What is the best advice?",
      options: [
        { text: "Defer the test, because recent infection can raise PSA", why: "Correct. Testing too soon after a urinary infection risks a falsely raised result; counsel him and test later." },
        { text: "Test today; infection lowers PSA, so a raised result would be significant", why: "Infection raises PSA.", errorType: "knowledge" },
        { text: "Decline; PSA testing is not available to men without symptoms", why: "Men who ask can have the test after informed discussion.", errorType: "knowledge" },
        { text: "Arrange a prostate biopsy instead", why: "Biopsy is not a first test and is not indicated without a reason.", errorType: "sequencing" },
        { text: "Reassure him that a normal PSA would exclude cancer", why: "Some cancers occur with a normal PSA.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "PSA reflects prostate disturbance of any kind. Timing and counselling determine whether the result is interpretable.",
      rule: "PSA is prostate-specific, not cancer-specific.",
    },
  },
  levels: {
    "Age, family history, Black ethnicity": { beginner: "Older age, family history, Black ethnicity" },
    "Adenocarcinoma in the peripheral zone": { beginner: "Cancer starts at the back of the gland" },
    "Hard, irregular prostate on rectal examination": { beginner: "The gland feels hard and lumpy" },
    "Raised PSA": { beginner: "A prostate blood test is high" },
    "Local extension through the capsule": { beginner: "The cancer grows beyond the gland" },
    "Urinary symptoms, haematuria, haematospermia": { beginner: "Trouble passing urine; blood in urine or semen" },
    "Spread to pelvic nodes and bone": { beginner: "Spread to nearby glands and to bone" },
    "Bone pain with raised alkaline phosphatase": { beginner: "Deep bone pain and a raised bone blood test" },
    "Spinal cord compression, fracture, ureteric obstruction": { beginner: "Pressure on the spinal cord, breaks, blocked kidneys" },
  },
  enquiry: {
    opening: "Many older men have small prostate cancers that never trouble them, and a blood test cannot tell these from the dangerous ones.",
    questions: [
      {
        question: "Should all men be screened with a PSA test?",
        status: "debated",
        answer: {
          beginner: "It is argued both ways. Testing everyone finds some dangerous cancers earlier, but it also finds many harmless ones, and treating those can leave men with leaking urine or erection problems for no benefit.",
          student: "PSA screening detects more cancers and may reduce deaths from prostate cancer, but at the cost of false positives, biopsies and treatment of tumours that would never have caused harm. The UK has no national screening programme; men can request a test after an informed discussion.",
          advanced: "The balance depends on how many men must be screened and treated to prevent one death, and on how much MRI triage and active surveillance reduce the harms of overdiagnosis. Targeted screening of higher-risk groups (Black men, those with a family history or BRCA2 mutations) and risk-adapted testing intervals are under study.",
        },
        discriminate: "Trials that compare screening pathways using MRI and risk stratification against usual care, measuring both prostate cancer deaths and the number of men diagnosed with low-risk disease, would show whether the balance has shifted.",
        limits: "Screening trials need very long follow-up, and practice (MRI, surveillance) has changed since the older trials were run.",
        claims: ["MH-PCA-010", "MH-PCA-020"],
      },
    ],
  },
  sources: [S.ng131, S.ukGuidance, S.textbook],
  claims: [
    { id: "MH-PCA-010", text: "Zonal origin of prostate adenocarcinoma, androgen dependence, risk factors (age, Black ethnicity, family history, BRCA2), PSA biology and non-malignant causes of a raised PSA, DRE findings, routes of local, lymphatic and haematogenous spread, osteoblastic bone metastases with raised alkaline phosphatase, complications including cord compression and ureteric obstruction, castration resistance, and the overdiagnosis problem in screening. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MH-PCA-001", text: "NG131: offer multiparametric MRI first line for suspected localised prostate cancer (5-point Likert); MRI-influenced biopsy at Likert 3 or more; consider omitting biopsy at 1 or 2 after a shared decision; do not biopsy on PSA alone. Cambridge Prognostic Group 1 to 5 risk stratification; no routine bone scan for CPG 1 or 2. CPG 1 offer active surveillance; CPG 2 choice of surveillance, prostatectomy or radiotherapy; CPG 3 offer radical treatment; CPG 4 and 5 no surveillance. Radical radiotherapy with 6 months androgen deprivation for CPG 2 to 5, consider up to 3 years for CPG 4 and 5. Metastatic: docetaxel 75 mg/m2 six 3-weekly cycles within 12 weeks of starting androgen deprivation if no significant comorbidities; orchidectomy as an alternative to LHRH agonist; no combined androgen blockade first line. On androgen deprivation: assess fracture risk, supervised exercise twice weekly for 12 weeks, PDE5 inhibitors.", source: "nice-ng131", locator: "Recommendations 1.2.2 to 1.2.6, table 1, 1.2.16, 1.3.8 to 1.3.12, 1.3.14, 1.3.21 to 1.3.23, 1.3.26, 1.3.27, 1.4.10, 1.4.13, 1.4.14, 1.4.19, 1.5.6 to 1.5.8", review: "unreviewed" },
    { id: "MH-PCA-020", text: "PSA counselling and referral thresholds (NG12); initial blood tests; metastatic spinal cord compression care (NG234); relief of obstructive renal impairment; androgen receptor pathway inhibitors (technology appraisals); castration-resistant disease; watchful waiting. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
