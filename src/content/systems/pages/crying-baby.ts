import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Crying baby: crying as a normal signal of need, separating infant colic and feeding problems from acute illness
 * and painful surgical causes, with attention to parental exhaustion and the risk of shaking injury.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching and have
 * not yet been checked against UK guidance.
 */
export const cryingBaby: TopicPage = {
  slug: "crying-baby",
  vignette: {
    text:
      "A 6-week-old boy is brought to his GP by his parents, who look exhausted. For three weeks he has cried for hours most evenings, drawing up his legs and going red in the face, and nothing seems to settle him. Between episodes he feeds well and is content. He has no fever, vomiting or change in stools. He was born at term and is following his birth weight centile. Examination is normal.",
    question: "What is the most likely explanation for his crying, and what should the GP do first?",
    reveal:
      "A well, thriving baby with long bouts of inconsolable crying in the evenings, normal feeding and a normal examination most likely has infant colic, the upper end of normal infant crying, which usually settles by around 3 to 4 months. The first steps are a full history and examination to exclude illness or a painful cause, then reassurance, practical soothing advice and, importantly, asking how the parents are coping. Crying is the commonest trigger for shaking injury, so the GP should acknowledge their exhaustion, explain that it is safe to put the baby down in a safe place and take a break, and arrange support and review.",
  },
  summary: {
    beginner:
      "All babies cry. It is how they tell us they are hungry, tired, uncomfortable or need to be held. Crying increases over the first weeks of life and then settles. Some healthy babies cry a great deal, often in the evening, which is called colic. Less often, crying is a sign of illness or pain, such as an infection, a twisted bowel or a trapped hernia. Doctors look at whether the baby is otherwise well and growing, and whether the cry has changed. Looking after exhausted parents is part of the treatment.",
    student:
      "Infant crying normally rises from birth to a peak at around 6 to 8 weeks and declines by 3 to 4 months. Infant colic is excessive, inconsolable crying in an otherwise healthy, thriving baby, often clustered in the evening, with no identified cause; a common teaching definition is crying for more than 3 hours a day, on more than 3 days a week, for more than 3 weeks. Feeding causes include hunger, poor feeding technique, gastro-oesophageal reflux and cow's milk protein allergy. Acute medical causes include infection (urinary tract infection, otitis media, meningitis, sepsis). Painful or surgical causes include intussusception, incarcerated inguinal hernia, testicular torsion, a hair tourniquet, corneal abrasion and fractures (including inflicted injury). Red flags: fever, a weak or high-pitched cry, lethargy, poor feeding, vomiting (especially bilious), faltering growth, or a sudden change in crying pattern.",
    advanced:
      "Colic is a diagnosis of exclusion with an unknown mechanism; immature gut motility, the gut microbiome, sensitivity to stimulation and normal variation in crying have all been proposed. Because it peaks in the same weeks as abusive head trauma, health services treat the crying baby as a safeguarding opportunity: education about normal crying and coping plans for parents. Over-medicalisation is a risk too: changing formulas, using reflux medicines or diagnosing allergy in a well, thriving baby without features such as eczema, blood in stools or poor growth adds little and can add harm.",
  },
  normal: {
    beginner: "Newborn babies cry to call for food, comfort and care. Crying usually increases until about 6 weeks of age, then gradually gets less.",
    student:
      "Crying is a signal behaviour that brings caregivers close. Normal daily crying duration rises to a peak at about 6 to 8 weeks, with an evening cluster, then falls as sleep-wake rhythms and self-soothing develop.",
    advanced: "The peak in crying is seen across cultures with different care practices, which suggests a developmental rather than a purely environmental cause, though duration varies with care style.",
  },
  keyPoints: [
    "Crying normally peaks at about 6 to 8 weeks and settles by 3 to 4 months.",
    "Colic: excessive crying in a well, thriving baby with a normal examination.",
    "A change in crying with fever, lethargy, poor feeding or vomiting needs urgent assessment.",
    "Examine fully: hernias, testes, fontanelle, eyes, fingers and toes, and look for bruising.",
    "Ask how the parents are coping: crying is a common trigger for shaking injury.",
  ],
  mechanism: [
    {
      id: "signal",
      kind: "trigger",
      label: "Crying signals an infant's need to a caregiver",
      why: {
        beginner: "A baby cannot speak, so crying is how they ask for feeding, comfort or help.",
        student: "Crying is a developmentally programmed signal; its normal duration rises to a peak at about 6 to 8 weeks and then declines as sleep-wake cycles mature.",
      },
      claims: ["PDP-CRY-010"],
    },
    {
      id: "colic",
      kind: "process",
      label: "Infant colic: excessive crying with no identified cause",
      from: [{ id: "signal", verb: "is prolonged without disease in", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Some healthy babies cry for hours, often in the evening, and no illness is found. It gets better with time.",
        student: "Mechanism unknown: proposed factors include immature gut motility, the gut microbiome and the upper end of normal developmental crying. Typically onset in the first weeks, resolution by 3 to 4 months.",
      },
      claims: ["PDP-CRY-010"],
    },
    {
      id: "feeding",
      kind: "process",
      label: "Feeding problem: hunger, reflux or cow's milk protein allergy",
      from: [{ id: "signal", verb: "is triggered by", type: "causes" }],
      why: {
        beginner: "The baby may not be getting enough milk, may bring milk back up uncomfortably, or may react to cow's milk protein.",
        student: "Underfeeding or poor latch, gastro-oesophageal reflux with distress during or after feeds, and cow's milk protein allergy (with eczema, vomiting, diarrhoea, blood in stools or faltering growth).",
      },
      claims: ["PDP-CRY-010"],
    },
    {
      id: "illness",
      kind: "process",
      label: "Acute illness: infection or sepsis",
      from: [{ id: "signal", verb: "changes in character with", type: "causes" }],
      why: {
        beginner: "An infection can make a baby cry differently, often more weakly or more high-pitched, and seem unwell.",
        student: "Urinary tract infection, otitis media, meningitis and sepsis; young infants may have nonspecific signs and no focus.",
      },
      claims: ["PDP-CRY-010"],
    },
    {
      id: "pain",
      kind: "process",
      label: "Painful or surgical cause",
      from: [{ id: "signal", verb: "becomes sudden and intense with", type: "causes" }],
      predict: "Which parts of a crying baby's body might a quick examination miss?",
      why: {
        beginner: "Something hurts: a trapped bowel, a twisted testicle, a hair wound tight around a toe, or an injury.",
        student: "Intussusception (paroxysmal crying with pallor, drawing up legs, later redcurrant stool), incarcerated inguinal hernia, testicular torsion, hair tourniquet, corneal abrasion, fractures or other injuries including inflicted injury.",
      },
      claims: ["PDP-CRY-010"],
    },
    {
      id: "wellbaby",
      kind: "sign",
      label: "Well, thriving baby with evening crying and a normal examination",
      from: [{ id: "colic", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "Between crying spells the baby feeds, grows and seems content.",
        student: "Normal growth, feeding and examination, crying clustered in the evening, no red flags; supports colic or normal crying.",
      },
      claims: ["PDP-CRY-010"],
    },
    {
      id: "unwell",
      kind: "sign",
      label: "Fever, lethargy, poor feeding, weak or high-pitched cry",
      from: [
        { id: "illness", verb: "shows as", type: "reveals" },
        { id: "pain", verb: "may show as", type: "reveals" },
      ],
      why: {
        beginner: "A baby who seems ill, floppy, not feeding, or has a different cry needs seeing urgently.",
        student: "Red flags: fever, pallor or mottling, lethargy, reduced feeding, bulging fontanelle, bilious vomiting, abdominal distension, a mass, blood in stool, or a sudden change in crying.",
      },
      claims: ["PDP-CRY-010", "PDP-CRY-020"],
    },
    {
      id: "urine",
      kind: "lab",
      label: "Urine dipstick and culture; sepsis tests if unwell",
      from: [{ id: "illness", verb: "is revealed by", type: "reveals" }],
      why: {
        beginner: "A urine test can find a hidden infection; a baby who looks ill needs blood tests too.",
        student: "Urine for culture in an unexplained febrile or unwell infant; blood tests, cultures and lumbar puncture per sepsis assessment in young infants; ultrasound for suspected intussusception.",
      },
      claims: ["PDP-CRY-010", "PDP-CRY-020"],
    },
    {
      id: "shaking",
      kind: "complication",
      label: "Parental exhaustion, postnatal depression and shaking injury",
      from: [{ id: "colic", verb: "if unsupported can lead to", type: "risk" }],
      why: {
        beginner: "Hours of crying can push tired parents to breaking point. Shaking a baby can cause serious brain injury.",
        student: "Persistent crying is associated with parental depression and is the commonest trigger for abusive head trauma; anticipatory guidance and coping plans aim to prevent it.",
      },
      claims: ["PDP-CRY-010"],
    },
  ],
  mindMap: [
    { label: "Normal and colic", items: ["Normal developmental crying", "Infant colic", "Tiredness or overstimulation"] },
    { label: "Feeding", items: ["Hunger or poor latch", "Gastro-oesophageal reflux", "Cow's milk protein allergy", "Constipation"] },
    { label: "Infection", items: ["Urinary tract infection", "Otitis media", "Meningitis", "Sepsis"] },
    { label: "Painful or surgical", items: ["Intussusception", "Incarcerated inguinal hernia", "Testicular torsion", "Hair tourniquet", "Corneal abrasion", "Fracture or other injury"] },
    { label: "Red flags", items: ["Fever", "Lethargy or poor feeding", "Weak or high-pitched cry", "Bilious vomiting", "Blood in stool", "Faltering growth", "Unexplained bruising"] },
    { label: "Key steps", items: ["Full undressed examination", "Plot weight", "Urine sample if unwell or febrile", "Ask how parents are coping"] },
  ],
  presentation: {
    symptoms: [
      { text: "Long bouts of inconsolable crying, often in the evening, in a content, thriving baby", node: "wellbaby" },
      { text: "Distress during or after feeds, vomiting, eczema or blood in stool", node: "feeding", presents: ["infant-feeding-problems", "vomiting", "food-allergy-intolerance"] },
      { text: "Fever, poor feeding, lethargy, weak or high-pitched cry", node: "unwell", presents: ["fever", "the-sick-child"], claims: ["PDP-CRY-020"] },
      { text: "Sudden episodes of screaming with pallor and drawing up of legs", node: "pain", presents: ["abdominal-pain", "bleeding-per-rectum"] },
      { text: "Parents exhausted, low in mood, or struggling to cope", node: "shaking", presents: ["mental-health-problems-in-pregnancy-or-postpartum", "worried-parent"] },
    ],
    signs: [
      { text: "Normal examination and growth along centile", node: "wellbaby" },
      { text: "Irreducible groin swelling or swollen, tender testis", node: "pain", presents: ["lump-in-groin", "scrotal-testicular-pain-and-or-lump-swelling"] },
      { text: "Bulging fontanelle, mottled skin, reduced tone", node: "unwell" },
      { text: "Unexplained bruising or injury", node: "shaking", presents: ["child-abuse-and-neglect", "bruising"] },
      { text: "Weight falling across centiles", node: "feeding", presents: ["faltering-growth-failure-to-thrive-presentation"] },
    ],
    labs: [
      { text: "Positive urine culture", node: "urine" },
      { text: "Target sign on abdominal ultrasound (intussusception)", node: "pain" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of crying pattern, feeding, stools, vomiting, growth and parental coping; full undressed examination",
        shows: {
          beginner: "Whether the baby is well and growing, and whether anything on examination explains the crying.",
          student: "Onset, timing, change in cry; feeding and stooling; red flags; plot weight on the centile chart; examine fontanelle, eyes, ears, mouth, abdomen, hernial orifices, genitalia, digits and skin; ask about the parents' mood and support.",
        },
        node: "wellbaby",
        claims: ["PDP-CRY-001", "PDP-CRY-020"],
      },
      { test: "Temperature and observations; urine sample if febrile or unwell", shows: "Fever, tachycardia, urinary tract infection.", node: "urine", claims: ["PDP-CRY-020"] },
    ],
    confirmatory: [
      { test: "Blood tests, blood culture and lumbar puncture according to sepsis assessment in a young or unwell infant", shows: "Bacteraemia, meningitis, inflammatory markers.", node: "unwell", claims: ["PDP-CRY-020"] },
    ],
    definitive: [
      { test: "Targeted imaging: abdominal ultrasound for suspected intussusception, testicular assessment by surgeons; safeguarding assessment if unexplained injury", shows: "Intussusception (target sign), torsion, occult injury.", node: "pain", claims: ["PDP-CRY-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "An unwell infant with red flags: assess airway, breathing and circulation and follow sepsis pathways; same-day paediatric or surgical assessment", claims: ["PDP-CRY-020"] },
    ],
    firstLine: [
      { action: "Colic in a well, thriving baby: reassure that it is common and settles with time, give soothing strategies (holding, rocking, white noise, a quiet environment) and arrange review", claims: ["PDP-CRY-001", "PDP-CRY-020"] },
      { action: "Support parents: acknowledge exhaustion, explain it is safe to put the baby down safely and take a short break, never shake a baby, involve the health visitor and screen for postnatal depression", claims: ["PDP-CRY-001", "PDP-CRY-020"] },
    ],
    definitive: [
      { action: "Treat the cause: feeding support for latch or volume; specialist advice and a trial of cow's milk protein-free diet only when allergy is suspected; antibiotics for infection; surgical treatment of hernia, torsion or intussusception", claims: ["PDP-CRY-020"] },
    ],
    escalation: [
      { action: "Bilious vomiting, a groin or scrotal swelling, or suspected intussusception: urgent surgical referral", claims: ["PDP-CRY-020"] },
      { action: "Unexplained bruising or injury, or a parent saying they might harm the baby: follow safeguarding procedures and discuss with the safeguarding lead", claims: ["PDP-CRY-020"] },
    ],
  },
  reasoning: [
    { answer: "Crying is a normal signal of need; its daily amount rises to a peak in the second month and then falls." },
    { answer: "Crying may be excessive without disease (colic), or signal a feeding problem, an infection, or pain from a surgical or injury cause." },
    { answer: "Persistent crying exhausts parents and can lead to depression and shaking injury; missed infection or surgical causes can be life-threatening." },
    { answer: "Inconsolable crying; the baby's wellbeing, growth, examination and any change in the cry distinguish the causes." },
    { answer: "Most likely: normal crying or colic, feeding problems. Most dangerous: sepsis or meningitis, intussusception, incarcerated hernia, testicular torsion, inflicted injury." },
    { answer: "Fever, lethargy, poor feeding, weak or high-pitched cry, bilious vomiting, blood in stool, faltering growth, unexplained bruising, or parents at breaking point." },
    { answer: "Examine fully to exclude serious causes, then reassure and support in colic, treat any specific cause, and look after the parents." },
    { answer: "Red flags move care to urgent paediatric or surgical assessment; safeguarding concerns move to safeguarding procedures; allergy features change feeding advice." },
  ],
  twist: {
    change: "The same baby at 7 months has sudden bouts of screaming every 15 to 20 minutes, goes pale and floppy between them, and has vomited twice.",
    consequence: "Paroxysmal crying with pallor and vomiting suggests intussusception: urgent paediatric surgical referral and abdominal ultrasound, with fluid resuscitation if needed.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why excessive crying in the early weeks of life is a safeguarding issue as well as a medical one.",
      prompt: "What does prolonged crying do to the people caring for the baby?",
      keyPoints: ["Crying peaks in the second month", "Prolonged crying causes parental stress and exhaustion", "It is a common trigger for shaking", "Shaking causes abusive head trauma", "Prevention: education and coping plans for parents"],
      model: "Infant crying naturally peaks in the second month and is hard to soothe. Long periods of inconsolable crying cause parental exhaustion, frustration and low mood. Crying is the most common trigger for a carer shaking a baby, which can cause serious brain injury. Explaining normal crying and helping parents plan how to cope, including putting the baby down safely and taking a break, aims to prevent this.",
      rule: "A crying baby has tired carers: support them too.",
    },
    q2: {
      kind: "recognition",
      stem: "A 5-week-old girl has been crying more than usual for a day, with a weak cry, reduced feeding and a temperature of 38.4°C. She is quiet and mottled.",
      prompt: "What is the most dangerous likely cause and what does she need?",
      keyPoints: ["Young infant with fever", "Lethargy, poor feeding, mottling", "Possible sepsis or meningitis", "Urgent hospital assessment", "Full sepsis screen and empirical antibiotics"],
      model: "A febrile, lethargic young infant with poor feeding and mottled skin may have sepsis, meningitis or a urinary tract infection. She needs urgent hospital assessment, blood tests and cultures, urine culture, consideration of lumbar puncture and prompt intravenous antibiotics.",
      answerLabel: "Possible serious bacterial infection (sepsis)",
      rule: "Fever in a young infant who seems unwell: treat as sepsis.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 4-month-old boy has cried inconsolably for three hours. On examination there is a firm, tender, irreducible swelling in the right groin extending into the scrotum.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Incarcerated inguinal hernia", why: "Correct. An irreducible, tender groin swelling in a crying infant is an incarcerated hernia until proven otherwise." },
        { text: "Infant colic", why: "Colic is a diagnosis of exclusion with a normal examination.", errorType: "reading" },
        { text: "Hydrocele", why: "Hydroceles are painless and transilluminate; they do not cause distress.", errorType: "discrimination" },
        { text: "Gastro-oesophageal reflux", why: "Does not cause a groin swelling.", errorType: "knowledge" },
        { text: "Urinary tract infection", why: "Does not explain a tender irreducible groin mass.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Always examine the groin and scrotum in a crying baby; an incarcerated hernia needs urgent surgical assessment.",
      rule: "Crying baby: undress and look everywhere.",
    },
    q4: {
      kind: "investigation",
      stem: "A 3-month-old is crying more than usual and has a temperature of 38.2°C. No source is found on examination.",
      lead: "Which investigation should be done first?",
      options: [
        { text: "Urine sample for dipstick and culture", why: "Correct. Urinary tract infection is a common hidden source of fever in infants." },
        { text: "Abdominal X-ray", why: "No signs of obstruction are described.", errorType: "application" },
        { text: "Barium swallow for reflux", why: "Reflux does not cause fever.", errorType: "mechanism" },
        { text: "Skin prick testing", why: "Allergy does not cause fever.", errorType: "mechanism" },
        { text: "No tests; diagnose colic", why: "Fever excludes simple colic.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Collect urine in febrile infants without a source; young or unwell infants need further sepsis tests too.",
      rule: "Fever without a focus in an infant: check the urine.",
    },
    q5: {
      kind: "management",
      stem: "A 7-week-old has evening crying for several hours most days. He is feeding well, gaining weight along his centile and has a normal examination. His mother is tearful and says she is not sleeping.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Reassure, give soothing and coping advice, ask about the mother's mood and involve the health visitor", why: "Correct. Colic is self-limiting; supporting the parent is part of treatment." },
        { text: "Start a proton pump inhibitor", why: "No features of reflux disease; acid suppression is not a treatment for colic.", errorType: "application" },
        { text: "Switch to an extensively hydrolysed formula", why: "Only if cow's milk protein allergy is suspected; there are no features here.", errorType: "application" },
        { text: "Admit for investigation", why: "A well, thriving baby with a normal examination does not need admission.", errorType: "threshold" },
        { text: "Prescribe a sedative for the baby", why: "Sedatives are not used for infant colic and are unsafe.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "In uncomplicated colic, the plan is reassurance, practical advice and support for the family, with review if anything changes.",
      rule: "Colic: support, don't medicalise.",
      safetyCritical: true,
    },
  },
  levels: {
    "Crying signals an infant's need to a caregiver": { beginner: "Crying is how a baby asks for help" },
    "Infant colic: excessive crying with no identified cause": { beginner: "Lots of crying with no illness found" },
    "Feeding problem: hunger, reflux or cow's milk protein allergy": { beginner: "A feeding problem" },
    "Acute illness: infection or sepsis": { beginner: "An infection" },
    "Painful or surgical cause": { beginner: "Something hurts" },
    "Well, thriving baby with evening crying and a normal examination": { beginner: "Otherwise well and growing" },
    "Fever, lethargy, poor feeding, weak or high-pitched cry": { beginner: "Signs the baby is ill" },
    "Urine dipstick and culture; sepsis tests if unwell": { beginner: "Tests for infection" },
    "Parental exhaustion, postnatal depression and shaking injury": { beginner: "Worn-out parents and risk of harm" },
  },
  enquiry: {
    opening: "Infant colic is one of the commonest reasons parents consult about a young baby, yet its cause is not known.",
    questions: [
      {
        question: "Does infant colic come from the gut, or is it simply the top end of normal crying?",
        status: "debated",
        answer: {
          beginner: "Nobody knows for sure. Some think the baby's tummy is uncomfortable; others think some healthy babies just cry more.",
          student: "Gut-based ideas include immature motility, gas and differences in gut bacteria; developmental ideas see colic as the upper end of a normal crying curve. Trials of probiotics, formula changes and other remedies have given mixed results.",
          advanced: "The universal timing of the crying peak and its resolution regardless of treatment favour a developmental explanation for most babies, while a minority may have a specific cause such as cow's milk protein allergy; distinguishing these groups in advance is difficult.",
        },
        discriminate: "If colic were mainly a gut disorder, would gut-directed treatments consistently shorten crying compared with placebo?",
        limits: "Crying is hard to measure objectively, parents' reports vary, and the natural improvement with age makes any treatment look effective.",
        claims: ["PDP-CRY-010"],
      },
    ],
  },
  sources: [S.cksColic, S.ukGuidance, S.textbook],
  claims: [
    { id: "PDP-CRY-010", text: "Normal infant crying and its developmental peak; infant colic, its common teaching definition, natural history and proposed mechanisms; feeding causes including reflux and cow's milk protein allergy; infective and painful surgical causes including intussusception, incarcerated hernia, testicular torsion and hair tourniquet; red flag features; and the link between persistent crying, parental exhaustion and abusive head trauma. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PDP-CRY-001", text: "Infantile colic: onset and resolution before 5 months; recurrent prolonged crying or fussing without obvious cause that carers cannot prevent or resolve; no faltering growth, fever or illness; often late afternoon or evening, with knees drawn up, back arching, clenched fists. Self-limiting, cause not fully known; commonest in the first 6 weeks; equal in breast- and bottle-fed babies. Complications: carer stress, sleep deprivation, anxiety or depression, early stopping of breastfeeding and increased risk of maltreatment. Assess crying pattern, red flags, birth and feeding history, weight gain, winding, carer coping and support; examine for red flags, serial weights, orofacial problems and neurology. Manage with information and support, reassurance, holding, gentle motion, white noise, good winding, carer self-care and time out, continued breastfeeding, and follow-up by judgement. Seek paediatric advice if carers cannot cope, faltering growth is suspected, symptoms are severe, worsening or persist beyond 5 months, or an underlying cause needs secondary care.", source: "nice-cks-colic-infantile", locator: "CKS Colic - infantile: Summary", review: "unreviewed" },
    { id: "PDP-CRY-020", text: "Assessment of a crying baby with history, growth and full undressed examination; observations and urine testing in febrile or unwell infants; sepsis assessment in young infants; ultrasound for suspected intussusception; reassurance, soothing advice and parental support in colic, including putting the baby down safely, never shaking, health visitor involvement and screening for postnatal depression; specialist advice for suspected cow's milk protein allergy; urgent surgical referral for surgical causes; and safeguarding procedures for unexplained injury. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
