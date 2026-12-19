import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Infant feeding problems: how effective feeding depends on milk transfer, coordinated swallowing and a competent gut,
 * branching into breastfeeding and transfer difficulties, reflux, cow's milk protein allergy and obstruction, with
 * bilious vomiting as the emergency. Teaching draft, not clinically reviewed. Investigation and management points come
 * from general UK teaching and have not yet been checked against UK guidance.
 */
export const infantFeedingProblems: TopicPage = {
  slug: "infant-feeding-problems",
  vignette: {
    text:
      "A 5-week-old boy, his parents' first child, has been vomiting after feeds for four days. The vomit is milky, not green, and is so forceful it hits the floor. He seems hungry straight afterwards and wants to feed again. He has had fewer wet nappies today. He was born at term and has lost weight since his last check.",
    question: "What is the most likely cause of his vomiting, and what should happen first?",
    reveal:
      "Forceful (projectile), non-bilious vomiting after feeds in a hungry baby of a few weeks old suggests pyloric stenosis: thickening of the muscle at the outlet of the stomach that blocks milk from passing into the bowel. Losing stomach acid causes a hypochloraemic, hypokalaemic metabolic alkalosis and dehydration. He needs same-day hospital assessment: a blood gas and electrolytes, an abdominal ultrasound to confirm the thickened pylorus, and intravenous fluids to correct dehydration and the electrolyte disturbance before a surgical pyloromyotomy. Surgery is never the first step.",
  },
  summary: {
    beginner:
      "Feeding a new baby is often hard work, and many worries are normal. Many babies bring up small amounts of milk after feeds and are perfectly well. Problems include difficulty breastfeeding or with the baby's latch, milk coming back up (reflux), an allergy to cow's milk, and, less often, a blockage in the stomach or bowel. The key questions are: is the baby growing, are there plenty of wet nappies, and is the vomit ever green? Green vomit is an emergency.",
    student:
      "Infant feeding problems span: transfer problems (poor latch or positioning, low milk supply, tongue-tie, cleft palate, prematurity and neurological problems with suck-swallow-breathe coordination); overfeeding or underfeeding with formula; gastro-oesophageal reflux (effortless regurgitation in a thriving baby, very common, usually resolves by around one year) and reflux disease (with distress, feeding refusal or faltering growth); cow's milk protein allergy (vomiting, diarrhoea, eczema, blood in stools, faltering growth); and obstruction, including pyloric stenosis (projectile non-bilious vomiting in the first weeks, hypochloraemic hypokalaemic metabolic alkalosis) and malrotation with volvulus (bilious vomiting, a surgical emergency). Infection, particularly urinary tract infection, can present as poor feeding and vomiting. Assessment: feeding history, observe a feed, weight on the centile chart, nappies and hydration, examination.",
    advanced:
      "Regurgitation is common enough in healthy infants that treating it as disease risks harm: acid suppression has not shown consistent benefit for crying or regurgitation in otherwise well infants, and frequent formula changes can obscure the picture. The opposite error is attributing vomiting to reflux in a baby with obstruction, infection or raised intracranial pressure, which is why the colour of the vomit, its force, its timing and the baby's general state matter more than the volume. Breastfeeding problems are often solved by skilled observation rather than investigation.",
  },
  normal: {
    beginner: "A newborn baby sucks, swallows and breathes in rhythm, and the stomach empties milk into the bowel. Babies often bring up a little milk because the valve at the top of the stomach is still immature.",
    student:
      "Effective feeding needs a good latch or teat flow, coordinated suck-swallow-breathe (mature from late preterm), adequate milk supply and gastric emptying through a patent pylorus and normally rotated bowel. Transient lower oesophageal sphincter relaxation and a small, liquid-filled stomach make regurgitation common in early infancy.",
    advanced: "Normal weight loss in the first days is followed by regain to birth weight within the first couple of weeks; excessive or prolonged loss is an early marker of ineffective feeding.",
  },
  keyPoints: [
    "Is the baby growing, well hydrated and content? If so, regurgitation is usually normal.",
    "Green (bilious) vomiting is malrotation with volvulus until proven otherwise: emergency.",
    "Projectile non-bilious vomiting at a few weeks old: pyloric stenosis.",
    "Pyloric stenosis: correct fluids and electrolytes before surgery.",
    "Observe a feed: many breastfeeding problems are about latch and positioning.",
  ],
  mechanism: [
    {
      id: "feeding",
      kind: "trigger",
      label: "Feeding needs milk transfer, coordinated swallowing and a competent gut",
      why: {
        beginner: "The baby must get milk out, swallow it safely and keep it moving through the stomach into the bowel.",
        student: "A good latch and milk supply (or correct formula preparation), coordinated suck-swallow-breathe, an immature lower oesophageal sphincter that allows some regurgitation, gastric emptying through the pylorus, and a normally rotated bowel.",
      },
      claims: ["PDP-IFP-010"],
    },
    {
      id: "transfer",
      kind: "process",
      label: "Poor milk transfer: latch, supply, tongue-tie, cleft or weak suck",
      from: [{ id: "feeding", verb: "fails at the start when there is", type: "causes" }],
      why: {
        beginner: "The baby cannot get enough milk out, because of how they latch on, low milk supply, a tight tongue, a cleft palate or a weak suck.",
        student: "Poor positioning and attachment, low supply, ankyloglossia, cleft palate, prematurity, hypotonia or neurological disorders; also underfeeding from incorrect formula preparation.",
      },
      claims: ["PDP-IFP-010"],
    },
    {
      id: "reflux",
      kind: "process",
      label: "Gastro-oesophageal reflux from an immature sphincter",
      from: [{ id: "feeding", verb: "spills back when there is", type: "causes" }],
      why: {
        beginner: "Milk comes back up because the muscle at the top of the stomach is still immature. Most babies grow out of it.",
        student: "Transient lower oesophageal sphincter relaxations with a small, liquid-filled stomach; worse with overfeeding. Reflux disease when complicated by distress, feed refusal, faltering growth or aspiration.",
      },
      claims: ["PDP-IFP-010"],
    },
    {
      id: "allergy",
      kind: "process",
      label: "Cow's milk protein allergy",
      from: [{ id: "feeding", verb: "provokes an immune reaction in", type: "causes" }],
      why: {
        beginner: "The baby's immune system reacts to cow's milk protein in formula or, less often, passed through breast milk.",
        student: "IgE-mediated (rapid urticaria, angioedema, vomiting) or non-IgE-mediated (delayed vomiting, diarrhoea, blood or mucus in stools, eczema, reflux-like symptoms, faltering growth).",
      },
      claims: ["PDP-IFP-010"],
    },
    {
      id: "obstruction",
      kind: "process",
      label: "Gastric outlet or bowel obstruction",
      from: [{ id: "feeding", verb: "is blocked by", type: "causes" }],
      predict: "Why does pyloric stenosis cause an alkalosis rather than an acidosis?",
      why: {
        beginner: "Something blocks milk leaving the stomach or passing along the bowel, so it comes back up forcefully.",
        student: "Pyloric stenosis: hypertrophy of the pyloric muscle, typically presenting in the first weeks of life, more often in boys. Malrotation with volvulus and other intestinal obstruction cause bilious vomiting.",
      },
      claims: ["PDP-IFP-010"],
    },
    {
      id: "poorgain",
      kind: "sign",
      label: "Poor weight gain, few wet nappies, unsettled after feeds",
      from: [{ id: "transfer", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "A baby not getting enough milk has fewer wet and dirty nappies, is hungry or sleepy, and does not gain weight.",
        student: "Excessive early weight loss, slow regain of birth weight, reduced urine and stool output, jaundice, long or very frequent feeds, and maternal nipple pain or damage.",
      },
      claims: ["PDP-IFP-010", "PDP-IFP-020"],
    },
    {
      id: "possetting",
      kind: "symptom",
      label: "Effortless regurgitation in a thriving, content baby",
      from: [{ id: "reflux", verb: "usually shows as", type: "reveals" }],
      why: {
        beginner: "Milk dribbles or spills up after feeds, but the baby is happy and growing.",
        student: "Uncomplicated reflux: effortless, non-bilious, non-projectile regurgitation with normal growth; needs reassurance, not investigation.",
      },
      claims: ["PDP-IFP-010"],
    },
    {
      id: "alkalosis",
      kind: "lab",
      label: "Hypochloraemic hypokalaemic metabolic alkalosis; thickened pylorus on ultrasound",
      from: [{ id: "obstruction", verb: "in pyloric stenosis is revealed by", type: "reveals" }],
      why: {
        beginner: "Repeated vomiting of stomach acid upsets the body's salt and acid balance; a scan shows the thick muscle.",
        student: "Loss of gastric hydrochloric acid raises bicarbonate and lowers chloride; volume depletion drives renal sodium retention at the cost of potassium and hydrogen ion loss. Ultrasound shows a thickened, elongated pylorus; an olive-shaped mass may be felt during a test feed.",
      },
      claims: ["PDP-IFP-010", "PDP-IFP-020"],
    },
    {
      id: "volvulus",
      kind: "complication",
      label: "Bilious vomiting: malrotation with volvulus and bowel ischaemia",
      from: [{ id: "obstruction", verb: "at its most dangerous causes", type: "risk" }],
      why: {
        beginner: "Green vomit can mean the bowel has twisted and lost its blood supply, which needs emergency surgery.",
        student: "Midgut volvulus on a malrotated bowel obstructs and strangulates the small bowel; delay risks bowel necrosis, short bowel and death. Bilious vomiting in an infant needs emergency surgical assessment.",
      },
      claims: ["PDP-IFP-010", "PDP-IFP-020"],
    },
  ],
  mindMap: [
    { label: "Transfer and supply", items: ["Poor latch or positioning", "Low milk supply", "Tongue-tie", "Cleft palate", "Prematurity or hypotonia", "Incorrect formula preparation"] },
    { label: "Reflux", items: ["Uncomplicated regurgitation", "Gastro-oesophageal reflux disease", "Overfeeding"] },
    { label: "Allergy", items: ["Cow's milk protein allergy (IgE-mediated)", "Cow's milk protein allergy (non-IgE-mediated)"] },
    { label: "Obstruction", items: ["Pyloric stenosis", "Malrotation with volvulus", "Intestinal atresia", "Hirschsprung disease", "Incarcerated hernia"] },
    { label: "Other", items: ["Urinary tract infection or sepsis", "Raised intracranial pressure", "Metabolic disorder"] },
    { label: "Red flags", items: ["Bilious vomiting", "Projectile vomiting", "Blood in vomit or stool", "Faltering growth", "Dehydration", "Fever or lethargy", "Bulging fontanelle"] },
  ],
  presentation: {
    symptoms: [
      { text: "Long, frequent or painful feeds; baby sleepy or always hungry", node: "transfer" },
      { text: "Small effortless spills after feeds in a happy baby", node: "possetting" },
      { text: "Distress with feeds, back arching, feed refusal", node: "reflux", presents: ["crying-baby"] },
      { text: "Vomiting, diarrhoea, blood or mucus in stools, eczema", node: "allergy", presents: ["food-allergy-intolerance", "diarrhoea", "skin-rash-acute-and-chronic"] },
      { text: "Projectile milky vomiting, hungry afterwards", node: "obstruction", presents: ["vomiting"] },
      { text: "Green vomiting", node: "volvulus", presents: ["vomiting"], claims: ["PDP-IFP-020"] },
    ],
    signs: [
      { text: "Weight loss or crossing centiles downwards", node: "poorgain", presents: ["faltering-growth-failure-to-thrive-presentation"] },
      { text: "Dry mucous membranes, sunken fontanelle, few wet nappies", node: "poorgain", presents: ["dehydration"] },
      { text: "Tight lingual frenulum or cleft palate", node: "transfer", presents: ["congenital-abnormalities"] },
      { text: "Olive-shaped mass in the upper abdomen during a test feed", node: "alkalosis" },
      { text: "Abdominal distension and tenderness, unwell infant", node: "volvulus", presents: ["abdominal-distension", "the-sick-child"] },
    ],
    labs: [
      { text: "Low chloride, low potassium, raised bicarbonate on blood gas", node: "alkalosis", claims: ["PDP-IFP-020"] },
      { text: "Thickened pylorus on ultrasound", node: "alkalosis" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Feeding history, observation of a feed, weight on the centile chart, nappy count, hydration and examination",
        shows: {
          beginner: "How the baby feeds, whether they are getting enough, and whether anything on examination explains the problem.",
          student: "Breast or bottle, frequency, volume, latch and transfer, vomiting pattern and colour, stools, growth, hydration, mouth and palate, abdomen, fontanelle.",
        },
        node: "poorgain",
        claims: ["PDP-IFP-001", "PDP-IFP-020"],
      },
      { test: "Capillary blood gas and electrolytes in persistent or projectile vomiting", shows: "Hypochloraemic hypokalaemic metabolic alkalosis in pyloric stenosis; dehydration.", node: "alkalosis", claims: ["PDP-IFP-020"] },
    ],
    confirmatory: [
      { test: "Abdominal ultrasound for suspected pyloric stenosis", shows: "Thickened, elongated pyloric muscle.", node: "alkalosis", claims: ["PDP-IFP-020"] },
      { test: "Urine culture in an unwell or febrile infant who is vomiting", shows: "Urinary tract infection presenting as poor feeding.", node: "feeding", claims: ["PDP-IFP-020"] },
    ],
    definitive: [
      { test: "Urgent upper gastrointestinal contrast study for bilious vomiting, as directed by surgeons", shows: "Malrotation, with abnormal position of the duodenojejunal flexure, or volvulus.", node: "volvulus", claims: ["PDP-IFP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Bilious vomiting: stop feeds, insert a nasogastric tube, give intravenous fluids and refer immediately to paediatric surgeons", claims: ["PDP-IFP-020"] },
      { action: "Pyloric stenosis: correct dehydration and electrolytes with intravenous fluids before surgery", claims: ["PDP-IFP-020"] },
    ],
    firstLine: [
      { action: "Breastfeeding difficulties: skilled support with positioning and attachment from a midwife, health visitor or infant feeding specialist", claims: ["PDP-IFP-001", "PDP-IFP-020"] },
      { action: "Uncomplicated reflux in a thriving baby: reassure, check feed volumes and avoid overfeeding; formula-fed: a 1 to 2 week trial of smaller feeds, then thickened formula; then a 1 to 2 week trial of an alginate; omeprazole (4-week trial) only if still troublesome", claims: ["PDP-IFP-001"] },
    ],
    definitive: [
      { action: "Pyloric stenosis: surgical pyloromyotomy once fluids and electrolytes are corrected", claims: ["PDP-IFP-020"] },
      { action: "Suspected cow's milk protein allergy: cow's milk protein exclusion (extensively hydrolysed formula, or maternal exclusion with dietitian support if breastfeeding) and later supervised reintroduction to confirm", claims: ["PDP-IFP-002", "PDP-IFP-020"] },
      { action: "Assessment and division of tongue-tie only if it is causing feeding problems; cleft palate managed by the specialist cleft team", claims: ["PDP-IFP-020"] },
    ],
    escalation: [
      { action: "Faltering growth, haematemesis, persistent distress or feed refusal, or suspected aspiration: paediatric referral", claims: ["PDP-IFP-001", "PDP-IFP-020"] },
    ],
  },
  reasoning: [
    { answer: "Feeding needs milk transfer, coordinated suck-swallow-breathe and a gut that empties and moves milk along; some regurgitation is normal in infancy." },
    { answer: "Milk transfer fails, milk refluxes, the immune system reacts to cow's milk protein, or the gut is obstructed." },
    { answer: "Poor weight gain and dehydration; vomiting of acid causes a metabolic alkalosis; volvulus can cause bowel ischaemia and death." },
    { answer: "Parents report feeding difficulty, vomiting, distress or poor weight gain; the colour, force and timing of vomiting, and the baby's growth, point to the cause." },
    { answer: "Most likely: normal regurgitation, breastfeeding or formula problems, reflux. Then cow's milk protein allergy, urinary tract infection. Most dangerous: malrotation with volvulus, pyloric stenosis with dehydration, sepsis, raised intracranial pressure." },
    { answer: "Bilious vomiting, projectile vomiting, blood in vomit or stools, dehydration, faltering growth, fever or lethargy, bulging fontanelle." },
    { answer: "Assess growth and hydration, observe a feed, reassure where normal, support feeding, and refer urgently for any red flag." },
    { answer: "Bilious vomiting goes to the surgeons immediately; pyloric stenosis needs fluids then surgery; allergy features change the milk; faltering growth brings paediatric review." },
  ],
  twist: {
    change: "A 10-day-old baby, feeding well until today, suddenly vomits dark green fluid several times and is now pale and irritable.",
    consequence: "Bilious vomiting in a neonate suggests malrotation with volvulus: stop feeds, nasogastric tube, intravenous fluids and immediate paediatric surgical referral with an urgent contrast study.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how pyloric stenosis leads to a hypochloraemic, hypokalaemic metabolic alkalosis.",
      prompt: "What is lost in the vomit, and how do the kidneys respond to volume depletion?",
      keyPoints: ["Gastric outlet obstruction", "Vomiting of hydrochloric acid", "Loss of hydrogen and chloride ions raises bicarbonate", "Volume depletion activates aldosterone", "Kidneys retain sodium and lose potassium and hydrogen ions"],
      model: "The thickened pylorus blocks gastric emptying, so the baby vomits stomach contents rich in hydrochloric acid. Losing hydrogen and chloride ions raises plasma bicarbonate. Dehydration activates the renin-angiotensin-aldosterone system, so the kidney retains sodium in exchange for potassium and hydrogen ions, worsening hypokalaemia and maintaining the alkalosis. Fluids with chloride and potassium correct it before surgery.",
      rule: "Pyloric stenosis: lose acid, gain alkalosis.",
    },
    q2: {
      kind: "recognition",
      stem: "A 3-week-old girl who has been feeding well vomits bright green fluid several times. She is irritable and her abdomen is becoming distended.",
      prompt: "What is the most dangerous likely cause and what should happen now?",
      keyPoints: ["Bilious vomiting in a neonate", "Malrotation with volvulus", "Risk of bowel ischaemia", "Stop feeds, nasogastric tube, intravenous fluids", "Immediate paediatric surgical referral"],
      model: "Bilious vomiting in a neonate suggests malrotation with volvulus, which can cut off the blood supply to the small bowel within hours. She needs feeds stopped, a nasogastric tube, intravenous fluids and immediate referral to paediatric surgeons for an urgent contrast study and surgery.",
      answerLabel: "Malrotation with volvulus",
      rule: "Green vomit in a baby is a surgical emergency.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 3-month-old formula-fed boy has frequent vomiting, loose stools with streaks of blood and mucus, and worsening eczema. His weight is falling across centiles.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Cow's milk protein allergy", why: "Correct. Gut symptoms with blood and mucus, eczema and faltering growth in a formula-fed baby suggest non-IgE-mediated allergy." },
        { text: "Uncomplicated gastro-oesophageal reflux", why: "Would not cause bloody stools, eczema or faltering growth.", errorType: "discrimination" },
        { text: "Pyloric stenosis", why: "Causes projectile vomiting without diarrhoea, blood in stools or eczema.", errorType: "discrimination" },
        { text: "Infant colic", why: "Colic occurs in a thriving baby without gut or skin signs.", errorType: "reading" },
        { text: "Lactose intolerance", why: "Primary lactose intolerance is rare in infants and does not cause eczema.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The combination of gut, skin and growth features points to cow's milk protein allergy; management is an extensively hydrolysed formula with dietitian support.",
      rule: "Gut plus skin plus poor growth on formula: think cow's milk protein allergy.",
    },
    q4: {
      kind: "investigation",
      stem: "A 6-week-old boy has projectile non-bilious vomiting after every feed for three days and seems hungry afterwards.",
      lead: "Which investigation confirms the most likely diagnosis?",
      options: [
        { text: "Abdominal ultrasound", why: "Correct. Shows the thickened, elongated pyloric muscle." },
        { text: "Upper gastrointestinal contrast study", why: "Used for bilious vomiting and suspected malrotation; ultrasound is first for pyloric stenosis.", errorType: "sequencing" },
        { text: "Abdominal X-ray", why: "Not diagnostic of pyloric stenosis.", errorType: "knowledge" },
        { text: "pH study", why: "Investigates reflux, not obstruction.", errorType: "discrimination" },
        { text: "Stool culture", why: "No diarrhoea; vomiting is obstructive.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Ultrasound confirms pyloric stenosis; a blood gas shows the metabolic picture that must be corrected first.",
      rule: "Projectile non-bilious vomiting: ultrasound the pylorus.",
    },
    q5: {
      kind: "management",
      stem: "A 5-week-old has confirmed pyloric stenosis. Blood gas shows a raised bicarbonate, low chloride and low potassium. He is moderately dehydrated.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Intravenous fluid resuscitation and correction of electrolytes before pyloromyotomy", why: "Correct. Surgery is safe only once the alkalosis and dehydration are corrected." },
        { text: "Immediate pyloromyotomy", why: "Operating on an alkalotic, dehydrated infant risks anaesthetic complications, including postoperative apnoea.", errorType: "sequencing" },
        { text: "Start a proton pump inhibitor and discharge", why: "Pyloric stenosis is an obstruction, not reflux.", errorType: "mechanism" },
        { text: "Switch to a thickened formula", why: "Does not relieve a mechanical obstruction.", errorType: "mechanism" },
        { text: "Oral rehydration solution at home", why: "He needs intravenous correction and surgery in hospital.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Pyloric stenosis is a medical emergency before it is a surgical one: fluids and electrolytes first, then surgery.",
      rule: "Pyloric stenosis: correct, then cut.",
      safetyCritical: true,
    },
  },
  levels: {
    "Feeding needs milk transfer, coordinated swallowing and a competent gut": { beginner: "Feeding needs milk in, swallowed and moved on" },
    "Poor milk transfer: latch, supply, tongue-tie, cleft or weak suck": { beginner: "The baby cannot get enough milk" },
    "Gastro-oesophageal reflux from an immature sphincter": { beginner: "Milk comes back up" },
    "Cow's milk protein allergy": { beginner: "Allergy to cow's milk" },
    "Gastric outlet or bowel obstruction": { beginner: "A blockage" },
    "Poor weight gain, few wet nappies, unsettled after feeds": { beginner: "Not gaining weight" },
    "Effortless regurgitation in a thriving, content baby": { beginner: "Small spills in a happy baby" },
    "Hypochloraemic hypokalaemic metabolic alkalosis; thickened pylorus on ultrasound": { beginner: "Salt and acid upset; the scan shows the blockage" },
    "Bilious vomiting: malrotation with volvulus and bowel ischaemia": { beginner: "Green vomit: twisted bowel" },
  },
  enquiry: {
    opening: "Pyloric stenosis is not present at birth: the muscle thickens over the first weeks of life.",
    questions: [
      {
        question: "Why does the pyloric muscle thicken after birth in some babies?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows exactly. It runs in families and is more common in boys, so genes play a part, but something after birth seems to trigger it.",
          student: "Genetic susceptibility, male sex and family history are established risk factors. Proposed triggers include abnormal nerve supply to the pyloric muscle and early exposure to certain antibiotics, but the mechanism is not settled.",
          advanced: "Associations with early macrolide exposure suggest a role for motilin receptor stimulation and increased pyloric contraction, but association studies cannot exclude confounding, and most affected babies have no such exposure.",
        },
        discriminate: "Would babies with the same genetic risk but no postnatal trigger still develop pyloric hypertrophy?",
        limits: "Studies are mostly observational, and the condition is too uncommon for large prospective cohorts.",
        claims: ["PDP-IFP-010"],
      },
    ],
  },
  sources: [S.cg116, S.cksGordChildren, S.ukGuidance, S.textbook],
  claims: [
    { id: "PDP-IFP-010", text: "Normal infant feeding and suck-swallow-breathe coordination; causes of poor milk transfer; physiology of infant reflux; IgE and non-IgE cow's milk protein allergy; pyloric stenosis, its typical age and the mechanism of hypochloraemic hypokalaemic metabolic alkalosis; malrotation with volvulus and bilious vomiting; and uncertainty about the cause of pyloric hypertrophy. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PDP-IFP-001", text: "Gastro-oesophageal reflux (GOR) after feeds is normal in healthy infants; GORD is reflux causing troublesome symptoms or complications. Risks: prematurity, parental history, obesity, hiatus hernia, neurodevelopmental or genetic conditions, asthma, cystic fibrosis. Usually starts before 8 weeks and resolves by 1 year in 90%. Suspect GORD with visible regurgitation plus distress (crying, back arching), hoarseness or chronic cough, a pneumonia, feeding difficulty, faltering growth or, over 1 year, heartburn. Assess feeding pattern, red flags, growth and neurodevelopment, and observe a feed. Admit with red flags for a serious cause; refer to paediatrics for diagnostic uncertainty, faltering growth, unexplained distress, feed aversion, unexplained iron deficiency, onset after 6 months or persistence beyond 1 year, or need for ongoing treatment. Advise on breastfeeding technique; for formula feeds a 1 to 2 week trial of smaller volumes, then thickened formula; then a 1 to 2 week alginate trial; consider a trial for cow's milk allergy; consider a 4-week trial of omeprazole if appropriate.", source: "nice-cks-gord-in-children", locator: "CKS GORD in children: Summary", review: "unreviewed" },
    { id: "PDP-IFP-002", text: "NICE CG116: take an allergy-focused clinical history (atopy, family history, feeding history, timing and reproducibility of reactions, maternal diet if breastfed) and examine for growth and malnutrition before any testing. If IgE-mediated allergy is suspected, offer a skin prick test and/or specific IgE blood test, done only by competent staff and skin prick only where anaphylaxis can be managed; do not use atopy patch tests or oral food challenges in primary care. If non-IgE-mediated allergy is suspected, trial elimination of the allergen, normally for 2 to 6 weeks, then reintroduce, with dietitian advice. For suspected cows' milk allergy, offer food avoidance advice to breastfeeding mothers and advice on the most appropriate hypoallergenic formula for formula-fed babies. Refer to secondary or specialist care for faltering growth with gastrointestinal symptoms, no response to single-allergen elimination, acute systemic or severe delayed reactions, confirmed IgE-mediated allergy with asthma, significant eczema with suspected multiple allergies, persisting parental suspicion, or strong suspicion despite negative tests. Do not use vega testing, applied kinesiology, hair analysis or serum-specific IgG.", source: "nice-cg116", locator: "Recommendations 1.1.1 to 1.1.19", review: "unreviewed" },
    { id: "PDP-IFP-020", text: "Assessment of infant feeding problems by feeding history, observed feed, growth, nappies and hydration; blood gas and electrolytes and ultrasound in suspected pyloric stenosis; urine culture in an unwell vomiting infant; urgent contrast study for bilious vomiting; immediate management of bilious vomiting with nasogastric tube, fluids and surgical referral; fluid and electrolyte correction before pyloromyotomy; breastfeeding support; reassurance and feed advice for uncomplicated reflux; cow's milk protein exclusion with dietitian support; tongue-tie division only when causing feeding problems; and paediatric referral for red flags. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
