import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Prematurity (presentation): the baby born before 37 weeks, and how immaturity of the lungs, brain, gut, skin,
 * metabolism, immunity and retina produces the problems seen at birth, on the neonatal unit and after discharge.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching and
 * have not yet been checked against UK guidance.
 */
export const prematurityPresentation: TopicPage = {
  slug: "prematurity-presentation",
  vignette: {
    text:
      "A baby boy is born at 28 weeks of gestation after a rapid labour; his mother arrived too late for any medicines to be given before the birth. Within minutes he is grunting, with intercostal and subcostal recession, nasal flaring and a respiratory rate of 80 per minute. He needs increasing oxygen to keep his saturations in the target range. His temperature on admission to the neonatal unit is 35.8 °C.",
    question: "What is causing his breathing difficulty, and what are the first priorities?",
    reveal:
      "Respiratory distress syndrome from surfactant deficiency: the lungs of a baby this preterm do not yet make enough surfactant, so the alveoli collapse at the end of each breath. Grunting is the baby closing the glottis to hold air in. Priorities are warmth (he is already cold, which worsens outcomes), gentle respiratory support with continuous positive airway pressure (CPAP) or ventilation, surfactant given into the trachea, and checking glucose, starting fluids and assessing for infection. Antenatal corticosteroids would have accelerated surfactant production had there been time.",
  },
  summary: {
    beginner:
      "A baby born before 37 weeks is premature. The earlier the birth, the less ready the organs are. The lungs may not stay open, the baby gets cold and low on sugar easily, the brain's blood vessels are fragile, the gut may not cope with feeds, and infections are harder to fight. Neonatal units support these organs until they mature. Many premature babies do very well, but the earliest born have a higher chance of long-term problems with breathing, sight, hearing and development.",
    student:
      "Preterm birth is birth before 37 completed weeks: extremely preterm under 28 weeks, very preterm 28 to under 32, moderate to late preterm 32 to under 37. Immaturity explains the problems: respiratory distress syndrome (surfactant deficiency), apnoea of prematurity, hypothermia (thin skin, little brown fat, large surface area), hypoglycaemia, jaundice, patent ductus arteriosus, intraventricular haemorrhage and periventricular leukomalacia, necrotising enterocolitis (NEC), sepsis, retinopathy of prematurity (ROP) and later bronchopulmonary dysplasia, anaemia and metabolic bone disease. Antenatal steps improve outcome (corticosteroids, magnesium sulphate for neuroprotection at the earliest gestations, birth in a centre with the right level of care). At birth: delayed cord clamping where possible, thermal care, airway support and surfactant. Development is assessed by corrected age, but immunisations follow chronological age.",
    advanced:
      "Gestational age is a proxy; growth restriction, sex, antenatal steroids and the cause of preterm birth (for example chorioamnionitis) change risk at any given gestation. Many problems interact: oxygen toxicity, ventilation and infection drive bronchopulmonary dysplasia and ROP; fluctuations in cerebral blood flow during unstable ventilation contribute to intraventricular haemorrhage. Late preterm babies are often treated as nearly term but have more feeding difficulty, jaundice, hypoglycaemia and readmission than term babies.",
  },
  normal: {
    beginner: "In the last months of pregnancy the baby's lungs, brain, gut, skin and fat stores finish developing so the baby can breathe, keep warm and feed after birth.",
    student:
      "Type II pneumocytes produce increasing surfactant through the third trimester; brown fat and glycogen stores accumulate; the germinal matrix around the ventricles involutes; the retina vascularises from the optic disc outwards; gut motility and the suck-swallow-breathe sequence mature; maternal IgG crosses the placenta mainly in the third trimester.",
    advanced: "Fetal cortisol and thyroid hormones drive late maturation of lungs and other organs, which is why antenatal corticosteroids speed surfactant production and alveolar development.",
  },
  keyPoints: [
    "Preterm means born before 37 weeks; the earlier, the greater the risk.",
    "Breathing difficulty soon after preterm birth: respiratory distress syndrome from surfactant deficiency.",
    "Keep preterm babies warm and check glucose: cold and hypoglycaemia worsen outcomes.",
    "Antenatal corticosteroids and magnesium sulphate, given before birth when possible, improve outcomes.",
    "Assess development by corrected age; give immunisations by chronological age.",
  ],
  mechanism: [
    {
      id: "mature",
      kind: "trigger",
      label: "Organs finish maturing in late pregnancy, and birth comes too early",
      why: {
        beginner: "Being born early means the baby's organs have not finished getting ready for life outside the womb.",
        student: "Preterm birth (spontaneous labour, preterm prelabour rupture of membranes, or planned delivery for maternal or fetal reasons) interrupts third-trimester maturation of lungs, brain, gut, skin, fat stores, immunity and retina.",
      },
      claims: ["PDP-PRM-010"],
    },
    {
      id: "lung",
      kind: "process",
      label: "Too little surfactant lets alveoli collapse (respiratory distress syndrome)",
      from: [{ id: "mature", verb: "leaves the lungs short of surfactant, so", type: "causes" }],
      predict: "Why does a preterm baby with breathing difficulty grunt?",
      why: {
        beginner: "Without enough of the slippery coating in the lungs, the tiny air sacs collapse each time the baby breathes out.",
        student: "Surface tension is high without surfactant, so alveoli collapse at end-expiration; atelectasis causes shunt, hypoxaemia and increased work of breathing. Immature breathing control adds apnoea of prematurity.",
      },
      claims: ["PDP-PRM-010"],
    },
    {
      id: "brain",
      kind: "process",
      label: "Fragile germinal matrix vessels bleed (intraventricular haemorrhage)",
      from: [{ id: "mature", verb: "leaves fragile vessels in the brain, which", type: "causes" }],
      why: {
        beginner: "The brain has fragile blood vessels near its fluid spaces that can bleed in the first days after birth.",
        student: "The germinal matrix is richly vascular with poor autoregulation; swings in cerebral blood flow cause haemorrhage, mostly in the first days. White matter injury (periventricular leukomalacia) also occurs.",
      },
      claims: ["PDP-PRM-010"],
    },
    {
      id: "gut",
      kind: "process",
      label: "Immature gut and immunity (NEC, sepsis, feeding difficulty)",
      from: [{ id: "mature", verb: "leaves the gut and immune system immature, so", type: "causes" }],
      why: {
        beginner: "The gut and the body's defences are not ready, so feeding is harder and infections take hold more easily.",
        student: "Immature gut barrier, motility and immunity, with abnormal colonisation, predispose to NEC; breast milk is protective. Low transplacental IgG, invasive lines and thin skin raise sepsis risk. Suck-swallow coordination matures later, so tube feeding is often needed.",
      },
      claims: ["PDP-PRM-010"],
    },
    {
      id: "metabolic",
      kind: "process",
      label: "Heat, glucose and bilirubin handling are immature",
      from: [{ id: "mature", verb: "leaves the baby unable to", type: "causes" }],
      why: {
        beginner: "The baby loses heat quickly, runs low on sugar and may become more jaundiced.",
        student: "Large surface area, thin skin and little brown fat cause rapid heat loss; small glycogen stores cause hypoglycaemia; immature liver conjugation causes jaundice at lower bilirubin thresholds for treatment.",
      },
      claims: ["PDP-PRM-010"],
    },
    {
      id: "distress",
      kind: "sign",
      label: "Grunting, recession, nasal flaring and rising oxygen need",
      from: [{ id: "lung", verb: "is seen as", type: "reveals" }],
      why: {
        beginner: "The baby works hard to breathe and makes a grunting sound.",
        student: "Signs of respiratory distress within hours of birth; grunting is expiration against a partly closed glottis to maintain end-expiratory pressure.",
      },
      claims: ["PDP-PRM-010"],
    },
    {
      id: "xray",
      kind: "lab",
      label: "Ground-glass lungs with air bronchograms; cranial ultrasound for bleeds",
      from: [
        { id: "lung", verb: "is shown by", type: "reveals" },
        { id: "brain", verb: "is screened for by", type: "reveals" },
      ],
      why: {
        beginner: "An X-ray shows cloudy lungs, and an ultrasound through the soft spot on the head can show bleeding in the brain.",
        student: "RDS gives diffuse ground-glass opacity with air bronchograms. Cranial ultrasound screens for intraventricular haemorrhage and white matter injury. NEC shows bowel wall gas (pneumatosis intestinalis) on abdominal X-ray.",
      },
      claims: ["PDP-PRM-010", "PDP-PRM-020"],
    },
    {
      id: "nec",
      kind: "symptom",
      label: "Feed intolerance, bilious aspirates, distended abdomen, bloody stools",
      from: [{ id: "gut", verb: "presents as", type: "reveals" }],
      why: "Features of NEC, usually after feeds have started: abdominal distension, bilious aspirates or vomiting, blood in the stool and a baby who becomes unstable (apnoeas, temperature instability, shock).",
      claims: ["PDP-PRM-010", "PDP-PRM-020"],
    },
    {
      id: "longterm",
      kind: "complication",
      label: "Chronic lung disease, retinopathy, cerebral palsy, developmental delay",
      from: [
        { id: "lung", verb: "with prolonged oxygen and ventilation leads to", type: "risk" },
        { id: "brain", verb: "can leave", type: "risk" },
      ],
      why: "Bronchopulmonary dysplasia after prolonged respiratory support; ROP from abnormal retinal vessel growth, worsened by oxygen; cerebral palsy, hydrocephalus and cognitive or behavioural difficulties after brain injury; hearing loss.",
      claims: ["PDP-PRM-010"],
    },
  ],
  mindMap: [
    { label: "Respiratory", items: ["Respiratory distress syndrome", "Apnoea of prematurity", "Bronchopulmonary dysplasia", "Pneumothorax"] },
    { label: "Neurological", items: ["Intraventricular haemorrhage", "Periventricular leukomalacia", "Post-haemorrhagic hydrocephalus", "Cerebral palsy"] },
    { label: "Gut and nutrition", items: ["Necrotising enterocolitis", "Feeding difficulty", "Metabolic bone disease", "Faltering growth"] },
    { label: "Metabolic and blood", items: ["Hypothermia", "Hypoglycaemia", "Jaundice", "Anaemia of prematurity"] },
    { label: "Other", items: ["Sepsis", "Patent ductus arteriosus", "Retinopathy of prematurity", "Hearing loss"] },
    { label: "Red flags", items: ["Rising oxygen need", "Apnoeas or bradycardias", "Temperature instability", "Abdominal distension or bilious aspirates", "Seizures"] },
    { label: "Key tests", items: ["Blood gas", "Glucose", "Chest X-ray", "Blood culture and CRP", "Cranial ultrasound", "ROP and hearing screening"] },
  ],
  presentation: {
    symptoms: [
      { text: "Born before 37 weeks; ask about gestation, antenatal steroids and magnesium, rupture of membranes and maternal infection", node: "mature", claims: ["PDP-PRM-020"] },
      { text: "Pauses in breathing with falling heart rate or saturations", node: "lung" },
      { text: "Poor feeding, vomiting, swollen tummy or blood in the stool", node: "nec", presents: ["infant-feeding-problems", "abdominal-distension"] },
    ],
    signs: [
      { text: "Grunting, recession, nasal flaring, tachypnoea, cyanosis", node: "distress", presents: ["breathlessness", "cyanosis"] },
      { text: "Low temperature, low glucose, jaundice", node: "metabolic", presents: ["jaundice"] },
      { text: "Bulging fontanelle, seizures or sudden deterioration", node: "brain", presents: ["fits-seizures"] },
      { text: "Later: slow growth, delayed milestones, abnormal tone", node: "longterm", presents: ["abnormal-development-developmental-delay", "faltering-growth-failure-to-thrive-presentation"] },
    ],
    labs: [
      { text: "Ground-glass lungs with air bronchograms on chest X-ray", node: "xray", claims: ["PDP-PRM-020"] },
      { text: "Respiratory acidosis on blood gas", node: "lung" },
      { text: "Intraventricular haemorrhage on cranial ultrasound", node: "xray", claims: ["PDP-PRM-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Assessment at birth: breathing, heart rate, tone and temperature, with saturation monitoring",
        shows: {
          beginner: "Whether the baby needs help to breathe and keep warm.",
          student: "Guides newborn life support and respiratory support; record admission temperature, which is itself a quality marker.",
        },
        node: "distress",
        claims: ["PDP-PRM-020"],
      },
      { test: "Blood glucose, blood gas, full blood count, CRP and blood culture", shows: "Hypoglycaemia, respiratory acidosis, and markers of early-onset sepsis.", node: "metabolic", claims: ["PDP-PRM-020"] },
    ],
    confirmatory: [
      { test: "Chest X-ray", shows: "RDS pattern, pneumothorax, line and tube positions.", node: "xray", claims: ["PDP-PRM-020"] },
      { test: "Cranial ultrasound in the early days and repeated", shows: "Intraventricular haemorrhage, ventricular dilatation, white matter injury.", node: "xray", claims: ["PDP-PRM-020"] },
      { test: "Abdominal X-ray if feed intolerance or distension", shows: "Pneumatosis intestinalis, portal venous gas or free air in NEC.", node: "nec", claims: ["PDP-PRM-020"] },
    ],
    definitive: [
      { test: "Screening programmes: ROP eye examinations for the most preterm, newborn hearing screen, and structured developmental follow-up by corrected age", shows: "ROP needing treatment, hearing loss, and developmental or motor problems such as cerebral palsy.", node: "longterm", claims: ["PDP-PRM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Before birth when there is time: antenatal corticosteroids, magnesium sulphate for neuroprotection at early gestations, antibiotics if in preterm labour with suspected infection, and transfer to a unit with the right level of neonatal care", claims: ["PDP-PRM-001", "PDP-PRM-020"] },
      { action: "At birth: delayed cord clamping (at least 60 seconds) if the baby is stable, thermal care (for the most preterm, a plastic bag or wrap under a radiant heater), and newborn life support with gentle lung inflation", claims: ["PDP-PRM-001", "PDP-PRM-020"] },
    ],
    firstLine: [
      { action: "Respiratory distress syndrome: CPAP, or intubation and ventilation if needed, with surfactant given into the trachea; target oxygen saturations to avoid both hypoxia and hyperoxia", claims: ["PDP-PRM-020"] },
      { action: "Glucose and fluids intravenously, early breast milk feeds, and antibiotics after cultures when sepsis is possible", claims: ["PDP-PRM-020"] },
    ],
    definitive: [
      { action: "Caffeine for apnoea of prematurity; phototherapy for jaundice by gestation-specific thresholds; NEC: stop feeds, decompress the stomach, antibiotics, surgical review", claims: ["PDP-PRM-020"] },
      { action: "Family-centred care: involve parents, support breastfeeding and skin-to-skin contact, and plan discharge with community follow-up", claims: ["PDP-PRM-020"] },
    ],
    escalation: [
      { action: "Deterioration, NEC with perforation, or a need for care beyond the unit's level: senior neonatal review and transfer through the neonatal network", claims: ["PDP-PRM-020"] },
    ],
  },
  reasoning: [
    { answer: "In late pregnancy surfactant production rises, fat and glycogen are stored, the germinal matrix involutes, the retina vascularises and immunity and the gut mature." },
    { answer: "Birth before 37 weeks interrupts this maturation; the earlier the birth, the more organs are immature." },
    { answer: "Collapsing alveoli, fragile cerebral vessels, an immature gut and immune system, and poor heat and glucose control." },
    { answer: "Respiratory distress soon after birth, apnoeas, hypothermia, hypoglycaemia, jaundice, feed intolerance, and later slow growth or delayed development." },
    { answer: "Common: RDS, hypothermia, hypoglycaemia, jaundice, feeding difficulty. Dangerous: sepsis, intraventricular haemorrhage, NEC, pneumothorax. Long term: bronchopulmonary dysplasia, ROP, cerebral palsy." },
    { answer: "Rising oxygen need, apnoeas with bradycardia, temperature instability, abdominal distension or bilious aspirates, seizures or a bulging fontanelle." },
    { answer: "Prevent before birth when possible, keep warm and stable at birth, support the lungs, provide glucose and nutrition, treat infection early." },
    { answer: "Gestation, whether antenatal steroids were given, and complications such as NEC or brain injury change the plan; development is followed by corrected age." },
  ],
  twist: {
    change: "Two weeks later the same baby is on full milk feeds when he develops a distended abdomen, bilious aspirates and blood in the stool, with more frequent apnoeas.",
    consequence: "Necrotising enterocolitis becomes likely: stop feeds, decompress the stomach, take cultures and start antibiotics, arrange an abdominal X-ray and involve the neonatal surgeons.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a baby born at 28 weeks develops respiratory distress shortly after birth, and why antenatal corticosteroids reduce the risk.",
      prompt: "What does surfactant do to surface tension, and what controls its production?",
      keyPoints: ["Type II pneumocytes produce surfactant late in gestation", "Surfactant lowers alveolar surface tension", "Without it, alveoli collapse at end-expiration", "Atelectasis causes hypoxaemia and work of breathing", "Corticosteroids accelerate surfactant production"],
      model: "Surfactant from type II pneumocytes lowers surface tension so small alveoli stay open at the end of expiration. At 28 weeks production is inadequate, so alveoli collapse, causing shunt, hypoxaemia and laboured breathing. Corticosteroids given to the mother before birth cross the placenta and speed lung maturation and surfactant production.",
      rule: "Too early, too little surfactant.",
    },
    q2: {
      kind: "recognition",
      stem: "A baby born at 29 weeks, now 10 days old and on increasing milk feeds, has a tense, distended abdomen, green aspirates and fresh blood in the nappy. Abdominal X-ray shows gas in the bowel wall.",
      prompt: "What is the diagnosis and the immediate management?",
      keyPoints: ["Preterm baby on enteral feeds", "Distension and bilious aspirates", "Blood in stool", "Pneumatosis intestinalis", "Necrotising enterocolitis: stop feeds, decompress, antibiotics, surgical review"],
      model: "Necrotising enterocolitis. Stop enteral feeds, pass a nasogastric tube to decompress the stomach, take blood cultures and start broad-spectrum antibiotics, give fluids and support, and involve the surgical team because perforation may need an operation.",
      answerLabel: "Necrotising enterocolitis",
      rule: "Preterm, feeding, distended, bloody: think NEC.",
    },
    q3: {
      kind: "discrimination",
      stem: "A baby born at 37 weeks by elective caesarean section is tachypnoeic within an hour of birth with mild recession and a small oxygen requirement. Chest X-ray shows fluid in the horizontal fissure. He improves over 24 hours.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Transient tachypnoea of the newborn", why: "Correct. Delayed clearance of lung fluid after caesarean birth without labour, settling within a day or two." },
        { text: "Respiratory distress syndrome", why: "Typical of more preterm babies; the X-ray shows ground glass, not fissure fluid.", errorType: "discrimination" },
        { text: "Meconium aspiration", why: "Occurs in term or post-term babies with meconium-stained liquor and patchy X-ray changes.", errorType: "discrimination" },
        { text: "Congenital pneumonia", why: "Possible, but rapid improvement and fissure fluid favour retained lung fluid.", errorType: "discrimination" },
        { text: "Bronchopulmonary dysplasia", why: "A chronic condition defined by prolonged oxygen need, not a newborn diagnosis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Gestation, mode of birth and the course over a day separate transient tachypnoea from surfactant deficiency.",
      rule: "Caesarean, quick recovery, fissure fluid: wet lung.",
    },
    q4: {
      kind: "investigation",
      stem: "A baby born at 26 weeks is now 4 weeks old and stable on the neonatal unit.",
      lead: "Which screening programme is specifically needed because of his gestation?",
      options: [
        { text: "Retinopathy of prematurity eye screening", why: "Correct. The most preterm babies are screened because abnormal retinal vessel growth can cause blindness if untreated." },
        { text: "Newborn blood spot test only", why: "Every baby has this; it does not screen for ROP.", errorType: "knowledge" },
        { text: "Routine MRI of the brain at 4 weeks", why: "Cranial ultrasound is the routine screen; MRI is selective.", errorType: "application" },
        { text: "Echocardiogram for all preterm babies", why: "Only if a duct or heart problem is suspected.", errorType: "threshold" },
        { text: "Skeletal survey", why: "Not a screening test for prematurity.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "ROP screening is targeted at the most preterm and lightest babies; treatment prevents retinal detachment.",
      rule: "Very preterm: screen the eyes.",
    },
    q5: {
      kind: "management",
      stem: "A woman at 30 weeks of gestation is in established preterm labour. Birth is expected within the next day. There is no sign of infection.",
      lead: "Which intervention most improves her baby's chance of breathing well after birth?",
      options: [
        { text: "Corticosteroids for the mother", why: "Correct. They accelerate fetal lung maturation and reduce RDS, brain haemorrhage and death." },
        { text: "Surfactant to the mother", why: "Surfactant is given to the baby's trachea after birth.", errorType: "knowledge" },
        { text: "Immediate caesarean section", why: "Mode of birth is decided on obstetric grounds; it does not mature the lungs.", errorType: "mechanism" },
        { text: "High-flow oxygen for the mother", why: "Does not affect fetal lung maturity.", errorType: "mechanism" },
        { text: "Routine antibiotics without signs of infection", why: "Not indicated for intact membranes without infection, and do not mature the lungs.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Antenatal corticosteroids are the key intervention for an expected preterm birth; magnesium sulphate adds neuroprotection at early gestations.",
      rule: "Preterm labour: steroids for the lungs.",
      safetyCritical: true,
    },
  },
  levels: {
    "Organs finish maturing in late pregnancy, and birth comes too early": { beginner: "Born before the organs are ready" },
    "Too little surfactant lets alveoli collapse (respiratory distress syndrome)": { beginner: "The lungs keep collapsing" },
    "Fragile germinal matrix vessels bleed (intraventricular haemorrhage)": { beginner: "Fragile brain vessels can bleed" },
    "Immature gut and immunity (NEC, sepsis, feeding difficulty)": { beginner: "Gut and defences are not ready" },
    "Heat, glucose and bilirubin handling are immature": { beginner: "Gets cold, low sugar and yellow easily" },
    "Grunting, recession, nasal flaring and rising oxygen need": { beginner: "Working hard to breathe" },
    "Ground-glass lungs with air bronchograms; cranial ultrasound for bleeds": { beginner: "X-ray and scans show the problems" },
    "Feed intolerance, bilious aspirates, distended abdomen, bloody stools": { beginner: "A swollen tummy and feeding problems" },
    "Chronic lung disease, retinopathy, cerebral palsy, developmental delay": { beginner: "Possible long-term problems" },
  },
  enquiry: {
    opening: "Most preterm births begin with spontaneous labour or ruptured membranes, yet in many cases nobody can say why labour started early.",
    questions: [
      {
        question: "What triggers spontaneous preterm labour?",
        status: "unknown",
        answer: {
          beginner: "Infection, stretching of the womb, bleeding and stress are all linked to early labour, but often no cause is found.",
          student: "Proposed pathways include intrauterine infection and inflammation, uterine overdistension (for example twins), decidual haemorrhage, cervical weakness and premature activation of the fetal or maternal stress hormone axis. Several may converge on a common pathway of cervical ripening and uterine contraction.",
          advanced: "Preterm labour is probably a syndrome rather than one disease, which may explain why single interventions such as progesterone or cervical cerclage help only selected groups.",
        },
        discriminate: "Could markers measured in mid-pregnancy separate women whose preterm labour follows infection from those whose follows overdistension or bleeding?",
        limits: "Mechanisms are hard to study in humans, and animal models of labour differ from human parturition.",
        claims: ["PDP-PRM-010"],
      },
    ],
  },
  sources: [S.ng25, S.ukGuidance, S.textbook],
  claims: [
    { id: "PDP-PRM-010", text: "Definitions and categories of preterm birth; late-gestation maturation of surfactant, brown fat, glycogen, germinal matrix, retina, gut and immunity; mechanisms of respiratory distress syndrome, apnoea, hypothermia, hypoglycaemia, jaundice, intraventricular haemorrhage, necrotising enterocolitis, sepsis, retinopathy of prematurity and bronchopulmonary dysplasia; their imaging appearances; long-term outcomes; transient tachypnoea of the newborn; and proposed causes of spontaneous preterm labour. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PDP-PRM-001", text: "NICE NG25: offer vaginal progesterone or cerclage to women with a previous spontaneous preterm birth or mid-trimester loss and a cervical length of 25 mm or less at 16+0 to 24+0 weeks; erythromycin for up to 10 days after preterm prelabour rupture of membranes; nifedipine for tocolysis (offered at 26+0 to 33+6 weeks, considered at 24+0 to 25+6), oxytocin receptor antagonists if contraindicated, no betamimetics; maternal corticosteroids offered at 24+0 to 33+6 weeks and considered at 34+0 to 35+6, no more than 2 courses; intravenous magnesium sulfate for neuroprotection offered at 24+0 to 29+6 weeks and considered at 30+0 to 33+6 (4 g bolus over 15 minutes then 1 g per hour for up to 24 hours, monitoring for toxicity); no fetal blood sampling before 34+0 weeks; wait at least 60 seconds before clamping the cord of a preterm baby.", source: "nice-ng25", locator: "Recommendations 1.2.1-1.2.5, 1.4.1-1.4.4, 1.7.3-1.7.6, 1.8.1-1.8.5, 1.9.2-1.9.7, 1.10.1-1.10.6, 1.12.2-1.12.10, 1.14.1", review: "unreviewed" },
    { id: "PDP-PRM-020", text: "Antenatal corticosteroids, magnesium sulphate for neuroprotection and in-utero transfer; delayed cord clamping, thermal care and newborn life support; CPAP, ventilation and surfactant; oxygen saturation targeting; glucose, fluids, breast milk and antibiotics after cultures; blood gas, glucose, cultures, chest and abdominal X-ray and cranial ultrasound; caffeine for apnoea; gestation-specific phototherapy; NEC management; ROP, hearing and developmental follow-up by corrected age with immunisations by chronological age; family-centred care; neonatal network transfer. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
