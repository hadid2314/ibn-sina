import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Worried parent: a situational presentation. The page follows the decision pathway when a parent or carer brings
 * a concern about their child: hearing the concern, assessing the child properly, and deciding between serious
 * illness, normal variation, a developmental or growth problem, parental anxiety or wellbeing needs, and
 * safeguarding concerns, with safety-netting throughout. Teaching draft, not clinically reviewed. Investigation and
 * management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const worriedParent: TopicPage = {
  slug: "worried-parent",
  vignette: {
    text:
      "A mother brings her 5-week-old daughter to the GP for the third time in two weeks because she cries a lot in the evenings. Previous visits found nothing wrong. The mother looks exhausted and tearful and says, 'I know you'll think I'm overreacting, but she just isn't right today.' The baby is feeding a little less than usual. Temperature 38.2 °C.",
    question: "How should the doctor respond to this mother's concern, and what must happen next?",
    reveal:
      "Take the concern seriously and assess the baby fully. A temperature of 38 °C or more in an infant under 3 months is a high-risk feature in UK teaching, and a parent saying their child is 'not right' is itself a warning sign, whatever happened at earlier visits. This baby needs same-day paediatric assessment for possible serious bacterial infection. The mother's exhaustion and tearfulness also matter: ask about her mood, sleep and support, because postnatal depression is common and treatable. Repeated attendances are a reason to look again, not to reassure by default.",
  },
  summary: {
    beginner:
      "Parents and carers know their child best and often notice first when something is wrong. A doctor seeing a worried parent listens carefully, checks the child properly, and then explains what they have found. Sometimes the child is seriously ill; often the child is well and the parent needs a clear explanation and to know what signs to look out for. Sometimes the parent is struggling themselves and needs support.",
    student:
      "The worried parent is a consultation skill and a clinical red flag. Elicit the parent's ideas, concerns and expectations; take a full history (including birth, feeding, development, immunisations and family and social history) and examine the child, including growth on the centile chart and observations. Possible outcomes: serious illness (parental concern that the illness is different from usual is a recognised warning feature); a specific condition needing treatment or referral; normal variation (crying, posseting, stool patterns, minor rashes, toddler diarrhoea, in-toeing) needing explanation; a developmental, growth or behavioural concern needing follow-up; parental anxiety, low mood or social stress needing support; or, uncommonly, safeguarding concerns including neglect or fabricated or induced illness. Every consultation ends with safety-netting: what to look for, when and where to return, ideally in writing.",
    advanced:
      "Reassurance works only when it addresses the parent's actual worry and follows an assessment the parent has seen; generic reassurance or over-investigation can both increase anxiety and attendance. Frequent attendance has many explanations, from a first-time parent without family support to unrecognised illness, parental mental health problems or, rarely, fabricated or induced illness, so it should prompt a structured review rather than a label. Health literacy, language and cultural expectations shape how concerns are expressed and how advice is understood.",
  },
  normal: {
    beginner: "Babies and children vary a lot: they cry, spit up milk, have odd-looking poos and grow at different rates, and most of this is normal.",
    student:
      "Normal infant crying increases over the first weeks and peaks at around 6 to 8 weeks before settling; posseting, variable stool frequency in breastfed infants and benign skin changes are common. Growth follows centile lines with some early movement; milestones have wide normal ranges.",
    advanced: "Parental anxiety is a normal adaptive response to responsibility for a dependent infant; it becomes a problem when it is persistent, disproportionate or impairs functioning.",
  },
  keyPoints: [
    "Take a parent's concern seriously: 'not their usual self' is a red flag for serious illness.",
    "Fever of 38 °C or more in an infant under 3 months needs same-day assessment.",
    "Explore ideas, concerns and expectations; examine fully and plot growth.",
    "Ask about the parent's own mood, sleep and support.",
    "End every consultation with clear safety-netting, preferably written.",
  ],
  mechanism: [
    {
      id: "concern",
      kind: "trigger",
      label: "A parent notices a change or a worry about their child",
      why: {
        beginner: "A parent sees something that worries them, such as a change in behaviour, feeding, crying or growth.",
        student: "Parents compare the child with their usual self and with other children; concern may reflect real illness, normal variation that is unfamiliar, information from others, or the parent's own stress.",
      },
      claims: ["PDP-WOR-010"],
    },
    {
      id: "ice",
      kind: "process",
      label: "Hear the concern: ideas, concerns and expectations",
      from: [{ id: "concern", verb: "is explored by asking about", type: "causes" }],
      predict: "Why does reassurance often fail if the doctor has not asked what the parent fears?",
      why: {
        beginner: "The doctor asks what the parent thinks is wrong, what they are most afraid of, and what they hope will happen.",
        student: "Specific fears (meningitis, cancer, cot death) shape what reassurance must address. Ask what is different today, and what has changed since previous visits.",
      },
      claims: ["PDP-WOR-010"],
    },
    {
      id: "assess",
      kind: "process",
      label: "Assess the child fully: history, observations, examination, growth",
      from: [{ id: "ice", verb: "guides", type: "causes" }],
      why: {
        beginner: "The doctor checks the child carefully, including temperature, breathing, heart rate and weight.",
        student: "Full history including birth, feeding, development, immunisations and family and social history; age-appropriate observations with a traffic-light approach to fever; examination; weight, length and head circumference on the centile chart.",
      },
      claims: ["PDP-WOR-020"],
    },
    {
      id: "serious",
      kind: "sign",
      label: "Red flags: unwell, febrile infant, faltering growth, regression",
      from: [{ id: "assess", verb: "may reveal", type: "reveals" }],
      why: {
        beginner: "Some findings mean the child needs urgent help or tests.",
        student: "Signs of serious illness (abnormal colour, responsiveness, breathing or circulation; fever in an infant under 3 months; non-blanching rash), faltering growth, loss of skills, persistent vomiting (especially bilious) or new neurological signs.",
      },
      claims: ["PDP-WOR-010", "PDP-WOR-020"],
    },
    {
      id: "normalvar",
      kind: "process",
      label: "Normal variation explained and safety-netted",
      from: [{ id: "assess", verb: "may show", type: "causes" }],
      why: {
        beginner: "Often the child is well, and the doctor explains why the thing that worried the parent is normal and what would change that.",
        student: "Common examples: infant crying and colic, posseting, stool changes, benign rashes, toddler diarrhoea, in-toeing, short-lived viral illnesses. Explain the mechanism, address the specific fear and give specific return advice.",
      },
      claims: ["PDP-WOR-020"],
    },
    {
      id: "parent",
      kind: "process",
      label: "Parental anxiety, low mood or stress needs support",
      from: [{ id: "ice", verb: "may uncover", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Sometimes the parent is exhausted, anxious or low and needs help for themselves.",
        student: "Postnatal depression and anxiety, isolation, housing, money or relationship problems can drive worry and repeated attendance; asking about them helps the parent and indirectly the child.",
      },
      claims: ["PDP-WOR-010"],
    },
    {
      id: "safeguard",
      kind: "process",
      label: "Patterns that raise safeguarding concerns",
      from: [{ id: "assess", verb: "may raise", type: "causes" }],
      why: {
        beginner: "Rarely, the pattern of visits or findings suggests the child may not be safe, and the doctor must act on this.",
        student: "Unexplained injuries, neglect (missed appointments, poor growth, unmet needs), or reported symptoms that are never observed and do not fit any illness (possible fabricated or induced illness). Discuss with the safeguarding lead and follow local procedures.",
      },
      claims: ["PDP-WOR-020"],
    },
    {
      id: "growth",
      kind: "lab",
      label: "Growth chart and targeted tests where findings point to a cause",
      from: [{ id: "assess", verb: "is checked with", type: "reveals" }],
      why: {
        beginner: "A growth chart and, if needed, simple tests help show whether the child is well.",
        student: "Centile chart trends, urine testing for infants with unexplained fever, and other investigations only when the history and examination point to them; unnecessary tests can increase anxiety.",
      },
      claims: ["PDP-WOR-020"],
    },
    {
      id: "missed",
      kind: "complication",
      label: "False reassurance misses illness; over-investigation feeds anxiety",
      from: [
        { id: "serious", verb: "if dismissed leads to", type: "risk" },
        { id: "normalvar", verb: "if poorly explained leads to", type: "risk" },
      ],
      why: "Dismissing a parent's concern, especially after repeated visits, can delay diagnosis of serious illness; vague reassurance or unnecessary tests can increase worry and attendance and damage trust.",
      claims: ["PDP-WOR-010"],
    },
  ],
  mindMap: [
    { label: "Serious illness", items: ["Sepsis or meningitis", "Urinary tract infection in infants", "Intussusception or volvulus", "Heart disease presenting with poor feeding", "Raised intracranial pressure"] },
    { label: "Common conditions", items: ["Viral illness", "Gastro-oesophageal reflux", "Cows' milk protein allergy", "Eczema", "Constipation"] },
    { label: "Normal variation", items: ["Infant crying and colic", "Posseting", "Stool changes", "Benign rashes", "Toddler diarrhoea", "In-toeing"] },
    { label: "Development and growth", items: ["Faltering growth", "Developmental delay", "Speech concerns", "Behaviour concerns"] },
    { label: "Parent and family", items: ["Postnatal depression or anxiety", "Isolation and lack of support", "Social stress", "Safeguarding concerns"] },
    { label: "Red flags", items: ["Parent says child is not right", "Fever under 3 months", "Non-blanching rash", "Bilious vomiting", "Faltering growth", "Loss of skills"] },
  ],
  presentation: {
    symptoms: [
      { text: "What exactly worries the parent, and what is different today", node: "ice" },
      { text: "Excessive crying in a young infant", node: "normalvar", presents: ["crying-baby"] },
      { text: "Poor feeding, vomiting or fewer wet nappies", node: "serious", presents: ["infant-feeding-problems", "vomiting"] },
      { text: "Fever, drowsiness or a rash", node: "serious", presents: ["fever", "the-sick-child"], claims: ["PDP-WOR-020"] },
      { text: "Concern about development, speech or behaviour", node: "assess", presents: ["abnormal-development-developmental-delay", "speech-and-language-problems", "behavioural-difficulties-in-childhood"] },
      { text: "Parent tearful, exhausted, anxious or isolated", node: "parent", presents: ["feeling-anxious", "mental-health-problems-in-pregnancy-or-postpartum"] },
    ],
    signs: [
      { text: "Abnormal colour, responsiveness, breathing or circulation", node: "serious", claims: ["PDP-WOR-020"] },
      { text: "Weight falling across centile lines", node: "growth", presents: ["faltering-growth-failure-to-thrive-presentation"] },
      { text: "Unexplained bruises or injuries, or a history that changes", node: "safeguard", presents: ["child-abuse-and-neglect"] },
    ],
    labs: [
      { text: "Growth centiles and their trend", node: "growth" },
      { text: "Urine testing in an infant with unexplained fever", node: "growth", claims: ["PDP-WOR-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Focused history including ideas, concerns and expectations, and a full examination with observations",
        shows: {
          beginner: "Whether the child is well or unwell, and what the parent is worried about.",
          student: "Traffic-light features in a febrile child; general appearance, hydration, rash, fontanelle; feeding and nappies; development; the parent's own wellbeing and support.",
        },
        node: "assess",
        claims: ["PDP-WOR-001", "PDP-WOR-020"],
      },
      { test: "Weight, length and head circumference plotted on the centile chart", shows: "Growth trend, faltering growth or abnormal head growth.", node: "growth", claims: ["PDP-WOR-020"] },
    ],
    confirmatory: [
      { test: "Targeted tests only when the assessment points to them (for example urine in a febrile infant)", shows: "Infection or another specific cause; avoids tests that add worry without changing management.", node: "growth", claims: ["PDP-WOR-020"] },
    ],
    definitive: [
      { test: "Review over time: planned follow-up with the GP or health visitor", shows: "Whether symptoms resolve, change or persist, which is often more informative than a single assessment.", node: "normalvar", claims: ["PDP-WOR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Any red flag (unwell child, fever of 38 °C or more under 3 months, non-blanching rash, bilious vomiting): same-day paediatric assessment or emergency care", claims: ["PDP-WOR-002", "PDP-WOR-020"] },
    ],
    firstLine: [
      { action: "Well child: explain the findings in plain words, address the specific fear, and give written safety-netting advice on warning signs, when to return and how to get help out of hours", claims: ["PDP-WOR-001", "PDP-WOR-020"] },
      { action: "Ask about the parent's mood, sleep and support; screen for postnatal depression and anxiety; involve the health visitor and signpost to support", claims: ["PDP-WOR-020"] },
    ],
    definitive: [
      { action: "Specific problems found: treat or refer (for example feeding support, developmental assessment, growth review)", claims: ["PDP-WOR-020"] },
      { action: "Arrange follow-up rather than repeated reassurance when the worry persists; continuity with the same clinician helps", claims: ["PDP-WOR-020"] },
    ],
    escalation: [
      { action: "Safeguarding concerns, including possible fabricated or induced illness: discuss with the named or designated safeguarding professional and follow local procedures", claims: ["PDP-WOR-020"] },
      { action: "Parent with severe low mood, thoughts of self-harm or of harming the baby: same-day mental health assessment", claims: ["PDP-WOR-020"] },
    ],
  },
  reasoning: [
    { answer: "Parents know their child's usual behaviour and are often the first to notice change; children vary widely in normal crying, feeding and growth." },
    { answer: "Worry can reflect real illness, unfamiliar normal variation, a developmental or growth problem, parental stress or, rarely, safeguarding concerns." },
    { answer: "Dismissing a valid concern delays diagnosis; poor explanation or over-investigation increases anxiety and attendance." },
    { answer: "A parent with a specific or vague worry, sometimes repeatedly; the child may look well or unwell." },
    { answer: "Most likely: normal variation or minor illness. Dangerous: sepsis, meningitis, urinary infection in infants, surgical causes, faltering growth. Also parental mental health and safeguarding concerns." },
    { answer: "Parent says the child is not right, fever under 3 months, abnormal observations, non-blanching rash, bilious vomiting, faltering growth, loss of skills, injuries without explanation." },
    { answer: "Hear the concern, assess fully, act on red flags, explain clearly, safety-net and support the parent." },
    { answer: "Red flags lead to same-day referral; persistent concern leads to follow-up; parental illness or safeguarding concerns change who needs to be involved." },
  ],
  twist: {
    change: "On a later visit the same baby is afebrile, alert and feeding well, and is gaining weight along her centile. She cries for several hours most evenings but settles with feeding and cuddling.",
    consequence: "This fits normal infant crying or colic: explain that crying peaks in the early weeks and then settles, offer coping strategies and health visitor support, check the mother's mood and give clear safety-netting advice.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a parent's statement that their child is 'not right' should change a clinician's assessment, even when observations seem near normal.",
      prompt: "What information does a parent have that a single examination lacks?",
      keyPoints: ["Parents know the child's usual behaviour", "Subtle changes in responsiveness and feeding come before abnormal observations", "Children compensate until late", "Parental concern is a recognised warning feature", "Lower the threshold to reassess and refer"],
      model: "A parent sees the child over time and knows their usual behaviour, so they notice early changes in responsiveness, feeding and cry that a brief examination may miss. Because children compensate until late, observations can stay near normal while illness progresses. Parental concern is therefore a recognised warning feature that should prompt careful reassessment and a lower threshold for referral.",
      rule: "Parent says not right: look again.",
    },
    q2: {
      kind: "recognition",
      stem: "A father brings his 7-week-old son because he seems sleepy and is feeding less. He was seen yesterday and reassured. Today the baby's temperature is 38.4 °C.",
      prompt: "What is the key risk and what should happen?",
      keyPoints: ["Infant under 3 months", "Temperature 38 °C or more", "Reduced feeding and drowsiness", "High risk of serious bacterial infection", "Same-day paediatric assessment"],
      model: "Fever of 38 °C or more in an infant under 3 months is a high-risk feature for serious bacterial infection such as sepsis, meningitis or urinary infection. He needs same-day paediatric assessment, whatever happened at the earlier visit.",
      answerLabel: "Possible serious bacterial infection",
      rule: "Under 3 months with fever: same-day paediatrics.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 6-week-old breastfed baby cries for 3 hours most evenings, draws up her legs and then settles. She feeds well, gains weight along her centile and examination is normal. Her mother is exhausted.",
      lead: "Which is the most likely explanation?",
      options: [
        { text: "Infant colic", why: "Correct. Excessive crying in a thriving, well infant with a normal examination, at the typical age." },
        { text: "Intussusception", why: "Usually older infants, with episodic pallor, vomiting and blood in the stool.", errorType: "discrimination" },
        { text: "Urinary tract infection", why: "Infants with UTI are usually unwell, febrile or not feeding.", errorType: "discrimination" },
        { text: "Cows' milk protein allergy", why: "Possible but usually with other features such as eczema, vomiting or blood in stool.", errorType: "discrimination" },
        { text: "Meningitis", why: "A well, feeding infant with normal examination does not fit.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "A thriving infant with normal examination and evening crying fits colic; support the mother and safety-net.",
      rule: "Thriving baby, evening crying: colic, support the parent.",
    },
    q4: {
      kind: "investigation",
      stem: "A mother is worried that her 10-month-old son is 'not eating enough'. He is active and meeting milestones.",
      lead: "What is the most useful first step to assess her concern?",
      options: [
        { text: "Plot his weight and length on the centile chart and review the trend", why: "Correct. Growth over time shows whether intake is adequate." },
        { text: "Full blood count and coeliac serology", why: "Only if growth or symptoms suggest a problem.", errorType: "sequencing" },
        { text: "Abdominal ultrasound", why: "No indication.", errorType: "application" },
        { text: "Refer to a dietitian straight away", why: "Assess growth first; many such concerns are reassured by a normal trend.", errorType: "sequencing" },
        { text: "Reassure without examining or weighing", why: "Reassurance without assessment does not address the concern.", errorType: "application" },
      ],
      correct: 0,
      explanation: "A normal growth trajectory is the best evidence that intake is adequate and is a powerful, specific reassurance.",
      rule: "Worried about eating: plot the growth.",
    },
    q5: {
      kind: "management",
      stem: "A first-time mother has brought her well 4-week-old baby to the surgery four times in two weeks with different worries. Examination and growth are normal. She says she cannot sleep even when the baby sleeps, and feels she is a bad mother.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Ask more about her mood and support, screen for postnatal depression and involve the health visitor", why: "Correct. Her symptoms suggest postnatal depression or anxiety, which is common and treatable." },
        { text: "Tell her the baby is fine and she should not keep coming back", why: "Dismissive and misses her own needs; it also discourages appropriate attendance.", errorType: "application" },
        { text: "Arrange blood tests for the baby to reassure her", why: "Unnecessary tests increase anxiety and do not address her wellbeing.", errorType: "application" },
        { text: "Make a safeguarding referral for frequent attendance", why: "Frequent attendance alone is not a safeguarding concern; assess and support first.", errorType: "threshold" },
        { text: "Refer the baby to paediatrics", why: "The baby is well with normal growth.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Repeated attendance with a well baby and maternal low mood and insomnia should prompt assessment of the mother's mental health and support.",
      rule: "Well baby, struggling parent: ask about the parent.",
      safetyCritical: true,
    },
  },
  levels: {
    "A parent notices a change or a worry about their child": { beginner: "A parent is worried" },
    "Hear the concern: ideas, concerns and expectations": { beginner: "Listen to what worries them" },
    "Assess the child fully: history, observations, examination, growth": { beginner: "Check the child properly" },
    "Red flags: unwell, febrile infant, faltering growth, regression": { beginner: "Signs of something serious" },
    "Normal variation explained and safety-netted": { beginner: "It is normal, and here is what to watch for" },
    "Parental anxiety, low mood or stress needs support": { beginner: "The parent needs help too" },
    "Patterns that raise safeguarding concerns": { beginner: "Worries about the child's safety" },
    "Growth chart and targeted tests where findings point to a cause": { beginner: "Growth chart and simple tests" },
    "False reassurance misses illness; over-investigation feeds anxiety": { beginner: "What goes wrong" },
  },
  enquiry: {
    opening: "Doctors are taught that parents are usually right, yet most children brought by worried parents turn out to be well.",
    questions: [
      {
        question: "How can a clinician reassure a worried parent in a way that lasts?",
        status: "debated",
        answer: {
          beginner: "Reassurance seems to work best when the doctor listens to the exact worry, checks the child in front of the parent and explains what they found.",
          student: "Studies of reassurance suggest that explaining findings and addressing the specific concern works better than general statements that all is well, and that normal test results alone often do not reduce anxiety.",
          advanced: "Much of the evidence comes from adult consultations; in paediatrics, parental health anxiety, previous experiences and access to care also shape whether reassurance holds.",
        },
        discriminate: "Would parents given a specific explanation and written safety-netting re-attend less for the same concern than those given general reassurance, without missing serious illness?",
        limits: "Outcomes such as anxiety and re-attendance are hard to measure, and serious illness is rare, so trials need to be large.",
        claims: ["PDP-WOR-010"],
      },
    ],
  },
  sources: [S.ng143, S.ng194, S.ukGuidance, S.textbook],
  claims: [
    { id: "PDP-WOR-010", text: "Parental concern as information about change from the child's usual self; normal variation in infant crying, feeding, stools and growth; why children compensate until late; parental anxiety, postnatal depression and social stress as drivers of concern and attendance; consequences of false reassurance and over-investigation; and research on reassurance. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PDP-WOR-001", text: "NICE NG194: listen carefully to parents' concerns about their baby and treat them as an important indicator of possible serious illness; consider the Baby Check scoring system to supplement assessment (especially remotely) and to help parents describe the baby; fever may be absent in young babies with serious infection, and a febrile baby is managed under the NICE fever guideline. Advise parents to seek advice if they think their baby is unwell and to call 999 if they think the baby is seriously ill.", source: "nice-ng194", locator: "Recommendations 1.3.12, 1.3.13, 1.4.1 to 1.4.5", review: "unreviewed" },
    { id: "PDP-WOR-002", text: "NICE NG143 (under 5s with fever): assess with the traffic light system; children with red features need urgent face-to-face assessment within 2 hours or specialist referral, amber features need face-to-face assessment or a safety net; test urine for urinary tract infection as set out in the UTI guideline; infants under 3 months need blood count, culture, CRP and urine testing, with lumbar puncture under 1 month and in unwell 1 to 3 month olds; consider immediate parenteral antibiotics with reduced consciousness and look for meningitis and herpes simplex encephalitis; antipyretics do not prevent febrile convulsions and should not be used for this purpose, nor solely to lower temperature, but may be used for distress; do not rely on response to antipyretics to judge severity.", source: "nice-ng143", locator: "Recommendations 1.2.3-1.2.14, 1.3.2-1.3.5, 1.4.2-1.4.8, 1.5.2-1.5.21, 1.6.1-1.6.5, 1.7.1", review: "unreviewed" },
    { id: "PDP-WOR-020", text: "Exploring ideas, concerns and expectations; full history, age-appropriate observations, traffic-light assessment of fever and examination; growth plotted on centile charts; urine testing in febrile infants and targeted tests only; same-day assessment for red flags including fever of 38 °C or more under 3 months; plain explanation and written safety-netting; asking about parental mood and screening for postnatal depression; health visitor involvement and follow-up; safeguarding procedures including possible fabricated or induced illness; same-day mental health assessment when a parent is at risk. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
