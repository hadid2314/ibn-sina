import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Faltering growth (failure to thrive). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; thresholds and management not yet checked against NICE or other UK guidance.
 */
export const falteringGrowthFailureToThrive: TopicPage = {
  slug: "faltering-growth-failure-to-thrive",
  vignette: {
    text:
      "A 7-month-old girl was born at term on the 50th centile for weight. She tracked that line until 4 months, when solids were started; her weight is now just above the 9th centile, while her length is still on the 50th. She is alert and smiling, examination is normal, and her nappies are unremarkable. Her mother, who is alone and exhausted, says meals 'always end in tears' and that she often gives up after a few spoonfuls.",
    question: "What does the pattern on the growth chart tell you, and where is the cause most likely to be found?",
    reveal:
      "Faltering growth: weight has fallen across two centile spaces while length is preserved, the pattern of too little energy for too short a time to affect height. With a well child and a normal examination the cause is most likely insufficient intake linked to feeding difficulty and family stress, not hidden disease. The first steps are a detailed feeding history, watching a meal, practical feeding support through the health visitor, and regular weighing, with only limited tests.",
  },
  summary: {
    beginner:
      "Faltering growth means a baby or young child is gaining weight more slowly than expected for their age, shown by their line on the growth chart dropping. Most often the child is simply not taking in enough food, for reasons such as feeding difficulties or stress at home. Sometimes an illness stops food being absorbed or uses up extra energy. Help starts with understanding how feeding is going and supporting the family.",
    student:
      "Faltering growth (previously failure to thrive) is slower weight gain than expected for age and sex on UK-WHO charts. Commonly taught thresholds: a fall across 1 or more weight centile spaces if birthweight was below the 9th centile, 2 or more if between the 9th and 91st, 3 or more if above the 91st, or current weight below the 2nd centile whatever the birthweight. Causes group as inadequate intake (by far the commonest), inadequate retention (vomiting), malabsorption, increased requirements and failure to use nutrients. Assessment is a feeding and psychosocial history, observation of a feed, examination, and plotting weight, length or height and mid-parental height. Tests are limited: urine for infection and coeliac serology if the diet contains gluten, others only when features point to them. Management is feeding support through the primary care team with a dietitian and paediatrician as needed; safeguarding is considered throughout.",
    advanced:
      "The old division into 'organic' and 'non-organic' is unhelpful because the causes interact: a child with reflux learns to refuse food, and a stressed carer reads cues less well. Centile crossing also includes normal regression to the mean in the first months (large babies catch down, small babies catch up) and constitutional patterns, so a single measurement is weak evidence and the trajectory with parental heights matters more. In prolonged undernutrition weight falls first, then linear growth, and head growth is spared until late.",
  },
  normal: {
    beginner: "Babies grow faster in their first year than at any other time, so they need a lot of energy for their size. Plotted on a growth chart, a healthy child roughly follows one curved line.",
    student:
      "Infants need roughly three times the energy per kilogram of an adult. Some weight loss in the first days of life is normal, with birthweight usually regained by about 3 weeks. After the first weeks most children track within one centile space of their line; a centile space is the gap between two adjacent centile lines.",
    advanced: "Infant growth is nutrition-led, childhood growth is growth hormone-led and pubertal growth adds sex steroids. Birthweight reflects the intrauterine environment more than genetic potential, so some centile crossing in the first year is expected.",
  },
  keyPoints: [
    "Faltering growth is a description of a trajectory on the chart, not a diagnosis.",
    "Inadequate intake is by far the commonest cause; most children have no underlying disease.",
    "History and observation of feeding come before blood tests.",
    "Weight falls first, then length, then head circumference.",
    "Always consider neglect, but most families are struggling, not harming: support first.",
  ],
  mechanism: [
    {
      id: "intake",
      kind: "trigger",
      label: "Too little energy taken in",
      why: {
        beginner: "The child is offered or manages too little food: breastfeeding or bottle problems, difficult weaning, fussy eating, or a family under strain.",
        student: "Ineffective latch or low milk supply, incorrectly made-up formula, delayed or restrictive weaning, feeding aversion, oromotor problems (cleft palate, cerebral palsy), poverty, parental mental illness, and neglect.",
      },
      claims: ["PAED-FG-010"],
    },
    {
      id: "disease",
      kind: "trigger",
      label: "Disease: losses, malabsorption or raised needs",
      why: {
        beginner: "Less often, an illness makes the child vomit food back, fail to absorb it, or burn energy faster.",
        student: "Retention: gastro-oesophageal reflux disease, pyloric stenosis. Malabsorption: coeliac disease, cystic fibrosis, cow's milk protein allergy. Increased requirements: congenital heart disease, chronic lung or kidney disease, chronic infection, hyperthyroidism. Failure to use: chromosomal and metabolic disorders.",
      },
      claims: ["PAED-FG-010"],
    },
    {
      id: "refusal",
      kind: "symptom",
      label: "Difficult, prolonged or refused feeds",
      from: [{ id: "intake", verb: "is seen at mealtimes as", type: "reveals" }],
      why: {
        beginner: "Feeds are short, slow, tearful or a battle. Watching a meal often shows the problem.",
        student: "Feeding history and direct observation reveal poor latch, tiring, choking, aversive behaviour, force-feeding or a mismatch between the child's cues and the carer's responses.",
      },
      claims: ["PAED-FG-010"],
    },
    {
      id: "deficit",
      kind: "process",
      label: "Energy supply falls below the need for growth",
      from: [
        { id: "intake", verb: "leaves", type: "causes" },
        { id: "disease", verb: "leaves", type: "causes" },
      ],
      predict: "A child has enough energy to stay alive but not enough to grow normally. Which measurement on the chart will change first: weight, length or head circumference?",
      why: {
        beginner: "Whatever the cause, the body has less fuel than it needs to keep growing at the usual rate.",
        student: "Energy for growth is what remains after basal metabolism, activity and losses. Any shortfall reduces the growth fraction first.",
      },
      claims: ["PAED-FG-010"],
    },
    {
      id: "adapt",
      kind: "compensation",
      label: "Fat and muscle are used; the brain is protected",
      from: [{ id: "deficit", verb: "is met by", type: "compensates" }],
      why: {
        beginner: "The body uses its stores and slows growth to protect the most important organ, the brain.",
        student: "Fat then muscle are mobilised and growth factors fall, sacrificing weight then linear growth while brain growth is spared until undernutrition is severe or prolonged.",
      },
      claims: ["PAED-FG-010"],
    },
    {
      id: "weight",
      kind: "sign",
      label: "Weight falls across centile spaces",
      from: [{ id: "adapt", verb: "shows on the growth chart as", type: "reveals" }],
      why: {
        beginner: "The dots on the weight chart drift down across the printed lines.",
        student: "Sustained fall across centile spaces by the thresholds above, or weight below the 2nd centile. A thin child with loose skin folds and wasted buttocks when severe.",
      },
      claims: ["PAED-FG-001"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Tests usually normal; a few reveal a cause",
      from: [{ id: "disease", verb: "when present may be shown by", type: "reveals" }],
      why: {
        beginner: "Most children have normal tests. A urine test and a blood test for coeliac disease are the ones most often worth doing.",
        student: "Yield of blanket screening is low. Urine microscopy and culture and coeliac serology (if eating gluten) are reasonable; full blood count, ferritin, electrolytes, thyroid function, sweat test or stool tests follow clinical clues.",
      },
      claims: ["PAED-FG-001", "PAED-FG-020"],
    },
    {
      id: "length",
      kind: "sign",
      label: "Length, then head growth, falter",
      from: [{ id: "deficit", verb: "if prolonged causes", type: "causes" }],
      why: {
        beginner: "If it goes on for months, the child stops getting taller as fast, and last of all head growth slows.",
        student: "Stunting indicates chronic undernutrition or an endocrine or genetic cause. Short stature with preserved weight points towards endocrine or genetic causes instead.",
      },
      claims: ["PAED-FG-010"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Developmental delay, infection, lasting short stature",
      from: [{ id: "length", verb: "and continuing deficit risk", type: "risk" }],
      why: {
        beginner: "Long-lasting poor nutrition can slow development, weaken defences against infection and reduce final height.",
        student: "Prolonged undernutrition in infancy is associated with delayed development, micronutrient deficiency (iron, vitamin D), impaired immunity and reduced adult height. Rapid refeeding of a severely malnourished child risks refeeding syndrome.",
      },
      claims: ["PAED-FG-010"],
    },
  ],
  mindMap: [
    { label: "Inadequate intake", items: ["Breastfeeding difficulty", "Formula made up wrongly", "Weaning problems", "Feeding aversion", "Oromotor problems", "Poverty", "Parental illness", "Neglect"] },
    { label: "Losses and malabsorption", items: ["Gastro-oesophageal reflux disease", "Pyloric stenosis", "Coeliac disease", "Cystic fibrosis", "Cow's milk protein allergy"] },
    { label: "Raised requirements", items: ["Congenital heart disease", "Chronic lung disease", "Chronic kidney disease", "Urinary tract infection", "Hyperthyroidism"] },
    { label: "Assessment", items: ["Growth chart trajectory", "Feeding history", "Observed feed", "Mid-parental height", "Development", "Home circumstances"] },
    { label: "Team", items: ["Health visitor", "General practitioner", "Infant feeding specialist", "Paediatric dietitian", "Paediatrician", "Speech and language therapist", "Social care"] },
  ],
  presentation: {
    symptoms: [
      { text: "Slow weight gain noticed at routine weighing or by parents", node: "weight", presents: ["faltering-growth-failure-to-thrive-presentation", "worried-parent"] },
      { text: "Feeding difficulties: poor latch, short or very long feeds, refusal, mealtime battles", node: "refusal", presents: ["infant-feeding-problems"], claims: ["PAED-FG-010"] },
      { text: "Vomiting, chronic diarrhoea or pale bulky stools suggest an underlying disorder", node: "disease", presents: ["vomiting", "diarrhoea"] },
      { text: "Recurrent chest infections, breathlessness or sweating with feeds", node: "disease", presents: ["breathlessness"] },
    ],
    signs: [
      { text: "Weight crossing centile spaces downwards with length relatively preserved", node: "weight", presents: ["weight-loss"], claims: ["PAED-FG-001", "PAED-FG-020"] },
      { text: "Thin limbs, wasted buttocks, loose skin folds; later short length", node: "length" },
      { text: "Clues to a cause: murmur, dysmorphic features, abdominal distension, cleft palate, abnormal tone", node: "disease", presents: ["heart-murmurs", "dysmorphic-child"] },
      { text: "Signs of neglect: poor hygiene, untreated nappy rash, missed appointments, unexplained injuries, a watchful or withdrawn child", node: "intake", presents: ["child-abuse-and-neglect"] },
      { text: "Delayed developmental milestones", node: "harm", presents: ["abnormal-development-developmental-delay"] },
    ],
    labs: [
      { text: "Screening tests are normal in most children", node: "tests", claims: ["PAED-FG-001", "PAED-FG-020"] },
      { text: "Positive urine culture, coeliac serology or iron deficiency in a minority", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Accurate weight, length (height from 2 years) and head circumference plotted on the UK-WHO chart, with previous measurements and mid-parental height",
        shows: {
          beginner: "A series of measurements shows whether the child's line is really falling and whether the parents are themselves small.",
          student: "Confirms faltering by trajectory, separates wasting from stunting, and identifies constitutional small size. Body mass index helps in children over 2 years.",
        },
        node: "weight",
        claims: ["PAED-FG-001", "PAED-FG-020"],
      },
      { test: "Detailed feeding, dietary and psychosocial history, a food diary and direct observation of a feed or meal", shows: "The most informative step: identifies insufficient intake, feeding technique problems and interaction difficulties.", node: "refusal", claims: ["PAED-FG-001", "PAED-FG-020"] },
    ],
    confirmatory: [
      { test: "Urine microscopy and culture; coeliac serology if the diet contains gluten", shows: "The two tests usually worth considering when there is no other clue. Further tests only if history or examination suggests a cause.", node: "tests", claims: ["PAED-FG-001"] },
    ],
    definitive: [
      { test: "Targeted tests guided by clinical features: full blood count and ferritin, electrolytes, thyroid function, sweat test, stool tests, echocardiogram, genetic tests", shows: "Confirm a suspected specific disorder. A period of supervised feeding with weight gain supports inadequate intake as the cause.", node: "disease", claims: ["PAED-FG-001", "PAED-FG-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Look for the child who is acutely unwell: dehydration, signs of serious illness, severe wasting or safeguarding concern needs same-day paediatric assessment", claims: ["PAED-FG-001", "PAED-FG-020"] },
      { action: "Early days of life: weight loss of more than about 10% of birthweight prompts clinical assessment, a feeding history and observed feed, and feeding support", claims: ["PAED-FG-001"] },
    ],
    firstLine: [
      { action: "Feeding support in the community led by the health visitor: breastfeeding support, correct formula preparation, relaxed regular meals, energy-dense foods, limits on milk and juice that displace food", detail: { beginner: "Small practical changes to how and what the child is fed usually work.", student: "Agree a plan with specific goals with the family, avoid coercive feeding, and treat any identified cause. Supplementing a breastfed baby is done alongside support to continue breastfeeding." }, claims: ["PAED-FG-001", "PAED-FG-020"] },
      { action: "Monitor weight usually no more often than daily under 1 month, weekly at 1 to 6 months, fortnightly at 6 to 12 months and monthly from 1 year (too-frequent weighing adds anxiety); length or height no more than every 3 months", claims: ["PAED-FG-001"] },
    ],
    definitive: [
      { action: "If growth does not recover: paediatric referral and a multidisciplinary plan (paediatric dietitian, infant feeding specialist, speech and language therapist, psychologist), with treatment of any specific disorder found", claims: ["PAED-FG-001"] },
    ],
    escalation: [
      { action: "Enteral tube feeding only for serious concerns about weight after other measures have failed, with defined goals and a plan for stopping", claims: ["PAED-FG-001"] },
      { action: "Suspected neglect or fabricated illness: follow local safeguarding procedures and refer to children's social care; do not admit for faltering growth unless the child is acutely unwell or there is a specific reason, such as starting tube feeding", claims: ["PAED-FG-001", "PAED-FG-020"] },
    ],
  },
  reasoning: [
    { answer: "Infants need a large energy intake for their size and normally track along a centile line." },
    { answer: "Energy supply falls below what growth requires, usually from inadequate intake, sometimes from losses, malabsorption or raised needs." },
    { answer: "Weight falters first, then length, then head growth; prolonged deficit affects development and immunity." },
    { answer: "A weight line crossing centile spaces, often in a well child, with feeding difficulties on history." },
    { answer: "Constitutionally small child, catch-down growth of a large baby, prematurity not corrected for, measurement error, and the organic causes: coeliac disease, cystic fibrosis, heart disease, urinary infection, reflux." },
    { answer: "An unwell or dehydrated child, severe wasting, developmental regression, signs of a specific disease, or indicators of neglect." },
    { answer: "Find out how feeding is going and support it; test sparingly; treat any disease found; involve a team if growth does not recover." },
    { answer: "Symptoms or signs pointing to disease prompt targeted tests; a small child of small parents tracking a low centile needs reassurance; safeguarding concerns change who must be involved." },
  ],
  twist: {
    change: "The same girl also passes pale, bulky, offensive stools several times a day, has had two chest infections needing antibiotics, and eats hungrily.",
    consequence: "A good appetite with fatty stools and chest infections points to malabsorption, and cystic fibrosis in particular. She needs paediatric referral and a sweat test (with review of her newborn screening result), not feeding advice alone.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a child with too little energy intake shows a falling weight centile before any change in length or head circumference.",
      prompt: "Think about what the body protects.",
      keyPoints: ["Energy for growth is what is left after maintenance", "Fat and lean stores are used first, so weight falls", "Linear growth slows only with prolonged deficit", "Brain growth is spared until late"],
      model: "Growth uses the energy left after basal needs, activity and losses. When supply falls, stores of fat and then muscle are used, so weight drops first. Only if the deficit continues do growth factors fall enough to slow linear growth, and brain growth, the most protected, slows last. The order weight, length, head therefore indicates both the nature and the duration of the problem.",
      rule: "Weight first, length next, head last.",
    },
    q2: {
      kind: "recognition",
      stem: "A 10-month-old boy has always been on the 2nd centile for weight and length and the 9th for head circumference. He feeds well, is developing normally and both parents are short.",
      prompt: "Is this faltering growth?",
      keyPoints: ["Tracking a centile, not crossing", "Weight and length in proportion", "Well child with normal development", "Small parents: constitutional small size"],
      model: "No. He is small but growing steadily along his centile with proportionate weight and length, normal development and short parents: constitutional small stature. Faltering growth is defined by a falling trajectory. Explain, continue routine monitoring and avoid tests.",
      answerLabel: "Constitutionally small, not faltering",
      rule: "Small and tracking is not faltering.",
    },
    q3: {
      kind: "investigation",
      stem: "A 9-month-old's weight has fallen from the 50th to the 9th centile over 4 months. She is well, examination is normal and there are no gut or chest symptoms.",
      lead: "What is the most useful next step?",
      options: [
        { text: "Feeding history and observation of a meal", why: "Correct. Inadequate intake is the commonest cause and is found by asking and watching." },
        { text: "Sweat test", why: "Indicated by chest or malabsorptive features, not as a first step.", errorType: "sequencing" },
        { text: "Admission for nasogastric feeding", why: "Tube feeding is a last resort after other measures.", errorType: "sequencing" },
        { text: "Growth hormone stimulation test", why: "Growth hormone deficiency affects height more than weight.", errorType: "mechanism" },
        { text: "Abdominal ultrasound scan", why: "No feature suggests a structural abdominal cause.", errorType: "application" },
      ],
      correct: 0,
      explanation: "History and observation come before tests in a well child; then a small number of tests such as urine culture and coeliac serology may be considered.",
      rule: "Watch a feed before you order a test.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 14-month-old started falling down the weight centiles at 8 months. He is irritable, has a distended abdomen, wasted buttocks and loose pale stools. He was weaned onto cereals and bread at 6 months.",
      lead: "Which test is most likely to give the diagnosis?",
      options: [
        { text: "Tissue transglutaminase antibodies with total immunoglobulin A", why: "Correct. Onset after gluten was introduced with the classic picture of coeliac disease." },
        { text: "Urine culture", why: "Reasonable in general, but it does not explain distension and pale stools.", errorType: "discrimination" },
        { text: "Thyroid function tests", why: "Hyperthyroidism is rare at this age and does not give this picture.", errorType: "knowledge" },
        { text: "Echocardiogram", why: "No cardiac features are described.", errorType: "reading" },
        { text: "Skeletal survey", why: "A safeguarding test for suspected physical abuse, not for malabsorption.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Faltering after weaning onto gluten, irritability, abdominal distension and buttock wasting is classic coeliac disease; serology must be taken while gluten is still in the diet.",
      rule: "Faltered after weaning with a big belly: coeliac.",
    },
    q5: {
      kind: "management",
      stem: "A 5-month-old formula-fed boy has dropped two weight centile spaces. He is well. His mother, who has postnatal depression, has been diluting feeds to make the tin last and props the bottle.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Feeding advice and practical support through the health visitor, help for the mother, and review of his weight", why: "Correct. The cause is insufficient intake with clear, modifiable social factors." },
        { text: "Immediate removal of the child into foster care", why: "Disproportionate; safeguarding is considered, but support is the first response to a struggling family.", errorType: "application" },
        { text: "Change to an amino acid formula", why: "There is no feature of cow's milk protein allergy.", errorType: "discrimination" },
        { text: "Start a proton pump inhibitor", why: "There is no evidence of reflux disease.", errorType: "mechanism" },
        { text: "Reassure and review in 6 months", why: "A two-space fall with an identified cause needs action and earlier follow-up.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Correct formula preparation, responsive feeding, financial and mental health support, and weight review. Escalate to safeguarding procedures if concerns persist or the plan is not followed.",
      rule: "Support the family first; keep safeguarding in mind.",
    },
  },
  levels: {
    "Too little energy taken in": { beginner: "Not enough food going in" },
    "Disease: losses, malabsorption or raised needs": { beginner: "An illness wastes or uses up food" },
    "Difficult, prolonged or refused feeds": { beginner: "Feeding is a struggle" },
    "Energy supply falls below the need for growth": { beginner: "Not enough fuel left for growing" },
    "Fat and muscle are used; the brain is protected": { beginner: "The body uses its stores and protects the brain" },
    "Weight falls across centile spaces": { beginner: "Weight line drops on the chart" },
    "Tests usually normal; a few reveal a cause": { beginner: "Tests are usually normal" },
    "Length, then head growth, falter": { beginner: "Later, height and head growth slow" },
    "Developmental delay, infection, lasting short stature": { beginner: "Slower development and more infections" },
  },
  enquiry: {
    opening: "Many healthy babies cross centile lines in their first year, so the chart alone cannot say which child has a problem.",
    questions: [
      {
        question: "How can real faltering be told apart from a large baby settling onto his own, lower, line?",
        status: "established",
        answer: {
          beginner: "Size at birth depends a lot on the womb, not just on the genes. A big baby of small parents often drifts down to where he belongs and then stays there. A baby in trouble keeps falling, and something in the feeding or the examination usually gives a clue.",
          student: "Birthweight correlates poorly with genetic growth potential, so regression towards the mean (catch-down and catch-up) in the first year is normal. Features favouring normal adjustment are a well child, good intake, proportionate change in weight and length, a new centile that is then held and that fits the mid-parental range. Thresholds are stricter for babies who started on low centiles because any further fall is less likely to be regression to the mean.",
          advanced: "Centile-crossing thresholds are statistical conventions drawn from the spread of normal weight velocity, not validated predictors of harm, so they select a group for closer assessment and cannot define disease. Conditional weight gain references that adjust for starting centile handle regression to the mean more formally but are not widely used at the bedside.",
        },
        discriminate: "Serial measurements over weeks: a line that settles and tracks, with normal intake and development, indicates adjustment; a line that keeps falling indicates faltering.",
        limits: "Which children with mild, transient faltering come to any long-term harm is uncertain, so the benefit of intervention at the mild end is not well measured.",
        claims: ["PAED-FG-010", "PAED-FG-020"],
      },
    ],
  },
  sources: [S.ng75, S.ukGuidance, S.textbook],
  claims: [
    { id: "PAED-FG-010", text: "Energy requirements and phases of childhood growth, normal early weight loss and centile tracking, regression to the mean, the classification of causes of faltering growth (intake, retention, malabsorption, increased requirements, failure of utilisation), the sequence of weight, length and head growth being affected, feeding behaviour, clinical clues to specific diseases, and consequences of prolonged undernutrition. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PAED-FG-001", text: "NICE NG75: most infants regain birth weight by 3 weeks; weight loss of more than 10% in the early days prompts clinical assessment, feeding assessment and support, with weighing no more than daily; thresholds for concern: a fall across 1 or more weight centile spaces if birthweight was below the 9th centile, 2 or more if between the 9th and 91st, 3 or more if above the 91st, or weight below the 2nd centile; measure length to 2 years and height after, plot on UK-WHO charts, use mid-parental height and BMI centile (below 0.4th suggests undernutrition); clinical, developmental and social assessment with a feeding history and observed feeds; consider tests for urinary tract infection and coeliac disease, others only if indicated; weigh no more often than daily under 1 month, weekly at 1 to 6 months, fortnightly at 6 to 12 months and monthly from 1 year; refer for underlying disorder, failure to respond, short stature, rapid weight loss, severe undernutrition or safeguarding concerns; do not admit unless acutely unwell or for a specific reason; enteral tube feeding only after specialist assessment and failed interventions, with goals and a withdrawal plan.", source: "nice-ng75", locator: "Recommendations 1.1.1-1.1.6, 1.2.1-1.2.32, 1.3.1-1.3.3, 1.4.1-1.4.4", review: "unreviewed" },
    { id: "PAED-FG-020", text: "Head circumference, food diaries, targeted investigations beyond urine culture and coeliac serology, and safeguarding procedures for neglect or fabricated illness. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
