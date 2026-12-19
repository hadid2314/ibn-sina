import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Normal pregnancy and antenatal care: the physiological adaptations of pregnancy, the symptoms and test results they
 * produce, and how routine antenatal care screens for the conditions that these changes can unmask. Teaching draft,
 * not clinically reviewed. Investigation and management points come from general UK teaching and have not yet been
 * checked against UK guidance.
 */
export const normalPregnancyAndAntenatalCare: TopicPage = {
  slug: "normal-pregnancy-and-antenatal-care",
  vignette: {
    text:
      "A 29-year-old woman sees her GP 7 weeks after her last menstrual period. A home urine test was positive. She feels sick most mornings without vomiting, her breasts are tender, she is passing urine more often and she is exhausted by mid-afternoon. She is otherwise well, takes no regular medicines and has not been taking any supplements. Her blood pressure is 112/68 mmHg and her urine dipstick is normal.",
    question: "What explains her symptoms, and what should her first antenatal contact arrange?",
    reveal:
      "These are normal early pregnancy symptoms driven by human chorionic gonadotrophin (hCG), progesterone and oestrogen. She should be referred to a midwife for a booking appointment, ideally by 10 weeks, and should start folic acid now and take vitamin D. Booking covers history and risk assessment (including for pre-eclampsia, gestational diabetes and venous thromboembolism), blood pressure, body mass index, urine testing, screening bloods (full blood count, blood group and antibodies, infection screening, haemoglobinopathy screening) and an offer of the dating scan with screening for trisomies. She should be told which symptoms need urgent review: pain or bleeding in early pregnancy, and later headache, visual change, swelling, bleeding, fluid loss or reduced fetal movements.",
  },
  summary: {
    beginner:
      "Pregnancy changes almost every system in the body. Hormones from the developing afterbirth (placenta) cause sickness, tiredness, sore breasts and passing urine more often. The blood volume rises, the heart works harder and breathing deepens. Antenatal care is a series of check-ups and tests that make sure mother and baby are well and pick up problems such as high blood pressure, diabetes or a baby not growing, early.",
    student:
      "Human chorionic gonadotrophin (hCG) maintains the corpus luteum until the placenta takes over progesterone production. Plasma volume rises more than red cell mass (dilutional fall in haemoglobin); cardiac output rises and systemic vascular resistance falls, so blood pressure dips in mid-pregnancy; progesterone drives a rise in tidal volume and a mild respiratory alkalosis; glomerular filtration rises, so urea and creatinine fall; placental hormones cause insulin resistance; clotting factors rise. Routine antenatal care includes booking (ideally by 10 weeks), a dating scan with combined screening, an anomaly scan in mid-pregnancy, screening bloods, blood pressure and urine at every visit, symphysis-fundal height from 24 weeks, glucose tolerance testing for women at risk, anti-D prophylaxis for rhesus D (RhD)-negative women, folic acid, vitamin D and vaccination.",
    advanced:
      "Pregnancy is a stress test: insulin resistance unmasks a limited beta-cell reserve (gestational diabetes), the hypercoagulable state unmasks thrombophilia, and the haemodynamic load unmasks structural heart disease, often with decompensation in the late second trimester or the early puerperium. Normal ranges shift, so non-pregnant reference intervals mislead: a creatinine that would be normal outside pregnancy may signal renal impairment, and a raised alkaline phosphatase from the placenta is expected.",
  },
  normal: {
    beginner: "Outside pregnancy, the body keeps blood volume, breathing and blood sugar steady for one person. In pregnancy, hormones reset these levels to supply the baby too.",
    student:
      "Placental hormones (hCG, progesterone, oestrogen, human placental lactogen) reset maternal physiology: renin-angiotensin-aldosterone activation retains sodium and water, progesterone relaxes smooth muscle and sensitises the respiratory centre, and anti-insulin hormones divert glucose to the fetus.",
    advanced: "Remodelling of the spiral arteries by trophoblast in early pregnancy creates a low-resistance placental bed; failure of this remodelling underlies pre-eclampsia and much fetal growth restriction.",
  },
  keyPoints: [
    "Booking ideally by 10 weeks, with risk assessment for pre-eclampsia, gestational diabetes and VTE.",
    "Dating scan with combined screening in the first trimester; anomaly scan in mid-pregnancy.",
    "Haemoglobin, urea and creatinine fall; alkaline phosphatase rises: use pregnancy ranges.",
    "Blood pressure and urine at every visit; symphysis-fundal height from 24 weeks.",
    "Folic acid before conception until 12 weeks; vitamin D throughout; offer pertussis and flu vaccines.",
  ],
  mechanism: [
    {
      id: "hormones",
      kind: "trigger",
      label: "Placental hormones reset maternal physiology",
      why: {
        beginner: "The developing afterbirth makes hormones that change how the mother's body works so it can feed the baby.",
        student: "hCG sustains the corpus luteum; the placenta then makes progesterone, oestrogens and human placental lactogen, which act on the circulation, kidneys, lungs, gut and metabolism.",
      },
      claims: ["OBP-NPA-010"],
    },
    {
      id: "circ",
      kind: "process",
      label: "Plasma volume and cardiac output rise, vascular resistance falls",
      from: [{ id: "hormones", verb: "drive", type: "causes" }],
      why: {
        beginner: "The body holds on to more fluid, so there is more blood, and the heart pumps more while the blood vessels relax.",
        student: "Sodium and water retention expands plasma volume more than red cell mass. Cardiac output rises through stroke volume and heart rate; systemic vascular resistance falls, so blood pressure dips in the second trimester. Renal blood flow and glomerular filtration rise.",
      },
      claims: ["OBP-NPA-010"],
    },
    {
      id: "resp",
      kind: "process",
      label: "Progesterone deepens breathing and relaxes smooth muscle",
      from: [{ id: "hormones", verb: "act through", type: "causes" }],
      why: {
        beginner: "Pregnancy hormones make you breathe more deeply and slow down the gut and bladder.",
        student: "Increased tidal volume and minute ventilation lower carbon dioxide (compensated respiratory alkalosis). Smooth muscle relaxation slows gastric emptying and gut transit, relaxes the lower oesophageal sphincter and dilates the ureters.",
      },
      claims: ["OBP-NPA-010"],
    },
    {
      id: "metab",
      kind: "process",
      label: "Insulin resistance and a hypercoagulable state develop",
      from: [{ id: "hormones", verb: "also cause", type: "causes" }],
      predict: "Why might a woman with normal glucose before pregnancy develop diabetes in the third trimester?",
      why: {
        beginner: "Hormones make the body less sensitive to insulin so more sugar reaches the baby, and the blood clots more easily to protect against bleeding at birth.",
        student: "Human placental lactogen and other anti-insulin hormones rise through pregnancy; beta cells must increase output. Fibrinogen and several clotting factors rise and fibrinolysis falls, protecting against haemorrhage at delivery but raising VTE risk.",
      },
      claims: ["OBP-NPA-010"],
    },
    {
      id: "uterus",
      kind: "process",
      label: "The growing uterus presses on surrounding structures",
      from: [{ id: "hormones", verb: "stimulate growth of", type: "causes" }],
      why: {
        beginner: "The womb grows from the size of a fist to reach the ribs, pushing on the bladder, bowel, back and big veins.",
        student: "The uterus becomes palpable abdominally at about 12 weeks and reaches the umbilicus at about 20 weeks. It compresses the bladder (frequency), the inferior vena cava when lying flat (supine hypotension) and alters posture (back pain); relaxin loosens pelvic ligaments.",
      },
      claims: ["OBP-NPA-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Nausea, tiredness, breast tenderness, frequency, heartburn and mild breathlessness",
      from: [
        { id: "resp", verb: "causes", type: "causes" },
        { id: "uterus", verb: "causes", type: "causes" },
      ],
      why: {
        beginner: "Common, normal symptoms that usually come and go at different stages of pregnancy.",
        student: "Nausea peaks in the first trimester with hCG; heartburn, constipation and breathlessness on exertion are common; ankle swelling is common late on. Severe, persistent or one-sided symptoms need review.",
      },
      claims: ["OBP-NPA-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Lower haemoglobin, urea and creatinine; raised alkaline phosphatase",
      from: [{ id: "circ", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Blood tests look different in pregnancy, so doctors compare them with pregnancy ranges.",
        student: "Haemodilution lowers haemoglobin; higher glomerular filtration lowers urea and creatinine; placental alkaline phosphatase rises; mild glycosuria can occur. Thyroid function and D-dimer also shift.",
      },
      claims: ["OBP-NPA-010", "OBP-NPA-020"],
    },
    {
      id: "screen",
      kind: "sign",
      label: "Antenatal checks: blood pressure, urine, fundal height and scans",
      from: [{ id: "hormones", verb: "are monitored by", type: "reveals" }],
      why: "Each visit checks blood pressure and urine for protein; symphysis-fundal height is measured from 24 weeks; scans date the pregnancy, screen for trisomies and structural anomalies, and assess growth when indicated.",
      claims: ["OBP-NPA-020"],
    },
    {
      id: "unmask",
      kind: "complication",
      label: "Adaptations unmask pre-eclampsia, gestational diabetes or VTE",
      from: [
        { id: "metab", verb: "can unmask", type: "risk" },
        { id: "circ", verb: "fails in", type: "risk" },
      ],
      why: "Insulin resistance unmasks gestational diabetes; the hypercoagulable state unmasks thrombosis; abnormal placentation produces pre-eclampsia and growth restriction; the circulatory load can decompensate heart disease.",
      claims: ["OBP-NPA-010"],
    },
  ],
  mindMap: [
    { label: "Physiological changes", items: ["Plasma volume and cardiac output up", "Vascular resistance down", "Tidal volume up", "GFR up", "Insulin resistance", "Hypercoagulable"] },
    { label: "Common symptoms", items: ["Nausea and vomiting", "Heartburn", "Constipation", "Back and pelvic girdle pain", "Ankle swelling", "Breathlessness on exertion"] },
    { label: "Screening", items: ["Booking bloods", "Infection screening", "Haemoglobinopathy screening", "Combined screening for trisomies", "Anomaly scan", "Glucose tolerance test if at risk"] },
    { label: "Prevention", items: ["Folic acid", "Vitamin D", "Aspirin if at high risk of pre-eclampsia", "Anti-D prophylaxis if RhD-negative", "Pertussis and flu vaccines", "Stopping smoking"] },
    { label: "Red flags", items: ["Bleeding or pain in early pregnancy", "Headache or visual change", "Raised blood pressure or proteinuria", "Reduced fetal movements", "Fluid loss", "Itching"] },
    { label: "Key tests", items: ["Urine pregnancy test", "Blood pressure and urine at each visit", "Full blood count", "Blood group and antibodies", "Dating scan"] },
  ],
  presentation: {
    symptoms: [
      { text: "Missed period, nausea, breast tenderness, tiredness and frequency", node: "symptoms", presents: ["nausea", "fatigue", "breast-tenderness-pain", "urinary-symptoms"] },
      { text: "Vomiting severe enough to cause dehydration or weight loss", node: "symptoms", presents: ["hyperemesis"] },
      { text: "Heartburn, constipation, back or pelvic pain", node: "uterus", presents: ["back-pain", "constipation-presentation"] },
      { text: "Mild breathlessness on exertion; sudden or severe breathlessness is not normal", node: "resp", presents: ["breathlessness"] },
      { text: "Bleeding, pain, headache, visual change or reduced movements", node: "unmask", presents: ["bleeding-antepartum", "headache", "reduced-change-in-foetal-movements"] },
    ],
    signs: [
      { text: "Blood pressure dips in mid-pregnancy; a rise or new proteinuria suggests pre-eclampsia", node: "circ", presents: ["high-blood-pressure"], claims: ["OBP-NPA-001"] },
      { text: "Symphysis-fundal height in centimetres roughly matching gestation in weeks from 24 weeks", node: "screen", presents: ["small-for-gestational-age-large-for-gestational-age"], claims: ["OBP-NPA-001"] },
      { text: "Mild ankle oedema; one-sided calf swelling is not normal", node: "unmask", presents: ["peripheral-oedema-and-ankle-swelling", "swollen-limb-s"] },
      { text: "Flow murmur and a faster resting heart rate", node: "circ", presents: ["heart-murmurs"] },
    ],
    labs: [
      { text: "Dilutional fall in haemoglobin; true anaemia treated with iron", node: "labs", presents: ["anaemia-presentation"], claims: ["OBP-NPA-020"] },
      { text: "Low urea and creatinine; raised alkaline phosphatase", node: "labs" },
      { text: "Raised glucose on a glucose tolerance test in women at risk", node: "unmask", claims: ["OBP-NPA-001"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Booking: history, risk assessment, blood pressure, body mass index and urine",
        shows: {
          beginner: "Finds out whether the pregnancy is low or higher risk and sets the plan of care.",
          student: "Previous obstetric history, medical conditions, medicines, mental health, social and safeguarding needs; risk of pre-eclampsia, gestational diabetes, VTE and fetal growth restriction; urine culture for asymptomatic bacteriuria.",
        },
        node: "screen",
        claims: ["OBP-NPA-001", "OBP-NPA-020"],
      },
      { test: "Booking bloods: full blood count, blood group and red cell antibodies, screening for HIV, hepatitis B and syphilis, haemoglobinopathy screening", shows: "Anaemia, RhD status and antibodies that risk fetal haemolysis, treatable infections that can pass to the baby, carrier status.", node: "labs", claims: ["OBP-NPA-020"] },
      { test: "Dating ultrasound in the first trimester, with combined screening for trisomies if chosen", shows: "Viability, number of fetuses, gestational age; nuchal translucency and serum markers give a screening risk.", node: "screen", claims: ["OBP-NPA-020"] },
    ],
    confirmatory: [
      { test: "Mid-pregnancy fetal anomaly scan", shows: "Major structural anomalies and placental position.", node: "screen", claims: ["OBP-NPA-020"] },
      { test: "Oral glucose tolerance test at 24+0 to 28+0 weeks for women with risk factors", shows: "Gestational diabetes.", node: "unmask", claims: ["OBP-NPA-001"] },
    ],
    definitive: [
      { test: "Diagnostic testing (chorionic villus sampling or amniocentesis) after a higher-chance screening result, if the woman chooses", shows: "Fetal karyotype; carries a small risk of miscarriage.", node: "screen", claims: ["OBP-NPA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Confirm pregnancy, refer for midwife booking, review medicines for safety in pregnancy, and give advice on when to seek urgent help", claims: ["OBP-NPA-001", "OBP-NPA-020"] },
    ],
    firstLine: [
      { action: "Folic acid until 12 weeks (higher dose for women at higher risk of neural tube defects), vitamin D, healthy diet, food safety, stopping smoking and alcohol", claims: ["OBP-NPA-020"] },
      { action: "Common symptoms: reassurance and lifestyle measures; antiemetics for troublesome nausea, antacids for heartburn, fibre and fluids for constipation", claims: ["OBP-NPA-020"] },
    ],
    definitive: [
      { action: "Schedule of antenatal contacts with blood pressure, urine and fundal height; aspirin for women at high risk of pre-eclampsia; anti-D prophylaxis for RhD-negative women; pertussis and flu vaccination", claims: ["OBP-NPA-001", "OBP-NPA-020"] },
      { action: "Discuss birth options and plans, infant feeding and postnatal care in the third trimester", claims: ["OBP-NPA-020"] },
    ],
    escalation: [
      { action: "Refer to consultant-led or specialist care for pre-existing disease, high-risk history, abnormal screening, hypertension, gestational diabetes, abnormal growth, or safeguarding or perinatal mental health concerns", claims: ["OBP-NPA-020"] },
    ],
  },
  reasoning: [
    { answer: "Placental hormones reset maternal circulation, breathing, kidneys, metabolism and clotting so the mother can supply the fetus and survive birth." },
    { answer: "Nothing goes wrong in normal pregnancy; the adaptations themselves produce symptoms and shift normal test ranges." },
    { answer: "Nausea, tiredness, frequency, heartburn and breathlessness; lower haemoglobin, urea and creatinine; and a stress test that can unmask disease." },
    { answer: "Missed period and early symptoms; later, routine checks of blood pressure, urine, fundal height and scans track mother and fetus." },
    { answer: "Common symptoms are usually normal; consider hyperemesis, urinary infection, anaemia, reflux disease. Dangerous: ectopic pregnancy, pre-eclampsia, VTE, peripartum heart disease, sepsis." },
    { answer: "Early pain or bleeding, raised blood pressure with headache or visual change, sudden breathlessness, one-sided leg swelling, reduced fetal movements, itching, fluid loss." },
    { answer: "Screen and prevent: identify risk early, supplement and vaccinate, monitor regularly, and move higher-risk women to specialist care." },
    { answer: "Risk factors, abnormal screening or a complication changes the schedule of care, the place of birth and the timing of delivery." },
  ],
  twist: {
    change: "At 34 weeks the same woman has a headache, her blood pressure is 152/100 mmHg and urine dipstick shows 2+ protein.",
    consequence: "This is no longer normal pregnancy: pre-eclampsia is likely. She needs same-day assessment in secondary care with blood tests (platelets, liver and renal function, urine protein quantification), fetal assessment and antihypertensive treatment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why haemoglobin concentration falls in a healthy pregnancy even though red cell mass increases.",
      prompt: "Compare the rise in plasma volume with the rise in red cell mass.",
      keyPoints: ["Sodium and water retention expands plasma volume", "Red cell mass also rises, but proportionally less", "Concentration falls by dilution", "This lowers blood viscosity and helps placental flow", "True iron deficiency must still be looked for"],
      model: "Hormonal activation of sodium and water retention expands plasma volume early and substantially. Red cell mass also rises, driven by erythropoietin, but by a smaller proportion, so haemoglobin concentration falls by dilution. This physiological anaemia lowers viscosity and helps flow through the placenta, but iron deficiency is common, so pregnancy-specific thresholds are used to decide who needs treatment.",
      rule: "More plasma than cells: dilution, not deficiency, unless proven otherwise.",
    },
    q2: {
      kind: "recognition",
      stem: "A 33-year-old woman at 6 weeks by dates has lower abdominal pain on the left and some brown spotting. She felt faint this morning. She has a history of chlamydia.",
      prompt: "What dangerous cause must be excluded before her symptoms are attributed to normal early pregnancy?",
      keyPoints: ["Pain and bleeding in early pregnancy are not normal symptoms", "Risk factor of previous pelvic infection", "Faintness may mean intra-abdominal bleeding", "Ectopic pregnancy", "Urgent early pregnancy assessment with transvaginal ultrasound and serum hCG"],
      model: "Ectopic pregnancy. Pain and bleeding in early pregnancy, especially with faintness and a history of pelvic infection, need urgent assessment: observations, transvaginal ultrasound and serum hCG, and immediate resuscitation and surgical review if she is unstable.",
      answerLabel: "Ectopic pregnancy",
      rule: "Early pregnancy with pain or bleeding: think ectopic first.",
    },
    q3: {
      kind: "discrimination",
      stem: "A healthy woman at 28 weeks has these results: haemoglobin slightly below the non-pregnant range, creatinine at the low end of normal, raised alkaline phosphatase, and a mildly raised D-dimer. She is well.",
      lead: "Which result is most likely to need further action?",
      options: [
        { text: "Haemoglobin, if it falls below the pregnancy-specific threshold", why: "Correct. Iron deficiency is common and treatable; pregnancy has its own lower thresholds." },
        { text: "Raised alkaline phosphatase", why: "Expected: the placenta makes alkaline phosphatase.", errorType: "reading" },
        { text: "Low creatinine", why: "Expected: glomerular filtration rises in pregnancy.", errorType: "mechanism" },
        { text: "Raised D-dimer", why: "D-dimer rises in normal pregnancy, so it is unhelpful for ruling out VTE.", errorType: "reading" },
        { text: "None of them; all are normal for pregnancy", why: "Haemoglobin may still indicate iron deficiency needing treatment.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Interpret results against pregnancy ranges: some changes are expected, but anaemia below the pregnancy threshold is treated.",
      rule: "Pregnancy shifts the normal range; use the right one.",
    },
    q4: {
      kind: "investigation",
      stem: "A 35-year-old woman with a body mass index of 32 and a brother with type 2 diabetes is at her 16-week appointment. Her urine is normal.",
      lead: "Which test should be planned for her?",
      options: [
        { text: "Oral glucose tolerance test at about 24 to 28 weeks", why: "Correct. She has risk factors for gestational diabetes." },
        { text: "Urine dipstick for glucose at every visit as the screening test", why: "Glycosuria is common in normal pregnancy and is a poor screening test.", errorType: "knowledge" },
        { text: "HbA1c at 36 weeks", why: "Too late and not the standard screening test in pregnancy.", errorType: "sequencing" },
        { text: "Random glucose at booking only, with no further testing", why: "Insulin resistance rises later in pregnancy, so early tests can be normal.", errorType: "mechanism" },
        { text: "No testing because her urine is normal", why: "Normal urine does not exclude gestational diabetes.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Gestational diabetes is screened for in women with risk factors with a glucose tolerance test, timed for when insulin resistance has risen.",
      rule: "Risk factors for diabetes: OGTT in the late second trimester.",
    },
    q5: {
      kind: "management",
      stem: "A 30-year-old woman planning her first pregnancy has no medical history and no family history of neural tube defects. She asks what she should take.",
      lead: "What is the most appropriate advice?",
      options: [
        { text: "Standard-dose folic acid from before conception until 12 weeks, and vitamin D", why: "Correct. Folic acid reduces neural tube defects; vitamin D is advised throughout." },
        { text: "Higher-dose folic acid throughout pregnancy", why: "Higher dose is for women at increased risk, such as with diabetes, obesity or previous neural tube defect.", errorType: "threshold" },
        { text: "Start folic acid once the anomaly scan is normal", why: "The neural tube closes in the first weeks after conception.", errorType: "sequencing" },
        { text: "Vitamin A supplements", why: "High-dose vitamin A is teratogenic and should be avoided.", errorType: "knowledge" },
        { text: "Routine iron supplements for all women", why: "Iron is given for proven deficiency, not routinely.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Folic acid must start before conception because neural tube closure occurs early; higher doses are kept for higher-risk women.",
      rule: "Folic acid before you know you are pregnant.",
      safetyCritical: true,
    },
  },
  levels: {
    "Placental hormones reset maternal physiology": { beginner: "Pregnancy hormones change the body" },
    "Plasma volume and cardiac output rise, vascular resistance falls": { beginner: "More blood, harder-working heart" },
    "Progesterone deepens breathing and relaxes smooth muscle": { beginner: "Deeper breathing, slower gut" },
    "Insulin resistance and a hypercoagulable state develop": { beginner: "Sugar and clotting change" },
    "The growing uterus presses on surrounding structures": { beginner: "The growing womb presses on things" },
    "Nausea, tiredness, breast tenderness, frequency, heartburn and mild breathlessness": { beginner: "Normal pregnancy symptoms" },
    "Lower haemoglobin, urea and creatinine; raised alkaline phosphatase": { beginner: "Blood tests look different" },
    "Antenatal checks: blood pressure, urine, fundal height and scans": { beginner: "Regular pregnancy check-ups" },
    "Adaptations unmask pre-eclampsia, gestational diabetes or VTE": { beginner: "Pregnancy can reveal hidden illness" },
  },
  enquiry: {
    opening: "Nausea affects most pregnant women, which makes it odd to think of it as a disease.",
    questions: [
      {
        question: "Why does nausea and vomiting occur in early pregnancy?",
        status: "emerging",
        answer: {
          beginner: "Pregnancy hormones are part of the answer, and recent research suggests a hormone made by the placenta, called GDF15, plays a big role, especially in severe cases.",
          student: "Symptoms track hCG, peaking in the first trimester and being worse with twins and molar pregnancy. Genetic and hormonal studies link the placental hormone growth differentiation factor 15 (GDF15), which acts on the brainstem, to severe vomiting (hyperemesis gravidarum), with prior exposure to GDF15 possibly altering sensitivity.",
          advanced: "A protective role (avoiding toxins or pathogens during organogenesis) has been proposed but is hard to test. Whether GDF15 explains ordinary nausea as well as hyperemesis, and whether lowering its effect is safe, remain open questions.",
        },
        discriminate: "Does maternal sensitivity to GDF15 before pregnancy predict how severe vomiting becomes?",
        limits: "Much of the evidence is observational or genetic association; mechanistic human studies are few.",
        claims: ["OBP-NPA-010"],
      },
    ],
  },
  sources: [S.ng201, S.ukGuidance, S.textbook],
  claims: [
    { id: "OBP-NPA-010", text: "Hormonal basis of pregnancy (hCG, progesterone, oestrogen, human placental lactogen); cardiovascular, respiratory, renal, gastrointestinal, metabolic and haematological adaptations; growth of the uterus and its pressure effects; common symptoms of pregnancy; altered laboratory ranges; how adaptations unmask pre-eclampsia, gestational diabetes, VTE and heart disease; the possible role of GDF15 in pregnancy nausea. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OBP-NPA-001", text: "NICE NG201: first (booking) appointment by 10+0 weeks, within 2 weeks if contact is after 9+0 weeks; plan 10 routine appointments for nulliparous and 7 for parous women. Assess gestational diabetes risk at booking and offer an oral glucose tolerance test at 24+0 to 28+0 weeks if at risk. Assess pre-eclampsia risk at booking and in the second trimester and advise aspirin for those at risk; measure blood pressure and dipstick urine for protein at every routine appointment; over 20+0 weeks, first hypertension of 140/90 mmHg or more needs secondary care within 24 hours, and 160/110 mmHg or more the same day. Assess fetal growth restriction risk at booking and in the second trimester; symphysis fundal height at each appointment after 24+0 weeks (not more than every 2 weeks), plotted on a chart; scan if small (offer) or large (consider) for dates; no routine scans after 28 weeks in uncomplicated singleton pregnancies. After 24+0 weeks ask about fetal movements and advise contacting maternity services at any time with concerns.", source: "nice-ng201", locator: "NG201 1.1.4 to 1.1.8, 1.2.21 to 1.2.34", review: "unreviewed" },
    { id: "OBP-NPA-020", text: "Booking ideally by 10 weeks with risk assessment; booking bloods including blood group, antibodies, infection and haemoglobinopathy screening; urine culture; first-trimester dating scan and combined screening; mid-pregnancy anomaly scan; diagnostic testing after higher-chance results; blood pressure and urine at every visit; symphysis-fundal height from 24 weeks; glucose tolerance test at 24 to 28 weeks for women at risk; pregnancy-specific haemoglobin thresholds; folic acid until 12 weeks with higher dose for higher risk, vitamin D; aspirin for high risk of pre-eclampsia; anti-D prophylaxis; pertussis and flu vaccination; management of common symptoms; referral to specialist care for risk factors or complications. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
