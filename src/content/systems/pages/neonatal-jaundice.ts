import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Neonatal jaundice (physiological and pathological). Teaching draft, not clinically reviewed.
 * Investigation and management are from general UK teaching and have not been checked against NICE.
 */
export const neonatalJaundice: TopicPage = {
  slug: "neonatal-jaundice",
  vignette: {
    text:
      "A baby boy born at term is 18 hours old. The midwife notices that his face and chest look yellow. His mother's blood group is O rhesus positive. He is feeding, but is sleepier than he was this morning.",
    question: "Why does the age of this baby in hours matter more than how yellow he looks?",
    reveal:
      "Jaundice in the first 24 hours of life is pathological until proven otherwise, most often haemolysis (here ABO incompatibility is likely) or infection. He needs an urgent serum bilirubin plotted on an hour-specific treatment chart, a blood group and direct antiglobulin test, and phototherapy started without delay if he is at or above the line. Ordinary physiological jaundice does not appear until the second or third day.",
  },
  summary: {
    beginner:
      "Many newborn babies turn a little yellow in the first week. Their bodies are clearing old red blood cells faster than a young liver can process the yellow pigment (bilirubin) that this releases. It usually settles on its own. Yellowness on the first day, very high levels, or yellowness that lasts beyond two weeks needs tests, because very high levels can harm the brain and a few babies have a blocked bile duct.",
    student:
      "Physiological jaundice appears on day 2 to 3, peaks around day 3 to 5 and clears by 14 days in term babies (21 days in preterm babies). It is unconjugated. Pathological patterns: onset in the first 24 hours (haemolysis such as rhesus or ABO incompatibility, glucose-6-phosphate dehydrogenase (G6PD) deficiency, hereditary spherocytosis; sepsis), a level at or above the treatment line, or prolonged jaundice. Prolonged jaundice needs a split bilirubin: a raised conjugated fraction with pale stools and dark urine suggests biliary atresia. Measure bilirubin (transcutaneous or serum), plot it against age in hours on a gestation-specific chart, and treat with phototherapy or exchange transfusion. The danger of unconjugated bilirubin is kernicterus.",
    advanced:
      "The treatment line is a proxy. Injury depends on free (albumin-unbound) bilirubin reaching the brain, so prematurity, acidosis, hypoalbuminaemia, sepsis and displacing drugs lower the level at which harm occurs, which is why thresholds fall with gestation. Total serum bilirubin also says nothing about the rate of rise; a rapidly rising level in haemolysis is treated more aggressively than the same number on a plateau.",
  },
  normal: {
    beginner:
      "Old red blood cells are broken down every day. The yellow pigment left over is carried to the liver, changed into a form that dissolves in water, and passed out in the stool.",
    student:
      "Haem is broken down to unconjugated bilirubin, carried on albumin, taken up by hepatocytes and conjugated by UDP-glucuronosyltransferase (UGT1A1). Conjugated bilirubin is excreted in bile. Before birth the placenta clears unconjugated bilirubin for the fetus.",
    advanced:
      "In the newborn gut, beta-glucuronidase deconjugates bilirubin and the sterile, slow-moving bowel reabsorbs it (enterohepatic circulation), so poor feeding and delayed passage of meconium raise the load on the liver.",
  },
  keyPoints: [
    "Jaundice in the first 24 hours is pathological: measure serum bilirubin urgently and look for haemolysis and sepsis.",
    "Physiological jaundice: day 2 to 3 onset, well baby, gone by 14 days (term) or 21 days (preterm).",
    "Plot bilirubin against age in hours on a gestation-specific chart; do not judge by eye.",
    "Prolonged jaundice needs a conjugated bilirubin: pale stools and dark urine mean biliary atresia until excluded.",
    "Kernicterus is preventable: phototherapy first, exchange transfusion if very high or rising fast.",
  ],
  mechanism: [
    {
      id: "load",
      kind: "trigger",
      label: "High red cell turnover and an immature liver after birth",
      why: {
        beginner: "A newborn has extra red blood cells that do not last long, and the placenta is no longer clearing the pigment.",
        student: "High haematocrit, shorter fetal red cell lifespan, low UGT1A1 activity and increased enterohepatic circulation.",
      },
      claims: ["PAED-NJ-010"],
    },
    {
      id: "unconj",
      kind: "process",
      label: "Unconjugated bilirubin accumulates",
      from: [{ id: "load", verb: "outpaces conjugation, so", type: "causes" }],
      why: {
        beginner: "The liver cannot keep up, so the yellow pigment builds up in the blood.",
        student: "Production exceeds hepatic conjugation for the first few days; the fraction is unconjugated and lipid soluble.",
      },
      claims: ["PAED-NJ-010"],
    },
    {
      id: "extra",
      kind: "process",
      label: "Haemolysis, sepsis or bruising adds to the load",
      from: [{ id: "load", verb: "is worsened by", type: "worsens" }],
      why: {
        beginner: "If red cells are being destroyed quickly, or the baby is unwell, far more pigment is made.",
        student: "Rhesus and ABO incompatibility, G6PD deficiency, spherocytosis, cephalhaematoma, polycythaemia and infection; these cause early or rapidly rising jaundice.",
      },
      claims: ["PAED-NJ-010"],
    },
    {
      id: "yellow",
      kind: "sign",
      label: "Yellow skin and sclerae",
      from: [
        { id: "unconj", verb: "deposits in skin, seen as", type: "causes" },
        { id: "extra", verb: "brings forward to the first 24 hours", type: "causes" },
      ],
      why: {
        beginner: "The pigment stains the skin and the whites of the eyes, starting at the head.",
        student: "Spreads from head to toe as the level rises, but visual estimation is unreliable, especially in darker skin; check sclerae and gums in natural light.",
      },
      claims: ["PAED-NJ-010"],
    },
    {
      id: "level",
      kind: "lab",
      label: "Bilirubin at or above the treatment line for age in hours",
      from: [{ id: "unconj", verb: "is measured as", type: "reveals" }],
      why: {
        beginner: "A skin meter or blood test gives a number that is plotted on a chart for the baby's exact age.",
        student: "Total serum bilirubin plotted on a gestation-specific chart with phototherapy and exchange transfusion lines; the same number means different things at 20 and 90 hours.",
      },
      claims: ["PAED-NJ-001"],
    },
    {
      id: "brain",
      kind: "process",
      label: "Free bilirubin crosses the blood-brain barrier",
      from: [{ id: "unconj", verb: "when albumin binding is exceeded", type: "risk" }],
      predict: "Unconjugated bilirubin dissolves in fat, not water. Which organ is most at risk when the level is very high?",
      why: {
        beginner: "At very high levels the pigment gets into the brain.",
        student: "Unbound, lipid-soluble bilirubin enters neurones; prematurity, acidosis, sepsis and low albumin increase entry.",
      },
      claims: ["PAED-NJ-010"],
    },
    {
      id: "kern",
      kind: "complication",
      label: "Kernicterus",
      from: [{ id: "brain", verb: "deposits in the basal ganglia, causing", type: "causes" }],
      why: {
        beginner: "The pigment damages deep parts of the brain. This can cause lasting movement problems and deafness.",
        student: "Acute bilirubin encephalopathy (lethargy, poor feeding, high-pitched cry, hypertonia, opisthotonus, seizures) then dyskinetic cerebral palsy, sensorineural deafness and gaze palsy.",
      },
      claims: ["PAED-NJ-010"],
    },
    {
      id: "chole",
      kind: "process",
      label: "Prolonged jaundice with blocked bile flow",
      from: [{ id: "yellow", verb: "lasting beyond 14 days may reveal", type: "reveals" }],
      why: {
        beginner: "In a few babies the tubes that carry bile out of the liver are blocked, so processed pigment backs up into the blood.",
        student: "Conjugated hyperbilirubinaemia: biliary atresia, neonatal hepatitis, alpha-1 antitrypsin deficiency, infection. Most prolonged jaundice is unconjugated and benign (breast milk jaundice), but hypothyroidism and urinary tract infection must be excluded.",
      },
      claims: ["PAED-NJ-010"],
    },
    {
      id: "stool",
      kind: "sign",
      label: "Pale stools and dark urine",
      from: [{ id: "chole", verb: "keeps bile out of the gut, giving", type: "causes" }],
      why: {
        beginner: "No bile reaches the gut, so stools are pale. The pigment leaves in the urine instead, which turns dark.",
        student: "Conjugated bilirubin is water soluble and filtered by the kidney. Untreated biliary atresia progresses to cirrhosis within months.",
      },
      claims: ["PAED-NJ-010"],
    },
  ],
  mindMap: [
    { label: "First 24 hours", items: ["Rhesus disease", "ABO incompatibility", "G6PD deficiency", "Hereditary spherocytosis", "Sepsis and congenital infection"] },
    { label: "Day 2 to 14", items: ["Physiological", "Breastfeeding with poor intake", "Bruising and cephalhaematoma", "Polycythaemia", "Infection"] },
    { label: "Prolonged, unconjugated", items: ["Breast milk jaundice", "Hypothyroidism", "Urinary tract infection", "Ongoing haemolysis", "Gilbert and Crigler-Najjar syndromes"] },
    { label: "Prolonged, conjugated", items: ["Biliary atresia", "Neonatal hepatitis", "Alpha-1 antitrypsin deficiency", "Choledochal cyst", "Parenteral nutrition"] },
    { label: "Treatment", items: ["Feeding support", "Phototherapy", "Exchange transfusion", "Intravenous immunoglobulin in immune haemolysis", "Kasai operation"] },
  ],
  presentation: {
    symptoms: [
      { text: "Yellow skin noticed by parents or the midwife, with age in hours at onset", node: "yellow", presents: ["jaundice"], claims: ["PAED-NJ-010"] },
      { text: "Poor feeding, sleepiness or fewer wet nappies", node: "extra", presents: ["infant-feeding-problems", "dehydration"] },
      { text: "Pale, chalky stools and dark urine that stains the nappy", node: "stool", presents: ["stool-colour-change"], claims: ["PAED-NJ-010"] },
      { text: "Lethargy, high-pitched cry or arching: bilirubin encephalopathy", node: "kern", presents: ["the-sick-child"] },
    ],
    signs: [
      { text: "Yellow sclerae, gums and blanched skin", node: "yellow" },
      { text: "Pallor, hepatosplenomegaly or bruising suggesting haemolysis or blood collection", node: "extra", presents: ["pallor-of-the-skin-and-conjunctiva"] },
      { text: "Excess weight loss or signs of dehydration", node: "load", presents: ["weight-loss"] },
      { text: "Abnormal tone, opisthotonus or seizures", node: "kern", presents: ["fits-seizures"] },
    ],
    labs: [
      { text: "Raised total bilirubin plotted against age in hours", node: "level", claims: ["PAED-NJ-001"] },
      { text: "Positive direct antiglobulin test, falling haemoglobin, reticulocytosis", node: "extra" },
      { text: "Conjugated bilirubin above 25 micromol/L in prolonged jaundice", node: "chole", claims: ["PAED-NJ-001"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Bilirubin measurement: transcutaneous meter, or serum if under 24 hours old, under 35 weeks or a meter reading above 250 micromol/L",
        shows: {
          beginner: "A number to plot on the chart. Looking alone is not reliable.",
          student: "Serum bilirubin is needed in the first 24 hours, under 35 weeks of gestation and when the transcutaneous reading is above 250 micromol/L; plot on the gestation-specific threshold chart and repeat to see the rate of rise.",
        },
        node: "level",
        claims: ["PAED-NJ-001"],
      },
      { test: "Assessment of feeding, weight, hydration and signs of infection", shows: "Poor intake and sepsis as contributors.", node: "extra", claims: ["PAED-NJ-020"] },
    ],
    confirmatory: [
      {
        test: "Blood group of mother and baby, direct antiglobulin test, full blood count and film, G6PD where relevant",
        shows: "Immune or non-immune haemolysis as the cause of early or significant jaundice.",
        node: "extra",
        claims: ["PAED-NJ-001", "PAED-NJ-020"],
      },
      { test: "Infection screen when the baby is unwell (blood, urine and other cultures as indicated)", shows: "Sepsis or urinary tract infection.", node: "extra", claims: ["PAED-NJ-001"] },
    ],
    definitive: [
      {
        test: "Prolonged jaundice screen: conjugated (split) bilirubin, stool and urine colour, full blood count, blood group, urine culture, thyroid screening result",
        shows: {
          beginner: "Whether the pigment is the processed kind, which points to a liver or bile duct problem.",
          student: "A raised conjugated fraction needs urgent referral to a paediatric liver unit; ultrasound and further tests look for biliary atresia.",
        },
        node: "chole",
        claims: ["PAED-NJ-001", "PAED-NJ-020"],
      },
    ],
  },
  management: {
    immediate: [
      { action: "Jaundice in the first 24 hours: urgent serum bilirubin (within about 2 hours) and medical review; start phototherapy if at or above the line while looking for haemolysis and sepsis", claims: ["PAED-NJ-001"] },
      { action: "Signs of bilirubin encephalopathy or a level at the exchange line: emergency; intensify phototherapy and prepare for exchange transfusion", claims: ["PAED-NJ-001"] },
    ],
    firstLine: [
      { action: "Below the treatment line: support feeding (breastfeeding support, not routine stopping), reassure and recheck as the chart indicates", claims: ["PAED-NJ-001"] },
      { action: "At or above the phototherapy line: phototherapy with eye protection, monitoring of temperature and hydration, continued feeding, and repeat bilirubin to confirm it is falling; check for rebound after stopping", claims: ["PAED-NJ-001"] },
    ],
    definitive: [
      { action: "Treat the cause: antibiotics for sepsis, management of haemolytic disease, levothyroxine for hypothyroidism", claims: ["PAED-NJ-001", "PAED-NJ-020"] },
      { action: "Biliary atresia: early Kasai portoenterostomy at a specialist centre (results are better the earlier it is done); liver transplantation if it fails", claims: ["PAED-NJ-020"] },
    ],
    escalation: [
      { action: "Exchange transfusion for a level at the exchange line, a rapid rise despite intensive phototherapy, or encephalopathy; intravenous immunoglobulin may be used alongside phototherapy in immune haemolysis with a rapidly rising level", claims: ["PAED-NJ-001"] },
    ],
  },
  reasoning: [
    { answer: "Haem is broken down to unconjugated bilirubin, conjugated in the liver and excreted in bile; before birth the placenta does the clearing." },
    { answer: "After birth a large red cell load meets an immature conjugating enzyme, so unconjugated bilirubin rises for a few days. Haemolysis or sepsis makes it rise early and fast; blocked bile flow raises the conjugated fraction." },
    { answer: "Very high unconjugated bilirubin enters the brain and causes kernicterus. Unrecognised biliary atresia causes cirrhosis." },
    { answer: "A yellow baby. The timing sorts the cause: under 24 hours, day 2 to 14, or beyond 14 days (21 if preterm)." },
    { answer: "Physiological jaundice, haemolysis (rhesus, ABO, G6PD deficiency, spherocytosis), sepsis, bruising, breast milk jaundice, hypothyroidism, urinary tract infection, biliary atresia." },
    { answer: "Onset in the first 24 hours, an unwell or drowsy baby, a level near the exchange line, a rapid rise, pale stools with dark urine, and any jaundice lasting beyond 14 days." },
    { answer: "Measure, plot, and treat by the chart: feeding support below the line, phototherapy above it, exchange transfusion at the top line, while finding and treating the cause." },
    { answer: "Lower gestation and illness lower the thresholds. A raised conjugated fraction changes the question from the brain to the liver and needs urgent specialist referral." },
  ],
  twist: {
    change: "The same baby is instead first noticed to be yellow at three weeks of age. He is thriving, but his stools have been putty-coloured for a week and his urine is dark.",
    consequence:
      "This is prolonged jaundice with features of cholestasis. Phototherapy is not the answer: he needs a conjugated bilirubin the same day and urgent referral to exclude biliary atresia, because the outcome of surgery depends on age at operation.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why most healthy term babies become jaundiced on day 2 to 3 and not on day 1.",
      prompt: "Think about production, conjugation and what the placenta used to do.",
      keyPoints: ["High red cell mass with a short lifespan", "Low UGT1A1 activity at birth", "Increased enterohepatic circulation", "Placental clearance stops at birth, so the level takes days to climb"],
      model:
        "Before birth the placenta removes unconjugated bilirubin. After birth the baby must conjugate it, but enzyme activity is low while production is high from a large, short-lived red cell mass and gut reabsorption. The level climbs gradually and becomes visible after a day or two, then falls as the enzyme matures. Visible jaundice on day 1 means production is abnormally high, usually haemolysis.",
      rule: "Day 1 jaundice is haemolysis or sepsis until proven otherwise.",
    },
    q2: {
      kind: "recognition",
      stem: "A breastfed term baby is still jaundiced at 16 days. She is feeding and gaining weight. Her mother says the stools have become pale grey.",
      prompt: "What must be excluded and which test comes first?",
      keyPoints: ["Prolonged jaundice (beyond 14 days at term)", "Pale stools and dark urine suggest cholestasis", "Conjugated bilirubin first", "Urgent referral for suspected biliary atresia"],
      model:
        "Biliary atresia. Measure a split bilirubin: a raised conjugated fraction with pale stools needs urgent referral to a paediatric liver unit. Do not attribute it to breast milk jaundice without checking.",
      answerLabel: "Biliary atresia",
      rule: "Prolonged jaundice plus pale stools: check the conjugated fraction today.",
    },
    q3: {
      kind: "investigation",
      stem: "A midwife notices that a term baby looks jaundiced at 14 hours of age. He is feeding well.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent serum bilirubin and medical review", why: "Correct. Jaundice before 24 hours is pathological and visual assessment is unreliable." },
        { text: "Transcutaneous bilirubin at the next routine check", why: "A skin meter is not used in the first 24 hours, and this cannot wait.", errorType: "threshold" },
        { text: "Reassure and review on day 3", why: "This is the plan for a well baby with later-onset jaundice below the line.", errorType: "discrimination" },
        { text: "Advise the mother to stop breastfeeding", why: "Breastfeeding is supported, not stopped, and it does not explain day 1 jaundice.", errorType: "knowledge" },
        { text: "Arrange a liver ultrasound", why: "This belongs to the work-up of conjugated, prolonged jaundice.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Early jaundice needs a serum level plotted against age in hours, and a search for haemolysis and infection.",
      rule: "Under 24 hours: serum bilirubin now.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A term baby aged 60 hours has a serum bilirubin just above the phototherapy line on the chart. He is well and the direct antiglobulin test is negative.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Start phototherapy, continue feeds and repeat the bilirubin", why: "Correct. Treat at the line and confirm the level is falling." },
        { text: "Exchange transfusion", why: "Reserved for the exchange line, a rapid rise despite phototherapy, or encephalopathy.", errorType: "threshold" },
        { text: "Place the cot in sunlight by the window", why: "Sunlight is not a safe or controlled treatment.", errorType: "knowledge" },
        { text: "Intravenous immunoglobulin", why: "Only considered in immune haemolysis with a rapidly rising level.", errorType: "application" },
        { text: "Repeat the level in 24 hours without treatment", why: "A level above the line is treated, not watched.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Phototherapy converts unconjugated bilirubin to water-soluble isomers that can be excreted without conjugation.",
      rule: "Above the line: lights on, keep feeding, recheck.",
    },
    q5: {
      kind: "discrimination",
      stem: "A well, breastfed term baby is jaundiced at 3 weeks. Stools are yellow and urine is pale. Total bilirubin is raised and the conjugated fraction is normal. Full blood count, thyroid screen and urine culture are normal.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Breast milk jaundice", why: "Correct. Prolonged, unconjugated, in a thriving breastfed baby with a normal screen." },
        { text: "Biliary atresia", why: "This gives a raised conjugated fraction with pale stools and dark urine.", errorType: "discrimination" },
        { text: "ABO incompatibility", why: "Presents in the first days with haemolysis, not at 3 weeks with a normal blood count.", errorType: "reading" },
        { text: "Congenital hypothyroidism", why: "A cause of prolonged unconjugated jaundice, but the thyroid screen is normal.", errorType: "reading" },
        { text: "Urinary tract infection", why: "Excluded here by a normal urine culture.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Breast milk jaundice is a diagnosis made after the prolonged jaundice screen is normal. Breastfeeding continues.",
      rule: "Benign only after the conjugated fraction is normal.",
    },
  },
  levels: {
    "High red cell turnover and an immature liver after birth": { beginner: "Lots of old red cells, and a liver still learning" },
    "Unconjugated bilirubin accumulates": { beginner: "Yellow pigment builds up in the blood" },
    "Haemolysis, sepsis or bruising adds to the load": { beginner: "Blood cell breakdown or illness adds more pigment" },
    "Yellow skin and sclerae": { beginner: "Yellow skin and eyes" },
    "Bilirubin at or above the treatment line for age in hours": { beginner: "The level is too high for the baby's age" },
    "Free bilirubin crosses the blood-brain barrier": { beginner: "Pigment gets into the brain" },
    "Kernicterus": { beginner: "Lasting brain damage" },
    "Prolonged jaundice with blocked bile flow": { beginner: "Yellow for weeks because bile cannot drain" },
    "Pale stools and dark urine": { beginner: "Pale poo and dark wee" },
  },
  enquiry: {
    opening: "Some thriving breastfed babies stay yellow for weeks with nothing wrong on any test, and nobody can yet say exactly why.",
    questions: [
      {
        question: "Why does breast milk keep some healthy babies jaundiced for weeks?",
        status: "debated",
        answer: {
          beginner: "Something about breast milk seems to slow the clearing of the pigment or helps the gut take it back up. It is harmless, and breastfeeding should carry on.",
          student: "Proposed explanations include beta-glucuronidase in milk increasing enterohepatic circulation, milk factors inhibiting conjugation, and inherited variation in UGT1A1 (as in Gilbert syndrome) making some babies susceptible. None fully explains the pattern.",
          advanced: "The condition is a diagnosis of exclusion and probably heterogeneous. It should be kept apart from early 'breastfeeding jaundice', which reflects low intake and dehydration and is a feeding problem, not a property of milk.",
        },
        discriminate: "If a UGT1A1 variant were the main factor, affected babies should carry it more often than unaffected breastfed siblings.",
        limits: "The diagnosis cannot be confirmed by a test; it rests on a normal prolonged jaundice screen and a thriving baby.",
        claims: ["PAED-NJ-010"],
      },
    ],
  },
  sources: [S.cg98, S.ukGuidance, S.textbook],
  claims: [
    { id: "PAED-NJ-010", text: "Bilirubin metabolism in the newborn, physiological jaundice and its timing, causes of early, later and prolonged jaundice, kernicterus, cholestasis and biliary atresia, and proposed mechanisms of breast milk jaundice. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PAED-NJ-001", text: "NICE CG98: higher risk if under 38 weeks, a sibling needed phototherapy, exclusive breastfeeding intended, or jaundice in the first 24 hours; do not rely on visual inspection to estimate bilirubin. Jaundice in the first 24 hours: serum bilirubin urgently (within 2 hours), then every 6 hours until below threshold and stable or falling. Serum measurement under 24 hours old or under 35 weeks; transcutaneous meter at 35 weeks or more and over 24 hours old, with serum if the reading is above 250 micromol/L. Plot against age in hours on the threshold graphs; do not subtract conjugated bilirubin. Phototherapy at or above the threshold (not below), with eye protection, supine, temperature and hydration monitoring; repeat bilirubin 4 to 6 hours after starting then every 6 to 12 hours; stop when 50 micromol/L below threshold and check for rebound 12 to 18 hours later. Encourage frequent breastfeeding with feeding support. Significant hyperbilirubinaemia: packed cell volume, mother and baby blood groups and DAT, with FBC, film, G6PD and cultures as indicated. Prolonged jaundice (over 14 days at 37 weeks or more, over 21 days if under 37 weeks): stool and urine colour, conjugated bilirubin, FBC, blood group and DAT; expert advice if conjugated bilirubin is above 25 micromol/L. IVIG 500 mg/kg as an adjunct in rhesus or ABO haemolysis rising more than 8.5 micromol/L per hour; double-volume exchange transfusion at the exchange threshold or with encephalopathy.", source: "nice-cg98", locator: "Recommendations 1.2.1, 1.2.6, 1.2.10, 1.2.11, 1.2.13, 1.2.15, 1.2.16, 1.3.2, 1.3.6, 1.4.3 to 1.4.6, 1.4.12, 1.4.13, 1.5.1, 1.6.1, 1.6.2, 1.7.1, 1.7.2, 1.8.1, 1.9.2", review: "unreviewed" },
    { id: "PAED-NJ-020", text: "Assessment of feeding, weight and hydration; urine culture and thyroid screening in prolonged jaundice; treatment of the cause (antibiotics, haemolytic disease, levothyroxine); early Kasai portoenterostomy for biliary atresia. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
