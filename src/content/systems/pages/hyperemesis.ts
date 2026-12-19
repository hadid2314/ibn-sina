import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hyperemesis: severe vomiting in pregnancy, separating nausea and vomiting of pregnancy and hyperemesis gravidarum
 * from high-hCG states (molar and multiple pregnancy) and from other causes that must not be missed, with fluid,
 * electrolyte and thiamine care. Teaching draft, not clinically reviewed. Investigation and management points come from
 * general UK teaching and have not yet been checked against UK guidance.
 */
export const hyperemesis: TopicPage = {
  slug: "hyperemesis",
  vignette: {
    text:
      "A 24-year-old woman, 9 weeks pregnant, has vomited many times a day for 2 weeks and cannot keep down fluids or her tablets. She has lost 5 kg. She feels dizzy on standing and is passing little dark urine. She has no abdominal pain, fever or urinary symptoms. Heart rate 108 per minute, blood pressure 102/64 mmHg lying and 88/56 mmHg standing. Her mucous membranes are dry and urine dipstick shows ketones 3+.",
    question: "What is the most likely cause, and what are the first steps?",
    reveal:
      "Hyperemesis gravidarum: the severe end of nausea and vomiting of pregnancy, with weight loss, dehydration and ketosis, most common in the first trimester when hormone levels from the placenta peak. She needs IV fluids with potassium as needed, antiemetics given by a route she can tolerate, thiamine to prevent Wernicke encephalopathy, blood tests for electrolytes, kidney, liver and thyroid function, an ultrasound to look for a multiple or molar pregnancy, and assessment for thromboprophylaxis. Other causes of vomiting should still be considered, especially if it began after the first trimester or comes with pain or fever.",
  },
  summary: {
    beginner:
      "Feeling sick and being sick are very common in early pregnancy. In a small number of women it becomes so severe that they cannot keep food or drink down, lose weight and become dehydrated. This is called hyperemesis gravidarum. It is treated with fluids, anti-sickness medicines and vitamins, and it usually eases after the first few months. Doctors also check that something else, such as an infection, is not causing the vomiting.",
    student:
      "Nausea and vomiting of pregnancy (NVP) typically starts at around 6 weeks, peaks around 9 to 12 weeks and settles by the mid-second trimester. Hyperemesis gravidarum (HG) is the severe form: protracted vomiting with more than 5% loss of pre-pregnancy weight, dehydration and electrolyte imbalance. It is a diagnosis of exclusion; vomiting that starts after the first trimester, or comes with pain, fever, headache or jaundice, needs another explanation. Severity is scored (for example the PUQE score). Investigations: urine for ketones and infection, urea and electrolytes, liver and thyroid function, glucose, and ultrasound for multiple or molar pregnancy. Management: antiemetics in a stepwise ladder, IV fluids (normal saline with potassium), thiamine supplementation, thromboprophylaxis if admitted, and support for mental health.",
    advanced:
      "Transient biochemical hyperthyroidism is common in HG because hCG stimulates the TSH receptor; it usually needs no antithyroid treatment, but true Graves disease must be distinguished. Dextrose-containing fluids given before thiamine can precipitate Wernicke encephalopathy, and overly rapid correction of chronic hyponatraemia risks osmotic demyelination. Genetic studies have linked HG to the placental hormone GDF15 and its brainstem receptor, suggesting that a mother's prior exposure and sensitivity to the hormone shape severity, although this does not yet change treatment.",
  },
  normal: {
    beginner: "In early pregnancy, hormones from the developing placenta rise fast. Many women feel sick as a result, and the sickness fades as the hormones level off.",
    student:
      "Human chorionic gonadotrophin (hCG) rises rapidly to a peak at around 10 weeks, matching the timing of NVP. Oestrogen, progesterone (which slows gastric emptying) and placental GDF15 also rise. The area postrema in the brainstem lies outside the blood-brain barrier and senses circulating hormones and toxins, triggering nausea and vomiting through the vomiting centre.",
    advanced: "Pregnancy-related nausea may protect the embryo by discouraging foods likely to contain toxins during organogenesis, although this evolutionary explanation is a hypothesis, not proven.",
  },
  keyPoints: [
    "Hyperemesis gravidarum: severe vomiting with over 5% weight loss, dehydration and electrolyte imbalance.",
    "It is a diagnosis of exclusion; vomiting that starts after the first trimester needs another cause.",
    "Check for multiple and molar pregnancy with ultrasound.",
    "Give thiamine before or with fluids containing dextrose to prevent Wernicke encephalopathy.",
    "Admitted women need thromboprophylaxis assessment and mental health support.",
  ],
  mechanism: [
    {
      id: "hormone",
      kind: "trigger",
      label: "Rising placental hormones act on the brainstem vomiting centre",
      why: {
        beginner: "Pregnancy hormones reach a part of the brain that controls feeling sick.",
        student: "hCG, oestrogen and GDF15 rise in the first trimester; the area postrema senses them and drives the vomiting centre. Progesterone slows gastric emptying and relaxes the lower oesophageal sphincter.",
      },
      claims: ["OBP-HYP-010"],
    },
    {
      id: "hg",
      kind: "process",
      label: "Exaggerated pregnancy nausea and vomiting (hyperemesis gravidarum)",
      from: [{ id: "hormone", verb: "is amplified into", type: "causes" }],
      why: {
        beginner: "In some women the sickness is far stronger than usual and does not stop.",
        student: "Risk factors: previous HG, family history, multiple or molar pregnancy, first pregnancy, history of motion sickness or migraine. Severity relates to hormone level and individual sensitivity.",
      },
      claims: ["OBP-HYP-010"],
    },
    {
      id: "highHcg",
      kind: "process",
      label: "Very high hCG from a molar or multiple pregnancy",
      from: [{ id: "hormone", verb: "is raised further by", type: "causes" }],
      why: {
        beginner: "Twins or an abnormal pregnancy called a molar pregnancy make much more of the pregnancy hormone.",
        student: "Complete molar pregnancy and multiple pregnancy produce more trophoblast and hCG, so vomiting is more severe and hCG-driven thyroid stimulation more marked.",
      },
      claims: ["OBP-HYP-010"],
    },
    {
      id: "other",
      kind: "process",
      label: "Other causes of vomiting that happen to occur in pregnancy",
      from: [{ id: "hormone", verb: "must be told apart from", type: "causes" }],
      why: {
        beginner: "Infections, stomach bugs, diabetes problems, appendicitis and later pregnancy liver problems can also make a pregnant woman vomit.",
        student: "Urinary tract infection and pyelonephritis, gastroenteritis, diabetic ketoacidosis, hyperthyroidism, Addison disease, appendicitis, pancreatitis, cholecystitis, raised intracranial pressure, drugs, and later in pregnancy pre-eclampsia with HELLP and acute fatty liver of pregnancy.",
      },
      claims: ["OBP-HYP-010"],
    },
    {
      id: "deplete",
      kind: "process",
      label: "Vomiting and poor intake deplete water, salt, potassium and glucose",
      from: [{ id: "hg", verb: "leads to", type: "causes" }],
      why: {
        beginner: "Losing fluid and not eating dries the body out and uses up its sugar stores.",
        student: "Losses of gastric fluid cause hypovolaemia, hypokalaemia, hyponatraemia and a hypochloraemic metabolic alkalosis; starvation switches metabolism to fat, producing ketones. Thiamine stores are small and run out within weeks.",
      },
      claims: ["OBP-HYP-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Persistent vomiting, unable to keep fluids down, weight loss and dizziness",
      from: [{ id: "deplete", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "She cannot keep anything down, loses weight, feels faint and passes little urine.",
        student: "Weight loss, postural dizziness, oliguria, ptyalism (excess saliva), and inability to take oral medicines. Quality of life and mood are often severely affected.",
      },
      claims: ["OBP-HYP-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Ketonuria, low potassium and sodium, raised urea, abnormal thyroid or liver tests",
      from: [
        { id: "deplete", verb: "is shown by", type: "reveals" },
        { id: "highHcg", verb: "is shown by", type: "reveals" },
      ],
      predict: "Why do some women with hyperemesis have a low TSH and raised free T4 without having thyroid disease?",
      why: {
        beginner: "Urine and blood tests show dehydration, low salts and sometimes changes in thyroid and liver tests.",
        student: "Ketonuria, hypokalaemia, hyponatraemia, raised urea and haematocrit; mildly raised transaminases in some; low TSH with raised free T4 from hCG cross-reacting with the TSH receptor, settling as hCG falls.",
      },
      claims: ["OBP-HYP-020"],
    },
    {
      id: "scan",
      kind: "sign",
      label: "Uterus large for dates; multiple pregnancy or molar tissue on ultrasound",
      from: [{ id: "highHcg", verb: "is suggested by", type: "reveals" }],
      why: {
        beginner: "The womb may be bigger than expected, and the scan shows twins or an abnormal pregnancy.",
        student: "A complete mole may show a heterogeneous mass with cystic spaces and no fetus, often with vaginal bleeding and very high hCG. Ultrasound also confirms an ongoing intrauterine pregnancy and dates it.",
      },
      claims: ["OBP-HYP-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Wernicke encephalopathy, venous thromboembolism, oesophageal tears and distress",
      from: [{ id: "deplete", verb: "can cause", type: "risk" }],
      why: "Thiamine deficiency causes Wernicke encephalopathy (confusion, eye movement abnormality, ataxia). Dehydration and immobility raise the risk of venous thromboembolism. Forceful vomiting can tear the oesophageal mucosa (Mallory-Weiss). Severe electrolyte disturbance, acute kidney injury, depression and anxiety follow, and some women consider ending a wanted pregnancy.",
      claims: ["OBP-HYP-010"],
    },
  ],
  mindMap: [
    { label: "Pregnancy-related", items: ["Nausea and vomiting of pregnancy", "Hyperemesis gravidarum", "Multiple pregnancy", "Molar pregnancy"] },
    { label: "Infective", items: ["Urinary tract infection or pyelonephritis", "Gastroenteritis"] },
    { label: "Metabolic and endocrine", items: ["Diabetic ketoacidosis", "Hyperthyroidism", "Hypercalcaemia", "Addison disease"] },
    { label: "Surgical", items: ["Appendicitis", "Cholecystitis", "Pancreatitis", "Bowel obstruction"] },
    { label: "Later pregnancy", items: ["Pre-eclampsia and HELLP syndrome", "Acute fatty liver of pregnancy"] },
    { label: "Red flags", items: ["Onset after the first trimester", "Abdominal pain or fever", "Headache or visual disturbance", "Jaundice", "Confusion, ataxia or abnormal eye movements", "Blood in vomit"] },
    { label: "Key tests", items: ["Weight and severity score", "Urine ketones and culture", "Urea and electrolytes", "Liver and thyroid function", "Glucose", "Pelvic ultrasound"] },
  ],
  presentation: {
    symptoms: [
      { text: "Many episodes of vomiting a day in early pregnancy, unable to keep fluids or medicines down", node: "symptoms", claims: ["OBP-HYP-010"], presents: ["vomiting", "nausea"] },
      { text: "Weight loss, dizziness on standing, little dark urine", node: "deplete", presents: ["weight-loss", "dehydration"] },
      { text: "Burning on passing urine, loin pain, fever, or abdominal pain", node: "other", presents: ["urinary-symptoms", "abdominal-pain"] },
      { text: "Vaginal bleeding with severe vomiting", node: "highHcg", presents: ["abnormal-vaginal-bleeding"] },
      { text: "Low mood, anxiety or thoughts of ending the pregnancy", node: "harm", presents: ["mental-health-problems-in-pregnancy-or-postpartum"] },
      { text: "Confusion, unsteadiness or double vision", node: "harm", presents: ["confusion-acute-and-chronic", "diplopia"] },
    ],
    signs: [
      { text: "Tachycardia, postural hypotension, dry mucous membranes", node: "deplete" },
      { text: "Uterus large for dates", node: "scan" },
      { text: "Nystagmus, ophthalmoplegia or ataxia", node: "harm" },
    ],
    labs: [
      { text: "Ketonuria", node: "labs", claims: ["OBP-HYP-020"] },
      { text: "Hypokalaemia, hyponatraemia, raised urea; metabolic alkalosis", node: "labs", presents: ["electrolyte-abnormalities"] },
      { text: "Low TSH with raised free T4; mildly raised transaminases", node: "labs" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Weight, observations, hydration status and a severity score (for example PUQE)",
        shows: {
          beginner: "Shows how severe the sickness is and how dry she is.",
          student: "Percentage weight loss and haemodynamic state guide whether ambulatory or inpatient care is needed.",
        },
        node: "symptoms",
        claims: ["OBP-HYP-020"],
      },
      { test: "Urine dipstick for ketones and infection, with culture", shows: "Ketonuria in starvation; a urinary tract infection as cause or contributor.", node: "labs", claims: ["OBP-HYP-020"] },
      { test: "Urea and electrolytes, FBC, glucose, liver function; thyroid function and calcium if indicated", shows: "Electrolyte disturbance, dehydration, raised transaminases, gestational thyrotoxicosis, diabetic ketoacidosis.", node: "labs", claims: ["OBP-HYP-020"] },
    ],
    confirmatory: [
      { test: "Pelvic ultrasound", shows: "Confirms an intrauterine pregnancy and gestation; identifies multiple or molar pregnancy.", node: "scan", claims: ["OBP-HYP-020"] },
    ],
    definitive: [
      { test: "Targeted tests for other causes when features do not fit (for example lipase, abdominal imaging, blood gas)", shows: "Pancreatitis, surgical causes or diabetic ketoacidosis.", node: "other", claims: ["OBP-HYP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "IV fluid replacement with normal saline and potassium as needed, guided by electrolytes; avoid dextrose-only fluids until thiamine is given; correct hyponatraemia slowly", claims: ["OBP-HYP-001", "OBP-HYP-020"] },
      { action: "Antiemetic by a route she can tolerate (IV, intramuscular or rectal if vomiting prevents oral medicines)", claims: ["OBP-HYP-020"] },
    ],
    firstLine: [
      { action: "Antiemetic ladder: an antihistamine or phenothiazine first (for example cyclizine or prochlorperazine), then ondansetron or metoclopramide, discussing benefits and possible risks; corticosteroids for refractory cases under specialist care", claims: ["OBP-HYP-001", "OBP-HYP-020"] },
      { action: "Thiamine supplementation for prolonged vomiting; thromboprophylaxis with low molecular weight heparin if admitted, unless contraindicated", claims: ["OBP-HYP-020"] },
    ],
    definitive: [
      { action: "Ambulatory day-case rehydration when possible; small frequent meals and acid suppression for reflux once vomiting settles; plan for recurrence in future pregnancies", claims: ["OBP-HYP-001", "OBP-HYP-020"] },
      { action: "Treat any underlying cause found (for example infection, molar pregnancy referral to a specialist centre)", claims: ["OBP-HYP-020"] },
    ],
    escalation: [
      { action: "Refractory vomiting, weight loss despite treatment, Wernicke features or severe electrolyte disturbance: senior obstetric review, multidisciplinary care with dietetics and perinatal mental health, and consider enteral or parenteral nutrition", claims: ["OBP-HYP-001", "OBP-HYP-020"] },
    ],
  },
  reasoning: [
    { answer: "Placental hormones rise in the first trimester and act on the brainstem to cause nausea, which usually settles as levels plateau." },
    { answer: "Hormone levels are unusually high or the woman is unusually sensitive, or another illness is causing the vomiting." },
    { answer: "Dehydration, electrolyte loss, ketosis, thiamine deficiency, thrombosis, weight loss and psychological distress." },
    { answer: "Persistent vomiting from early pregnancy, weight loss, postural symptoms, ketonuria; timing and associated features point to other causes." },
    { answer: "Most likely: nausea and vomiting of pregnancy and hyperemesis gravidarum, urinary infection, gastroenteritis. Most dangerous: Wernicke encephalopathy as a complication, molar pregnancy, diabetic ketoacidosis, surgical abdomen, pre-eclampsia with HELLP and acute fatty liver later." },
    { answer: "Onset after the first trimester, pain, fever, jaundice, headache or visual change, confusion, ataxia or abnormal eye movements, haematemesis." },
    { answer: "Replace fluid and electrolytes, control vomiting with a stepwise antiemetic ladder, give thiamine, prevent thrombosis, and look for a cause." },
    { answer: "Molar or multiple pregnancy on scan, an alternative diagnosis, or failure of treatment changes the plan towards specialist care." },
  ],
  twist: {
    change: "The same woman, still vomiting after 3 weeks of IV fluids containing dextrose, becomes confused and unsteady, and has horizontal nystagmus.",
    consequence: "Wernicke encephalopathy from thiamine deficiency is likely. Give high-dose parenteral thiamine urgently, before any further glucose, and arrange senior medical and neurological review.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why nausea and vomiting of pregnancy are worst in the first trimester and more severe with twins or a molar pregnancy.",
      prompt: "Which placental hormones peak at that time, and where do they act?",
      keyPoints: ["hCG and GDF15 come from the placenta", "Levels peak late in the first trimester", "The area postrema senses circulating hormones", "It drives the vomiting centre", "More trophoblast means more hormone and worse symptoms"],
      model: "Placental hormones such as hCG and GDF15 rise rapidly in early pregnancy, peaking late in the first trimester. The area postrema, which lacks a blood-brain barrier, senses them and drives the vomiting centre. Multiple and molar pregnancies have more trophoblast, so levels and symptoms are higher; as levels plateau, nausea usually eases.",
      rule: "More placenta, more hormone, more vomiting.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman at 10 weeks with severe vomiting has had IV fluids for several days. She becomes confused, cannot walk steadily and has nystagmus and a weakness of eye movements.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Prolonged vomiting", "Glucose-containing fluids", "Confusion", "Ataxia and ophthalmoplegia", "Wernicke encephalopathy from thiamine deficiency"],
      model: "Wernicke encephalopathy. Give parenteral thiamine immediately, before further glucose, correct electrolytes, and seek urgent senior review; untreated it can cause permanent memory impairment.",
      answerLabel: "Wernicke encephalopathy",
      rule: "Vomiting plus confusion, ataxia and eye signs: thiamine now.",
    },
    q3: {
      kind: "discrimination",
      stem: "A woman at 24 weeks develops vomiting for 2 days with fever, rigors and right loin pain. She had no sickness earlier in the pregnancy.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Acute pyelonephritis", why: "Correct. New vomiting with fever, rigors and loin pain in the second trimester suggests upper urinary tract infection." },
        { text: "Hyperemesis gravidarum", why: "HG starts in the first trimester and does not cause fever and loin pain.", errorType: "discrimination" },
        { text: "Molar pregnancy", why: "Presents earlier, with bleeding and a large-for-dates uterus.", errorType: "knowledge" },
        { text: "Acute fatty liver of pregnancy", why: "Usually third trimester with jaundice and liver failure.", errorType: "discrimination" },
        { text: "Gestational thyrotoxicosis", why: "hCG-driven and transient in the first trimester; does not cause loin pain.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Hyperemesis is a first-trimester diagnosis of exclusion; vomiting beginning later with fever needs another cause.",
      rule: "New vomiting after the first trimester: find another cause.",
    },
    q4: {
      kind: "investigation",
      stem: "A woman at 8 weeks has severe vomiting, vaginal spotting, a uterus palpable above the pubic symphysis and a very high serum hCG.",
      lead: "What is the most useful investigation?",
      options: [
        { text: "Pelvic ultrasound", why: "Correct. Identifies a molar or multiple pregnancy." },
        { text: "Thyroid ultrasound", why: "Thyroid tests may be abnormal from hCG, but imaging the thyroid does not find the cause.", errorType: "application" },
        { text: "Upper gastrointestinal endoscopy", why: "Not indicated for vomiting of pregnancy without other features.", errorType: "application" },
        { text: "CT of the abdomen", why: "Radiation, and ultrasound answers the question.", errorType: "application" },
        { text: "Repeat hCG in 2 weeks", why: "Delays diagnosis of a molar pregnancy.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Large-for-dates uterus, bleeding and very high hCG with severe vomiting point to a molar or multiple pregnancy; ultrasound distinguishes them.",
      rule: "Big uterus, high hCG, bad vomiting: scan for mole or twins.",
    },
    q5: {
      kind: "management",
      stem: "A woman at 9 weeks has lost over 5% of her weight, has ketonuria and cannot keep oral antiemetics down. Potassium is low.",
      lead: "What is the most appropriate initial management?",
      options: [
        { text: "IV normal saline with potassium, a parenteral antiemetic and thiamine", why: "Correct. Rehydrate, replace potassium, control vomiting and prevent Wernicke encephalopathy." },
        { text: "IV dextrose alone", why: "Does not replace sodium and risks precipitating Wernicke encephalopathy without thiamine.", errorType: "knowledge" },
        { text: "Oral antiemetic and discharge", why: "She cannot keep oral medicines down and is dehydrated.", errorType: "threshold" },
        { text: "Refer for termination of pregnancy", why: "Not a treatment step; she needs active treatment and support.", errorType: "application" },
        { text: "Start antithyroid medicine", why: "Gestational thyrotoxicosis is hCG-driven and transient.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Fluids with potassium, a non-oral antiemetic and thiamine are the first steps, with thromboprophylaxis assessment on admission.",
      rule: "Salt, potassium, antiemetic, thiamine.",
      safetyCritical: true,
    },
  },
  levels: {
    "Rising placental hormones act on the brainstem vomiting centre": { beginner: "Pregnancy hormones trigger sickness" },
    "Exaggerated pregnancy nausea and vomiting (hyperemesis gravidarum)": { beginner: "Sickness far worse than usual" },
    "Very high hCG from a molar or multiple pregnancy": { beginner: "Twins or a molar pregnancy" },
    "Other causes of vomiting that happen to occur in pregnancy": { beginner: "Another illness causing vomiting" },
    "Vomiting and poor intake deplete water, salt, potassium and glucose": { beginner: "The body dries out and runs low" },
    "Persistent vomiting, unable to keep fluids down, weight loss and dizziness": { beginner: "Cannot keep anything down" },
    "Ketonuria, low potassium and sodium, raised urea, abnormal thyroid or liver tests": { beginner: "Tests show dehydration and low salts" },
    "Uterus large for dates; multiple pregnancy or molar tissue on ultrasound": { beginner: "Scan shows twins or a mole" },
    "Wernicke encephalopathy, venous thromboembolism, oesophageal tears and distress": { beginner: "Serious harm from long vomiting" },
  },
  enquiry: {
    opening: "Some women barely notice nausea in pregnancy while others are admitted again and again, and it tends to run in families.",
    questions: [
      {
        question: "Why are some women far more sensitive to pregnancy hormones than others?",
        status: "emerging",
        answer: {
          beginner: "Some women's bodies react much more strongly to a hormone made by the placenta, and this can be inherited.",
          student: "Genetic studies link HG to variants in GDF15 and its receptor GFRAL in the brainstem. Women with lower GDF15 levels before pregnancy may be more sensitive when placental GDF15 rises, which could explain why symptoms vary so much.",
          advanced: "The idea that prior exposure sets sensitivity raises the possibility of prevention by desensitisation or of treatment by blocking the receptor, but these are hypotheses still being tested and not current practice. How GDF15 interacts with hCG and other hormones is not settled.",
        },
        discriminate: "Does measuring GDF15 before or early in pregnancy predict who will develop severe hyperemesis?",
        limits: "Evidence comes mainly from genetic association and observational studies; intervention trials have not reported.",
        claims: ["OBP-HYP-010"],
      },
    ],
  },
  sources: [S.ng201, S.ukGuidance, S.textbook],
  claims: [
    { id: "OBP-HYP-010", text: "Placental hormones (hCG, oestrogen, progesterone, GDF15) and the area postrema in nausea and vomiting of pregnancy; risk factors for hyperemesis gravidarum; molar and multiple pregnancy; other causes of vomiting in pregnancy; fluid, electrolyte, acid-base and thiamine depletion; complications including Wernicke encephalopathy, VTE, Mallory-Weiss tears and psychological distress; GDF15 sensitivity as an emerging explanation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OBP-HYP-001", text: "NICE NG201: reassure that mild to moderate nausea and vomiting are common and usually settle by 16 to 20 weeks; suggest ginger for those preferring a non-drug option; offer an antiemetic chosen with the woman (NICE table 1 sets out the options); for moderate to severe symptoms consider intravenous fluids, ideally as an outpatient, and acupressure as an adjunct; consider inpatient care if vomiting is severe and not responding, including hyperemesis gravidarum, following the RCOG guideline, and assess venous thromboembolism risk after any admission.", source: "nice-ng201", locator: "Recommendations 1.4.1 to 1.4.7", review: "unreviewed" },
    { id: "OBP-HYP-020", text: "Hyperemesis gravidarum defined by over 5% weight loss, dehydration and electrolyte imbalance; severity scoring such as PUQE; urine ketones and culture, electrolytes, FBC, glucose, liver and thyroid function; ultrasound for multiple or molar pregnancy; IV normal saline with potassium, avoiding dextrose before thiamine and slow sodium correction; stepwise antiemetics with discussion of risks; corticosteroids for refractory cases; thiamine; thromboprophylaxis if admitted; ambulatory care; specialist and multidisciplinary escalation and nutrition support. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
