import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hypertensive retinopathy. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; management not yet checked against NICE or other UK guidance.
 */
export const hypertensiveRetinopathy: TopicPage = {
  slug: "hypertensive-retinopathy",
  vignette: {
    text:
      "A 44-year-old man comes to the emergency department with a week of morning headaches and two days of blurred vision in both eyes. He was told his blood pressure was 'a bit high' three years ago and did not go back. His blood pressure is 228/134 mmHg in both arms. Through the ophthalmoscope both optic discs are swollen with blurred edges, and around them are streaky red haemorrhages, fluffy white patches and a star of yellow dots at each macula. The arteries are narrow and pinch the veins where they cross. His urine shows protein and blood, and his creatinine is raised.",
    question: "What do the swollen discs tell you about how urgently his blood pressure must be treated, and how fast should it be lowered?",
    reveal:
      "Severe (grade 4) hypertensive retinopathy in accelerated (malignant) hypertension. Very high pressure has overwhelmed the retinal arterioles: they leak blood and fluid, small areas of nerve fibre layer infarct (the white patches) and the optic discs swell. The retina shows what is happening in the brain and kidneys. He needs same-day specialist admission and a controlled, gradual reduction in blood pressure; dropping it suddenly can cause stroke or blindness.",
  },
  summary: {
    beginner:
      "The retina at the back of the eye is the one place where small blood vessels can be seen directly. High blood pressure narrows and stiffens these vessels over years, and very high pressure makes them leak and bleed. Most people notice nothing. The findings matter because they show how hard the pressure is hitting the rest of the body, and swelling of the optic nerve is an emergency.",
    student:
      "Hypertensive retinopathy is the retinal microvascular damage caused by raised blood pressure. The Keith-Wagener-Barker grades: 1, generalised arteriolar narrowing and silver wiring; 2, arteriovenous (AV) nipping; 3, flame haemorrhages, cotton wool spots and hard exudates; 4, grade 3 changes plus optic disc swelling. Grades 1 and 2 reflect chronic hypertension and arteriolosclerosis; grades 3 and 4 reflect severe or rapidly rising pressure. It is usually asymptomatic. A blood pressure of 180/120 mmHg or more with retinal haemorrhage or papilloedema is accelerated hypertension and needs same-day specialist assessment. Treatment is control of blood pressure; there is no specific eye treatment. Complications include retinal vein and artery occlusion and ischaemic optic neuropathy.",
    advanced:
      "Mild grades are hard to tell apart reliably and overlap with ageing, so simplified schemes (mild, moderate, malignant) are also used; moderate and severe changes carry independent information about stroke risk. In acute severe hypertension the choroid is affected too (Elschnig spots, serous detachment), particularly in young patients and in pre-eclampsia. Autoregulation curves are shifted to the right in chronic hypertension, which is why abrupt normalisation of pressure causes ischaemia.",
  },
  normal: {
    beginner: "Small arteries in the retina tighten or relax to keep blood flow steady when blood pressure changes.",
    student:
      "Retinal arterioles have no autonomic supply and autoregulate flow by myogenic tone. Tight junctions between endothelial cells form the inner blood-retinal barrier. At crossings, the arteriole and venule share an adventitial sheath. A normal arteriole is about two-thirds the width of its neighbouring venule.",
    advanced: "The choroidal circulation has sympathetic innervation but little autoregulation, so it is vulnerable to acute pressure surges.",
  },
  keyPoints: [
    "Usually asymptomatic: found by fundoscopy in a person with high blood pressure.",
    "Grades: 1 narrowing and silver wiring; 2 AV nipping; 3 haemorrhages, cotton wool spots, exudates; 4 disc swelling.",
    "Blood pressure of 180/120 mmHg or more with retinal haemorrhage or papilloedema: same-day specialist referral.",
    "Lower severe blood pressure gradually, not abruptly.",
    "The retina reflects damage in the brain, heart and kidneys: look for other target organ damage.",
  ],
  mechanism: [
    {
      id: "bp",
      kind: "trigger",
      label: "Sustained or severely raised blood pressure",
      why: {
        beginner: "Blood pushes too hard against the walls of the small vessels, for years or suddenly.",
        student: "Primary hypertension in most; in a young patient or with very severe pressure consider secondary causes (renal disease, renal artery stenosis, phaeochromocytoma, primary aldosteronism, pre-eclampsia).",
      },
      claims: ["EYE-HTR-010"],
    },
    {
      id: "narrow",
      kind: "compensation",
      label: "Arterioles constrict to protect the capillaries",
      from: [{ id: "bp", verb: "provokes autoregulation, so", type: "compensates" }],
      why: {
        beginner: "The small arteries tighten to shield the delicate vessels beyond them. They look thin.",
        student: "Myogenic vasoconstriction gives generalised and focal arteriolar narrowing with a reduced arteriole-to-venule ratio (grade 1).",
      },
      claims: ["EYE-HTR-010"],
    },
    {
      id: "sclerosis",
      kind: "sign",
      label: "Silver wiring and arteriovenous nipping",
      from: [{ id: "narrow", verb: "over years thickens the wall, seen as", type: "causes" }],
      why: {
        beginner: "After years the artery walls thicken and stiffen. They shine like wire and squash the veins where they cross.",
        student: "Intimal thickening, medial hyperplasia and hyaline change widen the light reflex (copper then silver wiring). Within the shared sheath the stiff arteriole compresses the venule (grade 2), which also predisposes to branch vein occlusion.",
      },
      claims: ["EYE-HTR-010"],
    },
    {
      id: "barrier",
      kind: "process",
      label: "Autoregulation fails and the vessel wall breaks down",
      from: [{ id: "bp", verb: "when severe or rapid overwhelms the arterioles, so", type: "causes" }],
      predict: "The arteriole wall is damaged and no longer holds back the pressure. What escapes from the vessels, and what happens to the tissue beyond a closed arteriole?",
      why: {
        beginner: "When the pressure is very high the vessels can no longer hold it back. Their walls are damaged and begin to leak or block.",
        student: "Endothelial injury and fibrinoid necrosis of arterioles disrupt the blood-retinal barrier and occlude precapillary arterioles.",
      },
      claims: ["EYE-HTR-010"],
    },
    {
      id: "exudative",
      kind: "sign",
      label: "Flame haemorrhages, cotton wool spots, hard exudates",
      from: [{ id: "barrier", verb: "leaks blood and lipid and infarcts nerve fibres, seen as", type: "causes" }],
      why: {
        beginner: "Streaks of blood, fluffy white patches and yellow dots appear on the retina.",
        student: "Grade 3. Flame haemorrhages lie in the nerve fibre layer. Cotton wool spots are nerve fibre layer microinfarcts with stalled axonal transport. Hard exudates are lipid left by leaked plasma and may form a macular star.",
      },
      claims: ["EYE-HTR-010"],
    },
    {
      id: "disc",
      kind: "sign",
      label: "Optic disc swelling",
      from: [{ id: "barrier", verb: "at the nerve head causes", type: "causes" }],
      why: {
        beginner: "The start of the optic nerve swells and its edge looks blurred. This is the most serious sign.",
        student: "Grade 4, defining accelerated (malignant) hypertension. Attributed to ischaemia and leakage at the nerve head, sometimes with raised intracranial pressure in hypertensive encephalopathy.",
      },
      claims: ["EYE-HTR-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Usually none; headache and blurred vision when severe",
      from: [
        { id: "exudative", verb: "at the macula blurs sight, felt as", type: "causes" },
        { id: "disc", verb: "accompanies", type: "causes" },
      ],
      why: {
        beginner: "Early changes cause no symptoms at all. Blurred sight and headache come only with the severe changes.",
        student: "Grades 1 and 2 are silent. Vision falls with macular oedema, exudate or haemorrhage, serous detachment or optic nerve ischaemia. Headache, confusion or seizures suggest hypertensive encephalopathy.",
      },
      claims: ["EYE-HTR-010"],
    },
    {
      id: "organs",
      kind: "lab",
      label: "Proteinuria, raised creatinine, left ventricular hypertrophy on ECG",
      from: [{ id: "bp", verb: "damages other small vessels, shown by", type: "reveals" }],
      why: {
        beginner: "Urine, blood and heart tests show whether the kidneys and heart are being damaged in the same way as the eye.",
        student: "Retinopathy is one form of target organ damage. Urine albumin-to-creatinine ratio, haematuria, creatinine and estimated glomerular filtration rate, and a 12-lead ECG complete the assessment.",
      },
      claims: ["EYE-HTR-020"],
    },
    {
      id: "occlusion",
      kind: "complication",
      label: "Retinal vessel occlusion, optic neuropathy and stroke",
      from: [
        { id: "sclerosis", verb: "predisposes to", type: "risk" },
        { id: "barrier", verb: "can progress to", type: "risk" },
      ],
      why: {
        beginner: "Damaged vessels can block or burst, in the eye and in the brain.",
        student: "Branch and central retinal vein occlusion, retinal artery occlusion, macroaneurysm and ischaemic optic neuropathy threaten sight. Retinopathy also marks a higher risk of stroke, heart failure and renal failure.",
      },
      claims: ["EYE-HTR-010"],
    },
  ],
  mindMap: [
    { label: "Grades (Keith-Wagener-Barker)", items: ["1: arteriolar narrowing, silver wiring", "2: AV nipping", "3: haemorrhages, cotton wool spots, hard exudates", "4: grade 3 plus disc swelling"] },
    { label: "Chronic signs", items: ["Narrowed arterioles", "Copper and silver wiring", "AV nipping"] },
    { label: "Acute severe signs", items: ["Flame haemorrhages", "Cotton wool spots", "Macular star", "Disc swelling"] },
    { label: "Other target organs", items: ["Brain: stroke, encephalopathy", "Heart: left ventricular hypertrophy, failure", "Kidney: proteinuria, raised creatinine", "Aorta: dissection"] },
    { label: "Complications in the eye", items: ["Retinal vein occlusion", "Retinal artery occlusion", "Macroaneurysm", "Ischaemic optic neuropathy"] },
  ],
  presentation: {
    symptoms: [
      { text: "None in most people: found on fundoscopy or retinal photography", node: "symptoms" },
      { text: "Blurred vision in both eyes in severe disease", node: "symptoms", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Headache, and confusion or seizures in hypertensive encephalopathy", node: "symptoms", presents: ["headache"] },
    ],
    signs: [
      { text: "Raised blood pressure", node: "bp", presents: ["high-blood-pressure"] },
      { text: "Narrow arterioles with a bright reflex and nipping of veins at crossings", node: "sclerosis" },
      { text: "Flame haemorrhages, cotton wool spots and hard exudates, usually in both eyes", node: "exudative" },
      { text: "Swollen optic discs with blurred margins", node: "disc" },
    ],
    labs: [
      { text: "Protein or blood in the urine; raised creatinine", node: "organs" },
      { text: "ECG signs of left ventricular hypertrophy", node: "organs" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Blood pressure in both arms and dilated fundoscopy of both eyes",
        shows: {
          beginner: "How high the pressure is and how much the retinal vessels have suffered.",
          student: "Grade of retinopathy. Haemorrhages or disc swelling with a blood pressure of 180/120 mmHg or more identify accelerated hypertension. Fundoscopy is part of the assessment of every person with newly diagnosed hypertension.",
        },
        node: "exudative",
        claims: ["EYE-HTR-001", "EYE-HTR-020"],
      },
      { test: "Urine dipstick and albumin-to-creatinine ratio, creatinine and electrolytes, 12-lead ECG, glucose or HbA1c and lipids", shows: "Other target organ damage and overall cardiovascular risk.", node: "organs", claims: ["EYE-HTR-001"] },
    ],
    confirmatory: [
      { test: "Ambulatory or home blood pressure monitoring when the clinic reading is raised but not severe and there are no signs of accelerated hypertension", shows: "Confirms sustained hypertension before lifelong treatment.", node: "bp", claims: ["EYE-HTR-001", "EYE-HTR-020"] },
      { test: "Retinal photography, with optical coherence tomography if vision is reduced", shows: "A record of the grade; macular oedema or serous detachment.", node: "exudative", claims: ["EYE-HTR-020"] },
    ],
    definitive: [
      { test: "Tests for secondary hypertension in young patients or severe or resistant disease (renal imaging, aldosterone-to-renin ratio, plasma or urinary metanephrines), and brain imaging if there are neurological signs", shows: "A treatable cause, and intracranial haemorrhage or oedema when disc swelling comes with headache or confusion.", node: "bp", claims: ["EYE-HTR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Blood pressure of 180/120 mmHg or more with retinal haemorrhage or papilloedema, or with life-threatening symptoms such as confusion, chest pain or heart failure: same-day specialist referral", claims: ["EYE-HTR-001"] },
      { action: "Lower the pressure in a controlled, gradual way over hours to days under specialist care; avoid sudden falls", detail: "Chronically hypertensive vessels autoregulate at higher pressures, so abrupt normalisation risks cerebral, coronary, renal and optic nerve ischaemia.", claims: ["EYE-HTR-020"] },
    ],
    firstLine: [
      { action: "Mild retinopathy with confirmed hypertension: antihypertensive drug treatment chosen by age, family origin and comorbidity (ACE inhibitor or angiotensin receptor blocker, calcium-channel blocker, thiazide-like diuretic), with lifestyle advice", claims: ["EYE-HTR-001", "EYE-HTR-020"] },
      { action: "Treat overall cardiovascular risk: smoking, lipids, diabetes", claims: ["EYE-HTR-020"] },
    ],
    definitive: [
      { action: "Sustained blood pressure control to target; haemorrhages, cotton wool spots and disc swelling resolve over weeks to months, while arteriolar narrowing and nipping persist", claims: ["EYE-HTR-020"] },
      { action: "Investigate and treat a secondary cause where found", claims: ["EYE-HTR-020"] },
    ],
    escalation: [
      { action: "Reduced vision, vein or artery occlusion, or uncertainty about the cause of disc swelling: refer to ophthalmology", claims: ["EYE-HTR-020"] },
      { action: "Pregnancy with severe hypertension and visual symptoms: urgent obstetric assessment for pre-eclampsia", claims: ["EYE-HTR-020"] },
    ],
  },
  reasoning: [
    { answer: "Retinal arterioles autoregulate flow and their tight endothelium keeps the retina dry." },
    { answer: "Raised pressure causes vasoconstriction and wall thickening; severe pressure breaks the wall down." },
    { answer: "Leak, haemorrhage, nerve fibre infarcts and disc swelling, alongside damage in the brain, heart and kidneys." },
    { answer: "Usually silently on fundoscopy; with headache and blurred vision when accelerated." },
    { answer: "Diabetic retinopathy (microaneurysms, dot and blot haemorrhages), retinal vein occlusion (one eye), raised intracranial pressure from other causes, anaemia, HIV retinopathy, radiation retinopathy." },
    { answer: "Disc swelling or haemorrhages with very high pressure, or confusion, seizures, chest pain or pregnancy." },
    { answer: "Treat the blood pressure, at a pace set by severity: routinely for mild grades, same day and gradually for accelerated hypertension." },
    { answer: "Grade 3 or 4 changes, a young patient, pregnancy or neurological signs move care from routine to emergency and prompt a search for a cause." },
  ],
  twist: {
    change: "A 62-year-old with a clinic blood pressure of 162/98 mmHg has only narrowed arterioles and AV nipping on fundoscopy, no symptoms, normal urine and a normal ECG.",
    consequence: "This is chronic, mild retinopathy. There is no emergency: confirm the diagnosis with ambulatory or home monitoring, assess cardiovascular risk and start treatment routinely.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how cotton wool spots form in severe hypertension.",
      prompt: "Which vessel closes, which layer is affected, and what makes it look white?",
      keyPoints: ["Fibrinoid necrosis closes precapillary arterioles", "Focal infarct of the nerve fibre layer", "Axonal transport stalls and debris accumulates", "Seen as a fluffy white patch"],
      model: "Severe pressure damages arteriolar walls and closes precapillary arterioles. The patch of nerve fibre layer they supply becomes ischaemic; axonal transport stops at its edges and axoplasmic material piles up in swollen axons, which appears as a fluffy white patch with indistinct edges.",
      rule: "Cotton wool spot: nerve fibre layer microinfarct.",
    },
    q2: {
      kind: "recognition",
      stem: "A 50-year-old has a blood pressure of 214/128 mmHg, headache, and bilateral disc swelling with flame haemorrhages and cotton wool spots.",
      prompt: "What is this called and what should happen today?",
      keyPoints: ["Very high blood pressure", "Grade 4 retinopathy", "Accelerated (malignant) hypertension", "Same-day specialist assessment, gradual lowering"],
      model: "Accelerated (malignant) hypertension with grade 4 hypertensive retinopathy. Refer for same-day specialist assessment and controlled reduction of blood pressure.",
      answerLabel: "Accelerated hypertension: same-day referral",
      rule: "Swollen discs plus very high pressure: emergency.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 58-year-old has long-standing hypertension. Fundoscopy shows narrowed arterioles and veins that appear pinched where arteries cross them. There are no haemorrhages or exudates and the discs are flat.",
      lead: "Which grade of hypertensive retinopathy is this?",
      options: [
        { text: "Grade 2", why: "Correct. AV nipping without haemorrhages or exudates." },
        { text: "Grade 1", why: "Narrowing and silver wiring only, without nipping.", errorType: "threshold" },
        { text: "Grade 3", why: "Requires haemorrhages, cotton wool spots or exudates.", errorType: "threshold" },
        { text: "Grade 4", why: "Requires optic disc swelling.", errorType: "threshold" },
        { text: "Normal for age", why: "AV nipping indicates arteriolosclerosis from hypertension.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Grade 1 narrowing; grade 2 nipping; grade 3 haemorrhages and exudates; grade 4 disc swelling.",
      rule: "Narrow, nip, bleed, swell.",
    },
    q4: {
      kind: "management",
      stem: "A 47-year-old with a blood pressure of 224/130 mmHg and grade 4 retinopathy is admitted. He is alert with no chest pain or neurological deficit.",
      lead: "How should his blood pressure be lowered?",
      options: [
        { text: "Gradually, in a controlled way over hours to days", why: "Correct. Autoregulation is reset upwards, so a controlled fall avoids ischaemia." },
        { text: "To normal within minutes with an intravenous bolus", why: "A precipitous fall risks stroke, renal injury and optic nerve infarction.", errorType: "mechanism" },
        { text: "With a sublingual rapid-acting agent repeated until normal", why: "Produces unpredictable, abrupt falls.", errorType: "application" },
        { text: "No treatment until ambulatory monitoring confirms hypertension", why: "Confirmation is not needed and delays emergency care.", errorType: "sequencing" },
        { text: "Lifestyle advice and review in a month", why: "Grade 4 retinopathy is an emergency.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "In accelerated hypertension without another acute emergency, pressure is reduced gradually under specialist care.",
      rule: "Urgent start, gradual fall.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 60-year-old with both type 2 diabetes and hypertension has retinal changes.",
      lead: "Which finding points to diabetic rather than hypertensive retinopathy?",
      options: [
        { text: "Microaneurysms with dot and blot haemorrhages", why: "Correct. Capillary microaneurysms and deeper haemorrhages characterise diabetic retinopathy." },
        { text: "AV nipping", why: "A sign of hypertensive arteriolosclerosis.", errorType: "discrimination" },
        { text: "Silver wiring of arterioles", why: "A sign of chronic hypertension.", errorType: "discrimination" },
        { text: "Cotton wool spots", why: "Occur in both.", errorType: "knowledge" },
        { text: "Flame-shaped haemorrhages", why: "Superficial haemorrhages favour hypertension.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Diabetes damages capillaries (microaneurysms, dot and blot haemorrhages, new vessels); hypertension damages arterioles (narrowing, nipping, flame haemorrhages).",
      rule: "Dots and blots: diabetes. Nipping and flames: hypertension.",
    },
  },
  levels: {
    "Sustained or severely raised blood pressure": { beginner: "High blood pressure, for years or suddenly" },
    "Arterioles constrict to protect the capillaries": { beginner: "Small arteries tighten" },
    "Silver wiring and arteriovenous nipping": { beginner: "Stiff shiny arteries squash the veins" },
    "Autoregulation fails and the vessel wall breaks down": { beginner: "Vessel walls give way" },
    "Flame haemorrhages, cotton wool spots, hard exudates": { beginner: "Bleeds, white patches and yellow dots" },
    "Optic disc swelling": { beginner: "The optic nerve swells" },
    "Usually none; headache and blurred vision when severe": { beginner: "Often no symptoms; blur and headache if severe" },
    "Proteinuria, raised creatinine, left ventricular hypertrophy on ECG": { beginner: "Kidney and heart tests show strain too" },
    "Retinal vessel occlusion, optic neuropathy and stroke": { beginner: "Blocked eye vessels and stroke" },
  },
  enquiry: {
    opening: "The fundus is the only place where arterioles can be looked at directly, so it is tempting to use it as a gauge of blood pressure damage everywhere.",
    questions: [
      {
        question: "How much does looking at the retina tell us about the rest of the body in hypertension?",
        status: "debated",
        answer: {
          beginner: "Severe changes are a clear warning that the brain, heart and kidneys are in danger. Mild changes are harder to interpret because ageing vessels can look similar.",
          student: "Grade 3 and 4 changes are reliable and change management at once. Grade 1 and 2 changes are subject to disagreement between observers and overlap with age-related arteriolosclerosis, so they add less to a risk assessment based on blood pressure, urine, ECG and risk scores.",
          advanced: "Population studies link moderate retinopathy signs with later stroke independently of measured blood pressure, which suggests the retina integrates long-term exposure. Whether routine retinal imaging, including automated measurement of vessel calibre, improves decisions or outcomes beyond standard assessment has not been established.",
        },
        discriminate: "If retinal grading added useful information, people reclassified by their retinal findings would have event rates that standard risk assessment failed to predict, and treating on that basis would improve outcomes.",
        limits: "Direct ophthalmoscopy through an undilated pupil is insensitive, and the classic grading was devised before modern treatment.",
        claims: ["EYE-HTR-010"],
      },
    ],
  },
  sources: [S.ng136, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYE-HTR-010", text: "Retinal autoregulation and the blood-retinal barrier; vasoconstrictive, sclerotic and exudative phases of hypertensive retinopathy; Keith-Wagener-Barker grades 1 to 4; pathology of flame haemorrhages, cotton wool spots, hard exudates and disc swelling; choroidal involvement; rightward shift of autoregulation in chronic hypertension; ocular complications; distinction from diabetic retinopathy; association of retinopathy with stroke and other target organ damage. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYE-HTR-001", text: "NICE NG136: Measure in both arms; if clinic BP is 140/90 mmHg or higher and below 180/120, offer ABPM (HBPM if unsuitable or not tolerated) to confirm; confirm hypertension with clinic 140/90 or higher and daytime ABPM or HBPM average 135/85 or higher. Postural hypotension: fall of 20 mmHg systolic or 10 mmHg diastolic or more after standing at least 1 minute. For all with hypertension offer: urine ACR and haematuria dipstick; HbA1c, electrolytes, creatinine, eGFR, total and HDL cholesterol; fundal examination; 12-lead ECG. Assess cardiovascular risk and target organ damage. Clinic BP 180/120 mmHg or higher: same-day specialist referral if retinal haemorrhage or papilloedema (accelerated hypertension) or life-threatening symptoms such as new confusion, chest pain, signs of heart failure or acute kidney injury; same-day referral if suspected phaeochromocytoma (for example labile or postural hypotension, headache, palpitations, pallor, abdominal pain or diaphoresis). Otherwise investigate target organ damage as soon as possible: if found, consider starting treatment immediately; if not, repeat clinic BP within 7 days.", source: "nice-ng136", locator: "Recommendations 1.1.1 to 1.1.6, 1.2.3, 1.2.4, 1.2.8, 1.3.1 to 1.3.3, 1.5.1 to 1.5.3", review: "unreviewed" },
    { id: "EYE-HTR-020", text: "Fundoscopy and target organ assessment (urine, creatinine, ECG, glucose, lipids) in hypertension; ambulatory or home monitoring to confirm non-severe hypertension; definition of accelerated hypertension as 180/120 mmHg or more with retinal haemorrhage or papilloedema and same-day specialist referral; gradual controlled lowering of blood pressure; antihypertensive drug classes and cardiovascular risk management; investigation for secondary causes; ophthalmology referral for reduced vision or vascular occlusion; obstetric assessment in pregnancy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
