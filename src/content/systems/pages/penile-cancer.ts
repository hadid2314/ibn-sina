import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Penile cancer. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against NICE.
 */
export const penileCancer: TopicPage = {
  slug: "penile-cancer",
  vignette: {
    text:
      "A 67-year-old man who smokes has had a tight foreskin that he has been unable to pull back for several years. For three months there has been a foul-smelling, blood-stained discharge from under it, and he can feel a firm lump through the foreskin near the tip. Two courses of antifungal cream and one of antibiotics have made no difference. There is a firm, non-tender 2 cm lymph node in his right groin.",
    question: "Why has this been treated as an infection for so long, and what must be assumed now?",
    reveal:
      "Squamous cell carcinoma of the penis until proven otherwise. A tight foreskin hides the glans, so a tumour beneath it shows only as discharge, bleeding or a lump, and looks like balanitis. Failure to respond to treatment, a palpable mass and a firm groin node are the warning signs. He needs an urgent suspected cancer referral; the lesion must be exposed and biopsied, and the groin nodes staged, in a specialist centre.",
  },
  summary: {
    beginner:
      "Penile cancer is a rare cancer of the skin of the penis, usually on the head or the foreskin. It shows as a sore, a red patch or a lump that does not heal, sometimes hidden under a tight foreskin. Caught early it can be removed while keeping most of the penis. It spreads first to the glands in the groin, so these are always checked.",
    student:
      "Almost all penile cancers are squamous cell carcinomas (SCC) of the glans or prepuce. Risk factors: human papillomavirus (HPV, especially type 16), phimosis and chronic inflammation, lichen sclerosus, smoking and immunosuppression including HIV; circumcision in childhood is protective. The precursor is penile intraepithelial neoplasia (PeIN). It presents as a non-healing ulcer, plaque or lump, bleeding or offensive discharge, often beneath a phimotic foreskin, with or without inguinal lymphadenopathy. Diagnosis is by biopsy. Spread is stepwise through the inguinal then pelvic nodes, and nodal status is the main determinant of survival. Treatment in a specialist centre is organ-preserving surgery where possible, partial or total penectomy for advanced disease, and surgical staging and clearance of the groin nodes.",
    advanced:
      "There are two broad pathways: HPV-driven (viral oncoproteins E6 and E7 inactivating p53 and Rb, with p16 overexpression as a marker) and HPV-independent, arising from chronic inflammation such as lichen sclerosus. Clinical examination of the groin is unreliable in both directions: palpable nodes are often reactive to an infected tumour, and impalpable nodes may hold micrometastases, which is why sentinel node biopsy is used. Delay in presentation, driven by embarrassment and by lesions hidden under a phimotic foreskin, is a major determinant of stage.",
  },
  normal: {
    beginner: "The head of the penis and the inside of the foreskin are covered by thin, moist skin. The foreskin normally slides back so the area can be seen and washed.",
    student:
      "The glans and inner prepuce are lined by squamous epithelium. Lymph from the penile skin and glans drains to the superficial and then deep inguinal nodes on both sides, and from there to the pelvic nodes.",
    advanced: "Lymphatic drainage crosses the midline at the base of the penis, so a lateral tumour can spread to either groin. Pelvic nodes are involved only after inguinal nodes; skip spread is very uncommon.",
  },
  keyPoints: [
    "A penile sore, red patch or lump that does not heal needs biopsy, not repeated creams.",
    "Phimosis is both a risk factor and a hiding place: a tumour may show only as discharge or bleeding from under a tight foreskin.",
    "Nearly all are squamous cell carcinomas; HPV, lichen sclerosus, smoking and immunosuppression are the main risks.",
    "Spread is to the inguinal nodes first, on either side; nodal stage determines prognosis.",
    "Treatment aims to preserve the penis where it is safe; care is centralised in specialist centres.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "HPV, chronic inflammation under the foreskin, smoking",
      why: {
        beginner: "A wart virus, or long-standing soreness under a tight foreskin, damages the skin cells over years. Smoking adds to the risk.",
        student: "High-risk HPV (notably type 16), phimosis with retained smegma and chronic balanitis, lichen sclerosus, smoking and immunosuppression. Neonatal or childhood circumcision is protective, largely by preventing phimosis.",
      },
      claims: ["MH-PEN-010"],
    },
    {
      id: "pein",
      kind: "process",
      label: "Penile intraepithelial neoplasia",
      from: [{ id: "risk", verb: "over years produces", type: "causes" }],
      why: {
        beginner: "The skin cells become abnormal but have not yet grown deeper. It looks like a red velvety or scaly patch.",
        student: "Full-thickness dysplasia confined above the basement membrane (carcinoma in situ). Seen as a persistent red velvety plaque on the glans or inner prepuce, or a scaly plaque on the shaft.",
      },
      claims: ["MH-PEN-010"],
    },
    {
      id: "scc",
      kind: "process",
      label: "Invasive squamous cell carcinoma",
      from: [{ id: "pein", verb: "breaches the basement membrane to become", type: "causes" }],
      why: {
        beginner: "The abnormal cells break through into deeper tissue and form a cancer.",
        student: "Invasion through the lamina propria into corpus spongiosum, then corpus cavernosum and urethra. Depth, grade and lymphovascular invasion predict nodal spread.",
      },
      claims: ["MH-PEN-010"],
    },
    {
      id: "lesion",
      kind: "sign",
      label: "Non-healing ulcer, plaque or lump on the glans or foreskin",
      from: [{ id: "scc", verb: "appears as", type: "causes" }],
      why: "An indurated ulcer with a raised edge, a warty exophytic growth or a flat red plaque, usually painless, on the glans, coronal sulcus or prepuce.",
      claims: ["MH-PEN-010"],
    },
    {
      id: "hidden",
      kind: "symptom",
      label: "Bleeding or foul discharge from under a tight foreskin",
      from: [{ id: "scc", verb: "when hidden by phimosis, shows only as", type: "causes" }],
      predict: "The tumour cannot be seen because the foreskin will not retract. What would the man notice instead?",
      why: {
        beginner: "The cancer breaks down and becomes infected, so blood and smelly discharge leak out even though the lump cannot be seen.",
        student: "Ulceration and secondary infection beneath a non-retractile prepuce mimic balanitis. A new phimosis in an adult, or a palpable mass through the foreskin, should prompt exposure of the glans.",
      },
      claims: ["MH-PEN-010"],
    },
    {
      id: "biopsy",
      kind: "lab",
      label: "Biopsy shows squamous cell carcinoma",
      from: [{ id: "lesion", verb: "is confirmed by", type: "reveals" }],
      why: "Histology confirms the diagnosis and gives grade, depth and lymphovascular invasion, which guide local treatment and the approach to the groin nodes.",
      claims: ["MH-PEN-020"],
    },
    {
      id: "nodes",
      kind: "sign",
      label: "Inguinal lymph node enlargement",
      from: [{ id: "scc", verb: "spreads by lymphatics to cause", type: "causes" }],
      why: {
        beginner: "Cancer cells travel to the glands in the groin, which may become firm and enlarged. Infection of the sore can also swell them.",
        student: "Stepwise spread to superficial then deep inguinal nodes, either side, then pelvic nodes. Palpable nodes may be metastatic or reactive; impalpable nodes may still contain tumour.",
      },
      claims: ["MH-PEN-010"],
    },
    {
      id: "advanced",
      kind: "complication",
      label: "Local destruction, fungating groin nodes, distant spread",
      from: [
        { id: "scc", verb: "untreated progresses to", type: "risk" },
        { id: "nodes", verb: "untreated progress to", type: "risk" },
      ],
      why: "Invasion of the urethra and corpora causes obstruction and loss of the organ. Nodal disease can ulcerate through the skin and erode femoral vessels. Blood-borne spread to lung, liver and bone is late.",
      claims: ["MH-PEN-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["HPV", "Phimosis", "Lichen sclerosus", "Smoking", "Immunosuppression", "Poor hygiene"] },
    { label: "Looks like", items: ["Non-healing ulcer", "Red velvety plaque", "Warty growth", "Lump under the foreskin"] },
    { label: "Differentials", items: ["Balanitis", "Genital herpes", "Syphilis", "Genital warts", "Lichen sclerosus", "Lichen planus", "Psoriasis"] },
    { label: "Staging", items: ["Biopsy", "MRI of the penis", "Groin ultrasound and needle sampling", "Sentinel node biopsy", "CT"] },
    { label: "Treatment", items: ["Topical or laser for PeIN", "Circumcision", "Glansectomy", "Partial or total penectomy", "Inguinal lymphadenectomy", "Chemotherapy and radiotherapy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painless sore, red patch or lump on the penis that does not heal", node: "lesion", presents: ["urethral-discharge-and-genital-ulcers-warts", "skin-lesion"] },
      { text: "Bleeding or offensive discharge from under the foreskin", node: "hidden" },
      { text: "New inability to retract the foreskin in an adult", node: "hidden", presents: ["phimosis-paraphimosis-presentation"] },
      { text: "Lump in the groin", node: "nodes", presents: ["lump-in-groin"] },
    ],
    signs: [
      { text: "Indurated ulcer or exophytic growth on the glans, coronal sulcus or prepuce", node: "lesion", presents: ["skin-ulcer-s"] },
      { text: "Persistent red velvety plaque on the glans", node: "pein" },
      { text: "Firm inguinal lymph nodes, one or both sides", node: "nodes", presents: ["lymphadenopathy"] },
      { text: "Fixed or ulcerating groin mass, weight loss", node: "advanced", presents: ["weight-loss"] },
    ],
    labs: [
      { text: "Biopsy: squamous cell carcinoma or PeIN", node: "biopsy" },
      { text: "Negative tests for sexually transmitted infection in a lesion that persists", node: "lesion" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Examination of the whole penis with the foreskin retracted where possible, and of both groins",
        shows: {
          beginner: "The lesion and any swollen glands. If the foreskin will not go back, that itself needs sorting out so the skin underneath can be seen.",
          student: "Site, size, fixity and involvement of the urethral meatus; inguinal nodes on both sides. A non-retractile foreskin with a palpable mass or discharge needs specialist assessment rather than blind treatment.",
        },
        node: "lesion",
        claims: ["MH-PEN-020"],
      },
      { test: "Tests for sexually transmitted infection (including syphilis serology and a swab for herpes) when an infective ulcer is possible", shows: "A treatable infective cause; a lesion that persists after treatment still needs referral.", node: "lesion", claims: ["MH-PEN-020"] },
    ],
    confirmatory: [
      { test: "Biopsy of the lesion", shows: "Confirms SCC or PeIN with grade and depth.", node: "biopsy", claims: ["MH-PEN-020"] },
    ],
    definitive: [
      { test: "MRI of the penis for local staging when the extent is unclear", shows: "Invasion of the corpora or urethra, which decides how much tissue can be preserved.", node: "scc", claims: ["MH-PEN-020"] },
      { test: "Groin staging: ultrasound with needle sampling of palpable nodes; sentinel node biopsy when nodes are impalpable and the tumour is not low risk; CT for pelvic nodes and distant disease", shows: "Nodal and distant stage.", node: "nodes", claims: ["MH-PEN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Urgent suspected cancer referral for a penile mass or ulcer when infection has been excluded or has not resolved with treatment, and for unexplained persistent symptoms of the glans or foreskin", claims: ["MH-PEN-001"] },
    ],
    firstLine: [
      { action: "Management by a specialist penile cancer multidisciplinary team", claims: ["MH-PEN-020"] },
      { action: "PeIN and small superficial tumours: penis-preserving treatment such as topical chemotherapy or immunotherapy, laser, circumcision, wide local excision or glans resurfacing, with close follow-up", claims: ["MH-PEN-020"] },
    ],
    definitive: [
      { action: "Invasive tumours: glansectomy, or partial or total penectomy when preservation is not safe, with reconstruction where possible", claims: ["MH-PEN-020"] },
      { action: "Groin nodes: inguinal lymphadenectomy for proven nodal disease; sentinel node biopsy to stage impalpable nodes", claims: ["MH-PEN-020"] },
    ],
    escalation: [
      { action: "Advanced nodal or metastatic disease: chemotherapy and radiotherapy; palliative care for symptom control", claims: ["MH-PEN-020"] },
      { action: "Psychological and psychosexual support, and help to stop smoking, throughout", claims: ["MH-PEN-020"] },
    ],
  },
  reasoning: [
    { answer: "The glans and inner foreskin are covered by squamous epithelium and drain to the inguinal nodes on both sides." },
    { answer: "HPV or chronic inflammation causes dysplasia (PeIN) that progresses to invasive squamous cell carcinoma." },
    { answer: "Local invasion of the corpora and urethra, stepwise spread to inguinal then pelvic nodes, and late distant metastasis." },
    { answer: "An older man with a non-healing penile lesion, or discharge and bleeding beneath a tight foreskin, with or without a groin node." },
    { answer: "Balanitis, genital herpes, primary syphilis, genital warts, lichen sclerosus, lichen planus, psoriasis and fixed drug eruption." },
    { answer: "Failure to heal with treatment, induration, bleeding, new adult phimosis with a mass, and firm groin nodes." },
    { answer: "Biopsy early, stage the primary and the groins, preserve the organ when it is safe, and treat nodal disease surgically because it determines survival." },
    { answer: "Depth of invasion and nodal status: superficial disease allows preservation; invasion of the corpora or involved nodes needs more extensive surgery and often chemotherapy or radiotherapy." },
  ],
  twist: {
    change: "A 26-year-old man has several shallow, very painful ulcers on the glans that appeared four days after a flu-like illness, with tender groin nodes.",
    consequence: "Multiple painful ulcers of acute onset in a young man suggest genital herpes, not cancer. Test and treat in a sexual health service. If any lesion persists after treatment, it still needs referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why phimosis is linked to penile cancer and why it delays the diagnosis.",
      prompt: "Think about what happens under a foreskin that cannot be retracted.",
      keyPoints: ["Cannot clean beneath the foreskin: retained smegma and chronic inflammation", "Chronic inflammation and lichen sclerosus promote dysplasia", "HPV infection persists in the moist preputial space", "The tumour is hidden, so it presents late with discharge, bleeding or a lump"],
      model: "A non-retractile foreskin prevents hygiene, so smegma is retained and the glans and inner prepuce are chronically inflamed; lichen sclerosus often coexists. Chronic inflammation and persistent HPV infection drive dysplasia and then invasive carcinoma. The same foreskin hides the lesion, so the man and his doctor see only discharge or bleeding, which is treated as balanitis.",
      rule: "Phimosis causes it and conceals it.",
    },
    q2: {
      kind: "recognition",
      stem: "A 58-year-old man has had a well-defined, red, velvety plaque on the glans for eight months. It is painless and has not responded to steroid or antifungal creams.",
      prompt: "What is the likely diagnosis and what does it need?",
      keyPoints: ["Persistent red velvety plaque", "No response to topical treatment", "Carcinoma in situ", "Biopsy and specialist referral"],
      model: "Penile intraepithelial neoplasia (carcinoma in situ of the glans). It needs biopsy to confirm and to exclude invasion, and treatment in a specialist service.",
      answerLabel: "Penile intraepithelial neoplasia",
      rule: "A red patch that will not go: biopsy.",
    },
    q3: {
      kind: "management",
      stem: "A 64-year-old man has a 1.5 cm painless, indurated ulcer on the glans that has been present for 10 weeks. Tests for sexually transmitted infection are negative.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent suspected cancer referral", why: "Correct. A persistent penile ulcer with infection excluded needs urgent specialist assessment and biopsy." },
        { text: "Topical steroid and review in six weeks", why: "Delays the diagnosis of a probable cancer.", errorType: "threshold" },
        { text: "Oral aciclovir", why: "Herpes ulcers are multiple, painful and short-lived, and testing was negative.", errorType: "discrimination" },
        { text: "Routine dermatology referral", why: "The right concern but the wrong urgency and service.", errorType: "sequencing" },
        { text: "Reassure, as the ulcer is painless", why: "Painlessness is typical of malignancy, not reassuring.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Painless, indurated and persistent are the features of malignancy.",
      rule: "Persistent penile ulcer: refer urgently.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A man with a biopsy-proven squamous cell carcinoma of the glans has no palpable lymph nodes.",
      lead: "To which nodes is the tumour most likely to spread first?",
      options: [
        { text: "Inguinal nodes", why: "Correct. The penile skin and glans drain to the superficial then deep inguinal nodes, on either side." },
        { text: "Para-aortic nodes", why: "That is the drainage of the testis.", errorType: "discrimination" },
        { text: "Internal iliac nodes", why: "Pelvic nodes are involved only after the inguinal nodes.", errorType: "sequencing" },
        { text: "Supraclavicular nodes", why: "A site of late, distant spread.", errorType: "sequencing" },
        { text: "Mesenteric nodes", why: "These drain the bowel.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Penis to inguinal nodes; testis to para-aortic nodes. Impalpable nodes may still hold tumour, which is why they are staged surgically.",
      rule: "Penis to groin, testis to para-aortic.",
    },
    q5: {
      kind: "discrimination",
      stem: "A public health team is reviewing how to reduce the incidence of penile cancer.",
      lead: "Which factor is most strongly established as increasing risk?",
      options: [
        { text: "Persistent infection with high-risk human papillomavirus", why: "Correct. HPV, especially type 16, is found in a large proportion of tumours." },
        { text: "Circumcision in infancy", why: "This is protective.", errorType: "knowledge" },
        { text: "Vasectomy", why: "No established link.", errorType: "guessing" },
        { text: "Benign prostatic hyperplasia", why: "Unrelated.", errorType: "guessing" },
        { text: "Use of alpha-blockers", why: "Unrelated.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "HPV, phimosis, lichen sclerosus, smoking and immunosuppression are the main risk factors.",
      rule: "HPV and phimosis.",
    },
  },
  levels: {
    "HPV, chronic inflammation under the foreskin, smoking": { beginner: "Wart virus, long-term soreness, smoking" },
    "Penile intraepithelial neoplasia": { beginner: "Abnormal skin cells that have not spread deeper" },
    "Invasive squamous cell carcinoma": { beginner: "Skin cancer growing into deeper tissue" },
    "Non-healing ulcer, plaque or lump on the glans or foreskin": { beginner: "A sore or lump that does not heal" },
    "Bleeding or foul discharge from under a tight foreskin": { beginner: "Blood or smelly discharge from under a tight foreskin" },
    "Biopsy shows squamous cell carcinoma": { beginner: "A sample under the microscope shows cancer" },
    "Inguinal lymph node enlargement": { beginner: "Swollen glands in the groin" },
    "Local destruction, fungating groin nodes, distant spread": { beginner: "Damage to the penis and spread elsewhere" },
  },
  enquiry: {
    opening: "The same virus family causes most cervical cancer, and vaccination against it is now offered to boys as well as girls.",
    questions: [
      {
        question: "Will HPV vaccination of boys prevent penile cancer?",
        status: "emerging",
        answer: {
          beginner: "It should prevent some, because part of penile cancer is caused by the virus. It will take many years to see, because the cancer is rare and appears late in life.",
          student: "Only a proportion of penile cancers are HPV-driven; the remainder arise from chronic inflammation and lichen sclerosus, which vaccination does not affect. Vaccination reduces HPV infection and genital warts in men, so a fall in HPV-related penile cancer is expected but not yet demonstrated directly.",
          advanced: "Because penile cancer is rare and has a long latency, trials use infection and precursor lesions as surrogate end points. The size of any effect depends on the HPV-attributable fraction in a given population, and HPV-independent tumours will need separate prevention through treatment of phimosis and lichen sclerosus and smoking cessation.",
        },
        discriminate: "Long-term cancer registry data comparing vaccinated and unvaccinated birth cohorts, with tumours typed for HPV, would show whether HPV-positive cases fall while HPV-negative cases do not.",
        limits: "The proportion of penile cancer attributable to HPV varies between studies and populations.",
        claims: ["MH-PEN-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "MH-PEN-010", text: "Squamous histology, risk factors (HPV, phimosis, lichen sclerosus, smoking, immunosuppression) and the protective effect of childhood circumcision, penile intraepithelial neoplasia, HPV-dependent and HPV-independent pathways, clinical appearance, concealment by phimosis, lymphatic drainage to inguinal then pelvic nodes and the prognostic weight of nodal status. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MH-PEN-001", text: "NICE NG12 (updated April 2026): consider a suspected cancer pathway referral for a penile mass or ulcerated lesion when a sexually transmitted infection has been excluded, or a lesion that persists after treatment for a sexually transmitted infection, and for unexplained or persistent symptoms of the foreskin or glans.", source: "nice-ng12", locator: "Recommendations 1.6.9 and 1.6.10", review: "unreviewed" },
    { id: "MH-PEN-020", text: "Examination of the penis and groins; testing for sexually transmitted infection where relevant; biopsy; MRI for local staging; ultrasound, needle sampling, sentinel node biopsy and CT for nodal and distant staging; specialist multidisciplinary care; penis-preserving treatments, glansectomy and penectomy; inguinal lymphadenectomy; chemotherapy, radiotherapy and supportive care. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
