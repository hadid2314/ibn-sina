import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Bronchiolitis. Teaching draft, not clinically reviewed.
 * Fast pass 2026-12-17: written from general UK teaching; investigation and management not yet checked
 * against NICE or other UK guidance.
 */
export const bronchiolitis: TopicPage = {
  slug: "bronchiolitis",
  vignette: {
    text:
      "In December a 4-month-old boy is brought in on the third day of an illness that began with a runny nose. He now has a moist cough, is breathing fast with the skin pulling in under his ribs, and has taken about half his usual feeds today. On listening there are fine crackles and a high-pitched wheeze throughout both lungs. His temperature is 37.8 degrees Celsius and his oxygen saturation is 93% in air.",
    question: "Why does a cold in an infant end up as wheeze, crackles and poor feeding, when the same virus gives his older sister only a runny nose?",
    reveal:
      "A virus, most often respiratory syncytial virus, has reached his smallest airways. They are so narrow that a little swelling and mucus is enough to plug them, trapping air in some parts of the lung and collapsing others. Breathing becomes hard work and leaves little time or energy for feeding. Treatment is supportive: assess feeding, hydration and oxygen saturation, give oxygen or tube feeds if needed, and tell the parents the illness usually peaks between days 3 and 5.",
  },
  summary: {
    beginner:
      "Bronchiolitis is a chest infection of babies caused by a common winter virus. It starts like a cold, then the tiniest airways swell and fill with mucus, so the baby coughs, breathes fast, wheezes and struggles to feed. Most babies get better on their own within a couple of weeks. Some need hospital care for oxygen or help with feeding. No medicine shortens it.",
    student:
      "Bronchiolitis is a viral lower respiratory tract infection of children under 2 years, most common in the first year with a peak at 3 to 6 months, usually caused by respiratory syncytial virus (RSV) in winter. A coryzal prodrome of 1 to 3 days is followed by persistent cough, tachypnoea or chest recession, and wheeze or fine inspiratory crackles on auscultation; young infants may present with apnoea alone. Symptoms peak around days 3 to 5. Diagnosis is clinical. Management is supportive: oxygen for persistently low saturations, nasogastric or intravenous fluids when feeds are inadequate, and respiratory support if failing. Antibiotics, bronchodilators, corticosteroids and nebulised adrenaline are not used. Babies born preterm or with chronic lung disease, congenital heart disease, neuromuscular disease or immunodeficiency are at risk of severe disease.",
    advanced:
      "The simple picture of uniform small-airway narrowing breaks down at the bedside: obstruction is patchy, producing a mixture of hyperinflated, collapsed and normally aerated units, so hypoxaemia is mainly ventilation-perfusion mismatch and can be out of proportion to the work of breathing. Wheeze here comes from mucus, debris and oedema, not bronchial smooth muscle spasm, which is why bronchodilators fail. The boundary with viral-induced wheeze in older infants is clinical and imperfect, and whether severe RSV infection causes later recurrent wheeze or simply marks a susceptible airway is unsettled.",
  },
  normal: {
    beginner:
      "Air travels down branching tubes to tiny air sacs where oxygen enters the blood. In a baby the smallest tubes are only a fraction of a millimetre wide, and a carpet of tiny hairs sweeps mucus out of them.",
    student:
      "Bronchioles have no cartilage and are held open by lung recoil. Resistance to flow rises steeply as the radius falls (to the fourth power), so an infant's narrow bronchioles are easily obstructed. Infants also have a compliant chest wall, few collateral channels between alveoli, and rely on the diaphragm, so they tire and collapse lung units readily.",
    advanced:
      "Infants are preferential nasal breathers, so nasal obstruction alone raises the work of breathing and interferes with feeding. Their respiratory control is immature, which is why very young or preterm infants may respond to RSV with apnoea before any distress is seen.",
  },
  keyPoints: [
    "Under 2 years, usually under 1: coryza, then cough, fast breathing, wheeze and fine crackles.",
    "Clinical diagnosis; no routine chest X-ray, bloods or antibiotics.",
    "Worst around days 3 to 5; cough can last about 3 weeks.",
    "Admit for apnoea, low saturations, poor feeding, dehydration or severe distress.",
    "Supportive care only: oxygen, fluids, respiratory support.",
    "Lower the threshold for admission in preterm babies and those with heart, lung or neuromuscular disease.",
  ],
  mechanism: [
    {
      id: "rsv",
      kind: "trigger",
      label: "RSV infection in an infant in winter",
      why: {
        beginner: "A very common winter virus spreads by droplets and touch. Almost every child meets it by the age of two.",
        student: "RSV causes most cases; rhinovirus, human metapneumovirus, adenovirus and parainfluenza cause the rest. Risk of severe disease: age under 3 months, prematurity, chronic lung disease, congenital heart disease, neuromuscular disease, immunodeficiency, tobacco smoke exposure.",
      },
      claims: ["PAED-BRO-010"],
    },
    {
      id: "epithelium",
      kind: "process",
      label: "Virus spreads to the bronchioles and kills epithelial cells",
      from: [{ id: "rsv", verb: "descends and", type: "causes" }],
      why: {
        beginner: "After a few days in the nose the virus travels down to the smallest airways and damages their lining.",
        student: "Infection spreads cell to cell from the nasopharynx; ciliated epithelium necrosis and sloughing, with lymphocytic infiltrate and submucosal oedema.",
      },
      claims: ["PAED-BRO-010"],
    },
    {
      id: "plugging",
      kind: "process",
      label: "Oedema, mucus and cell debris plug the small airways",
      from: [{ id: "epithelium", verb: "leads to", type: "causes" }],
      predict: "Some bronchioles are partly blocked and act as one-way valves; others are fully blocked. What happens to the lung beyond each?",
      why: {
        beginner: "Swelling, sticky mucus and dead cells clog tubes that were already tiny.",
        student: "Increased mucus, impaired ciliary clearance and debris obstruct narrow bronchioles. Smooth muscle spasm plays little part.",
      },
      claims: ["PAED-BRO-010"],
    },
    {
      id: "trapping",
      kind: "process",
      label: "Air trapping, patchy collapse and ventilation-perfusion mismatch",
      from: [{ id: "plugging", verb: "causes", type: "causes" }],
      why: {
        beginner: "Air gets in past a partial blockage but cannot get out, so some lung over-inflates; fully blocked parts collapse. Blood passing these areas picks up less oxygen.",
        student: "Partial obstruction gives hyperinflation; complete obstruction gives absorption atelectasis. Perfusion of poorly ventilated units causes hypoxaemia; carbon dioxide rises late, when the infant tires.",
      },
      claims: ["PAED-BRO-010"],
    },
    {
      id: "work",
      kind: "symptom",
      label: "Cough, fast breathing, recession and poor feeding",
      from: [{ id: "trapping", verb: "raises the work of breathing, seen as", type: "causes" }],
      why: {
        beginner: "The baby breathes fast and hard, and cannot suck, swallow and breathe at the same time.",
        student: "Tachypnoea, subcostal and intercostal recession, nasal flaring and grunting. Feeding falls because of breathlessness and a blocked nose.",
      },
      claims: ["PAED-BRO-010"],
    },
    {
      id: "chest",
      kind: "sign",
      label: "Fine inspiratory crackles and high-pitched wheeze",
      from: [{ id: "plugging", verb: "is heard as", type: "reveals" }],
      why: {
        beginner: "Through a stethoscope the narrowed, sticky airways whistle and crackle.",
        student: "Widespread fine end-inspiratory crackles and expiratory wheeze; the chest may be hyperinflated with a displaced liver edge.",
      },
      claims: ["PAED-BRO-010"],
    },
    {
      id: "sats",
      kind: "lab",
      label: "Low oxygen saturation on pulse oximetry",
      from: [{ id: "trapping", verb: "is measured as", type: "reveals" }],
      why: {
        beginner: "A clip on the foot or hand shows how much oxygen the blood is carrying.",
        student: "Pulse oximetry is the key measurement. A capillary blood gas is reserved for severe or worsening distress, where a rising carbon dioxide signals exhaustion.",
      },
      claims: ["PAED-BRO-010"],
    },
    {
      id: "dehydration",
      kind: "complication",
      label: "Dehydration from inadequate feeding",
      from: [{ id: "work", verb: "if prolonged leads to", type: "risk" }],
      why: {
        beginner: "A baby who cannot feed and is breathing fast loses more fluid than he takes in.",
        student: "Reduced intake plus increased insensible losses; fewer wet nappies is a practical marker.",
      },
      claims: ["PAED-BRO-010"],
    },
    {
      id: "failure",
      kind: "complication",
      label: "Apnoea and respiratory failure",
      from: [
        { id: "trapping", verb: "with fatigue progresses to", type: "risk" },
        { id: "rsv", verb: "in young infants can directly cause", type: "risk" },
      ],
      why: {
        beginner: "A tired baby may breathe less well or pause in breathing. Very young babies can stop breathing briefly even before they look unwell.",
        student: "Exhaustion gives a falling respiratory rate, rising carbon dioxide and apnoea. Apnoea may be the first sign in infants under about 6 weeks and in those born preterm.",
      },
      claims: ["PAED-BRO-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Respiratory syncytial virus", "Rhinovirus", "Human metapneumovirus", "Adenovirus", "Parainfluenza"] },
    { label: "Risk of severe disease", items: ["Age under 3 months", "Prematurity", "Chronic lung disease", "Congenital heart disease", "Neuromuscular disease", "Immunodeficiency"] },
    { label: "Differentials", items: ["Viral-induced wheeze", "Pneumonia", "Heart failure", "Pertussis", "Gastro-oesophageal reflux with aspiration", "Inhaled foreign body"] },
    { label: "Supportive care", items: ["Oxygen", "Nasogastric feeds", "Intravenous fluids", "High-flow oxygen or CPAP", "Upper airway suction if needed"] },
    { label: "Not helpful", items: ["Antibiotics", "Salbutamol", "Ipratropium", "Corticosteroids", "Nebulised adrenaline", "Montelukast"] },
    { label: "Prevention", items: ["Hand hygiene", "Avoiding tobacco smoke", "RSV monoclonal antibody for high-risk infants", "Maternal RSV vaccination"] },
  ],
  presentation: {
    symptoms: [
      { text: "Runny nose for 1 to 3 days, then a persistent cough", node: "work", presents: ["cough"], claims: ["PAED-BRO-010"] },
      { text: "Fast or laboured breathing, noisy breathing", node: "work", presents: ["breathlessness", "wheeze"] },
      { text: "Taking less milk, fewer wet nappies", node: "dehydration", presents: ["infant-feeding-problems", "dehydration"] },
      { text: "Mild fever (a high fever suggests another diagnosis)", node: "epithelium", presents: ["fever"] },
      { text: "Pauses in breathing, especially in very young or preterm infants", node: "failure", presents: ["the-sick-child"] },
    ],
    signs: [
      { text: "Tachypnoea, subcostal and intercostal recession, nasal flaring", node: "work", presents: ["breathlessness"] },
      { text: "Widespread fine inspiratory crackles and expiratory wheeze", node: "chest", presents: ["wheeze"] },
      { text: "Hyperinflated chest", node: "trapping" },
      { text: "Grunting, central cyanosis, exhaustion: impending respiratory failure", node: "failure", presents: ["cyanosis"] },
    ],
    labs: [
      { text: "Reduced oxygen saturation in air", node: "sats" },
      { text: "Rising carbon dioxide on capillary gas in severe disease", node: "failure" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment: age, day of illness, feeding, wet nappies, respiratory rate, work of breathing, apnoea",
        shows: {
          beginner: "The story and examination make the diagnosis. The questions about feeding and breathing decide whether the baby can go home.",
          student: "Diagnosis is clinical: coryzal prodrome then cough with tachypnoea or recession and wheeze or crackles in a child under 2. Feeding is commonly judged against the baby's usual volume; an intake of roughly half to three-quarters of normal or less is a reason to consider admission.",
        },
        node: "work",
        claims: ["PAED-BRO-001"],
      },
      { test: "Pulse oximetry in every child", shows: "Consider referral below 92% in air; admit and give oxygen if persistently below 90% from 6 weeks of age, or below 92% under 6 weeks or with an underlying condition.", node: "sats", claims: ["PAED-BRO-001"] },
    ],
    confirmatory: [
      { test: "Nasopharyngeal sample for respiratory viruses (hospital)", shows: "Identifies RSV for cohorting on the ward; it does not change treatment and is not needed to make the diagnosis.", node: "rsv", claims: ["PAED-BRO-020"] },
      { test: "Capillary blood gas (not routine) when distress is severe and worsening on more than 50% oxygen, or respiratory failure is suspected", shows: "Rising carbon dioxide indicates exhaustion and the need for respiratory support.", node: "failure", claims: ["PAED-BRO-001"] },
    ],
    definitive: [
      { test: "Chest X-ray only when intensive care is being considered", shows: "Hyperinflation and patchy collapse, which can be mistaken for pneumonia and lead to unnecessary antibiotics. Routine bloods and X-rays are not indicated.", node: "trapping", claims: ["PAED-BRO-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Emergency (999) referral for apnoea, central cyanosis, severe distress (grunting, marked recession, respiratory rate over 70) or a child who looks seriously unwell; consider referral for a rate over 60, intake 50 to 75% of usual, dehydration or saturation persistently below 92%, weighing risk factors (prematurity under 32 weeks, age under 3 months, chronic lung or significant heart disease, neuromuscular disease, immunodeficiency)", claims: ["PAED-BRO-001"] },
      { action: "Oxygen for saturation persistently below 90% (below 92% under 6 weeks or with an underlying condition); upper airway suction only if secretions cause distress or feeding difficulty, or with apnoea; no routine chest physiotherapy", claims: ["PAED-BRO-001"] },
    ],
    firstLine: [
      { action: "Most infants are managed at home: small frequent feeds, no smoking in the home, and clear safety-net advice (worsening work of breathing, apnoea or cyanosis, intake 50 to 75% of normal, no wet nappy for 12 hours, exhaustion)", claims: ["PAED-BRO-001"] },
      { action: "In hospital, fluids by nasogastric or orogastric tube if oral intake is inadequate; intravenous isotonic fluids if tube feeds are not tolerated or respiratory failure is impending", claims: ["PAED-BRO-001"] },
      { action: "Do not give antibiotics, hypertonic saline, salbutamol, ipratropium, corticosteroids, nebulised adrenaline or montelukast", claims: ["PAED-BRO-001"] },
    ],
    definitive: [
      { action: "There is no antiviral cure: support until the infection resolves; discharge when clinically stable, feeding adequately and saturation has stayed above 90% in air (above 92% under 6 weeks or with an underlying condition) for 4 hours including sleep", claims: ["PAED-BRO-001"] },
      { action: "Prevention: passive immunisation with an RSV monoclonal antibody for high-risk infants and RSV vaccination in pregnancy, as set out in the UK immunisation programme", claims: ["PAED-BRO-020"] },
    ],
    escalation: [
      { action: "Impending respiratory failure (exhaustion, recurrent apnoea, failure to maintain saturations despite oxygen): consider continuous positive airway pressure (CPAP), high-flow oxygen as local practice, and discuss with paediatric intensive care", claims: ["PAED-BRO-001", "PAED-BRO-020"] },
    ],
  },
  reasoning: [
    { answer: "An infant's bronchioles are tiny, unsupported by cartilage and cleared by cilia; airflow resistance rises steeply as they narrow." },
    { answer: "A virus, usually RSV, destroys bronchiolar epithelium; oedema, mucus and debris plug the airways." },
    { answer: "Air trapping and patchy collapse cause mismatch and hypoxaemia; the work of breathing rises and feeding fails." },
    { answer: "A baby under 1 year in winter with coryza, then cough, fast breathing, wheeze, fine crackles and reduced feeds, worst on days 3 to 5." },
    { answer: "Viral-induced wheeze (older, wheeze without crackles), pneumonia (high fever, focal crackles), heart failure, pertussis, aspiration." },
    { answer: "Apnoea, cyanosis, grunting, exhaustion, low saturations, poor intake or dehydration need hospital care." },
    { answer: "The disease is self-limiting and nothing shortens it, so treatment supports oxygenation and hydration until it passes." },
    { answer: "Young age, prematurity, heart or lung disease, a struggling family or distance from help lower the threshold for admission; exhaustion moves care to respiratory support." },
  ],
  twist: {
    change: "The child is 20 months old, has had two previous wheezy episodes with colds, and has wheeze without crackles.",
    consequence: "This is viral-induced wheeze rather than bronchiolitis. Airway smooth muscle is contributing, so a trial of an inhaled bronchodilator through a spacer is reasonable.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why salbutamol does not help an infant with bronchiolitis.",
      prompt: "What is narrowing the airway?",
      keyPoints: ["Obstruction is by oedema, mucus and necrotic debris", "Little contribution from smooth muscle spasm", "Narrow infant bronchioles: small change in radius, large change in resistance", "So supportive care only"],
      model: "In bronchiolitis the bronchioles are blocked by swollen mucosa, mucus and sloughed epithelial cells, not by constricted smooth muscle. A beta-2 agonist relaxes smooth muscle and so has little to act on. Because resistance depends on the fourth power of the radius, even a small amount of debris greatly obstructs an infant's airway, and it clears only as the epithelium recovers.",
      rule: "Plugged, not constricted.",
    },
    q2: {
      kind: "recognition",
      stem: "A 3-week-old born at 35 weeks has had a runny nose for a day. Her mother saw her stop breathing for 15 seconds and go dusky. She now looks comfortable with a clear chest.",
      prompt: "What is the likely diagnosis and what should happen?",
      keyPoints: ["Apnoea can be the first sign in young or preterm infants", "RSV season and coryza", "A normal examination does not reassure", "Admit for monitoring"],
      model: "Apnoea in a very young, preterm infant with coryza suggests early bronchiolitis even without chest signs. She needs emergency hospital assessment and admission for observation with apnoea and saturation monitoring.",
      answerLabel: "Bronchiolitis presenting with apnoea; admit",
      rule: "Young infant, coryza, apnoea: admit.",
    },
    q3: {
      kind: "management",
      stem: "A 5-month-old on day 4 of bronchiolitis has moderate recession, saturations that stay low in air, and has taken a third of her usual feeds over 24 hours.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Admit for oxygen and nasogastric feeds", why: "Correct. Supportive care targets the two problems: hypoxaemia and inadequate intake." },
        { text: "Nebulised salbutamol and review in an hour", why: "Bronchodilators do not help because obstruction is not due to smooth muscle spasm.", errorType: "mechanism" },
        { text: "Oral prednisolone for 3 days", why: "Corticosteroids do not improve bronchiolitis.", errorType: "knowledge" },
        { text: "Oral amoxicillin and discharge", why: "The illness is viral, and she has criteria for admission.", errorType: "application" },
        { text: "Chest X-ray before deciding", why: "Not routine; it does not change supportive management and may prompt needless antibiotics.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Hypoxaemia and poor feeding are the main reasons for admission; both are treated directly.",
      rule: "Oxygen and fluids, nothing else.",
    },
    q4: {
      kind: "investigation",
      stem: "A previously well 7-month-old has 3 days of coryza and cough, mild recession, bilateral crackles and wheeze, normal saturations and is feeding well.",
      lead: "Which investigation is needed to make the diagnosis?",
      options: [
        { text: "None; the diagnosis is clinical", why: "Correct. History and examination are sufficient." },
        { text: "Chest X-ray", why: "Reserved for diagnostic doubt or when intensive care is being considered.", errorType: "application" },
        { text: "Full blood count and C-reactive protein", why: "Do not help to diagnose or manage bronchiolitis.", errorType: "knowledge" },
        { text: "Capillary blood gas", why: "Only for severe or worsening respiratory distress.", errorType: "threshold" },
        { text: "Blood culture", why: "There are no features of bacterial sepsis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Typical age, season, prodrome and chest findings make the diagnosis; measure saturations but do not investigate routinely.",
      rule: "Clinical diagnosis.",
    },
    q5: {
      kind: "discrimination",
      stem: "An 8-month-old has a temperature of 39.5 degrees Celsius, grunting, and coarse crackles confined to the right lower zone. There is no wheeze.",
      lead: "Which diagnosis is most likely?",
      options: [
        { text: "Bacterial pneumonia", why: "Correct. High fever with persistently focal crackles points away from bronchiolitis." },
        { text: "Bronchiolitis", why: "Fever is usually low grade and the signs are widespread with wheeze.", errorType: "discrimination" },
        { text: "Viral-induced wheeze", why: "There is no wheeze, and focal crackles are not expected.", errorType: "reading" },
        { text: "Croup", why: "Croup gives a barking cough and stridor from upper airway narrowing.", errorType: "knowledge" },
        { text: "Heart failure", why: "Would be suggested by sweating with feeds, a murmur and hepatomegaly, not a high fever with focal signs.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "A high fever and focal signs should make you reconsider bronchiolitis and think of pneumonia.",
      rule: "High fever, focal crackles: pneumonia.",
    },
  },
  levels: {
    "RSV infection in an infant in winter": { beginner: "A baby catches a winter cold virus" },
    "Virus spreads to the bronchioles and kills epithelial cells": { beginner: "The virus damages the smallest airways" },
    "Oedema, mucus and cell debris plug the small airways": { beginner: "Swelling and mucus clog the tiny tubes" },
    "Air trapping, patchy collapse and ventilation-perfusion mismatch": { beginner: "Some lung over-inflates, some collapses" },
    "Cough, fast breathing, recession and poor feeding": { beginner: "Cough, hard fast breathing, poor feeding" },
    "Fine inspiratory crackles and high-pitched wheeze": { beginner: "Crackles and whistling in the chest" },
    "Low oxygen saturation on pulse oximetry": { beginner: "Low oxygen reading" },
    "Dehydration from inadequate feeding": { beginner: "The baby dries out" },
    "Apnoea and respiratory failure": { beginner: "Pauses in breathing or tiring out" },
  },
  enquiry: {
    opening: "Infants admitted with severe bronchiolitis are more likely to wheeze repeatedly in later childhood. Whether the virus is the cause or the messenger is not agreed.",
    questions: [
      {
        question: "Does severe RSV bronchiolitis damage the airway and cause later wheeze, or does it reveal airways that were already vulnerable?",
        status: "debated",
        answer: {
          beginner: "Babies who had a bad bout often wheeze with later colds. It could be that the virus left its mark, or that their airways were smaller or more sensitive to begin with. Both may be partly true.",
          student: "Two explanations compete. In the causal view, infection during a period of rapid lung and immune development alters airway structure or immune responses. In the susceptibility view, infants with smaller airways or an atopic tendency both get worse bronchiolitis and wheeze later, with no causal link. The association is well established; the direction is not.",
          advanced: "Prevention studies are the natural test: if passive or maternal immunisation against RSV reduces later recurrent wheeze, causation is supported. Results so far have not given a consistent answer for longer-term outcomes, and the two mechanisms may apply to different children.",
        },
        discriminate: "Follow children who received effective RSV prevention in infancy: fewer wheezing illnesses in later childhood than comparable unprotected children would favour a causal role.",
        limits: "Observational cohorts cannot separate cause from shared susceptibility, wheeze is defined differently between studies, and follow-up after newer preventive products is still short.",
        claims: ["PAED-BRO-010"],
      },
    ],
  },
  sources: [S.ng9, S.ukGuidance, S.textbook],
  claims: [
    { id: "PAED-BRO-010", text: "Infant small airway anatomy and physiology, RSV and other causal viruses, epithelial necrosis with oedema and mucus plugging, air trapping, atelectasis and ventilation-perfusion mismatch, clinical features and time course, apnoea in young infants, risk factors for severe disease, distinction from viral-induced wheeze and pneumonia, why bronchodilators do not work, and the association with later wheeze. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PAED-BRO-001", text: "Diagnosis under 2 years after a 1 to 3 day coryzal prodrome with cough, tachypnoea or recession, and wheeze or crackles; pulse oximetry for every child; emergency and routine referral criteria and risk factors; admission saturation thresholds (below 90% from 6 weeks, below 92% under 6 weeks or with comorbidity); no routine bloods, X-ray or blood gas; no antibiotics, hypertonic saline, bronchodilators, steroids, adrenaline or montelukast; oxygen thresholds; CPAP for impending failure; suction rules; tube then intravenous isotonic fluids; discharge criteria; safety-net advice.", source: "nice-ng9", locator: "Recommendations 1.1.3, 1.1.8, 1.1.10, 1.2.1 to 1.2.3, 1.3.2, 1.3.6 to 1.3.8, 1.4.1 to 1.4.12, 1.5.1, 1.6.1", review: "unreviewed" },
    { id: "PAED-BRO-020", text: "Nasopharyngeal viral testing for cohorting; high-flow oxygen; RSV monoclonal antibody and maternal RSV vaccination in the UK immunisation programme. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
