import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Congenital heart disease, centred on the left-to-right shunt (ventricular septal defect) with the
 * duct-dependent and cyanotic lesions as contrasts. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against guidance.
 */
export const congenitalHeartDisease: TopicPage = {
  slug: "congenital-heart-disease",
  vignette: {
    text:
      "A 6-week-old girl is brought in because feeds now take an hour and she sweats and pants through them. She was well at her newborn check. She has dropped two centile lines. She is pink, breathing fast with a liver edge 3 cm below the ribs, and has a harsh murmur throughout systole at the lower left sternal edge.",
    question: "Why was she well at birth, and why has she become breathless only now?",
    reveal:
      "A large ventricular septal defect. Before birth and in the first days the pressure in the lung circulation is high, so little blood crosses the hole. As lung resistance falls over the first weeks, blood pours from the left ventricle to the right and floods the lungs. The left heart has to pump the extra volume round again and fails. She needs echocardiography, calories and diuretics, and paediatric cardiology review to plan closure.",
  },
  summary: {
    beginner:
      "Some babies are born with a heart that formed differently: a hole between chambers, a narrowed valve or vessel, or vessels joined the wrong way round. Some defects send too much blood to the lungs and tire the baby out; others send blue blood to the body. Many small holes close by themselves. Larger problems are repaired by surgery or through a tube passed along a blood vessel.",
    student:
      "Congenital heart disease (CHD) is a structural heart defect present from birth. Acyanotic lesions: left-to-right shunts (ventricular septal defect (VSD), atrial septal defect (ASD), patent ductus arteriosus (PDA)) and obstructions (coarctation, aortic or pulmonary stenosis). Cyanotic lesions: tetralogy of Fallot, transposition of the great arteries (TGA) and others with right-to-left shunting or mixing. Presentations: antenatal scan, murmur, heart failure at a few weeks as pulmonary vascular resistance falls, cyanosis, or collapse in the first days when the duct closes in a duct-dependent lesion. Echocardiography makes the diagnosis. A collapsed or cyanosed newborn with suspected duct-dependent disease needs a prostaglandin infusion. Untreated large shunts cause pulmonary vascular disease and shunt reversal (Eisenmenger syndrome).",
    advanced:
      "Shunt size and direction depend on the defect and on the ratio of pulmonary to systemic resistance, so the same hole behaves differently at one day, six weeks and twenty years. Murmur loudness is a poor guide: a small restrictive VSD is loud, while a large unrestrictive one may be quiet with equal ventricular pressures. Many lesions are mixed (for example tetralogy with little outflow obstruction behaves like a VSD), and oxygen saturation in mixing lesions reflects pulmonary blood flow rather than the severity of the anatomy.",
  },
  normal: {
    beginner:
      "Before birth the baby's lungs are not used, so blood bypasses them through two shortcuts. After the first breaths the shortcuts close and blood flows through the lungs and the body in turn.",
    student:
      "In the fetus, oxygenated placental blood crosses the foramen ovale and the ductus arteriosus because pulmonary vascular resistance is high. At birth, lung expansion drops pulmonary resistance, left atrial pressure rises and closes the foramen ovale, and the duct constricts over hours to days as oxygen rises and prostaglandin levels fall.",
    advanced:
      "Pulmonary vascular resistance continues to fall for several weeks as the muscular arterioles remodel, which is why shunt lesions declare themselves late; duct closure is functional before it is anatomical.",
  },
  keyPoints: [
    "VSD is the commonest congenital heart defect; many small ones close spontaneously.",
    "Left-to-right shunts cause heart failure at a few weeks, not at birth.",
    "Collapse or cyanosis in the first days of life: think duct-dependent lesion and give prostaglandin.",
    "Weak or absent femoral pulses in a baby suggest coarctation.",
    "Cyanosis that does not improve with oxygen points to the heart rather than the lungs.",
    "An unrepaired large shunt can reverse (Eisenmenger syndrome); closure is then no longer possible.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Abnormal heart development in early pregnancy",
      why: {
        beginner: "The heart forms in the first weeks of pregnancy. Usually no single cause is found.",
        student: "Mostly multifactorial. Associations: trisomy 21 (atrioventricular septal defect), Turner syndrome (coarctation, bicuspid aortic valve), 22q11 deletion (outflow tract lesions), maternal diabetes, rubella, alcohol and some medicines.",
      },
      claims: ["CV-CHD-010"],
    },
    {
      id: "defect",
      kind: "process",
      label: "Structural defect: a hole, an obstruction or misconnected vessels",
      from: [{ id: "cause", verb: "leaves", type: "causes" }],
      why: {
        beginner: "The defect is there from birth even if the baby looks well.",
        student: "Septal defects and PDA allow shunting; coarctation and valve stenoses obstruct outflow; tetralogy and transposition send deoxygenated blood to the body.",
      },
      claims: ["CV-CHD-010"],
    },
    {
      id: "pvr",
      kind: "process",
      label: "Pulmonary vascular resistance falls over the first weeks",
      from: [{ id: "defect", verb: "is unmasked when", type: "causes" }],
      predict: "The hole is the same size on day 1 and day 40. What has changed that lets blood cross it?",
      why: {
        beginner: "At first the lung vessels are tight, so pressure on both sides of the hole is similar. As they relax, blood takes the easier route into the lungs.",
        student: "Flow across an unrestrictive defect follows the ratio of pulmonary to systemic resistance. As pulmonary resistance falls, the left-to-right shunt grows.",
      },
      claims: ["CV-CHD-010"],
    },
    {
      id: "shunt",
      kind: "process",
      label: "Left-to-right shunt floods the lungs",
      from: [{ id: "pvr", verb: "allows a growing", type: "causes" }],
      why: {
        beginner: "Blood that has already been through the lungs goes round them again instead of out to the body.",
        student: "Pulmonary blood flow exceeds systemic flow. The extra volume returns to the left atrium and ventricle, which dilate; the lungs become stiff and wet.",
      },
      claims: ["CV-CHD-010"],
    },
    {
      id: "failure",
      kind: "symptom",
      label: "Breathless, sweaty feeds and poor weight gain",
      from: [{ id: "shunt", verb: "causes heart failure, seen as", type: "causes" }],
      why: {
        beginner: "Feeding is a baby's exercise. Breathing fast uses the calories that should go into growing.",
        student: "Heart failure in infancy: tachypnoea, sweating and tiring with feeds, faltering growth, recurrent chest infections, hepatomegaly.",
      },
      claims: ["CV-CHD-010"],
    },
    {
      id: "murmur",
      kind: "sign",
      label: "Murmur",
      from: [{ id: "defect", verb: "creates turbulent flow heard as a", type: "reveals" }],
      why: {
        beginner: "Blood squeezing through a hole or a narrowing makes a noise.",
        student: "VSD: pansystolic at the lower left sternal edge. ASD: ejection systolic with fixed splitting of the second sound. PDA: continuous below the left clavicle. Coarctation: systolic between the scapulae with weak femoral pulses.",
      },
      claims: ["CV-CHD-010"],
    },
    {
      id: "echo",
      kind: "lab",
      label: "Echocardiogram shows the anatomy; chest X-ray shows a large heart and busy lung fields",
      from: [{ id: "shunt", verb: "is shown by", type: "reveals" }],
      why: "Echocardiography defines the defect, the direction of flow and the pressures. Cardiomegaly with increased pulmonary vascular markings is the chest X-ray pattern of a large left-to-right shunt.",
      claims: ["CV-CHD-010"],
    },
    {
      id: "duct",
      kind: "complication",
      label: "Duct closure: collapse or deep cyanosis in the first days",
      from: [{ id: "defect", verb: "if blood flow depends on the duct, leads to", type: "risk" }],
      why: {
        beginner: "Some babies rely on the shortcut vessel that normally closes after birth. When it shuts, blood cannot reach the lungs or the body.",
        student: "Duct-dependent systemic flow (critical coarctation, hypoplastic left heart) presents with shock, acidosis and absent femoral pulses. Duct-dependent pulmonary flow or poor mixing (pulmonary atresia, transposition) presents with cyanosis.",
      },
      claims: ["CV-CHD-010"],
    },
    {
      id: "eisenmenger",
      kind: "complication",
      label: "Pulmonary vascular disease and shunt reversal (Eisenmenger syndrome)",
      from: [{ id: "shunt", verb: "over years damages lung vessels, leading to", type: "risk" }],
      why: {
        beginner: "Years of high flow thicken the lung vessels until pressure in the lungs is higher than in the body, and blue blood crosses the hole the other way.",
        student: "High flow and pressure cause irreversible pulmonary arteriolar remodelling. When pulmonary resistance exceeds systemic, the shunt becomes right-to-left: cyanosis, clubbing and polycythaemia. Closing the defect at this stage is harmful.",
      },
      claims: ["CV-CHD-010"],
    },
  ],
  mindMap: [
    { label: "Acyanotic: shunts", items: ["Ventricular septal defect", "Atrial septal defect", "Patent ductus arteriosus", "Atrioventricular septal defect"] },
    { label: "Acyanotic: obstruction", items: ["Coarctation of the aorta", "Aortic stenosis", "Pulmonary stenosis"] },
    { label: "Cyanotic", items: ["Tetralogy of Fallot", "Transposition of the great arteries", "Tricuspid atresia", "Total anomalous pulmonary venous drainage"] },
    { label: "Associations", items: ["Trisomy 21", "Turner syndrome", "22q11 deletion", "Maternal diabetes", "Congenital rubella", "Alcohol in pregnancy"] },
    { label: "How it presents", items: ["Antenatal scan", "Murmur at a baby check", "Heart failure at a few weeks", "Cyanosis", "Collapse in the first days"] },
    { label: "Treatment", items: ["Watchful waiting", "Diuretics and calories", "Prostaglandin infusion", "Catheter closure", "Surgical repair"] },
  ],
  presentation: {
    symptoms: [
      { text: "Slow, sweaty, breathless feeding", node: "failure", presents: ["infant-feeding-problems", "breathlessness"] },
      { text: "Faltering growth", node: "failure", presents: ["faltering-growth-failure-to-thrive-presentation"] },
      { text: "Recurrent chest infections", node: "shunt" },
      { text: "Blue episodes, or squatting after exertion in an older child with tetralogy of Fallot", node: "defect", presents: ["cyanosis"] },
      { text: "Sudden collapse, poor feeding and grey colour in the first days of life", node: "duct", presents: ["the-sick-child", "shock-presentation"] },
    ],
    signs: [
      { text: "Murmur, sometimes with a thrill", node: "murmur", presents: ["heart-murmurs"] },
      { text: "Tachypnoea, tachycardia, hepatomegaly", node: "failure" },
      { text: "Weak or absent femoral pulses, radio-femoral delay in older children", node: "duct" },
      { text: "Central cyanosis and, later, clubbing", node: "eisenmenger", presents: ["cyanosis"] },
      { text: "Dysmorphic features suggesting a syndrome", node: "cause", presents: ["dysmorphic-child"] },
    ],
    labs: [
      { text: "Low oxygen saturation, or a difference between right hand and foot", node: "duct" },
      { text: "Chest X-ray: cardiomegaly and increased pulmonary vascular markings", node: "echo" },
      { text: "Polycythaemia in long-standing cyanosis", node: "eisenmenger" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Pulse oximetry in the right hand and a foot, four-limb pulses and blood pressure",
        shows: {
          beginner: "A clip on the hand and foot shows whether blood reaching the body carries enough oxygen. Feeling the leg pulses checks the main artery is not narrowed.",
          student: "Low saturation or a pre-ductal to post-ductal difference suggests a cyanotic or duct-dependent lesion. Weak femoral pulses or a lower blood pressure in the legs suggests coarctation.",
        },
        node: "duct",
        claims: ["CV-CHD-020"],
      },
      { test: "ECG and chest X-ray", shows: "Chamber enlargement and axis; heart size and whether the lung fields are plethoric or oligaemic. Neither excludes disease.", node: "echo", claims: ["CV-CHD-020"] },
      { test: "Blood gas and lactate in a collapsed baby", shows: "Metabolic acidosis from poor systemic perfusion. Sepsis and metabolic disease look the same at the bedside, so they are investigated and treated in parallel.", node: "duct", claims: ["CV-CHD-020"] },
    ],
    confirmatory: [
      { test: "Transthoracic echocardiography", shows: "The anatomy, shunt direction and an estimate of pressures. This is the diagnostic test.", node: "echo", claims: ["CV-CHD-020"] },
    ],
    definitive: [
      { test: "Cardiac catheterisation, cardiac MRI or CT in selected cases", shows: "Pressures, pulmonary vascular resistance and detailed anatomy when echocardiography leaves a question that changes the operation.", node: "eisenmenger", claims: ["CV-CHD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Collapsed or cyanosed newborn with suspected duct-dependent disease: resuscitate, start a prostaglandin infusion to reopen the duct and discuss urgently with paediatric cardiology; watch for apnoea", claims: ["CV-CHD-020"] },
      { action: "Treat possible sepsis at the same time, because the two cannot be told apart at the bedside", claims: ["CV-CHD-020"] },
    ],
    firstLine: [
      { action: "Heart failure from a shunt: diuretics, high-calorie feeds (by nasogastric tube if needed) and specialist follow-up", claims: ["CV-CHD-020"] },
      { action: "Small defects without symptoms: reassurance and review, as many close spontaneously", claims: ["CV-CHD-020"] },
    ],
    definitive: [
      { action: "Closure or repair by surgery or by catheter device, timed before irreversible pulmonary vascular disease develops", claims: ["CV-CHD-020"] },
      { action: "Preterm infant with a symptomatic PDA: a prostaglandin synthesis inhibitor (ibuprofen or indometacin) may be used to close the duct", claims: ["CV-CHD-020"] },
    ],
    escalation: [
      { action: "Hypercyanotic spell in tetralogy of Fallot: knees to chest, oxygen, and urgent senior help for further treatment", claims: ["CV-CHD-020"] },
      { action: "Eisenmenger syndrome: specialist adult congenital care; the defect is not closed; pregnancy carries very high risk", claims: ["CV-CHD-020"] },
    ],
  },
  reasoning: [
    { answer: "After birth the two fetal shortcuts close and the lungs and body are perfused in series, with low pressure on the right and high on the left." },
    { answer: "A hole, an obstruction or a misconnection lets blood take the wrong route or blocks its way." },
    { answer: "Left-to-right shunts overload the lungs and the left heart; obstructions and duct-dependent lesions cause shock when the duct closes; right-to-left shunts cause cyanosis." },
    { answer: "A murmur at a routine check, heart failure at a few weeks, cyanosis, or collapse in the first days." },
    { answer: "Innocent murmur, sepsis, respiratory disease, persistent pulmonary hypertension of the newborn, inborn errors of metabolism." },
    { answer: "A grey collapsed newborn, absent femoral pulses, cyanosis that does not respond to oxygen, or a hypercyanotic spell." },
    { answer: "Keep the duct open if the circulation depends on it, support growth and treat failure, then correct the anatomy at the right time." },
    { answer: "The size of the shunt, the pulmonary vascular resistance and whether the lesion depends on the duct." },
  ],
  twist: {
    change: "The baby is instead 3 days old, was feeding well, and over six hours becomes grey, cold and acidotic with femoral pulses that cannot be felt.",
    consequence: "This is not a shunt declaring itself but a duct-dependent systemic circulation, such as critical coarctation, as the duct closes. The priority is a prostaglandin infusion and resuscitation, not diuretics.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a baby with a large ventricular septal defect is well at birth but in heart failure at six weeks.",
      prompt: "What determines how much blood crosses the defect?",
      keyPoints: ["Pulmonary vascular resistance is high at birth", "Little pressure difference, so little shunt", "Resistance falls over weeks", "Growing left-to-right shunt overloads lungs and left heart"],
      model: "Flow across a large defect depends on the relative resistance of the lung and body circulations. At birth pulmonary resistance is still high, so little blood shunts. As it falls over the first weeks, blood passes from left to right, pulmonary flow rises, and the extra volume returning to the left heart causes failure.",
      rule: "The hole is constant; the resistance changes.",
    },
    q2: {
      kind: "recognition",
      stem: "A 2-year-old has episodes of going deep blue when crying and has learnt to squat after running. There is an ejection systolic murmur at the upper left sternal edge.",
      prompt: "What is the likely diagnosis and why does squatting help?",
      keyPoints: ["Cyanotic lesion with outflow obstruction", "Tetralogy of Fallot", "Squatting raises systemic resistance", "Less right-to-left shunt, more pulmonary flow"],
      model: "Tetralogy of Fallot: a ventricular septal defect, an overriding aorta, right ventricular outflow obstruction and right ventricular hypertrophy. Squatting raises systemic vascular resistance, so less blood shunts right to left across the septal defect and more goes to the lungs.",
      answerLabel: "Tetralogy of Fallot",
      rule: "Blue spells and squatting: tetralogy.",
    },
    q3: {
      kind: "management",
      stem: "A 2-day-old boy becomes grey and tachypnoeic. His femoral pulses are impalpable and a blood gas shows a metabolic acidosis. Antibiotics have been started.",
      lead: "Which treatment is most likely to restore his circulation?",
      options: [
        { text: "Prostaglandin infusion", why: "Correct. Reopening the duct restores flow to the lower body in a duct-dependent systemic circulation." },
        { text: "Indometacin", why: "This closes the duct and would make things worse.", errorType: "mechanism" },
        { text: "High-flow oxygen alone", why: "Oxygen does not bypass the obstruction and promotes duct closure.", errorType: "application" },
        { text: "Furosemide", why: "The problem is obstructed systemic flow, not fluid overload.", errorType: "knowledge" },
        { text: "Await echocardiography before any cardiac treatment", why: "Treatment should not wait for imaging when the clinical picture is clear.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Collapse in the first days with absent femoral pulses suggests critical coarctation or another duct-dependent lesion. Prostaglandin keeps the duct open until surgery.",
      rule: "Collapsed newborn with no femorals: open the duct.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A 5-year-old is found to have a soft ejection systolic murmur at the upper left sternal edge. The second heart sound is widely split and the gap does not change with breathing. She is well.",
      lead: "Which lesion is most likely?",
      options: [
        { text: "Atrial septal defect", why: "Correct. The shunt equalises filling of the two sides through the respiratory cycle, so splitting is fixed." },
        { text: "Ventricular septal defect", why: "Pansystolic murmur at the lower left sternal edge.", errorType: "discrimination" },
        { text: "Patent ductus arteriosus", why: "Continuous murmur below the left clavicle.", errorType: "discrimination" },
        { text: "Coarctation of the aorta", why: "Weak femoral pulses and upper limb hypertension would be expected.", errorType: "discrimination" },
        { text: "Innocent flow murmur", why: "An innocent murmur has a normally split second sound.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Fixed wide splitting of the second heart sound with a pulmonary flow murmur is the classic finding of an atrial septal defect, often found in a well child.",
      rule: "Fixed split second sound: ASD.",
    },
    q5: {
      kind: "investigation",
      stem: "A term newborn is blue at 12 hours with saturations that stay low despite oxygen. The chest is clear and there is no respiratory distress.",
      lead: "Which investigation will establish the diagnosis?",
      options: [
        { text: "Echocardiography", why: "Correct. It defines the anatomy, for example transposition of the great arteries." },
        { text: "Chest X-ray", why: "May be suggestive but does not define the lesion.", errorType: "sequencing" },
        { text: "ECG", why: "Often normal in the newborn with cyanotic disease.", errorType: "knowledge" },
        { text: "Blood cultures", why: "Reasonable to send, but they do not explain cyanosis that fails to respond to oxygen.", errorType: "application" },
        { text: "Cardiac catheterisation", why: "Invasive and not the first diagnostic test.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Cyanosis without respiratory distress that does not correct with oxygen suggests cyanotic heart disease. Echocardiography is diagnostic; prostaglandin is started without waiting if the baby is unwell.",
      rule: "Blue, comfortable and no better on oxygen: heart.",
    },
  },
  levels: {
    "Abnormal heart development in early pregnancy": { beginner: "The heart forms differently before birth" },
    "Structural defect: a hole, an obstruction or misconnected vessels": { beginner: "A hole, a narrowing or crossed pipes" },
    "Pulmonary vascular resistance falls over the first weeks": { beginner: "The lung vessels relax after birth" },
    "Left-to-right shunt floods the lungs": { beginner: "Too much blood goes to the lungs" },
    "Breathless, sweaty feeds and poor weight gain": { beginner: "Tired, sweaty feeding and slow growth" },
    "Murmur": { beginner: "A whooshing sound from the heart" },
    "Echocardiogram shows the anatomy; chest X-ray shows a large heart and busy lung fields": { beginner: "A heart scan shows the defect" },
    "Duct closure: collapse or deep cyanosis in the first days": { beginner: "A vital shortcut closes and the baby becomes very ill" },
    "Pulmonary vascular disease and shunt reversal (Eisenmenger syndrome)": { beginner: "Lung vessels are damaged and the flow reverses" },
  },
  enquiry: {
    opening: "A vessel that carried most of the fetal circulation shuts within days of birth, and it does so on cue.",
    questions: [
      {
        question: "How does the ductus arteriosus know to close after birth, and why can a medicine keep it open?",
        status: "established",
        answer: {
          beginner: "In the womb, low oxygen and a chemical made by the placenta keep the vessel relaxed. After birth oxygen rises and the chemical falls, so its muscle tightens. Giving that chemical as a medicine relaxes it again.",
          student: "Ductal smooth muscle constricts in response to rising oxygen tension and relaxes in response to prostaglandin E. At birth oxygen rises, placental prostaglandin is lost and the lungs clear what remains. A prostaglandin infusion maintains patency; prostaglandin synthesis inhibitors promote closure.",
          advanced: "Closure is functional first and anatomical later, which is why a recently closed duct can be reopened. The preterm duct is less responsive to oxygen and more sensitive to prostaglandin, which fits with the higher rate of persistent patency in prematurity.",
        },
        discriminate: "If oxygen were the only signal, prostaglandin synthesis inhibitors would have no effect on a preterm duct. That they do shows both pathways matter.",
        limits: "Why some ducts fail to close in term infants, and which preterm ducts benefit from treatment, is less clear.",
        claims: ["CV-CHD-010"],
      },
      {
        question: "Which preterm babies with a patent duct benefit from having it closed?",
        status: "debated",
        answer: {
          beginner: "Doctors do not agree. Many of these vessels close with time, and the treatments have side effects of their own.",
          student: "Practice varies between treating early, treating only when symptomatic and expectant management, because many ducts close spontaneously and the medicines and surgery carry risks.",
          advanced: "The difficulty is separating harm caused by the shunt from harm associated with the prematurity that keeps the duct open. Definitions of a haemodynamically significant duct also differ between units.",
        },
        discriminate: "Outcomes in comparable infants managed expectantly and actively, using an agreed definition of a significant duct.",
        limits: "No figures are given here; this is described only in outline.",
        claims: ["CV-CHD-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-CHD-010", text: "Fetal circulation and its transition at birth; classification of congenital heart lesions and their associations; dependence of shunt size on pulmonary vascular resistance; heart failure in infancy; murmurs of VSD, ASD, PDA and coarctation; tetralogy of Fallot; duct-dependent lesions; Eisenmenger syndrome; control of ductal tone by oxygen and prostaglandin. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-CHD-020", text: "Pulse oximetry, four-limb pulses and blood pressure, ECG, chest X-ray and blood gas as first tests; echocardiography as the diagnostic test; catheterisation or cross-sectional imaging in selected cases; prostaglandin infusion for suspected duct-dependent disease with treatment for possible sepsis; diuretics and calories for heart failure; observation of small defects; timing of closure; medical closure of a preterm PDA; first steps in a hypercyanotic spell; specialist care in Eisenmenger syndrome. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
