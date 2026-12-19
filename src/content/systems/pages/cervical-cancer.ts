import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cervical cancer. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 * Screening and precancer are covered on the cervical screening page.
 */
export const cervicalCancer: TopicPage = {
  slug: "cervical-cancer",
  vignette: {
    text:
      "A 38-year-old woman has had bleeding after sex for three months and a watery, blood-stained discharge. She smokes and has not attended for a smear for nine years. On speculum examination the cervix is irregular and craggy, and it bleeds when touched.",
    question: "Why does the cervix bleed on contact, and what single long-term infection lies behind most cases?",
    reveal:
      "Suspected cervical cancer. Persistent infection with a high-risk human papillomavirus (HPV) switches off the cell's tumour suppressors; over years the abnormal cells invade through the basement membrane and form a fragile, vascular tumour that bleeds on contact. She needs an urgent suspected cancer referral for colposcopy and biopsy, not a screening test.",
  },
  summary: {
    beginner:
      "Cervical cancer grows at the neck of the womb. Almost all cases are caused by a common virus, HPV, that has stayed in the cervix for many years. Early on there may be no symptoms; later there is bleeding after sex or between periods. Screening and HPV vaccination prevent most cases. Treatment is surgery when it is caught early and radiotherapy with chemotherapy when it has spread locally.",
    student:
      "Almost all cervical cancer follows persistent infection with high-risk human papillomavirus (HPV), chiefly types 16 and 18. Most are squamous cell carcinomas arising at the transformation zone; adenocarcinomas arise from endocervical glands and are harder to detect by screening. Risk factors act through HPV exposure or persistence: early first intercourse, multiple partners, smoking, immunosuppression including HIV, and non-attendance at screening. Presents with postcoital, intermenstrual or postmenopausal bleeding and discharge, or is found through screening. Diagnosis by colposcopy and biopsy; staging (FIGO) with examination and imaging. Early disease: surgery (cone biopsy for microinvasive disease, radical hysterectomy with lymph node assessment, or trachelectomy to preserve fertility). Locally advanced disease: chemoradiotherapy.",
    advanced:
      "HPV oncoprotein E6 promotes degradation of p53 and E7 inactivates the retinoblastoma protein (pRb), removing cell-cycle checkpoints; integration of viral DNA into the host genome tends to increase E6 and E7 expression. Most infections clear, so infection is necessary but far from sufficient: persistence, smoking and immune status decide outcome. Spread is mainly direct (parametrium, vagina, bladder, rectum) and lymphatic (pelvic then para-aortic nodes), and death is often from ureteric obstruction rather than distant metastasis.",
  },
  normal: {
    beginner: "The cervix has two linings: tough skin-like cells outside and softer gland cells in the canal. Where they meet, cells are constantly changing from one type to the other.",
    student:
      "The ectocervix is covered by stratified squamous epithelium and the endocervical canal by columnar epithelium. They meet at the squamocolumnar junction; the transformation zone is where columnar epithelium undergoes squamous metaplasia, and its dividing cells are where HPV establishes infection.",
    advanced: "Metaplasia is most active at puberty, in pregnancy and with combined hormonal contraception, when the junction moves outwards and exposes columnar epithelium to the acidic vagina.",
  },
  keyPoints: [
    "Persistent high-risk HPV (16 and 18) causes almost all cases.",
    "Postcoital, intermenstrual or postmenopausal bleeding: look at the cervix.",
    "A suspicious-looking cervix needs urgent colposcopy, not a screening sample.",
    "Early disease is treated surgically; locally advanced disease with chemoradiotherapy.",
    "Advanced disease obstructs the ureters and causes renal failure.",
  ],
  mechanism: [
    {
      id: "hpv",
      kind: "trigger",
      label: "Persistent high-risk HPV infection",
      why: {
        beginner: "HPV is passed on by sexual contact and is very common. Most people clear it. In a few it stays for years.",
        student: "Types 16 and 18 cause most cancers. Persistence is more likely with smoking, immunosuppression (HIV, transplant) and other co-factors; exposure rises with early first intercourse and number of partners.",
      },
      claims: ["GYN-CC-010"],
    },
    {
      id: "e6e7",
      kind: "process",
      label: "E6 and E7 disable p53 and pRb",
      from: [{ id: "hpv", verb: "expresses oncoproteins, so", type: "causes" }],
      why: {
        beginner: "The virus switches off the cell's safety brakes, so damaged cells keep dividing.",
        student: "E6 targets p53 for degradation and E7 inactivates pRb, so cells with DNA damage neither arrest nor die.",
      },
      claims: ["GYN-CC-010"],
    },
    {
      id: "cin",
      kind: "process",
      label: "Cervical intraepithelial neoplasia at the transformation zone",
      from: [{ id: "e6e7", verb: "over years produces", type: "causes" }],
      why: {
        beginner: "Abnormal cells build up in the surface layer. At this stage they have not invaded and can be removed. Screening looks for this stage.",
        student: "Dysplasia is graded by how much of the epithelial thickness is abnormal (CIN 1 to 3). Low-grade change often regresses; high-grade change may progress over years. Glandular precancer (CGIN) precedes adenocarcinoma.",
      },
      claims: ["GYN-CC-010"],
    },
    {
      id: "invasion",
      kind: "process",
      label: "Invasion through the basement membrane",
      from: [{ id: "cin", verb: "if untreated can progress to", type: "causes" }],
      predict: "The new tumour is fragile and full of new vessels. What will the woman notice first?",
      why: {
        beginner: "The abnormal cells break through into the deeper tissue. This is now cancer.",
        student: "Squamous cell carcinoma in most cases, adenocarcinoma in a substantial minority. The tumour is friable with abnormal new vessels.",
      },
      claims: ["GYN-CC-010"],
    },
    {
      id: "bleeding",
      kind: "symptom",
      label: "Postcoital and intermenstrual bleeding, discharge",
      from: [{ id: "invasion", verb: "forms a friable surface, causing", type: "causes" }],
      why: {
        beginner: "The growth bleeds easily when touched, for example during sex, and can cause a watery or smelly discharge.",
        student: "Contact bleeding, intermenstrual or postmenopausal bleeding, and a watery, blood-stained or offensive discharge from tumour necrosis. Early disease is often asymptomatic and screen-detected.",
      },
      claims: ["GYN-CC-010"],
    },
    {
      id: "biopsy",
      kind: "lab",
      label: "Colposcopy and biopsy show invasive carcinoma",
      from: [{ id: "invasion", verb: "is confirmed by", type: "reveals" }],
      why: "Colposcopy shows abnormal vessels, dense acetowhite change or an obvious tumour; histology of a biopsy confirms invasion and type.",
      claims: ["GYN-CC-010"],
    },
    {
      id: "local",
      kind: "process",
      label: "Direct and lymphatic spread in the pelvis",
      from: [{ id: "invasion", verb: "extends by", type: "causes" }],
      why: {
        beginner: "The cancer grows into nearby tissues and travels to lymph glands in the pelvis.",
        student: "Direct spread to the parametrium, vagina, bladder and rectum; lymphatic spread to pelvic then para-aortic nodes. Blood-borne spread (lung, liver, bone) is late. Stage is set by this extent.",
      },
      claims: ["GYN-CC-010"],
    },
    {
      id: "ureter",
      kind: "complication",
      label: "Ureteric obstruction and renal failure",
      from: [{ id: "local", verb: "in the parametrium compresses the ureters, causing", type: "risk" }],
      why: {
        beginner: "The tubes from the kidneys pass right beside the cervix, so the growth can block them.",
        student: "The ureters run through the parametrium close to the cervix. Bilateral obstruction causes hydronephrosis and post-renal kidney injury, a common mode of death in advanced disease.",
      },
      claims: ["GYN-CC-010"],
    },
    {
      id: "fistula",
      kind: "complication",
      label: "Pelvic pain, fistulae and heavy bleeding",
      from: [{ id: "local", verb: "into bladder, rectum and nerves causes", type: "risk" }],
      why: "Invasion of the bladder or rectum causes haematuria, rectal bleeding and vesicovaginal or rectovaginal fistulae; pelvic side wall and nerve involvement causes pain and leg swelling. Radiotherapy can also cause fistulae and vaginal stenosis.",
      claims: ["GYN-CC-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["High-risk HPV 16 and 18", "Smoking", "HIV and immunosuppression", "Not attending screening", "Early first intercourse, many partners"] },
    { label: "Types", items: ["Squamous cell carcinoma", "Adenocarcinoma"] },
    { label: "Symptoms", items: ["Postcoital bleeding", "Intermenstrual bleeding", "Postmenopausal bleeding", "Offensive discharge", "Pelvic pain (late)"] },
    { label: "Spread", items: ["Parametrium", "Vagina", "Bladder and rectum", "Pelvic and para-aortic nodes"] },
    { label: "Treatment", items: ["Cone biopsy", "Radical hysterectomy", "Trachelectomy", "Chemoradiotherapy", "Palliative care"] },
    { label: "Prevention", items: ["HPV vaccination", "Cervical screening", "Stopping smoking"] },
  ],
  presentation: {
    symptoms: [
      { text: "Bleeding after sex, between periods or after the menopause", node: "bleeding", presents: ["abnormal-vaginal-bleeding"], claims: ["GYN-CC-010"] },
      { text: "Watery, blood-stained or offensive vaginal discharge", node: "bleeding", presents: ["vaginal-discharge"] },
      { text: "No symptoms: found after an abnormal screening result", node: "cin", presents: ["abnormal-cervical-smear-result"] },
      { text: "Late: pelvic or back pain, pain during sex, leg swelling, haematuria, urine or faeces leaking through the vagina, weight loss", node: "fistula", presents: ["pelvic-pain", "painful-sexual-intercourse", "weight-loss"] },
    ],
    signs: [
      { text: "Cervix that is irregular, ulcerated, craggy or bleeds on contact", node: "invasion" },
      { text: "Hard, fixed cervix or thickened parametrium on bimanual examination", node: "local", presents: ["pelvic-mass"] },
    ],
    labs: [
      { text: "Biopsy: squamous cell carcinoma or adenocarcinoma", node: "biopsy" },
      { text: "Raised creatinine and hydronephrosis in advanced disease", node: "ureter" },
      { text: "Anaemia from chronic bleeding", node: "bleeding", presents: ["anaemia-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Speculum and bimanual examination; swabs for chlamydia and other infection",
        shows: {
          beginner: "Looking at the cervix is the key step. Infection is a common harmless cause of the same bleeding.",
          student: "An abnormal-looking cervix needs an urgent suspected cancer referral whatever the screening history. Cervical screening is a test for people without symptoms and must not be used, or waited for, to investigate symptoms. Chlamydia and ectropion are common benign causes of postcoital bleeding.",
        },
        node: "bleeding",
        claims: ["GYN-CC-020"],
      },
    ],
    confirmatory: [
      { test: "Colposcopy with biopsy", shows: "Histological proof of invasion, tumour type and grade. A cone or loop excision may be needed to measure depth in microinvasive disease.", node: "biopsy", claims: ["GYN-CC-020"] },
    ],
    definitive: [
      { test: "Staging: MRI of the pelvis, CT or PET-CT, with FBC, renal and liver function", shows: "Tumour size, parametrial and nodal involvement, hydronephrosis and distant spread, which decide between surgery and chemoradiotherapy. Examination under anaesthesia with cystoscopy is used in selected cases.", node: "local", claims: ["GYN-CC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Urgent suspected cancer referral to gynaecology or colposcopy when the cervix looks consistent with cancer", claims: ["GYN-CC-001", "GYN-CC-020"] },
      { action: "Heavy bleeding from a tumour: resuscitate, vaginal pack, tranexamic acid, and urgent gynaecological oncology review", claims: ["GYN-CC-020"] },
    ],
    firstLine: [
      { action: "Treatment planned by a gynaecological cancer multidisciplinary team according to stage, fertility wishes and fitness", claims: ["GYN-CC-020"] },
      { action: "Microinvasive disease: cone biopsy or loop excision with clear margins, or simple hysterectomy", claims: ["GYN-CC-020"] },
    ],
    definitive: [
      { action: "Early disease confined to the cervix: radical hysterectomy with pelvic lymph node assessment; radical trachelectomy for selected women who wish to keep fertility", claims: ["GYN-CC-020"] },
      { action: "Locally advanced disease: radiotherapy (external beam and brachytherapy) with concurrent cisplatin-based chemotherapy", claims: ["GYN-CC-020"] },
    ],
    escalation: [
      { action: "Metastatic or recurrent disease: systemic treatment, palliative radiotherapy for bleeding and pain, nephrostomy or ureteric stents for obstruction when appropriate, and specialist palliative care", claims: ["GYN-CC-020"] },
    ],
  },
  reasoning: [
    { answer: "The transformation zone is a site of continuous squamous metaplasia, with dividing cells exposed at the surface." },
    { answer: "Persistent high-risk HPV disables p53 and pRb; dysplasia develops and, untreated, invades." },
    { answer: "A friable tumour bleeds; local spread obstructs the ureters and invades the bladder, rectum and pelvic nerves." },
    { answer: "Postcoital, intermenstrual or postmenopausal bleeding and discharge, or no symptoms and an abnormal screening result." },
    { answer: "Cervical ectropion, cervicitis (chlamydia, gonorrhoea), cervical polyp, atrophic vaginitis, endometrial cancer, breakthrough bleeding on hormonal contraception." },
    { answer: "A cervix that looks abnormal, persistent unexplained postcoital bleeding, heavy haemorrhage, or renal failure with a pelvic mass." },
    { answer: "Confirm by biopsy, stage, then remove disease surgically if it is confined to the cervix or treat with chemoradiotherapy if it has spread beyond." },
    { answer: "Stage, the wish for future pregnancy, pregnancy itself and fitness for surgery change the plan." },
  ],
  twist: {
    change: "The same woman has a smooth, healthy-looking cervix with a red velvety ring around the os, a normal screening test last year and a positive chlamydia swab.",
    consequence: "Cancer is now unlikely. Treat the chlamydia, arrange partner notification, and review; refer only if bleeding persists after treatment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how persistent high-risk HPV infection leads to cervical cancer.",
      prompt: "Name the two viral proteins and what each disables.",
      keyPoints: ["Infection of the transformation zone", "E6 degrades p53", "E7 inactivates pRb", "Dysplasia (CIN) over years", "Invasion through the basement membrane"],
      model: "High-risk HPV infects dividing cells at the transformation zone. If it persists, E6 causes loss of p53 and E7 inactivates pRb, so damaged cells keep cycling. Dysplasia accumulates through the epithelium (CIN) and, over years, a clone breaches the basement membrane to become invasive carcinoma.",
      rule: "E6 hits p53, E7 hits Rb.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old with months of postcoital bleeding and offensive discharge presents with loin pain, a creatinine that has doubled and bilateral hydronephrosis on ultrasound.",
      prompt: "What links the bleeding and the kidneys?",
      keyPoints: ["Postcoital bleeding", "Cervical tumour", "Parametrial spread", "Bilateral ureteric obstruction"],
      model: "Locally advanced cervical cancer spreading into the parametrium and compressing both ureters, causing obstructive kidney injury.",
      answerLabel: "Cervical cancer obstructing the ureters",
      rule: "Pelvic cancer plus hydronephrosis: think cervix.",
    },
    q3: {
      kind: "investigation",
      stem: "A 34-year-old has had postcoital bleeding for two months. Her last screening test, two years ago, was normal. The cervix has an ulcerated, raised area that bleeds on touch.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent suspected cancer referral for colposcopy", why: "Correct. An abnormal-looking cervix needs direct visualisation and biopsy." },
        { text: "Repeat the cervical screening test now", why: "Screening is for asymptomatic people; a negative result does not exclude cancer and delays diagnosis.", errorType: "application" },
        { text: "Treat with silver nitrate cautery", why: "Never cauterise a suspicious lesion without histology.", errorType: "sequencing" },
        { text: "Reassure, as screening was normal two years ago", why: "Screening can miss disease, especially adenocarcinoma.", errorType: "reading" },
        { text: "Transvaginal ultrasound of the endometrium", why: "Assesses the uterus, not a visible cervical lesion.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Symptoms with a suspicious cervix bypass screening and go straight to urgent colposcopy.",
      rule: "Suspicious cervix: colposcopy, not a smear.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 52-year-old has squamous cell carcinoma of the cervix. MRI shows extension into the parametrium on both sides without distant spread.",
      lead: "Which is the standard treatment?",
      options: [
        { text: "Chemoradiotherapy", why: "Correct. Disease beyond the cervix is treated with radiotherapy and concurrent chemotherapy." },
        { text: "Loop excision of the transformation zone", why: "Treats precancer or microinvasive disease only.", errorType: "threshold" },
        { text: "Radical trachelectomy", why: "A fertility-sparing option for selected small early tumours.", errorType: "application" },
        { text: "Radical hysterectomy alone", why: "Surgery cannot clear parametrial disease and adds morbidity before the radiotherapy that would still be needed.", errorType: "sequencing" },
        { text: "Levonorgestrel intrauterine system", why: "Has no role in cervical cancer.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Surgery is for disease confined to the cervix; once the parametrium is involved, chemoradiotherapy is used.",
      rule: "Beyond the cervix: chemoradiotherapy.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 22-year-old taking the combined pill has occasional postcoital spotting. The cervix shows a symmetrical red velvety area around the os that is smooth and does not look ulcerated. Chlamydia testing is negative.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Cervical ectropion", why: "Correct. Everted columnar epithelium is common with oestrogen and bleeds on contact." },
        { text: "Cervical cancer", why: "Rare at this age and the cervix is smooth and regular; still refer if the appearance is in doubt.", errorType: "discrimination" },
        { text: "Endometrial cancer", why: "A disease of older women with unopposed oestrogen.", errorType: "knowledge" },
        { text: "Cervical intraepithelial neoplasia", why: "CIN is not visible to the naked eye and causes no symptoms.", errorType: "mechanism" },
        { text: "Atrophic vaginitis", why: "Occurs with low oestrogen, not on the combined pill.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Ectropion is the common benign cause of contact bleeding in young women on combined contraception.",
      rule: "Smooth red ring in a young pill user: ectropion.",
    },
  },
  levels: {
    "Persistent high-risk HPV infection": { beginner: "A common virus stays in the cervix for years" },
    "E6 and E7 disable p53 and pRb": { beginner: "The virus switches off the cell's brakes" },
    "Cervical intraepithelial neoplasia at the transformation zone": { beginner: "Abnormal cells build up on the surface" },
    "Invasion through the basement membrane": { beginner: "Cells break through: cancer" },
    "Postcoital and intermenstrual bleeding, discharge": { beginner: "Bleeding after sex or between periods" },
    "Colposcopy and biopsy show invasive carcinoma": { beginner: "A sample under the microscope shows cancer" },
    "Direct and lymphatic spread in the pelvis": { beginner: "It grows into nearby tissues and glands" },
    "Ureteric obstruction and renal failure": { beginner: "It blocks the tubes from the kidneys" },
    "Pelvic pain, fistulae and heavy bleeding": { beginner: "Pain, leaks and heavy bleeding" },
  },
  enquiry: {
    opening: "Most sexually active people meet HPV, yet very few develop cancer. The interesting question is what the virus needs besides itself.",
    questions: [
      {
        question: "If HPV infection is so common, why do only a few infected women develop cervical cancer?",
        status: "established",
        answer: {
          beginner: "The body's defences clear the virus in most people within a year or two. Cancer needs the virus to stay for many years, and smoking or a weak immune system makes that more likely.",
          student: "Most infections are cleared by cell-mediated immunity. Cancer requires persistence of a high-risk type, usually for a decade or more, with continued E6 and E7 expression. Smoking and immunosuppression (notably HIV) increase persistence and progression.",
          advanced: "Integration of viral DNA into the host genome, with loss of the viral regulator of E6 and E7, is a common step in progression, and host genetic changes then accumulate. Why some immunocompetent women fail to clear infection is only partly understood; viral type, viral load and local immune factors all contribute.",
        },
        discriminate: "If immunity decides persistence, cancers should be commoner and earlier in immunosuppressed women, which is what is observed.",
        limits: "Natural history data come largely from cohorts that could not ethically leave high-grade disease untreated, so progression rates are estimates.",
        claims: ["GYN-CC-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYN-CC-010", text: "Anatomy of the transformation zone; HPV types 16 and 18, E6 and p53, E7 and pRb; CIN and progression to invasion; squamous and adenocarcinoma; risk factors; symptoms and signs; routes of spread; ureteric obstruction and fistulae; benign causes of postcoital bleeding; determinants of HPV persistence. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYN-CC-001", text: "NICE NG12 (updated April 2026): consider a suspected cancer pathway referral if, on examination, the appearance of the cervix is consistent with cervical cancer.", source: "nice-ng12", locator: "Recommendation 1.5.16", review: "unreviewed" },
    { id: "GYN-CC-020", text: "Screening not to be used to investigate symptoms; colposcopy and biopsy; staging with MRI and CT or PET-CT; multidisciplinary planning; excision for microinvasive disease; radical hysterectomy or trachelectomy for early disease; chemoradiotherapy for locally advanced disease; palliation and management of haemorrhage and ureteric obstruction. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
