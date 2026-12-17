import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Gender incongruence and gender dysphoria. Teaching draft, not clinically reviewed.
 * Gender incongruence is not a mental disorder. Referral pathways and prescribing policy differ between UK nations and
 * have changed recently; nothing here has been checked against current UK guidance or commissioning policy.
 */
export const genderDysphoriaAndOrIncongruence: TopicPage = {
  slug: "gender-dysphoria-and-or-incongruence",
  vignette: {
    text:
      "A 23-year-old, registered male at birth, books a GP appointment and says she has known since early childhood that she is a woman. She has used the name Maya with friends for two years and wears women's clothes outside work. She feels sick when she sees facial hair in the mirror and avoids photographs. She has been low and has started ordering hormone tablets online.",
    question: "What does she need from this first consultation?",
    reveal:
      "Gender incongruence with distress about her body (gender dysphoria). She needs to be listened to and addressed by her chosen name and pronouns, an assessment of mood and safety, a frank conversation about the risks of unsupervised hormones, and referral to a specialist gender service. Her identity is not a mental illness and is not what is being treated; the distress and her health needs are.",
  },
  summary: {
    beginner:
      "Some people's sense of their own gender does not match the sex recorded when they were born. This is called gender incongruence and it is not a mental illness. It can cause real distress, called gender dysphoria. Doctors should listen respectfully, look after the person's mental and physical health and refer to a specialist gender service if the person wishes.",
    student:
      "Gender incongruence is a marked and persistent mismatch between a person's experienced gender and the sex registered at birth. The International Classification of Diseases, 11th revision (ICD-11) lists it under conditions related to sexual health, not mental disorders. Gender dysphoria is the distress that may accompany it; the American Diagnostic and Statistical Manual (DSM-5) uses this term as its diagnosis. The generalist's role: respectful history, chosen name and pronouns, assessment of mental health and risk, referral to a specialist gender service, and ordinary health care including appropriate screening. Options offered by specialists include psychological support, social transition, voice therapy, gender-affirming hormones and surgery. Evidence and policy on medical treatment for under-18s are debated.",
    advanced:
      "Origins are not established: twin studies, prenatal hormone hypotheses and neuroimaging differences have each been reported, but none explains or predicts identity in an individual, and there is no diagnostic test. Poor mental health outcomes are associated with stigma, rejection and delay in care, though causation is hard to prove from observational data. The evidence base for endocrine treatment is mostly observational, with low certainty for many outcomes, especially in adolescents, and professional bodies interpret it differently.",
  },
  normal: {
    beginner: "Sex is recorded at birth from the baby's body. Gender identity is a person's own inner sense of being a man, a woman, both or neither. For most people the two match.",
    student:
      "Sex registered at birth is based on external genitalia. Gender identity is the internal sense of one's gender and usually emerges in early childhood. Gender expression (clothes, name, behaviour) and sexual orientation are separate from both.",
    advanced: "Cisgender describes congruence between identity and registered sex; transgender and non-binary describe incongruence. Differences in sex development are a separate group of conditions and do not determine identity.",
  },
  keyPoints: [
    "Gender incongruence is not a mental disorder; dysphoria is the distress that can go with it.",
    "Use the person's chosen name and pronouns; ask if unsure.",
    "Assess mood, self-harm and suicidal thoughts: risk is raised, largely linked to stigma and delay.",
    "Refer to a specialist gender service; do not attempt to change the person's identity.",
    "Screening follows the organs present, not the gender marker on the record.",
  ],
  mechanism: [
    {
      id: "incongruence",
      kind: "trigger",
      label: "Experienced gender differs from sex registered at birth",
      why: {
        beginner: "The person's inner sense of their gender does not match what was written on their birth certificate. Nobody knows exactly why this happens.",
        student: "A persistent incongruence, often recalled from childhood. Biological, psychological and social contributions have been proposed; none is established and none is needed for diagnosis.",
      },
      claims: ["PSY-GEN-010"],
    },
    {
      id: "puberty",
      kind: "trigger",
      label: "Puberty and gendered social expectations",
      why: {
        beginner: "Body changes at puberty, and being treated as the wrong gender every day, can make the mismatch much harder to live with.",
        student: "Development of secondary sex characteristics and daily gendered interactions make the incongruence more salient.",
      },
      claims: ["PSY-GEN-010"],
    },
    {
      id: "dysphoria",
      kind: "symptom",
      label: "Gender dysphoria: distress about body or assigned role",
      from: [
        { id: "incongruence", verb: "can cause", type: "causes" },
        { id: "puberty", verb: "can intensify", type: "worsens" },
      ],
      why: {
        beginner: "Many, but not all, people with gender incongruence feel distress about parts of their body or about being seen as the wrong gender.",
        student: "Distress focused on primary or secondary sex characteristics or on the social role. Its intensity varies between people and over time; incongruence without distress is not dysphoria.",
      },
      claims: ["PSY-GEN-010"],
    },
    {
      id: "stigma",
      kind: "process",
      label: "Stigma, rejection, discrimination and long waits for care",
      from: [{ id: "incongruence", verb: "in an unaccepting setting exposes the person to", type: "risk" }],
      uncertain: true,
      predict: "Why might two people with the same degree of incongruence have very different mental health?",
      why: {
        beginner: "Being bullied, rejected by family or made to wait years for help wears people down. This is thought to explain much of the poorer mental health seen in trans people.",
        student: "The minority stress model. It is supported by consistent associations between rejection or discrimination and poor mental health, but the evidence is observational, so the size of the causal effect is uncertain.",
      },
      claims: ["PSY-GEN-010"],
    },
    {
      id: "assessment",
      kind: "lab",
      label: "Clinical assessment: no blood test or scan makes the diagnosis",
      from: [{ id: "incongruence", verb: "is recognised by", type: "reveals" }],
      why: "Diagnosis rests on a careful history of identity and its persistence over time. Blood tests are for safety before and during hormone treatment, not for diagnosis.",
      claims: ["PSY-GEN-010"],
    },
    {
      id: "mental",
      kind: "complication",
      label: "Anxiety, depression, self-harm and suicidal thoughts",
      from: [
        { id: "dysphoria", verb: "contributes to", type: "risk" },
        { id: "stigma", verb: "contributes to", type: "risk" },
      ],
      why: {
        beginner: "Rates of low mood, anxiety and self-harm are higher than in the general population, so these should be asked about kindly and directly.",
        student: "Raised rates of depression, anxiety, eating problems, self-harm and suicidal ideation. Co-occurring autism is also more common than expected and does not rule out incongruence.",
      },
      claims: ["PSY-GEN-010"],
    },
    {
      id: "avoidance",
      kind: "complication",
      label: "Avoidance of health care and unsupervised hormone use",
      from: [{ id: "stigma", verb: "leads to", type: "risk" }],
      why: {
        beginner: "People who expect to be judged may stay away from doctors, miss screening or buy hormones online without blood tests.",
        student: "Missed screening and delayed presentation; self-sourced hormones carry risks from unknown content and absent monitoring.",
      },
      claims: ["PSY-GEN-010"],
    },
    {
      id: "support",
      kind: "compensation",
      label: "Acceptance, social transition and, for some, medical treatment",
      from: [{ id: "dysphoria", verb: "may be eased by", type: "compensates" }],
      why: {
        beginner: "Being accepted, living in the gender that fits and, for some people, hormones or surgery can reduce distress. People differ in what they want.",
        student: "Family and social acceptance, change of name and presentation, and specialist interventions (voice therapy, hormones, surgery). Goals are individual; not everyone seeks medical treatment.",
      },
      claims: ["PSY-GEN-010"],
    },
  ],
  mindMap: [
    { label: "Terms", items: ["Sex registered at birth", "Gender identity", "Gender incongruence", "Gender dysphoria", "Non-binary", "Sexual orientation is separate"] },
    { label: "First consultation", items: ["Chosen name and pronouns", "History of identity over time", "Mood and risk", "Support at home", "Self-sourced hormones", "Goals"] },
    { label: "Specialist options", items: ["Psychological support", "Social transition", "Voice and communication therapy", "Gender-affirming hormones", "Surgery", "Fertility preservation advice"] },
    { label: "Hormone safety", items: ["Oestrogen: venous thromboembolism", "Testosterone: polycythaemia", "Baseline and monitoring bloods", "Stopping smoking"] },
    { label: "Ongoing care", items: ["Screening by organs present", "Contraception still needed", "Record updated at the person's request"] },
  ],
  presentation: {
    symptoms: [
      { text: "A persistent sense that gender differs from registered sex, often since childhood", node: "incongruence" },
      { text: "Distress about body characteristics or about being addressed as the wrong gender", node: "dysphoria" },
      { text: "Low mood, anxiety or social withdrawal", node: "mental", presents: ["altered-mood", "feeling-anxious"] },
      { text: "Self-harm or suicidal thoughts", node: "mental", presents: ["self-harm-presentation", "suicidal-thoughts"] },
    ],
    signs: [
      { text: "Usually no abnormal physical findings; examination only if clinically needed and with consent", node: "assessment" },
      { text: "Effects of chest binding or of unsupervised hormone use", node: "avoidance" },
    ],
    labs: [
      { text: "No diagnostic test", node: "assessment" },
      { text: "Raised haematocrit on testosterone; hormone levels outside the intended range if unsupervised", node: "avoidance" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Respectful history: identity over time, distress, social situation, goals, and what name and pronouns to use",
        shows: {
          beginner: "The person's own account is the main information. Asking what name and pronouns they use shows respect and builds trust.",
          student: "Persistence and consistency of the incongruence, degree of dysphoria, support and safety at home, and what the person hopes for. Record chosen name and pronouns.",
        },
        node: "incongruence",
        claims: ["PSY-GEN-020"],
      },
      { test: "Mental health and risk assessment", shows: "Depression, anxiety, self-harm, suicidal thoughts, bullying or abuse, and safeguarding concerns in young people.", node: "mental", claims: ["PSY-GEN-020"] },
    ],
    confirmatory: [
      { test: "Assessment by a specialist gender service", shows: "Confirms persistent incongruence, explores goals and discusses the options, their benefits, limits and effects on fertility.", node: "assessment", claims: ["PSY-GEN-020"] },
    ],
    definitive: [
      { test: "Baseline and monitoring blood tests if hormones are used", shows: "Typically full blood count, liver and renal function, lipids, glucose or HbA1c and hormone levels; haematocrit is watched on testosterone. Exact schedules are set by the specialist service.", node: "avoidance", claims: ["PSY-GEN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Listen without judgement; use the chosen name and pronouns; assess mood and safety and agree a safety plan if there are thoughts of self-harm", claims: ["PSY-GEN-020"] },
      { action: "If hormones are being bought online: explain the risks, do not withdraw care, and seek specialist advice on harm reduction and monitoring", claims: ["PSY-GEN-020"] },
    ],
    firstLine: [
      { action: "Adults: offer referral to a specialist gender service (gender dysphoria clinic); explain that waits are long and arrange support in the meantime", claims: ["PSY-GEN-020"] },
      { action: "Children and young people: referral follows the national pathway to specialist children and young people's services, with family involvement and attention to wider wellbeing", claims: ["PSY-GEN-020"] },
      { action: "Treat depression and anxiety in the usual way; signpost to peer and family support", claims: ["PSY-GEN-020"] },
    ],
    definitive: [
      { action: "Specialist-led options according to the person's goals: psychological support, voice therapy, gender-affirming hormones with monitoring (often under shared care), and surgery; discuss fertility preservation before treatment that affects fertility", claims: ["PSY-GEN-020"] },
      { action: "Ordinary health care: screening according to the organs present, contraception, sexual health, cardiovascular risk", claims: ["PSY-GEN-020"] },
    ],
    escalation: [
      { action: "Suicidal crisis: urgent mental health assessment as for anyone else. Safeguarding referral if a young person is at risk at home. Urgent medical review for complications of hormones such as suspected venous thromboembolism", claims: ["PSY-GEN-020"] },
    ],
  },
  reasoning: [
    { answer: "For most people, gender identity matches the sex registered at birth and is never thought about." },
    { answer: "Nothing has gone wrong with the mind: identity and registered sex differ, and this may cause distress." },
    { answer: "Dysphoria, and the effects of stigma and delay, raise rates of depression, anxiety, self-harm and avoidance of health care." },
    { answer: "Sometimes openly, often through low mood or anxiety, or when asking about hormones or a change of name on records." },
    { answer: "Considered alongside, not instead of: depression or anxiety, body dysmorphic disorder, autism, and rarely a psychotic illness with a delusion about gender." },
    { answer: "Suicidal thoughts or self-harm, rejection or abuse at home, and unsupervised hormone use." },
    { answer: "Respect, support and safety first; refer to a specialist service; treat co-existing mental illness; keep up ordinary health care." },
    { answer: "Age under 18 changes the referral pathway and what can be prescribed; hormone use adds monitoring and specific risks." },
  ],
  twist: {
    change: "Maya has been taking online oestradiol for six months, smokes, and now has a swollen, painful left calf.",
    consequence: "Oestrogen raises the risk of venous thromboembolism, more so with smoking and unmonitored doses. She needs same-day assessment for deep vein thrombosis, and the result will shape which hormone preparation, if any, is safe for her.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain the difference between gender incongruence and gender dysphoria, and why neither is classified as a mental disorder in ICD-11.",
      prompt: "Separate identity from distress.",
      keyPoints: ["Incongruence: experienced gender differs from registered sex", "Dysphoria: distress that may accompany it", "ICD-11 lists incongruence under sexual health conditions", "Distress is strongly shaped by stigma and access to care"],
      model: "Incongruence is the mismatch between experienced gender and registered sex. Dysphoria is the distress some people feel because of it. ICD-11 moved incongruence out of the mental disorders chapter because the identity itself is not a disorder; keeping a diagnosis preserves access to health care.",
      rule: "Incongruence is the mismatch; dysphoria is the distress.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old trans man, registered as male with his GP, has not had gender-affirming surgery. He asks whether he needs any screening.",
      prompt: "What is commonly missed?",
      keyPoints: ["He has a cervix", "Automatic invitations follow the registered gender", "Cervical screening must be arranged by the practice", "Screening follows organs present"],
      model: "Cervical screening. People registered as male are not automatically invited, so the practice needs to arrange it. Screening is offered according to the organs a person has.",
      answerLabel: "Cervical screening",
      rule: "Screen the organs, not the gender marker.",
    },
    q3: {
      kind: "management",
      stem: "A 26-year-old tells the GP they have felt female since childhood, are distressed by their body and want to explore treatment. Mood is low but there are no thoughts of self-harm.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Offer referral to a specialist gender service and arrange support for low mood", why: "Correct. Diagnosis and treatment options are specialist-led; the GP supports and treats co-existing problems." },
        { text: "Refer to psychiatry so the identity can be treated first", why: "Incongruence is not a mental disorder and is not treated as one.", errorType: "knowledge" },
        { text: "Advise waiting a year to see whether the feelings pass", why: "Delays care for a long-standing, distressing problem.", errorType: "application" },
        { text: "Start oestradiol in primary care today", why: "Hormones follow specialist assessment and baseline checks.", errorType: "sequencing" },
        { text: "Recommend therapy aimed at changing gender identity", why: "Attempts to change identity are unethical and harmful.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Respectful support, referral and care of mental health are the generalist's tasks.",
      rule: "Support, assess risk, refer.",
    },
    q4: {
      kind: "investigation",
      stem: "A trans man has been on testosterone injections for two years under shared care.",
      lead: "Which monitoring result most specifically reflects a risk of this treatment?",
      options: [
        { text: "Raised haematocrit", why: "Correct. Testosterone stimulates erythropoiesis and can cause polycythaemia." },
        { text: "Low serum calcium", why: "Not an effect of testosterone.", errorType: "knowledge" },
        { text: "Raised thyroid-stimulating hormone", why: "Not related to testosterone treatment.", errorType: "knowledge" },
        { text: "Low platelet count", why: "Not a recognised effect.", errorType: "guessing" },
        { text: "Raised prolactin", why: "Associated with oestrogen and anti-androgen treatment, not testosterone.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "A full blood count is a routine part of testosterone monitoring.",
      rule: "Testosterone: watch the haematocrit.",
    },
    q5: {
      kind: "discrimination",
      stem: "A trans woman has taken oral oestradiol for a year. She smokes 20 cigarettes a day.",
      lead: "Which complication is she at particular risk of?",
      options: [
        { text: "Venous thromboembolism", why: "Correct. Oestrogen raises the risk and smoking adds to it." },
        { text: "Polycythaemia", why: "A risk of testosterone.", errorType: "discrimination" },
        { text: "Acne and male-pattern hair loss", why: "Effects of testosterone.", errorType: "discrimination" },
        { text: "Hypoglycaemia", why: "Not an effect of oestrogen.", errorType: "knowledge" },
        { text: "Hyperkalaemia from the oestradiol itself", why: "Hyperkalaemia relates to spironolactone, sometimes used as an anti-androgen, not to oestradiol.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Thrombotic risk guides the choice of oestrogen preparation and makes stopping smoking a priority.",
      rule: "Oestrogen plus smoking: think clots.",
    },
  },
  levels: {
    "Experienced gender differs from sex registered at birth": { beginner: "Inner sense of gender does not match the birth record" },
    "Puberty and gendered social expectations": { beginner: "Puberty and being treated as the wrong gender" },
    "Gender dysphoria: distress about body or assigned role": { beginner: "Distress about the mismatch" },
    "Stigma, rejection, discrimination and long waits for care": { beginner: "Being rejected, bullied or made to wait" },
    "Clinical assessment: no blood test or scan makes the diagnosis": { beginner: "Recognised by listening, not by a test" },
    "Anxiety, depression, self-harm and suicidal thoughts": { beginner: "Low mood, anxiety and self-harm" },
    "Avoidance of health care and unsupervised hormone use": { beginner: "Staying away from doctors or buying hormones online" },
    "Acceptance, social transition and, for some, medical treatment": { beginner: "Acceptance, living in the right gender and sometimes treatment" },
  },
  enquiry: {
    opening: "Few areas of medicine combine such strong feeling with so little high-quality trial evidence.",
    questions: [
      {
        question: "How good is the evidence for medical treatment of gender dysphoria in adolescents?",
        status: "debated",
        answer: {
          beginner: "Experts disagree. Some studies suggest treatment helps young people's wellbeing, but the studies are small and hard to interpret, so different countries have made different rules.",
          student: "Systematic reviews commissioned for an independent review of services in England judged the evidence for puberty suppression and hormones in under-18s to be of low certainty. In the UK, puberty-suppressing hormones for this indication are currently restricted outside research. Several international professional bodies read the same evidence as supporting access to treatment with careful assessment. Both positions agree that better studies are needed.",
          advanced: "The studies are mostly uncontrolled cohorts with short follow-up, variable outcome measures and substantial loss to follow-up; randomised trials are considered difficult for ethical and practical reasons. Disagreement turns on how to act under uncertainty: whether low-certainty evidence of benefit justifies treatment given the distress of waiting, or whether unknown long-term effects justify restriction.",
        },
        discriminate: "Prospective studies with agreed outcomes, comparison groups and follow-up into adulthood would show whether benefits last and whom they help.",
        limits: "Policy is changing and differs between countries; this page does not state current rules with authority.",
        claims: ["PSY-GEN-010", "PSY-GEN-020"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-GEN-010", text: "Definitions of gender incongruence and dysphoria and their classification in ICD-11 and DSM-5; the unknown origins of gender identity; the minority stress model; associations with depression, anxiety, self-harm and autism; effects and risks of oestrogen and testosterone; the state of evidence for treatment in adolescents. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-GEN-020", text: "Respectful assessment with chosen name and pronouns; mental health and risk assessment; referral of adults to a specialist gender service and of young people through the national pathway; specialist-led hormones with blood monitoring and shared care; fertility preservation advice; screening by organs present; harm reduction for self-sourced hormones; restriction of puberty-suppressing hormones for under-18s. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
