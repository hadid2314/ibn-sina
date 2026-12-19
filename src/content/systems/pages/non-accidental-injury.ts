import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Non-accidental injury: safeguarding recognition and response. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; safeguarding procedures not checked against UK guidance.
 * Deliberately limited to recognition, documentation and escalation.
 */
export const nonAccidentalInjury: TopicPage = {
  slug: "non-accidental-injury",
  vignette: {
    text:
      "A 4-month-old baby is brought to the emergency department in the evening because of a bruise on the cheek. The parent says the baby rolled against the side of the cot. On examination there is a second, older-looking bruise behind the ear and a small bruise on the upper arm. The baby is not yet able to roll over. The parent became irritated when asked how it happened and the account changes during the consultation.",
    question: "Which features here should raise concern, and what should the doctor do next?",
    reveal:
      "Bruising in a baby who is not yet mobile, bruises in protected areas such as behind the ear, injuries of different ages, an explanation that does not fit the child's development and a changing history all raise concern for non-accidental injury. The doctor should treat any injury, keep the child safe, document carefully, discuss with a senior and the safeguarding lead the same day, and refer to children's social care. Further assessment usually includes a child protection medical, a skeletal survey and blood tests to exclude a bleeding disorder.",
  },
  summary: {
    beginner:
      "Non-accidental injury means an injury caused on purpose, usually to a child or a vulnerable adult. Doctors do not have to prove it. Their job is to notice when an injury does not fit the story, keep the person safe, write down exactly what they see and hear, and tell the safeguarding team so the right people can look into it.",
    student:
      "Suspect non-accidental injury (NAI) when the explanation is absent, inconsistent, changing or does not fit the child's developmental stage; when there is delay in seeking help; with bruising in a non-mobile infant; bruises on protected areas (ears, neck, cheeks, torso, buttocks, inner arms and thighs); patterned injuries; multiple injuries of different ages; burns or scalds with sharp edges or in unusual distribution; and unexplained fractures, especially in infants. Respond by treating injuries, ensuring safety, documenting precisely, discussing with a senior and the named safeguarding lead, and referring to children's social care (or adult safeguarding for adults), and to police if there is immediate danger. The threshold for action is reasonable concern, not certainty.",
    advanced:
      "No single feature is diagnostic: bleeding disorders, bone fragility (for example osteogenesis imperfecta), birthmarks such as congenital dermal melanocytosis, skin conditions and cultural practices can mimic abuse and must be considered. Interpretation of the age of bruises from their colour is unreliable. Decisions rest on the whole picture, made by a multi-agency team, while the clinician's role is accurate recognition and timely referral.",
  },
  normal: {
    beginner: "Children get bumps and bruises as they learn to move, usually on bony parts at the front of the body.",
    student:
      "Accidental bruises are common in mobile children and occur over bony prominences (shins, knees, forehead, elbows). Injury pattern should match the mechanism described and the child's developmental stage: non-mobile babies rarely bruise accidentally.",
    advanced: "Developmental milestones set the plausibility of an account: a baby who cannot roll cannot fall from a surface by their own movement.",
  },
  keyPoints: [
    "Injury that does not fit the history or the child's development: think safeguarding.",
    "Any bruise in a non-mobile baby needs safeguarding assessment.",
    "Document exactly: verbatim history, who was present, times, body map, photographs per local policy.",
    "Discuss the same day with a senior and the named safeguarding lead; refer to children's social care.",
    "Concern, not proof, is the threshold for referral. Consider other children in the household.",
  ],
  mechanism: [
    {
      id: "context",
      kind: "trigger",
      label: "Vulnerable person and risk factors in the household",
      why: {
        beginner: "Babies, disabled children and dependent adults are most at risk, especially in families under heavy strain.",
        student: "Risk rises with young age (particularly infants), disability, domestic abuse, parental substance misuse or mental illness, previous safeguarding concerns and social isolation. Abuse occurs in all social groups.",
      },
      uncertain: true,
      claims: ["OTH-NAI-010"],
    },
    {
      id: "injury",
      kind: "process",
      label: "Injury inconsistent with the account",
      from: [{ id: "context", verb: "may result in", type: "risk" }],
      why: {
        beginner: "The injury does not match what the carer says happened.",
        student: "Key mismatch: mechanism described versus injury seen, versus developmental stage. Explanation may be absent, vague or change over time or between carers.",
      },
      claims: ["OTH-NAI-010"],
    },
    {
      id: "history",
      kind: "symptom",
      label: "Delayed presentation, changing or absent history",
      from: [{ id: "injury", verb: "is suggested by", type: "reveals" }],
      predict: "A carer waits two days to bring a crying baby with a swollen arm. Why does the delay matter?",
      why: {
        beginner: "Waiting a long time before seeking help, or a story that keeps changing, is a warning sign.",
        student: "Also: frequent attendances with injuries, carer behaviour that is hostile or unconcerned, or a child who discloses harm. Any disclosure is taken seriously and recorded in the child's own words.",
      },
      claims: ["OTH-NAI-010"],
    },
    {
      id: "pattern",
      kind: "sign",
      label: "Injury patterns that raise concern",
      from: [{ id: "injury", verb: "is recognised by", type: "reveals" }],
      why: {
        beginner: "Bruises on soft or hidden areas, marks with a shape, many injuries of different ages, or any bruise on a baby who cannot move about.",
        student: "Bruising in non-mobile infants; bruises on ears, neck, cheeks, torso, buttocks, inner arms or thighs; clusters or patterned marks; burns with clear margins or unusual sites; injuries of differing ages; torn frenulum in an infant; unexplained fractures.",
      },
      claims: ["OTH-NAI-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Skeletal survey, head imaging, blood tests",
      from: [{ id: "pattern", verb: "is assessed with", type: "reveals" }],
      why: {
        beginner: "X-rays and scans look for hidden injuries, and blood tests check that bleeding or bone problems do not explain the marks.",
        student: "In infants and young children: skeletal survey, neuroimaging when indicated, ophthalmology for retinal haemorrhages, FBC and clotting screen, and bone biochemistry, as directed by the child protection paediatrician.",
      },
      claims: ["OTH-NAI-020"],
    },
    {
      id: "response",
      kind: "process",
      label: "Document, discuss with safeguarding lead, refer",
      from: [
        { id: "history", verb: "prompts", type: "causes" },
        { id: "pattern", verb: "prompts", type: "causes" },
      ],
      why: {
        beginner: "Write everything down carefully and tell the safeguarding team the same day.",
        student: "Contemporaneous, factual notes with a body map; same-day discussion with a senior and the named or designated safeguarding professional; referral to children's social care, which leads multi-agency enquiries (strategy discussion with police and health).",
      },
      claims: ["OTH-NAI-020"],
    },
    {
      id: "missed",
      kind: "complication",
      label: "Missed recognition: repeated and escalating harm",
      from: [{ id: "injury", verb: "if not recognised risks", type: "risk" }],
      why: {
        beginner: "If no one acts, the person may be hurt again, more seriously.",
        student: "Minor 'sentinel' injuries, such as small bruises in infants, often precede serious harm; recognising them is an opportunity for prevention.",
      },
      claims: ["OTH-NAI-010"],
    },
    {
      id: "serious",
      kind: "complication",
      label: "Serious injury: head injury, fractures, death",
      from: [{ id: "missed", verb: "can culminate in", type: "risk" }],
      why: {
        beginner: "The most serious injuries can cause lasting brain damage or death, especially in babies.",
        student: "Abusive head trauma in infants (with subdural haemorrhage, retinal haemorrhages and encephalopathy) carries high mortality and long-term disability; presentation may be non-specific, such as irritability, vomiting, poor feeding, seizures or reduced consciousness.",
      },
      claims: ["OTH-NAI-010"],
    },
  ],
  mindMap: [
    { label: "Concerning history", items: ["No or changing explanation", "Does not fit development", "Delay in seeking help", "Frequent attendances", "Disclosure by the child"] },
    { label: "Concerning findings", items: ["Bruise in a non-mobile infant", "Bruises on protected areas", "Patterned marks", "Injuries of different ages", "Sharply demarcated burns", "Unexplained fractures"] },
    { label: "Mimics to consider", items: ["Bleeding disorder", "Osteogenesis imperfecta", "Congenital dermal melanocytosis", "Skin conditions", "Genuine accident"] },
    { label: "Response", items: ["Treat and keep safe", "Document precisely", "Senior and safeguarding lead", "Children's social care referral", "Police if immediate danger", "Consider siblings"] },
  ],
  presentation: {
    symptoms: [
      { text: "Injury with an explanation that does not fit, or delayed presentation", node: "history", presents: ["child-abuse-and-neglect"], claims: ["OTH-NAI-010"] },
      { text: "Infant with irritability, vomiting, poor feeding, seizures or reduced consciousness and no clear cause", node: "serious", presents: ["crying-baby", "fits-seizures", "decreased-loss-of-consciousness"] },
      { text: "Injury in an older or dependent adult with an inconsistent account", node: "injury", presents: ["elder-abuse", "domestic-abuse"] },
    ],
    signs: [
      { text: "Bruising in a non-mobile infant or on protected areas", node: "pattern", presents: ["bruising"], claims: ["OTH-NAI-010", "OTH-NAI-001"] },
      { text: "Burns or scalds with sharp margins or unusual distribution", node: "pattern", presents: ["burns-presentation"] },
      { text: "Unexplained limb pain, swelling or limp", node: "pattern", presents: ["limping-child"] },
      { text: "Head injury in an infant without an adequate explanation", node: "serious", presents: ["head-injury"] },
    ],
    labs: [
      { text: "Occult fractures of different ages on skeletal survey", node: "tests", claims: ["OTH-NAI-001"] },
      { text: "Normal clotting and blood count help exclude a bleeding disorder", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full history from the carer and, where possible, the child; complete examination with a body map",
        shows: {
          beginner: "Listen carefully, examine the whole body and draw every mark on a diagram.",
          student: "Record the account verbatim, who gave it and when; examine the whole skin including ears, mouth and genitalia as appropriate; measure and describe each injury without guessing its age from colour.",
        },
        node: "pattern",
        claims: ["OTH-NAI-020"],
      },
    ],
    confirmatory: [
      { test: "FBC, clotting screen and bone biochemistry", shows: "Excludes bleeding disorders and metabolic bone disease as explanations.", node: "tests", claims: ["OTH-NAI-020"] },
      { test: "Child protection medical by a paediatrician", shows: "Structured assessment and opinion for the multi-agency process.", node: "response", claims: ["OTH-NAI-020"] },
    ],
    definitive: [
      { test: "Skeletal survey, neuroimaging and ophthalmology in infants and young children as directed", shows: "Hidden fractures, intracranial injury and retinal haemorrhages.", node: "tests", claims: ["OTH-NAI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess and treat injuries (ABCDE where needed); ensure the child is in a safe place, which may mean admission", claims: ["OTH-NAI-020"] },
      { action: "If the child is in immediate danger, contact the police", claims: ["OTH-NAI-020"] },
    ],
    firstLine: [
      { action: "Document contemporaneously and factually: verbatim accounts, who was present, times, body map, photographs according to local policy", claims: ["OTH-NAI-020"] },
      { action: "Discuss the same day with a senior and the named safeguarding doctor or nurse; check whether the child is already known to services", claims: ["OTH-NAI-020"] },
    ],
    definitive: [
      { action: "Refer to children's social care (adult safeguarding for adults at risk); be open with the family about the referral unless this would increase risk to the child", claims: ["OTH-NAI-020"] },
      { action: "Contribute to multi-agency strategy discussion and child protection medical; consider siblings and other children in the household", claims: ["OTH-NAI-020"] },
    ],
    escalation: [
      { action: "If concerns are not acted on, escalate through the designated safeguarding professional; sharing information to protect a child at risk is justified even without consent", claims: ["OTH-NAI-020"] },
    ],
  },
  reasoning: [
    { answer: "Accidental injuries match the story and the child's stage of development." },
    { answer: "An injury arises that the account, timing or developmental stage cannot explain." },
    { answer: "Without recognition, harm tends to recur and escalate, sometimes to serious injury or death." },
    { answer: "Concerning histories and injury patterns: bruising in non-mobile infants, protected areas, patterned marks, multiple ages, delay." },
    { answer: "Genuine accident, bleeding disorders, bone fragility, birthmarks and skin conditions." },
    { answer: "Any injury in an infant, a child who discloses harm, signs of head injury, or immediate danger at home." },
    { answer: "Treat, make safe, document, discuss with the safeguarding lead and refer; investigation is multi-agency." },
    { answer: "Immediate danger means police involvement; a confirmed medical mimic changes the conclusion but does not remove the duty to discuss concerns." },
  ],
  twist: {
    change: "The baby's mother mentions that a bruise appeared after a vaccination and that the baby bled for a long time after the heel-prick test.",
    consequence: "A bleeding disorder becomes an important differential: clotting studies and haematology advice are needed. The concern is still discussed with the safeguarding lead, because a medical explanation must be shown, not assumed.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why any bruise in a baby who cannot yet roll or crawl raises concern, when bruises in toddlers are common.",
      prompt: "Link injury to developmental stage.",
      keyPoints: ["Accidental injury needs independent movement", "Non-mobile infants rarely bruise accidentally", "Toddlers bruise on bony prominences from falls", "Minor bruises can be sentinel injuries"],
      model: "Accidental bruising comes from the child's own movement, such as falls and bumps, which a non-mobile baby cannot do. So a bruise in a non-mobile infant has no ready accidental explanation and may be a sentinel injury that precedes serious harm. Toddlers' bruises, by contrast, are expected over bony prominences.",
      rule: "If they don't cruise, they rarely bruise.",
    },
    q2: {
      kind: "recognition",
      stem: "A child has bruises on the ears, neck and buttocks, of differing colours, and the carer cannot explain them.",
      prompt: "What is the concern and the first responsibility of the doctor?",
      keyPoints: ["Protected areas", "Multiple injuries", "No explanation", "Safeguarding concern", "Document and discuss with safeguarding lead"],
      model: "These features raise concern for non-accidental injury. The doctor should keep the child safe, document precisely, discuss the same day with a senior and the safeguarding lead and refer to children's social care.",
      answerLabel: "Safeguarding concern",
      rule: "Unexplained injuries in protected areas: refer.",
    },
    q3: {
      kind: "management",
      stem: "A foundation doctor is worried about an unexplained bruise on a 3-month-old. The parents want to go home.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Discuss now with the senior and the safeguarding lead before the baby leaves", why: "Correct. Same-day discussion; the baby's safety is the priority." },
        { text: "Discharge with GP follow-up in a week", why: "Delays action while the baby may be at risk.", errorType: "sequencing" },
        { text: "Confront the parents and ask them to admit what happened", why: "Not the doctor's role and may increase risk.", errorType: "application" },
        { text: "Wait for blood tests before telling anyone", why: "Discussion should not wait for results.", errorType: "sequencing" },
        { text: "Take no action because one bruise is not proof", why: "The threshold is concern, not proof.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Concern about a non-mobile infant needs same-day senior and safeguarding input; the decision about safety is made before discharge.",
      rule: "Worried? Discuss before discharge.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A 5-month-old has a suspicious fracture with no explanation.",
      lead: "Which test looks for further hidden injuries?",
      options: [
        { text: "Skeletal survey", why: "Correct. Detects occult fractures of different ages in young children." },
        { text: "Single X-ray of the injured limb only", why: "Misses fractures elsewhere.", errorType: "knowledge" },
        { text: "Bone density scan", why: "Not the test for occult injury in infants.", errorType: "knowledge" },
        { text: "Inflammatory markers", why: "Do not detect injury.", errorType: "discrimination" },
        { text: "No tests: refer only to social care", why: "Medical assessment, including hidden injuries, is part of the response.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Skeletal survey, with blood tests to exclude bone and bleeding disorders, is part of the assessment of suspected abuse in young children.",
      rule: "Unexplained infant fracture: skeletal survey.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 2-year-old has a bruise on the shin and a graze on the knee after a fall in the park, seen by a nursery worker.",
      lead: "Which feature makes this most consistent with an accident?",
      options: [
        { text: "Bony prominences, mobile child, witnessed consistent account", why: "Correct. Site, development and history all fit." },
        { text: "The parent is calm", why: "Carer demeanour alone does not decide either way.", errorType: "reading" },
        { text: "The family is well off", why: "Abuse occurs in all social groups.", errorType: "knowledge" },
        { text: "Only one injury is present", why: "A single injury can still be abusive; the pattern matters.", errorType: "threshold" },
        { text: "The child is not crying", why: "Not a discriminating feature.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Accidental injuries fit the child's development, occur over bony areas and match a consistent account.",
      rule: "Fits the child, the site and the story.",
    },
  },
  levels: {
    "Vulnerable person and risk factors in the household": { beginner: "A vulnerable child or adult" },
    "Injury inconsistent with the account": { beginner: "The injury does not match the story" },
    "Delayed presentation, changing or absent history": { beginner: "Late to seek help, story changes" },
    "Injury patterns that raise concern": { beginner: "Worrying patterns of injury" },
    "Skeletal survey, head imaging, blood tests": { beginner: "X-rays, scans and blood tests" },
    "Document, discuss with safeguarding lead, refer": { beginner: "Write it down and tell the safeguarding team" },
    "Missed recognition: repeated and escalating harm": { beginner: "If missed, harm can happen again" },
    "Serious injury: head injury, fractures, death": { beginner: "Serious or fatal injury" },
  },
  enquiry: {
    opening: "Small injuries in babies are easy to dismiss, yet they are sometimes the only warning before serious harm.",
    questions: [
      {
        question: "How well do minor 'sentinel' injuries in infants predict later serious abuse?",
        status: "emerging",
        answer: {
          beginner: "Studies suggest that many babies who were later seriously hurt had a small bruise or mark noticed earlier, which is why any bruise in a baby is taken seriously.",
          student: "Retrospective studies of infants with confirmed abuse report that a proportion had earlier minor injuries, such as bruises or oral injuries, seen by professionals. This supports a low threshold for safeguarding assessment of any injury in a non-mobile infant.",
          advanced: "Most data are retrospective and from specialist centres, so the predictive value of a single minor injury in an unselected population is uncertain; the balance between missed abuse and the harms of investigating families wrongly is still debated.",
        },
        discriminate: "Prospective studies of all infants presenting with minor injuries, followed for later confirmed abuse, would give true predictive values.",
        limits: "Confirmed abuse is itself an uncertain reference standard, and many cases are never identified.",
        claims: ["OTH-NAI-010"],
      },
    ],
  },
  sources: [S.cg89, S.ukGuidance, S.textbook],
  claims: [
    { id: "OTH-NAI-010", text: "Risk factors for abuse, features of history and injury pattern that raise concern, protected bruising sites, developmental plausibility, mimics of abuse, unreliability of ageing bruises by colour, sentinel injuries and abusive head trauma presentation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OTH-NAI-001", text: "NICE CG89: suspect maltreatment (a serious level of concern, not proof) with bruising shaped like a hand, ligature, stick, teeth, grip or implement, and with bruising or petechiae not due to a medical condition when the explanation is unsuitable, for example in a child who is not independently mobile, multiple or clustered bruises, bruises of similar shape, bruises on non-bony parts of the body or face (eyes, ears, buttocks), or neck, ankle or wrist marks suggesting strangulation or ligatures. A child counts as independently mobile if they can crawl, bottom shuffle, pull to stand, cruise, climb or walk; age alone should not decide it. Also suspect it with a human bite unlikely to be from a young child, unexplained lacerations or scars, fractures without a bone-fragility condition or a suitable explanation (including fractures of different ages and occult fractures such as rib fractures in infants), unexplained intracranial injury especially under 3 years or with retinal haemorrhages or fractures, and unexplained retinal haemorrhages or spinal injury. An unsuitable explanation is implausible, inadequate or inconsistent with the presentation, development or other accounts; a cultural explanation does not justify hurting a child.", source: "nice-cg89", locator: "Recommendations 1.1.1 to 1.1.12 and Terms used in this guideline", review: "unreviewed" },
    { id: "OTH-NAI-020", text: "Examination with body map, contemporaneous documentation, same-day discussion with senior and named safeguarding professional, referral to children's social care or adult safeguarding, police if immediate danger, child protection medical, skeletal survey, neuroimaging, ophthalmology, FBC, clotting and bone biochemistry, consideration of siblings, openness with families unless it increases risk, and information sharing without consent to protect a child. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
