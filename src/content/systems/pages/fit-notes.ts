import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Fit notes: a situational presentation built as a decision pathway, from a person off work with a health condition
 * through self-certification, functional assessment, the 'not fit' and 'may be fit' options, workplace adjustments
 * and review, and the harms of prolonged sickness absence. Teaching draft, not reviewed. Legal and procedural points
 * come from general UK teaching and have not yet been checked against current Department for Work and Pensions
 * guidance or other UK guidance.
 */
export const fitNotes: TopicPage = {
  slug: "fit-notes",
  vignette: {
    text:
      "A 46-year-old warehouse worker sees his GP four weeks after a sudden onset of low back pain while lifting. The pain is improving, he has no leg weakness, numbness or bladder or bowel symptoms, and he can walk and drive. He has been off work since it started and says he cannot go back because his job involves heavy lifting. He is worried about losing his job and is sleeping badly.",
    question: "What should the doctor consider before writing a note, and which kind of advice fits best?",
    reveal:
      "There are no red flags, and the back pain is improving. A fit note describes how his condition affects his ability to work in general, not just his current job. He is likely to manage lighter duties, so the doctor could advise that he 'may be fit for work' with amended duties (no heavy lifting), altered hours or a phased return, for a set period, and encourage activity. The employer then decides whether they can make those changes; if they cannot, the note is treated as 'not fit for work' without the patient needing a new one. Staying in or returning to suitable work usually helps recovery and his mood.",
  },
  summary: {
    beginner:
      "A fit note is a statement from a healthcare professional giving advice about how a health condition affects someone's ability to work. People do not need one for the first week off sick, when they can certify themselves. The note can say the person is not fit for work, or that they may be fit for work if changes are made, such as shorter hours, lighter duties or a gradual return. Being in suitable work is usually good for health, so the aim is to help people stay in or get back to work safely.",
    student:
      "The Statement of Fitness for Work (fit note) gives advice to patients and employers and supports claims for statutory sick pay and some benefits. For the first seven days of sickness the person self-certifies; a fit note is not needed. After assessment (in person, by phone or video, or from a written report), the clinician chooses 'not fit for work' or 'may be fit for work taking account of the following advice', with options for a phased return, altered hours, amended duties and workplace adaptations, plus free-text comments on functional effects. The note covers a stated period or date, and may say whether a further assessment is needed. The advice concerns work in general, not only the current job. Employers are not bound by 'may be fit' advice; if they cannot accommodate it, the person is treated as not fit. Doctors and some other registered healthcare professionals, such as nurses, pharmacists, occupational therapists and physiotherapists, can issue them. Hospital teams should issue notes for absence that results from hospital care, rather than sending patients to their GP.",
    advanced:
      "The fit note was designed to shift thinking from incapacity to capacity: what the person can do. Prolonged absence makes return less likely and is linked to poorer physical and mental health, but pushing an unwell person back too early can also harm. Clinicians are not occupational health specialists, and the employer's knowledge of available adjustments matters; occupational health and schemes that fund workplace support can bridge that gap. Patients may return before a note expires without needing to be 'signed fit'.",
  },
  normal: {
    beginner: "For most people, good work gives money, routine, purpose and social contact, which all support health.",
    student: "Work is generally good for physical and mental health when it is safe and suitable; long periods out of work are associated with worse health, independent of the original condition.",
    advanced: "The relationship is bidirectional: illness causes job loss, and job loss worsens health, so separating cause and effect in the evidence is difficult.",
  },
  keyPoints: [
    "No fit note is needed for the first seven days: people self-certify.",
    "Two options: not fit for work, or may be fit with advice (phased return, altered hours, amended duties, adaptations).",
    "Describe the functional effects of the condition, not just the diagnosis.",
    "The employer decides whether adjustments are possible; if not, treat as not fit.",
    "Suitable work usually aids recovery; prolonged absence harms health.",
  ],
  mechanism: [
    {
      id: "absence",
      kind: "trigger",
      label: "A health condition affects a person's ability to work",
      why: {
        beginner: "Someone is ill or injured and is not sure if they can work.",
        student: "The encounter may be in primary care, on discharge from hospital, or with another registered professional involved in the person's care.",
      },
      claims: ["OTP-FIT-010"],
    },
    {
      id: "selfcert",
      kind: "process",
      label: "First seven days: self-certification, no fit note needed",
      from: [{ id: "absence", verb: "is covered at first by", type: "causes" }],
      why: {
        beginner: "For the first week, people tell their employer themselves that they are off sick.",
        student: "Self-certification covers the first seven calendar days; a fit note is for longer absences or when the person needs evidence for benefits.",
      },
      claims: ["OTP-FIT-001"],
    },
    {
      id: "assess",
      kind: "process",
      label: "Assess how the condition affects function at work",
      from: [{ id: "absence", verb: "beyond a week requires the clinician to", type: "causes" }],
      why: {
        beginner: "The clinician asks what the person can and cannot do, such as lifting, standing, concentrating or driving.",
        student: "Consider diagnosis, red flags, treatment side effects (for example sedation), physical and mental capacities, and the demands of work in general rather than only the current job.",
      },
      claims: ["OTP-FIT-010", "OTP-FIT-020"],
    },
    {
      id: "function",
      kind: "lab",
      label: "Functional picture: what the person can and cannot do",
      from: [{ id: "assess", verb: "produces", type: "reveals" }],
      why: {
        beginner: "The result is a clear description of abilities and limits.",
        student: "For example: can walk and sit, cannot lift heavy loads, cannot work night shifts during treatment, needs regular breaks; this goes into the comments.",
      },
      claims: ["OTP-FIT-020"],
    },
    {
      id: "worry",
      kind: "symptom",
      label: "Worry, low confidence and fear that work will cause harm",
      from: [{ id: "absence", verb: "often brings", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "People may fear that going back will make things worse or that they will lose their job.",
        student: "Fear avoidance, low mood and job insecurity prolong absence; addressing these is part of the consultation.",
      },
      claims: ["OTP-FIT-010"],
    },
    {
      id: "notfit",
      kind: "process",
      label: "'Not fit for work' for a stated period",
      from: [{ id: "function", verb: "leads, if no work is possible, to", type: "causes" }],
      why: {
        beginner: "If the person cannot do any work for now, the note says so for a set time.",
        student: "Used when the condition prevents work of any kind, for example after major surgery, during acute illness or intensive treatment; state the period and whether review is needed.",
      },
      claims: ["OTP-FIT-001", "OTP-FIT-020"],
    },
    {
      id: "mayfit",
      kind: "process",
      label: "'May be fit for work' with phased return, altered hours, amended duties or adaptations",
      from: [{ id: "function", verb: "leads, if some work is possible, to", type: "causes" }],
      predict: "If the employer cannot provide the lighter duties advised, does the patient need a new fit note?",
      why: {
        beginner: "If the person could work with some changes, the note suggests what would help.",
        student: "The employer decides whether the advice can be followed; if not, the note is treated as 'not fit for work' and no new note is needed. Comments should be specific and practical.",
      },
      claims: ["OTP-FIT-020"],
    },
    {
      id: "review",
      kind: "process",
      label: "Review, occupational health and workplace support",
      from: [
        { id: "notfit", verb: "is followed by", type: "causes" },
        { id: "mayfit", verb: "is followed by", type: "causes" },
      ],
      why: {
        beginner: "The clinician checks progress, and work health services can help with changes at work.",
        student: "Review before the note ends if needed; suggest occupational health input and schemes that fund workplace support; patients may return early without being 'signed fit'.",
      },
      claims: ["OTP-FIT-020"],
    },
    {
      id: "longterm",
      kind: "complication",
      label: "Prolonged absence, job loss and worse health",
      from: [
        { id: "notfit", verb: "if extended unnecessarily risks", type: "risk" },
        { id: "worry", verb: "if unaddressed risks", type: "risk" },
      ],
      why: "The longer someone is off work, the less likely they are to return; long-term worklessness is linked to poorer mental and physical health.",
      claims: ["OTP-FIT-010"],
    },
  ],
  mindMap: [
    { label: "Basics", items: ["Self-certify first seven days", "Statement of Fitness for Work", "Evidence for sick pay and benefits", "Issued after assessment", "No charge within NHS care"] },
    { label: "Options", items: ["Not fit for work", "May be fit for work", "Phased return", "Altered hours", "Amended duties", "Workplace adaptations"] },
    { label: "Who can issue", items: ["Doctors", "Nurses", "Pharmacists", "Occupational therapists", "Physiotherapists"] },
    { label: "Good practice", items: ["Describe function", "Work in general, not only current job", "Specific comments", "Set a period", "Address fears", "Hospital issues for hospital care"] },
    { label: "Support", items: ["Occupational health", "Workplace support schemes", "Employer adjustments", "Review before the note ends"] },
  ],
  presentation: {
    symptoms: [
      { text: "Request for a note after more than a week off work", node: "assess", claims: ["OTP-FIT-001", "OTP-FIT-020"] },
      { text: "Pain, fatigue or low mood limiting particular tasks", node: "function", presents: ["back-pain", "fatigue", "altered-mood"] },
      { text: "Worry about returning to work or losing the job", node: "worry", presents: ["feeling-anxious"] },
    ],
    signs: [
      { text: "Red flags that change the clinical plan before any work advice", node: "assess" },
      { text: "Observed function: walking, sitting, lifting, concentration", node: "function" },
      { text: "Medicine side effects such as sedation relevant to safety-critical work", node: "assess" },
    ],
    labs: [
      { text: "Specific limits recorded in the comments section", node: "function", claims: ["OTP-FIT-020"] },
      { text: "Employer unable to make the advised adjustments", node: "mayfit", claims: ["OTP-FIT-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment of the condition and red flags",
        shows: {
          beginner: "Whether there is something serious that needs treating first.",
          student: "Diagnosis, severity, expected course and any red flags; the fit note follows good clinical care rather than replacing it.",
        },
        node: "assess",
        claims: ["OTP-FIT-020"],
      },
      { test: "Functional assessment: what the person can and cannot do", shows: "Lifting, standing, walking, concentration, stamina, medicine side effects, and any safety-critical tasks such as driving or machinery.", node: "function", claims: ["OTP-FIT-020"] },
    ],
    confirmatory: [
      { test: "Explore beliefs, fears and work context", shows: "Fear avoidance, job insecurity and low mood that prolong absence and can be addressed.", node: "worry", claims: ["OTP-FIT-020"] },
    ],
    definitive: [
      { test: "Occupational health assessment where available", shows: "Specialist advice on adjustments and the person's fitness for their specific job.", node: "review", claims: ["OTP-FIT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat the underlying condition and act on any red flags before considering work advice", claims: ["OTP-FIT-020"] },
    ],
    firstLine: [
      { action: "Absence of seven days or fewer: explain self-certification; no fit note is needed", claims: ["OTP-FIT-001"] },
      { action: "Prefer 'may be fit for work' with specific advice when some work is possible: phased return, altered hours, amended duties or adaptations", claims: ["OTP-FIT-001"] },
    ],
    definitive: [
      { action: "Use 'not fit for work' when the condition prevents any work, for a stated period (at most three months at a time in the first six months), and plan review", claims: ["OTP-FIT-001"] },
      { action: "Hospital teams issue a fit note for absence resulting from hospital care, rather than redirecting to the GP", claims: ["OTP-FIT-001"] },
    ],
    escalation: [
      { action: "Prolonged or recurrent absence: suggest occupational health input and workplace support schemes, and address psychological barriers", claims: ["OTP-FIT-020"] },
      { action: "Disagreement about fitness or a request for a note that is not clinically justified: explain the role of the fit note and record the reasoning", claims: ["OTP-FIT-020"] },
    ],
  },
  reasoning: [
    { answer: "Suitable work supports health; a health condition can temporarily limit what a person can do at work." },
    { answer: "A condition reduces function, and fear, low mood or lack of adjustments can keep someone off work longer than the condition requires." },
    { answer: "Short absence is covered by self-certification; prolonged absence risks job loss and poorer health." },
    { answer: "A request for a note, with a description of what the person can and cannot do and their worries about work." },
    { answer: "Most common: musculoskeletal and common mental health conditions. Must not miss: red flags in the underlying condition and safety-critical limits such as sedation or seizures in people who drive or operate machinery." },
    { answer: "Red flags in the condition, safety-critical work with impaired function, and suicidal thoughts in someone off with low mood." },
    { answer: "Assess function, prefer 'may be fit' with specific advice when possible, use 'not fit' when no work is possible, and review." },
    { answer: "The employer's ability to adjust, occupational health advice, and changes in the condition alter the advice and its duration." },
  ],
  twist: {
    change: "He develops numbness in the saddle area and difficulty passing urine.",
    consequence: "The fit note becomes secondary: these are red flags for cauda equina syndrome, needing same-day emergency assessment and imaging.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a 'may be fit for work' note can help recovery more than a 'not fit for work' note for someone with improving back pain.",
      prompt: "Think about activity, deconditioning, fear and work.",
      keyPoints: ["Activity aids recovery in non-specific back pain", "Rest causes deconditioning", "Fear avoidance prolongs disability", "Adjustments allow safe return", "Long absence lowers chance of return"],
      model: "In non-specific back pain, staying active speeds recovery, whereas rest leads to deconditioning and reinforces fear of movement. A 'may be fit' note with lighter duties or shorter hours keeps the person active and connected to work, which protects against long-term absence and its harms.",
      rule: "Focus on what the person can do.",
    },
    q2: {
      kind: "recognition",
      stem: "A 34-year-old bus driver has been started on a sedating medicine and is off work with depression. He asks for a note saying he can return to full duties immediately.",
      prompt: "What safety issue should the doctor recognise?",
      keyPoints: ["Safety-critical job", "Sedating medicine", "Depression may affect concentration", "Consider fitness to drive", "Advise accordingly and check suicide risk"],
      model: "A safety-critical role combined with a sedating medicine and a condition that can impair concentration. The doctor should assess function and risk, consider fitness to drive, and may advise amended duties or not fit for work for now, while also asking about suicidal thoughts.",
      answerLabel: "Safety-critical work with impaired function",
      rule: "Safety-critical job: think about the public too.",
    },
    q3: {
      kind: "discrimination",
      stem: "A woman was off work for four days with gastroenteritis. Her employer asks her to bring a note from the GP.",
      lead: "What is the correct position?",
      options: [
        { text: "She can self-certify; a fit note is not needed for the first seven days", why: "Correct. Self-certification covers the first seven days of sickness." },
        { text: "The GP must issue a fit note for any absence", why: "Not required for seven days or fewer.", errorType: "knowledge" },
        { text: "She needs a 'may be fit for work' note to return", why: "No note is needed to return to work.", errorType: "knowledge" },
        { text: "Only a hospital doctor can certify gastroenteritis", why: "Not true; and self-certification applies.", errorType: "knowledge" },
        { text: "She must stay off until signed fit by a doctor", why: "There is no 'signed fit' requirement.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Self-certification covers the first seven days; employers may have their own forms, but a fit note is not needed.",
      rule: "Seven days or fewer: self-certify.",
    },
    q4: {
      kind: "investigation",
      stem: "A nurse with recovering tendinopathy of the shoulder asks for a fit note.",
      lead: "What is the most useful information to gather before advising?",
      options: [
        { text: "What she can and cannot do: lifting, reaching, repetitive tasks, and her work demands", why: "Correct. The fit note is based on functional effects." },
        { text: "An MRI of the shoulder", why: "Imaging rarely changes work advice for improving tendinopathy.", errorType: "application" },
        { text: "Her employer's sickness absence policy only", why: "Useful context, but function comes first.", errorType: "sequencing" },
        { text: "Her salary", why: "Not relevant to the clinical assessment.", errorType: "knowledge" },
        { text: "Nothing; issue 'not fit for work' for three months", why: "Ignores capacity for adjusted work.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Describe function and suggest adjustments; the employer considers whether they can make them.",
      rule: "Assess function, not just diagnosis.",
    },
    q5: {
      kind: "management",
      stem: "A man's fit note says he 'may be fit for work' with amended duties. His employer says no lighter duties are available.",
      lead: "What happens next?",
      options: [
        { text: "The note is treated as 'not fit for work' for its period; no new note is needed", why: "Correct. Employers decide whether they can follow the advice." },
        { text: "He must return to full duties", why: "The advice was for amended duties; he should not be forced into full duties.", errorType: "application" },
        { text: "The GP must issue a new 'not fit for work' note", why: "Not required.", errorType: "knowledge" },
        { text: "The GP must contact the employer to negotiate duties", why: "Not the GP's role; occupational health can help.", errorType: "application" },
        { text: "The note becomes invalid and he loses sick pay", why: "The note remains valid evidence.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "If adjustments cannot be made, the 'may be fit' note is treated as 'not fit' for the same period.",
      rule: "No adjustments available: treat as not fit.",
    },
  },
  levels: {
    "A health condition affects a person's ability to work": { beginner: "Illness affects work" },
    "First seven days: self-certification, no fit note needed": { beginner: "First week: no note needed" },
    "Assess how the condition affects function at work": { beginner: "Work out what they can do" },
    "Functional picture: what the person can and cannot do": { beginner: "A clear list of abilities and limits" },
    "Worry, low confidence and fear that work will cause harm": { beginner: "Worries about going back" },
    "'Not fit for work' for a stated period": { beginner: "Not able to work for now" },
    "'May be fit for work' with phased return, altered hours, amended duties or adaptations": { beginner: "Could work with changes" },
    "Review, occupational health and workplace support": { beginner: "Check progress and get support" },
    "Prolonged absence, job loss and worse health": { beginner: "Long time off can harm health" },
  },
  enquiry: {
    opening: "The fit note was introduced to focus on what people can do, yet most notes still say 'not fit for work'.",
    questions: [
      {
        question: "Why do clinicians rarely use the 'may be fit for work' option?",
        status: "emerging",
        answer: {
          beginner: "Clinicians may not know the job well, may worry about getting it wrong, or may feel under pressure from patients.",
          student: "Suggested reasons include short consultations, limited knowledge of workplaces, concern for the clinician-patient relationship, patient expectations, and doubt that employers will make adjustments. Training and access to occupational health have been proposed to help.",
          advanced: "Evaluations of notes show low use of the 'may be fit' option, but why is studied mainly through surveys and interviews; whether changes to the form, training or wider issuing rights shift practice is still being assessed.",
        },
        discriminate: "Does access to occupational health advice at the point of issue increase use of the 'may be fit' option and earlier return?",
        limits: "Return to work depends on employers, the economy and the condition, so effects of note wording are hard to isolate.",
        claims: ["OTP-FIT-010"],
      },
    ],
  },
  sources: [S.dwpFitNote, S.ukGuidance, S.textbook],
  claims: [
    { id: "OTP-FIT-010", text: "Health benefits of suitable work and harms of prolonged sickness absence; functional rather than diagnostic thinking about work; fear avoidance and low mood as barriers to return; activity in non-specific back pain; and research on use of the 'may be fit' option. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OTP-FIT-001", text: "People self-certify the first 7 calendar days of sickness absence (including weekends and bank holidays), so no fit note is needed then. Doctors, nurses, occupational therapists, pharmacists and physiotherapists can certify fit notes after an assessment face to face, by video or telephone, or from another professional's written report; the professional responsible for the episode of care (including hospital and A&E teams when absence will exceed 7 days) should issue it. In the first six months of a condition a note lasts at most three months. Always consider 'may be fit for work' with adjustments (amended duties, altered hours, phased return, workplace adaptations); use 'not fit for work' only when the person cannot do any work.", source: "dwp-fit-note-guidance", locator: "Sections 1.3, 2.1 to 2.2; annex B", review: "unreviewed" },
    { id: "OTP-FIT-020", text: "Self-certification for the first seven days of sickness; the Statement of Fitness for Work and its 'not fit' and 'may be fit' options with phased return, altered hours, amended duties and workplace adaptations; assessment in person, remotely or from a report; advice about work in general; employers deciding on adjustments and treating notes as 'not fit' when they cannot; issuing by doctors and some other registered professionals including nurses, pharmacists, occupational therapists and physiotherapists; hospital teams issuing notes for hospital care; no requirement to be 'signed fit'; occupational health and workplace support schemes; and attention to safety-critical work. Not yet checked against current Department for Work and Pensions or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
