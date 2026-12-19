import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Night sweats: how sweating is controlled, and how to separate common benign causes (menopause, drugs, warm
 * bedroom, anxiety) from serious ones (tuberculosis, lymphoma and other cancers, HIV, endocarditis). Teaching draft,
 * not clinically reviewed. Investigation and management points come from general UK teaching and have not yet been
 * checked against UK guidance.
 */
export const nightSweats: TopicPage = {
  slug: "night-sweats",
  vignette: {
    text:
      "A 27-year-old man has had drenching night sweats for 6 weeks, needing to change his T-shirt during the night. He has lost about 6 kg without trying and has a painless swelling in the left side of his neck. He has itching that is worse after a hot bath. He has no cough and has not travelled. Temperature 37.8°C. There is a firm, rubbery, non-tender 3 cm node in the left supraclavicular fossa.",
    question: "What is the most likely cause, and what test will confirm it?",
    reveal:
      "Lymphoma, most likely Hodgkin lymphoma: malignant lymphoid cells release cytokines that raise the temperature set point, and as the fever falls the body sweats heavily, often at night. Drenching sweats, fever and weight loss are 'B symptoms'. The supraclavicular node is a red flag. He needs an urgent suspected cancer referral, a full blood count, LDH and chest radiograph, and the diagnosis is confirmed by excision or core biopsy of the node, not fine-needle aspiration alone.",
  },
  summary: {
    beginner:
      "Night sweats are heavy sweating during sleep, enough to soak clothes or bedding. Often they come from a warm room, the menopause, medicines, alcohol or anxiety. Sometimes they are a sign of a serious illness such as tuberculosis, a blood cancer called lymphoma, or HIV, especially if a person is also losing weight, has fevers or has a lump.",
    student:
      "True night sweats drench nightclothes or bedding. Benign or common: menopause (vasomotor symptoms), drugs (antidepressants, especially SSRIs and SNRIs; opioids; hypoglycaemic agents), alcohol, anxiety, gastro-oesophageal reflux and obstructive sleep apnoea. Serious: tuberculosis (TB), lymphoma (B symptoms), other cancers, HIV, infective endocarditis, other chronic infections, hyperthyroidism and nocturnal hypoglycaemia. Ask about fever, weight loss, cough, lumps, itch, travel and TB contacts, sexual and drug history, menstrual history and medicines. Examine nodes, spleen, liver, heart murmurs and thyroid.",
    advanced:
      "Night sweats in cytokine-driven illness are thought to reflect the evening rise in temperature and the subsequent fall in the hypothalamic set point, so sweating marks defervescence. Vasomotor symptoms of the menopause instead follow narrowing of the thermoneutral zone with oestrogen withdrawal, mediated in part by kisspeptin, neurokinin B and dynorphin (KNDy) neurones; this is the basis for neurokinin-3 receptor antagonists. In primary care most people with isolated night sweats do not have a serious cause, so associated features guide investigation.",
  },
  normal: {
    beginner: "Sweating cools the body; the brain switches it on when the body is too hot for its thermostat.",
    student:
      "The hypothalamus drives eccrine sweat glands through sympathetic cholinergic fibres when core temperature exceeds the set point. Core temperature normally falls during sleep; sweating at night occurs when the set point falls or the thermoregulatory range narrows.",
    advanced: "The thermoneutral zone between sweating and shivering thresholds is narrow; small changes in core temperature within a narrowed zone trigger vasomotor responses.",
  },
  keyPoints: [
    "True night sweats drench nightclothes or bedding.",
    "Night sweats with weight loss, fever, lumps or cough need investigation: TB, lymphoma, HIV, endocarditis.",
    "Common benign causes: menopause, antidepressants and other drugs, alcohol, anxiety, a warm room.",
    "Core tests: FBC and film, CRP or ESR, thyroid function, HIV test, chest radiograph.",
    "Lymph node biopsy (excision or core) confirms lymphoma; sputum and culture confirm TB.",
  ],
  mechanism: [
    {
      id: "sweat",
      kind: "trigger",
      label: "Hypothalamus triggers sweating when core temperature exceeds its set point",
      why: {
        beginner: "The brain turns on sweating when the body is warmer than it wants to be.",
        student: "Sympathetic cholinergic fibres activate eccrine glands; sweating at night follows a falling set point, a narrowed thermoneutral zone, or sympathetic activation.",
      },
      claims: ["INP-NSW-010"],
    },
    {
      id: "infection",
      kind: "process",
      label: "Chronic infection drives cytokines (TB, HIV, endocarditis)",
      from: [{ id: "sweat", verb: "is triggered when", type: "causes" }],
      predict: "Why might a person with TB sweat mostly at night rather than during the day?",
      why: {
        beginner: "Long-lasting infections keep the immune system busy, causing evening fevers and night sweats.",
        student: "Cytokine release raises the set point in the evening; sweating occurs as it falls overnight. TB, HIV seroconversion or advanced HIV, infective endocarditis, brucellosis, abscesses.",
      },
      claims: ["INP-NSW-010"],
    },
    {
      id: "cancer",
      kind: "process",
      label: "Malignant cells release cytokines (lymphoma, leukaemia, solid tumours)",
      from: [{ id: "sweat", verb: "is triggered when", type: "causes" }],
      why: {
        beginner: "Some cancers, especially of the lymph glands, release chemicals that cause fevers and sweats.",
        student: "Hodgkin and non-Hodgkin lymphoma cause B symptoms (drenching night sweats, fever, weight loss); also leukaemia, myeloproliferative disorders, renal cell carcinoma and other solid tumours.",
      },
      claims: ["INP-NSW-010"],
    },
    {
      id: "hormone",
      kind: "process",
      label: "Thermoregulatory zone narrows or metabolism rises (menopause, hyperthyroidism, hypoglycaemia)",
      from: [{ id: "sweat", verb: "is triggered when", type: "causes" }],
      why: {
        beginner: "Hormone changes, such as at the menopause or with an overactive thyroid, make the body sweat more easily.",
        student: "Oestrogen withdrawal narrows the thermoneutral zone (vasomotor symptoms); thyrotoxicosis raises heat production; nocturnal hypoglycaemia on insulin or sulfonylureas causes adrenergic sweating; rarely phaeochromocytoma or carcinoid.",
      },
      claims: ["INP-NSW-010"],
    },
    {
      id: "drugs",
      kind: "process",
      label: "Drugs, alcohol, anxiety, reflux or sleep apnoea activate sweating",
      from: [{ id: "sweat", verb: "is triggered when", type: "causes" }],
      why: {
        beginner: "Medicines, alcohol, worry and breathing pauses during sleep can all cause sweating at night.",
        student: "SSRIs and SNRIs, opioids, antipyretics wearing off, alcohol or withdrawal from it, anxiety, gastro-oesophageal reflux and obstructive sleep apnoea.",
      },
      claims: ["INP-NSW-010"],
    },
    {
      id: "bsym",
      kind: "symptom",
      label: "Drenching sweats with fever and weight loss (B symptoms)",
      from: [
        { id: "cancer", verb: "is felt as", type: "causes" },
        { id: "infection", verb: "is felt as", type: "causes" },
      ],
      why: {
        beginner: "Soaking sweats together with fevers and weight loss are a warning sign.",
        student: "Together with lymphadenopathy, cough, haemoptysis, itch or a new murmur these features raise suspicion of TB, lymphoma, HIV or endocarditis.",
      },
      claims: ["INP-NSW-010"],
    },
    {
      id: "nodes",
      kind: "sign",
      label: "Lymphadenopathy, splenomegaly or a new murmur",
      from: [
        { id: "cancer", verb: "shows as", type: "reveals" },
        { id: "infection", verb: "shows as", type: "reveals" },
      ],
      why: {
        beginner: "Swollen glands, a big spleen or a new heart sound point to a serious cause.",
        student: "Firm, painless, enlarging or supraclavicular nodes suggest malignancy; matted nodes suggest TB; a new murmur with fever suggests endocarditis.",
      },
      claims: ["INP-NSW-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Blood count and film, inflammatory markers, HIV test, chest radiograph",
      from: [
        { id: "cancer", verb: "is shown by", type: "reveals" },
        { id: "infection", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests and a chest X-ray look for infection, blood cancer and thyroid problems.",
        student: "FBC and film (cytopenias, abnormal cells), ESR or CRP, LDH, thyroid function, HIV test, chest radiograph (hilar nodes, cavitation); sputum for acid-fast bacilli and culture; blood cultures if endocarditis is possible.",
      },
      claims: ["INP-NSW-020"],
    },
    {
      id: "delay",
      kind: "complication",
      label: "Delayed diagnosis of TB, lymphoma or HIV",
      from: [
        { id: "infection", verb: "if missed causes", type: "risk" },
        { id: "cancer", verb: "if missed causes", type: "risk" },
      ],
      why: "Missed TB spreads to contacts and disseminates; lymphoma progresses to more advanced stage; undiagnosed HIV leads to opportunistic infection and onward transmission.",
      claims: ["INP-NSW-010"],
    },
  ],
  mindMap: [
    { label: "Infection", items: ["Tuberculosis", "HIV", "Infective endocarditis", "Abscess", "Brucellosis and other imported infections"] },
    { label: "Malignancy", items: ["Hodgkin lymphoma", "Non-Hodgkin lymphoma", "Leukaemia", "Renal cell carcinoma", "Other solid tumours"] },
    { label: "Endocrine", items: ["Menopause", "Hyperthyroidism", "Nocturnal hypoglycaemia", "Phaeochromocytoma (rare)", "Carcinoid (rare)"] },
    { label: "Drugs and other", items: ["SSRIs and SNRIs", "Opioids", "Alcohol or its withdrawal", "Anxiety", "Gastro-oesophageal reflux", "Obstructive sleep apnoea"] },
    { label: "Red flags", items: ["Weight loss", "Fever", "Lymphadenopathy or splenomegaly", "Cough or haemoptysis", "New murmur", "Itch", "HIV risk or TB exposure"] },
    { label: "Key tests", items: ["FBC and film", "ESR or CRP, LDH", "Thyroid function", "HIV test", "Chest radiograph", "Sputum for TB", "Node biopsy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Drenching sweats needing a change of clothes or bedding", node: "bsym" },
      { text: "Weight loss, fevers, tiredness, itch", node: "bsym", presents: ["weight-loss", "fever", "fatigue", "pruritus"] },
      { text: "Cough over weeks, haemoptysis, TB contact or travel", node: "infection", presents: ["cough", "haemoptysis"] },
      { text: "Painless lump in the neck, armpit or groin", node: "nodes", presents: ["lymphadenopathy", "neck-lump", "lump-in-groin"] },
      { text: "Hot flushes, irregular or absent periods around the age of menopause", node: "hormone", presents: ["menopause-perimenopause-presentation"] },
      { text: "New antidepressant, alcohol use, snoring, heartburn", node: "drugs", presents: ["snoring"] },
    ],
    signs: [
      { text: "Firm, painless, enlarging or supraclavicular lymph nodes; splenomegaly", node: "nodes", presents: ["organomegaly"], claims: ["INP-NSW-010"] },
      { text: "New murmur, splinter haemorrhages, fever", node: "nodes", presents: ["heart-murmurs"] },
      { text: "Tremor, tachycardia, goitre", node: "hormone" },
      { text: "Wasting, oral candida or other signs of immunosuppression", node: "infection" },
    ],
    labs: [
      { text: "Anaemia, abnormal white cells or film; raised ESR, CRP or LDH", node: "labs", claims: ["INP-NSW-020"] },
      { text: "Positive HIV test; hilar lymphadenopathy or cavitation on chest radiograph", node: "labs", claims: ["INP-NSW-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of associated features, drugs, alcohol, menopause, travel, TB contacts and HIV risk; examination of nodes, spleen, liver, heart and thyroid",
        shows: {
          beginner: "Finds clues that separate harmless causes from serious ones.",
          student: "Isolated night sweats with a clear benign cause may need only review; red flags trigger investigation.",
        },
        node: "bsym",
        claims: ["INP-NSW-020"],
      },
      { test: "FBC and blood film, ESR or CRP, renal and liver function, LDH, thyroid function, glucose", shows: "Blood cancer, inflammation, thyrotoxicosis and metabolic causes.", node: "labs", claims: ["INP-NSW-020"] },
      { test: "HIV test and chest radiograph", shows: "HIV infection; TB, lymphadenopathy or lung cancer.", node: "labs", claims: ["INP-NSW-020"] },
    ],
    confirmatory: [
      { test: "Sputum for acid-fast bacilli, TB culture and molecular testing; interferon-gamma release assay where latent infection is the question", shows: "Active pulmonary TB; TB exposure.", node: "infection", claims: ["INP-NSW-020"] },
      { test: "Blood cultures (several sets) and echocardiography if endocarditis is possible", shows: "Bacteraemia and vegetations.", node: "nodes", claims: ["INP-NSW-020"] },
    ],
    definitive: [
      { test: "Excision or core biopsy of an enlarged node, with CT staging", shows: "Lymphoma subtype and stage; TB granulomas.", node: "cancer", claims: ["INP-NSW-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Unwell with fever and features of sepsis or endocarditis: hospital assessment, cultures and treatment", claims: ["INP-NSW-020"] },
      { action: "Suspected infectious pulmonary TB: isolate in hospital, use appropriate respiratory precautions and notify public health", claims: ["INP-NSW-020"] },
    ],
    firstLine: [
      { action: "Red flags such as unexplained lymphadenopathy, splenomegaly or abnormal blood film: urgent suspected cancer referral according to local pathways", claims: ["INP-NSW-001", "INP-NSW-020"] },
      { action: "Benign cause identified: adjust bedroom temperature and bedding, review drugs, reduce alcohol, treat reflux or sleep apnoea", claims: ["INP-NSW-020"] },
    ],
    definitive: [
      { action: "Treat the cause: TB with combination antituberculous therapy under a specialist; lymphoma by haematology; HIV with antiretroviral therapy; endocarditis with prolonged IV antibiotics", claims: ["INP-NSW-020"] },
      { action: "Menopausal vasomotor symptoms: discuss hormone replacement therapy and non-hormonal options", claims: ["INP-NSW-020"] },
    ],
    escalation: [
      { action: "Respiratory or infectious diseases for TB; haematology for suspected lymphoma or leukaemia; HIV services for a positive test; cardiology for endocarditis; review if symptoms persist without an explanation", claims: ["INP-NSW-020"] },
    ],
  },
  reasoning: [
    { answer: "The hypothalamus triggers sweating through sympathetic cholinergic fibres when core temperature exceeds its set point." },
    { answer: "Cytokines from infection or cancer cause evening fevers with sweating as the set point falls; hormonal change narrows the thermoneutral zone; drugs, alcohol and anxiety activate sweating." },
    { answer: "Disturbed sleep and fatigue; if the cause is missed, spread of TB, progression of lymphoma or HIV, or worsening endocarditis." },
    { answer: "Drenching sweats at night, with or without fever, weight loss, cough, itch, lumps or hot flushes." },
    { answer: "Common: menopause, drugs, alcohol, anxiety, warm environment, reflux. Dangerous: TB, lymphoma and leukaemia, HIV, endocarditis, other cancers. Also hyperthyroidism and nocturnal hypoglycaemia." },
    { answer: "Weight loss, fever, lymphadenopathy, splenomegaly, cough or haemoptysis, new murmur, itch, HIV risk and TB exposure." },
    { answer: "Use the associated features to decide who needs tests; confirm the cause with targeted tests and biopsy; treat the cause." },
    { answer: "Red flags trigger urgent referral; a clear benign cause allows simple measures and review; a positive HIV test or TB result changes the plan entirely." },
  ],
  twist: {
    change: "The same man has no lump, no weight loss and no itch. He started sertraline for anxiety 3 weeks ago, and the sweats began a few days later. Examination is normal.",
    consequence: "Drug-induced sweating becomes the likely cause. Discuss the side effect and options (dose adjustment or a different medicine) and review; urgent cancer investigation is not needed unless red flags develop.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why infections and lymphoma often cause sweating at night specifically.",
      prompt: "What happens to the temperature set point through the day?",
      keyPoints: ["Cytokines raise the hypothalamic set point", "Temperature rises, often peaking in the evening", "The set point falls overnight", "Heat loss by sweating and vasodilatation", "Sweats coincide with defervescence"],
      model: "Pyrogenic cytokines from infection or lymphoma raise the hypothalamic set point, and with the normal daily rhythm the fever tends to peak in the evening. As the set point falls during the night, the body is now hotter than the target and sweats heavily to lose heat, producing drenching night sweats.",
      rule: "Fever breaks at night, sweat pours.",
    },
    q2: {
      kind: "recognition",
      stem: "A 40-year-old man who moved to the UK from a high TB incidence country 2 years ago has had a cough for 2 months, night sweats and weight loss. Chest radiograph shows upper lobe cavitation.",
      prompt: "What is the most likely diagnosis and the immediate infection control step?",
      keyPoints: ["Prolonged cough", "Night sweats and weight loss", "Upper lobe cavitation", "Pulmonary tuberculosis", "Isolate, sputum samples, notify"],
      model: "Pulmonary tuberculosis. Isolate with respiratory precautions, send sputum samples for acid-fast bacilli, culture and molecular testing, notify public health and offer an HIV test.",
      answerLabel: "Pulmonary tuberculosis",
      rule: "Cough, sweats, cavity: TB until proven otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 51-year-old woman has 4 months of night sweats and daytime hot flushes. Her periods have become irregular. She has no weight loss, fever or lumps and examination is normal.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Perimenopausal vasomotor symptoms", why: "Correct. Age, irregular periods and hot flushes without red flags." },
        { text: "Hodgkin lymphoma", why: "No nodes, weight loss or fever.", errorType: "discrimination" },
        { text: "Tuberculosis", why: "No cough, weight loss or exposure.", errorType: "discrimination" },
        { text: "Hyperthyroidism", why: "Possible, but irregular periods and hot flushes at this age fit the perimenopause better; thyroid function can be checked.", errorType: "discrimination" },
        { text: "Phaeochromocytoma", why: "Rare; would cause paroxysmal headache, palpitations and hypertension.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Typical age, menstrual change and hot flushes without red flags point to vasomotor symptoms of the perimenopause.",
      rule: "Fifty, flushes, irregular periods: perimenopause.",
    },
    q4: {
      kind: "investigation",
      stem: "A 24-year-old woman has drenching night sweats, itching and a painless 2 cm node in her neck that has grown over 6 weeks.",
      lead: "Which investigation will confirm the most likely diagnosis?",
      options: [
        { text: "Excision or core biopsy of the node", why: "Correct. Lymphoma diagnosis and subtype need tissue architecture." },
        { text: "Fine-needle aspiration alone", why: "Cannot reliably subtype lymphoma.", errorType: "knowledge" },
        { text: "Monospot test only", why: "Does not explain a growing node with B symptoms.", errorType: "application" },
        { text: "Ultrasound alone", why: "Characterises but does not diagnose.", errorType: "sequencing" },
        { text: "Repeat examination in 3 months", why: "Red flags need urgent investigation.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "A growing painless node with B symptoms and itch suggests Hodgkin lymphoma, confirmed on node histology.",
      rule: "Lymphoma needs tissue.",
    },
    q5: {
      kind: "management",
      stem: "A 33-year-old man has night sweats and weight loss over 2 months. He has had several sexual partners and has never been tested for HIV. Examination shows oral candida.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Offer an HIV test with consent", why: "Correct. Night sweats, weight loss and oral candida suggest HIV infection." },
        { text: "Start antiretroviral therapy straight away", why: "Diagnosis must be confirmed first.", errorType: "sequencing" },
        { text: "Prescribe an antifungal and reassure", why: "Misses the underlying cause.", errorType: "application" },
        { text: "Arrange a CT scan before any blood tests", why: "Simple tests come first.", errorType: "sequencing" },
        { text: "Refer for sleep study", why: "Does not fit the picture.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Oral candida in a young adult with constitutional symptoms suggests immunosuppression; HIV testing is the key step and is part of the work-up of unexplained night sweats.",
      rule: "Unexplained sweats and thrush: test for HIV.",
    },
  },
  levels: {
    "Hypothalamus triggers sweating when core temperature exceeds its set point": { beginner: "The brain turns on sweating" },
    "Chronic infection drives cytokines (TB, HIV, endocarditis)": { beginner: "Long-lasting infections" },
    "Malignant cells release cytokines (lymphoma, leukaemia, solid tumours)": { beginner: "Some cancers cause sweats" },
    "Thermoregulatory zone narrows or metabolism rises (menopause, hyperthyroidism, hypoglycaemia)": { beginner: "Hormone changes" },
    "Drugs, alcohol, anxiety, reflux or sleep apnoea activate sweating": { beginner: "Medicines, alcohol, worry" },
    "Drenching sweats with fever and weight loss (B symptoms)": { beginner: "Soaking sweats, fever, weight loss" },
    "Lymphadenopathy, splenomegaly or a new murmur": { beginner: "Swollen glands or a new heart sound" },
    "Blood count and film, inflammatory markers, HIV test, chest radiograph": { beginner: "Blood tests and chest X-ray" },
    "Delayed diagnosis of TB, lymphoma or HIV": { beginner: "Serious illness found late" },
  },
  enquiry: {
    opening: "Many people report night sweats in general practice, yet only a small proportion turn out to have a serious cause.",
    questions: [
      {
        question: "How well do night sweats on their own predict serious disease?",
        status: "emerging",
        answer: {
          beginner: "On their own, not very well: most people with night sweats have a harmless cause. Other symptoms such as weight loss matter more.",
          student: "Primary care studies suggest isolated night sweats are common and rarely due to cancer or TB; the predictive value rises with weight loss, fever, lymphadenopathy and abnormal blood tests.",
          advanced: "Definitions vary (any sweating versus drenching), and studies recruit from different settings, so estimates of risk differ. How long to watch someone with persistent isolated sweats before investigating further is a judgement, not an evidence-based threshold.",
        },
        discriminate: "In primary care, what combination of features best separates serious from benign causes?",
        limits: "Few prospective studies; definitions and populations differ.",
        claims: ["INP-NSW-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "INP-NSW-010", text: "Hypothalamic control of sweating via sympathetic cholinergic fibres; cytokine-driven fever and defervescence sweating; TB, HIV and endocarditis; lymphoma B symptoms and other cancers; menopausal narrowing of the thermoneutral zone and KNDy neurones; hyperthyroidism, nocturnal hypoglycaemia and rare endocrine causes; drugs, alcohol, anxiety, reflux and sleep apnoea; examination findings; consequences of delayed diagnosis; predictive value of isolated night sweats. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INP-NSW-001", text: "NICE NG12 (read 2026-12-19): consider a suspected cancer pathway referral for non-Hodgkin or Hodgkin lymphoma in adults with unexplained lymphadenopathy (or splenomegaly), taking account of associated fever, night sweats, breathlessness, pruritus or weight loss; very urgent referral within 48 hours in children and young people; consider a very urgent FBC for leukaemia with unexplained fever, fatigue, infection, bruising, bleeding or hepatosplenomegaly.", source: "nice-ng12", locator: "Recommendations 1.10.1, 1.10.6 to 1.10.8", review: "unreviewed" },
    { id: "INP-NSW-020", text: "Focused history and examination; FBC and film, ESR or CRP, renal and liver function, LDH, thyroid function and glucose; HIV test and chest radiograph; sputum for acid-fast bacilli, culture and molecular testing; interferon-gamma release assay; blood cultures and echocardiography for endocarditis; node excision or core biopsy with CT staging; hospital assessment for sepsis; isolation and notification for infectious TB; urgent suspected cancer referral; simple measures and drug review for benign causes; cause-specific treatment; HRT and non-hormonal options for vasomotor symptoms; specialist referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
