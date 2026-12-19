import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Bronchopulmonary dysplasia (chronic lung disease of prematurity). Teaching draft, not clinically reviewed.
 * Fast pass 2026-12-17: written from general UK teaching; investigation and management not yet checked
 * against NICE or other UK guidance.
 */
export const bronchopulmonaryDysplasiaChronicLungDiseaseOfPrematurity: TopicPage = {
  slug: "bronchopulmonary-dysplasia-chronic-lung-disease-of-prematurity",
  vignette: {
    text:
      "A girl born at 25 weeks' gestation weighing 700 g needed surfactant and two weeks of mechanical ventilation, then nasal continuous positive airway pressure. She is now 11 weeks old, which is 36 weeks' corrected gestational age. She is feeding by tube and growing slowly. Each time the nurses try her in room air her oxygen saturation drifts down, and she still needs low-flow oxygen through nasal prongs. Her chest X-ray shows over-inflated lungs with streaky and cystic shadows.",
    question: "Her original lung problem was a lack of surfactant, which was treated in the first days. Why does she still need oxygen eleven weeks later?",
    reveal:
      "Her lungs were born before the air sacs had formed, and they have had to finish developing in air, under ventilator pressure, extra oxygen and inflammation. The result is fewer, larger air sacs with fewer blood vessels, so there is less surface for gas exchange. Needing respiratory support at 36 weeks' corrected age defines chronic lung disease of prematurity. Care is supportive: the least oxygen and pressure that keep her safe, good nutrition for lung growth, protection from infection, and a planned discharge on home oxygen if needed.",
  },
  summary: {
    beginner:
      "Babies born very early have lungs that are not finished. The breathing support and oxygen that keep them alive, together with infection and inflammation, can disturb how the lungs go on growing. Some of these babies still need oxygen weeks later and may go home on it. The lungs keep growing through childhood, so most improve, but chest infections and wheeze are more common.",
    student:
      "Bronchopulmonary dysplasia (BPD), also called chronic lung disease of prematurity, is a continuing need for oxygen or respiratory support in a preterm infant, usually defined at 36 weeks' postmenstrual age (older definitions use 28 days of age). Risk rises with lower gestation and birthweight, and with mechanical ventilation, oxygen toxicity, sepsis, chorioamnionitis, a patent ductus arteriosus and poor growth. Features: persistent oxygen requirement, tachypnoea, recession, poor feeding and growth; chest X-ray shows hyperinflation with streaky or cystic change. Prevention: antenatal corticosteroids, surfactant, early non-invasive support in place of ventilation, caffeine, and careful oxygen targets. Management: weaning support, nutrition, selected use of postnatal corticosteroids and diuretics, RSV immunoprophylaxis and home oxygen. Complications: pulmonary hypertension, severe viral lower respiratory infections, recurrent wheeze and neurodevelopmental impairment.",
    advanced:
      "The picture has changed with neonatal practice. The disease first described in larger, heavily ventilated babies was dominated by airway injury, inflammation and fibrosis. With antenatal corticosteroids, surfactant and gentler support, today's form occurs in extremely preterm infants and is mainly an arrest of development: fewer, simplified alveoli and a sparse, abnormal pulmonary vascular bed. The definition is also operational rather than pathological; it depends on a unit's oxygen saturation targets and weaning habits, so it predicts later respiratory outcome only imperfectly.",
  },
  normal: {
    beginner:
      "A baby's lungs develop in stages. The branching airways form first; the tiny air sacs and the blood vessels around them form mostly in the last weeks of pregnancy and go on multiplying for years after birth. Before birth the lungs are filled with fluid and low in oxygen.",
    student:
      "At 24 to 28 weeks the lung is moving from the canalicular to the saccular stage: thin-walled saccules, little surfactant, and an immature capillary network. Alveolarisation begins in late gestation and continues into childhood, in step with growth of the pulmonary microvasculature. Antioxidant defences mature late.",
    advanced:
      "Alveolar and vascular growth are coupled: signals from developing vessels are needed for septation and vice versa. An insult that impairs one tends to impair both, which is why pulmonary vascular disease accompanies severe BPD.",
  },
  keyPoints: [
    "Preterm infant still needing oxygen or respiratory support at 36 weeks' postmenstrual age.",
    "Risk is highest in the most preterm and smallest babies.",
    "Modern BPD is arrested alveolar and vascular development, with added ventilator, oxygen and inflammatory injury.",
    "Prevention: antenatal corticosteroids, surfactant, non-invasive support, caffeine.",
    "Postnatal corticosteroids help weaning from ventilation but carry neurodevelopmental risk, so use is selective.",
    "After discharge: home oxygen, nutrition, RSV protection, no smoke exposure; watch for pulmonary hypertension.",
  ],
  mechanism: [
    {
      id: "preterm",
      kind: "trigger",
      label: "Very preterm birth with structurally immature lungs",
      why: {
        beginner: "The baby is born before the air sacs have formed, with too little of the substance that keeps them open.",
        student: "Birth in the canalicular or saccular stage, with surfactant deficiency causing respiratory distress syndrome and a need for respiratory support.",
      },
      claims: ["PAED-BPD-010"],
    },
    {
      id: "injury",
      kind: "process",
      label: "Ventilator pressure and volume, oxygen and infection injure the lung",
      from: [{ id: "preterm", verb: "requires support that, with infection, means", type: "causes" }],
      why: {
        beginner: "The machine that pushes air in can over-stretch the delicate lung, extra oxygen is harsh on immature cells, and infections add to the damage.",
        student: "Volutrauma and barotrauma, oxygen free radicals with immature antioxidant defences, antenatal chorioamnionitis and postnatal sepsis, and excess pulmonary blood flow through a patent ductus arteriosus.",
      },
      claims: ["PAED-BPD-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Persistent lung inflammation and disordered repair",
      from: [{ id: "injury", verb: "provokes", type: "causes" }],
      why: {
        beginner: "The injured lung stays inflamed and heals in a disorganised way.",
        student: "Neutrophil and macrophage influx with pro-inflammatory cytokines; airway and interstitial remodelling, and in severe cases fibrosis and smooth muscle overgrowth.",
      },
      claims: ["PAED-BPD-010"],
    },
    {
      id: "arrest",
      kind: "process",
      label: "Arrested alveolar and blood vessel development",
      from: [
        { id: "preterm", verb: "interrupts normal growth, causing", type: "causes" },
        { id: "inflammation", verb: "further impairs growth, causing", type: "worsens" },
      ],
      predict: "The lung ends up with fewer, larger air sacs and fewer capillaries. What does that do to gas exchange and to the pressure in the pulmonary arteries?",
      why: {
        beginner: "The lung makes fewer, bigger air sacs and fewer tiny blood vessels than it should.",
        student: "Alveolar simplification reduces surface area for gas exchange; a reduced, dysmorphic capillary bed raises pulmonary vascular resistance.",
      },
      claims: ["PAED-BPD-010"],
    },
    {
      id: "oxygen",
      kind: "lab",
      label: "Oxygen need at 36 weeks' postmenstrual age; hyperinflated, streaky chest X-ray",
      from: [{ id: "arrest", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "The baby cannot keep a safe oxygen level in room air, and the X-ray looks patchy and over-inflated.",
        student: "Diagnosis rests on continuing oxygen or respiratory support at 36 weeks' postmenstrual age. X-ray: hyperinflation with areas of collapse, streaky densities and cystic lucencies. Blood gas may show compensated carbon dioxide retention.",
      },
      claims: ["PAED-BPD-010"],
    },
    {
      id: "distress",
      kind: "symptom",
      label: "Fast breathing, recession and tiring with feeds",
      from: [{ id: "arrest", verb: "increases the work of breathing, seen as", type: "causes" }],
      why: {
        beginner: "Breathing takes extra effort, so the baby breathes fast and tires when feeding.",
        student: "Reduced compliance and raised airway resistance: tachypnoea, recession, wheeze or crackles, and desaturation with feeding or handling.",
      },
      claims: ["PAED-BPD-010"],
    },
    {
      id: "growth",
      kind: "complication",
      label: "Faltering growth",
      from: [{ id: "distress", verb: "raises energy use and limits intake, causing", type: "risk" }],
      why: {
        beginner: "Energy goes into breathing and feeding is hard, so weight gain is slow. Poor growth in turn slows lung growth.",
        student: "High energy expenditure, fluid restriction, feeding difficulty and reflux. Because new alveoli come with somatic growth, poor nutrition prolongs the disease.",
      },
      claims: ["PAED-BPD-010"],
    },
    {
      id: "ph",
      kind: "complication",
      label: "Pulmonary hypertension and right heart strain",
      from: [{ id: "arrest", verb: "with chronic hypoxia leads to", type: "risk" }],
      why: {
        beginner: "With fewer vessels and low oxygen, pressure in the lung arteries rises and strains the right side of the heart.",
        student: "Reduced vascular cross-sectional area plus hypoxic vasoconstriction and remodelling; detected by echocardiography and associated with higher mortality.",
      },
      claims: ["PAED-BPD-010"],
    },
    {
      id: "infection",
      kind: "complication",
      label: "Severe viral chest infections and recurrent wheeze",
      from: [{ id: "arrest", verb: "leaves little reserve, so there is risk of", type: "risk" }],
      why: {
        beginner: "With little spare lung, an ordinary winter virus can make the child very unwell, and wheezy episodes are common.",
        student: "RSV bronchiolitis may cause respiratory failure and readmission in the first two years. Airflow obstruction can persist into adult life.",
      },
      claims: ["PAED-BPD-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Extreme prematurity", "Low birthweight", "Mechanical ventilation", "High inspired oxygen", "Chorioamnionitis and sepsis", "Patent ductus arteriosus", "Growth restriction"] },
    { label: "Prevention", items: ["Antenatal corticosteroids", "Surfactant", "Early nasal CPAP", "Volume-targeted ventilation", "Caffeine", "Oxygen saturation targets", "Good nutrition"] },
    { label: "Features", items: ["Persistent oxygen requirement", "Tachypnoea and recession", "Poor feeding", "Hyperinflated streaky X-ray", "Compensated hypercapnia"] },
    { label: "Treatment", items: ["Wean support", "Postnatal corticosteroids in selected infants", "Diuretics in selected infants", "Home oxygen", "RSV immunoprophylaxis", "Routine immunisations"] },
    { label: "Outcomes", items: ["Pulmonary hypertension", "Readmission with bronchiolitis", "Recurrent wheeze", "Reduced lung function", "Neurodevelopmental impairment"] },
  ],
  presentation: {
    symptoms: [
      { text: "A preterm infant who cannot be weaned from oxygen or respiratory support", node: "oxygen", presents: ["prematurity-presentation"], claims: ["PAED-BPD-010"] },
      { text: "Fast, effortful breathing; worse with feeding or handling", node: "distress", presents: ["breathlessness"] },
      { text: "Slow feeding, tiring, poor weight gain", node: "growth", presents: ["infant-feeding-problems", "faltering-growth-failure-to-thrive-presentation"] },
      { text: "After discharge: cough and wheeze with viral infections", node: "infection", presents: ["wheeze", "cough"] },
    ],
    signs: [
      { text: "Tachypnoea, recession, hyperinflated chest", node: "distress" },
      { text: "Scattered crackles or wheeze", node: "inflammation", presents: ["wheeze"] },
      { text: "Desaturation or cyanosis in air", node: "oxygen", presents: ["cyanosis"] },
      { text: "Loud second heart sound, hepatomegaly or oedema if the right heart is failing", node: "ph" },
    ],
    labs: [
      { text: "Low oxygen saturation in air on continuous monitoring", node: "oxygen" },
      { text: "Raised carbon dioxide with raised bicarbonate (compensated) on blood gas", node: "oxygen" },
      { text: "Chest X-ray: hyperinflation, streaky opacities, cystic areas", node: "oxygen" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Continuous oxygen saturation monitoring and assessment of the support required at 36 weeks' postmenstrual age",
        shows: {
          beginner: "Whether the baby can hold a safe oxygen level without help. Still needing help at this age is how the condition is named.",
          student: "BPD is a clinical, operational diagnosis based on continuing need for oxygen or respiratory support; severity is graded by the level of support.",
        },
        node: "oxygen",
        claims: ["PAED-BPD-020"],
      },
      { test: "Chest X-ray", shows: "Hyperinflation with streaky and cystic change; excludes other problems such as collapse or pneumonia.", node: "oxygen", claims: ["PAED-BPD-020"] },
      { test: "Capillary blood gas", shows: "Chronic compensated carbon dioxide retention.", node: "oxygen", claims: ["PAED-BPD-020"] },
    ],
    confirmatory: [
      { test: "Echocardiography", shows: "Screens for pulmonary hypertension and looks for a patent ductus arteriosus or other shunt in infants with established or severe disease.", node: "ph", claims: ["PAED-BPD-020"] },
      { test: "Growth charts and nutritional review", shows: "Faltering growth indicates the need for more energy or investigation for reflux and aspiration.", node: "growth", claims: ["PAED-BPD-020"] },
    ],
    definitive: [
      { test: "Overnight oximetry or sleep study before discharge and when weaning home oxygen", shows: "Confirms that saturations stay in the target range asleep, when they are lowest; guides the oxygen flow prescribed and when it can stop.", node: "oxygen", claims: ["PAED-BPD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Give the least respiratory support and oxygen that keep saturations within the unit's target range; avoid both hypoxia and hyperoxia", claims: ["PAED-BPD-020"] },
      { action: "Acute deterioration: look for infection, aspiration, airway collapse, a shunt or pulmonary hypertensive crisis and treat the cause", claims: ["PAED-BPD-020"] },
    ],
    firstLine: [
      { action: "Prevention from birth: antenatal corticosteroids for threatened preterm labour, surfactant for respiratory distress syndrome, early nasal CPAP or high-flow in place of mechanical ventilation where possible, volume-targeted ventilation when needed, and caffeine", claims: ["PAED-BPD-001", "PAED-BPD-020"] },
      { action: "Nutrition: energy-dense feeds, breast milk with fortification where used, and treatment of reflux or unsafe swallowing", claims: ["PAED-BPD-020"] },
      { action: "Gradual weaning of support, guided by saturations, work of breathing and growth", claims: ["PAED-BPD-001", "PAED-BPD-020"] },
    ],
    definitive: [
      { action: "Discharge planning with a multidisciplinary team: home oxygen with parent training, community nursing and follow-up; the oxygen is weaned as the lungs grow", claims: ["PAED-BPD-020"] },
      { action: "Protect against infection: routine immunisations on time by chronological age, influenza vaccination of the child when old enough and of the household, RSV immunoprophylaxis for eligible infants, and a smoke-free home", claims: ["PAED-BPD-020"] },
      { action: "Neurodevelopmental and growth follow-up for all very preterm infants", claims: ["PAED-BPD-020"] },
    ],
    escalation: [
      { action: "Infants who cannot be weaned from the ventilator: a specialist may give a short, low-dose course of systemic corticosteroid (dexamethasone) after weighing the benefit against the risk to neurodevelopment, and discussing it with the parents", claims: ["PAED-BPD-001", "PAED-BPD-020"] },
      { action: "Diuretics are used in selected infants with fluid-sensitive lung disease; pulmonary hypertension needs specialist cardiac and respiratory management; a few need long-term ventilation", claims: ["PAED-BPD-020"] },
    ],
  },
  reasoning: [
    { answer: "Alveoli and their capillaries form mainly in late pregnancy and early childhood, in a low-oxygen, fluid-filled lung." },
    { answer: "Very preterm birth interrupts that programme, and ventilation, oxygen and infection injure the immature lung." },
    { answer: "Fewer, larger alveoli and fewer vessels: less gas exchange, more work of breathing, poor growth and a risk of pulmonary hypertension." },
    { answer: "A very preterm baby still needing oxygen or support at 36 weeks' postmenstrual age, with tachypnoea, poor feeding and a hyperinflated, streaky X-ray." },
    { answer: "Infection, recurrent aspiration and reflux, patent ductus arteriosus or other shunt, airway malacia or subglottic stenosis, congenital heart disease." },
    { answer: "Rising oxygen need, apnoea, signs of right heart failure, or any respiratory viral illness in the first two years." },
    { answer: "Prevent injury where possible, then support with minimal oxygen and pressure while nutrition allows new lung to grow." },
    { answer: "Failure to wean from ventilation raises the question of corticosteroids; pulmonary hypertension or poor growth prompts specialist review and slower weaning of oxygen." },
  ],
  twist: {
    change: "At 5 months, at home on low-flow oxygen, the same child develops coryza, cough, increasing recession and takes half her feeds during the winter RSV season.",
    consequence: "Bronchiolitis in a child with chronic lung disease can progress quickly to respiratory failure. She needs hospital assessment with a low threshold for admission, not home management.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why an infant born at 25 weeks may still need oxygen at 36 weeks' corrected age even though surfactant deficiency has resolved.",
      prompt: "What stage was the lung at when she was born, and what happened to it afterwards?",
      keyPoints: ["Born before alveoli have formed", "Ventilation, oxygen and inflammation injure the immature lung", "Alveolar and vascular development is arrested: fewer, larger alveoli", "Reduced surface area for gas exchange"],
      model: "At 25 weeks the lung has saccules but few alveoli and an immature capillary bed. Completing development outside the uterus, exposed to stretch from ventilation, oxygen toxicity and inflammation, arrests alveolar septation and vessel growth. The lung has fewer, larger alveoli and fewer capillaries, so the surface for gas exchange is reduced and she needs supplemental oxygen until growth adds new lung.",
      rule: "Not scarred so much as unfinished.",
    },
    q2: {
      kind: "recognition",
      stem: "A boy born at 26 weeks is now 10 weeks old. He needs nasal prong oxygen to keep his saturations in range and his chest X-ray shows hyperinflation with streaky and cystic shadowing.",
      prompt: "What is the diagnosis, and which later complication should be screened for with echocardiography?",
      keyPoints: ["Oxygen need at 36 weeks' postmenstrual age", "Very preterm birth", "Typical X-ray", "Pulmonary hypertension"],
      model: "He is 36 weeks' postmenstrual age and still oxygen dependent: bronchopulmonary dysplasia. Echocardiography screens for pulmonary hypertension.",
      answerLabel: "Bronchopulmonary dysplasia; pulmonary hypertension",
      rule: "Oxygen at 36 weeks corrected: BPD.",
    },
    q3: {
      kind: "management",
      stem: "A woman at 27 weeks' gestation is admitted in threatened preterm labour.",
      lead: "Which intervention given to her now most reduces her baby's risk of respiratory distress syndrome and its consequences?",
      options: [
        { text: "Antenatal corticosteroids", why: "Correct. They accelerate fetal lung maturation and surfactant production." },
        { text: "Antenatal surfactant given to the mother", why: "Surfactant is given into the baby's airway after birth.", errorType: "knowledge" },
        { text: "Maternal high-flow oxygen", why: "Does not mature the fetal lung.", errorType: "mechanism" },
        { text: "Caffeine for the mother", why: "Caffeine is given to the preterm baby after birth.", errorType: "application" },
        { text: "Diuretics for the mother", why: "No role in fetal lung maturation.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "A more mature lung at birth needs less ventilation and oxygen, which lowers injury to the developing lung.",
      rule: "Prevention starts before birth.",
    },
    q4: {
      kind: "management",
      stem: "A 6-month-old ex-25-week infant with chronic lung disease is about to go home in October on low-flow oxygen.",
      lead: "Which measure is most important to add to the discharge plan?",
      options: [
        { text: "RSV immunoprophylaxis and a smoke-free home", why: "Correct. RSV infection is a leading cause of readmission and respiratory failure in these infants." },
        { text: "Delay routine immunisations until oxygen has stopped", why: "Preterm infants are immunised on time by chronological age.", errorType: "knowledge" },
        { text: "Long-term oral corticosteroids", why: "Not routine; systemic steroids carry significant harms.", errorType: "application" },
        { text: "Prophylactic regular salbutamol", why: "No preventive benefit.", errorType: "mechanism" },
        { text: "Stop oxygen during sleep to encourage weaning", why: "Saturations are lowest in sleep; hypoxia promotes pulmonary hypertension and poor growth.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Infection prevention, immunisation on schedule and avoiding smoke protect the limited respiratory reserve.",
      rule: "Protect the reserve through the first winters.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 3-month-old ex-preterm infant with established chronic lung disease has an increasing oxygen requirement over two weeks without fever or coryza. She has a loud second heart sound and an enlarging liver.",
      lead: "Which complication is most likely?",
      options: [
        { text: "Pulmonary hypertension with right heart strain", why: "Correct. A reduced vascular bed and chronic hypoxia raise pulmonary artery pressure." },
        { text: "Bronchiolitis", why: "Expected to give coryza, cough and wheeze with an acute onset.", errorType: "discrimination" },
        { text: "Respiratory distress syndrome", why: "A disease of the first days of life from surfactant deficiency.", errorType: "sequencing" },
        { text: "Pneumothorax", why: "Causes sudden deterioration with asymmetric chest signs, not a two-week course with hepatomegaly.", errorType: "reading" },
        { text: "Physiological anaemia of prematurity", why: "Does not explain the loud second sound and hepatomegaly.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "A creeping oxygen requirement with right heart signs should prompt echocardiography.",
      rule: "Rising oxygen need without infection: think pulmonary hypertension.",
    },
  },
  levels: {
    "Very preterm birth with structurally immature lungs": { beginner: "Born very early with unfinished lungs" },
    "Ventilator pressure and volume, oxygen and infection injure the lung": { beginner: "Breathing machines, oxygen and infection harm the lung" },
    "Persistent lung inflammation and disordered repair": { beginner: "The lung stays inflamed and heals badly" },
    "Arrested alveolar and blood vessel development": { beginner: "Fewer air sacs and blood vessels form" },
    "Oxygen need at 36 weeks' postmenstrual age; hyperinflated, streaky chest X-ray": { beginner: "Still needs oxygen near the due date" },
    "Fast breathing, recession and tiring with feeds": { beginner: "Fast, hard breathing and tiring feeds" },
    "Faltering growth": { beginner: "Slow weight gain" },
    "Pulmonary hypertension and right heart strain": { beginner: "High pressure in the lung arteries strains the heart" },
    "Severe viral chest infections and recurrent wheeze": { beginner: "Bad chest infections and wheeze" },
  },
  enquiry: {
    opening: "Corticosteroids calm the inflamed preterm lung and get babies off ventilators, yet their routine use was abandoned. The reason lies outside the lung.",
    questions: [
      {
        question: "If postnatal corticosteroids reduce chronic lung disease, why are they not given to every ventilated preterm baby?",
        status: "debated",
        answer: {
          beginner: "The medicine helps the lungs but may harm the developing brain, especially when given early or in large amounts. Doctors therefore keep it for babies whose lungs are in the most trouble.",
          student: "Systemic dexamethasone aids extubation and lowers rates of BPD, but early and high-dose courses have been associated with later cerebral palsy and other neurodevelopmental harm, as well as gut and metabolic adverse effects. Because BPD itself also worsens neurodevelopmental outcome, the balance depends on the baby's baseline risk of BPD: benefit is more likely to outweigh harm in infants at high risk who remain ventilator dependent after the first week or so.",
          advanced: "Which drug, dose, timing and route give lung benefit without neurological cost remains unsettled. Lower-dose, later dexamethasone, hydrocortisone and inhaled or intratracheal steroids have each been studied, without a regimen that is agreed to be both effective and safe for all.",
        },
        discriminate: "Long-term neurodevelopmental follow-up, stratified by each infant's predicted risk of BPD at the time of treatment, is what separates net benefit from net harm.",
        limits: "Neurodevelopmental outcomes take years to measure, many trials allowed open-label steroid use in the comparison group, and practice differs between units.",
        claims: ["PAED-BPD-010", "PAED-BPD-020"],
      },
    ],
  },
  sources: [S.ng124, S.ukGuidance, S.textbook],
  claims: [
    { id: "PAED-BPD-010", text: "Stages of fetal lung development, surfactant deficiency, injury from ventilation, oxygen and infection, inflammation and disordered repair, arrested alveolar and vascular development in modern bronchopulmonary dysplasia, clinical and radiological features, faltering growth, pulmonary hypertension, vulnerability to viral infection and later wheeze, and the balance of lung benefit and neurodevelopmental risk with postnatal corticosteroids. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PAED-BPD-001", text: "NICE NG124: risk factors for bronchopulmonary dysplasia (BPD) in babies born before 32 weeks include lower gestational age and birthweight, small for gestational age, male sex, admission temperature below 35 °C, invasive ventilation within 24 hours, sepsis, formula feeding, surfactant and treated PDA (the last two reflect severity); CPR at birth adds risk before 30 weeks. Use CPAP rather than invasive ventilation for stabilisation where appropriate; give surfactant to babies needing invasive ventilation, by a minimally invasive technique if not ventilated; nasal CPAP or high-flow for non-invasive support; volume-targeted synchronised ventilation if invasive ventilation is needed; no routine inhaled nitric oxide. Consider dexamethasone from 8 days of age for babies still ventilated, discussing benefits (less BPD) and harms with parents; not with NSAIDs; monitor blood pressure. Routine caffeine citrate for babies born at or before 30 weeks, started early (ideally before day 3); do not treat a PDA unless it causes a significant clinical problem.", source: "nice-ng124", locator: "Recommendations 1.1.1, 1.2.1 to 1.2.10, 1.3.1 to 1.3.9", review: "unreviewed" },
    { id: "PAED-BPD-020", text: "Definition by need for oxygen or respiratory support at 36 weeks' postmenstrual age; saturation monitoring, chest X-ray, blood gas, echocardiography and overnight oximetry; prevention with antenatal corticosteroids, surfactant, non-invasive support, volume-targeted ventilation and caffeine; oxygen saturation targets; nutrition; selective postnatal dexamethasone and diuretics; home oxygen and discharge planning; immunisation on schedule and RSV immunoprophylaxis; follow-up. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
