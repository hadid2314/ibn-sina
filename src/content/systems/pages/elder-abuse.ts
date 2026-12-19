import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Elder abuse: an adult safeguarding presentation built as a decision pathway, covering recognition of physical,
 * psychological, financial and sexual abuse and neglect of older people, separating abuse from medical mimics, safe
 * enquiry, capacity, documentation and safeguarding referral. No graphic detail. Teaching draft, not clinically
 * reviewed. Legal and procedural points come from general UK teaching and have not yet been checked against UK
 * guidance or legislation.
 */
export const elderAbuse: TopicPage = {
  slug: "elder-abuse",
  vignette: {
    text:
      "An 82-year-old woman with moderate dementia is admitted from home with dehydration and a urinary tract infection. She lives with her son, who is her main carer. She is underweight, has a pressure ulcer over her sacrum, and has bruises of different colours on both upper arms. Her son says she 'bruises easily' and is reluctant to let staff speak to her alone. Her neighbour mentions that the son recently took over her bank account and that she has stopped attending her day centre.",
    question: "What should the team be concerned about, and what should they do?",
    reveal:
      "Dehydration, weight loss and an untreated pressure ulcer suggest neglect, and bruises of different ages on the upper arms (a grip pattern) with a dismissive explanation raise concern about physical abuse; recent control of her money and withdrawal from contact raise concern about financial abuse and isolation. Medical mimics must be considered (anticoagulants, falls, thin skin), but they do not explain the whole picture. The team should treat her, document carefully, try to speak with her alone, assess her capacity for specific decisions, and raise a safeguarding concern with the local authority through the safeguarding lead. They should not confront the son or discharge her home until a plan is agreed.",
  },
  summary: {
    beginner:
      "Elder abuse is when an older person is harmed, neglected or exploited by someone they should be able to trust, such as a family member, carer or care home. It can be physical, emotional, sexual or about money, or it can be neglect, where needs like food, medicines and help with washing are not met. Older people with memory problems or who depend on others are most at risk, and they often cannot or will not tell. Doctors look for clues, look carefully for medical explanations, write things down, and pass their concern to the local adult safeguarding team.",
    student:
      "Categories of adult abuse include physical, psychological, sexual, financial or material, neglect and acts of omission, discriminatory, organisational (institutional), domestic abuse, modern slavery and self-neglect. Risk factors: dependency, dementia, social isolation, carer stress, carer substance misuse or mental illness, and poor institutional culture. Clues: unexplained or patterned bruising, injuries of different ages, fractures with an implausible story, pressure ulcers, malnutrition and dehydration, poor hygiene, medicines withheld or overused (including sedation), sudden financial change, fearfulness, and a carer who will not leave. Separate from mimics such as falls, anticoagulants, senile purpura and bleeding disorders. Response: treat, ensure safety, speak to the person alone, assess capacity for each decision, document accurately, and refer to the local authority adult safeguarding team, which decides on a safeguarding enquiry.",
    advanced:
      "The legal duty to make enquiries applies to adults with care and support needs who are experiencing, or at risk of, abuse or neglect and cannot protect themselves because of those needs. Adults with capacity can choose to stay in risky situations, but their choice must be informed and free from coercion, and others at risk (other residents, children) can justify action anyway. Making safeguarding personal means asking what outcome the person wants. Institutional abuse often shows as a pattern across residents rather than a single injury.",
  },
  normal: {
    beginner: "Older people should be safe, fed, clean, treated with respect and in control of their own money and choices, with help where they need it.",
    student: "Normal ageing brings thinner skin and more fragile vessels, so minor knocks bruise more easily, and falls are common; these must be distinguished from inflicted injury. Most carers provide good care under considerable strain.",
    advanced: "Capacity is decision-specific and assumed unless shown otherwise; dementia alone does not remove the right to make a particular decision.",
  },
  keyPoints: [
    "Abuse may be physical, psychological, sexual, financial, discriminatory, organisational, or neglect.",
    "Clues: injuries that do not fit, pressure ulcers, malnutrition, withheld or excess medicines, financial change.",
    "Look for medical mimics, but do not let them explain away a pattern.",
    "Speak to the person alone, assess capacity for each decision, and document carefully.",
    "Raise a safeguarding concern with the local authority through the safeguarding lead.",
  ],
  mechanism: [
    {
      id: "depend",
      kind: "trigger",
      label: "An older adult depends on others for care and support",
      why: {
        beginner: "Older people who need help with daily life rely on family, carers or care homes to look after them.",
        student: "Dependency, cognitive impairment, isolation and carer stress raise the risk; the encounter is often an admission, a home visit or a care home review.",
      },
      claims: ["OTP-EAB-010"],
    },
    {
      id: "physical",
      kind: "process",
      label: "Physical, psychological or sexual abuse by a carer",
      from: [{ id: "depend", verb: "can be exploited through", type: "causes" }],
      why: {
        beginner: "The person may be hit, roughly handled, shouted at, threatened, or sexually abused.",
        student: "Includes inappropriate restraint and use of medicines to sedate; psychological abuse includes threats, humiliation and isolation.",
      },
      claims: ["OTP-EAB-010"],
    },
    {
      id: "neglect",
      kind: "process",
      label: "Neglect of food, fluids, hygiene, medicines and care",
      from: [{ id: "depend", verb: "fails through", type: "causes" }],
      why: {
        beginner: "Basic needs such as eating, drinking, washing, moving and taking medicines are not met.",
        student: "Acts of omission: failing to provide nutrition, hydration, pressure area care, medicines, aids or access to health care. Self-neglect is a related but separate category.",
      },
      claims: ["OTP-EAB-010"],
    },
    {
      id: "financial",
      kind: "process",
      label: "Financial or material exploitation",
      from: [{ id: "depend", verb: "can be exploited through", type: "causes" }],
      why: {
        beginner: "Someone takes or controls the person's money or property without proper agreement.",
        student: "Theft, pressure to change wills or give gifts, misuse of a power of attorney, or unexplained withdrawals; often goes with isolation from others.",
      },
      claims: ["OTP-EAB-010"],
    },
    {
      id: "injury",
      kind: "sign",
      label: "Patterned or unexplained bruises and injuries of different ages",
      from: [{ id: "physical", verb: "leaves", type: "reveals" }],
      why: {
        beginner: "Bruises on the inner arms, both sides of the body or of different colours, with a vague story, are warning signs.",
        student: "Grip marks on the upper arms, injuries to the face, neck, chest or inner thighs, fractures that do not fit the mechanism, burns, and delay in seeking care.",
      },
      claims: ["OTP-EAB-010"],
    },
    {
      id: "ulcer",
      kind: "sign",
      label: "Pressure ulcers, weight loss, dehydration, poor hygiene",
      from: [{ id: "neglect", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "Sores from lying still, weight loss and being dry or unwashed suggest basic care is missing.",
        student: "Pressure damage, malnutrition, dehydration, untreated conditions, missing aids (glasses, hearing aids, dentures) and medicines not given.",
      },
      claims: ["OTP-EAB-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Bloods exclude mimics and show dehydration or malnutrition",
      from: [
        { id: "ulcer", verb: "is supported by", type: "reveals" },
        { id: "injury", verb: "needs mimics excluded by", type: "reveals" },
      ],
      predict: "Which bloods help separate easy bruising from inflicted injury in an older person?",
      why: {
        beginner: "Blood tests check for conditions that make bruising easier and show if the person has been short of food or fluid.",
        student: "Full blood count and clotting (thrombocytopenia, anticoagulant effect), urea and electrolytes (dehydration), albumin and nutritional markers; drug levels if over- or under-medication is suspected; imaging for suspected fractures.",
      },
      claims: ["OTP-EAB-020"],
    },
    {
      id: "safeguard",
      kind: "process",
      label: "Speak alone, assess capacity, document and raise a safeguarding concern",
      from: [
        { id: "injury", verb: "should prompt", type: "causes" },
        { id: "ulcer", verb: "should prompt", type: "causes" },
        { id: "financial", verb: "should prompt", type: "causes" },
      ],
      why: {
        beginner: "The doctor talks to the person privately, checks whether they can make their own decisions, writes everything down and tells the adult safeguarding team.",
        student: "Treat and make safe; ask what the person wants; assess capacity for specific decisions; document injuries with a body map; inform the safeguarding lead and raise a concern with the local authority, which decides on an enquiry; police if a crime is suspected; consider others at risk.",
      },
      claims: ["OTP-EAB-020"],
    },
    {
      id: "death",
      kind: "complication",
      label: "Repeated harm, decline, admission and earlier death",
      from: [{ id: "neglect", verb: "if missed leads to", type: "risk" }],
      why: "Unrecognised abuse and neglect lead to further injury, infection, pressure damage, malnutrition, psychological harm and earlier death.",
      claims: ["OTP-EAB-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Physical", "Psychological", "Sexual", "Financial or material", "Neglect and acts of omission", "Discriminatory", "Organisational", "Self-neglect"] },
    { label: "Risk factors", items: ["Dementia", "Dependency", "Isolation", "Carer stress", "Carer substance misuse or mental illness", "Poor institutional culture"] },
    { label: "Clues", items: ["Bruises of different ages", "Grip marks", "Pressure ulcers", "Malnutrition, dehydration", "Medicines withheld or excess", "Financial change", "Fearful patient", "Carer will not leave"] },
    { label: "Mimics", items: ["Falls", "Anticoagulants and antiplatelets", "Senile purpura", "Thrombocytopenia", "Steroid skin thinning"] },
    { label: "Key steps", items: ["Treat and make safe", "Speak alone", "Capacity assessment", "Body map", "Safeguarding lead", "Local authority concern", "Police if a crime"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fearful, withdrawn or anxious around a particular carer", node: "physical", presents: ["feeling-anxious", "behaviour-personality-change"] },
      { text: "Weight loss, thirst or falls with poor support at home", node: "neglect", presents: ["weight-loss", "dehydration", "falls"] },
      { text: "Unexplained money problems or isolation from friends", node: "financial", presents: ["mental-capacity-concerns"] },
    ],
    signs: [
      { text: "Bruises of different ages, grip marks on the upper arms", node: "injury", presents: ["bruising"] },
      { text: "Pressure ulcers, poor hygiene, missing aids", node: "ulcer", presents: ["skin-ulcer-s", "self-neglect"] },
      { text: "Fractures that do not fit the story", node: "injury" },
      { text: "Excess sedation or symptoms from medicines not given", node: "neglect", claims: ["OTP-EAB-020"] },
    ],
    labs: [
      { text: "Raised urea and sodium (dehydration), low albumin", node: "bloods", claims: ["OTP-EAB-020"] },
      { text: "Normal platelets and clotting despite extensive bruising", node: "bloods", claims: ["OTP-EAB-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History from the patient alone and from others, and a full examination with a body map",
        shows: {
          beginner: "What the person says happened, and a careful record of every injury.",
          student: "The person's own account and wishes, the carer's account and consistency, and a documented description of injuries, pressure areas, nutrition and hygiene.",
        },
        node: "safeguard",
        claims: ["OTP-EAB-020"],
      },
      { test: "Full blood count, clotting, urea and electrolytes, albumin", shows: "Bleeding tendency or anticoagulant effect, dehydration and malnutrition.", node: "bloods", claims: ["OTP-EAB-020"] },
    ],
    confirmatory: [
      { test: "Imaging of suspected fractures; medicine review and drug levels where relevant", shows: "Fractures of different ages, over-sedation or medicines withheld.", node: "bloods", claims: ["OTP-EAB-020"] },
      { test: "Mental capacity assessment for the specific decisions involved", shows: "Whether the person can decide about the safeguarding plan, accommodation or finances.", node: "safeguard", claims: ["OTP-EAB-020"] },
    ],
    definitive: [
      { test: "Local authority safeguarding enquiry with health input", shows: "Whether abuse or neglect has occurred and what protection plan is needed.", node: "safeguard", claims: ["OTP-EAB-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat injuries and medical problems, and keep the person safe; call the police if there is immediate danger or a crime", claims: ["OTP-EAB-001"] },
    ],
    firstLine: [
      { action: "Speak to the person alone, ask what they want, and assess capacity for the specific decisions involved", claims: ["OTP-EAB-020"] },
      { action: "Document accurately with a body map, and discuss with the safeguarding lead", claims: ["OTP-EAB-001", "OTP-EAB-020"] },
    ],
    definitive: [
      { action: "Raise a safeguarding concern with the local authority adult safeguarding team; contribute to the enquiry and protection plan", claims: ["OTP-EAB-001", "OTP-EAB-020"] },
      { action: "Address carer strain, care package, nutrition, pressure care and medicines as part of the plan", claims: ["OTP-EAB-020"] },
    ],
    escalation: [
      { action: "Person lacks capacity: act in their best interests, consider an independent advocate, and check any power of attorney is being used properly", claims: ["OTP-EAB-020"] },
      { action: "Concern about a care home or other residents: raise it so the wider service can be reviewed", claims: ["OTP-EAB-001"] },
    ],
  },
  reasoning: [
    { answer: "Older adults who depend on others should be kept safe, nourished, clean, treated with respect and in control of their money and choices." },
    { answer: "A carer, relative or institution abuses or neglects them, or exploits their money, often while the person is isolated." },
    { answer: "Injury, pressure ulcers, malnutrition, dehydration, infection, psychological harm, financial loss and earlier death." },
    { answer: "Patterned or unexplained bruises, pressure ulcers, weight loss, medicine problems, financial change, fearfulness and a controlling carer." },
    { answer: "Most likely when clues cluster: neglect, then physical or financial abuse. Mimics: falls, anticoagulants, senile purpura, thrombocytopenia, self-neglect. Must not miss: ongoing danger and others at risk." },
    { answer: "Injuries of different ages, fractures that do not fit, severe pressure damage, sedation, a carer who blocks access, and immediate danger." },
    { answer: "Treat, make safe, speak alone, assess capacity, document, and raise a safeguarding concern with the local authority." },
    { answer: "Lack of capacity, risk to others, a suspected crime or a refusal of help by a capacitous adult change who decides and whether to share without consent." },
  ],
  twist: {
    change: "She is assessed as having capacity to decide where to live, understands the concern, and wants to go home to her son with more support.",
    consequence: "A capacitous adult may choose to stay, provided the choice is free from coercion. The team still raises the safeguarding concern, offers a care package and carer support, and keeps the safeguarding enquiry open; if coercion or risk to others is found, more can be done.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how neglect by a carer can lead to a pressure ulcer and dehydration in an older person with dementia.",
      prompt: "Think about what the person can no longer do for themselves.",
      keyPoints: ["Dementia reduces ability to eat, drink and move", "Depends on carer for fluids and repositioning", "Unrelieved pressure causes tissue ischaemia", "Reduced fluid intake causes dehydration", "Both worsen infection and frailty"],
      model: "Dementia limits the person's ability to recognise thirst, drink, eat and move. If the carer does not offer fluids, food and regular repositioning, unrelieved pressure causes skin and tissue ischaemia and a pressure ulcer, and low intake causes dehydration and weight loss, which in turn raise the risk of infection and delirium.",
      rule: "Dependency plus missed care equals harm.",
    },
    q2: {
      kind: "recognition",
      stem: "A 79-year-old man in a care home has new bruises on his inner upper arms and is unusually drowsy. His medicine chart shows extra doses of a sedative given 'as required' every evening.",
      prompt: "What concerns should the doctor raise?",
      keyPoints: ["Grip-pattern bruises", "Excess sedation", "Possible physical abuse", "Possible chemical restraint", "Safeguarding concern and care home review"],
      model: "Physical abuse and inappropriate use of sedation (chemical restraint), possibly organisational abuse. The doctor treats and documents, reviews medicines, and raises a safeguarding concern so that the home is reviewed and other residents considered.",
      answerLabel: "Possible physical and organisational abuse",
      rule: "Bruises plus sedation in care: raise a concern.",
    },
    q3: {
      kind: "discrimination",
      stem: "An 85-year-old woman on apixaban has bruising on her forearms and shins. She is alert, lives alone, has had two falls, and gives a consistent account.",
      lead: "Which feature would most raise concern for abuse rather than accidental bruising?",
      options: [
        { text: "Bruises on the inner upper arms in a grip pattern", why: "Correct. Grip marks on protected areas suggest inflicted injury." },
        { text: "Bruises on the shins", why: "Shins are a common site of accidental knocks.", errorType: "discrimination" },
        { text: "Purple patches on the backs of the forearms", why: "Typical senile purpura from fragile skin.", errorType: "knowledge" },
        { text: "Bruising while taking an anticoagulant", why: "Anticoagulants increase accidental bruising.", errorType: "mechanism" },
        { text: "A consistent account of falls", why: "Consistency with the injuries is reassuring.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Site and pattern matter: protected areas, grip marks and injuries of different ages that the history does not explain raise concern.",
      rule: "Pattern and site, not just presence of bruises.",
    },
    q4: {
      kind: "investigation",
      stem: "An older man has extensive bruising and his carer says he bruises easily.",
      lead: "Which tests should be done first to look for a medical explanation?",
      options: [
        { text: "Full blood count and clotting screen", why: "Correct. They look for thrombocytopenia and clotting problems, including anticoagulant effect." },
        { text: "CT of the head", why: "Only if there is head injury or neurological change.", errorType: "application" },
        { text: "Bone marrow biopsy", why: "Not a first test; only if bloods suggest marrow disease.", errorType: "sequencing" },
        { text: "Thyroid function tests", why: "Do not explain bruising.", errorType: "knowledge" },
        { text: "No tests, as bruising in older people is always accidental", why: "Mimics must be excluded and abuse considered.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Exclude bleeding tendency and medicine effects while documenting and considering abuse at the same time.",
      rule: "Bruising: check platelets and clotting.",
    },
    q5: {
      kind: "management",
      stem: "An inpatient with dementia who lacks capacity to decide about her care is found to have signs of neglect and her son controls her finances.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Discuss with the safeguarding lead and raise a concern with the local authority adult safeguarding team", why: "Correct. The local authority leads the enquiry; the team contributes and acts in her best interests." },
        { text: "Confront the son on the ward", why: "Unsafe and may compromise the enquiry.", errorType: "application" },
        { text: "Discharge her home as planned with no changes", why: "Ignores ongoing risk.", errorType: "application" },
        { text: "Ask the son for consent before referring", why: "Consent from the alleged abuser is not needed or appropriate.", errorType: "knowledge" },
        { text: "Wait until she regains capacity", why: "Capacity may not return; protection cannot wait.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Raise the concern through local safeguarding procedures, act in the person's best interests, and keep her safe meanwhile.",
      rule: "Suspected adult abuse: raise a safeguarding concern.",
      safetyCritical: true,
    },
  },
  levels: {
    "An older adult depends on others for care and support": { beginner: "An older person relies on others" },
    "Physical, psychological or sexual abuse by a carer": { beginner: "Being hurt or frightened" },
    "Neglect of food, fluids, hygiene, medicines and care": { beginner: "Basic needs not met" },
    "Financial or material exploitation": { beginner: "Money taken or controlled" },
    "Patterned or unexplained bruises and injuries of different ages": { beginner: "Worrying bruises and injuries" },
    "Pressure ulcers, weight loss, dehydration, poor hygiene": { beginner: "Signs of being neglected" },
    "Bloods exclude mimics and show dehydration or malnutrition": { beginner: "Blood tests rule out other causes" },
    "Speak alone, assess capacity, document and raise a safeguarding concern": { beginner: "Talk privately, write it down, tell safeguarding" },
    "Repeated harm, decline, admission and earlier death": { beginner: "Harm continues and health declines" },
  },
  enquiry: {
    opening: "Abuse of older people is thought to be greatly under-reported, partly because the person harmed may depend on, and love, the person causing it.",
    questions: [
      {
        question: "How common is abuse of older people living in the community and in care homes?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows exactly, because many cases are never reported.",
          student: "Surveys suggest a substantial minority of older people experience some form of abuse, but estimates vary widely with the definitions used, who is asked, and whether people with dementia can be included.",
          advanced: "People with cognitive impairment, the group at highest risk, are often excluded from self-report surveys, and care home abuse is usually measured by staff report, so true prevalence is probably underestimated and not reliably known.",
        },
        discriminate: "Would including people with dementia through observation or proxy report change prevalence estimates?",
        limits: "Definitions differ between studies, and fear or dependency limits disclosure.",
        claims: ["OTP-EAB-010"],
      },
    ],
  },
  sources: [S.cksSafeAdultsCH, S.ukGuidance, S.textbook],
  claims: [
    { id: "OTP-EAB-010", text: "Categories of adult abuse and neglect in older people; risk factors including dependency, dementia, isolation and carer stress; clinical clues such as patterned bruising, pressure ulcers, malnutrition, dehydration and medicine misuse; mimics such as falls, anticoagulants and senile purpura; consequences of unrecognised abuse; and uncertainty about prevalence. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OTP-EAB-001", text: "The local authority is the lead agency for adult safeguarding and should be notified whenever abuse or neglect is suspected. Abuse may be physical, sexual, psychological, financial or material, discriminatory, domestic, neglect or omission, or organisational. If the person is in immediate danger, call 999, give medical care and stay with them; if a crime is suspected and the person cannot or will not report it (for example through coercion or lack of capacity), report it to the police yourself. Suspected individual abuse: once safe, gather information and report to a senior colleague and the safeguarding lead as soon as practical. Suspected organisational abuse: make a safeguarding referral to the local authority.", source: "nice-cks-safeguarding-adults-in-care-homes", locator: "Summary (care home setting)", review: "unreviewed" },
    { id: "OTP-EAB-020", text: "Bloods to exclude mimics and show dehydration and malnutrition; imaging and medicine review; speaking to the person alone; decision-specific capacity assessment and best-interests decisions; documentation with a body map; discussion with the safeguarding lead; raising a concern with the local authority, which decides on a safeguarding enquiry for adults with care and support needs who cannot protect themselves; police involvement for crime or immediate danger; advocacy and checking power of attorney; respecting informed choices of capacitous adults; and review of care settings when others may be at risk. Not yet checked against NICE or other UK guidance or legislation.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
