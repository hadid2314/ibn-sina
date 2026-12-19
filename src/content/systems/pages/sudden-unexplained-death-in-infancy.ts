import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Sudden unexplained death in infancy (SUDI): a situational presentation. The page follows the decision pathway
 * for the doctor (resuscitation, confirming death, telling and supporting the family, informing the coroner and the
 * joint agency response, careful history and agreed investigations), with safe sleep advice for prevention and the
 * reasons a cause is sought. Written without graphic detail. Teaching draft, not clinically reviewed. Legal,
 * procedural and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const suddenUnexplainedDeathInInfancy: TopicPage = {
  slug: "sudden-unexplained-death-in-infancy",
  vignette: {
    text:
      "Paramedics bring a 3-month-old baby boy to the emergency department with cardiopulmonary resuscitation in progress. His parents found him unresponsive in his cot this morning after his early feed. He had a mild cold for two days but was otherwise well, and was born at 35 weeks. His parents arrive shortly after the ambulance.",
    question: "What should the team do now, and what must happen if the baby cannot be resuscitated?",
    reveal:
      "The team continues full paediatric resuscitation and looks for reversible causes, while a named member of staff stays with the parents and keeps them informed. If resuscitation is unsuccessful, the senior clinician leads the decision to stop, ideally with the parents present if they wish. Death is confirmed, the parents are told clearly and with compassion, and they are offered time to hold their baby. Every sudden unexpected infant death is reported to the coroner and triggers the joint agency response: the paediatrician and police take a careful history, usually including a visit to where the baby died, and agreed samples are taken. Bereavement support begins at once. Many such deaths remain unexplained after full investigation.",
  },
  summary: {
    beginner:
      "Sudden unexplained death in infancy is when a baby who seemed well dies suddenly and unexpectedly, often during sleep. It is rare and devastating. Doctors try to resuscitate the baby, look after the family, and work with the coroner and police to understand why the baby died, without blaming the parents. Safer sleep advice, such as putting babies on their back in their own cot and keeping them away from smoke, lowers the risk for all babies.",
    student:
      "Sudden unexpected death in infancy (SUDI) describes the sudden death of an infant under 1 year that was not anticipated. After a full investigation (history, scene review, post-mortem examination and review of records) some have an explained cause (infection, metabolic disorder, cardiac arrhythmia, accidental asphyxia, inflicted injury); those that remain unexplained and occur in sleep are termed sudden infant death syndrome (SIDS). Most deaths occur in the first six months. Risk factors: prone or side sleeping, parental smoking in pregnancy or after birth, bed-sharing especially after alcohol or drugs or on a sofa, overheating, soft bedding, prematurity and low birth weight, male sex, and recent minor illness. In the UK the doctor's role: resuscitate, confirm death, inform the coroner, join the multi-agency joint agency response (a lead paediatrician with the police, and social care when needed), take a careful history, follow the local protocol for investigations, and arrange bereavement support. Every child death is then reviewed by the child death review process.",
    advanced:
      "The triple-risk model frames SIDS as the coincidence of a vulnerable infant, a critical developmental period and an external stressor such as prone sleeping or overheating; candidate vulnerabilities include impaired brainstem arousal and cardiorespiratory control, and a minority have genetic channelopathies or metabolic disorders found only with specialist testing. The model is a useful framework rather than a proven mechanism. The investigation must keep two duties in balance: treating grieving parents with respect and without presumption of blame, and not missing the uncommon cases of inflicted harm, so a consistent protocol is applied to every death.",
  },
  normal: {
    beginner: "Healthy babies breathe regularly in sleep and wake or turn their head if they are too warm or their breathing is blocked.",
    student:
      "Infant sleep relies on brainstem control of breathing, heart rate and temperature, and on arousal responses to hypoxia, hypercapnia and overheating. These reflexes mature over the first months, when the infant is changing from fetal to mature patterns of sleep and breathing control.",
    advanced: "The prone position reduces arousability, increases rebreathing of exhaled air in soft bedding and impairs heat loss, which may explain why it interacts with the immature control of the first months.",
  },
  keyPoints: [
    "Resuscitate fully unless death is clearly irreversible; the senior clinician decides when to stop.",
    "Look after the parents from the start: a named person, clear information, time with their baby.",
    "Every sudden unexpected infant death goes to the coroner and starts a joint agency response.",
    "Take a careful, non-judgemental history, including the sleep environment, and follow the agreed sample protocol.",
    "Safer sleep for all babies: on the back, in their own cot in the parents' room, smoke-free, not overheated.",
  ],
  mechanism: [
    {
      id: "found",
      kind: "trigger",
      label: "An apparently well infant is found unresponsive, often after sleep",
      why: {
        beginner: "A baby who seemed well is found not breathing, and the family call for help.",
        student: "Most SUDI occur during sleep in the first six months. The encounter usually begins with an emergency call, paramedic resuscitation and transfer to the emergency department.",
      },
      claims: ["PDP-SUD-010"],
    },
    {
      id: "resus",
      kind: "process",
      label: "Full paediatric resuscitation and a search for reversible causes",
      from: [{ id: "found", verb: "leads to", type: "causes" }],
      why: {
        beginner: "The team tries to restart the baby's heart and breathing and looks for anything that could be treated.",
        student: "Paediatric life support, checking for reversible causes such as hypoglycaemia, hypothermia and hypovolaemia. Unless there are clear signs that death occurred some time earlier, resuscitation continues until the senior clinician decides further efforts are futile, ideally discussing this with the parents.",
      },
      claims: ["PDP-SUD-020"],
    },
    {
      id: "family",
      kind: "process",
      label: "Death is confirmed and the parents are told and supported",
      from: [{ id: "resus", verb: "if unsuccessful, leads to", type: "causes" }],
      predict: "What do grieving parents most need from the team in the first hour?",
      why: {
        beginner: "A senior doctor tells the parents clearly and kindly, using the word died, and they can hold and stay with their baby.",
        student: "A named member of staff supports the parents throughout; they are offered the chance to be present during resuscitation, to hold their baby, and to keep mementoes where the protocol allows. Explain what happens next, including the coroner and police involvement, as routine for every sudden infant death.",
      },
      claims: ["PDP-SUD-020"],
    },
    {
      id: "jar",
      kind: "process",
      label: "The coroner is informed and the joint agency response begins",
      from: [{ id: "family", verb: "is followed by", type: "causes" }],
      why: {
        beginner: "By law, sudden unexpected deaths are reported to the coroner, and doctors and police work together to understand what happened.",
        student: "The coroner is informed and orders a post-mortem examination. A designated paediatrician and the police lead a joint agency response, usually with a joint visit to the place of death, sharing information with primary care, health visiting and social care.",
      },
      claims: ["PDP-SUD-020"],
    },
    {
      id: "history",
      kind: "symptom",
      label: "A careful history: the last 24 to 48 hours and the sleep environment",
      from: [{ id: "jar", verb: "starts with", type: "reveals" }],
      why: {
        beginner: "The doctor asks gently about the baby's health, feeding and sleep, and where and how the baby was sleeping.",
        student: "Recent illness, feeding, medicines, birth and family history (including previous infant deaths), how and where the baby was put down and found, bed-sharing, smoking, alcohol or drug use, room temperature and bedding, and any social care involvement. The account is recorded in the parents' own words.",
      },
      claims: ["PDP-SUD-010", "PDP-SUD-020"],
    },
    {
      id: "samples",
      kind: "lab",
      label: "Agreed samples, examination and post-mortem look for a cause",
      from: [{ id: "jar", verb: "includes", type: "reveals" }],
      why: {
        beginner: "Tests and a careful examination after death look for infection, inherited conditions or injury.",
        student: "A full external examination is documented. Samples follow the local SUDI protocol (for example blood and other cultures and samples for metabolic and genetic testing) and are taken by a senior clinician with the coroner's agreement. The post-mortem examination includes imaging and specialist tests; it may find infection, metabolic or cardiac disease, or injury.",
      },
      claims: ["PDP-SUD-020"],
    },
    {
      id: "risk",
      kind: "sign",
      label: "Risk factors: prone sleep, smoke, bed-sharing, overheating, prematurity",
      from: [{ id: "history", verb: "may reveal", type: "reveals" }],
      uncertain: true,
      why: "Prone or side sleeping, smoking in pregnancy or the home, sharing a bed or sofa (especially after alcohol or drugs), overheating, soft bedding, prematurity and low birth weight are associated with SIDS; the triple-risk model links them to a vulnerable infant in a critical period.",
      claims: ["PDP-SUD-010"],
    },
    {
      id: "support",
      kind: "process",
      label: "Bereavement care, safe sleep advice and the child death review",
      from: [
        { id: "family", verb: "continues as", type: "causes" },
        { id: "samples", verb: "feeds into", type: "causes" },
      ],
      why: {
        beginner: "The family gets ongoing support, explanations when results are back, and help with any future babies.",
        student: "A key worker coordinates support; the GP and health visitor are informed and other appointments cancelled; the mother is advised about lactation; siblings and bereavement services are considered. A final meeting shares the post-mortem findings. All child deaths are reviewed through the child death review process. Future babies may be offered extra support and safer sleep advice.",
      },
      claims: ["PDP-SUD-020"],
    },
    {
      id: "missed",
      kind: "complication",
      label: "Missed cause, unsupported family, or wrongful suspicion",
      from: [
        { id: "samples", verb: "if incomplete leads to", type: "risk" },
        { id: "family", verb: "if neglected leads to", type: "risk" },
      ],
      why: "Incomplete investigation can miss inherited disorders relevant to siblings or inflicted injury; poor communication adds lasting harm to grieving parents; inconsistent practice can lead to unjust suspicion.",
      claims: ["PDP-SUD-010"],
    },
  ],
  mindMap: [
    { label: "Explained causes", items: ["Infection (sepsis, meningitis, pneumonia)", "Inherited metabolic disorder", "Cardiac arrhythmia or structural disease", "Accidental asphyxia or overlay", "Inflicted injury"] },
    { label: "Unexplained", items: ["Sudden infant death syndrome (SIDS) after full investigation"] },
    { label: "Risk factors", items: ["Prone or side sleeping", "Smoking in pregnancy or the home", "Bed or sofa sharing, especially after alcohol or drugs", "Overheating and soft bedding", "Prematurity and low birth weight"] },
    { label: "Doctor's actions", items: ["Resuscitate", "Support parents", "Inform coroner", "Joint agency response", "History and protocol samples", "Bereavement follow-up"] },
    { label: "Safer sleep", items: ["On the back", "Own cot in parents' room", "Feet to foot, firm flat mattress", "Smoke-free", "Not too hot", "Breastfeeding where possible"] },
  ],
  presentation: {
    symptoms: [
      { text: "Infant found unresponsive after sleep", node: "found", presents: ["cardiorespiratory-arrest"] },
      { text: "Recent minor illness, feeding and how the baby was put down and found", node: "history", claims: ["PDP-SUD-020"] },
      { text: "Sleep environment: position, bedding, bed or sofa sharing, smoking, alcohol or drugs", node: "risk" },
      { text: "Previous unexplained infant deaths in the family", node: "history", presents: ["family-history-of-possible-genetic-disorder"] },
    ],
    signs: [
      { text: "Documented full external examination, including skin, mouth and fontanelle", node: "samples", claims: ["PDP-SUD-020"] },
      { text: "Any injury, bruising or findings that do not fit the history", node: "samples", presents: ["child-abuse-and-neglect"] },
    ],
    labs: [
      { text: "Samples taken by local SUDI protocol with the coroner's agreement", node: "samples", claims: ["PDP-SUD-020"] },
      { text: "Post-mortem examination with imaging and specialist tests", node: "samples" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Careful history from the parents, recorded in their words, and a documented external examination",
        shows: {
          beginner: "What happened, and anything that might explain the death.",
          student: "Events leading up to the death, sleep environment, health, family and social history; examination findings recorded carefully. Done sensitively, as routine for every sudden infant death.",
        },
        node: "history",
        claims: ["PDP-SUD-020"],
      },
    ],
    confirmatory: [
      { test: "Samples by the local SUDI protocol, taken by a senior clinician with the coroner's agreement", shows: "Infection, metabolic disorders and other medical causes; results go to the coroner and pathologist.", node: "samples", claims: ["PDP-SUD-020"] },
    ],
    definitive: [
      { test: "Post-mortem examination ordered by the coroner, with a joint review of all findings", shows: "An explained cause, or a death that remains unexplained (SIDS) after full investigation.", node: "samples", claims: ["PDP-SUD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Full paediatric resuscitation unless death is clearly irreversible; a named member of staff with the parents throughout; the senior clinician leads the decision to stop", claims: ["PDP-SUD-020"] },
      { action: "Tell the parents clearly and compassionately; offer time to hold their baby; explain that the coroner and police are involved in every sudden infant death", claims: ["PDP-SUD-020"] },
    ],
    firstLine: [
      { action: "Inform the coroner and the police, and start the joint agency response with the designated paediatrician; inform the GP and health visitor", claims: ["PDP-SUD-020"] },
      { action: "Consider the safety of siblings and other children in the household as part of the multi-agency response", claims: ["PDP-SUD-020"] },
    ],
    definitive: [
      { action: "Bereavement care: a key worker, lactation advice for the mother, information about bereavement charities and support for siblings, and a follow-up meeting to explain the findings", claims: ["PDP-SUD-020"] },
      { action: "Safer sleep advice for every family: baby on the back, in a clear cot in the parents' room for the first months, feet to foot, smoke-free, not overheated, never on a sofa or after alcohol or drugs", claims: ["PDP-SUD-001", "PDP-SUD-020"] },
    ],
    escalation: [
      { action: "Findings suggesting inflicted injury: follow child protection procedures; inherited disorder: genetic counselling for the family; all deaths enter the child death review process", claims: ["PDP-SUD-020"] },
    ],
  },
  reasoning: [
    { answer: "Infants rely on maturing brainstem control of breathing, temperature and arousal during sleep in the first months." },
    { answer: "A vulnerable infant meeting an external stressor (prone sleep, overheating, smoke) in a critical period, or an underlying illness or injury, leads to death in sleep." },
    { answer: "The family face sudden loss; the team must investigate to find causes relevant to siblings and safeguarding while supporting the parents." },
    { answer: "An infant found unresponsive, usually after sleep, brought in with resuscitation in progress." },
    { answer: "Most often unexplained (SIDS) after investigation. Explained causes: infection, metabolic, cardiac, accidental asphyxia; uncommon but important: inflicted injury." },
    { answer: "Injuries or findings inconsistent with the history, previous unexplained infant deaths, or safeguarding history need careful multi-agency review." },
    { answer: "Resuscitate, then confirm death, support the family, inform the coroner, follow the joint agency response and protocol, and give bereavement and safer sleep support." },
    { answer: "Post-mortem results decide between explained causes, SIDS and safeguarding concerns, and guide genetic counselling and support for future pregnancies." },
  ],
  twist: {
    change: "During the external examination the paediatrician notices bruising on the baby's cheek and abdomen that the parents cannot explain.",
    consequence: "Document carefully, inform the police and coroner through the joint agency response, follow child protection procedures for any siblings, and continue to treat the parents with respect while the investigation proceeds.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain, using the triple-risk model, why placing an infant prone to sleep increases the risk of sudden infant death.",
      prompt: "What three elements does the model combine, and how does prone sleeping act on them?",
      keyPoints: ["A vulnerable infant", "A critical developmental period in the first months", "An external stressor", "Prone sleep increases rebreathing and overheating and reduces arousal", "Death when all three coincide"],
      model: "The triple-risk model proposes that SIDS occurs when a vulnerable infant (for example with impaired arousal or cardiorespiratory control) meets an external stressor during the first months, when control of breathing and arousal is maturing. Prone sleeping is such a stressor: it increases rebreathing of exhaled air, impairs heat loss and reduces arousability, so a vulnerable infant may fail to wake and correct the problem. The model is a framework, not a proven mechanism.",
      rule: "Vulnerable baby, risky period, risky sleep.",
    },
    q2: {
      kind: "recognition",
      stem: "A 2-month-old girl is brought in after being found unresponsive in her parents' bed. Resuscitation is unsuccessful and death is confirmed.",
      prompt: "What process must now begin, and who is involved?",
      keyPoints: ["Sudden unexpected death in infancy", "Inform the coroner", "Joint agency response", "Designated paediatrician and police", "Bereavement support for the parents"],
      model: "This is a sudden unexpected death in infancy. The coroner must be informed and a joint agency response begins, led by a designated paediatrician with the police, with a careful history, a visit to the place of death, protocol samples and a post-mortem. The parents are supported throughout and told that this happens after every sudden infant death.",
      answerLabel: "Joint agency response to SUDI",
      rule: "Sudden infant death: coroner and joint agency response, every time.",
    },
    q3: {
      kind: "discrimination",
      stem: "A health visitor is giving safer sleep advice to the parents of a 6-week-old baby.",
      lead: "Which piece of advice is correct?",
      options: [
        { text: "Put the baby on the back to sleep, in a cot in the parents' room", why: "Correct. Supine sleep in the parents' room is the core of safer sleep advice." },
        { text: "Put the baby on the side to stop choking on vomit", why: "Side sleeping is unsafe because babies roll prone; healthy babies protect their airway on their back.", errorType: "mechanism" },
        { text: "Use a pillow and cot bumper to keep the baby snug", why: "Soft bedding and bumpers increase risk; use a firm flat mattress and no pillows.", errorType: "knowledge" },
        { text: "Sleeping on the sofa together is safe if the parent stays awake", why: "Sofa sharing carries a high risk, especially if the parent falls asleep.", errorType: "knowledge" },
        { text: "Keep the room very warm and add extra blankets", why: "Overheating is a risk factor; keep the baby comfortably cool.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Back to sleep, own cot in the parents' room, feet to foot, smoke-free and not overheated.",
      rule: "Back, cot, smoke-free, cool.",
    },
    q4: {
      kind: "investigation",
      stem: "A 4-month-old baby has died suddenly and unexpectedly at home. The emergency department team has confirmed death.",
      lead: "What is the correct approach to investigations?",
      options: [
        { text: "Take samples by the local SUDI protocol, with the coroner's agreement, and document a full examination", why: "Correct. A consistent protocol helps find medical causes and is fair to every family." },
        { text: "No investigations; this is clearly SIDS", why: "SIDS is a diagnosis made only after full investigation.", errorType: "sequencing" },
        { text: "Ask the parents to consent to a hospital post-mortem", why: "The coroner orders the post-mortem in sudden unexpected deaths.", errorType: "knowledge" },
        { text: "Arrange a skeletal survey only if the parents seem suspicious", why: "Investigations follow a protocol for every death, not impressions of the parents.", errorType: "application" },
        { text: "Send all samples to the hospital laboratory without telling the coroner", why: "The coroner must be informed and agree to samples.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Protocol samples, careful documentation and the coroner's post-mortem apply to every sudden unexpected infant death.",
      rule: "Same protocol for every baby.",
    },
    q5: {
      kind: "management",
      stem: "A 3-month-old baby has just died despite resuscitation. His parents are in the relatives' room with a nurse.",
      lead: "What is the most appropriate next step with the parents?",
      options: [
        { text: "A senior doctor tells them clearly that their baby has died and offers them time to hold him", why: "Correct. Clear, compassionate communication and time with their baby come first." },
        { text: "Ask the police to interview them before they see their baby", why: "Police involvement is routine but parents should be supported and allowed time with their baby.", errorType: "sequencing" },
        { text: "Tell them their baby is very poorly and they should go home to rest", why: "Euphemism and delay cause confusion and harm; use the word died.", errorType: "application" },
        { text: "Tell them it was SIDS and nothing could have been done", why: "The cause is not known until full investigation.", errorType: "sequencing" },
        { text: "Discuss safer sleep mistakes they made", why: "Blame at this moment causes lasting harm; safer sleep advice comes later and gently.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Break the news clearly and kindly, give the family time with their baby, then explain the next steps as routine for every sudden infant death.",
      rule: "Say died, stay, explain next steps.",
      safetyCritical: true,
    },
  },
  levels: {
    "An apparently well infant is found unresponsive, often after sleep": { beginner: "A baby is found not breathing" },
    "Full paediatric resuscitation and a search for reversible causes": { beginner: "The team tries to revive the baby" },
    "Death is confirmed and the parents are told and supported": { beginner: "Parents are told and looked after" },
    "The coroner is informed and the joint agency response begins": { beginner: "Coroner, doctors and police work together" },
    "A careful history: the last 24 to 48 hours and the sleep environment": { beginner: "Gentle questions about what happened" },
    "Agreed samples, examination and post-mortem look for a cause": { beginner: "Tests look for a cause" },
    "Risk factors: prone sleep, smoke, bed-sharing, overheating, prematurity": { beginner: "Things that raise the risk" },
    "Bereavement care, safe sleep advice and the child death review": { beginner: "Ongoing support and learning" },
    "Missed cause, unsupported family, or wrongful suspicion": { beginner: "What goes wrong if this is done badly" },
  },
  enquiry: {
    opening: "Advice to put babies on their backs to sleep was followed by a large fall in sudden infant deaths, yet the reason some babies die remains unclear.",
    questions: [
      {
        question: "Why do some infants fail to wake when their breathing or temperature is threatened?",
        status: "emerging",
        answer: {
          beginner: "Some babies who die this way may have small differences in the part of the brain that controls breathing and waking, but this is still being studied.",
          student: "Post-mortem studies have reported differences in brainstem serotonergic pathways in some infants who died of SIDS, which could impair arousal and cardiorespiratory responses. Genetic studies find cardiac channelopathies and metabolic disorders in a minority.",
          advanced: "These findings are group-level differences, not tests that identify an individual infant at risk; how they interact with external stressors such as prone sleep or smoke exposure is not settled.",
        },
        discriminate: "Would infants with measurable differences in arousal responses in early life be over-represented among later SIDS cases in a prospective study?",
        limits: "SIDS is rare, so prospective studies are hard, and post-mortem studies cannot show cause and effect.",
        claims: ["PDP-SUD-010"],
      },
    ],
  },
  sources: [S.ng194, S.ukGuidance, S.textbook],
  claims: [
    { id: "PDP-SUD-010", text: "Definitions of sudden unexpected death in infancy and sudden infant death syndrome; maturation of infant breathing, temperature and arousal control; age distribution; risk factors including prone sleep, smoking, bed and sofa sharing, overheating, soft bedding and prematurity; the triple-risk model; explained causes such as infection, metabolic and cardiac disease, accidental asphyxia and inflicted injury; consequences of incomplete investigation; and research on brainstem and genetic vulnerability. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PDP-SUD-001", text: "NICE NG194: give parents information on safer sleeping, a smoke-free environment, vitamin D and immunisation, and on how to recognise an unwell baby. Discuss safer bed sharing: a firm flat mattress with the baby on their back (not front or side), never sleeping with the baby on a sofa or chair, no pillows or duvets near the baby, and no other children or pets in the bed. Strongly advise against bed sharing if the baby was low birth weight or if either parent has had 2 or more units of alcohol, smokes, has taken a medicine that causes drowsiness or has used recreational drugs.", source: "nice-ng194", locator: "Recommendations 1.3.11, 1.3.14, 1.3.15", review: "unreviewed" },
    { id: "PDP-SUD-020", text: "Paediatric resuscitation and the decision to stop; supporting and informing parents; reporting to the coroner; the joint agency response led by a designated paediatrician with the police; careful history and documented examination; samples by a local SUDI protocol with the coroner's agreement; coroner's post-mortem; informing primary care and health visiting; safety of siblings and child protection procedures; bereavement care, lactation advice and follow-up meetings; safer sleep advice; genetic counselling; and the child death review process. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
