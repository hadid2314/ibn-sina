import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Prematurity: the problems of the preterm baby and their shared cause, organ immaturity.
 * Teaching draft, not clinically reviewed. Investigation and management are from general UK teaching
 * and have not been checked against NICE or other UK guidance.
 */
export const prematurity: TopicPage = {
  slug: "prematurity",
  vignette: {
    text:
      "A woman goes into labour at 29 weeks and her son is born weighing 1.2 kg. She received two injections the day before delivery. Within minutes he is breathing fast, grunting with each breath, and the skin between his ribs pulls in. He needs increasing oxygen to stay pink.",
    question: "What is missing from his lungs, and what were the injections for?",
    reveal:
      "Respiratory distress syndrome from surfactant deficiency. Without surfactant the alveoli collapse at the end of each breath, so the lungs are stiff and gas exchange fails; grunting is his attempt to hold them open. The injections were antenatal corticosteroids, which speed lung maturation. He needs gentle respiratory support with continuous positive airway pressure, surfactant given into the airway if his oxygen need stays high, and careful attention to warmth, glucose, infection and feeding.",
  },
  summary: {
    beginner:
      "A baby born before 37 weeks of pregnancy is premature. The earlier the birth, the less ready the organs are for life outside the womb. The lungs may be too stiff to breathe easily, the baby loses heat quickly, cannot yet suck and swallow safely, and is prone to infection and to bleeding in the brain. With neonatal care most babies do well, but the earliest babies can be left with lasting lung, eye or developmental problems.",
    student:
      "Preterm birth is birth before 37 completed weeks: extremely preterm under 28 weeks, very preterm 28 to 32, moderate to late preterm 32 to 37. Problems follow from organ immaturity: respiratory distress syndrome (RDS, surfactant deficiency), apnoea of prematurity, hypothermia, hypoglycaemia, jaundice, patent ductus arteriosus (PDA), intraventricular haemorrhage (IVH) and periventricular leukomalacia, necrotising enterocolitis (NEC), sepsis, retinopathy of prematurity (ROP) and bronchopulmonary dysplasia. Antenatal care that improves outcome: corticosteroids, magnesium sulfate for neuroprotection, delivery in a centre with a suitable neonatal unit. After birth: delayed cord clamping, thermal care, gentle respiratory support, surfactant, caffeine, breast milk, screening for ROP and brain injury, and developmental follow-up using corrected age.",
    advanced:
      "Much long-term morbidity is the price of treatment meeting immature tissue: oxygen and ventilation injure a lung still forming alveoli (bronchopulmonary dysplasia), and fluctuating oxygen drives abnormal retinal vessel growth. Modern practice therefore aims for the least invasive support and for oxygen saturation targets that balance mortality and NEC at the low end against retinopathy at the high end. Outcome at the limit of viability varies widely and decisions are individual and shared with parents.",
  },
  normal: {
    beginner: "In the last weeks of pregnancy the baby's lungs make a soapy coating that stops them collapsing, fat is laid down for warmth and energy, and the gut, brain and eyes finish developing.",
    student:
      "Type II pneumocytes produce surfactant in increasing amounts through the third trimester, lowering alveolar surface tension. Glycogen, brown fat and iron stores are laid down late; maternal IgG crosses the placenta mainly in the third trimester; the germinal matrix involutes and retinal vessels reach the periphery near term.",
    advanced: "Fetal cortisol drives surfactant synthesis and lung fluid clearance, which is the physiological basis of antenatal corticosteroid treatment.",
  },
  keyPoints: [
    "Preterm means before 37 weeks; risk rises steeply with each week earlier.",
    "Grunting, recession and rising oxygen need soon after preterm birth: surfactant-deficient respiratory distress syndrome.",
    "Antenatal corticosteroids and magnesium sulfate are given to the mother to protect the baby's lungs and brain.",
    "Keep the baby warm, pink and sweet: thermal care, gentle respiratory support, glucose.",
    "Bilious aspirates, distension and bloody stools in a preterm baby: necrotising enterocolitis.",
    "Assess growth and development against corrected age.",
  ],
  mechanism: [
    {
      id: "birth",
      kind: "trigger",
      label: "Birth before 37 weeks",
      why: {
        beginner: "The baby arrives before the organs have finished getting ready.",
        student: "Spontaneous preterm labour, preterm prelabour rupture of membranes, infection, multiple pregnancy, cervical weakness, or planned early delivery for pre-eclampsia or growth restriction.",
      },
      claims: ["PAED-PREM-010"],
    },
    {
      id: "surf",
      kind: "process",
      label: "Surfactant deficiency: alveoli collapse",
      from: [{ id: "birth", verb: "leaves immature lungs with", type: "causes" }],
      predict: "Surfactant lowers surface tension. What happens to a small alveolus at the end of expiration without it?",
      why: {
        beginner: "Without the soapy coating the tiny air sacs stick shut after every breath.",
        student: "High surface tension causes end-expiratory collapse, low compliance, shunt and hypoxia; protein leaks into the airspaces as hyaline membranes.",
      },
      claims: ["PAED-PREM-010"],
    },
    {
      id: "rds",
      kind: "sign",
      label: "Tachypnoea, grunting and recession",
      from: [{ id: "surf", verb: "makes breathing hard work, seen as", type: "causes" }],
      why: {
        beginner: "The baby breathes fast, the chest sucks in, and a grunt on breathing out helps hold the lungs open.",
        student: "Onset within hours of birth; grunting is expiration against a partly closed glottis, generating the baby's own end-expiratory pressure. Nasal flaring and cyanosis follow.",
      },
      claims: ["PAED-PREM-010"],
    },
    {
      id: "cxr",
      kind: "lab",
      label: "Ground-glass lungs with air bronchograms on chest radiograph",
      from: [{ id: "surf", verb: "is shown as", type: "reveals" }],
      why: {
        beginner: "The X-ray looks hazy and white because the air sacs are collapsed.",
        student: "Diffuse granular opacification with air bronchograms and low lung volumes; the blood gas shows hypoxia and respiratory acidosis.",
      },
      claims: ["PAED-PREM-010"],
    },
    {
      id: "homeo",
      kind: "process",
      label: "Poor control of temperature, glucose and breathing",
      from: [{ id: "birth", verb: "leaves few reserves, so", type: "causes" }],
      why: {
        beginner: "A tiny baby has thin skin, little fat and small energy stores, and the brain sometimes forgets to breathe.",
        student: "Large surface area, thin skin and little brown fat cause hypothermia; low glycogen causes hypoglycaemia; an immature brainstem causes apnoea of prematurity with bradycardia; immature liver and gut cause jaundice and feed intolerance.",
      },
      claims: ["PAED-PREM-010"],
    },
    {
      id: "ivh",
      kind: "complication",
      label: "Intraventricular haemorrhage and white matter injury",
      from: [
        { id: "birth", verb: "leaves a fragile germinal matrix, risking", type: "risk" },
        { id: "surf", verb: "with swings in oxygen and blood pressure worsens", type: "worsens" },
      ],
      why: {
        beginner: "Delicate blood vessels deep in the brain can bleed in the first days, and nearby brain tissue can be damaged.",
        student: "Germinal matrix vessels rupture with fluctuating cerebral blood flow, mostly in the first 72 hours; severe bleeds cause hydrocephalus. Periventricular leukomalacia follows ischaemia and inflammation and underlies spastic diplegia.",
      },
      claims: ["PAED-PREM-010"],
    },
    {
      id: "nec",
      kind: "complication",
      label: "Necrotising enterocolitis and sepsis",
      from: [{ id: "birth", verb: "leaves an immature gut and immune system, risking", type: "risk" }],
      why: {
        beginner: "The bowel wall can become inflamed and die, and infections take hold easily.",
        student: "Immature mucosa, abnormal colonisation and ischaemia lead to bowel wall inflammation and necrosis: feed intolerance, bilious aspirates, distension, bloody stools, with gas in the bowel wall on radiograph. Low maternal IgG, thin skin and lines favour late-onset sepsis.",
      },
      claims: ["PAED-PREM-010"],
    },
    {
      id: "bpd",
      kind: "complication",
      label: "Bronchopulmonary dysplasia and retinopathy of prematurity",
      from: [{ id: "surf", verb: "and its treatment with oxygen and ventilation risk", type: "risk" }],
      why: {
        beginner: "Oxygen and breathing machines save lives but can scar growing lungs and disturb the blood vessels of the eye.",
        student: "Arrested alveolar development with prolonged oxygen need; and abnormal retinal vascular proliferation that can cause detachment. Both are commoner at lower gestation.",
      },
      claims: ["PAED-PREM-010"],
    },
  ],
  mindMap: [
    { label: "Breathing", items: ["Respiratory distress syndrome", "Apnoea of prematurity", "Pneumothorax", "Bronchopulmonary dysplasia"] },
    { label: "Circulation and brain", items: ["Patent ductus arteriosus", "Hypotension", "Intraventricular haemorrhage", "Periventricular leukomalacia"] },
    { label: "Gut and metabolism", items: ["Necrotising enterocolitis", "Feed intolerance", "Hypoglycaemia", "Jaundice", "Hypothermia", "Anaemia of prematurity"] },
    { label: "Before birth", items: ["Antenatal corticosteroids", "Magnesium sulfate", "Antibiotics for ruptured membranes", "Transfer to a suitable unit"] },
    { label: "Long term", items: ["Cerebral palsy", "Learning and attention difficulties", "Visual and hearing impairment", "Chronic lung disease", "Corrected age"] },
  ],
  presentation: {
    symptoms: [
      { text: "Baby born early, often small and needing help at birth", node: "birth", presents: ["prematurity-presentation"], claims: ["PAED-PREM-010"] },
      { text: "Fast, laboured breathing within hours of birth", node: "rds", presents: ["breathlessness"], claims: ["PAED-PREM-010"] },
      { text: "Pauses in breathing with slowing of the heart", node: "homeo" },
      { text: "Unable to suck feeds; vomiting or green aspirates", node: "nec", presents: ["infant-feeding-problems", "vomiting"] },
    ],
    signs: [
      { text: "Grunting, recession, nasal flaring, cyanosis", node: "rds", presents: ["cyanosis"] },
      { text: "Low temperature, jitteriness, jaundice", node: "homeo", presents: ["jaundice"] },
      { text: "Abdominal distension, tenderness and blood in the stool", node: "nec", presents: ["abdominal-distension", "bleeding-per-rectum"] },
      { text: "Sudden pallor, bulging fontanelle, seizures or collapse", node: "ivh", presents: ["fits-seizures", "the-sick-child"] },
      { text: "Continuous murmur and bounding pulses of a patent ductus arteriosus", node: "homeo", presents: ["heart-murmurs"] },
    ],
    labs: [
      { text: "Hypoxia and respiratory acidosis on blood gas", node: "cxr" },
      { text: "Low blood glucose", node: "homeo" },
      { text: "Gas in the bowel wall on abdominal radiograph", node: "nec" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Oxygen saturation, temperature, blood glucose and blood gas from birth",
        shows: {
          beginner: "Whether the baby is getting enough oxygen, is warm enough and has enough sugar.",
          student: "Severity of respiratory failure and the common, correctable problems of the first hours.",
        },
        node: "homeo",
        claims: ["PAED-PREM-020"],
      },
      { test: "Chest radiograph", shows: "Ground-glass appearance and air bronchograms of RDS; excludes pneumothorax.", node: "cxr", claims: ["PAED-PREM-020"] },
    ],
    confirmatory: [
      { test: "Blood culture, full blood count and C-reactive protein", shows: "Early-onset sepsis, which mimics RDS and is treated in parallel.", node: "nec", claims: ["PAED-PREM-020"] },
      { test: "Abdominal radiograph when feeds are not tolerated or the abdomen distends", shows: "Dilated loops, intramural gas or free air in necrotising enterocolitis.", node: "nec", claims: ["PAED-PREM-020"] },
    ],
    definitive: [
      { test: "Cranial ultrasound through the fontanelle, repeated in the first weeks", shows: "Intraventricular haemorrhage, ventricular dilatation and cystic periventricular leukomalacia.", node: "ivh", claims: ["PAED-PREM-020"] },
      { test: "Retinopathy screening by an ophthalmologist, echocardiography for a suspected patent ductus, hearing screening", shows: "Treatable complications before they cause lasting harm.", node: "bpd", claims: ["PAED-PREM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Before birth when preterm delivery is expected: antenatal corticosteroids (offered at 24+0 to 33+6 weeks, considered at 34+0 to 35+6; no more than 2 courses), intravenous magnesium sulfate for neuroprotection (offered at 24+0 to 29+6 weeks, considered at 30+0 to 33+6), tocolysis with nifedipine where appropriate, and transfer of the mother to a hospital with an appropriate neonatal unit", claims: ["PAED-PREM-001", "PAED-PREM-020"] },
      { action: "At birth: wait at least 60 seconds before clamping the cord unless earlier clamping is needed, keep warm (plastic bag or wrap under a radiant heater for the smallest babies), gentle lung inflation and early continuous positive airway pressure, with oxygen titrated to saturations", claims: ["PAED-PREM-001", "PAED-PREM-020"] },
    ],
    firstLine: [
      { action: "Respiratory distress syndrome: continuous positive airway pressure, surfactant into the trachea if oxygen need is significant or rising, and ventilation only if needed", claims: ["PAED-PREM-020"] },
      { action: "Supportive care: incubator, intravenous glucose or early milk, antibiotics until infection is excluded, caffeine for apnoea, phototherapy for jaundice, minimal handling and family-centred care with skin-to-skin contact", claims: ["PAED-PREM-020"] },
    ],
    definitive: [
      { action: "Nutrition: mother's expressed breast milk by nasogastric tube, increased gradually, with parenteral nutrition for the smallest babies; breast milk lowers the risk of necrotising enterocolitis", claims: ["PAED-PREM-020"] },
      { action: "Screening and follow-up: cranial ultrasound, retinopathy screening, hearing test, immunisation at the usual chronological ages, and neurodevelopmental follow-up using corrected age", claims: ["PAED-PREM-020"] },
    ],
    escalation: [
      { action: "Necrotising enterocolitis: stop feeds, nasogastric drainage, intravenous fluids and broad-spectrum antibiotics, with surgical review; laparotomy for perforation or deterioration", claims: ["PAED-PREM-020"] },
      { action: "Extremely preterm birth: care in a neonatal intensive care unit; at the threshold of viability, plans are agreed with parents in advance by senior obstetric and neonatal staff", claims: ["PAED-PREM-020"] },
    ],
  },
  reasoning: [
    { answer: "In the third trimester the fetus makes surfactant, lays down glycogen and fat, receives maternal antibody and completes brain, gut and retinal vascular development." },
    { answer: "Birth interrupts this, so each organ is asked to work before it is ready, the lungs first." },
    { answer: "Alveolar collapse and respiratory failure, hypothermia, hypoglycaemia and apnoea early; then brain haemorrhage, necrotising enterocolitis and sepsis; later chronic lung disease, retinopathy and neurodevelopmental impairment." },
    { answer: "A small baby with respiratory distress within hours of birth, poor temperature and glucose control, and inability to feed by mouth." },
    { answer: "For early respiratory distress: sepsis and pneumonia, transient tachypnoea, pneumothorax, congenital heart disease. For abdominal signs: necrotising enterocolitis, sepsis, obstruction." },
    { answer: "Rising oxygen need, recurrent apnoea, bilious aspirates with distension or bloody stools, sudden collapse or seizures, and any sign of sepsis." },
    { answer: "Prepare before birth, support each immature system gently after it, and do as little harm as possible with oxygen, ventilation and lines while the baby matures." },
    { answer: "Gestation is the main determinant: a late preterm baby may only need warmth, feeding support and glucose checks, while a baby under 28 weeks needs intensive care and long-term follow-up." },
  ],
  twist: {
    change: "The same baby, now three weeks old and doing well on tube feeds of formula, develops a distended, tender abdomen, bile-stained aspirates and a bloody stool.",
    consequence:
      "This is necrotising enterocolitis, not a breathing problem. Feeds stop, the stomach is drained, antibiotics start and surgeons are involved; an abdominal radiograph looks for gas in the bowel wall or free air.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a baby born at 28 weeks grunts and has a rising oxygen requirement in the first hours of life.",
      prompt: "Start with what type II pneumocytes have not yet made.",
      keyPoints: ["Surfactant deficiency", "High surface tension collapses alveoli at end expiration", "Low compliance and shunting cause hypoxia and increased work", "Grunting maintains end-expiratory pressure"],
      model:
        "Surfactant production is inadequate before the last weeks of pregnancy. Without it, surface tension collapses the alveoli at the end of each breath, so the lungs are stiff, blood passes unventilated lung and the baby becomes hypoxic. Grunting against a partly closed glottis holds some pressure in the lungs to keep alveoli open, which is what continuous positive airway pressure does for him.",
      rule: "No surfactant, no open alveoli.",
    },
    q2: {
      kind: "recognition",
      stem: "A baby born at 26 weeks is four weeks old and on full tube feeds. Over a few hours she vomits bile, her abdomen becomes distended and shiny, and there is fresh blood in her nappy.",
      prompt: "What is the diagnosis and what are the first actions?",
      keyPoints: ["Preterm baby on enteral feeds", "Bilious vomiting, distension, bloody stool", "Stop feeds and decompress the stomach", "Antibiotics, abdominal radiograph, surgical review"],
      model: "Necrotising enterocolitis. Stop feeds, pass a nasogastric tube, give intravenous fluids and broad-spectrum antibiotics, request an abdominal radiograph and involve the surgeons.",
      answerLabel: "Necrotising enterocolitis",
      rule: "Preterm, distended, bloody stool: rest the gut and call the surgeons.",
    },
    q3: {
      kind: "management",
      stem: "A woman at 30 weeks is in established preterm labour and delivery is expected within the next day.",
      lead: "Which treatment given to her most directly reduces the risk of respiratory distress syndrome in her baby?",
      options: [
        { text: "Antenatal corticosteroids", why: "Correct. They accelerate surfactant production and lung maturation." },
        { text: "Magnesium sulfate", why: "Given for neuroprotection of the baby, not lung maturity.", errorType: "discrimination" },
        { text: "Intravenous antibiotics", why: "Used for infection risk, such as ruptured membranes; they do not mature the lung.", errorType: "mechanism" },
        { text: "Tocolysis alone", why: "May delay delivery to allow steroids to act, but does not itself mature the lungs.", errorType: "application" },
        { text: "Oxygen by face mask", why: "Maternal oxygen has no effect on fetal surfactant.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Corticosteroids cross the placenta and mimic the fetal cortisol surge that drives surfactant synthesis.",
      rule: "Steroids for lungs, magnesium for brain.",
    },
    q4: {
      kind: "investigation",
      stem: "A baby born at 27 weeks is three days old and ventilated. He suddenly becomes pale with a fall in haemoglobin, a tense fontanelle and a seizure.",
      lead: "Which investigation is most appropriate?",
      options: [
        { text: "Cranial ultrasound", why: "Correct. A bedside scan through the fontanelle shows intraventricular haemorrhage." },
        { text: "Lumbar puncture", why: "Not the first test for a suspected bleed in an unstable baby.", errorType: "sequencing" },
        { text: "Abdominal radiograph", why: "Looks for necrotising enterocolitis, which does not explain a tense fontanelle.", errorType: "discrimination" },
        { text: "Echocardiogram", why: "Assesses a patent ductus, not an acute neurological collapse.", errorType: "reading" },
        { text: "Retinopathy screening", why: "A scheduled screen weeks later, unrelated to this event.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Most intraventricular haemorrhage occurs in the first 72 hours in the most preterm babies.",
      rule: "Sudden pallor and a full fontanelle in a preterm baby: scan the head.",
    },
    q5: {
      kind: "discrimination",
      stem: "A boy born at 28 weeks is seen at 12 months after his birth date. He sits unsupported and babbles but does not yet pull to stand. His parents are worried he is behind.",
      lead: "What is the best interpretation?",
      options: [
        { text: "Appropriate for his corrected age of about 9 months", why: "Correct. Subtract the 12 weeks of prematurity when judging milestones." },
        { text: "Global developmental delay needing urgent investigation", why: "Judged by chronological age only; his skills fit his corrected age.", errorType: "application" },
        { text: "Cerebral palsy", why: "There are no abnormal motor signs described, only timing.", errorType: "discrimination" },
        { text: "Developmental regression", why: "He has lost no skills.", errorType: "reading" },
        { text: "Corrected age no longer applies after 6 months", why: "Correction is usually applied until about 2 years.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Corrected age is chronological age minus the weeks born early. He still needs planned neurodevelopmental follow-up.",
      rule: "Judge preterm milestones by corrected age.",
    },
  },
  levels: {
    "Birth before 37 weeks": { beginner: "Born too early" },
    "Surfactant deficiency: alveoli collapse": { beginner: "Air sacs stick shut" },
    "Tachypnoea, grunting and recession": { beginner: "Fast, grunting, hard breathing" },
    "Ground-glass lungs with air bronchograms on chest radiograph": { beginner: "Hazy white lungs on X-ray" },
    "Poor control of temperature, glucose and breathing": { beginner: "Gets cold, low on sugar, forgets to breathe" },
    "Intraventricular haemorrhage and white matter injury": { beginner: "Bleeding and damage in the brain" },
    "Necrotising enterocolitis and sepsis": { beginner: "Bowel inflammation and infection" },
    "Bronchopulmonary dysplasia and retinopathy of prematurity": { beginner: "Lasting lung and eye problems" },
  },
  enquiry: {
    opening: "A hormone injection given to the mother changes how well her baby's lungs work a day later.",
    questions: [
      {
        question: "How can a steroid given to the mother make a preterm baby's lungs work better?",
        status: "established",
        answer: {
          beginner: "Near the end of a normal pregnancy the baby's own stress hormone tells the lungs to get ready. The injection crosses the placenta and gives that signal early.",
          student: "Corticosteroids cross the placenta and induce surfactant synthesis by type II pneumocytes, structural maturation of the airspaces and clearance of lung fluid. Babies exposed before preterm birth have less respiratory distress syndrome and lower mortality.",
          advanced: "The benefit is clearest when birth follows within about a week of a course and at earlier gestations. In late preterm and early term births the balance is less certain, with neonatal hypoglycaemia and unanswered questions about long-term neurodevelopment after exposure in babies who are then born at term.",
        },
        discriminate: "Long-term follow-up comparing exposed babies born at term with unexposed babies would show whether unnecessary exposure carries a cost.",
        limits: "Timing is the weak point: many women given steroids do not deliver within the window of benefit, and repeat courses are debated.",
        claims: ["PAED-PREM-010", "PAED-PREM-020"],
      },
    ],
  },
  sources: [S.ng25, S.ukGuidance, S.textbook],
  claims: [
    { id: "PAED-PREM-010", text: "Definitions of preterm birth by gestation, fetal organ maturation, surfactant physiology and respiratory distress syndrome, thermoregulation, glucose and apnoea, intraventricular haemorrhage and periventricular leukomalacia, necrotising enterocolitis, bronchopulmonary dysplasia, retinopathy of prematurity, and the action of antenatal corticosteroids. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PAED-PREM-001", text: "NICE NG25: offer vaginal progesterone or cerclage to women with a previous spontaneous preterm birth or mid-trimester loss and a cervical length of 25 mm or less at 16+0 to 24+0 weeks; erythromycin for up to 10 days after preterm prelabour rupture of membranes; nifedipine for tocolysis (offered at 26+0 to 33+6 weeks, considered at 24+0 to 25+6), oxytocin receptor antagonists if contraindicated, no betamimetics; maternal corticosteroids offered at 24+0 to 33+6 weeks and considered at 34+0 to 35+6, no more than 2 courses; intravenous magnesium sulfate for neuroprotection offered at 24+0 to 29+6 weeks and considered at 30+0 to 33+6 (4 g bolus over 15 minutes then 1 g per hour for up to 24 hours, monitoring for toxicity); no fetal blood sampling before 34+0 weeks; wait at least 60 seconds before clamping the cord of a preterm baby.", source: "nice-ng25", locator: "Recommendations 1.2.1-1.2.5, 1.4.1-1.4.4, 1.7.3-1.7.6, 1.8.1-1.8.5, 1.9.2-1.9.7, 1.10.1-1.10.6, 1.12.2-1.12.10, 1.14.1", review: "unreviewed" },
    { id: "PAED-PREM-020", text: "Antenatal corticosteroids, magnesium sulfate and in-utero transfer; delayed cord clamping and thermal care at birth; continuous positive airway pressure and surfactant for respiratory distress syndrome; caffeine, antibiotics, breast milk and parenteral nutrition; cranial ultrasound, retinopathy and hearing screening; management of necrotising enterocolitis; use of corrected age (usually to about 2 years) and immunisation at chronological age. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
