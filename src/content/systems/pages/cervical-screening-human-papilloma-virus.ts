import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cervical screening and human papillomavirus. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; programme ages, intervals and pathways are flagged as unchecked
 * and differ between UK nations and over time.
 */
export const cervicalScreeningHumanPapillomaVirus: TopicPage = {
  slug: "cervical-screening-human-papilloma-virus",
  vignette: {
    text:
      "A 29-year-old woman with no symptoms attends for her routine cervical screening sample. Two weeks later a letter says that high-risk human papillomavirus was found, that the cells looked normal, and that she will be invited again in 12 months. She is frightened, asks whether she has cancer, and asks whether her partner has been unfaithful.",
    question: "What does her result mean, and why is she being recalled in a year rather than treated or sent to colposcopy?",
    reveal:
      "She has a current high-risk HPV infection without cell changes. HPV is very common, is usually cleared by the immune system within a year or two, and can be detected many years after it was acquired, so it says nothing about fidelity. Only infection that persists carries a meaningful risk, so the test is repeated at 12 months; colposcopy is for abnormal cells or for infection that fails to clear.",
  },
  summary: {
    beginner:
      "Cervical screening is a test for people with no symptoms. A soft brush collects cells from the neck of the womb. The laboratory first looks for a common virus, HPV, that causes nearly all cervical cancer. If the virus is absent the risk is very low. If it is present the cells are checked, and any abnormal cells can be removed years before they could become cancer. A vaccine given at school prevents most HPV infection.",
    student:
      "The UK programme invites women and people with a cervix aged 25 to 64 and uses primary high-risk human papillomavirus (hrHPV) testing on a liquid-based sample. hrHPV negative: return to routine recall. hrHPV positive: reflex cytology on the same sample. Abnormal cytology (borderline or worse): colposcopy. hrHPV positive with normal cytology: repeat in 12 months; colposcopy if hrHPV persists at 24 months, or sooner if cytology becomes abnormal. Inadequate sample: repeat after 3 months; two consecutive inadequate samples: colposcopy. At colposcopy, cervical intraepithelial neoplasia (CIN) is graded 1 to 3 on biopsy; high-grade CIN is treated, usually by large loop excision of the transformation zone (LLETZ), with a test of cure at 6 months. Screening is not a test for symptoms. HPV vaccination is offered in early secondary school to all children.",
    advanced:
      "HPV testing is more sensitive than cytology for high-grade CIN but less specific, which is why cytology is kept as a triage step and why a persistent infection with normal cells is watched rather than treated. A negative HPV test gives longer reassurance than negative cytology, which supports longer intervals. Screening is less effective against adenocarcinoma, and overtreatment of lesions that would regress, especially CIN 2 in young women, is a real cost because excision is associated with later preterm birth.",
  },
  normal: {
    beginner: "Near the opening of the cervix, one type of lining is constantly being replaced by another. This busy area is where the virus takes hold and where the sample is taken from.",
    student:
      "The transformation zone lies between the original and current squamocolumnar junctions, where columnar epithelium undergoes squamous metaplasia. The sampling brush is rotated to sweep this zone. Most HPV infections here are cleared by cell-mediated immunity without causing lasting change.",
    advanced: "Low-risk types (6 and 11) cause genital warts and are not tested for; the high-risk group includes 16, 18 and about a dozen others.",
  },
  keyPoints: [
    "Screening is for people without symptoms; symptoms need examination and referral.",
    "The first test is for high-risk HPV; cytology is done only if HPV is found.",
    "HPV positive with abnormal cytology: colposcopy.",
    "HPV positive with normal cytology: repeat at 12 months.",
    "After treatment for CIN: test of cure at 6 months.",
  ],
  mechanism: [
    {
      id: "infection",
      kind: "trigger",
      label: "High-risk HPV infects the transformation zone",
      why: {
        beginner: "HPV is passed on by skin-to-skin sexual contact. Most people who have ever had sex catch it at some point.",
        student: "Acquired through sexual contact, including non-penetrative contact; condoms reduce but do not abolish transmission. The virus enters basal cells through micro-abrasions.",
      },
      claims: ["GYN-CSP-010"],
    },
    {
      id: "clear",
      kind: "compensation",
      label: "Immune clearance in most people",
      from: [{ id: "infection", verb: "is usually met by", type: "compensates" }],
      why: {
        beginner: "The immune system gets rid of the virus in most people, usually within a year or two, without them ever knowing.",
        student: "Cell-mediated immunity clears most infections. This is why a single positive test with normal cytology is repeated rather than acted on. Clearance is slower with smoking and immunosuppression.",
      },
      claims: ["GYN-CSP-010"],
    },
    {
      id: "persist",
      kind: "process",
      label: "Persistent infection: E6 and E7 drive cell division",
      from: [{ id: "infection", verb: "if not cleared becomes", type: "causes" }],
      why: {
        beginner: "If the virus stays, it switches off the cell's safety brakes.",
        student: "E6 promotes degradation of p53 and E7 inactivates the retinoblastoma protein, so infected cells keep dividing and accumulate abnormalities.",
      },
      claims: ["GYN-CSP-010"],
    },
    {
      id: "cin",
      kind: "process",
      label: "Cervical intraepithelial neoplasia (CIN 1 to 3)",
      from: [{ id: "persist", verb: "over years produces", type: "causes" }],
      predict: "The abnormal cells are confined to the surface layer and have not invaded. Would the woman feel or see anything?",
      why: {
        beginner: "Abnormal cells build up in the surface layer. They are not cancer and are graded by how much of the layer they fill.",
        student: "CIN 1 (lower third) usually regresses; CIN 2 and CIN 3 (two thirds to full thickness) are high grade and more likely to progress. Dyskaryosis is the cytological counterpart seen on the sample; CIN is the histological diagnosis on biopsy.",
      },
      claims: ["GYN-CSP-010"],
    },
    {
      id: "silent",
      kind: "symptom",
      label: "No symptoms during the precancerous phase",
      from: [{ id: "cin", verb: "is confined to the epithelium, so there are", type: "causes" }],
      why: {
        beginner: "Nothing can be felt or seen. That is why a test is needed, and why bleeding or discharge is a reason to be examined, not to wait for screening.",
        student: "CIN causes no bleeding, pain or visible change to the naked eye. The long silent phase is what makes cervical cancer suitable for screening.",
      },
      claims: ["GYN-CSP-010"],
    },
    {
      id: "test",
      kind: "lab",
      label: "hrHPV detected, then dyskaryosis on cytology",
      from: [
        { id: "persist", verb: "is detected as", type: "reveals" },
        { id: "cin", verb: "sheds abnormal cells, seen as", type: "reveals" },
      ],
      why: {
        beginner: "The laboratory looks for the virus first. Only if it is there do they look at the cells under a microscope.",
        student: "Primary hrHPV testing with reflex liquid-based cytology. Cytology is reported as negative, borderline, low-grade or high-grade dyskaryosis, or possible invasion or glandular neoplasia.",
      },
      claims: ["GYN-CSP-020"],
    },
    {
      id: "colp",
      kind: "sign",
      label: "Acetowhite, iodine-negative areas at colposcopy",
      from: [{ id: "cin", verb: "has dense nuclei and little glycogen, seen as", type: "reveals" }],
      why: {
        beginner: "Under magnification, dilute vinegar turns abnormal areas white and iodine fails to stain them brown, so the doctor knows where to take a sample.",
        student: "Acetic acid whitens areas with a high nuclear density; Lugol's iodine is not taken up by glycogen-poor abnormal epithelium. Abnormal vessel patterns (mosaicism, punctation) suggest higher grade. Biopsy gives the grade.",
      },
      claims: ["GYN-CSP-010"],
    },
    {
      id: "cancer",
      kind: "complication",
      label: "Invasive cervical cancer if high-grade CIN is left",
      from: [{ id: "cin", verb: "untreated can progress over years to", type: "risk" }],
      why: "A proportion of high-grade lesions breach the basement membrane, typically after many years. Removing the transformation zone interrupts this.",
      claims: ["GYN-CSP-010"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Harms of screening and treatment",
      from: [{ id: "test", verb: "leads to follow-up and excision, with", type: "risk" }],
      why: {
        beginner: "Results can cause worry, and removing part of the cervix slightly raises the chance of a later baby coming early.",
        student: "Anxiety, false positives and treatment of lesions that would have regressed. Excision can cause bleeding, infection and cervical stenosis, and is associated with mid-trimester loss and preterm birth, more so with deeper or repeated excisions.",
      },
      claims: ["GYN-CSP-010"],
    },
  ],
  mindMap: [
    { label: "HPV types", items: ["High risk: 16, 18 and others", "Low risk: 6 and 11 (warts)"] },
    { label: "Results", items: ["hrHPV negative", "hrHPV positive, cytology negative", "hrHPV positive, cytology abnormal", "Inadequate sample"] },
    { label: "Cytology grades", items: ["Borderline change", "Low-grade dyskaryosis", "High-grade dyskaryosis", "Possible invasive or glandular neoplasia"] },
    { label: "Colposcopy", items: ["Acetic acid", "Lugol's iodine", "Punch biopsy", "LLETZ", "Cone biopsy"] },
    { label: "Special situations", items: ["Pregnancy: defer", "HIV: more frequent screening", "After total hysterectomy", "Symptoms: not a screening matter"] },
    { label: "Prevention", items: ["HPV vaccination at school", "Stopping smoking", "Attending screening"] },
  ],
  presentation: {
    symptoms: [
      { text: "No symptoms: an invitation or result letter", node: "silent", presents: ["abnormal-cervical-smear-result"], claims: ["GYN-CSP-010"] },
      { text: "Anxiety about the meaning of an HPV-positive result", node: "harm" },
      { text: "Bleeding after sex, between periods or after the menopause is not a screening matter: examine and refer", node: "cancer", presents: ["abnormal-vaginal-bleeding"] },
    ],
    signs: [
      { text: "Cervix looks normal to the naked eye with CIN", node: "silent" },
      { text: "Colposcopy: acetowhite epithelium, failure to stain with iodine, mosaic or punctate vessels", node: "colp" },
    ],
    labs: [
      { text: "hrHPV positive or negative", node: "test" },
      { text: "Cytology: negative, borderline, low-grade or high-grade dyskaryosis", node: "test" },
      { text: "Biopsy: CIN 1, 2 or 3, or cervical glandular intraepithelial neoplasia", node: "cin" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Liquid-based cervical sample tested for hrHPV",
        shows: {
          beginner: "If the virus is not found, the chance of cancer developing before the next test is very low.",
          student: "Offered from age 25 to 64. hrHPV negative: routine recall (now every 5 years in the UK nations; England moved those aged 25 to 49 from 3-yearly recall in 2025). hrHPV positive: cytology is done on the same sample.",
        },
        node: "test",
        claims: ["GYN-CSP-020"],
      },
    ],
    confirmatory: [
      {
        test: "Reflex cytology on hrHPV-positive samples",
        shows: "Abnormal (borderline or worse): refer to colposcopy. Negative: repeat hrHPV at 12 months; if still positive with negative cytology, repeat again at 12 months; if still positive at 24 months, refer to colposcopy.",
        node: "test",
        claims: ["GYN-CSP-020"],
      },
      { test: "Repeat sample after an inadequate result", shows: "Repeat after 3 months so the epithelium can regenerate; two consecutive inadequate samples lead to colposcopy.", node: "test", claims: ["GYN-CSP-020"] },
    ],
    definitive: [
      { test: "Colposcopy with directed biopsy", shows: "Locates the lesion with acetic acid and iodine and gives a histological grade of CIN, or shows invasion.", node: "colp", claims: ["GYN-CSP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Explain an HPV-positive result: common, usually clears, not a sign of infidelity, not cancer; no treatment exists for the virus itself; advise stopping smoking", claims: ["GYN-CSP-001", "GYN-CSP-020"] },
      { action: "Anyone with symptoms or a cervix that looks abnormal is examined and referred, whatever their screening history", claims: ["GYN-CSP-001"] },
    ],
    firstLine: [
      { action: "CIN 1: usually observed with follow-up, because most regress", claims: ["GYN-CSP-001", "GYN-CSP-020"] },
      { action: "CIN 2 or 3: large loop excision of the transformation zone under local anaesthetic; selected CIN 2 may be monitored", claims: ["GYN-CSP-020"] },
    ],
    definitive: [
      { action: "Test of cure: a sample 6 months after treatment; hrHPV negative returns to recall, hrHPV positive returns to colposcopy", claims: ["GYN-CSP-020"] },
      { action: "Glandular abnormalities or suspected invasion: cone biopsy and gynaecological oncology involvement", claims: ["GYN-CSP-020"] },
    ],
    escalation: [
      { action: "Pregnancy: defer routine screening until about 12 weeks after delivery; abnormal results in pregnancy are assessed by colposcopy, with treatment usually postponed", claims: ["GYN-CSP-020"] },
      { action: "HIV-positive women are screened more often (annually); primary prevention is HPV vaccination offered in early secondary school", claims: ["GYN-CSP-001", "GYN-CSP-020"] },
    ],
  },
  reasoning: [
    { answer: "The transformation zone undergoes continuous metaplasia; HPV infections there are common and usually cleared." },
    { answer: "Persistent high-risk HPV disables p53 and the retinoblastoma protein, producing CIN." },
    { answer: "CIN is silent; untreated high-grade CIN can become invasive cancer over years." },
    { answer: "As a result letter in someone with no symptoms: hrHPV status with or without cytology." },
    { answer: "For an abnormal result: transient HPV infection, CIN of each grade, glandular neoplasia, invasive cancer, or inflammatory and atrophic change giving borderline cytology." },
    { answer: "Symptoms, a suspicious-looking cervix, high-grade dyskaryosis, or cytology suggesting invasion or glandular neoplasia need urgent colposcopy." },
    { answer: "Test for the cause first (HPV), triage with cytology, look with colposcopy, and remove only lesions likely to progress." },
    { answer: "Pregnancy, immunosuppression, previous treatment for CIN and symptoms each change the pathway." },
  ],
  twist: {
    change: "The same woman's letter instead reports high-risk HPV with high-grade dyskaryosis.",
    consequence: "She is referred to colposcopy promptly rather than recalled in 12 months: biopsy is likely to show CIN 2 or 3, which is treated by loop excision and followed by a test of cure at 6 months.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the screening programme tests for HPV first and looks at cells only if HPV is found.",
      prompt: "Think about cause, sensitivity and specificity.",
      keyPoints: ["HPV causes almost all cervical cancer", "HPV test is more sensitive than cytology", "Most infections are transient, so HPV alone is not specific", "Cytology triages who needs colposcopy", "A negative HPV test gives long reassurance"],
      model: "Persistent high-risk HPV is the necessary cause of nearly all cervical cancer, so its absence means very low risk for years. The HPV test is more sensitive than cytology but many positives are transient infections, so cytology is used as a second step to find those with cell changes who need colposcopy now, while the rest are retested to see whether the infection clears.",
      rule: "Sensitive test first, specific test second.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman's sample is hrHPV positive with negative cytology for the third year running (at baseline, 12 months and 24 months).",
      prompt: "What happens next?",
      keyPoints: ["Persistent hrHPV", "Normal cytology each time", "24 months of persistence", "Refer to colposcopy"],
      model: "Refer to colposcopy. Infection that persists at 24 months carries enough risk to justify direct inspection even though cytology is normal.",
      answerLabel: "Colposcopy",
      rule: "Persistent HPV at 24 months: colposcopy.",
    },
    q3: {
      kind: "management",
      stem: "A 31-year-old's routine sample is reported as hrHPV positive with low-grade dyskaryosis. She has no symptoms.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Refer to colposcopy", why: "Correct. hrHPV with any abnormal cytology goes to colposcopy." },
        { text: "Repeat the sample in 12 months", why: "That is the pathway for hrHPV positive with negative cytology.", errorType: "discrimination" },
        { text: "Repeat the sample in 3 months", why: "That is the pathway for an inadequate sample.", errorType: "discrimination" },
        { text: "Return to routine recall", why: "Only for an hrHPV-negative result.", errorType: "sequencing" },
        { text: "Arrange loop excision without colposcopy", why: "Treatment follows colposcopic assessment and usually biopsy.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "The combination of hrHPV and abnormal cells of any grade triggers colposcopy.",
      rule: "HPV plus abnormal cells: colposcopy.",
    },
    q4: {
      kind: "management",
      stem: "A 27-year-old is 10 weeks pregnant and receives her first invitation for routine cervical screening. She has no symptoms and no previous abnormal results.",
      lead: "What should she be advised?",
      options: [
        { text: "Defer the test until about 12 weeks after delivery", why: "Correct. Routine screening is postponed because pregnancy makes samples harder to interpret." },
        { text: "Have the test now, as pregnancy raises cancer risk", why: "Pregnancy does not raise the risk, and results are harder to interpret.", errorType: "knowledge" },
        { text: "Have the test at 28 weeks", why: "There is no advantage to sampling later in pregnancy.", errorType: "threshold" },
        { text: "She no longer needs screening after childbirth", why: "Screening continues as normal afterwards.", errorType: "knowledge" },
        { text: "Refer directly to colposcopy", why: "Colposcopy is for abnormal results or symptoms.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Routine samples wait until after pregnancy; overdue follow-up of a previous abnormality is handled differently.",
      rule: "Routine screening waits until after pregnancy.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 44-year-old whose screening was normal 18 months ago reports six weeks of bleeding after sex.",
      lead: "Which is the most appropriate action?",
      options: [
        { text: "Speculum examination, infection tests and referral if the cervix looks abnormal or bleeding persists", why: "Correct. Symptoms are assessed clinically, outside the screening programme." },
        { text: "Bring forward her next screening test", why: "Screening is not a diagnostic test and can be falsely reassuring.", errorType: "application" },
        { text: "Reassure her because screening was normal", why: "A normal screen does not exclude cancer, particularly adenocarcinoma.", errorType: "reading" },
        { text: "Offer HPV vaccination", why: "Vaccination does not treat or investigate symptoms.", errorType: "knowledge" },
        { text: "Wait for her routine recall", why: "Delays diagnosis.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Screening is for the asymptomatic. Symptoms need a look at the cervix now.",
      rule: "Symptoms: examine, do not screen.",
      safetyCritical: true,
    },
  },
  levels: {
    "High-risk HPV infects the transformation zone": { beginner: "A common virus infects the cervix" },
    "Immune clearance in most people": { beginner: "Most people's bodies clear it" },
    "Persistent infection: E6 and E7 drive cell division": { beginner: "If it stays, it switches off the cell's brakes" },
    "Cervical intraepithelial neoplasia (CIN 1 to 3)": { beginner: "Abnormal cells build up on the surface" },
    "No symptoms during the precancerous phase": { beginner: "Nothing can be felt or seen" },
    "hrHPV detected, then dyskaryosis on cytology": { beginner: "The test finds the virus, then abnormal cells" },
    "Acetowhite, iodine-negative areas at colposcopy": { beginner: "A close look shows where the abnormal cells are" },
    "Invasive cervical cancer if high-grade CIN is left": { beginner: "Left alone, some turn into cancer" },
    "Harms of screening and treatment": { beginner: "Worry, and side effects of treatment" },
  },
  enquiry: {
    opening: "Children who were vaccinated against HPV at school are now reaching screening age, which raises the question of what screening is still for.",
    questions: [
      {
        question: "Will vaccinated generations still need cervical screening, and how often?",
        status: "emerging",
        answer: {
          beginner: "For now, yes. The vaccine prevents most but not all of the virus types that cause cancer, and not everyone was vaccinated. In future, screening may be needed far less often.",
          student: "Vaccination before exposure prevents infection with the types that cause most cancers, and population data from the UK show large falls in high-grade CIN and cervical cancer in vaccinated cohorts. Screening continues because the vaccine does not cover every high-risk type, uptake is incomplete, and it does not clear existing infection.",
          advanced: "As the prevalence of disease falls, the positive predictive value of any screening test falls with it, so the balance shifts towards harms: more false positives per cancer prevented. Modelling supports fewer lifetime tests for vaccinated cohorts, and self-sampling for HPV may reach those who do not attend. How to run one programme for mixed vaccinated and unvaccinated populations is unresolved.",
        },
        discriminate: "Cancer rates by vaccination status and by number of screens attended, followed for decades, would show how few screens give adequate protection.",
        limits: "The oldest vaccinated cohorts are still young relative to the usual age of cervical cancer, so long-term protection is extrapolated.",
        claims: ["GYN-CSP-010", "GYN-CSP-020"],
      },
    ],
  },
  sources: [S.cksCervicalCancer, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYN-CSP-010", text: "The transformation zone; HPV types, transmission, clearance and persistence; E6, E7, p53 and the retinoblastoma protein; CIN grades and natural history; dyskaryosis; colposcopic appearances with acetic acid and iodine; progression to cancer; harms of screening and excision including preterm birth; principles of sensitivity and specificity in screening; effect of vaccination. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYN-CSP-001", text: "Cervical cancer arises in the transformation zone; CIN1 usually regresses but can progress to CIN2 or 3; cancer is high-grade dysplasia breaching the basement membrane, mostly squamous cell carcinoma or adenocarcinoma. Persistent infection with one of about 15 high-risk HPV types is the main cause (HPV in 99%; types 16 and 18 at least two-thirds); only about 10% of infections persist, with 1 to 10 years to precancer. Risks: greater HPV exposure (early first intercourse) and impaired immunity (transplant, HIV). UK peak incidence 30 to 34 years. Suspect with abnormal bleeding or discharge not due to infection, pelvic pain or dyspareunia, postmenopausal bleeding not due to HRT, or an abnormal-looking cervix: urgent suspected cancer referral to colposcopy or gynaecological oncology. After diagnosis consider HIV testing and advise stopping smoking. Prevention: cervical screening, HPV vaccination, condoms and safer sex.", source: "nice-cks-cervical-cancer-hpv", locator: "CKS Cervical cancer and HPV: Summary", review: "unreviewed" },
    { id: "GYN-CSP-020", text: "Eligible ages 25 to 64 and recall intervals; primary hrHPV testing with reflex cytology; colposcopy for hrHPV with abnormal cytology; 12-month repeats for hrHPV with negative cytology and colposcopy at 24 months of persistence; repeat after 3 months for inadequate samples and colposcopy after two; management of CIN by observation or loop excision; test of cure at 6 months; deferral in pregnancy until about 12 weeks after delivery; annual screening with HIV; school HPV vaccination; symptoms managed outside screening. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
