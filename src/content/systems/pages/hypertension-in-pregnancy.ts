import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hypertension in pregnancy: chronic and gestational hypertension, pre-eclampsia and eclampsia.
 * Teaching draft, not clinically reviewed. Written from general UK teaching; thresholds, drug choices and
 * timing of birth are not yet checked against UK guidance.
 */
export const hypertensionInPregnancy: TopicPage = {
  slug: "hypertension-in-pregnancy",
  vignette: {
    text:
      "A 31-year-old woman in her first pregnancy attends a routine midwife appointment at 34 weeks. Her booking blood pressure was 112/70 mmHg. Today it is 158/102 mmHg on two readings and her urine dipstick shows 2+ protein. She has had a frontal headache for two days, has seen flashing lights, and her rings no longer fit. Her reflexes are brisk.",
    question: "How can a problem that begins in the placenta raise her blood pressure, leak protein into her urine and threaten a seizure?",
    reveal:
      "Pre-eclampsia with symptoms of severe disease. A poorly perfused placenta releases factors that injure the mother's blood vessel lining throughout the body, causing vasoconstriction, leaky capillaries and organ dysfunction. She needs same-day admission, blood pressure control (labetalol first line), bloods for platelets, liver and kidney function, fetal assessment, and a plan for birth, which is the only cure. Magnesium sulfate is given if she fits or if a fit seems likely.",
  },
  summary: {
    beginner:
      "Blood pressure can rise in pregnancy. Sometimes it is simply high blood pressure. Sometimes it is pre-eclampsia, a condition caused by the placenta that affects the mother's blood vessels, kidneys, liver and brain and can slow the baby's growth. It is found by checking blood pressure and urine at every antenatal visit. It only goes away after the baby and placenta are delivered. A seizure caused by it is called eclampsia.",
    student:
      "Hypertension in pregnancy is a blood pressure (BP) of 140/90 mmHg or more; severe is 160/110 mmHg or more. Chronic hypertension is present before pregnancy or before 20 weeks. Gestational hypertension is new hypertension after 20 weeks without proteinuria or other features. Pre-eclampsia is new hypertension after 20 weeks with proteinuria, other maternal organ dysfunction (renal, liver, neurological, haematological) or uteroplacental dysfunction. Eclampsia is a seizure in a woman with pre-eclampsia. HELLP is haemolysis, elevated liver enzymes and low platelets. Women at risk take low-dose aspirin from 12 weeks until birth. Treat with labetalol first line (nifedipine if unsuitable, then methyldopa); stop angiotensin-converting enzyme (ACE) inhibitors and angiotensin receptor blockers in pregnancy. Magnesium sulfate prevents and treats eclamptic seizures. Birth of the placenta is the definitive treatment.",
    advanced:
      "The two-stage model (poor placentation, then a maternal endothelial syndrome driven by an excess of anti-angiogenic factors such as soluble fms-like tyrosine kinase 1 over placental growth factor, PlGF) fits early-onset disease with fetal growth restriction well. Late-onset disease often has a normally grown baby and may reflect a maternal cardiovascular system that cannot meet the demands of a large placenta. Pre-eclampsia can present without proteinuria, without marked hypertension, or for the first time after birth, and it marks a raised lifetime risk of cardiovascular disease.",
  },
  normal: {
    beginner: "In a healthy pregnancy the mother's blood vessels relax, so blood pressure dips in the middle months and returns to her usual level near the end. The arteries of the womb widen greatly to feed the placenta.",
    student:
      "Systemic vascular resistance falls, so BP falls to a nadir in the second trimester despite a rise in cardiac output and plasma volume. Trophoblast invades the spiral arteries and converts them into wide, low-resistance vessels. Glomerular filtration rises, so creatinine and urate fall.",
    advanced: "Because of the mid-pregnancy dip, chronic hypertension can be masked at booking and then be mistaken for gestational hypertension later.",
  },
  keyPoints: [
    "140/90 mmHg or more is hypertension; 160/110 mmHg or more is severe and needs urgent treatment.",
    "Before 20 weeks: chronic. After 20 weeks alone: gestational. After 20 weeks with proteinuria or organ or placental dysfunction: pre-eclampsia.",
    "Headache, visual disturbance, epigastric pain, vomiting or sudden swelling in pregnancy: check blood pressure and urine the same day.",
    "Labetalol first line; magnesium sulfate for eclampsia; birth is the cure.",
    "Low-dose aspirin from 12 weeks for women at increased risk.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Risk factors and abnormal placentation",
      why: {
        beginner: "Some women are more likely to be affected: a first pregnancy, twins, a previous affected pregnancy, or existing blood pressure, kidney or immune conditions or diabetes.",
        student: "High risk: hypertensive disease in a previous pregnancy, chronic kidney disease, autoimmune disease such as lupus or antiphospholipid syndrome, diabetes, chronic hypertension. Moderate risk: first pregnancy, age 40 or over, more than 10 years since the last pregnancy, high body mass index, family history, multiple pregnancy.",
      },
      claims: ["OB-HTN-010"],
    },
    {
      id: "spiral",
      kind: "process",
      label: "Spiral arteries fail to remodel",
      from: [{ id: "risk", verb: "predispose to", type: "causes" }],
      why: {
        beginner: "The womb's arteries should widen into broad channels. Here they stay narrow, so the placenta is short of blood.",
        student: "Shallow trophoblast invasion leaves the spiral arteries muscular and high-resistance. The placenta is under-perfused and exposed to oxidative stress.",
      },
      claims: ["OB-HTN-010"],
    },
    {
      id: "endothelium",
      kind: "process",
      label: "Placental factors injure maternal endothelium",
      from: [{ id: "spiral", verb: "makes the placenta release", type: "causes" }],
      predict: "The lining of every maternal blood vessel becomes dysfunctional. What would you expect in the arterioles, the capillaries, the glomeruli and the platelets?",
      why: {
        beginner: "The struggling placenta sends signals into the mother's blood that damage the lining of her blood vessels everywhere.",
        student: "Excess anti-angiogenic factors and reduced PlGF cause widespread endothelial dysfunction: less nitric oxide and prostacyclin, more vasoconstriction, capillary leak and platelet activation.",
      },
      claims: ["OB-HTN-010"],
    },
    {
      id: "bp",
      kind: "sign",
      label: "New hypertension after 20 weeks",
      from: [{ id: "endothelium", verb: "causes vasoconstriction and", type: "causes" }],
      why: {
        beginner: "Tightened blood vessels push the pressure up.",
        student: "Raised systemic vascular resistance. BP of 140/90 mmHg or more; 160/110 mmHg or more risks intracerebral haemorrhage and needs prompt treatment.",
      },
      claims: ["OB-HTN-010"],
    },
    {
      id: "protein",
      kind: "lab",
      label: "Proteinuria, rising creatinine",
      from: [{ id: "endothelium", verb: "in the glomerulus is shown by", type: "reveals" }],
      why: {
        beginner: "The kidney's filters swell and leak protein into the urine.",
        student: "Glomerular endotheliosis. Dipstick protein is quantified with a urine protein:creatinine or albumin:creatinine ratio. A creatinine or urate that is 'normal' for a non-pregnant adult may be raised for pregnancy.",
      },
      claims: ["OB-HTN-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Headache, visual disturbance, epigastric pain, swelling",
      from: [
        { id: "endothelium", verb: "with capillary leak causes", type: "causes" },
        { id: "bp", verb: "worsens", type: "worsens" },
      ],
      why: {
        beginner: "Fluid leaks into tissues. In the brain this causes headache and flashing lights; around the liver it causes pain under the ribs; in the face, hands and feet it causes sudden swelling.",
        student: "Cerebral oedema and vasospasm (headache, scotomata, hyperreflexia, clonus), liver capsule stretch (epigastric or right upper quadrant pain, vomiting) and sudden oedema of face, hands and feet. Many women have no symptoms.",
      },
      claims: ["OB-HTN-010"],
    },
    {
      id: "hellp",
      kind: "lab",
      label: "HELLP: haemolysis, raised liver enzymes, low platelets",
      from: [{ id: "endothelium", verb: "in liver and small vessels is shown by", type: "reveals" }],
      why: {
        beginner: "Damaged small vessels break up red cells and use up platelets, and the liver is injured.",
        student: "Microangiopathic haemolysis (raised lactate dehydrogenase and bilirubin, fragments on film), raised transaminases and thrombocytopenia. A severe variant that can occur with only modest hypertension.",
      },
      claims: ["OB-HTN-010"],
    },
    {
      id: "eclampsia",
      kind: "complication",
      label: "Eclampsia, stroke, pulmonary oedema, organ failure",
      from: [
        { id: "symptoms", verb: "can progress to", type: "risk" },
        { id: "bp", verb: "if severe risks", type: "risk" },
      ],
      why: {
        beginner: "The brain can become irritable enough to cause a fit, or a vessel can bleed. The lungs, kidneys and liver can fail.",
        student: "Generalised tonic-clonic seizures (before, during or after birth), intracerebral haemorrhage, pulmonary oedema (worsened by fluid overload), acute kidney injury, liver haematoma or rupture and disseminated intravascular coagulation.",
      },
      claims: ["OB-HTN-010"],
    },
    {
      id: "fetus",
      kind: "complication",
      label: "Fetal growth restriction, abruption, preterm birth, stillbirth",
      from: [{ id: "spiral", verb: "starves the baby and risks", type: "risk" }],
      why: {
        beginner: "A placenta with a poor blood supply cannot feed the baby well and may come away from the womb early.",
        student: "Uteroplacental insufficiency: small-for-gestational-age baby, reduced liquor, abnormal umbilical artery Doppler, placental abruption and iatrogenic prematurity.",
      },
      claims: ["OB-HTN-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Chronic hypertension", "Gestational hypertension", "Pre-eclampsia", "Eclampsia", "HELLP syndrome", "Pre-eclampsia on chronic hypertension"] },
    { label: "High-risk factors", items: ["Hypertensive disease in a previous pregnancy", "Chronic kidney disease", "Lupus, antiphospholipid syndrome", "Diabetes", "Chronic hypertension"] },
    { label: "Moderate-risk factors", items: ["First pregnancy", "Age 40 or over", "Interval over 10 years", "High body mass index", "Family history", "Multiple pregnancy"] },
    { label: "Medicines", items: ["Aspirin (prevention)", "Labetalol", "Nifedipine", "Methyldopa", "Magnesium sulfate", "Corticosteroids for fetal lungs"] },
    { label: "Avoid in pregnancy", items: ["ACE inhibitors", "Angiotensin receptor blockers", "Thiazide diuretics"] },
    { label: "Complications", items: ["Eclampsia", "Stroke", "HELLP", "Pulmonary oedema", "Acute kidney injury", "Abruption", "Growth restriction", "Later cardiovascular disease"] },
  ],
  presentation: {
    symptoms: [
      { text: "Often none: found at a routine antenatal check", node: "bp", presents: ["high-blood-pressure"] },
      { text: "Severe headache not relieved by simple analgesia", node: "symptoms", presents: ["headache"] },
      { text: "Blurred vision, flashing lights or blind spots", node: "symptoms", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Epigastric or right upper quadrant pain, vomiting", node: "symptoms", presents: ["abdominal-pain", "vomiting"] },
      { text: "Sudden swelling of face, hands or feet", node: "symptoms", presents: ["peripheral-oedema-and-ankle-swelling"] },
      { text: "Seizure", node: "eclampsia", presents: ["fits-seizures"] },
      { text: "Reduced fetal movements", node: "fetus", presents: ["reduced-change-in-foetal-movements"] },
    ],
    signs: [
      { text: "BP 140/90 mmHg or more; severe at 160/110 mmHg or more", node: "bp" },
      { text: "Brisk reflexes and clonus", node: "symptoms" },
      { text: "Epigastric or liver tenderness", node: "hellp" },
      { text: "Fundal height small for dates", node: "fetus", presents: ["small-for-gestational-age-large-for-gestational-age"] },
    ],
    labs: [
      { text: "Proteinuria on dipstick, confirmed by protein:creatinine or albumin:creatinine ratio", node: "protein", presents: ["abnormal-urinalysis"] },
      { text: "Falling platelets, raised transaminases, raised creatinine, haemolysis", node: "hellp" },
      { text: "Growth restriction, reduced liquor or abnormal umbilical artery Doppler on ultrasound", node: "fetus" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Blood pressure with the correct cuff size, repeated; urine dipstick at every antenatal contact",
        shows: {
          beginner: "High pressure and protein in the urine are the two early warnings, usually before any symptoms.",
          student: "Screening for hypertension and proteinuria. 1+ protein or more is quantified. A raised BP after 20 weeks with symptoms needs same-day assessment.",
        },
        node: "bp",
        claims: ["OB-HTN-001"],
      },
      { test: "Urine protein:creatinine or albumin:creatinine ratio", shows: "Quantifies proteinuria when the dipstick shows 1+ or more: protein:creatinine ratio 30 mg/mmol or more, or albumin:creatinine ratio 8 mg/mmol or more, is significant. Not a first morning sample, and no routine 24-hour collection.", node: "protein", claims: ["OB-HTN-001"] },
    ],
    confirmatory: [
      { test: "Full blood count, liver function, urea, electrolytes and creatinine; clotting if platelets are low", shows: "Thrombocytopenia, raised transaminases, haemolysis and renal impairment define organ dysfunction and HELLP.", node: "hellp", claims: ["OB-HTN-001"] },
      { test: "Placental growth factor (PlGF)-based testing when pre-eclampsia is suspected between 20 weeks and 36 weeks plus 6 days", shows: "A normal result helps rule out pre-eclampsia in the near future; a low PlGF supports placental disease.", node: "endothelium", claims: ["OB-HTN-001"] },
    ],
    definitive: [
      { test: "Fetal assessment: cardiotocography and ultrasound for growth, liquor volume and umbilical artery Doppler", shows: "Uteroplacental dysfunction, which both supports the diagnosis and guides timing of birth.", node: "fetus", claims: ["OB-HTN-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Severe hypertension (160/110 mmHg or more): admit and lower BP promptly with oral labetalol or nifedipine, or intravenous labetalol or hydralazine, with frequent BP and continuous fetal monitoring", claims: ["OB-HTN-001"] },
      { action: "Eclampsia: call for help, airway and left lateral position, intravenous magnesium sulfate (4 g over 5 to 15 minutes, then 1 g/hour for 24 hours, or for 24 hours after the last fit; a further 2 to 4 g for recurrent fits), control BP, then deliver once the mother is stable", detail: "Diazepam and phenytoin are not alternatives to magnesium sulfate in eclampsia.", claims: ["OB-HTN-001", "OB-HTN-020"] },
      { action: "On magnesium: monitor reflexes, respiratory rate, oxygen saturation and urine output; loss of reflexes or respiratory depression means toxicity, treated by stopping the infusion and giving calcium gluconate", claims: ["OB-HTN-020"] },
    ],
    firstLine: [
      { action: "Antihypertensive for sustained BP of 140/90 mmHg or more: labetalol first line, nifedipine if labetalol is unsuitable (for example asthma), then methyldopa; aim for 135/85 mmHg or less", claims: ["OB-HTN-001"] },
      { action: "Pre-eclampsia: obstetric-led care with regular BP, bloods and fetal monitoring; admit if severe hypertension, symptoms, abnormal bloods or fetal concern", claims: ["OB-HTN-001"] },
      { action: "Chronic hypertension: stop ACE inhibitors, angiotensin receptor blockers and thiazides when pregnancy is planned or confirmed and change to a pregnancy-safe drug", claims: ["OB-HTN-001"] },
      { action: "Prevention: aspirin 75 to 150 mg daily from 12 weeks until birth for women with one high-risk or two or more moderate-risk factors", claims: ["OB-HTN-001"] },
    ],
    definitive: [
      { action: "Birth of the baby and placenta. Pre-eclampsia: from 37 weeks, start birth within 24 to 48 hours; before 37 weeks, continue surveillance unless there are recorded indications (for example uncontrolled BP on 3 drugs, worsening bloods, neurological features, abruption, fetal compromise); gestational or chronic hypertension below 160/110 mmHg does not need planned birth before 37 weeks", claims: ["OB-HTN-001"] },
      { action: "If preterm birth is planned: antenatal corticosteroids for fetal lung maturity and magnesium sulfate for fetal neuroprotection at early gestations", claims: ["OB-HTN-001"] },
    ],
    escalation: [
      { action: "Severe pre-eclampsia, HELLP or eclampsia: senior obstetric, anaesthetic and neonatal input, high-dependency care, maintenance fluids limited to 80 mL/hour to avoid pulmonary oedema, and correction of coagulopathy before birth", detail: "Steroids are not used to treat HELLP syndrome itself.", claims: ["OB-HTN-001", "OB-HTN-020"] },
      { action: "After birth: continue monitoring (eclampsia can occur postnatally), use antihypertensives compatible with breastfeeding such as enalapril, nifedipine or amlodipine, avoid methyldopa because of low mood, and arrange GP review, advice on aspirin in future pregnancies and long-term cardiovascular risk", claims: ["OB-HTN-001", "OB-HTN-020"] },
    ],
  },
  reasoning: [
    { answer: "Pregnancy lowers vascular resistance and remodels the spiral arteries into wide channels, so BP dips mid-pregnancy and the placenta is well perfused." },
    { answer: "In pre-eclampsia placentation is shallow; the under-perfused placenta releases factors that damage maternal endothelium." },
    { answer: "Vasoconstriction (hypertension), glomerular leak (proteinuria), capillary leak (oedema, cerebral irritability), platelet consumption and liver injury (HELLP), and a starved fetus." },
    { answer: "Usually silent raised BP and proteinuria after 20 weeks; warning symptoms are headache, visual disturbance, epigastric pain, vomiting and sudden swelling." },
    { answer: "Chronic or gestational hypertension, white-coat effect, renal disease, migraine, epilepsy, acute fatty liver of pregnancy, thrombotic microangiopathy, phaeochromocytoma." },
    { answer: "BP of 160/110 mmHg or more, neurological symptoms or clonus, epigastric pain, falling platelets or rising transaminases, a seizure, or fetal compromise." },
    { answer: "Prevent with aspirin in women at risk, control BP to protect the mother's brain, watch mother and fetus closely, prevent or stop seizures with magnesium, and time birth to balance prematurity against maternal risk." },
    { answer: "Gestation (steroids and magnesium if preterm), severity and organ involvement (bring birth forward), asthma (avoid labetalol), and the postnatal period (different drug choices, continuing risk)." },
  ],
  twist: {
    change: "She is given labetalol and admitted. That evening she has a generalised tonic-clonic seizure lasting 90 seconds.",
    consequence: "Eclampsia. Protect the airway, turn her to the left lateral position and give intravenous magnesium sulfate, not a benzodiazepine or phenytoin first. Control BP and deliver once she is stable; the seizure is not itself a reason for immediate caesarean before stabilisation.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how abnormal placentation leads to hypertension and proteinuria in the mother.",
      prompt: "Go from spiral arteries to endothelium to organs.",
      keyPoints: ["Failed spiral artery remodelling", "Placental under-perfusion", "Release of anti-angiogenic factors", "Widespread maternal endothelial dysfunction", "Vasoconstriction and glomerular endotheliosis"],
      model: "Trophoblast fails to convert the spiral arteries into low-resistance vessels, so the placenta is under-perfused. It releases anti-angiogenic factors into the maternal circulation, which cause generalised endothelial dysfunction. Loss of vasodilators raises vascular resistance and BP; swelling of glomerular endothelium lets protein leak into the urine.",
      rule: "Placental disease, maternal endothelial syndrome.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman at 30 weeks has epigastric pain and vomiting. BP is 146/94 mmHg. Platelets are 82 x 10^9/L, alanine aminotransferase is five times the upper limit and lactate dehydrogenase is raised.",
      prompt: "What is this and why does it matter that BP is only modestly raised?",
      keyPoints: ["HELLP syndrome", "Haemolysis", "Elevated liver enzymes", "Low platelets", "Severity is not judged by BP alone"],
      model: "HELLP syndrome, a severe form of pre-eclampsia. It can occur with modest hypertension and little proteinuria, so epigastric pain in later pregnancy always needs BP, urine and bloods.",
      answerLabel: "HELLP syndrome",
      rule: "Epigastric pain in pregnancy: check platelets and liver enzymes.",
    },
    q3: {
      kind: "management",
      stem: "A woman with pre-eclampsia at 35 weeks has a generalised tonic-clonic seizure on the antenatal ward. Her airway is being supported.",
      lead: "Which medicine should be given first?",
      options: [
        { text: "Intravenous magnesium sulfate", why: "Correct. It treats the seizure and prevents recurrence in eclampsia." },
        { text: "Intravenous lorazepam", why: "Used for other seizures; in eclampsia magnesium is more effective and is first choice.", errorType: "application" },
        { text: "Intravenous phenytoin", why: "Inferior to magnesium in eclampsia.", errorType: "knowledge" },
        { text: "Oral labetalol", why: "BP control is needed but does not stop the seizure, and she cannot swallow safely.", errorType: "sequencing" },
        { text: "Intravenous calcium gluconate", why: "This is the antidote to magnesium toxicity, not a treatment for eclampsia.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Magnesium sulfate is the anticonvulsant of choice in eclampsia; then control BP and plan birth.",
      rule: "Eclampsia: magnesium first.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 29-year-old woman with asthma that needs a regular preventer inhaler has gestational hypertension at 30 weeks with a sustained BP of 152/98 mmHg and no proteinuria.",
      lead: "Which antihypertensive is most appropriate?",
      options: [
        { text: "Nifedipine", why: "Correct. Used when labetalol is unsuitable." },
        { text: "Labetalol", why: "First line in general, but a beta-blocker is avoided in asthma.", errorType: "application" },
        { text: "Ramipril", why: "ACE inhibitors are fetotoxic and contraindicated in pregnancy.", errorType: "knowledge" },
        { text: "Bendroflumethiazide", why: "Thiazides are avoided in pregnancy.", errorType: "knowledge" },
        { text: "No treatment until BP reaches 160/110 mmHg", why: "Sustained BP of 140/90 mmHg or more is treated; 160/110 mmHg is the threshold for urgent treatment.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Labetalol, then nifedipine, then methyldopa; choose by contraindications.",
      rule: "Asthma: nifedipine, not labetalol.",
    },
    q5: {
      kind: "discrimination",
      stem: "A woman is found to have a BP of 148/96 mmHg at 12 weeks of pregnancy. Urine protein is negative and there is no previous BP recorded.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Chronic hypertension", why: "Correct. Hypertension before 20 weeks predates the pregnancy." },
        { text: "Gestational hypertension", why: "Defined by new hypertension after 20 weeks.", errorType: "threshold" },
        { text: "Pre-eclampsia", why: "Arises after 20 weeks (except rarely with molar pregnancy) and needs proteinuria or organ or placental dysfunction.", errorType: "discrimination" },
        { text: "Normal physiological change", why: "BP falls, not rises, in early pregnancy.", errorType: "mechanism" },
        { text: "Eclampsia", why: "Requires a seizure.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Timing relative to 20 weeks separates chronic from pregnancy-induced hypertension. She is also at high risk of pre-eclampsia and should take aspirin.",
      rule: "Before 20 weeks: chronic.",
    },
  },
  levels: {
    "Risk factors and abnormal placentation": { beginner: "Some pregnancies are at higher risk" },
    "Spiral arteries fail to remodel": { beginner: "The womb's arteries stay too narrow" },
    "Placental factors injure maternal endothelium": { beginner: "The placenta's signals damage the mother's vessel lining" },
    "New hypertension after 20 weeks": { beginner: "Blood pressure rises in later pregnancy" },
    "Proteinuria, rising creatinine": { beginner: "Protein leaks into the urine" },
    "Headache, visual disturbance, epigastric pain, swelling": { beginner: "Headache, flashing lights, pain under the ribs, swelling" },
    "HELLP: haemolysis, raised liver enzymes, low platelets": { beginner: "Blood cells break up, liver injured, platelets fall" },
    "Eclampsia, stroke, pulmonary oedema, organ failure": { beginner: "Fits, stroke and organ damage" },
    "Fetal growth restriction, abruption, preterm birth, stillbirth": { beginner: "The baby grows poorly or comes early" },
  },
  enquiry: {
    opening: "Pre-eclampsia has been called the disease of theories: the placenta is necessary for it, yet the illness is felt in the mother's brain, liver and kidneys.",
    questions: [
      {
        question: "Is pre-eclampsia one disease of the placenta, or two conditions that look alike?",
        status: "debated",
        answer: {
          beginner: "When it starts early, the placenta is usually small and poorly supplied and the baby is small. When it starts near the due date, the baby is often a normal size. These may be different problems that end in the same way.",
          student: "Early-onset disease fits the placental model: failed spiral artery remodelling, abnormal uterine artery Doppler and growth restriction. Late-onset disease often shows little placental pathology, and one view is that the maternal circulation cannot keep up with a large, mature placenta. Both converge on an imbalance of angiogenic factors and endothelial dysfunction.",
          advanced: "The distinction matters for prediction and prevention: aspirin started early appears to reduce mainly preterm disease, and first-trimester screening predicts early disease far better than late disease. Whether maternal cardiovascular maladaptation is a cause or a consequence remains unresolved.",
        },
        discriminate: "If late-onset disease is primarily maternal, pre-pregnancy cardiovascular measurements should predict it independently of placental markers.",
        limits: "Early and late onset are separated by an arbitrary gestation and overlap considerably; most mechanistic data come from placentas examined after birth.",
        claims: ["OB-HTN-010"],
      },
    ],
  },
  sources: [S.ng133, S.ukGuidance, S.textbook],
  claims: [
    { id: "OB-HTN-010", text: "Cardiovascular and renal adaptation to pregnancy; spiral artery remodelling; two-stage model of pre-eclampsia with angiogenic imbalance and maternal endothelial dysfunction; definitions of chronic hypertension, gestational hypertension, pre-eclampsia, eclampsia and HELLP; risk factors; clinical features and maternal and fetal complications; early and late-onset phenotypes; later cardiovascular risk. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OB-HTN-001", text: "Aspirin 75 to 150 mg from 12 weeks for 1 high-risk or more than 1 moderate-risk factor; dipstick 1+ quantified by PCR (30 mg/mmol) or ACR (8 mg/mmol); PlGF-based testing 20 to 36+6 weeks; stop ACE inhibitors and ARBs within 2 working days, avoid thiazides; treat at 140/90, target 135/85; labetalol, then nifedipine, then methyldopa; admission and bloods as in tables 1 and 2; severe hypertension 160/110 treated with labetalol, oral nifedipine or IV hydralazine; magnesium sulfate Collaborative Eclampsia Trial regimen; no diazepam or phenytoin as alternatives; fluids limited to 80 mL/hour; no steroids for HELLP; timing of birth (table 3); corticosteroids and magnesium for planned preterm birth; postnatal enalapril, nifedipine or amlodipine, stop methyldopa within 2 days.", source: "nice-ng133", locator: "Recommendations 1.1.2, 1.1.3, 1.2.3 to 1.2.7, 1.3.3 to 1.3.12, 1.4.3 to 1.4.7 (table 1), 1.5.2 to 1.5.12 (tables 2 and 3), 1.8.1 to 1.8.14, 1.9.4 to 1.9.8", review: "unreviewed" },
    { id: "OB-HTN-020", text: "Cuff technique and same-day assessment advice; clotting tests; magnesium toxicity monitoring and calcium gluconate; airway and positioning in eclampsia; correction of coagulopathy; avoiding methyldopa postnatally because of low mood; future aspirin and long-term cardiovascular risk advice (NG133 section 1.10 not read). Not yet checked against other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
