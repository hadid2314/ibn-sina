import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Child abuse and neglect: a safeguarding presentation built as a decision pathway, covering recognition of physical,
 * emotional and sexual abuse and neglect, safe enquiry, documentation and referral to the safeguarding lead and local
 * authority children's social care. No graphic detail. Teaching draft, not clinically reviewed. Investigation,
 * management, legal and procedural points come from general UK teaching and have not yet been checked against UK
 * guidance.
 */
export const childAbuseAndNeglect: TopicPage = {
  slug: "child-abuse-and-neglect",
  vignette: {
    text:
      "A 3-month-old baby is brought to the emergency department because her mother noticed 'marks' on her upper arms while changing her. The baby cannot yet roll over. Her mother is not sure how they happened and thinks the baby may have caught her arm in the cot. The marks are said to have been there for two days. The baby is feeding and alert, and has small bruises on both upper arms and one on her cheek.",
    question: "What is the concern, and what should happen next?",
    reveal:
      "Bruising in a baby who is not yet mobile is unusual and needs an explanation; here the history is vague, does not fit the baby's development, and there was a delay in seeking help. This raises concern about physical abuse, although other causes (such as a bleeding disorder) must be considered too. The doctor should treat the baby, record the history and findings carefully, discuss with the senior doctor and the safeguarding lead, and refer to local authority children's social care the same day. A child protection medical by a paediatrician follows, usually with blood tests for clotting, a skeletal survey and head imaging. The baby should stay somewhere safe while this is arranged. Siblings and other children in the household also need consideration.",
  },
  summary: {
    beginner:
      "Child abuse is when a parent, carer or other person harms a child, or fails to give the basic care a child needs (neglect). It can be physical, emotional or sexual, and children often experience more than one kind. Doctors may notice injuries that do not fit the story, children who are not growing or are left unwashed or unwell, or worrying changes in behaviour. The doctor's job is not to prove abuse but to notice, write down clearly what they see and hear, and share their concern with the people whose job it is to keep children safe.",
    student:
      "Maltreatment includes physical abuse (including abusive head trauma and fabricated or induced illness), emotional abuse (including exposure to domestic abuse), sexual abuse (including exploitation) and neglect (persistent failure to meet basic physical or psychological needs, the commonest form). Recognition rests on pattern: an injury inconsistent with the history or the child's development, a changing or absent explanation, delay in presentation, bruising in a non-mobile infant, injuries in protected areas, multiple injuries of different ages, faltering growth, poor hygiene or missed health care, and changes in behaviour. Response: ensure immediate safety and treat injuries, take a careful history (from the child alone where appropriate, without leading questions), document accurately, discuss with the safeguarding lead and refer to local authority children's social care, or police if a child is in immediate danger. A paediatrician performs a child protection medical; consider other children in the household.",
    advanced:
      "Thresholds and clinical uncertainty are the hard part: no single sign is diagnostic, and conditions such as bleeding disorders, osteogenesis imperfecta, birthmarks and some skin conditions can mimic abuse, so the investigation is designed to exclude mimics as well as find occult injury. Bias works in both directions, missing abuse in families who seem reassuring and over-suspecting families who are disadvantaged. A referral shares a concern for multi-agency assessment; it is not an accusation, and the threshold for referring is lower than the threshold for proof. Information sharing to protect a child is lawful in general terms, but the detail belongs to local procedures and statutory guidance.",
  },
  normal: {
    beginner: "Children need adults who keep them safe, fed, clean, warm, healthy, loved and in school. Most injuries in children are accidents that fit what the child can do at their age.",
    student:
      "Accidental injuries match the child's developmental stage and the mechanism described: non-mobile infants rarely bruise, while toddlers bruise over bony prominences such as the shins, knees and forehead. Responsive caregiving supports growth, development and emotional security.",
    advanced: "Development defines plausibility: what a child can do (roll, cruise, climb) limits what injuries an accident can explain, so a developmental history is part of every injury assessment in a young child.",
  },
  keyPoints: [
    "Ask: does the injury fit the history and the child's development?",
    "Bruising in a non-mobile infant needs explanation and safeguarding discussion.",
    "Neglect is the commonest form of maltreatment and is often cumulative.",
    "Document exactly what was seen and said, with times, a body map and the child's own words.",
    "Share concern with the safeguarding lead and children's social care; do not wait for proof.",
  ],
  mechanism: [
    {
      id: "care",
      kind: "trigger",
      label: "Child's safety depends on carers meeting their needs",
      why: {
        beginner: "Young children cannot protect themselves and depend on adults for food, safety, care and love.",
        student: "Risk rises with parental factors (substance misuse, mental illness, domestic abuse), child factors (young age, disability, prematurity) and social stress; most contacts with children are an opportunity to notice harm.",
      },
      claims: ["PDP-CAN-010"],
    },
    {
      id: "physical",
      kind: "process",
      label: "Physical abuse or fabricated or induced illness",
      from: [{ id: "care", verb: "is breached by", type: "causes" }],
      why: {
        beginner: "A carer injures the child, or makes up or causes illness in the child.",
        student: "Bruises, burns, fractures and head injury that the history does not explain; fabricated or induced illness shows as reported symptoms that are not seen by others or that do not fit any recognised condition.",
      },
      claims: ["PDP-CAN-010"],
    },
    {
      id: "neglect",
      kind: "process",
      label: "Neglect of basic physical, health or emotional needs",
      from: [{ id: "care", verb: "fails through", type: "causes" }],
      why: {
        beginner: "The child does not get enough food, warmth, cleanliness, supervision, medical care or affection over a long time.",
        student: "Faltering growth, poor hygiene, untreated dental decay or medical conditions, missed appointments and immunisations, inadequate supervision leading to repeated accidents.",
      },
      claims: ["PDP-CAN-010"],
    },
    {
      id: "emotional",
      kind: "process",
      label: "Emotional abuse, including exposure to domestic abuse",
      from: [{ id: "care", verb: "is damaged by", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The child is persistently frightened, rejected or made to feel worthless, or lives with violence between adults.",
        student: "Persistent emotional ill-treatment, including living with domestic abuse; effects on attachment and development vary between children and are hard to measure.",
      },
      claims: ["PDP-CAN-010"],
    },
    {
      id: "sexual",
      kind: "process",
      label: "Sexual abuse or exploitation",
      from: [{ id: "care", verb: "is breached by", type: "causes" }],
      why: {
        beginner: "A child is involved in sexual activity they cannot understand or agree to. It often shows only through behaviour or a child telling someone.",
        student: "Presentations include disclosure, sexualised behaviour inappropriate for age, genital symptoms, sexually transmitted infection or pregnancy in a young person, and behaviour change. Specialist services assess; examination is not done by non-specialists.",
      },
      claims: ["PDP-CAN-010"],
    },
    {
      id: "mismatch",
      kind: "sign",
      label: "Injury or finding that does not fit the history or development",
      from: [
        { id: "physical", verb: "shows as", type: "reveals" },
        { id: "neglect", verb: "shows as", type: "reveals" },
      ],
      predict: "A 4-month-old has a bruise on the ear and the parents give no explanation. What makes this concerning?",
      why: {
        beginner: "The injury is in an unusual place, the story changes or is missing, or the child is too young to have done it themselves.",
        student: "Bruising in a non-mobile infant; bruises on the ears, neck, cheeks, abdomen, buttocks or in patterns; multiple injuries of different ages; delay in seeking help; inconsistent or changing history; faltering growth and poor care.",
      },
      claims: ["PDP-CAN-010", "PDP-CAN-020"],
    },
    {
      id: "behaviour",
      kind: "symptom",
      label: "Change in behaviour, disclosure or frozen watchfulness",
      from: [
        { id: "emotional", verb: "shows as", type: "reveals" },
        { id: "sexual", verb: "shows as", type: "reveals" },
      ],
      why: {
        beginner: "The child may become withdrawn, scared, angry, wet the bed again, or tell someone what is happening.",
        student: "Withdrawal, fearfulness, aggression, regression, self-harm, running away, sexualised behaviour or a direct disclosure; none is specific, but each warrants careful enquiry.",
      },
      claims: ["PDP-CAN-010"],
    },
    {
      id: "workup",
      kind: "lab",
      label: "Child protection medical: clotting, skeletal survey, head imaging",
      from: [{ id: "mismatch", verb: "is investigated by", type: "reveals" }],
      why: {
        beginner: "Tests look for hidden injuries and check for medical conditions that could explain the findings.",
        student: "In young children with suspected physical abuse: full blood count and coagulation screen to exclude bleeding disorders, skeletal survey for occult fractures, neuroimaging for intracranial injury, and ophthalmology review for retinal haemorrhages, guided by the paediatrician.",
      },
      claims: ["PDP-CAN-010", "PDP-CAN-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Escalating harm, death, and lasting developmental and mental health effects",
      from: [
        { id: "mismatch", verb: "if missed leads to", type: "risk" },
        { id: "behaviour", verb: "if missed leads to", type: "risk" },
      ],
      why: {
        beginner: "If no one acts, harm can continue and get worse, and the effects can last into adult life.",
        student: "Minor 'sentinel' injuries can precede serious or fatal abuse; maltreatment is associated with later developmental delay, mental illness and difficulties in adult life.",
      },
      claims: ["PDP-CAN-010"],
    },
  ],
  mindMap: [
    { label: "Physical abuse", items: ["Bruising in a non-mobile infant", "Patterned injuries", "Burns or scalds with an unclear history", "Unexplained fractures", "Abusive head trauma", "Fabricated or induced illness"] },
    { label: "Neglect", items: ["Faltering growth", "Poor hygiene", "Untreated dental or medical problems", "Missed appointments and immunisations", "Inadequate supervision"] },
    { label: "Emotional abuse", items: ["Exposure to domestic abuse", "Rejection or humiliation", "Frozen watchfulness"] },
    { label: "Sexual abuse", items: ["Disclosure", "Sexualised behaviour", "Sexually transmitted infection in a child", "Child sexual exploitation"] },
    { label: "Red flags", items: ["History inconsistent with injury", "Delay in seeking help", "Changing explanation", "Injury not fitting development", "Child afraid to go home"] },
    { label: "Response", items: ["Ensure safety", "Document accurately", "Safeguarding lead", "Children's social care", "Police if immediate danger", "Child protection medical"] },
  ],
  presentation: {
    symptoms: [
      { text: "Vague, changing or absent explanation for an injury, or delay in seeking help", node: "mismatch", claims: ["PDP-CAN-020"] },
      { text: "Child tells someone about harm (disclosure)", node: "behaviour", presents: ["sexual-abuse"] },
      { text: "Withdrawn, fearful, aggressive or regressed behaviour", node: "behaviour", presents: ["behavioural-difficulties-in-childhood"] },
      { text: "Parent or carer affected by domestic abuse, substance misuse or mental illness", node: "emotional", presents: ["domestic-abuse", "substance-misuse"] },
    ],
    signs: [
      { text: "Bruises in a non-mobile infant or in unusual sites or patterns", node: "mismatch", presents: ["bruising"] },
      { text: "Burns or scalds that do not fit the history", node: "physical", presents: ["burns-presentation"] },
      { text: "Poor growth, poor hygiene, untreated tooth decay", node: "neglect", presents: ["faltering-growth-failure-to-thrive-presentation"] },
      { text: "Head injury or reduced consciousness in an infant", node: "physical", presents: ["head-injury", "decreased-loss-of-consciousness"] },
    ],
    labs: [
      { text: "Normal clotting with unexplained bruising", node: "workup", claims: ["PDP-CAN-020"] },
      { text: "Occult fractures of different ages on skeletal survey", node: "workup" },
      { text: "Intracranial bleeding on imaging", node: "workup" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History from carer and, where appropriate, from the child alone; developmental history; full examination with a body map",
        shows: {
          beginner: "Whether the story fits the injury and what the child can do, and any other marks or signs of poor care.",
          student: "Mechanism, timing, who was present, delay, consistency over time; developmental stage; growth; full skin and mouth examination; the child's own words recorded verbatim. Ask open questions, do not lead.",
        },
        node: "mismatch",
        claims: ["PDP-CAN-001", "PDP-CAN-020"],
      },
      { test: "Plot growth and check health records (immunisations, missed appointments, previous attendances)", shows: "Faltering growth, missed care, a pattern of repeated injuries.", node: "neglect", claims: ["PDP-CAN-020"] },
    ],
    confirmatory: [
      { test: "Full blood count and coagulation screen when bruising or bleeding is the concern", shows: "Excludes a bleeding disorder as an explanation.", node: "workup", claims: ["PDP-CAN-001", "PDP-CAN-020"] },
    ],
    definitive: [
      { test: "Child protection medical by a paediatrician, with skeletal survey, neuroimaging and ophthalmology in young children as indicated", shows: "Occult fractures, intracranial injury, retinal haemorrhages; documentation for multi-agency decision making.", node: "workup", claims: ["PDP-CAN-001", "PDP-CAN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat any injury or illness first and make sure the child is safe; if a child is in immediate danger, call the police", claims: ["PDP-CAN-020"] },
      { action: "Do not promise to keep secrets; explain that you may need to share information to keep the child safe", claims: ["PDP-CAN-020"] },
    ],
    firstLine: [
      { action: "Document contemporaneously: the history as given, who gave it, the child's own words, findings on a body map, times and who was present", claims: ["PDP-CAN-020"] },
      { action: "Discuss with a senior colleague and the named or designated safeguarding lead without delay", claims: ["PDP-CAN-020"] },
    ],
    definitive: [
      { action: "Refer to local authority children's social care the same day, by phone and then in writing; usually tell the carers about the referral unless doing so would increase the risk to the child", claims: ["PDP-CAN-001", "PDP-CAN-020"] },
      { action: "Contribute to multi-agency strategy discussion, assessment and child protection planning as requested", claims: ["PDP-CAN-020"] },
    ],
    escalation: [
      { action: "Consider siblings and other children in the household, who may also be at risk", claims: ["PDP-CAN-020"] },
      { action: "Suspected sexual abuse: refer to specialist services for examination; non-specialists should not examine genitalia for forensic purposes", claims: ["PDP-CAN-020"] },
      { action: "Look after yourself and colleagues: use supervision and debrief after difficult cases", claims: ["PDP-CAN-020"] },
    ],
  },
  reasoning: [
    { answer: "Children depend on carers for safety, food, health care, supervision and emotional security; accidental injuries fit their age and development." },
    { answer: "A carer harms the child physically, emotionally or sexually, or persistently fails to meet basic needs." },
    { answer: "Injury, faltering growth, poor health and disturbed development and behaviour, with risk of escalating harm and death." },
    { answer: "An injury that does not fit the story or development, delay in presentation, poor growth or care, behaviour change or disclosure." },
    { answer: "Most likely when concerning features are present: accidental injury with an incomplete history, neglect. Most dangerous: abusive head trauma and other serious physical abuse. Mimics: bleeding disorders, bone fragility, birthmarks, skin conditions." },
    { answer: "Bruising in a non-mobile infant, head injury in an infant, injuries of different ages, a changing story, a child afraid to go home, disclosure." },
    { answer: "Treat and make safe, document precisely, discuss with the safeguarding lead and refer to children's social care; the paediatrician completes the child protection medical." },
    { answer: "Immediate danger brings in the police; suspected sexual abuse goes to specialist services; other children in the household change who is assessed." },
  ],
  twist: {
    change: "The same baby's blood tests show a markedly prolonged clotting time and a family history of a bleeding disorder emerges.",
    consequence: "A bleeding disorder may explain the bruising, but it does not exclude abuse: the paediatrician and haematologist interpret the whole picture, and safeguarding discussion continues.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why bruising in a baby who cannot yet roll or crawl is treated differently from bruising on a toddler's shins.",
      prompt: "How does development limit the injuries an accident can explain?",
      keyPoints: ["Accidental bruising needs mobility", "Toddlers bruise over bony prominences from falls", "A non-mobile infant cannot generate those falls", "Bruising in a non-mobile infant needs an explanation", "Exclude mimics such as bleeding disorders"],
      model: "Accidental bruises come from the child's own movement: falls and bumps as they cruise and walk, usually over bony prominences such as shins and foreheads. A baby who cannot move independently rarely creates that kind of force, so a bruise needs an explanation that fits. Without one, it raises concern about inflicted injury, while bleeding disorders and skin conditions are also considered.",
      rule: "Injury must fit development.",
    },
    q2: {
      kind: "recognition",
      stem: "A 6-week-old is brought in floppy and drowsy after 'stopping breathing'. There are no external injuries and the history is vague. CT head shows subdural haemorrhages of different ages.",
      prompt: "What must be suspected and what happens next?",
      keyPoints: ["Encephalopathy in an infant without clear cause", "Subdural haemorrhages of different ages", "Abusive head trauma", "Resuscitate and treat; involve paediatric intensive care and neurosurgery", "Same-day safeguarding referral; skeletal survey and ophthalmology"],
      model: "Abusive head trauma must be suspected. The baby needs resuscitation and specialist care first. Safeguarding is started at once: discussion with the safeguarding lead, referral to children's social care and police, skeletal survey, ophthalmology review and clotting studies, with consideration of other children at home.",
      answerLabel: "Abusive head trauma",
      rule: "Unexplained infant encephalopathy: think abusive head trauma.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 2-year-old has several bruises of different colours on both shins and one on the forehead. He is walking and climbing, is growing well, and his mother says he is always falling over.",
      lead: "Which is the most likely explanation?",
      options: [
        { text: "Accidental bruising from normal toddler activity", why: "Correct. Bruises over bony prominences in an active, mobile, thriving toddler fit the history and development." },
        { text: "Physical abuse", why: "The sites and pattern fit normal accidents; concern would rise with unusual sites, patterns or an inconsistent story.", errorType: "discrimination" },
        { text: "Immune thrombocytopenia", why: "Would usually show petechiae and bruising in unusual sites without trauma.", errorType: "discrimination" },
        { text: "Neglect", why: "He is thriving and well cared for.", errorType: "reading" },
        { text: "Leukaemia", why: "No pallor, fatigue, lymphadenopathy or bone pain is described.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The question is always whether the injury fits the history and development; here it does, though it is still worth documenting.",
      rule: "Shins and foreheads in a toddler: usually accidents.",
    },
    q4: {
      kind: "investigation",
      stem: "A 5-month-old has unexplained bruising on the ear and neck. A safeguarding referral has been made.",
      lead: "Which investigation is part of the initial medical assessment?",
      options: [
        { text: "Full blood count and coagulation screen", why: "Correct. A bleeding disorder must be considered before bruising is attributed to injury." },
        { text: "No investigations; refer only", why: "Medical assessment looks for mimics and occult injury.", errorType: "application" },
        { text: "Bone density scan", why: "Not a first-line test for unexplained bruising.", errorType: "knowledge" },
        { text: "Thyroid function tests", why: "Not relevant to bruising.", errorType: "knowledge" },
        { text: "Genital examination by the junior doctor", why: "Not indicated here, and specialist examination is needed when sexual abuse is suspected.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Blood count and clotting tests exclude a bleeding disorder; a skeletal survey and neuroimaging are also usually considered in infants.",
      rule: "Unexplained bruising: check clotting.",
    },
    q5: {
      kind: "management",
      stem: "A 10-year-old tells you that her stepfather hits her and asks you not to tell anyone. She has bruises on her back. She is medically well.",
      lead: "What is the most appropriate response?",
      options: [
        { text: "Listen, explain you must share this to keep her safe, document her words and discuss with the safeguarding lead today", why: "Correct. Confidentiality cannot be promised when a child is at risk of significant harm." },
        { text: "Promise to keep it secret to maintain trust", why: "Children must not be promised secrecy when they are at risk.", errorType: "application" },
        { text: "Confront the stepfather in the waiting room", why: "May increase the risk to the child and compromise the investigation.", errorType: "application" },
        { text: "Ask leading questions to establish exactly what happened", why: "Leading questions can harm the child and the investigation; detailed interviewing is for trained professionals.", errorType: "sequencing" },
        { text: "Arrange routine follow-up in four weeks", why: "Delays action when a child has disclosed harm.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Listen calmly, do not lead, explain honestly what happens next, record her words, and refer the same day.",
      rule: "Never promise secrecy to a child at risk.",
      safetyCritical: true,
    },
  },
  levels: {
    "Child's safety depends on carers meeting their needs": { beginner: "Children rely on adults to keep them safe" },
    "Physical abuse or fabricated or induced illness": { beginner: "Hurting a child, or faking illness" },
    "Neglect of basic physical, health or emotional needs": { beginner: "Not getting basic care" },
    "Emotional abuse, including exposure to domestic abuse": { beginner: "Being frightened or put down" },
    "Sexual abuse or exploitation": { beginner: "Sexual harm" },
    "Injury or finding that does not fit the history or development": { beginner: "An injury that does not fit the story" },
    "Change in behaviour, disclosure or frozen watchfulness": { beginner: "Changed behaviour, or the child tells" },
    "Child protection medical: clotting, skeletal survey, head imaging": { beginner: "Tests for hidden injuries and mimics" },
    "Escalating harm, death, and lasting developmental and mental health effects": { beginner: "Harm that gets worse or lasts" },
  },
  enquiry: {
    opening: "Small, apparently trivial injuries in babies are sometimes seen by professionals before a child is seriously harmed.",
    questions: [
      {
        question: "How well can minor 'sentinel' injuries predict later serious abuse?",
        status: "emerging",
        answer: {
          beginner: "Small bruises in babies are sometimes an early warning, but it is hard to know how often they lead to worse harm.",
          student: "Studies of infants with serious abuse often find earlier minor injuries that were seen but not acted on, which supports a low threshold for assessing bruising in non-mobile infants; how often a single sentinel injury predicts later abuse in the wider population is less certain.",
          advanced: "Looking back from serious cases inflates the apparent link, while looking forward requires large cohorts and consistent assessment; both approaches are affected by which injuries are recorded and investigated.",
        },
        discriminate: "In a large group of infants with minor bruising followed forward, how many go on to serious injury, and does assessment change that?",
        limits: "Case selection, inconsistent recording and ethical limits on observation make the true predictive value hard to measure.",
        claims: ["PDP-CAN-010"],
      },
    ],
  },
  sources: [S.cg89, S.ukGuidance, S.textbook],
  claims: [
    { id: "PDP-CAN-010", text: "Categories of child maltreatment (physical abuse including fabricated or induced illness, emotional abuse including exposure to domestic abuse, sexual abuse and exploitation, neglect); risk factors; features suggesting abuse, including injuries that do not fit the history or development and bruising in non-mobile infants; behavioural presentations; mimics such as bleeding disorders; consequences of maltreatment; and uncertainty about sentinel injuries. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PDP-CAN-001", text: "NICE CG89: suspect maltreatment (a serious level of concern, not proof) with bruising shaped like a hand, ligature, stick, teeth, grip or implement, and with bruising or petechiae not due to a medical condition when the explanation is unsuitable, for example in a child who is not independently mobile, multiple or clustered bruises, bruises of similar shape, bruises on non-bony parts of the body or face (eyes, ears, buttocks), or neck, ankle or wrist marks suggesting strangulation or ligatures. A child counts as independently mobile if they can crawl, bottom shuffle, pull to stand, cruise, climb or walk; age alone should not decide it. Also suspect it with a human bite unlikely to be from a young child, unexplained lacerations or scars, fractures without a bone-fragility condition or a suitable explanation (including fractures of different ages and occult fractures such as rib fractures in infants), unexplained intracranial injury especially under 3 years or with retinal haemorrhages or fractures, and unexplained retinal haemorrhages or spinal injury. An unsuitable explanation is implausible, inadequate or inconsistent with the presentation, development or other accounts; a cultural explanation does not justify hurting a child.", source: "nice-cg89", locator: "Recommendations 1.1.1 to 1.1.12 and Terms used in this guideline", review: "unreviewed" },
    { id: "PDP-CAN-020", text: "Response to suspected child maltreatment in general UK terms: treat and ensure safety, police if immediate danger, no promise of secrecy, open non-leading questions, contemporaneous documentation with body map and the child's words, discussion with the safeguarding lead, same-day referral to local authority children's social care with carers usually informed unless this increases risk, multi-agency strategy discussion, child protection medical with blood count, clotting, skeletal survey, neuroimaging and ophthalmology in young children, specialist services for suspected sexual abuse, consideration of siblings, and supervision for staff. Not yet checked against NICE, statutory guidance or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
