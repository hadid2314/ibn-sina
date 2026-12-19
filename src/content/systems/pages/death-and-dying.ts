import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Death and dying: a situational presentation built as a decision pathway, from recognising that a person is dying,
 * through verification of death, to certification, medical examiner scrutiny or coroner referral, and care of the
 * bereaved. Teaching draft, not clinically reviewed. Legal and procedural points come from general UK teaching and
 * have not yet been checked against UK guidance or legislation.
 */
export const deathAndDying: TopicPage = {
  slug: "death-and-dying",
  vignette: {
    text:
      "You are the foundation doctor on a medical ward overnight. A nurse calls to say that an 84-year-old man admitted five days ago with pneumonia on a background of advanced heart failure has stopped breathing. He had a do not attempt cardiopulmonary resuscitation decision and a plan for comfort care, and his daughter was with him. On the drug chart you notice he fell at his care home a week before admission and was found to have a fractured hip, which was managed without surgery.",
    question: "What must you do now, and can a doctor simply complete the cause of death certificate in the morning?",
    reveal:
      "First confirm death by a careful verification examination, record it with the time, and speak kindly with his daughter. The death was expected, but the recent fall and hip fracture may have contributed to his decline. A death that may be linked to an injury is not purely natural, so the certifying doctor should discuss it with the medical examiner and it is likely to need referral to the coroner rather than routine certification. The team also notes any implanted device and infection risk for the funeral director and offers the family information on what happens next.",
  },
  summary: {
    beginner:
      "When someone is dying, doctors try to recognise it early so the person can be comfortable and the family prepared. After death, a doctor or trained nurse checks and records that the person has died. A doctor then writes down the cause of death on a certificate, which an independent senior doctor (the medical examiner) checks. If the death was sudden, unexplained, caused by an injury or not natural, it goes to the coroner instead, who may order a post-mortem examination. Throughout, kind and clear communication with the family matters most.",
    student:
      "Core tasks: recognise dying and plan care (comfort, anticipatory medicines, do not attempt cardiopulmonary resuscitation (DNACPR) decision, preferred place of death, family communication); verify death (absence of central pulse, heart sounds and breath sounds over a period of observation, fixed dilated pupils, no response to pain), documenting time and findings; complete the Medical Certificate of Cause of Death (MCCD) with a disease-based sequence in Part 1 (1a the final disease, 1b and 1c what led to it) and contributing conditions in Part 2, avoiding modes of death alone; discuss with the medical examiner, who scrutinises the records and speaks to the family; refer to the coroner when the cause is unknown, or the death is violent, unnatural, related to injury, poisoning, treatment or procedures, neglect, industrial disease, or occurred in state detention. Note implanted devices (pacemakers, defibrillators) and infection risk for the funeral director.",
    advanced:
      "The hard judgements are about causation and honesty: whether a fall, a procedure or a medication error 'more than minimally' contributed to death, how to write a sequence that is true when several diseases interact, and how to explain to a family that a coroner referral is a legal requirement, not an accusation. Expected deaths still deserve a review for learning, and the medical examiner's conversation with the family often surfaces concerns about care. Organ and tissue donation should be considered routinely, and specialist nurses for donation are contacted early when a patient may be a donor.",
  },
  normal: {
    beginner: "Most deaths in the UK follow a long illness and are expected. Good care at the end of life lets people die comfortably, where they want, with the people they love.",
    student:
      "Death is the irreversible loss of the capacity for consciousness together with the irreversible loss of the capacity to breathe. In practice it is usually confirmed after cardiorespiratory arrest; brainstem death testing applies only to ventilated patients in critical care. The law requires every death to be certified and registered, with independent scrutiny.",
    advanced: "Systems of certification aim to give the family a truthful account, to produce accurate mortality statistics, and to detect deaths that need investigation; each purpose fails if the cause is written vaguely or if a reportable death is certified routinely.",
  },
  keyPoints: [
    "Recognising dying early allows comfort care, anticipatory medicines and time with family.",
    "Verify death by careful examination over a period of observation; record findings and time.",
    "The cause of death is a disease sequence, not a mode such as 'cardiac arrest'.",
    "Unknown, sudden, violent, unnatural or treatment-related deaths go to the coroner.",
    "Record implanted devices and infection risk; consider organ and tissue donation.",
  ],
  mechanism: [
    {
      id: "dying",
      kind: "trigger",
      label: "A patient is dying or has died",
      why: {
        beginner: "Doctors are involved before death, at the moment of death and in the paperwork and family care afterwards.",
        student: "The encounter may be an expected death after a period of dying, a sudden death, or a death after treatment; each route asks different questions.",
      },
      claims: ["OTP-DAD-010"],
    },
    {
      id: "recognise",
      kind: "process",
      label: "Recognise dying and plan comfort care",
      from: [{ id: "dying", verb: "first requires the team to", type: "causes" }],
      why: {
        beginner: "Seeing that someone is in their last days lets the team focus on comfort and on the family.",
        student: "Signs include increasing weakness and drowsiness, reduced intake, changes in breathing and mottled skin. Plan: DNACPR decision, stop unhelpful tests and medicines, anticipatory medicines, preferred place of death, regular review.",
      },
      claims: ["OTP-DAD-010", "OTP-DAD-001", "OTP-DAD-020"],
    },
    {
      id: "verify",
      kind: "process",
      label: "Verify and record the death",
      from: [{ id: "dying", verb: "after death needs the doctor to", type: "causes" }],
      why: {
        beginner: "A doctor or trained nurse examines the person carefully to confirm death and writes down the time.",
        student: "Confirm absence of a central pulse, heart sounds and breath sounds over a period of observation, pupils fixed and dilated, no response to a painful stimulus; record the time, who was present and any implanted device.",
      },
      claims: ["OTP-DAD-010", "OTP-DAD-020"],
    },
    {
      id: "nofindings",
      kind: "sign",
      label: "No pulse, heart or breath sounds; fixed pupils; no response",
      from: [{ id: "verify", verb: "is confirmed by", type: "reveals" }],
      why: "These findings together, sustained over the observation period, confirm death after cardiorespiratory arrest.",
      claims: ["OTP-DAD-020"],
    },
    {
      id: "natural",
      kind: "process",
      label: "Known natural cause: certify with medical examiner scrutiny",
      from: [{ id: "verify", verb: "leads, if the cause is known and natural, to", type: "causes" }],
      predict: "A patient dies of pneumonia two weeks after a fall that broke his hip. Is this a natural death?",
      why: {
        beginner: "If the doctor knows the illness that caused death and nothing else is suspicious, they write the certificate, which an independent senior doctor checks.",
        student: "The attending doctor completes the MCCD: Part 1 is the sequence ending in the underlying cause, Part 2 lists contributing conditions. The medical examiner reviews the records, agrees the wording and speaks to the family.",
      },
      claims: ["OTP-DAD-020"],
    },
    {
      id: "coroner",
      kind: "process",
      label: "Unknown or unnatural cause: refer to the coroner",
      from: [{ id: "verify", verb: "leads, if the cause is unknown or unnatural, to", type: "causes" }],
      why: {
        beginner: "Sudden, unexplained or injury-related deaths are looked at by the coroner, a legal officer who decides whether more investigation is needed.",
        student: "Report deaths where the cause is unknown, or that may be due to violence, injury, poisoning, self-harm, neglect, an industrial disease, a medical procedure or treatment, or that occurred in state detention.",
      },
      claims: ["OTP-DAD-020"],
    },
    {
      id: "postmortem",
      kind: "lab",
      label: "Coroner's post-mortem examination or inquest may establish the cause",
      from: [{ id: "coroner", verb: "may order", type: "reveals" }],
      why: {
        beginner: "Sometimes the coroner asks a pathologist to examine the body to find out why the person died.",
        student: "The coroner decides whether a post-mortem examination is needed and whether to hold an inquest; families can be told this is a legal process, not a judgement on them or the team.",
      },
      claims: ["OTP-DAD-020"],
    },
    {
      id: "bereaved",
      kind: "symptom",
      label: "Family grief, questions and practical needs",
      from: [
        { id: "recognise", verb: "is eased by preparation, which shapes", type: "causes" },
        { id: "natural", verb: "is followed by", type: "causes" },
      ],
      why: {
        beginner: "Families need honest information, time and kindness, and to know what happens next.",
        student: "Explain what happened in plain words, what the certificate or coroner process involves, how to register the death, and where bereavement support is available; respect cultural and religious needs about timing and care of the body where possible.",
      },
      claims: ["OTP-DAD-010", "OTP-DAD-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Missed reportable death, wrong certificate or added distress",
      from: [{ id: "natural", verb: "if misjudged leads to", type: "risk" }],
      why: "A reportable death certified routinely denies the family an investigation and hides learning; a vague certificate distorts statistics; poor communication adds lasting harm to grief.",
      claims: ["OTP-DAD-010"],
    },
  ],
  mindMap: [
    { label: "Before death", items: ["Recognise dying", "DNACPR decision", "Anticipatory medicines", "Preferred place of death", "Family communication"] },
    { label: "At death", items: ["Verification examination", "Time and findings recorded", "Implanted devices", "Infection risk", "Organ and tissue donation"] },
    { label: "Certification", items: ["Part 1 disease sequence", "Part 2 contributing conditions", "Avoid modes of death", "Medical examiner scrutiny"] },
    { label: "Coroner referral", items: ["Cause unknown", "Violence, injury or poisoning", "Self-harm", "Neglect", "Treatment or procedure related", "Industrial disease", "State detention"] },
    { label: "After death", items: ["Explain next steps", "Registration", "Bereavement support", "Cultural and religious needs", "Learning review"] },
  ],
  presentation: {
    symptoms: [
      { text: "Increasing weakness, drowsiness and reduced intake in progressive illness", node: "recognise", presents: ["end-of-life-care-symptoms-of-terminal-illness"] },
      { text: "Family asking what happened and what to do next", node: "bereaved" },
      { text: "History of a fall, injury, procedure or possible medicine error before death", node: "coroner", presents: ["falls"], claims: ["OTP-DAD-020"] },
    ],
    signs: [
      { text: "No central pulse, heart sounds or breath sounds over the observation period", node: "nofindings", presents: ["cardiorespiratory-arrest"] },
      { text: "Pupils fixed and dilated; no response to a painful stimulus", node: "nofindings" },
      { text: "Pacemaker or implantable defibrillator palpable or documented", node: "verify" },
      { text: "Injuries or features that do not fit a natural death", node: "coroner" },
    ],
    labs: [
      { text: "Notes show the diagnosis and course that explain the death", node: "natural" },
      { text: "Post-mortem findings where the coroner orders one", node: "postmortem", claims: ["OTP-DAD-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Verification of death examination",
        shows: {
          beginner: "Careful listening and looking confirms that the person has died.",
          student: "Central pulse, heart and breath sounds absent over a period of observation, fixed dilated pupils, no motor response to pain; record time, findings and witnesses.",
        },
        node: "nofindings",
        claims: ["OTP-DAD-020"],
      },
      { test: "Review of the notes and the circumstances of death", shows: "Whether the cause is known and natural, or whether injury, a procedure, a medicine or neglect may have contributed.", node: "natural", claims: ["OTP-DAD-020"] },
    ],
    confirmatory: [
      { test: "Discussion with the medical examiner", shows: "Independent scrutiny of the proposed cause of death and of any reason for coroner referral; the family's view is sought.", node: "natural", claims: ["OTP-DAD-020"] },
    ],
    definitive: [
      { test: "Coroner's decision, with post-mortem examination or inquest if needed", shows: "The legal determination of how and why the person died when the cause is unknown or unnatural.", node: "postmortem", claims: ["OTP-DAD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "When dying is recognised: agree a DNACPR decision and a comfort-focused plan, prescribe anticipatory medicines, and tell the family", claims: ["OTP-DAD-001", "OTP-DAD-020"] },
      { action: "After death: verify and document, inform the responsible team, and give the family time, privacy and a clear explanation", claims: ["OTP-DAD-020"] },
    ],
    firstLine: [
      { action: "Natural, known cause: complete the MCCD with a disease sequence in Part 1 and contributing conditions in Part 2, and discuss with the medical examiner", claims: ["OTP-DAD-020"] },
      { action: "Record implanted devices and infection risk for the mortuary and funeral director; devices may need removal or deactivation before cremation", claims: ["OTP-DAD-020"] },
    ],
    definitive: [
      { action: "Refer to the coroner when the cause is unknown or the death may be unnatural, and explain to the family why", claims: ["OTP-DAD-020"] },
      { action: "Signpost registration and bereavement support, and respect religious and cultural requirements where possible", claims: ["OTP-DAD-020"] },
    ],
    escalation: [
      { action: "Unsure whether a death is reportable or how to word the certificate: ask a senior and the medical examiner before writing it", claims: ["OTP-DAD-020"] },
      { action: "Possible donor: contact the specialist nurse for organ donation early, before treatment is withdrawn", claims: ["OTP-DAD-020"] },
    ],
  },
  reasoning: [
    { answer: "Most deaths are expected after illness; the law requires each to be confirmed, certified with a true cause and scrutinised, and the family deserves good care throughout." },
    { answer: "Dying may go unrecognised, death may be confirmed carelessly, or a death with an unnatural element may be treated as routine." },
    { answer: "Unrecognised dying brings burdensome treatment and missed goodbyes; a wrong route denies families an investigation and corrupts statistics." },
    { answer: "Dying shows as weakness, drowsiness and reduced intake; death is confirmed by absent pulse, heart and breath sounds, fixed pupils and no response." },
    { answer: "Most often: an expected death from a known disease, certified routinely. Must not be missed: a death after injury, a procedure, a medicine error, neglect or self-harm, or in detention, which goes to the coroner." },
    { answer: "Sudden or unexplained death, any injury or fall in the story, a death soon after a procedure, concerns raised by the family, or uncertainty about the cause." },
    { answer: "Plan comfort before death; verify carefully; certify a disease sequence with medical examiner scrutiny; refer anything unknown or unnatural to the coroner." },
    { answer: "A contributing injury or treatment, a family concern, or a possible donor changes the route; the medical examiner and coroner decide the next step." },
  ],
  twist: {
    change: "The same man had no fall, no procedure and a clear course of pneumonia complicating advanced heart failure, and his daughter has no concerns about his care.",
    consequence: "This is an expected natural death: the attending doctor proposes the cause (for example 1a pneumonia, with heart failure in Part 2 or in the sequence) and agrees it with the medical examiner, without coroner referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why 'cardiorespiratory arrest' is not an acceptable cause of death on a certificate.",
      prompt: "What should Part 1 of the certificate describe?",
      keyPoints: ["Everyone's heart and breathing stop at death", "That is a mode, not a cause", "Part 1 is a disease sequence", "The lowest line is the underlying cause", "Statistics and families need the true disease"],
      model: "Every death ends with the heart and breathing stopping, so naming that tells nobody why the person died. Part 1 should give the chain of diseases ending in the underlying cause that started it, with other contributing conditions in Part 2, so the family has a true account and mortality statistics reflect the disease.",
      rule: "Write the disease, not the mode.",
    },
    q2: {
      kind: "recognition",
      stem: "A 76-year-old woman dies on the ward three days after an elective hip replacement. Her team believes she had a pulmonary embolism.",
      prompt: "Can the team certify the death routinely?",
      keyPoints: ["Death soon after a procedure", "Possibly related to treatment", "Not purely natural", "Discuss with the medical examiner", "Refer to the coroner"],
      model: "No. A death that may be related to a medical procedure or treatment must be reported to the coroner, even if the probable cause is known. The team discusses it with the medical examiner and refers, explaining to the family that this is a legal requirement.",
      answerLabel: "Coroner referral (treatment-related death)",
      rule: "Death after a procedure: think coroner.",
    },
    q3: {
      kind: "discrimination",
      stem: "Which of these deaths can usually be certified by the attending doctor, with medical examiner scrutiny, without coroner referral?",
      lead: "Which is the most appropriate for routine certification?",
      options: [
        { text: "An expected death from metastatic lung cancer in a hospice", why: "Correct. A known, natural cause with no unnatural element." },
        { text: "A death after a fall at home with a head injury", why: "Injury is an unnatural element; refer to the coroner.", errorType: "knowledge" },
        { text: "A sudden death in a fit 40-year-old with no known illness", why: "The cause is unknown; refer to the coroner.", errorType: "discrimination" },
        { text: "A death in police custody", why: "Deaths in state detention are always reported.", errorType: "knowledge" },
        { text: "A death after an accidental overdose of a prescribed opioid", why: "Poisoning and medicine-related deaths are reportable.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Routine certification is for known natural causes; anything unknown, violent, unnatural, treatment-related or in detention goes to the coroner.",
      rule: "Known and natural: certify. Otherwise: coroner.",
    },
    q4: {
      kind: "investigation",
      stem: "A nurse asks you to verify the death of a patient on the ward who had a DNACPR decision.",
      lead: "Which finding is part of verifying death?",
      options: [
        { text: "Absence of heart and breath sounds over a period of observation", why: "Correct. Combined with an absent central pulse, fixed pupils and no response to pain." },
        { text: "A flat line on the bedside monitor alone", why: "Monitors can mislead; a clinical examination is required.", errorType: "reading" },
        { text: "Absence of a radial pulse", why: "Use a central pulse; a radial pulse may be impalpable in shock.", errorType: "knowledge" },
        { text: "An arterial blood gas showing acidosis", why: "Not part of verification after cardiorespiratory arrest.", errorType: "application" },
        { text: "A formal brainstem death test", why: "Used only for ventilated patients in critical care.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Verification is a structured clinical examination over a period of observation, with time and findings documented.",
      rule: "Verify by examination, not by monitor.",
    },
    q5: {
      kind: "management",
      stem: "A man with a permanent pacemaker dies of known heart failure. His family wants cremation.",
      lead: "What should the certifying team make sure is recorded?",
      options: [
        { text: "The presence of the pacemaker, so it can be removed before cremation", why: "Correct. Some implanted devices can explode in a cremator and must be removed or made safe." },
        { text: "Nothing extra; pacemakers do not matter after death", why: "Devices matter for cremation safety.", errorType: "knowledge" },
        { text: "A coroner referral because of the pacemaker", why: "A device alone does not make a death reportable.", errorType: "discrimination" },
        { text: "A post-mortem examination to check the device", why: "Not needed when the cause is known and natural.", errorType: "application" },
        { text: "Ask the family to arrange device removal themselves", why: "The team records it and the mortuary or funeral director arranges removal.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Record implanted devices and infection risk at verification and on the paperwork so the body can be handled safely.",
      rule: "Pacemaker plus cremation: record and remove.",
      safetyCritical: true,
    },
  },
  levels: {
    "A patient is dying or has died": { beginner: "Someone is dying or has died" },
    "Recognise dying and plan comfort care": { beginner: "Notice dying and focus on comfort" },
    "Verify and record the death": { beginner: "Check and write down the death" },
    "No pulse, heart or breath sounds; fixed pupils; no response": { beginner: "Signs that confirm death" },
    "Known natural cause: certify with medical examiner scrutiny": { beginner: "Natural death: certificate, checked by another doctor" },
    "Unknown or unnatural cause: refer to the coroner": { beginner: "Unexplained death: tell the coroner" },
    "Coroner's post-mortem examination or inquest may establish the cause": { beginner: "The coroner may look into it" },
    "Family grief, questions and practical needs": { beginner: "Looking after the family" },
    "Missed reportable death, wrong certificate or added distress": { beginner: "What goes wrong if this is done badly" },
  },
  enquiry: {
    opening: "Doctors are asked to name a single underlying cause of death, yet most older people die with several diseases acting together.",
    questions: [
      {
        question: "Can a single 'underlying cause' honestly describe death with multiple long-term conditions?",
        status: "debated",
        answer: {
          beginner: "Not always. When many illnesses add up, choosing one as the cause can leave out part of the story.",
          student: "Certification rules ask for one underlying cause, which suits a single disease but fits multimorbidity and frailty less well. Part 2 captures contributing conditions, but statistics are usually built from the underlying cause alone.",
          advanced: "Researchers analyse all conditions mentioned on certificates (multiple-cause analysis) to see the burden of conditions that rarely appear as the underlying cause; how best to code frailty and multimorbidity remains debated.",
        },
        discriminate: "Do mortality patterns change when all certificate mentions are analysed rather than the underlying cause alone?",
        limits: "Certificate accuracy itself varies, so any analysis inherits the errors of the original wording.",
        claims: ["OTP-DAD-010"],
      },
    ],
  },
  sources: [S.ng31, S.ukGuidance, S.textbook],
  claims: [
    { id: "OTP-DAD-010", text: "Recognition of the dying phase; the definition of death and its confirmation after cardiorespiratory arrest; the purposes of death certification; the needs of bereaved families; the harms of missed reportable deaths and vague certificates; and debate about single underlying causes in multimorbidity. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OTP-DAD-001", text: "Adults in the last days of life: signs include agitation, Cheyne-Stokes breathing, falling consciousness, mottled skin, noisy secretions and progressive weight loss; improvement may mean stabilising. Avoid investigations unlikely to change care; reassess at least every 24 hours; seek experienced advice when uncertain. Discuss prognosis honestly (unless the person does not wish it), explore advance statements, advance decisions and lasting power of attorney, and make an individualised care plan with a named lead professional. Support drinking, frequent mouth care; assess hydration daily and consider a trial of clinically assisted hydration for distressing symptoms, monitored at least every 12 hours. Stop medicines without symptomatic benefit; avoid intramuscular injections (use subcutaneous or intravenous); consider a syringe pump if more than 2 or 3 as-required doses in 24 hours; start low and reassess at least daily. Do not routinely start oxygen for breathlessness (only for symptomatic hypoxaemia); consider an opioid, benzodiazepine or both. Obstructive bowel nausea: hyoscine butylbromide, then octreotide after 24 hours. Agitation: treat reversible causes, consider benzodiazepine or antipsychotic. Noisy secretions: reassure; consider atropine, glycopyrronium, hyoscine butylbromide or hyoscine hydrobromide. Prescribe individualised anticipatory medicines early with indications and doses.", source: "nice-ng31", locator: "NG31 1.1 to 1.6", review: "unreviewed" },
    { id: "OTP-DAD-020", text: "Comfort-focused planning with DNACPR decisions and anticipatory medicines when dying is recognised; the verification of death examination over a period of observation and its documentation; completion of the Medical Certificate of Cause of Death with a disease sequence and contributing conditions; medical examiner scrutiny; categories of death reportable to the coroner, including unknown cause, violence, injury, poisoning, self-harm, neglect, industrial disease, treatment-related deaths and deaths in state detention; post-mortem examination and inquest; recording implanted devices and infection risk before cremation; organ donation referral; and bereavement and registration information. Not yet checked against NICE or other UK guidance or legislation.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
