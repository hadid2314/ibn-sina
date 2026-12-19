import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Mental capacity concerns: the decision pathway when a clinician doubts whether a person can make a particular
 * decision, built on the principles of mental capacity law in England and Wales, with best-interests decisions and
 * the common clinical causes of impaired capacity. Teaching draft, not clinically reviewed. Legal points are stated in
 * general terms and have not yet been checked against current law, codes of practice or UK guidance.
 */
export const mentalCapacityConcerns: TopicPage = {
  slug: "mental-capacity-concerns",
  vignette: {
    text:
      "A 79-year-old woman with a hip fracture is refusing surgery, saying she 'wants to go home to feed the cat'. Yesterday she was chatty and orientated; today she is drowsy, keeps losing the thread of the conversation and thinks she is at her daughter's house. She has a urinary catheter and a temperature of 38.2 °C. Her daughter says her mother would always want to be fixed up and get home. The orthopaedic team want to operate tomorrow.",
    question: "Does she have capacity to refuse surgery, and what should be done first?",
    reveal:
      "Capacity is assessed for this specific decision at this time, starting from a presumption that she has it. She now has an impairment of brain function (probable delirium from infection) and appears unable to understand, retain or weigh the information about surgery. Because delirium is often reversible and the operation can safely wait a short time, the first steps are to treat the cause, give information in a simple way at her best time of day and reassess. If she still lacks capacity and surgery cannot wait, the team makes a best-interests decision, consulting her daughter about her known wishes and checking for a lasting power of attorney for health or an advance decision, and documents each step.",
  },
  summary: {
    beginner:
      "Mental capacity means being able to make a particular decision for yourself. Adults are assumed to have it unless shown otherwise. Illness, dementia, a learning disability or drugs can affect it, sometimes only for a while. If someone cannot understand, remember, think through or communicate a decision even with help, others must decide in their best interests, taking their wishes and values into account. Making a choice that others think is unwise does not mean someone lacks capacity.",
    student:
      "In England and Wales the Mental Capacity Act 2005 applies to people aged 16 and over. Its principles: presume capacity; take all practicable steps to help the person decide; an unwise decision is not proof of incapacity; act in the person's best interests; choose the least restrictive option. Capacity is decision-specific and time-specific. The test asks whether there is an impairment of, or disturbance in, the functioning of the mind or brain and whether, because of it, the person cannot understand the relevant information, retain it long enough, use or weigh it, or communicate a decision. A best-interests decision considers the person's past and present wishes, beliefs and values and consults carers, a lasting power of attorney (LPA) holder or an independent mental capacity advocate (IMCA) where there is no one else. A valid, applicable advance decision to refuse treatment must be respected. Scotland and Northern Ireland have separate legislation.",
    advanced:
      "Capacity assessment is a clinical and legal judgement rather than a test score: cognitive screening tools and diagnoses inform it but never decide it. The hardest cases involve fluctuating capacity, refusals driven by delusions or severe depression, eating disorders where knowledge is intact but weighing is distorted, and the interface with the Mental Health Act, which authorises treatment for mental disorder regardless of capacity in defined circumstances. Arrangements that deprive a person lacking capacity of their liberty need separate legal authorisation; the scheme for this has been under reform, so check current local procedures.",
  },
  normal: {
    beginner: "Making a decision means taking in the facts, keeping them in mind, thinking about the good and bad points, and telling someone your choice.",
    student:
      "Decision-making depends on attention, comprehension, memory, executive function (weighing options against values) and communication. These rely on intact arousal and on frontal, temporal and language networks, and can be impaired globally (delirium) or selectively (dysphasia, frontal lesions).",
    advanced: "Weighing is the most contested element: a person may understand and recall information yet be unable to apply it to themselves because of a delusion, profound depression or compulsive drive.",
  },
  keyPoints: [
    "Presume capacity; it is decision-specific and time-specific.",
    "Two questions: is there an impairment of mind or brain, and can the person understand, retain, weigh and communicate?",
    "An unwise decision does not by itself mean a lack of capacity.",
    "Treat reversible causes and support communication; wait if the decision can wait.",
    "If capacity is lacking: best interests, LPA, advance decisions, consult, least restrictive option, and document.",
  ],
  mechanism: [
    {
      id: "doubt",
      kind: "trigger",
      label: "A decision is needed and there is doubt about capacity",
      why: {
        beginner: "A doctor needs the person to make a choice, but something makes them unsure the person can decide.",
        student: "Triggers include a refusal of important treatment, confusion, a known cognitive or psychiatric condition, or concern from family or staff. The doubt must be about this decision, now.",
      },
      claims: ["PSP-CAP-010", "PSP-CAP-001", "PSP-CAP-020"],
    },
    {
      id: "impair",
      kind: "process",
      label: "Impairment or disturbance of mind or brain is identified",
      from: [{ id: "doubt", verb: "prompts a search for", type: "causes" }],
      why: {
        beginner: "Something must be affecting the brain, such as a sudden illness, dementia, a learning disability or alcohol.",
        student: "Delirium, dementia, intellectual disability, acute intoxication, brain injury or stroke, severe mental illness (psychosis, severe depression, mania) and unconsciousness. Without an impairment, the person is treated as having capacity.",
      },
      claims: ["PSP-CAP-010", "PSP-CAP-001", "PSP-CAP-020"],
    },
    {
      id: "support",
      kind: "process",
      label: "Reversible causes treated and decision supported",
      from: [{ id: "impair", verb: "leads first to", type: "causes" }],
      predict: "Why might a capacity assessment done at 3 am in a delirious patient give a different answer from one done at 11 am the next day?",
      why: {
        beginner: "Try to help the person decide: treat what is making them muddled, use simple words, pictures, an interpreter or hearing aids, and pick a good time.",
        student: "Treat delirium causes, correct sensory deficits, use interpreters or speech and language therapy for dysphasia, involve people the person trusts, and choose the best time of day. If the decision can wait until capacity returns, it should.",
      },
      claims: ["PSP-CAP-020"],
    },
    {
      id: "functional",
      kind: "process",
      label: "Functional test: understand, retain, use or weigh, communicate",
      from: [{ id: "support", verb: "is followed by", type: "causes" }],
      why: {
        beginner: "Check whether the person can understand the facts, remember them long enough, think them through and tell you their choice.",
        student: "Give the relevant information (nature, purpose, risks, benefits, alternatives, consequences of not deciding). Ask the person to explain it back, test recall, explore how they balance it against their values, and accept any means of communication.",
      },
      claims: ["PSP-CAP-001"],
    },
    {
      id: "lacks",
      kind: "symptom",
      label: "Cannot understand, retain, weigh or communicate this decision",
      from: [{ id: "functional", verb: "may show the person", type: "reveals" }],
      why: {
        beginner: "Even with help, the person cannot take in, remember or think through the choice, or cannot tell anyone what they want.",
        student: "Failure on any one of the four elements, caused by the impairment, means the person lacks capacity for this decision at this time. Record the reasons in the notes.",
      },
      claims: ["PSP-CAP-001"],
    },
    {
      id: "has",
      kind: "sign",
      label: "Has capacity: decision respected, even if unwise",
      from: [{ id: "functional", verb: "may show the person", type: "reveals" }],
      why: {
        beginner: "If the person can decide, their choice must be respected, even if the doctor disagrees.",
        student: "A capacitous adult may refuse any treatment, even life-sustaining treatment. Explore reasons, ensure they have full information, offer alternatives and leave the door open; document the discussion.",
      },
      claims: ["PSP-CAP-001"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Delirium screen and cognitive tests inform but do not decide",
      from: [{ id: "impair", verb: "is characterised by", type: "reveals" }],
      why: {
        beginner: "Tests can find a cause such as infection, but no test score decides whether someone can make a choice.",
        student: "Observations, bloods, urinalysis and attention or cognitive screening identify reversible causes and document impairment. A low cognitive score does not establish incapacity for a specific decision.",
      },
      claims: ["PSP-CAP-001"],
    },
    {
      id: "best",
      kind: "process",
      label: "Best-interests decision with LPA, advance decision and consultation",
      from: [{ id: "lacks", verb: "leads to", type: "causes" }],
      why: {
        beginner: "Others decide what is best for the person, based on what the person would have wanted, after talking to family and carers.",
        student: "Check for a valid and applicable advance decision to refuse treatment and an LPA for health and welfare. Consult family and carers about wishes, beliefs and values; instruct an IMCA for serious decisions if there is no one appropriate. Choose the least restrictive option. In an emergency, give necessary treatment in best interests.",
      },
      claims: ["PSP-CAP-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Unlawful treatment, overridden autonomy or neglected incapacity",
      from: [
        { id: "has", verb: "is overridden in error, causing", type: "risk" },
        { id: "lacks", verb: "is missed, causing", type: "risk" },
      ],
      why: {
        beginner: "Getting it wrong either way causes harm: forcing treatment on someone who could decide, or leaving someone who cannot decide without care.",
        student: "Treating a capacitous person against their will may be assault; accepting a refusal from someone who lacks capacity may leave them harmed. Unauthorised deprivation of liberty and poor documentation are common failings.",
      },
      claims: ["PSP-CAP-010", "PSP-CAP-020"],
    },
  ],
  mindMap: [
    { label: "Causes of impaired capacity", items: ["Delirium", "Dementia", "Intellectual disability", "Intoxication", "Stroke or brain injury", "Severe mental illness", "Reduced consciousness"] },
    { label: "Principles", items: ["Presume capacity", "Support decision-making", "Unwise is not incapacity", "Best interests", "Least restrictive option"] },
    { label: "Functional test", items: ["Understand", "Retain", "Use or weigh", "Communicate"] },
    { label: "If capacity lacking", items: ["Advance decision to refuse treatment", "Lasting power of attorney", "Consult family and carers", "IMCA if no one else", "Court of Protection for disputes"] },
    { label: "Red flags", items: ["Refusal of life-saving treatment", "Fluctuating capacity", "Disagreement between family and team", "Restrictions amounting to deprivation of liberty", "Safeguarding concerns"] },
    { label: "Key steps", items: ["Treat reversible causes", "Document reasoning", "Seek senior and legal advice when uncertain"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden confusion, drowsiness or fluctuating attention", node: "impair", presents: ["confusion-acute-and-chronic"] },
      { text: "Progressive memory problems", node: "impair", presents: ["memory-loss"] },
      { text: "Refusal of treatment or discharge plans that seems out of character", node: "doubt" },
      { text: "Fixed false beliefs or severe low mood shaping the decision", node: "functional", presents: ["delusions", "altered-mood"] },
      { text: "Cannot recall or explain the information given minutes earlier", node: "lacks" },
    ],
    signs: [
      { text: "Inattention and disorientation on bedside testing", node: "tests", claims: ["PSP-CAP-020"] },
      { text: "Dysphasia, hearing or visual impairment that hinder communication", node: "support", presents: ["speech-and-language-problems", "hearing-loss"] },
      { text: "Intoxication or withdrawal features", node: "impair", presents: ["substance-misuse"] },
      { text: "Able to explain reasons for a choice consistent with long-held values", node: "has" },
    ],
    labs: [
      { text: "Infection, hyponatraemia, hypoglycaemia or hypoxia on delirium screen", node: "tests", claims: ["PSP-CAP-020"] },
      { text: "Low cognitive screening score (supports, does not decide)", node: "tests", claims: ["PSP-CAP-001"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clarify the specific decision, the information needed and whether it can wait",
        shows: {
          beginner: "Makes sure everyone knows exactly what choice is being made and how urgent it is.",
          student: "Capacity is assessed against a defined decision with its key information, risks, benefits and alternatives.",
        },
        node: "doubt",
        claims: ["PSP-CAP-001"],
      },
      { test: "Identify any impairment of mind or brain: history, collateral, examination and delirium screen", shows: "Delirium, dementia, intoxication, psychiatric illness or neurological deficit; reversible causes.", node: "tests", claims: ["PSP-CAP-020"] },
      { test: "Functional capacity assessment, with support, by the clinician proposing the treatment", shows: "Whether the person can understand, retain, use or weigh, and communicate this decision now.", node: "functional", claims: ["PSP-CAP-001", "PSP-CAP-020"] },
    ],
    confirmatory: [
      { test: "Reassessment after treating reversible causes, or at a better time of day", shows: "Whether capacity has returned for the decision.", node: "support", claims: ["PSP-CAP-001", "PSP-CAP-020"] },
      { test: "Check for an advance decision to refuse treatment and a registered LPA for health and welfare", shows: "Whether someone else holds legal authority or a refusal must be respected.", node: "best", claims: ["PSP-CAP-020"] },
    ],
    definitive: [
      { test: "Psychiatry or senior opinion for complex, contested or high-stakes assessments", shows: "An expert view where mental illness affects weighing or where there is disagreement.", node: "functional", claims: ["PSP-CAP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Emergency with no time to assess fully: give treatment necessary to prevent serious harm in the person's best interests, unless a valid advance refusal applies", claims: ["PSP-CAP-020"] },
      { action: "Treat reversible causes and support communication before concluding a person lacks capacity", claims: ["PSP-CAP-001", "PSP-CAP-020"] },
    ],
    firstLine: [
      { action: "Has capacity: respect the decision, explore reasons, offer alternatives and document", claims: ["PSP-CAP-001", "PSP-CAP-020"] },
      { action: "Lacks capacity and decision can wait: delay and reassess", claims: ["PSP-CAP-020"] },
    ],
    definitive: [
      { action: "Lacks capacity and decision cannot wait: best-interests decision, respecting any valid advance decision, involving an LPA holder, consulting family and carers, an IMCA where required, choosing the least restrictive option, and documenting the reasoning", claims: ["PSP-CAP-001", "PSP-CAP-020"] },
    ],
    escalation: [
      { action: "Disagreement, serious or finely balanced decisions, or possible deprivation of liberty: senior clinician, trust legal team and safeguarding advice; the Court of Protection decides disputes. Consider whether the Mental Health Act is the relevant framework for treatment of mental disorder", claims: ["PSP-CAP-020"] },
    ],
  },
  reasoning: [
    { answer: "Deciding needs attention, understanding, memory, the ability to weigh information against one's values, and a means of communicating." },
    { answer: "An impairment of mind or brain (delirium, dementia, intellectual disability, intoxication, brain injury, severe mental illness) can disrupt one or more of these for a particular decision." },
    { answer: "The person may be unable to make a valid decision, so others must decide in their best interests, or their autonomy may be wrongly overridden." },
    { answer: "Refusal of treatment, confusion, fluctuating alertness, inability to recall or explain information, or beliefs driven by delusions or severe depression." },
    { answer: "Most common: delirium and dementia. Dangerous to miss: reversible delirium (sepsis, hypoxia, hypoglycaemia), intoxication, and severe depression or psychosis distorting weighing. Also intellectual disability, stroke with dysphasia (communication, not incapacity), and simply an unwise but capacitous choice." },
    { answer: "Refusal of life-saving treatment, fluctuating capacity, family disagreement, restrictive care, and safeguarding concerns." },
    { answer: "Presume capacity, support the decision, treat reversible causes, assess the four functions, then respect the choice or act in best interests with the least restrictive option." },
    { answer: "Return of capacity, a valid advance decision, an LPA holder, urgency, and whether mental disorder treatment falls under the Mental Health Act change the plan." },
  ],
  twist: {
    change: "Two days later her fever has settled. She is alert and orientated, explains the risks of not having surgery, including being unable to walk and dying, and still refuses because she does not want an operation at her age.",
    consequence: "She now appears to have capacity for this decision. Her refusal must be respected even if the team thinks it unwise. Explore her reasons, offer alternatives such as non-operative management and good analgesia, involve her family if she wishes, and document carefully.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how delirium can remove a person's capacity to consent to surgery, and why that loss may be temporary.",
      prompt: "Which parts of the functional test depend on attention?",
      keyPoints: ["Delirium impairs arousal and attention", "Information cannot be taken in or retained", "Weighing requires sustained attention", "The cause is often reversible", "Capacity may return once treated"],
      model: "Delirium disturbs arousal and attention globally, so information cannot be understood, held in mind or weighed against the person's values. Because delirium usually has a treatable physical cause and fluctuates, capacity may return once the cause is treated or at a better time of day, which is why non-urgent decisions should wait.",
      rule: "Muddled now is not muddled forever.",
    },
    q2: {
      kind: "recognition",
      stem: "A 60-year-old man with severe depression refuses food and fluids, saying he deserves to die because he has ruined his family. He can repeat the risks back accurately.",
      prompt: "Which element of capacity is most likely impaired, and what framework may apply?",
      keyPoints: ["He understands and retains information", "Depressive delusions of guilt distort weighing", "He cannot use the information to decide", "Severe depression is an impairment of mind", "Mental Health Act may apply to treat the mental disorder"],
      model: "He can understand and retain the information but his ability to use or weigh it is distorted by depressive delusions of guilt, so he may lack capacity for this decision. Treatment of his mental disorder may fall under the Mental Health Act; urgent psychiatric assessment is needed because the risk to life is high.",
      answerLabel: "Impaired weighing due to severe depression",
      rule: "Understands but cannot weigh: still lacks capacity.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 45-year-old woman with expressive dysphasia after a stroke is asked to consent to a gastrostomy. She cannot speak fluently but nods and points appropriately to pictures explaining the procedure and its risks.",
      lead: "What is the most appropriate conclusion?",
      options: [
        { text: "She may have capacity; use supported communication with speech and language therapy to assess it", why: "Correct. Difficulty speaking is not inability to communicate a decision." },
        { text: "She lacks capacity because she cannot speak", why: "Any means of communication counts; dysphasia is not incapacity.", errorType: "knowledge" },
        { text: "Her next of kin can consent for her", why: "Relatives cannot consent for adults unless they hold a relevant LPA.", errorType: "knowledge" },
        { text: "A cognitive score below the cut-off shows incapacity", why: "Scores inform but do not decide capacity.", errorType: "threshold" },
        { text: "Proceed in her best interests without assessment", why: "Capacity is presumed and must be assessed with support first.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "The law requires all practicable steps to help the person decide, including communication aids.",
      rule: "Can't speak is not can't decide.",
    },
    q4: {
      kind: "investigation",
      stem: "A 72-year-old man on a medical ward, previously independent, suddenly refuses antibiotics for pneumonia and tries to leave. He is disorientated and has a respiratory rate of 26 per minute.",
      lead: "What should be done first?",
      options: [
        { text: "Assess and treat reversible causes of delirium (oxygen saturation, glucose, observations) while assessing capacity for the decision", why: "Correct. A sudden change with physiological derangement suggests delirium driving the refusal." },
        { text: "Accept his refusal and discharge him", why: "Capacity has not been assessed and he appears acutely unwell.", errorType: "application" },
        { text: "Arrange a Mental Health Act assessment", why: "Treatment of a physical illness is not authorised by the Mental Health Act.", errorType: "knowledge" },
        { text: "Ask his son to consent for him", why: "Relatives cannot consent unless they hold a relevant LPA.", errorType: "knowledge" },
        { text: "Perform a full cognitive screen to decide capacity", why: "A score alone does not decide capacity and delays treating reversible causes.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Look for and treat the reversible cause while assessing capacity for the specific decision.",
      rule: "Sudden refusal plus confusion: find the delirium.",
    },
    q5: {
      kind: "management",
      stem: "An 85-year-old woman with advanced dementia lacks capacity to decide about a non-urgent hip replacement. Her son holds a registered lasting power of attorney for health and welfare.",
      lead: "Who should make the decision?",
      options: [
        { text: "Her son as attorney, acting in her best interests", why: "Correct. A valid health and welfare LPA gives the attorney authority for this decision." },
        { text: "The consultant alone, in her best interests", why: "Where a valid LPA exists for this decision, the attorney decides.", errorType: "knowledge" },
        { text: "An independent mental capacity advocate", why: "An IMCA is instructed when there is no appropriate person; it advises, it does not decide.", errorType: "knowledge" },
        { text: "The Court of Protection", why: "Only needed if there is dispute or doubt about the attorney's decision.", errorType: "sequencing" },
        { text: "Her GP", why: "The GP has no authority to consent on her behalf.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "A health and welfare attorney can consent or refuse on the person's behalf, in their best interests, within the powers granted.",
      rule: "Valid LPA: the attorney decides.",
    },
  },
  levels: {
    "A decision is needed and there is doubt about capacity": { beginner: "Unsure whether the person can decide" },
    "Impairment or disturbance of mind or brain is identified": { beginner: "Something is affecting the brain" },
    "Reversible causes treated and decision supported": { beginner: "Help the person decide" },
    "Functional test: understand, retain, use or weigh, communicate": { beginner: "Check the four steps of deciding" },
    "Cannot understand, retain, weigh or communicate this decision": { beginner: "Cannot make this choice now" },
    "Has capacity: decision respected, even if unwise": { beginner: "Can decide: respect the choice" },
    "Delirium screen and cognitive tests inform but do not decide": { beginner: "Tests help but do not decide" },
    "Best-interests decision with LPA, advance decision and consultation": { beginner: "Decide what is best for them" },
    "Unlawful treatment, overridden autonomy or neglected incapacity": { beginner: "Getting it wrong causes harm" },
  },
  enquiry: {
    opening: "Two experienced doctors assessing the same patient on the same day do not always agree whether that person has capacity.",
    questions: [
      {
        question: "How reliable are clinicians' judgements about capacity?",
        status: "emerging",
        answer: {
          beginner: "Doctors often agree, but not always, especially when the person has a mental illness or when the decision is complicated.",
          student: "Studies suggest reasonable agreement when assessors use a structured approach, but lower agreement for the 'use or weigh' element and in psychiatric illness. Clinicians may be more likely to question capacity when patients refuse rather than accept treatment.",
          advanced: "Structured interview tools improve consistency but embed particular views of rational decision-making; the extent to which values, emotion and trust should count when judging weighing remains debated.",
        },
        discriminate: "Does training in a structured assessment reduce disagreement specifically on the weighing element?",
        limits: "Studies often use vignettes or selected samples and lack an external gold standard for capacity.",
        claims: ["PSP-CAP-010"],
      },
    ],
  },
  sources: [S.ng108, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-CAP-010", text: "Cognitive components of decision-making; causes of impaired capacity (delirium, dementia, intellectual disability, intoxication, brain injury, severe mental illness); fluctuation and reversibility; how delusions and severe depression distort weighing; harms of errors in either direction; variability between assessors. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-CAP-001", text: "NICE NG108: follow the 5 principles of the Mental Capacity Act 2005 and assume capacity unless there is evidence that an assessment is needed. Capacity is decision-specific and time-specific; a person lacks it only if an impairment or disturbance of the mind or brain is the reason they cannot understand, retain, use or weigh the information, or communicate the decision, after all practicable support. Prepare by being clear about the decision, the options and the salient information; make reasonable adjustments such as a better time or place; use communication aids, interpreters or speech and language therapy; involve family or carers with consent. Do not use single tools such as the MMSE as the basis for assessing capacity. Do not assume a person lacks capacity because a decision seems risky or unwise; information only needs to be retained long enough to make the decision; capacity and insight are different. A capacity assessment must be made and recorded before a best interests decision (except in emergencies); identify the decision maker, help the person give their own views, and consult carers, family, advocates, attorneys and deputies about the person's wishes and values.", source: "nice-ng108", locator: "Recommendations 1.1.4, 1.1.53 to 1.1.71, 1.1.78 to 1.1.86", review: "unreviewed" },
    { id: "PSP-CAP-020", text: "Emergency treatment when there is no time to assess; delirium screen tests; advance decisions to refuse treatment and lasting power of attorney details; deprivation of liberty and the Court of Protection; which clinician assesses. Not yet checked against NICE or other UK guidance. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
