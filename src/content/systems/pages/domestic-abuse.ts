import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Domestic abuse: a safeguarding presentation built as a decision pathway, covering clinical recognition, safe
 * enquiry, documentation, risk assessment, referral and support, with children in the household considered. No
 * graphic detail. Teaching draft, not clinically reviewed. Legal and procedural points come from general UK teaching
 * and have not yet been checked against UK guidance or legislation.
 */
export const domesticAbuse: TopicPage = {
  slug: "domestic-abuse",
  vignette: {
    text:
      "A 29-year-old woman who is 24 weeks pregnant attends the GP surgery for the third time in two months, this time with low mood and poor sleep. She has missed two antenatal appointments. Her partner comes into the room, answers questions for her and says she is 'clumsy'. There is a fading bruise on her upper arm. When her partner steps out to move the car, she seems anxious and keeps checking the door.",
    question: "What might be going on, and how should the doctor respond?",
    reveal:
      "Repeated attendances, low mood, missed antenatal care, a partner who speaks for her and an unexplained injury in pregnancy together raise concern about domestic abuse, which often starts or escalates in pregnancy. The doctor should find a safe way to see her alone (for example asking the partner to wait while she gives a urine sample), ask directly and kindly, believe and document what she says, assess immediate risk to her and the baby, and offer referral to specialist domestic abuse support. Because she is pregnant, the unborn baby and any other children in the household are considered for safeguarding, and the safeguarding lead is involved.",
  },
  summary: {
    beginner:
      "Domestic abuse is when a partner, ex-partner or family member hurts, frightens or controls someone. It is not only physical: it includes threats, controlling money or contact with friends, and sexual or emotional abuse. It is common, happens to people of every background and gender, and often gets worse over time. People rarely say so straight away, so doctors watch for clues, ask in private, listen, write things down carefully and help the person reach specialist support. Children who live with domestic abuse are harmed by it too.",
    student:
      "Domestic abuse covers physical, sexual, psychological and emotional, and economic abuse, and controlling or coercive behaviour, between people aged 16 or over who are personally connected (partners, ex-partners, family). Clinical clues: repeated attendances, injuries that do not fit the story or are in different stages of healing, delay in seeking help, chronic pain and unexplained symptoms, depression, anxiety, self-harm, substance misuse, sexual health problems, missed appointments, and a partner who will not leave. Pregnancy is a time of increased risk. Response: see the person alone with a professional interpreter if needed (never a family member), ask directly, validate, document verbatim with a body map, assess risk with a structured tool such as the DASH checklist, refer high-risk cases to a multi-agency risk assessment conference (MARAC) and to an independent domestic violence adviser (IDVA), make a safety plan, and consider children in the household. Call the police if there is immediate danger.",
    advanced:
      "The pattern of control, not any single incident, is the core of the harm, and it can exist without any physical injury. Separation is a high-risk period. Non-fatal strangulation is a strong marker of future serious harm and should never be dismissed because there are no marks. Information sharing balances confidentiality against risk: sharing with consent is preferred, but disclosure without consent can be justified to prevent serious harm, and child safeguarding duties override adult confidentiality. Records must not expose the patient, for example through online record access by a controlling partner.",
  },
  normal: {
    beginner: "In a healthy relationship people feel safe, can see friends and family, make their own choices and disagree without fear.",
    student: "Healthy relationships allow autonomy over money, contact, health care, sex and reproduction. Clinicians are often the only professionals a person sees alone, which makes routine and selective enquiry important.",
    advanced: "Survivors may stay for complex reasons: fear of escalation, children, finances, immigration status, isolation or love. Supporting choice and safety, rather than insisting on leaving, keeps engagement.",
  },
  keyPoints: [
    "Domestic abuse includes coercive control, not only physical violence.",
    "Clues: repeated attendances, injuries that do not fit, low mood, missed appointments, a controlling partner.",
    "Ask alone, ask directly, believe, and document in the person's own words.",
    "Assess risk; high risk goes to a multi-agency conference and specialist support.",
    "Always consider children and pregnancy; call the police if there is immediate danger.",
  ],
  mechanism: [
    {
      id: "contact",
      kind: "trigger",
      label: "Healthcare contact with a person who may be experiencing abuse",
      why: {
        beginner: "Health workers often see people being abused before anyone else does.",
        student: "Abuse is common and usually hidden; the trigger may be an injury, a mental health problem, pregnancy care, or a pattern noticed over several visits.",
      },
      claims: ["OTP-DOM-010"],
    },
    {
      id: "control",
      kind: "process",
      label: "Controlling or coercive behaviour isolates and frightens",
      from: [{ id: "contact", verb: "may hide a pattern of", type: "causes" }],
      why: {
        beginner: "The abuser controls money, phones, friends or where the person goes, and makes them afraid.",
        student: "Isolation, monitoring, threats, economic control and humiliation; it reduces the person's ability to seek help and attend appointments.",
      },
      claims: ["OTP-DOM-010"],
    },
    {
      id: "harm",
      kind: "process",
      label: "Physical, sexual and emotional harm",
      from: [{ id: "control", verb: "is enforced through", type: "causes" }],
      why: {
        beginner: "The person may be hurt physically or sexually, or put down and threatened.",
        student: "Physical and sexual violence, often escalating in frequency and severity, especially in pregnancy and around separation.",
      },
      claims: ["OTP-DOM-010"],
    },
    {
      id: "injury",
      kind: "sign",
      label: "Injuries that do not fit the story, in different stages of healing",
      from: [{ id: "harm", verb: "leaves", type: "reveals" }],
      why: {
        beginner: "Bruises or injuries with a vague or changing explanation can be a clue.",
        student: "Injuries to the face, neck, arms, breasts or abdomen, defensive injuries, delay in presenting, and a minimising or absent explanation.",
      },
      claims: ["OTP-DOM-010"],
    },
    {
      id: "health",
      kind: "symptom",
      label: "Low mood, anxiety, chronic pain and repeated attendances",
      from: [
        { id: "control", verb: "wears down health, causing", type: "causes" },
        { id: "harm", verb: "adds trauma, causing", type: "causes" },
      ],
      uncertain: true,
      why: {
        beginner: "Living in fear often shows as worry, sadness, poor sleep, pain or many visits to the doctor.",
        student: "Depression, anxiety, post-traumatic stress, self-harm, substance misuse, chronic pelvic or abdominal pain, sexual health problems and poor engagement with care; the links run through chronic stress and are not specific.",
      },
      claims: ["OTP-DOM-010"],
    },
    {
      id: "enquiry",
      kind: "process",
      label: "Safe, direct enquiry with the person alone",
      from: [
        { id: "injury", verb: "should prompt", type: "causes" },
        { id: "health", verb: "should prompt", type: "causes" },
      ],
      predict: "Why should a partner or family member never interpret for this conversation?",
      why: {
        beginner: "The doctor finds a private moment, asks gently but clearly, and listens without judging.",
        student: "See the person alone, use a professional interpreter, ask direct questions ('Are you ever afraid of anyone at home?'), believe and validate, and document verbatim with a body map; avoid putting the person at greater risk.",
      },
      claims: ["OTP-DOM-020"],
    },
    {
      id: "risk",
      kind: "lab",
      label: "Structured risk assessment identifies high risk",
      from: [{ id: "enquiry", verb: "after disclosure leads to", type: "reveals" }],
      why: {
        beginner: "Asking a set list of questions helps show how dangerous the situation is.",
        student: "A structured checklist such as DASH covers escalation, strangulation, threats to kill, separation, pregnancy, weapons and children; high risk prompts referral to MARAC and an IDVA. Professional judgement can also define high risk.",
      },
      claims: ["OTP-DOM-020"],
    },
    {
      id: "refer",
      kind: "process",
      label: "Safety plan, specialist referral and safeguarding of children",
      from: [{ id: "risk", verb: "guides", type: "causes" }],
      why: {
        beginner: "The doctor helps the person plan how to stay safe and connects them with specialist services; if children are involved, they are protected too.",
        student: "Offer specialist domestic abuse services and IDVA referral; share information with consent where possible, or without consent where needed to prevent serious harm; refer children (including the unborn baby) to children's social care; police if in immediate danger.",
      },
      claims: ["OTP-DOM-020"],
    },
    {
      id: "serious",
      kind: "complication",
      label: "Escalating injury, harm to children, suicide or homicide",
      from: [{ id: "harm", verb: "if unrecognised can escalate to", type: "risk" }],
      why: "Abuse tends to escalate; missed opportunities can end in serious injury, pregnancy loss, harm to children, suicide or homicide.",
      claims: ["OTP-DOM-010"],
    },
  ],
  mindMap: [
    { label: "Forms of abuse", items: ["Coercive control", "Physical", "Sexual", "Emotional and psychological", "Economic", "Honour-based abuse", "Forced marriage"] },
    { label: "Clinical clues", items: ["Repeated attendances", "Injury not fitting story", "Delay in presenting", "Low mood, anxiety, self-harm", "Chronic pain", "Missed appointments", "Partner who will not leave"] },
    { label: "Higher-risk times", items: ["Pregnancy", "After birth", "Separation", "Escalating frequency"] },
    { label: "Red flags", items: ["Strangulation", "Threats to kill", "Weapons", "Escalation", "Children at risk", "Immediate danger"] },
    { label: "Response", items: ["See alone", "Professional interpreter", "Ask directly", "Document verbatim", "Body map", "Risk checklist", "IDVA and MARAC", "Children's social care"] },
  ],
  presentation: {
    symptoms: [
      { text: "Low mood, anxiety, poor sleep or self-harm without an obvious cause", node: "health", presents: ["altered-mood", "feeling-anxious", "sleep-problems", "self-harm-presentation"] },
      { text: "Chronic pelvic or abdominal pain and repeated unexplained symptoms", node: "health", presents: ["pelvic-pain", "medically-unexplained-symptoms-presentation"] },
      { text: "Missed appointments, especially antenatal care", node: "control", presents: ["normal-pregnancy-and-antenatal-care"] },
      { text: "Disclosure of fear of a partner or family member", node: "enquiry", claims: ["OTP-DOM-020"] },
    ],
    signs: [
      { text: "Bruises or injuries that do not fit the explanation", node: "injury", presents: ["bruising", "minor-trauma"] },
      { text: "Partner who answers for the patient and will not leave", node: "control" },
      { text: "Marks or voice change after attempted strangulation, or none despite the history", node: "risk", claims: ["OTP-DOM-020"] },
      { text: "Signs of substance misuse as a way of coping", node: "health", presents: ["substance-misuse"] },
    ],
    labs: [
      { text: "Structured risk checklist score indicating high risk", node: "risk", claims: ["OTP-DOM-020"] },
      { text: "Imaging of injuries where clinically needed", node: "injury" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Private, direct enquiry and a careful history",
        shows: {
          beginner: "Whether the person is being hurt or controlled, and whether they are safe now.",
          student: "Disclosure, the pattern and duration of abuse, immediate danger, children in the household, pregnancy, and the person's wishes.",
        },
        node: "enquiry",
        claims: ["OTP-DOM-001", "OTP-DOM-020"],
      },
      { test: "Examination of injuries with a body map and accurate notes", shows: "Site, size, colour and description of injuries, in neutral words, with the person's own account recorded verbatim.", node: "injury", claims: ["OTP-DOM-020"] },
    ],
    confirmatory: [
      { test: "Structured risk assessment, for example the DASH checklist", shows: "Level of risk, guiding referral to MARAC and an IDVA.", node: "risk", claims: ["OTP-DOM-020"] },
    ],
    definitive: [
      { test: "Multi-agency risk assessment and specialist domestic abuse service assessment", shows: "A shared safety plan across health, police, housing and social care for high-risk cases.", node: "refer", claims: ["OTP-DOM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Immediate danger: call the police, keep the person and any children safe, and treat injuries", claims: ["OTP-DOM-001", "OTP-DOM-020"] },
      { action: "Make it safe to talk: see the person alone, use a professional interpreter, never a family member or partner", claims: ["OTP-DOM-001", "OTP-DOM-020"] },
    ],
    firstLine: [
      { action: "Respond to disclosure: listen, believe, say it is not their fault, explain confidentiality and its limits, and document carefully", claims: ["OTP-DOM-001", "OTP-DOM-020"] },
      { action: "Assess risk and agree a safety plan; offer referral to specialist domestic abuse services and helplines", claims: ["OTP-DOM-001", "OTP-DOM-020"] },
    ],
    definitive: [
      { action: "High risk: refer to MARAC and an IDVA, ideally with consent; share information without consent where needed to prevent serious harm", claims: ["OTP-DOM-001", "OTP-DOM-020"] },
      { action: "Treat linked health problems (mental health, substance misuse, sexual health) and arrange follow-up", claims: ["OTP-DOM-020"] },
    ],
    escalation: [
      { action: "Children in the household or pregnancy: discuss with the safeguarding lead and refer to children's social care", claims: ["OTP-DOM-001", "OTP-DOM-020"] },
      { action: "Protect the record: avoid entries that a controlling partner could see through shared access, following local practice", claims: ["OTP-DOM-001", "OTP-DOM-020"] },
    ],
  },
  reasoning: [
    { answer: "In a healthy relationship people are safe and free to make their own choices about money, contact, health and sex." },
    { answer: "A partner or family member uses control, threats and violence to dominate the person." },
    { answer: "Injury, mental illness, chronic pain, poor engagement with care, harm to children, and escalation to serious injury or death." },
    { answer: "Repeated attendances, injuries that do not fit, low mood or anxiety, missed appointments and a partner who will not leave." },
    { answer: "Most likely: the clues reflect abuse that is not yet disclosed. Also consider: genuine accidents, bleeding disorders or medicines causing bruising, and primary mental illness; these do not rule abuse out. Must not miss: imminent danger and children at risk." },
    { answer: "Strangulation, threats to kill, weapons, escalation, recent separation, pregnancy, children at risk, and immediate danger." },
    { answer: "Ask safely, document, assess risk, refer to specialist support and MARAC when high risk, and safeguard children." },
    { answer: "Immediate danger, children or pregnancy, lack of capacity, or the person declining help change who is involved and whether information is shared without consent." },
  ],
  twist: {
    change: "On a later visit she says her partner put his hands around her neck last week, but there are no marks and she does not want the police involved.",
    consequence: "Non-fatal strangulation is a high-risk marker even without marks. The doctor documents it, completes a risk assessment, explains that risk this high and the unborn baby may justify sharing information without consent, and involves the safeguarding lead and MARAC.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how coercive control can harm a person's health without any physical injury.",
      prompt: "Think about isolation, fear and access to care.",
      keyPoints: ["Isolation from support", "Chronic fear and stress", "Depression, anxiety and post-traumatic stress", "Restricted access to health care and medicines", "Missed appointments and untreated illness"],
      model: "Coercive control isolates the person, keeps them afraid and restricts money, movement and contact. Chronic stress and fear contribute to depression, anxiety and post-traumatic stress, while control over appointments, medicines and contraception leaves illness and pregnancy care neglected.",
      rule: "Control harms health even without bruises.",
    },
    q2: {
      kind: "recognition",
      stem: "A 35-year-old man attends the emergency department with a wrist injury he says came from a fall. It is his fourth injury this year. He seems anxious, and his partner phones him repeatedly during the consultation.",
      prompt: "What should the clinician consider and do?",
      keyPoints: ["Repeated injuries", "Controlling partner behaviour", "Domestic abuse affects men too", "Ask alone and directly", "Document and offer support"],
      model: "Domestic abuse, which affects people of any gender. The clinician should ask privately and directly, record his account and the injuries, assess risk and offer referral to specialist support, considering any children at home.",
      answerLabel: "Possible domestic abuse",
      rule: "Repeated injury plus control: ask about abuse, whoever the patient is.",
    },
    q3: {
      kind: "discrimination",
      stem: "A woman discloses abuse by her partner. Which finding most strongly suggests a high risk of serious harm?",
      lead: "Which is the strongest marker of high risk?",
      options: [
        { text: "A recent attempt to strangle her", why: "Correct. Non-fatal strangulation is a strong predictor of future serious harm." },
        { text: "The partner checks her phone", why: "Controlling, and harmful, but on its own a weaker marker than strangulation.", errorType: "discrimination" },
        { text: "They argue about money", why: "Common in many relationships; not a specific high-risk marker.", errorType: "threshold" },
        { text: "She has had previous counselling", why: "Not a risk marker.", errorType: "knowledge" },
        { text: "No visible injuries today", why: "Absence of injury does not mean low risk.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Strangulation, threats to kill, weapons, escalation, separation and pregnancy all raise risk; strangulation is among the strongest.",
      rule: "Strangulation means high risk.",
    },
    q4: {
      kind: "investigation",
      stem: "A woman discloses domestic abuse to you during a consultation. She has two young children.",
      lead: "Which is the most useful next step in assessing her situation?",
      options: [
        { text: "A structured risk assessment, such as the DASH checklist", why: "Correct. It grades risk and guides referral." },
        { text: "Asking her partner for his account", why: "Could put her at greater risk and breaches confidentiality.", errorType: "application" },
        { text: "A full skeletal survey", why: "A child protection investigation, not an assessment of adult risk.", errorType: "knowledge" },
        { text: "Waiting until she has visible injuries", why: "Risk can be high without injury; delay is dangerous.", errorType: "threshold" },
        { text: "Psychiatric referral before anything else", why: "Mental health support may help, but safety and risk come first.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "After disclosure, assess risk with a structured tool and professional judgement, then act on it, including for the children.",
      rule: "Disclosure: assess risk next.",
    },
    q5: {
      kind: "management",
      stem: "A woman with a high-risk score after disclosing abuse asks you not to tell anyone. She lives with her partner and their 4-year-old son.",
      lead: "What is the most appropriate action?",
      options: [
        { text: "Explain that you need to share information to protect her son and her, involve the safeguarding lead, and refer", why: "Correct. Child safeguarding and serious risk can justify sharing without consent; tell her what you are doing and why." },
        { text: "Respect her wishes and take no action", why: "Ignores serious risk and the child's safety.", errorType: "application" },
        { text: "Confront the partner at the next appointment", why: "Unsafe and not the clinician's role.", errorType: "application" },
        { text: "Advise her that she must leave him today", why: "Separation can raise risk; support her choices with a safety plan.", errorType: "mechanism" },
        { text: "Record it and review in three months", why: "Too slow for high risk with a child at home.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Confidentiality is important but not absolute: serious risk and children's safety justify sharing, done openly where safe.",
      rule: "Children at risk outweigh adult confidentiality.",
      safetyCritical: true,
    },
  },
  levels: {
    "Healthcare contact with a person who may be experiencing abuse": { beginner: "A patient who may be being abused" },
    "Controlling or coercive behaviour isolates and frightens": { beginner: "Being controlled and made afraid" },
    "Physical, sexual and emotional harm": { beginner: "Being hurt" },
    "Injuries that do not fit the story, in different stages of healing": { beginner: "Injuries that don't match the story" },
    "Low mood, anxiety, chronic pain and repeated attendances": { beginner: "Health suffers in many ways" },
    "Safe, direct enquiry with the person alone": { beginner: "Ask privately and kindly" },
    "Structured risk assessment identifies high risk": { beginner: "Work out how dangerous it is" },
    "Safety plan, specialist referral and safeguarding of children": { beginner: "Plan for safety and get help" },
    "Escalating injury, harm to children, suicide or homicide": { beginner: "It can get much worse" },
  },
  enquiry: {
    opening: "Routine enquiry about domestic abuse in some settings is widely taught, yet whether asking everyone changes outcomes is less clear than whether it increases disclosure.",
    questions: [
      {
        question: "Does routinely asking about domestic abuse improve safety, or only increase disclosure?",
        status: "debated",
        answer: {
          beginner: "Asking more people helps more of them speak up, but it is less certain whether that alone makes them safer.",
          student: "Routine enquiry, for example in antenatal care, increases identification. Whether it reduces later abuse or improves health depends on what follows: trained staff, safe settings and a clear route to specialist support.",
          advanced: "Trials of screening alone show increased identification with uncertain effects on harm, whereas programmes that combine clinician training with a direct referral pathway to an advocate show more promise. Outcomes such as safety are hard to measure and follow-up is difficult.",
        },
        discriminate: "Compare settings that ask routinely with and without a direct advocate referral pathway, measuring later harm rather than disclosure.",
        limits: "Abuse is under-reported, follow-up exposes participants to risk, and measures of safety are imperfect.",
        claims: ["OTP-DOM-010"],
      },
    ],
  },
  sources: [S.cksDomesticAbuse, S.ukGuidance, S.textbook],
  claims: [
    { id: "OTP-DOM-010", text: "Forms of domestic abuse including coercive control; its health consequences such as injury, depression, anxiety, chronic pain and poor engagement with care; higher-risk periods including pregnancy and separation; escalation to serious injury, suicide or homicide; and debate on routine enquiry. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OTP-DOM-001", text: "NICE CKS Domestic abuse (revised September 2023): abusive behaviour between people aged 16 or over who are personally connected, including physical, sexual, coercive or controlling, emotional, economic, technology-facilitated and 'honour'-based abuse; a child who sees, hears or experiences its effects is also a victim. Indicators include inconsistent health-seeking, unexplained injuries, functional and stress-related symptoms, gynaecological problems, depression, self-harm, substance misuse and an intrusive other person in consultations. Management: allow disclosure alone and in private with sensitive direct questions; explain confidentiality within safeguarding policy; assess immediate risk to the person and any children and give a basic safety plan; share information and refer to the police or specialist services by risk level and the person's wishes; offer follow-up; document clearly, accurately and safely.", source: "nice-cks-domestic-abuse", locator: "CKS Domestic abuse: Summary", review: "unreviewed" },
    { id: "OTP-DOM-020", text: "The general UK definition of domestic abuse between people aged 16 or over who are personally connected; safe enquiry alone with a professional interpreter; verbatim documentation with a body map; structured risk assessment such as the DASH checklist; referral of high-risk cases to MARAC and an IDVA; non-fatal strangulation as a high-risk marker; safety planning; information sharing with consent or without it to prevent serious harm; child safeguarding referral including the unborn baby; police involvement for immediate danger; and protection of records from shared access. Not yet checked against NICE or other UK guidance or legislation.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
