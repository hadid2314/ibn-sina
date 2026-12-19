import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Disease prevention and screening. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; programme details not checked against UK guidance.
 */
export const diseasePreventionScreening: TopicPage = {
  slug: "disease-prevention-screening",
  vignette: {
    text:
      "A 60-year-old woman who feels completely well brings a letter inviting her to send a stool sample in a home kit. She asks why she should bother when she has no symptoms, and whether a negative result means she can ignore the change in bowel habit her sister had before her own illness was found.",
    question: "How can testing people who feel well save lives, and why can a negative result still mislead?",
    reveal:
      "This is population screening. Some diseases pass through a long phase without symptoms in which a test can find them, and treatment at that stage works better than after symptoms start. No test is perfect: false positives cause worry and further tests, false negatives give false reassurance, and some screen-found disease would never have caused harm. New symptoms should always be assessed on their own merits, whatever a past screening result said.",
  },
  summary: {
    beginner:
      "Prevention stops illness before it starts, for example with vaccines or stopping smoking. Screening tests people who feel well to find a disease early, when treatment works better. Screening helps many people but can also cause worry, extra tests and treatment of problems that would never have mattered, so people choose for themselves after being told the pros and cons.",
    student:
      "Primary prevention stops disease occurring (immunisation, smoking cessation, statins); secondary prevention detects disease in a preclinical phase (screening); tertiary prevention limits harm from established disease (rehabilitation, secondary prevention after myocardial infarction). A screening programme needs an important condition with a detectable latent phase, an acceptable and valid test, effective earlier treatment and benefit that outweighs harm (the Wilson and Jungner principles). Know sensitivity, specificity and positive predictive value (PPV), and the biases that make screening look better than it is: lead-time, length-time and overdiagnosis. UK adult programmes include bowel (faecal immunochemical test, FIT), breast (mammography), cervical (human papillomavirus, HPV, testing), abdominal aortic aneurysm (AAA, ultrasound in men at 65) and diabetic eye screening, plus antenatal and newborn programmes.",
    advanced:
      "Benefit is judged by a fall in disease-specific or all-cause mortality in randomised trials, not by earlier diagnosis or better survival from diagnosis, both of which bias inflates. Overdiagnosis is invisible in an individual and can only be estimated from population excess incidence. PPV falls as prevalence falls, so the same test performs worse in low-risk groups; targeted or risk-stratified screening is one response.",
  },
  normal: {
    beginner: "Many serious diseases grow slowly and quietly for years before they cause symptoms.",
    student:
      "The natural history of many diseases includes a detectable preclinical phase (the sojourn time) between when a test could find it and when symptoms appear. Screening works within this window; prevention acts before the disease begins.",
    advanced: "Sojourn time varies between people and tumours; slow, indolent lesions have long sojourn times and are preferentially found by screening (length-time bias).",
  },
  keyPoints: [
    "Primary prevention stops disease; secondary (screening) finds it early; tertiary limits harm from established disease.",
    "Screening is for people without symptoms; symptoms need diagnostic assessment, not screening.",
    "PPV depends on prevalence: in a low-risk population most positives can be false.",
    "Lead-time and length-time bias inflate survival; judge screening by mortality reduction.",
    "Overdiagnosis is a real harm: informed choice is part of every programme.",
  ],
  mechanism: [
    {
      id: "latent",
      kind: "trigger",
      label: "Disease with a long preclinical phase",
      why: {
        beginner: "Some diseases, such as some cancers, are present for years before they cause symptoms.",
        student: "An important condition with a recognisable latent or early symptomless stage, for example a colorectal adenoma, cervical intraepithelial neoplasia or an enlarging aortic aneurysm.",
      },
      claims: ["OTH-SCR-010"],
    },
    {
      id: "late",
      kind: "symptom",
      label: "Without screening, found when symptoms start",
      from: [{ id: "latent", verb: "if undetected progresses until", type: "causes" }],
      why: {
        beginner: "If nobody looks, the disease is found only once it causes trouble, often at a later stage.",
        student: "Clinical presentation tends to occur at a more advanced stage, with fewer curative options.",
      },
      claims: ["OTH-SCR-010"],
    },
    {
      id: "test",
      kind: "process",
      label: "Simple test offered to a defined well population",
      from: [{ id: "latent", verb: "is targeted by", type: "reveals" }],
      why: {
        beginner: "A cheap, safe test is offered to a group at risk, such as everyone of a certain age.",
        student: "The test must be safe, acceptable, reasonably cheap and valid; the population is defined by age, sex or risk, and participation is by informed choice.",
      },
      claims: ["OTH-SCR-010", "OTH-SCR-020"],
    },
    {
      id: "ppv",
      kind: "lab",
      label: "Positives include true and false positives",
      from: [{ id: "test", verb: "produces", type: "reveals" }],
      predict: "A test is 95% sensitive and 95% specific. Will most positives be true when the disease is rare?",
      why: {
        beginner: "Some people with a positive test turn out to be fine; some with a negative test do have the disease.",
        student: "Sensitivity and specificity are properties of the test; PPV and negative predictive value depend also on prevalence. In a low-prevalence population false positives can outnumber true positives.",
      },
      claims: ["OTH-SCR-010"],
    },
    {
      id: "diagnose",
      kind: "process",
      label: "Diagnostic test confirms, then earlier treatment",
      from: [{ id: "ppv", verb: "a positive leads to", type: "causes" }],
      why: {
        beginner: "A positive screen is followed by a proper diagnostic test, and treatment starts early if needed.",
        student: "For example colonoscopy after a positive FIT, colposcopy after HPV positive with abnormal cytology, specialist assessment after mammographic recall.",
      },
      claims: ["OTH-SCR-020"],
    },
    {
      id: "benefit",
      kind: "process",
      label: "Fewer deaths only if early treatment changes the outcome",
      from: [{ id: "diagnose", verb: "reduces mortality only when", type: "causes" }],
      why: {
        beginner: "Finding a disease early helps only if treating it early works better than treating it later.",
        student: "True benefit is a fall in disease-specific mortality in randomised trials; some programmes also prevent disease by removing precursors (polyps, cervical lesions).",
      },
      claims: ["OTH-SCR-010"],
    },
    {
      id: "bias",
      kind: "complication",
      label: "Lead-time and length-time bias",
      from: [{ id: "diagnose", verb: "can make survival look longer through", type: "worsens" }],
      why: {
        beginner: "Finding a disease earlier can make people seem to live longer after diagnosis even if they die at the same age.",
        student: "Lead time adds the interval of earlier diagnosis to survival without delaying death; length-time bias means screening preferentially finds slow-growing disease with a better prognosis.",
      },
      claims: ["OTH-SCR-010"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Overdiagnosis, anxiety and false reassurance",
      from: [
        { id: "ppv", verb: "false results cause", type: "risk" },
        { id: "diagnose", verb: "can also cause", type: "risk" },
      ],
      why: {
        beginner: "Some people are treated for problems that would never have harmed them, some worry needlessly, and a negative result can make people ignore later warning signs.",
        student: "Overdiagnosis and overtreatment (for example some ductal carcinoma in situ, prostate cancer), procedure complications, anxiety from false positives, and interval cancers or delayed presentation after false negatives.",
      },
      claims: ["OTH-SCR-010"],
    },
  ],
  mindMap: [
    { label: "Levels of prevention", items: ["Primary: immunisation, smoking cessation", "Secondary: screening", "Tertiary: rehabilitation, secondary prevention"] },
    { label: "Screening criteria", items: ["Important condition", "Detectable latent phase", "Acceptable valid test", "Effective earlier treatment", "Benefit outweighs harm", "Informed choice"] },
    { label: "Test measures", items: ["Sensitivity", "Specificity", "Positive predictive value", "Negative predictive value"] },
    { label: "Biases", items: ["Lead-time bias", "Length-time bias", "Overdiagnosis", "Selection (healthy volunteer) bias"] },
    { label: "UK adult programmes", items: ["Bowel: FIT", "Breast: mammography", "Cervical: HPV testing", "AAA: ultrasound in men at 65", "Diabetic eye screening"] },
  ],
  presentation: {
    symptoms: [
      { text: "No symptoms: the person is well and invited by a programme", node: "test", presents: ["wellbeing-checks"], claims: ["OTH-SCR-020"] },
      { text: "Symptoms present: needs diagnostic assessment, not screening", node: "late", claims: ["OTH-SCR-020"] },
      { text: "Strong family history: may need enhanced or earlier surveillance", node: "latent", presents: ["family-history-of-possible-genetic-disorder"] },
    ],
    signs: [
      { text: "Usually none; screen-detected disease is by definition preclinical", node: "latent" },
      { text: "Abnormal result on a routine programme", node: "ppv", presents: ["abnormal-cervical-smear-result", "incidental-findings"] },
    ],
    labs: [
      { text: "Positive screening test (FIT, HPV, mammographic recall, aortic diameter on ultrasound)", node: "ppv", claims: ["OTH-SCR-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "The programme's screening test",
        shows: {
          beginner: "A simple test that sorts people into probably fine and needs more checks.",
          student: "FIT for bowel, mammography for breast, HPV testing with cytology triage for cervical, single abdominal ultrasound for AAA, retinal photography for diabetic eye disease.",
        },
        node: "test",
        claims: ["OTH-SCR-001", "OTH-SCR-020"],
      },
    ],
    confirmatory: [
      { test: "Diagnostic test after a positive screen", shows: "Colonoscopy, colposcopy, breast assessment clinic or vascular review confirms or excludes disease.", node: "diagnose", claims: ["OTH-SCR-020"] },
    ],
    definitive: [
      { test: "Programme evaluation by mortality outcomes", shows: "Randomised trials and programme audit measure disease-specific mortality, uptake, detection and interval cancer rates, not survival from diagnosis.", node: "benefit", claims: ["OTH-SCR-010"] },
    ],
  },
  management: {
    immediate: [
      { action: "Give balanced information on benefits and harms so the person can make an informed choice to take part or decline", claims: ["OTH-SCR-001", "OTH-SCR-020"] },
    ],
    firstLine: [
      { action: "Primary prevention at every contact: smoking cessation, immunisation, weight, alcohol and activity advice, cardiovascular risk assessment", claims: ["OTH-SCR-020"] },
      { action: "Encourage uptake of the national programmes for which the person is eligible and explain how results are given", claims: ["OTH-SCR-001", "OTH-SCR-020"] },
    ],
    definitive: [
      { action: "Positive screen: prompt diagnostic test and treatment of confirmed disease through the programme pathway", claims: ["OTH-SCR-020"] },
    ],
    escalation: [
      { action: "New symptoms at any time, whatever the last screening result: assess and refer on the usual urgent suspected-cancer or specialist pathway", claims: ["OTH-SCR-020"] },
      { action: "High familial or genetic risk: refer for risk assessment and enhanced surveillance outside the routine programme", claims: ["OTH-SCR-020"] },
    ],
  },
  reasoning: [
    { answer: "Many diseases have a long silent phase before symptoms appear." },
    { answer: "Left alone, they are found late, when treatment works less well." },
    { answer: "Later diagnosis means more advanced disease, harder treatment and more deaths." },
    { answer: "Screen-detected disease has no symptoms; it presents as an abnormal result in a well person." },
    { answer: "A positive screen may be a true positive, a false positive or overdiagnosed disease that would never have caused harm." },
    { answer: "Symptoms in a screened person, and a falsely reassuring negative result, are the traps." },
    { answer: "Prevent where possible, screen where the criteria are met, confirm with diagnostic tests and treat early." },
    { answer: "Symptoms, high inherited risk, pregnancy or a short life expectancy change whether and how a person should be screened." },
  ],
  twist: {
    change: "The woman in the case now mentions three months of looser stools and some weight loss.",
    consequence: "She is no longer a screening candidate: symptoms need diagnostic assessment and an urgent suspected-cancer referral if indicated, and a negative home test must not be used to reassure her.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why five-year survival after diagnosis can rise after screening is introduced even if no one lives any longer.",
      prompt: "What does earlier diagnosis do to the start of the survival clock?",
      keyPoints: ["Diagnosis moved earlier (lead time)", "Death at the same age", "Survival from diagnosis lengthened artificially", "Slow-growing disease over-represented (length time)", "Mortality is the fair measure"],
      model: "Screening moves the date of diagnosis earlier. If treatment does not change the course, death occurs at the same time, so survival measured from diagnosis is longer only because the clock started earlier. Screening also finds slow-growing disease preferentially, which has a better outlook anyway. Disease-specific mortality in a randomised comparison avoids both biases.",
      rule: "Judge screening by deaths prevented, not survival from diagnosis.",
    },
    q2: {
      kind: "recognition",
      stem: "A well man aged 65 is invited for a single abdominal ultrasound scan.",
      prompt: "Which programme is this and what is it looking for?",
      keyPoints: ["Men at 65", "Single ultrasound", "Abdominal aortic aneurysm", "Surveillance or referral by diameter"],
      model: "The abdominal aortic aneurysm screening programme: a one-off ultrasound of the aorta, with surveillance or vascular referral depending on the diameter found.",
      answerLabel: "AAA screening",
      rule: "Men at 65: one aortic ultrasound.",
    },
    q3: {
      kind: "investigation",
      stem: "A screening test with fixed sensitivity and specificity is moved from a high-risk clinic to the general population, where the disease is much rarer.",
      lead: "Which measure will fall?",
      options: [
        { text: "Positive predictive value", why: "Correct. PPV depends on prevalence and falls as the disease becomes rarer." },
        { text: "Sensitivity", why: "A property of the test, not of the population.", errorType: "knowledge" },
        { text: "Specificity", why: "Also a fixed property of the test.", errorType: "knowledge" },
        { text: "Negative predictive value", why: "This rises, not falls, as prevalence falls.", errorType: "mechanism" },
        { text: "The number of false positives per positive result will fall", why: "The proportion of positives that are false rises.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "With lower prevalence, false positives make up a larger share of positive results, so PPV falls and NPV rises.",
      rule: "Rare disease, low PPV.",
    },
    q4: {
      kind: "discrimination",
      stem: "Which is an example of primary prevention?",
      lead: "Choose one.",
      options: [
        { text: "HPV vaccination in adolescence", why: "Correct. It prevents the infection that causes most cervical cancer." },
        { text: "Cervical HPV testing in a woman aged 30", why: "Screening: secondary prevention.", errorType: "discrimination" },
        { text: "Cardiac rehabilitation after myocardial infarction", why: "Tertiary prevention of established disease.", errorType: "discrimination" },
        { text: "Mammography at 55", why: "Screening: secondary prevention.", errorType: "discrimination" },
        { text: "Colonoscopy for rectal bleeding", why: "Diagnosis of symptoms, not prevention.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Primary prevention stops disease before it starts; screening finds it before symptoms; tertiary limits harm once established.",
      rule: "Before disease, before symptoms, after diagnosis.",
    },
    q5: {
      kind: "management",
      stem: "A 58-year-old had a normal bowel screening result eight months ago. She now has rectal bleeding, a change in bowel habit and iron deficiency anaemia.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Refer on the urgent suspected lower gastrointestinal cancer pathway", why: "Correct. Symptoms need diagnostic assessment regardless of past screening." },
        { text: "Reassure: her screening was recently normal", why: "False reassurance from a negative screen is a recognised harm.", errorType: "application" },
        { text: "Wait for her next screening invitation", why: "Screening is not for symptomatic people.", errorType: "sequencing" },
        { text: "Repeat the screening kit and act only if positive", why: "Treats symptoms as if they were screening.", errorType: "application" },
        { text: "Start oral iron and review in six months", why: "Unexplained iron deficiency needs investigation, not only replacement.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "A screening result never overrides new symptoms; the symptomatic pathway is separate.",
      rule: "Symptoms trump screening.",
      safetyCritical: true,
    },
  },
  levels: {
    "Disease with a long preclinical phase": { beginner: "A disease that grows quietly at first" },
    "Without screening, found when symptoms start": { beginner: "Otherwise found only when it causes trouble" },
    "Simple test offered to a defined well population": { beginner: "A simple test for well people" },
    "Positives include true and false positives": { beginner: "Some positive tests are wrong" },
    "Diagnostic test confirms, then earlier treatment": { beginner: "A proper test, then early treatment" },
    "Fewer deaths only if early treatment changes the outcome": { beginner: "It helps only if early treatment works better" },
    "Lead-time and length-time bias": { beginner: "Tricks that make screening look better" },
    "Overdiagnosis, anxiety and false reassurance": { beginner: "Harms: worry, extra treatment, false comfort" },
  },
  enquiry: {
    opening: "Screening finds more disease, but finding more disease is not the same as saving lives.",
    questions: [
      {
        question: "How can we tell how much screen-detected disease would never have caused harm?",
        status: "debated",
        answer: {
          beginner: "We cannot tell for any one person, because the disease is treated once found. We can only compare how much disease is found in screened and unscreened groups.",
          student: "Overdiagnosis is estimated from the excess incidence in screened populations that is not followed by a matching fall in later or advanced disease. Estimates vary widely with the method, follow-up and population.",
          advanced: "Estimates for breast and prostate cancer differ several-fold depending on whether lead time is modelled or excess incidence is measured after screening stops; trial populations and modern treatment also differ from today's practice.",
        },
        discriminate: "Long-term follow-up of randomised groups after screening ends, comparing cumulative incidence, separates lead time from true overdiagnosis.",
        limits: "Older trials used older tests and treatments, and contamination between arms blurs differences.",
        claims: ["OTH-SCR-010"],
      },
    ],
  },
  sources: [S.nhsScreeningOverviews, S.ukGuidance, S.textbook],
  claims: [
    { id: "OTH-SCR-010", text: "Levels of prevention, natural history and preclinical phase, Wilson and Jungner screening principles, sensitivity, specificity and predictive values and their dependence on prevalence, lead-time, length-time and overdiagnosis bias, and methods for estimating overdiagnosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OTH-SCR-001", text: "England screening target populations: bowel cancer, people aged 50 to 74 every 2 years with a home test kit (75 and over can request one); breast, women aged 50 up to their 71st birthday; cervical, women and people with a cervix aged 25 to 64, invited every 5 years (first invitation at 24.5); abdominal aortic aneurysm, men in the screening year they turn 65 (older men can self-refer; women and younger men are not routinely screened); diabetic eye screening, everyone with diabetes aged 12 or over, every 2 years if no retinopathy at the last 2 tests and more often otherwise. Taking part is a choice and people can opt out.", source: "nhs-england-screening-programme-overviews", locator: "Target population sections", review: "unreviewed" },
    { id: "OTH-SCR-020", text: "UK screening programmes and their tests (bowel FIT, breast mammography, cervical HPV testing, AAA ultrasound in men at 65, diabetic eye screening), informed choice, diagnostic follow-up of positive screens, primary prevention advice, symptomatic people assessed outside screening, and enhanced surveillance for high familial risk. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
