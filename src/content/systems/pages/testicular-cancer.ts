import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Testicular cancer. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE or other UK guidance.
 */
export const testicularCancer: TopicPage = {
  slug: "testicular-cancer",
  vignette: {
    text:
      "A 29-year-old man noticed in the shower that his right testicle feels heavier and has a hard, pea-sized area at its lower pole. It does not hurt. He had an operation as a toddler to bring that testicle down into the scrotum. On examination the lump is part of the testis itself, cannot be felt separately from it and does not transilluminate. For a month he has also had a dull ache in his lower back.",
    question: "Why does a lump in the body of the testis matter so much, and why might his back ache?",
    reveal:
      "A germ cell tumour of the testis. A hard lump that is part of the testis, in a young man with a history of an undescended testis, is cancer until shown otherwise. The testis drains its lymph along the testicular vessels to nodes beside the aorta, so the first spread is to the back of the abdomen, not the groin. He needs an urgent scrotal ultrasound, blood tumour markers, an urgent suspected cancer referral and removal of the testis through a groin incision.",
  },
  summary: {
    beginner:
      "Testicular cancer is a growth that starts in the sperm-making cells of a testicle. It mostly affects young men and usually shows itself as a painless hard lump or a heavier testicle. It is one of the most curable cancers, even after it has spread, as long as it is found and treated. The testicle is removed through a cut in the groin and some men also need chemotherapy.",
    student:
      "Testicular cancer is the commonest solid cancer in young men. About 95% are germ cell tumours (GCT): seminoma (peak in the thirties and forties) and non-seminomatous germ cell tumours (NSGCT: embryonal carcinoma, yolk sac tumour, choriocarcinoma, teratoma, often mixed; peak in the twenties). The rest are sex cord stromal tumours (Leydig, Sertoli) and, in older men, lymphoma. Risk factors: cryptorchidism, previous testicular cancer, family history, subfertility and Klinefelter syndrome. It presents as a painless lump or swelling in the body of the testis. Investigate with urgent scrotal ultrasound and the serum tumour markers alpha-fetoprotein (AFP), beta human chorionic gonadotrophin (beta-hCG) and lactate dehydrogenase (LDH). Treatment is radical inguinal orchidectomy, which also gives the histology, staging computed tomography (CT), then surveillance, chemotherapy or radiotherapy by type and stage. Offer sperm storage before treatment. Cure rates are very high.",
    advanced:
      "Post-pubertal germ cell tumours arise from germ cell neoplasia in situ, thought to be an arrested fetal gonocyte, and almost all gain extra copies of the short arm of chromosome 12. The seminoma versus NSGCT split is a simplification: mixed tumours are treated as NSGCT, a raised AFP in an apparent pure seminoma means a non-seminomatous element is present, and prognosis in metastatic disease is grouped by primary site, marker levels and non-pulmonary visceral metastases as much as by histology. Teratoma is resistant to chemotherapy, which is why residual masses after chemotherapy for NSGCT are resected.",
  },
  normal: {
    beginner: "The testicles make sperm and the hormone testosterone. They start life inside the abdomen and move down into the scrotum before birth, bringing their blood supply and drainage with them.",
    student:
      "Germ cells in the seminiferous tubules, supported by Sertoli cells, make sperm; Leydig cells between the tubules make testosterone. The testis develops on the posterior abdominal wall and descends, so its arteries arise from the aorta, its veins drain to the inferior vena cava (right) and left renal vein (left), and its lymph drains to the para-aortic nodes. The scrotal skin drains to the inguinal nodes.",
    advanced: "The tunica albuginea is a tough capsule that resists local invasion, so tumours tend to spread by lymphatics first. Choriocarcinoma is the exception and spreads early by blood.",
  },
  keyPoints: [
    "A painless lump in the body of the testis in a young man is cancer until shown otherwise.",
    "Urgent scrotal ultrasound, then AFP, beta-hCG and LDH before surgery.",
    "Never biopsy or operate through the scrotum: radical inguinal orchidectomy gives the diagnosis.",
    "Lymph spreads to the para-aortic nodes, not the groin.",
    "AFP is never raised in pure seminoma.",
    "Offer sperm storage before orchidectomy or chemotherapy.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Undescended testis, family history, previous testicular cancer",
      why: {
        beginner: "A testicle that did not come down normally, or a close relative with the disease, makes this cancer more likely.",
        student: "Cryptorchidism (risk persists after orchidopexy and is also raised in the other testis), previous contralateral tumour, family history, subfertility and Klinefelter syndrome. Most men with the cancer have no risk factor.",
      },
      claims: ["MH-TCA-010"],
    },
    {
      id: "gcnis",
      kind: "process",
      label: "Germ cell neoplasia in situ in the seminiferous tubules",
      from: [{ id: "risk", verb: "are linked with", type: "risk" }],
      why: {
        beginner: "Abnormal early sperm-making cells sit quietly in the tubules from before birth.",
        student: "Precursor cells resembling fetal gonocytes lie dormant until the hormonal changes of puberty, which is why the disease is one of young adults.",
      },
      uncertain: true,
      claims: ["MH-TCA-010"],
    },
    {
      id: "tumour",
      kind: "process",
      label: "Invasive germ cell tumour: seminoma or non-seminoma",
      from: [{ id: "gcnis", verb: "after puberty progresses to", type: "causes" }],
      why: {
        beginner: "The abnormal cells start to grow and form a solid lump inside the testicle.",
        student: "Seminoma keeps a germ cell appearance and is very sensitive to radiotherapy and chemotherapy. NSGCT differentiates towards embryonic (embryonal carcinoma, teratoma) or extra-embryonic tissue (yolk sac, choriocarcinoma) and is often mixed.",
      },
      claims: ["MH-TCA-010"],
    },
    {
      id: "lump",
      kind: "sign",
      label: "Painless hard lump within the testis",
      from: [{ id: "tumour", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "The growth replaces soft testicle with firm tissue. It rarely hurts, so it is easy to ignore.",
        student: "The mass is intratesticular: it cannot be felt separately from the testis and does not transilluminate. A minority have a dull ache, a secondary hydrocoele or acute pain from bleeding into the tumour.",
      },
      claims: ["MH-TCA-010"],
    },
    {
      id: "markers",
      kind: "lab",
      label: "Raised AFP, beta-hCG or LDH",
      from: [{ id: "tumour", verb: "secretes proteins measured as", type: "reveals" }],
      predict: "Yolk sac tissue makes AFP and trophoblast makes hCG. Which marker should never be raised in a pure seminoma?",
      why: {
        beginner: "Some tumours release proteins into the blood. Measuring them helps with diagnosis and shows whether treatment is working.",
        student: "AFP comes from yolk sac elements and is never raised in pure seminoma. Beta-hCG comes from syncytiotrophoblast: high in choriocarcinoma and mildly raised in a minority of seminomas. LDH reflects tumour bulk. Normal markers do not exclude cancer.",
      },
      claims: ["MH-TCA-010"],
    },
    {
      id: "hcg",
      kind: "symptom",
      label: "Gynaecomastia",
      from: [{ id: "markers", verb: "when hCG is high causes", type: "causes" }],
      why: {
        beginner: "One of the tumour hormones can make breast tissue grow in a man.",
        student: "hCG stimulates Leydig cells and aromatisation, raising the oestrogen to androgen ratio. Leydig cell tumours can do the same by secreting oestrogen directly.",
      },
      claims: ["MH-TCA-010"],
    },
    {
      id: "nodes",
      kind: "complication",
      label: "Spread to para-aortic lymph nodes",
      from: [{ id: "tumour", verb: "spreads along testicular lymphatics to", type: "causes" }],
      why: {
        beginner: "The testicle's drainage runs up to glands deep in the abdomen near the spine, so that is where the cancer goes first, causing back ache.",
        student: "Drainage follows the testicular vessels to the retroperitoneal para-aortic nodes. Inguinal nodes are involved only if the scrotal skin is breached, which is one reason scrotal biopsy and scrotal incisions are avoided.",
      },
      claims: ["MH-TCA-010"],
    },
    {
      id: "mets",
      kind: "complication",
      label: "Blood-borne metastases to lung, liver, brain and bone",
      from: [{ id: "nodes", verb: "can be followed by", type: "risk" }, { id: "tumour", verb: "in choriocarcinoma spreads early by blood to", type: "risk" }],
      why: {
        beginner: "Later the cancer can travel in the blood, most often to the lungs. Even then most men are cured.",
        student: "Lung metastases cause cough, breathlessness or haemoptysis. Platinum-based chemotherapy cures most men with metastatic disease, which is unusual among solid cancers.",
      },
      claims: ["MH-TCA-010"],
    },
  ],
  mindMap: [
    { label: "Germ cell tumours", items: ["Seminoma", "Embryonal carcinoma", "Yolk sac tumour", "Choriocarcinoma", "Teratoma", "Mixed"] },
    { label: "Other tumours", items: ["Leydig cell", "Sertoli cell", "Lymphoma in older men"] },
    { label: "Risk factors", items: ["Cryptorchidism", "Previous testicular cancer", "Family history", "Subfertility", "Klinefelter syndrome"] },
    { label: "Markers", items: ["AFP", "Beta-hCG", "LDH"] },
    { label: "Scrotal lump differentials", items: ["Epididymal cyst", "Hydrocoele", "Varicocele", "Epididymo-orchitis", "Inguinoscrotal hernia"] },
    { label: "Treatment", items: ["Inguinal orchidectomy", "Surveillance", "Chemotherapy", "Radiotherapy", "Sperm storage"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painless lump or enlargement of one testis, or a change in its shape or texture", node: "lump", presents: ["scrotal-testicular-pain-and-or-lump-swelling"] },
      { text: "Heaviness or a dull ache in the scrotum", node: "lump", presents: ["scrotal-testicular-pain-and-or-lump-swelling"] },
      { text: "Back ache from retroperitoneal nodes", node: "nodes", presents: ["back-pain"] },
      { text: "Breast swelling or tenderness", node: "hcg", presents: ["gynaecomastia"] },
      { text: "Cough, breathlessness or haemoptysis; weight loss", node: "mets", presents: ["cough", "haemoptysis", "weight-loss"] },
      { text: "Found during investigation of subfertility", node: "risk", presents: ["infertility-subfertility-presentation"] },
    ],
    signs: [
      { text: "Hard, irregular, non-tender mass that is part of the testis and does not transilluminate", node: "lump" },
      { text: "Secondary hydrocoele hiding the testis", node: "lump" },
      { text: "Central abdominal mass or supraclavicular node in advanced disease", node: "nodes", presents: ["abdominal-mass", "lymphadenopathy"] },
      { text: "Gynaecomastia", node: "hcg" },
    ],
    labs: [
      { text: "AFP raised in tumours with yolk sac elements; never in pure seminoma", node: "markers" },
      { text: "Beta-hCG raised in choriocarcinoma and some seminomas", node: "markers" },
      { text: "LDH raised with bulky disease", node: "markers" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Examination of the scrotum, abdomen, chest wall and supraclavicular fossae",
        shows: {
          beginner: "The doctor checks whether the lump is in the testicle itself or beside it.",
          student: "A lump within the body of the testis is suspicious; a lump felt separately (epididymal cyst) or a swelling you cannot get above (hernia) points elsewhere.",
        },
        node: "lump",
        claims: ["MH-TCA-010"],
      },
      { test: "Urgent scrotal ultrasound", shows: "Separates intratesticular from extratesticular lesions with high accuracy. A solid, hypoechoic intratesticular mass is treated as cancer. The other testis is examined too.", node: "tumour", claims: ["MH-TCA-020"] },
    ],
    confirmatory: [
      { test: "Serum AFP, beta-hCG and LDH before orchidectomy", shows: "Support the diagnosis, suggest the tumour type, contribute to staging and give a baseline: markers should fall along their half-lives after surgery, and failure to fall implies residual disease.", node: "markers", claims: ["MH-TCA-020"] },
      { test: "CT of the chest, abdomen and pelvis", shows: "Stages retroperitoneal nodes and lung metastases.", node: "nodes", claims: ["MH-TCA-020"] },
    ],
    definitive: [
      { test: "Histology of the radical inguinal orchidectomy specimen", shows: "Gives the tumour type and local stage. Percutaneous or trans-scrotal biopsy is not done because it risks seeding the scrotal skin and its inguinal drainage.", node: "tumour", claims: ["MH-TCA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Urgent suspected cancer referral for a non-painful enlargement or a change in shape or texture of the testis, with urgent ultrasound", claims: ["MH-TCA-001"] },
      { action: "Discuss and offer sperm storage before orchidectomy or chemotherapy", detail: "Many men already have reduced sperm counts at diagnosis, and chemotherapy can lower fertility further.", claims: ["MH-TCA-020"] },
    ],
    firstLine: [
      { action: "Radical inguinal orchidectomy: the testis and cord are removed through a groin incision with early control of the cord; offer a testicular prosthesis", claims: ["MH-TCA-020"] },
      { action: "Repeat tumour markers after surgery and discuss at a specialist germ cell multidisciplinary team meeting", claims: ["MH-TCA-020"] },
    ],
    definitive: [
      { action: "Disease confined to the testis: surveillance with clinic visits, markers and imaging, or a short course of adjuvant chemotherapy according to the risk of relapse", claims: ["MH-TCA-020"] },
      { action: "Metastatic disease: combination chemotherapy based on cisplatin (classically bleomycin, etoposide and cisplatin); radiotherapy is an option for some seminomas", claims: ["MH-TCA-020"] },
      { action: "Residual retroperitoneal masses after chemotherapy for non-seminoma: surgical resection (retroperitoneal lymph node dissection)", claims: ["MH-TCA-020"] },
    ],
    escalation: [
      { action: "Relapse: salvage chemotherapy, sometimes high-dose with stem cell support, in a specialist centre", claims: ["MH-TCA-020"] },
      { action: "Long-term follow-up for late effects: testosterone deficiency, subfertility, cardiovascular disease, hearing and nerve damage from cisplatin, lung toxicity from bleomycin, second cancers, and a tumour in the other testis", claims: ["MH-TCA-020"] },
    ],
  },
  reasoning: [
    { answer: "Germ cells in the tubules make sperm and Leydig cells make testosterone. The testis keeps the blood supply and lymph drainage of its origin on the posterior abdominal wall." },
    { answer: "Dormant abnormal germ cells become an invasive tumour after puberty: seminoma or a non-seminomatous germ cell tumour." },
    { answer: "A solid mass replaces the testis, may secrete AFP or hCG, spreads first to para-aortic nodes and later by blood to the lungs and elsewhere." },
    { answer: "A young man with a painless hard lump that is part of the testis; sometimes heaviness, back ache, gynaecomastia or chest symptoms." },
    { answer: "Epididymal cyst (separate from the testis, transilluminates), hydrocoele, varicocele, epididymo-orchitis (tender, urinary or sexually transmitted infection symptoms), hernia, torsion, and lymphoma in older men." },
    { answer: "Any solid intratesticular lump, a swelling that persists after treatment for presumed epididymo-orchitis, and symptoms of bulky spread such as breathlessness or neurological deficit." },
    { answer: "Confirm an intratesticular mass on ultrasound, take markers, remove the testis through the groin for histology, stage with CT, then match surveillance, chemotherapy or radiotherapy to type and stage. Protect fertility first." },
    { answer: "Histology (seminoma or non-seminoma), stage, marker levels and whether they fall after surgery, a single or abnormal remaining testis, and the wish for children." },
  ],
  twist: {
    change: "The same man's histology is reported as pure seminoma, but his AFP was clearly raised before surgery and remains raised afterwards.",
    consequence: "Pure seminoma does not make AFP, so a non-seminomatous element must be present, in the testis or in metastases. He is managed as a non-seminomatous germ cell tumour, and a marker that has not fallen means residual disease.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why testicular cancer spreads first to nodes beside the aorta and not to the groin.",
      prompt: "Think about where the testis develops.",
      keyPoints: ["Testis develops on the posterior abdominal wall", "It descends carrying its vessels and lymphatics", "Lymph follows the testicular vessels to para-aortic nodes", "Scrotal skin drains to inguinal nodes", "Scrotal biopsy or incision can open the inguinal route"],
      model: "The testis forms high on the posterior abdominal wall and descends into the scrotum, keeping its original blood supply and lymphatic drainage. Lymph therefore runs with the testicular vessels to the para-aortic nodes. The scrotal skin has separate drainage to the inguinal nodes, so the groin is involved only if the tumour or a surgeon breaches the scrotum.",
      rule: "Testis to para-aortic nodes; scrotum to inguinal nodes.",
    },
    q2: {
      kind: "recognition",
      stem: "A 32-year-old man has a painless, hard swelling of the left testis. The swelling cannot be felt separately from the testis and does not transilluminate.",
      prompt: "What is the most likely diagnosis and the first investigation?",
      keyPoints: ["Lump is intratesticular", "Painless and hard", "Young man", "Urgent scrotal ultrasound", "Tumour markers"],
      model: "A testicular germ cell tumour. Arrange an urgent scrotal ultrasound and send AFP, beta-hCG and LDH, with an urgent suspected cancer referral.",
      answerLabel: "Testicular cancer",
      rule: "Solid lump in the testis: ultrasound and markers.",
    },
    q3: {
      kind: "investigation",
      stem: "A 27-year-old man has a solid, hypoechoic mass within the right testis on ultrasound. Tumour markers have been sent.",
      lead: "How should a tissue diagnosis be obtained?",
      options: [
        { text: "Radical inguinal orchidectomy", why: "Correct. Removing the testis through the groin gives the histology and is the first treatment." },
        { text: "Trans-scrotal core biopsy", why: "Breaches the scrotum and risks seeding tumour into skin drained by inguinal nodes.", errorType: "application" },
        { text: "Fine needle aspiration through the scrotum", why: "The same seeding risk, with a poor sample.", errorType: "application" },
        { text: "Scrotal orchidectomy", why: "A scrotal incision is avoided; the cord must be controlled high in the groin.", errorType: "mechanism" },
        { text: "Repeat ultrasound in six weeks", why: "A solid intratesticular mass should not be watched.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "The diagnosis is made on the orchidectomy specimen. The inguinal approach avoids disturbing scrotal lymphatic drainage.",
      rule: "No needle, no scrotal cut.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A 24-year-old man has a testicular mass. Beta-hCG is mildly raised, LDH is raised and AFP is markedly raised.",
      lead: "Which tumour type is excluded as the only component?",
      options: [
        { text: "Pure seminoma", why: "Correct. Pure seminoma never produces AFP." },
        { text: "Yolk sac tumour", why: "Yolk sac elements are the source of AFP.", errorType: "knowledge" },
        { text: "Mixed germ cell tumour", why: "Mixed tumours commonly raise both markers.", errorType: "discrimination" },
        { text: "Embryonal carcinoma", why: "Can be associated with raised AFP, often in mixed tumours.", errorType: "knowledge" },
        { text: "Non-seminomatous germ cell tumour", why: "This is exactly the group in which AFP rises.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A raised AFP means a non-seminomatous element is present, whatever the histology report says.",
      rule: "Raised AFP: not pure seminoma.",
    },
    q5: {
      kind: "management",
      stem: "A 30-year-old man with a newly found testicular tumour is listed for orchidectomy next week and is likely to need chemotherapy. He and his partner have no children.",
      lead: "What should be offered before treatment?",
      options: [
        { text: "Sperm storage", why: "Correct. Offered before orchidectomy or chemotherapy." },
        { text: "Testosterone replacement", why: "Given only if deficiency develops; it would also suppress sperm production.", errorType: "application" },
        { text: "Biopsy of the other testis in every case", why: "Not routine.", errorType: "knowledge" },
        { text: "Delaying surgery for three months to try to conceive", why: "Treatment should not be delayed.", errorType: "sequencing" },
        { text: "Nothing, as one testis always gives normal fertility", why: "Sperm counts are often low at diagnosis and chemotherapy can reduce them further.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Fertility is discussed at the start. Sperm storage is quick and does not delay cancer treatment.",
      rule: "Bank sperm before treatment.",
    },
  },
  levels: {
    "Undescended testis, family history, previous testicular cancer": { beginner: "A testicle that did not come down, or family history" },
    "Germ cell neoplasia in situ in the seminiferous tubules": { beginner: "Abnormal sperm-making cells lie dormant" },
    "Invasive germ cell tumour: seminoma or non-seminoma": { beginner: "A cancer grows inside the testicle" },
    "Painless hard lump within the testis": { beginner: "A hard, painless lump in the testicle" },
    "Raised AFP, beta-hCG or LDH": { beginner: "Tumour proteins show up in blood tests" },
    "Gynaecomastia": { beginner: "Breast tissue swells" },
    "Spread to para-aortic lymph nodes": { beginner: "Spread to glands deep in the abdomen" },
    "Blood-borne metastases to lung, liver, brain and bone": { beginner: "Spread through the blood, often to the lungs" },
  },
  enquiry: {
    opening: "Most solid cancers that have spread cannot be cured. Testicular germ cell tumours usually can.",
    questions: [
      {
        question: "Why are metastatic germ cell tumours so often cured by chemotherapy when most metastatic solid cancers are not?",
        status: "emerging",
        answer: {
          beginner: "These cancer cells behave like very early embryo cells, which are quick to destroy themselves when their DNA is damaged. Platinum chemotherapy damages DNA, so the cells die instead of repairing themselves.",
          student: "Germ cell tumours are unusually sensitive to cisplatin. Proposed reasons are an intact p53 pathway with a low threshold for apoptosis, inherited from their embryonic-like origin, and limited capacity to repair platinum-DNA cross-links. Teratoma, which is differentiated, does not share this sensitivity.",
          advanced: "The explanation is incomplete. Wild-type p53 and high apoptotic priming fit most tumours, yet a minority are resistant from the start, and resistance mechanisms are only partly mapped. Why embryonal-type cells keep this fragility after malignant change is not settled.",
        },
        discriminate: "Comparing DNA repair capacity and apoptotic signalling in sensitive tumours, resistant relapses and differentiated teratoma from the same patients would test which property carries the sensitivity.",
        limits: "Much of the mechanistic work is in cell lines. The clinical cure rate is established; the reason for it is not fully so.",
        claims: ["MH-TCA-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "MH-TCA-010", text: "Testicular embryology and lymphatic drainage; germ cell neoplasia in situ; classification into seminoma, non-seminomatous and non-germ cell tumours; risk factors; clinical features of an intratesticular mass; sources and meaning of AFP, beta-hCG and LDH; hCG and gynaecomastia; patterns of spread; platinum sensitivity of germ cell tumours. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MH-TCA-001", text: "NICE NG12 (updated April 2026): consider a suspected cancer pathway referral for a non-painful enlargement or change in shape or texture of the testis, and consider an urgent direct access ultrasound for unexplained or persistent testicular symptoms.", source: "nice-ng12", locator: "Recommendations 1.6.7 and 1.6.8", review: "unreviewed" },
    { id: "MH-TCA-020", text: "Tumour markers before orchidectomy and repeated after; staging CT; no trans-scrotal biopsy; radical inguinal orchidectomy with offer of a prosthesis; sperm storage before treatment; surveillance or adjuvant chemotherapy for disease confined to the testis; cisplatin-based combination chemotherapy for metastatic disease, radiotherapy for some seminomas; resection of residual masses; salvage treatment and long-term follow-up for late effects. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
