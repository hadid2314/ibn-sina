import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Neonatal and infant surgical emergencies, centred on pyloric stenosis and intussusception, with
 * bilious vomiting (malrotation with volvulus) as the third pattern. Teaching draft, not clinically reviewed.
 * Investigation and management are from general UK teaching and have not been checked against UK guidance.
 */
export const neonatalSurgicalEmergencies: TopicPage = {
  slug: "neonatal-surgical-emergencies",
  vignette: {
    text:
      "A five-week-old boy, his parents' first child, has vomited after every feed for four days. The vomit is milky, never green, and shoots across the room. He feeds again eagerly straight afterwards. He has lost weight since his last check and has had few wet nappies.",
    question: "What does the colour of the vomit tell you about where the blockage is, and what will his blood gas show?",
    reveal:
      "Infantile hypertrophic pyloric stenosis. Milky, non-bilious vomit means the obstruction is above the point where bile enters the gut. Losing stomach acid gives a hypochloraemic, hypokalaemic metabolic alkalosis. He needs intravenous fluids and correction of the alkalosis first; an ultrasound confirms the thickened pylorus, and a pyloromyotomy is done once his chemistry is safe. The operation is not the emergency: the dehydration and alkalosis are.",
  },
  summary: {
    beginner:
      "A baby's gut can become blocked. In pyloric stenosis the muscle at the stomach exit thickens over the first weeks of life, so milk is forcefully vomited back. In intussusception, usually in an older baby, one piece of bowel slides inside the next like a telescope, causing bouts of severe pain. Green vomit in a young baby is a warning that the bowel may be twisted. All need hospital the same day.",
    student:
      "Pyloric stenosis: age 2 to 8 weeks, more often boys; projectile non-bilious vomiting, a hungry baby, weight loss, visible peristalsis and an olive-sized mass on a test feed; hypochloraemic hypokalaemic metabolic alkalosis; ultrasound; fluid and electrolyte correction, then Ramstedt pyloromyotomy. Intussusception: typically 3 months to 2 years; episodic colicky pain with pallor and drawing up of the legs, vomiting, a sausage-shaped mass and late redcurrant jelly stool; ultrasound target sign; resuscitate, then air enema reduction, or surgery if there is peritonitis, perforation or failed reduction. Bilious vomiting in a neonate is malrotation with midgut volvulus until proven otherwise and needs urgent surgical review and an upper gastrointestinal contrast study.",
    advanced:
      "The alkalosis of pyloric stenosis is maintained, not just generated, by volume and chloride depletion: aldosterone drives sodium retention at the cost of potassium and hydrogen ions, producing paradoxically acid urine. It therefore corrects with chloride-containing fluid and potassium, not with time. In intussusception the classic triad is present in a minority; lethargy alone can be the presentation, and outside the usual age range a pathological lead point should be sought.",
  },
  normal: {
    beginner: "Milk passes from the stomach through a ring of muscle into the bowel, where bile joins it and the bowel squeezes it onwards.",
    student:
      "The pylorus relaxes to let gastric contents into the duodenum; bile enters at the ampulla of Vater in the second part of the duodenum. The midgut rotates in fetal life and is fixed by a broad mesenteric base that prevents twisting.",
    advanced: "The stomach secretes hydrogen and chloride ions; they are normally reabsorbed or neutralised downstream, so losing gastric juice alone removes acid and chloride from the body.",
  },
  keyPoints: [
    "Non-bilious projectile vomiting in a hungry baby of 2 to 8 weeks: pyloric stenosis.",
    "Pyloric stenosis: correct dehydration, chloride and potassium before surgery.",
    "Episodic screaming with pallor, then lethargy, in an infant: intussusception; redcurrant jelly stool is late.",
    "Green (bilious) vomiting in a neonate is a surgical emergency: malrotation with volvulus until excluded.",
    "Resuscitate first: nil by mouth, intravenous fluids, nasogastric tube, early surgical referral.",
  ],
  mechanism: [
    {
      id: "block",
      kind: "trigger",
      label: "An infant's gut becomes obstructed",
      why: {
        beginner: "Something stops milk or bowel contents moving on: a thick muscle, bowel folded into itself, or a twist.",
        student: "The level and nature of the obstruction (above or below the ampulla, with or without strangulation) decide the vomit colour, the biochemistry and the urgency.",
      },
      claims: ["PAED-NSE-010"],
    },
    {
      id: "pylorus",
      kind: "process",
      label: "Pyloric muscle hypertrophy blocks gastric outflow",
      from: [{ id: "block", verb: "at 2 to 8 weeks may be", type: "causes" }],
      why: {
        beginner: "The muscle ring at the stomach exit grows thick in the first weeks of life and squeezes the channel shut.",
        student: "Hypertrophy and hyperplasia of the circular muscle develop after birth; risk is higher in boys, first-born babies and with a family history.",
      },
      claims: ["PAED-NSE-010"],
    },
    {
      id: "projectile",
      kind: "symptom",
      label: "Projectile non-bilious vomiting in a hungry baby",
      from: [{ id: "pylorus", verb: "makes the stomach force feeds back as", type: "causes" }],
      why: {
        beginner: "The stomach pushes hard against the blockage, so milk shoots out. No bile is in it, and the baby is still hungry.",
        student: "Obstruction is proximal to the ampulla, so vomit is never bile-stained; visible gastric peristalsis and an olive-like mass may be found during a test feed.",
      },
      claims: ["PAED-NSE-010"],
    },
    {
      id: "alkalosis",
      kind: "lab",
      label: "Hypochloraemic hypokalaemic metabolic alkalosis",
      from: [{ id: "projectile", verb: "loses acid and chloride, giving", type: "causes" }],
      predict: "The baby is losing stomach contents only. Which ions leave the body, and what happens to the blood pH?",
      why: {
        beginner: "Stomach juice is acid and salty. Losing it leaves the blood too alkaline and short of salt and potassium.",
        student: "Loss of hydrogen and chloride ions; volume depletion drives aldosterone, which wastes potassium and hydrogen in the kidney and sustains the alkalosis.",
      },
      claims: ["PAED-NSE-010"],
    },
    {
      id: "intuss",
      kind: "process",
      label: "Intussusception: bowel telescopes into itself",
      from: [{ id: "block", verb: "at 3 months to 2 years may be", type: "causes" }],
      why: {
        beginner: "A piece of bowel slides inside the next piece, dragging its blood supply with it.",
        student: "Usually ileocolic; often follows a viral illness with enlarged Peyer's patches acting as the lead point. The mesentery is pulled in, obstructing venous and then arterial flow.",
      },
      claims: ["PAED-NSE-010"],
    },
    {
      id: "colic",
      kind: "symptom",
      label: "Bouts of screaming with pallor and drawn-up legs",
      from: [{ id: "intuss", verb: "causes waves of peristalsis against it, felt as", type: "causes" }],
      why: {
        beginner: "The bowel squeezes against the blockage in waves, so the pain comes and goes. Between bouts the baby may be quiet or floppy.",
        student: "Paroxysmal colic with pallor; vomiting follows and becomes bilious; lethargy between episodes is common and may dominate.",
      },
      claims: ["PAED-NSE-010"],
    },
    {
      id: "jelly",
      kind: "sign",
      label: "Sausage-shaped mass and redcurrant jelly stool",
      from: [{ id: "intuss", verb: "is felt as a mass and, with congestion, passes", type: "causes" }],
      why: {
        beginner: "The folded bowel can be felt as a lump. Its swollen lining leaks blood and mucus into the stool.",
        student: "A mass often in the right upper quadrant; venous congestion makes the mucosa bleed and secrete mucus. The stool is a late sign and should not be waited for.",
      },
      claims: ["PAED-NSE-010"],
    },
    {
      id: "bile",
      kind: "symptom",
      label: "Bilious (green) vomiting",
      from: [{ id: "block", verb: "below the ampulla produces", type: "reveals" }],
      why: {
        beginner: "Green vomit means the blockage is further down, past where bile enters. In a new baby the bowel may have twisted.",
        student: "In malrotation the narrow mesenteric base allows midgut volvulus around the superior mesenteric artery. Other causes include atresias, necrotising enterocolitis and Hirschsprung disease.",
      },
      claims: ["PAED-NSE-010"],
    },
    {
      id: "ischaemia",
      kind: "complication",
      label: "Bowel ischaemia, perforation and shock",
      from: [
        { id: "intuss", verb: "if not reduced leads to", type: "risk" },
        { id: "bile", verb: "from volvulus can mean", type: "risk" },
      ],
      why: {
        beginner: "Bowel without a blood supply dies and can burst. The baby becomes very ill very quickly.",
        student: "Strangulation causes necrosis, perforation, peritonitis and hypovolaemic and septic shock. Volvulus can infarct the whole midgut within hours.",
      },
      claims: ["PAED-NSE-010"],
    },
  ],
  mindMap: [
    { label: "Pyloric stenosis", items: ["2 to 8 weeks", "Projectile non-bilious vomiting", "Hungry after vomiting", "Olive mass on test feed", "Metabolic alkalosis", "Pyloromyotomy"] },
    { label: "Intussusception", items: ["3 months to 2 years", "Episodic colic and pallor", "Sausage-shaped mass", "Redcurrant jelly stool (late)", "Target sign on ultrasound", "Air enema reduction"] },
    { label: "Bilious vomiting", items: ["Malrotation with volvulus", "Duodenal atresia", "Necrotising enterocolitis", "Hirschsprung disease", "Meconium ileus"] },
    { label: "First steps", items: ["Nil by mouth", "Intravenous fluids", "Nasogastric tube", "Blood gas and electrolytes", "Early surgical referral"] },
    { label: "Mimics", items: ["Gastro-oesophageal reflux", "Overfeeding", "Gastroenteritis", "Sepsis and urinary tract infection", "Incarcerated inguinal hernia"] },
  ],
  presentation: {
    symptoms: [
      { text: "Forceful milky vomiting after feeds, baby keen to feed again", node: "projectile", presents: ["vomiting", "infant-feeding-problems"], claims: ["PAED-NSE-010"] },
      { text: "Bouts of inconsolable crying with pallor, drawing up the legs", node: "colic", presents: ["crying-baby", "abdominal-pain"], claims: ["PAED-NSE-010"] },
      { text: "Green vomiting in a young baby", node: "bile", presents: ["vomiting"] },
      { text: "Blood and mucus in the stool", node: "jelly", presents: ["bleeding-per-rectum"] },
    ],
    signs: [
      { text: "Weight loss, dry nappies, sunken fontanelle", node: "alkalosis", presents: ["dehydration", "weight-loss"] },
      { text: "Visible peristalsis and an olive-sized epigastric mass during a feed", node: "pylorus", presents: ["abdominal-mass"] },
      { text: "Sausage-shaped abdominal mass", node: "jelly", presents: ["abdominal-mass"] },
      { text: "Lethargy, distension, tenderness or shock", node: "ischaemia", presents: ["the-sick-child", "abdominal-distension", "shock-presentation"] },
    ],
    labs: [
      { text: "Low chloride, low potassium and raised bicarbonate on a capillary gas", node: "alkalosis", claims: ["PAED-NSE-010"] },
      { text: "Raised lactate and metabolic acidosis when bowel is ischaemic", node: "ischaemia" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Blood gas, urea and electrolytes, glucose",
        shows: {
          beginner: "How dry the baby is and whether the blood salts and acid level are upset.",
          student: "Alkalosis with low chloride and potassium in pyloric stenosis; acidosis and raised lactate suggest ischaemic bowel. Guides fluid resuscitation.",
        },
        node: "alkalosis",
        claims: ["PAED-NSE-020"],
      },
      { test: "Test feed with abdominal examination", shows: "Visible peristalsis and a palpable pyloric mass.", node: "pylorus", claims: ["PAED-NSE-020"] },
    ],
    confirmatory: [
      {
        test: "Abdominal ultrasound",
        shows: {
          beginner: "A scan shows the thick muscle, or the bowel folded inside itself.",
          student: "Thickened, elongated pyloric muscle in pyloric stenosis; a target (doughnut) sign in intussusception.",
        },
        node: "intuss",
        claims: ["PAED-NSE-020"],
      },
    ],
    definitive: [
      { test: "Upper gastrointestinal contrast study for bilious vomiting", shows: "An abnormally placed duodenojejunal flexure in malrotation, with or without a corkscrew appearance of volvulus. It must not delay surgery in a shocked baby.", node: "bile", claims: ["PAED-NSE-020"] },
      { test: "Air enema under radiological guidance", shows: "Confirms and treats intussusception in the same procedure.", node: "intuss", claims: ["PAED-NSE-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Any suspected obstruction: nil by mouth, intravenous access, fluid resuscitation, nasogastric tube on free drainage, analgesia and urgent paediatric surgical referral", claims: ["PAED-NSE-020"] },
      { action: "Bilious vomiting in a neonate: treat as volvulus until excluded, with same-day surgical assessment and transfer to a surgical centre if needed", claims: ["PAED-NSE-020"] },
    ],
    firstLine: [
      { action: "Pyloric stenosis: stop feeds, give intravenous fluid containing sodium chloride and glucose with added potassium, and recheck the gas until the alkalosis and electrolytes have corrected", claims: ["PAED-NSE-020"] },
      { action: "Intussusception: after resuscitation, air enema reduction by a radiologist with a surgeon available", claims: ["PAED-NSE-020"] },
    ],
    definitive: [
      { action: "Pyloric stenosis: Ramstedt pyloromyotomy (open or laparoscopic) once biochemistry is corrected; feeds restart soon afterwards", claims: ["PAED-NSE-020"] },
      { action: "Malrotation with volvulus: emergency laparotomy, untwisting and Ladd procedure", claims: ["PAED-NSE-020"] },
    ],
    escalation: [
      { action: "Intussusception with peritonitis, perforation, shock that does not respond, or failed enema reduction: operative reduction or resection, with broad-spectrum antibiotics", claims: ["PAED-NSE-020"] },
      { action: "Recurrence after reduction, or a child outside the usual age range: look for a lead point such as a Meckel diverticulum, polyp or lymphoma", claims: ["PAED-NSE-020"] },
    ],
  },
  reasoning: [
    { answer: "Feeds leave the stomach through the pylorus, bile joins in the duodenum, and a fixed, rotated midgut moves contents on without twisting." },
    { answer: "The channel is blocked: by a hypertrophied pylorus, by bowel telescoped into itself, or by a twist of malrotated bowel." },
    { answer: "Vomiting causes dehydration and, when only gastric juice is lost, alkalosis. Where the blood supply is trapped, bowel becomes ischaemic, perforates and causes shock." },
    { answer: "Pyloric stenosis: a hungry, vomiting baby of a few weeks losing weight. Intussusception: episodic screaming, pallor and lethargy in an older infant. Volvulus: green vomit, sometimes in a baby who looks deceptively well at first." },
    { answer: "Reflux, overfeeding, gastroenteritis, sepsis, urinary tract infection, cow's milk protein allergy, incarcerated hernia, and raised intracranial pressure." },
    { answer: "Bilious vomiting, blood in the stool, a distended or tender abdomen, lethargy between episodes of pain, and any sign of shock." },
    { answer: "Resuscitate before anything else. Pyloric stenosis is a medical emergency with a planned operation; intussusception is reduced by enema if the child is stable; volvulus goes straight to theatre." },
    { answer: "Vomit colour changes the level and urgency. Peritonitis or perforation rules out enema reduction. An unusual age points to a lead point." },
  ],
  twist: {
    change: "The same baby is instead three days old, and the vomit is dark green. His abdomen is soft and he looks comfortable.",
    consequence:
      "Bilious vomiting in a neonate is malrotation with volvulus until proven otherwise, even with a normal examination. He needs urgent surgical review and a contrast study today, not a feeding review, because the midgut can infarct within hours.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain the blood gas and electrolyte pattern in pyloric stenosis and why the urine may be acid.",
      prompt: "Follow hydrogen, chloride and potassium from the stomach to the kidney.",
      keyPoints: ["Vomiting loses hydrogen and chloride ions", "Volume depletion raises aldosterone", "Kidney retains sodium, loses potassium and hydrogen", "Alkalosis persists until chloride and volume are replaced"],
      model:
        "Vomiting gastric juice removes hydrochloric acid, giving a metabolic alkalosis with low chloride. Dehydration activates aldosterone, so the kidney keeps sodium in exchange for potassium and hydrogen ions: potassium falls and the urine becomes paradoxically acid. Giving sodium chloride and potassium lets the kidney excrete bicarbonate and corrects the alkalosis.",
      rule: "Lose stomach acid: low chloride, low potassium, high bicarbonate.",
    },
    q2: {
      kind: "recognition",
      stem: "A nine-month-old girl has had four episodes in six hours of sudden screaming with pallor, pulling her knees up, each lasting a few minutes. Between them she is unusually sleepy. She had a cold last week and has vomited twice.",
      prompt: "What is the likely diagnosis and how is it confirmed?",
      keyPoints: ["Episodic colic with pallor", "Lethargy between episodes", "Typical age, recent viral illness", "Ultrasound target sign; do not wait for blood in the stool"],
      model: "Intussusception. Resuscitate and arrange an urgent ultrasound, which shows a target sign; reduce by air enema if there is no peritonitis.",
      answerLabel: "Intussusception",
      rule: "Screaming in waves, pale and floppy between: scan for intussusception.",
    },
    q3: {
      kind: "investigation",
      stem: "A six-week-old boy has four days of projectile, milky vomiting after feeds and is hungry afterwards. He is mildly dehydrated. Capillary gas shows a metabolic alkalosis with low chloride.",
      lead: "Which investigation will confirm the diagnosis?",
      options: [
        { text: "Abdominal ultrasound", why: "Correct. It shows the thickened, elongated pyloric muscle." },
        { text: "Upper gastrointestinal contrast study", why: "The test for bilious vomiting and suspected malrotation.", errorType: "discrimination" },
        { text: "Plain abdominal radiograph", why: "Not diagnostic for pyloric stenosis.", errorType: "knowledge" },
        { text: "Oesophageal pH study", why: "Investigates reflux, which does not cause this biochemistry.", errorType: "reading" },
        { text: "Air enema", why: "Used for intussusception.", errorType: "application" },
      ],
      correct: 0,
      explanation: "The history and biochemistry suggest pyloric stenosis; ultrasound confirms it.",
      rule: "Pyloric stenosis: ultrasound.",
    },
    q4: {
      kind: "management",
      stem: "Ultrasound confirms pyloric stenosis in a dehydrated five-week-old. His bicarbonate is high and his potassium and chloride are low.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Intravenous fluids with sodium chloride and potassium until the alkalosis corrects, then surgery", why: "Correct. Biochemistry is corrected before anaesthesia." },
        { text: "Immediate pyloromyotomy", why: "Operating on an alkalotic baby risks apnoea after anaesthesia.", errorType: "sequencing" },
        { text: "Thickened feeds and review in a week", why: "This treats reflux, not a mechanical obstruction.", errorType: "discrimination" },
        { text: "Air enema reduction", why: "The treatment for intussusception.", errorType: "application" },
        { text: "Intravenous sodium bicarbonate", why: "He is already alkalotic.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "The emergency is metabolic. Surgery follows once volume, chloride and potassium are restored.",
      rule: "Fix the chemistry, then the pylorus.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A baby aged four days, previously feeding well, vomits bright green fluid twice. His abdomen is soft and not distended.",
      lead: "Which diagnosis must be excluded urgently?",
      options: [
        { text: "Malrotation with midgut volvulus", why: "Correct. Bilious vomiting in a neonate is this until proven otherwise, even with a soft abdomen." },
        { text: "Pyloric stenosis", why: "Vomiting is non-bilious and starts later, at 2 to 8 weeks.", errorType: "discrimination" },
        { text: "Gastro-oesophageal reflux", why: "Reflux is milky and effortless, never green.", errorType: "reading" },
        { text: "Intussusception", why: "Rare at this age and presents with episodic pain.", errorType: "knowledge" },
        { text: "Overfeeding", why: "Does not cause bile-stained vomit.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "The level of obstruction is below the ampulla, and a twist threatens the whole midgut.",
      rule: "Green vomit in a newborn: surgeon today.",
      safetyCritical: true,
    },
  },
  levels: {
    "An infant's gut becomes obstructed": { beginner: "A baby's gut gets blocked" },
    "Pyloric muscle hypertrophy blocks gastric outflow": { beginner: "A thick muscle shuts the stomach exit" },
    "Projectile non-bilious vomiting in a hungry baby": { beginner: "Milk shoots back out; baby still hungry" },
    "Hypochloraemic hypokalaemic metabolic alkalosis": { beginner: "Blood short of acid, salt and potassium" },
    "Intussusception: bowel telescopes into itself": { beginner: "Bowel slides inside itself" },
    "Bouts of screaming with pallor and drawn-up legs": { beginner: "Waves of severe tummy pain" },
    "Sausage-shaped mass and redcurrant jelly stool": { beginner: "A lump, then blood and slime in the nappy" },
    "Bilious (green) vomiting": { beginner: "Green vomit" },
    "Bowel ischaemia, perforation and shock": { beginner: "Bowel loses its blood supply and can burst" },
  },
  enquiry: {
    opening: "The pylorus of a baby with pyloric stenosis is normal at birth and thickens over the following weeks. Why then?",
    questions: [
      {
        question: "Why does pyloric stenosis develop a few weeks after birth and not before it?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows for certain. The muscle seems to overgrow once the baby starts feeding, in babies who inherit a tendency to it.",
          student: "The cause is multifactorial. It runs in families and is commoner in boys; reduced nitric oxide signalling in pyloric muscle, so that it fails to relax, is one proposed mechanism, and exposure to macrolide antibiotics in the first weeks of life is an associated risk.",
          advanced: "No single model explains the narrow age window, the sex ratio and the response to simply dividing the muscle, after which the pylorus returns to normal. Whether hypertrophy is the primary event or a response to failed relaxation is unresolved.",
        },
        discriminate: "Serial ultrasound of at-risk babies from birth would show whether failure of relaxation precedes thickening or follows it.",
        limits: "Mechanistic data come largely from tissue removed at operation and from animal models, which show the end state and not the start.",
        claims: ["PAED-NSE-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "PAED-NSE-010", text: "Anatomy and embryology of the pylorus and midgut, pathophysiology and typical ages of pyloric stenosis, intussusception and malrotation with volvulus, the acid-base disturbance of gastric outlet obstruction, clinical features and proposed causes of pyloric stenosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PAED-NSE-020", text: "Resuscitation, nasogastric drainage and surgical referral for infant bowel obstruction; blood gas, test feed and ultrasound in pyloric stenosis with correction of fluid and electrolytes before pyloromyotomy; ultrasound and air enema reduction for intussusception with surgery for peritonitis, perforation or failed reduction; urgent contrast study and Ladd procedure for malrotation with volvulus. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
