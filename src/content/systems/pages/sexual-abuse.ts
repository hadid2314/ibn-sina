import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Sexual abuse: a safeguarding presentation built as a decision pathway, covering clinical recognition (including
 * indirect presentations), safe and trauma-informed enquiry, awareness of forensic timing, immediate medical needs
 * (emergency contraception, HIV post-exposure prophylaxis, infection testing), referral to a sexual assault referral
 * centre and safeguarding services, documentation and support. No graphic detail. Teaching draft, not clinically
 * reviewed. Investigation, management, legal and procedural points come from general UK teaching and have not yet been
 * checked against UK guidance.
 */
export const sexualAbuse: TopicPage = {
  slug: "sexual-abuse",
  vignette: {
    text:
      "A 24-year-old woman sees her GP asking for the 'morning-after pill'. She is quiet and tearful and avoids eye contact. When asked gently whether anything has happened, she says she was at a party two nights ago, has gaps in her memory, and woke up somewhere she did not recognise. She thinks something happened to her without her agreement. She has not told anyone and does not know whether she wants to involve the police.",
    question: "What is happening, and what should the doctor do first?",
    reveal:
      "She is disclosing a probable recent sexual assault. The doctor should listen, believe and avoid judgement, check that she is safe now and treat any injury. Time matters for several reasons: emergency contraception and HIV post-exposure prophylaxis work best when started early, and the chance of collecting forensic evidence falls with time. She can be referred to (or can refer herself to) a sexual assault referral centre (SARC), which offers a forensic examination by a trained examiner, medical care and support, and can store evidence while she decides whether to report to the police; involving the police is her choice. The doctor should not perform a forensic examination, should record her account in her own words, consider infection testing and follow-up, offer referral to an independent sexual violence adviser (ISVA) and mental health support, and consider whether anyone else, such as a child, is at risk.",
  },
  summary: {
    beginner:
      "Sexual abuse is any sexual act done to someone without their free agreement, or to a child. It can happen to anyone, and is often by someone the person knows. People may say what has happened, or may come with other problems such as worries about pregnancy, infections, pain or low mood. The doctor's job is to listen, believe, keep the person safe, look after their health, and help them reach specialist services if they want.",
    student:
      "Sexual abuse and assault include rape, other sexual assault, child sexual abuse and child sexual exploitation, and abuse within intimate relationships. Recognition: direct disclosure, or indirect presentations (requests for emergency contraception, sexually transmitted infection (STI), pregnancy, pelvic pain, painful intercourse, anxiety, depression, self-harm, substance misuse, frequent attendance, sexualised behaviour in children). Safe enquiry: see the person alone, use a professional interpreter rather than family, ask open, non-leading questions, and record their words. Recent assault: think about forensic timing (evidence degrades, so refer promptly to a sexual assault referral centre (SARC), which accepts self-referral and does not require police involvement), emergency contraception, HIV post-exposure prophylaxis (PEP), hepatitis B vaccination and STI testing with follow-up. Safeguarding: children, and adults at risk, need a safeguarding referral; consider other children in the household. Support: an independent sexual violence adviser (ISVA), counselling and mental health services.",
    advanced:
      "Trauma responses shape presentation: freezing during an assault, delayed disclosure, inconsistent recall and a calm or flat manner are common and do not mean an account is untrue. Clinicians balance confidentiality and autonomy for capacitous adults against the duty to share information when a child or another person is at risk or there is serious crime; these thresholds are set out in professional and statutory guidance and in local procedures, and senior or safeguarding advice should be sought. Non-specialists should not take forensic samples or perform forensic examinations, because chain of evidence and examiner expertise matter.",
  },
  normal: {
    beginner: "Sexual activity should only happen when everyone involved freely agrees and is able to agree.",
    student:
      "Consent requires agreement by choice, with the freedom and capacity to make that choice. A person who is unconscious, severely intoxicated or coerced cannot consent. Children under 13 cannot consent in law, and sexual activity involving any child under 16 raises safeguarding questions.",
    advanced: "Consent is specific and can be withdrawn; legal definitions vary between the UK nations, so detail is taken from local legal and safeguarding guidance rather than memory.",
  },
  keyPoints: [
    "Listen, believe, do not judge; see the person alone and use a professional interpreter.",
    "Recent assault: refer promptly to a SARC; forensic opportunities fall with time and police involvement is the adult's choice.",
    "Do not perform a forensic examination yourself; record the account in the person's own words.",
    "Consider emergency contraception, HIV PEP, hepatitis B vaccination and STI testing with follow-up.",
    "Children, and adults at risk, need a safeguarding referral; consider others at risk.",
  ],
  mechanism: [
    {
      id: "contact",
      kind: "trigger",
      label: "A person affected by sexual abuse comes into contact with healthcare",
      why: {
        beginner: "Someone who has been sexually harmed sees a doctor or nurse, sometimes without saying why.",
        student: "Contact may be soon after an assault or years later, in primary care, sexual health, emergency, maternity, mental health or paediatric settings. Many people never disclose unless asked safely.",
      },
      claims: ["OTP-SXA-010"],
    },
    {
      id: "indirect",
      kind: "process",
      label: "Abuse is hidden behind another presenting problem",
      from: [{ id: "contact", verb: "often appears as", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The person may come with something else, like needing contraception, an infection, pain or feeling low.",
        student: "Emergency contraception requests, STI, pregnancy, pelvic pain, painful intercourse, anxiety, depression, self-harm, eating problems, substance misuse, frequent attendance; in children, behaviour change, sexualised behaviour, genital symptoms or STI. None is specific.",
      },
      claims: ["OTP-SXA-010"],
    },
    {
      id: "enquiry",
      kind: "process",
      label: "Safe, private, trauma-informed enquiry allows disclosure",
      from: [{ id: "contact", verb: "is opened by", type: "causes" }],
      predict: "Why might a person describe an assault calmly, or with gaps in their memory, even when it is true?",
      why: {
        beginner: "Asking gently, alone, with time and without judgement helps people feel safe enough to tell.",
        student: "See the person alone; use a professional interpreter; ask open, non-leading questions; explain confidentiality and its limits honestly; do not press for detail beyond what care requires; record their words verbatim.",
      },
      claims: ["OTP-SXA-010", "OTP-SXA-020"],
    },
    {
      id: "timing",
      kind: "process",
      label: "Decide whether the assault is recent or non-recent",
      from: [{ id: "enquiry", verb: "leads to deciding", type: "causes" }],
      why: {
        beginner: "If it happened recently, some treatments and evidence collection are time-sensitive.",
        student: "Recent assault: forensic evidence degrades with time and washing, so refer promptly to a SARC; emergency contraception and HIV PEP are time-limited. Non-recent abuse: focus on health needs, support, and whether anyone is still at risk.",
      },
      claims: ["OTP-SXA-020"],
    },
    {
      id: "risk",
      kind: "process",
      label: "Assess age, capacity and ongoing risk to the person or others",
      from: [{ id: "enquiry", verb: "requires assessing", type: "causes" }],
      why: {
        beginner: "The doctor checks whether the person, or any child, is still in danger, and whether the person can make their own decisions.",
        student: "A child, or an adult at risk, triggers a safeguarding referral. A capacitous adult decides about police reporting, unless others (especially children) are at risk or other legal thresholds apply. Ask about domestic abuse, coercion, exploitation and self-harm.",
      },
      claims: ["OTP-SXA-020"],
    },
    {
      id: "distress",
      kind: "symptom",
      label: "Distress, numbness, gaps in memory, or disclosure in the person's own words",
      from: [{ id: "enquiry", verb: "brings out", type: "reveals" }],
      why: {
        beginner: "People react in many ways: crying, seeming calm, feeling numb or not remembering clearly.",
        student: "Acute stress reactions, dissociation, shame and self-blame are common; memory gaps may reflect trauma or drug or alcohol facilitation. Presentation style does not indicate truthfulness.",
      },
      claims: ["OTP-SXA-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Pregnancy test, STI and blood-borne virus testing with follow-up",
      from: [{ id: "timing", verb: "is followed by", type: "reveals" }],
      why: {
        beginner: "Tests check for pregnancy and infections, now and again later.",
        student: "Baseline pregnancy test; STI testing and blood-borne virus testing (HIV, hepatitis B, syphilis, hepatitis C as indicated), repeated after window periods; usually arranged through the SARC or sexual health service.",
      },
      claims: ["OTP-SXA-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Ongoing abuse, pregnancy, infection and lasting trauma if missed",
      from: [
        { id: "indirect", verb: "if unrecognised leads to", type: "risk" },
        { id: "risk", verb: "if unaddressed leads to", type: "risk" },
      ],
      why: {
        beginner: "If no one notices or acts, the harm can continue and the effects can be lasting.",
        student: "Continuing abuse or exploitation, unintended pregnancy, untreated infection including HIV, post-traumatic stress disorder, depression, self-harm and substance misuse; harm to other children if risk is not shared.",
      },
      claims: ["OTP-SXA-010"],
    },
  ],
  mindMap: [
    { label: "Ways it presents", items: ["Direct disclosure", "Emergency contraception request", "STI or pregnancy", "Pelvic pain or painful intercourse", "Low mood, anxiety, self-harm", "Behaviour change in a child"] },
    { label: "Safe enquiry", items: ["See alone", "Professional interpreter", "Open, non-leading questions", "Honest about confidentiality", "Record own words"] },
    { label: "Recent assault", items: ["Prompt SARC referral", "Forensic window", "Emergency contraception", "HIV PEP assessment", "Hepatitis B vaccination"] },
    { label: "Safeguarding", items: ["Children", "Adults at risk", "Other children in household", "Domestic abuse", "Exploitation"] },
    { label: "Red flags", items: ["Immediate danger", "Child or young person", "Coercion or exploitation", "Suicidal thoughts", "Serious injury"] },
    { label: "Support", items: ["ISVA", "Counselling", "Mental health services", "Sexual health follow-up", "Police if the person chooses"] },
  ],
  presentation: {
    symptoms: [
      { text: "Direct disclosure, recent or non-recent", node: "enquiry", claims: ["OTP-SXA-020"] },
      { text: "Request for emergency contraception with distress or a vague history", node: "indirect", presents: ["contraception-request-advice", "unintended-pregnancy-and-termination"] },
      { text: "Pelvic pain, painful intercourse or genital symptoms", node: "indirect", presents: ["pelvic-pain", "painful-sexual-intercourse", "vaginal-discharge"] },
      { text: "Low mood, anxiety, self-harm or substance misuse", node: "harm", presents: ["altered-mood", "feeling-anxious", "self-harm-presentation", "substance-misuse"] },
      { text: "In a child: behaviour change or sexualised behaviour", node: "indirect", presents: ["child-abuse-and-neglect", "behavioural-difficulties-in-childhood"] },
    ],
    signs: [
      { text: "Distress, flat affect, dissociation or gaps in memory", node: "distress" },
      { text: "Injuries needing treatment (record, but leave forensic examination to trained examiners)", node: "timing", presents: ["minor-trauma"] },
      { text: "Signs of domestic abuse or control by a companion", node: "risk", presents: ["domestic-abuse"] },
    ],
    labs: [
      { text: "Positive pregnancy test", node: "tests", claims: ["OTP-SXA-020"] },
      { text: "STI or blood-borne virus infection on testing or follow-up", node: "tests", presents: ["urethral-discharge-and-genital-ulcers-warts"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Private, trauma-informed history: what care is needed now, when the assault happened, safety now, and the person's wishes",
        shows: {
          beginner: "What the person needs today and whether time-sensitive treatment or evidence collection matters.",
          student: "Time since assault (forensic and treatment windows), injuries, risk of pregnancy and infection, ongoing risk, capacity and age; record their own words, without pressing for detail beyond what care needs.",
        },
        node: "enquiry",
        claims: ["OTP-SXA-020"],
      },
      { test: "Pregnancy test", shows: "Existing pregnancy before emergency contraception decisions and later follow-up.", node: "tests", claims: ["OTP-SXA-020"] },
    ],
    confirmatory: [
      { test: "STI and blood-borne virus testing, usually via SARC or sexual health, with repeat testing after window periods", shows: "Infection acquired before or at the assault; window periods mean early negatives need repeating.", node: "tests", claims: ["OTP-SXA-020"] },
    ],
    definitive: [
      { test: "Forensic medical examination by a trained examiner at a SARC (or paediatric specialist service for children), with the person's consent", shows: "Documentation and evidence that can be stored while the person decides about reporting.", node: "timing", claims: ["OTP-SXA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Ensure immediate safety and treat injuries; call emergency services if the person is in immediate danger", claims: ["OTP-SXA-020"] },
      { action: "Listen and believe; explain options and the limits of confidentiality honestly; do not promise secrecy to a child", claims: ["OTP-SXA-020"] },
    ],
    firstLine: [
      { action: "Recent assault: offer prompt referral to a SARC (self-referral is possible and police involvement is not required); if they may want evidence collected, explain that washing or discarding clothing can lose it, while respecting their choices", claims: ["OTP-SXA-020"] },
      { action: "Emergency contraception: copper intrauterine device or oral options according to timing (levonorgestrel within 72 hours, ulipristal acetate within 120 hours, copper IUD within 5 days)", claims: ["OTP-SXA-001", "OTP-SXA-020"] },
      { action: "HIV post-exposure prophylaxis assessment as early as possible (within 72 hours), hepatitis B vaccination, and STI testing and follow-up via SARC or sexual health", claims: ["OTP-SXA-020"] },
    ],
    definitive: [
      { action: "Document carefully: date and time, who was present, the person's words, findings, and what was offered and decided", claims: ["OTP-SXA-020"] },
      { action: "Offer ongoing support: ISVA, counselling, mental health assessment (including suicide risk), and follow-up appointments", claims: ["OTP-SXA-020"] },
    ],
    escalation: [
      { action: "Child or young person: discuss with the safeguarding lead and refer to children's social care (and police); children are examined only by specialist paediatric services", claims: ["OTP-SXA-020"] },
      { action: "Adult at risk, coercion, exploitation or domestic abuse, or others at risk: safeguarding referral and senior advice on information sharing", claims: ["OTP-SXA-020"] },
    ],
  },
  reasoning: [
    { answer: "Sexual activity requires free, informed consent from someone with the capacity and age to give it." },
    { answer: "Sexual acts without consent, or with a child, cause physical and psychological harm, and abuse is often hidden." },
    { answer: "Injury, pregnancy, infection, post-traumatic stress, depression, self-harm, and continuing abuse of the person or others." },
    { answer: "Direct disclosure, or indirect presentations: emergency contraception, STI, pelvic pain, mental health problems, behaviour change in children." },
    { answer: "When indirect features are present: abuse among other explanations for the presenting problem. Most dangerous: ongoing abuse or exploitation of a child, immediate danger, suicidal risk, serious injury." },
    { answer: "Immediate danger, a child or young person, coercion or exploitation, suicidal thoughts, serious injury, a recent assault within time-limited treatment windows." },
    { answer: "Safety and medical care first; safe enquiry; time-sensitive referral to a SARC, emergency contraception and HIV PEP; safeguarding where required; support and follow-up." },
    { answer: "Time since assault, age, capacity, and risk to others change the urgency, who must be told, and whether the person's choice about police involvement is decisive." },
  ],
  twist: {
    change: "The person disclosing is a 12-year-old girl seen with abdominal pain, who says an adult family friend has been touching her.",
    consequence: "This is child sexual abuse: confidentiality cannot be kept. Listen without leading questions, record her words, ensure she is safe, discuss with the safeguarding lead and refer the same day to children's social care and the police. Any examination is by specialist paediatric services; consider other children in contact with the adult.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why someone who has been sexually assaulted may freeze during the assault, delay telling anyone, and give an account with gaps.",
      prompt: "Think about acute threat responses and how memory is laid down under extreme stress.",
      keyPoints: ["Freezing is an involuntary threat response", "Stress hormones disrupt how memories are encoded", "Alcohol or drugs may impair memory", "Shame, fear and self-blame delay disclosure", "Manner and recall do not indicate truthfulness"],
      model: "Under overwhelming threat many people freeze involuntarily rather than fight or flee. Extreme stress, and sometimes alcohol or drugs, disrupt how memories are encoded, so recall can be fragmented. Shame, fear of not being believed and self-blame delay disclosure. Clinicians should not judge credibility by manner or consistency.",
      rule: "Freezing, delay and gaps are common, not signs of untruth.",
    },
    q2: {
      kind: "recognition",
      stem: "A 15-year-old girl has had two STIs this year. She has a much older 'boyfriend' who buys her a new phone and gifts, she often misses school and has been found far from home late at night.",
      prompt: "What must be suspected and what should happen?",
      keyPoints: ["Recurrent STI in a young person", "Older partner, gifts, missing school and from home", "Child sexual exploitation", "Safeguarding lead and children's social care referral", "Sensitive engagement, health care and support"],
      model: "Child sexual exploitation. She needs sensitive, non-judgemental engagement, sexual health care, and discussion with the safeguarding lead and referral to children's social care (and police), even if she does not see herself as a victim.",
      answerLabel: "Child sexual exploitation",
      rule: "Young person, older partner, gifts and STIs: think exploitation.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 35-year-old woman has frequently attended her GP over two years with pelvic pain, painful intercourse, low mood and headaches, with normal investigations. Her partner always comes with her and answers for her.",
      lead: "What is the most important next step in assessment?",
      options: [
        { text: "See her alone and ask sensitively about her safety and relationships, including sexual abuse", why: "Correct. A controlling partner and unexplained recurrent symptoms can indicate domestic and sexual abuse." },
        { text: "Refer for diagnostic laparoscopy", why: "May be needed eventually, but misses the safety question.", errorType: "discrimination" },
        { text: "Diagnose medically unexplained symptoms and discharge", why: "Ignores features that suggest abuse.", errorType: "application" },
        { text: "Ask about abuse with the partner present", why: "Unsafe; enquiry must be private.", errorType: "application" },
        { text: "Start an antidepressant and review in three months", why: "Treats one symptom and misses the cause and the risk.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Recurrent unexplained gynaecological and mental health symptoms with a controlling partner should prompt private, safe enquiry.",
      rule: "Partner always answers: find a way to see the patient alone.",
    },
    q4: {
      kind: "investigation",
      stem: "A 22-year-old man discloses that he was sexually assaulted yesterday. He is physically well and wants to keep his options open about the police.",
      lead: "What is the most appropriate approach to examination and testing?",
      options: [
        { text: "Refer promptly to a SARC for forensic examination by a trained examiner, with infection testing and follow-up arranged", why: "Correct. Preserves forensic options and gives specialist medical care." },
        { text: "Perform a full genital examination and take swabs in the surgery", why: "Forensic examination should be done by trained examiners to protect evidence and the person.", errorType: "application" },
        { text: "No testing is needed because he is well", why: "Infection testing and PEP assessment are still needed.", errorType: "knowledge" },
        { text: "Wait until he has decided about the police before referring", why: "Forensic opportunities fall with time; SARCs can store evidence while he decides.", errorType: "sequencing" },
        { text: "HIV test today only, with no follow-up", why: "Window periods mean early negative tests need repeating.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "SARCs are open to all genders, accept self-referral and can collect and store evidence without police involvement.",
      rule: "Recent assault: SARC promptly, decide about police later.",
    },
    q5: {
      kind: "management",
      stem: "A 27-year-old woman says she was raped 40 hours ago by a man she met that night. She does not use contraception. She is in her GP surgery and is unsure about the police.",
      lead: "What is the most appropriate immediate plan?",
      options: [
        { text: "Offer SARC referral now, emergency contraception (including a copper IUD option) and urgent assessment for HIV PEP", why: "Correct. Addresses the time-sensitive forensic, pregnancy and HIV risks while respecting her choice about police." },
        { text: "Tell her she must report to the police before any care can be given", why: "Care does not depend on reporting; the decision is hers.", errorType: "application" },
        { text: "Emergency contraception only and reassurance", why: "Misses HIV PEP, infection follow-up, forensic options and support.", errorType: "knowledge" },
        { text: "Book a routine sexual health appointment next week", why: "PEP and forensic windows may be missed.", errorType: "sequencing" },
        { text: "Contact her family to support her", why: "Breaches confidentiality without her consent.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Time-sensitive needs come first, offered alongside choice, support and careful documentation.",
      rule: "Recent rape: SARC, contraception, PEP, support.",
      safetyCritical: true,
    },
  },
  levels: {
    "A person affected by sexual abuse comes into contact with healthcare": { beginner: "Someone harmed sees a doctor" },
    "Abuse is hidden behind another presenting problem": { beginner: "The harm is hidden behind another problem" },
    "Safe, private, trauma-informed enquiry allows disclosure": { beginner: "Asking safely helps people tell" },
    "Decide whether the assault is recent or non-recent": { beginner: "Recent or long ago?" },
    "Assess age, capacity and ongoing risk to the person or others": { beginner: "Is anyone still in danger?" },
    "Distress, numbness, gaps in memory, or disclosure in the person's own words": { beginner: "How the person reacts" },
    "Pregnancy test, STI and blood-borne virus testing with follow-up": { beginner: "Tests for pregnancy and infection" },
    "Ongoing abuse, pregnancy, infection and lasting trauma if missed": { beginner: "Harm that continues or lasts" },
  },
  enquiry: {
    opening: "Many people who have experienced sexual abuse never tell a health professional, even though they see one often.",
    questions: [
      {
        question: "Does routinely asking about abuse in health settings improve outcomes for people affected?",
        status: "debated",
        answer: {
          beginner: "Asking everyone about abuse helps more people tell, but it is less clear whether it makes their lives safer or healthier afterwards.",
          student: "Routine or targeted enquiry increases disclosure, particularly in maternity, mental health and sexual health settings, but evidence that it improves safety or health outcomes is mixed and depends on staff training and on services being available to refer to.",
          advanced: "Trials vary in setting, population and outcome measures; disclosure is easier to measure than safety or wellbeing, and benefits may depend more on the response than on the question.",
        },
        discriminate: "Trials comparing routine enquiry with a trained response pathway against usual care, measuring later safety, health and service use.",
        limits: "Hard-to-measure outcomes, underreporting, and ethical limits on control groups.",
        claims: ["OTP-SXA-010"],
      },
    ],
  },
  sources: [S.cksContraEmerg, S.ukGuidance, S.textbook],
  claims: [
    { id: "OTP-SXA-010", text: "Definitions and forms of sexual abuse (assault, child sexual abuse, exploitation, abuse within relationships); the general principle of consent including capacity and age; direct and indirect presentations; trauma responses including freezing, fragmented memory and delayed disclosure; consequences including pregnancy, infection, post-traumatic stress, depression and self-harm; and evidence on routine enquiry. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OTP-SXA-001", text: "NICE CKS Contraception - emergency (revised October 2025): consider emergency contraception after unprotected sex on any day of a natural cycle, after compromised hormonal contraception, from day 21 after childbirth (unless all lactational amenorrhoea criteria are met) and from day 5 after miscarriage, abortion or ectopic pregnancy. Three methods: copper intrauterine device (Cu-IUD), ulipristal acetate 30 mg and levonorgestrel 1.5 mg, each a single oral dose. Offer the Cu-IUD to all as the most effective method, within 5 days of the first unprotected sex in a cycle or within 5 days of the earliest estimated ovulation; otherwise consider ulipristal acetate (licensed within 120 hours) or levonorgestrel (licensed within 72 hours), taken as soon as possible, as oral methods are ineffective after ovulation. Exclude pregnancy, assess abuse and STI risk, and offer a regular method.", source: "nice-cks-contraception-emergency", locator: "CKS Contraception - emergency: Summary", review: "unreviewed" },
    { id: "OTP-SXA-020", text: "Response to sexual abuse in general UK terms: immediate safety and treatment of injuries; safe private enquiry with professional interpreters, open questions and verbatim documentation; prompt referral to a sexual assault referral centre (self-referral possible, police involvement not required, evidence can be stored) with forensic examination only by trained examiners; advice about evidence loss while respecting choice; pregnancy test; emergency contraception by timing (levonorgestrel within 72 hours, ulipristal acetate within 120 hours, copper IUD within 5 days); HIV PEP within 72 hours; hepatitis B vaccination; STI and blood-borne virus testing with repeat after window periods; ISVA, counselling and mental health support; safeguarding referral for children and adults at risk; specialist paediatric examination for children; senior advice on confidentiality and information sharing. Not yet checked against NICE, statutory guidance or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
