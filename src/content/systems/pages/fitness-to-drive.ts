import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Fitness to drive: a situational presentation built as a decision pathway, from a medical condition or medicine
 * that could impair driving, through the main routes to unsafe driving (sudden incapacity, vision, cognition and
 * motor function, substances), advice against DVLA standards, the driver's duty to notify, and the doctor's duty when
 * a patient keeps driving. Teaching draft, not reviewed. Licensing rules and time periods come from general UK
 * teaching and have not yet been checked against current DVLA standards or GMC guidance.
 */
export const fitnessToDrive: TopicPage = {
  slug: "fitness-to-drive",
  vignette: {
    text:
      "A 38-year-old delivery van driver attends the emergency department after his wife saw him go stiff and shake for two minutes at home last night, then remain confused for half an hour. He has bitten the side of his tongue. He has never had anything like this before. His examination and blood tests are normal, and he is referred to a first-fit clinic. As he leaves, he mentions that he is due to drive his round this afternoon.",
    question: "What advice must he be given about driving, and whose responsibility is it to tell the licensing agency?",
    reveal:
      "This sounds like a first generalised seizure. He must be told clearly not to drive, and that he has a legal duty to tell the Driver and Vehicle Licensing Agency (DVLA). For a car licence, a single unprovoked seizure usually means a period off driving, with the length depending on investigation findings; for larger vehicles the rules are much stricter. The advice and his understanding should be documented. If he later continues to drive against advice, the doctor should try to persuade him to stop and may then inform the DVLA medical adviser, telling him before and after doing so.",
  },
  summary: {
    beginner:
      "Some illnesses and medicines can make driving dangerous, for example if they cause sudden blackouts or fits, poor eyesight, confusion or slow reactions. In the UK, drivers are legally responsible for telling the licensing agency (the DVLA) about conditions that affect driving. Doctors must explain this clearly and write it down. Most people can drive again once the condition is controlled. If someone keeps driving when they should not, a doctor may tell the DVLA to protect the public.",
    student:
      "The licence holder has the legal duty to notify the DVLA of a relevant condition; the clinician's role is to recognise it, advise the person clearly (including that they must not drive meanwhile where applicable), and document the advice. Standards differ for Group 1 (cars, motorcycles) and Group 2 (lorries, buses), which are stricter. Commonly examined Group 1 rules: a first unprovoked seizure means 6 months off driving, or 12 months if an underlying cause raises the risk; epilepsy requires 12 months free of seizures; stroke means no driving for 1 month, with notification only if a deficit persists; transient ischaemic attack means 1 month off driving after each episode; reflex syncope with a reliable prodrome that did not happen while driving needs no restriction; vision must allow reading a number plate at 20 metres, with Snellen 6/12 using both eyes and an adequate visual field; people on insulin must notify, monitor glucose around driving and report recurrent severe hypoglycaemia. If a patient continues driving against advice, make every reasonable effort to persuade them to stop; if they do not, the doctor may disclose to the DVLA medical adviser, informing the patient.",
    advanced:
      "Driving rules balance individual liberty and livelihood against public safety, using recurrence risk thresholds that are stricter for Group 2 because of vehicle size and time at the wheel. Rules change and are condition-specific, so clinicians check the current DVLA standards rather than relying on memory. Disclosure without consent is justified in the public interest when a patient continues to drive unsafely, but should follow persuasion and be proportionate.",
  },
  normal: {
    beginner: "Safe driving needs you to stay alert, see clearly, think quickly and control the car with your hands and feet.",
    student: "Driving requires sustained consciousness, adequate visual acuity and fields, attention, judgement, processing speed, and motor and sensory function of the limbs.",
    advanced: "Risk depends both on the chance of a sudden event and on its consequences; brief loss of control at speed in a heavy vehicle is more dangerous than the same event in a car.",
  },
  keyPoints: [
    "The driver has the legal duty to tell the DVLA; the doctor must advise and document.",
    "Group 2 (lorry, bus) standards are stricter than Group 1 (car, motorcycle).",
    "Sudden incapacity, vision, cognition and substances are the main routes to unsafe driving.",
    "Check current DVLA standards for each condition rather than relying on memory.",
    "If a patient keeps driving against advice: persuade, then inform the DVLA medical adviser, telling the patient.",
  ],
  mechanism: [
    {
      id: "condition",
      kind: "trigger",
      label: "A condition or medicine that could impair driving",
      why: {
        beginner: "An illness, injury or medicine might make it unsafe to drive.",
        student: "The encounter may follow a seizure, blackout, stroke, diagnosis of dementia or diabetes on insulin, a change in vision, or new sedating medicine.",
      },
      claims: ["OTP-FTD-010"],
    },
    {
      id: "sudden",
      kind: "process",
      label: "Risk of sudden incapacity: seizure, syncope, hypoglycaemia, arrhythmia",
      from: [{ id: "condition", verb: "may cause", type: "causes" }],
      why: {
        beginner: "Some conditions can make a person black out or lose control without warning.",
        student: "Seizures, unexplained or cardiac syncope, hypoglycaemia on insulin or sulfonylureas, arrhythmias and severe sleep apnoea with sleepiness.",
      },
      claims: ["OTP-FTD-010"],
    },
    {
      id: "vision",
      kind: "process",
      label: "Reduced visual acuity or visual field",
      from: [{ id: "condition", verb: "may cause", type: "causes" }],
      why: {
        beginner: "If a person cannot see well enough, they cannot spot hazards in time.",
        student: "Cataract, glaucoma, diabetic retinopathy, macular degeneration, and field loss after stroke or from pituitary tumours.",
      },
      claims: ["OTP-FTD-010"],
    },
    {
      id: "cognition",
      kind: "process",
      label: "Impaired cognition, motor control or judgement",
      from: [{ id: "condition", verb: "may cause", type: "causes" }],
      why: {
        beginner: "Memory problems, weakness or alcohol and drugs can slow reactions and judgement.",
        student: "Dementia, stroke, Parkinson disease, severe mental illness, alcohol and drug misuse, and sedating medicines.",
      },
      claims: ["OTP-FTD-010"],
    },
    {
      id: "episode",
      kind: "symptom",
      label: "Blackout, fit, near-miss or getting lost while driving",
      from: [
        { id: "sudden", verb: "shows as", type: "reveals" },
        { id: "cognition", verb: "shows as", type: "reveals" },
      ],
      why: {
        beginner: "The clue may be a blackout, a fit, a near-miss or family members worrying about the person's driving.",
        student: "History from the patient and witnesses about events, warnings, timing and recurrence, and collateral history about driving.",
      },
      claims: ["OTP-FTD-010"],
    },
    {
      id: "acuity",
      kind: "lab",
      label: "Visual acuity and field testing; investigation results",
      from: [
        { id: "vision", verb: "is measured by", type: "reveals" },
        { id: "sudden", verb: "is graded by", type: "reveals" },
      ],
      why: {
        beginner: "Eye tests and other test results help decide whether driving is safe.",
        student: "Number plate test and acuity, formal visual fields where needed; ECG, imaging and EEG results influence recurrence risk after seizures or syncope.",
      },
      claims: ["OTP-FTD-020"],
    },
    {
      id: "advise",
      kind: "process",
      label: "Advise against DVLA standards for Group 1 or Group 2; driver notifies",
      from: [
        { id: "episode", verb: "leads the clinician to", type: "causes" },
        { id: "acuity", verb: "informs the decision to", type: "causes" },
        { id: "vision", verb: "leads the clinician to", type: "causes" },
      ],
      why: {
        beginner: "The doctor checks the rules for the condition and the type of licence, tells the person whether they can drive, and explains that they must tell the DVLA.",
        student: "Check current DVLA standards for the condition and licence group; advise clearly, including on stopping driving meanwhile; explain the legal duty to notify and the insurance implications; document the advice.",
      },
      claims: ["OTP-FTD-020"],
    },
    {
      id: "disclose",
      kind: "process",
      label: "Patient keeps driving: persuade, then inform the DVLA medical adviser",
      from: [{ id: "advise", verb: "if ignored leads to", type: "causes" }],
      predict: "Should the doctor tell the patient before informing the DVLA?",
      why: {
        beginner: "If someone ignores the advice, the doctor tries hard to convince them, and if that fails can tell the DVLA to protect others.",
        student: "Make every reasonable effort to persuade, involving family if the patient agrees; if the patient continues to drive, disclose relevant information to the DVLA medical adviser promptly, tell the patient beforehand and confirm afterwards in writing.",
      },
      claims: ["OTP-FTD-020"],
    },
    {
      id: "crash",
      kind: "complication",
      label: "Collision injuring the driver or others",
      from: [{ id: "sudden", verb: "if unaddressed can cause", type: "risk" }],
      why: "A seizure, hypoglycaemia or blackout at the wheel, or unsafe driving from poor vision or cognition, can cause a crash that injures or kills the driver and others.",
      claims: ["OTP-FTD-010"],
    },
  ],
  mindMap: [
    { label: "Sudden incapacity", items: ["First seizure", "Epilepsy", "Cardiac or unexplained syncope", "Hypoglycaemia on insulin", "Arrhythmia", "Sleep apnoea with sleepiness"] },
    { label: "Vision", items: ["Number plate test", "Visual acuity", "Visual fields", "Cataract, glaucoma, retinopathy"] },
    { label: "Cognition and motor", items: ["Dementia", "Stroke and TIA", "Parkinson disease", "Severe mental illness", "Alcohol and drugs", "Sedating medicines"] },
    { label: "Licence groups", items: ["Group 1: car, motorcycle", "Group 2: lorry, bus", "Group 2 stricter"] },
    { label: "Duties", items: ["Driver notifies DVLA", "Doctor advises and documents", "Check current standards", "Persuade, then disclose", "Tell the patient"] },
  ],
  presentation: {
    symptoms: [
      { text: "A first seizure or known epilepsy", node: "sudden", presents: ["fits-seizures"], claims: ["OTP-FTD-001", "OTP-FTD-020"] },
      { text: "Blackout, especially without warning or on exertion", node: "sudden", presents: ["blackouts-and-faints"] },
      { text: "Hypoglycaemia episodes in someone on insulin", node: "sudden" },
      { text: "Memory problems, near-misses or getting lost while driving", node: "episode", presents: ["memory-loss", "confusion-acute-and-chronic"] },
      { text: "Blurred vision or missing parts of the visual field", node: "vision", presents: ["vision-change-loss-acute-and-gradual"] },
    ],
    signs: [
      { text: "Reduced visual acuity or field defect", node: "acuity" },
      { text: "Limb weakness, rigidity or slowed movement", node: "cognition", presents: ["limb-weakness"] },
      { text: "Signs of alcohol or drug misuse", node: "cognition", presents: ["substance-misuse"] },
    ],
    labs: [
      { text: "Cannot read a number plate at 20 metres", node: "acuity", claims: ["OTP-FTD-001", "OTP-FTD-020"] },
      { text: "Abnormal ECG, EEG or brain imaging raising recurrence risk", node: "acuity", claims: ["OTP-FTD-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History from patient and witness, including driving and licence type",
        shows: {
          beginner: "What happened, whether it could happen again, and what the person drives.",
          student: "Nature of the event, warning, provocation, recurrence, Group 1 or Group 2 licence, occupation, and current driving.",
        },
        node: "episode",
        claims: ["OTP-FTD-020"],
      },
      { test: "Visual acuity and number plate test; visual fields where indicated", shows: "Whether vision meets the driving standard.", node: "acuity", claims: ["OTP-FTD-001", "OTP-FTD-020"] },
    ],
    confirmatory: [
      { test: "Condition-specific tests: ECG, brain imaging, EEG, glucose records, cognitive assessment", shows: "Cause and recurrence risk, which set the period off driving.", node: "acuity", claims: ["OTP-FTD-020"] },
    ],
    definitive: [
      { test: "Check current DVLA standards; DVLA medical enquiries or specialist driving assessment", shows: "The licensing decision rests with the DVLA; formal on-road assessment helps in cognitive or physical disability.", node: "advise", claims: ["OTP-FTD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Advise clearly whether the person must stop driving now, and document the advice and their understanding", claims: ["OTP-FTD-001"] },
    ],
    firstLine: [
      { action: "Explain the driver's legal duty to notify the DVLA and to tell their insurer, and that standards differ for Group 1 and Group 2", claims: ["OTP-FTD-001"] },
      { action: "Treat the underlying condition: seizure control, glucose monitoring around driving, cataract surgery, medicine review", claims: ["OTP-FTD-020"] },
    ],
    definitive: [
      { action: "Commonly examined Group 1 periods: first unprovoked seizure 6 months (12 if an underlying cause raises risk), epilepsy 12 months seizure-free, stroke 1 month (notify only if a deficit persists), TIA 1 month without notifying; reflex faint with a reliable prodrome, not while driving, no restriction", claims: ["OTP-FTD-001"] },
      { action: "Address livelihood: occupational health and employer support for those whose jobs involve driving", claims: ["OTP-FTD-020"] },
    ],
    escalation: [
      { action: "Patient continues to drive against advice: make every reasonable effort to persuade; if unsuccessful, inform the DVLA medical adviser promptly, telling the patient before and afterwards in writing", claims: ["OTP-FTD-001"] },
      { action: "Unsure whether a condition affects driving: check current DVLA standards and seek senior or DVLA medical adviser advice", claims: ["OTP-FTD-020"] },
    ],
  },
  reasoning: [
    { answer: "Safe driving needs sustained consciousness, adequate vision, intact cognition and motor control." },
    { answer: "A condition or medicine threatens sudden incapacity, vision, cognition or control." },
    { answer: "Crashes injuring the driver and others; licensing and insurance consequences for the person." },
    { answer: "A seizure, blackout, hypoglycaemia, visual loss, cognitive decline or near-misses, often found incidentally in a consultation." },
    { answer: "Common: first seizure, syncope, diabetes on insulin, stroke, visual loss, dementia. Highest danger: unexplained or cardiac syncope and seizures in Group 2 drivers, and anyone who keeps driving against advice." },
    { answer: "A driver of a large vehicle, a patient planning to drive today, recurrent events, and refusal to stop driving." },
    { answer: "Advise and document, explain the duty to notify, treat the cause, check current standards, and escalate if the person keeps driving." },
    { answer: "Licence group, investigation results, recurrence and adherence to advice change the period off driving and whether the doctor must disclose." },
  ],
  twist: {
    change: "Two weeks later his wife tells the GP that he is still driving his delivery round and says he cannot afford to stop.",
    consequence: "The GP tries to persuade him to stop, explaining the risks and the legal position. If he continues, the GP informs the DVLA medical adviser, tells him beforehand, confirms afterwards in writing and records the reasoning, while offering support with work.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why driving rules are stricter for a lorry or bus licence than for a car licence after a seizure.",
      prompt: "Think about consequences and exposure.",
      keyPoints: ["Larger, heavier vehicles", "Greater harm in a crash", "More time at the wheel", "Same event, higher absolute risk", "So lower acceptable recurrence risk"],
      model: "A lorry or bus is heavier and carries passengers or loads, and professional drivers spend many hours driving, so the same chance of a seizure at the wheel produces greater harm. Licensing therefore accepts a lower recurrence risk for Group 2, which means longer periods off driving.",
      rule: "Bigger vehicle, stricter rule.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old man with Alzheimer disease has got lost twice while driving and had a minor collision. He insists he is a safe driver.",
      prompt: "What must the doctor do?",
      keyPoints: ["Cognitive impairment affecting driving", "Advise to stop driving", "Explain duty to notify DVLA", "Document", "Persuade, then disclose if he continues"],
      model: "Dementia with evidence of unsafe driving. The doctor advises him to stop driving, explains his duty to notify the DVLA, documents the advice, and involves family with his agreement. If he continues, the doctor should inform the DVLA medical adviser, telling him first.",
      answerLabel: "Unsafe to drive (dementia)",
      rule: "Getting lost plus a crash: stop driving and notify.",
    },
    q3: {
      kind: "discrimination",
      stem: "Which person with a car licence can usually continue driving without restriction?",
      lead: "Which situation needs no driving restriction?",
      options: [
        { text: "A simple faint while standing in a hot room, with warning signs and quick recovery", why: "Correct. Uncomplicated reflex syncope with a clear trigger and prodrome needs no restriction." },
        { text: "A first unprovoked generalised seizure last week", why: "A period off driving is required.", errorType: "knowledge" },
        { text: "A transient ischaemic attack three days ago", why: "No driving for a period after a TIA.", errorType: "knowledge" },
        { text: "An unexplained blackout while driving", why: "Blackout at the wheel needs assessment and restriction.", errorType: "discrimination" },
        { text: "Recurrent severe hypoglycaemia on insulin needing help from others", why: "Recurrent severe hypoglycaemia affects the licence.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Simple reflex syncope with typical features is the main blackout with no restriction; check current DVLA standards for the others.",
      rule: "Simple faint: usually no restriction.",
    },
    q4: {
      kind: "investigation",
      stem: "A 65-year-old woman with glaucoma asks whether her eyesight is good enough to drive.",
      lead: "What is the most appropriate first assessment?",
      options: [
        { text: "Visual acuity including the number plate test, and visual field assessment", why: "Correct. Both acuity and fields must meet the standard; glaucoma mainly affects fields." },
        { text: "Intraocular pressure only", why: "Does not measure the function needed to drive.", errorType: "mechanism" },
        { text: "MRI of the brain", why: "Not indicated for glaucoma.", errorType: "application" },
        { text: "Colour vision testing", why: "Not a driving standard for cars.", errorType: "knowledge" },
        { text: "No assessment; glaucoma never affects driving", why: "Field loss can make driving unsafe.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Driving vision depends on acuity and fields; glaucoma can cause field loss that the person does not notice.",
      rule: "Glaucoma: test the fields.",
    },
    q5: {
      kind: "management",
      stem: "A man with uncontrolled epilepsy tells you he will keep driving because he needs to get to work. He refuses to inform the DVLA.",
      lead: "What should the doctor do next?",
      options: [
        { text: "Try hard to persuade him; if he still drives, inform the DVLA medical adviser, telling him before and after", why: "Correct. Disclosure in the public interest follows persuasion and is done openly." },
        { text: "Respect his confidentiality and do nothing", why: "Public safety can justify disclosure.", errorType: "application" },
        { text: "Inform the police immediately without telling him", why: "The DVLA medical adviser is the right route, and he should be told.", errorType: "knowledge" },
        { text: "Contact his employer", why: "Not the appropriate route for licensing concerns.", errorType: "application" },
        { text: "Stop his antiepileptic medicine", why: "Harmful and irrelevant to the licensing duty.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The driver must notify; if he will not and continues driving, the doctor discloses to the DVLA medical adviser, openly and with documentation.",
      rule: "Persuade, then disclose to DVLA.",
      safetyCritical: true,
    },
  },
  levels: {
    "A condition or medicine that could impair driving": { beginner: "A health problem that might affect driving" },
    "Risk of sudden incapacity: seizure, syncope, hypoglycaemia, arrhythmia": { beginner: "Risk of suddenly losing control" },
    "Reduced visual acuity or visual field": { beginner: "Poor eyesight" },
    "Impaired cognition, motor control or judgement": { beginner: "Slow thinking, weakness or poor judgement" },
    "Blackout, fit, near-miss or getting lost while driving": { beginner: "Warning events" },
    "Visual acuity and field testing; investigation results": { beginner: "Eye tests and other results" },
    "Advise against DVLA standards for Group 1 or Group 2; driver notifies": { beginner: "Check the rules and give advice" },
    "Patient keeps driving: persuade, then inform the DVLA medical adviser": { beginner: "If ignored, the doctor may tell the DVLA" },
    "Collision injuring the driver or others": { beginner: "A crash" },
  },
  enquiry: {
    opening: "Driving rules after medical events rest on estimates of how likely an event is to recur, yet the link between those estimates and actual crash risk is not straightforward.",
    questions: [
      {
        question: "How well does the risk of a recurrent medical event predict the risk of a crash?",
        status: "debated",
        answer: {
          beginner: "Not perfectly. Not every fit or blackout happens while driving, and not every one at the wheel causes a crash.",
          student: "Licensing thresholds are based on the annual risk of recurrence combined with assumptions about time spent driving and the chance that an event at the wheel causes harm. Crash data for people with these conditions are limited, so the assumptions are partly judgement.",
          advanced: "Studies of crash risk in drivers with epilepsy or syncope are observational, affected by under-reporting and by people who stop driving voluntarily, so the true added risk compared with other accepted risks (such as young or fatigued drivers) is uncertain.",
        },
        discriminate: "Compare crash rates in drivers returning after a seizure-free period with matched drivers without the condition.",
        limits: "Under-reporting of conditions and events, and confounding by driving exposure.",
        claims: ["OTP-FTD-010"],
      },
    ],
  },
  sources: [S.dvlaFtd, S.ukGuidance, S.textbook],
  claims: [
    { id: "OTP-FTD-010", text: "Functional requirements for safe driving; conditions causing sudden incapacity, visual impairment, cognitive or motor impairment; the presentation of driving-relevant events; crash risk from medical conditions; and uncertainty linking recurrence risk to crash risk. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OTP-FTD-001", text: "Group 1 (car and motorcycle): first unprovoked seizure, stop driving and notify DVLA, for 6 months (12 months if an underlying cause raises the risk); epilepsy, 12 months from the last seizure; stroke, no driving for 1 month and notify only if a deficit (visual field, cognitive or limb) persists at 1 month; TIA, 1 month off driving after each episode without notifying. Group 2 rules are stricter (for example 5 years after a first unprovoked seizure, 1 year after stroke or TIA). Reflex syncope with a reliable prodrome not while driving: may drive without notifying. Eyesight: read a number plate at 20 metres in good daylight with Snellen 6/12 using both eyes, plus a minimum field. The licence holder has the legal duty to notify; doctors explain this, document advice, inform DVLA promptly if the patient cannot understand (for example dementia), and if a patient keeps driving when unfit after every reasonable effort to persuade them, disclose to the DVLA medical adviser.", source: "dvla-assessing-fitness-to-drive", locator: "Neurological disorders; visual disorders; appendix D; general information", review: "unreviewed" },
    { id: "OTP-FTD-020", text: "The driver's legal duty to notify the DVLA and insurer; clinicians advising and documenting; Group 1 and stricter Group 2 standards; the number plate test at 20 metres and visual field standards; commonly taught Group 1 periods of 6 months after a first unprovoked seizure, 12 months seizure-free for epilepsy and 1 month after stroke or TIA; no restriction for uncomplicated reflex syncope; notification by insulin users and reporting of recurrent severe hypoglycaemia; condition-specific investigations; specialist driving assessment; and, when a patient continues to drive against advice, persuasion followed by disclosure to the DVLA medical adviser with the patient informed before and after. Not yet checked against current DVLA standards or GMC guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
