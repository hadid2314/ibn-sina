import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Faltering growth (failure to thrive) as a presentation: growth as energy balance, branching into inadequate intake,
 * poor absorption, increased requirements and impaired use, with the growth chart as the key test.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching and have
 * not yet been checked against UK guidance.
 */
export const falteringGrowthFailureToThrivePresentation: TopicPage = {
  slug: "faltering-growth-failure-to-thrive-presentation",
  vignette: {
    text:
      "A 15-month-old boy is brought by his mother because he has become 'miserable and clingy'. He was a contented baby who tracked the 50th centile until about 9 months. Since then he has had frequent loose, bulky, offensive stools and his weight has drifted down to just above the 9th centile. On examination his abdomen is distended, his buttocks look wasted and he is pale. He eats bread, pasta and cereal every day.",
    question: "What is the most likely cause of his faltering growth, and what is the first test?",
    reveal:
      "Weight falling across centiles after gluten was introduced, with loose bulky stools, a distended abdomen, wasted buttocks, pallor and irritability, suggests coeliac disease: an immune reaction to gluten that damages the small bowel lining and reduces absorption. The first test is coeliac serology (tissue transglutaminase IgA antibodies with total IgA) while he is still eating gluten, along with a full blood count and ferritin for anaemia. A paediatric gastroenterologist confirms the diagnosis, and treatment is a lifelong gluten-free diet with dietitian support.",
  },
  summary: {
    beginner:
      "Children usually grow along a steady line on their growth chart. Faltering growth means a baby or child is not gaining weight as expected and drops down across the lines. Most often the reason is simply that the child is not taking in enough food, because of feeding difficulties or family circumstances. Less often the body cannot absorb the food, needs more energy than usual because of an illness, or cannot use the food properly. Plotting weight accurately on the chart is the most important test.",
    student:
      "Faltering growth is a weight gain slower than expected for age and sex, shown as a fall across centile spaces on a UK-WHO growth chart (the size of the fall that matters depends on the starting centile) or a weight persistently below the low centiles. Causes fit an energy balance model: inadequate intake (commonest; feeding difficulties, inadequate offering, oromotor problems, neglect), inadequate absorption or excess losses (coeliac disease, cow's milk protein allergy, cystic fibrosis, persistent vomiting), increased requirements (congenital heart disease, chronic infection, chronic respiratory or renal disease, hyperthyroidism) and impaired use (genetic, metabolic and endocrine disorders). Weight usually falters before length; a child small for both, growing parallel to the centiles with short parents, is more likely constitutional. Assessment is a feeding history, observation of a feed or meal, accurate measurement and plotting, examination and a few targeted tests; most children need no blood tests.",
    advanced:
      "Regression to the mean makes babies born heavy appear to falter as they settle to their genetic centile, which is why the threshold for concern varies with the birth centile. Organic and non-organic causes overlap: a child with heart disease may also have feeding aversion, and family stress can coexist with coeliac disease. Weight-for-length and mid-upper arm circumference help separate thin children (acute undernutrition) from small, proportionate children, and length that falls before weight suggests an endocrine or genetic cause rather than undernutrition.",
  },
  normal: {
    beginner: "A healthy child takes in enough food for their body to work and grow, and follows a fairly steady line on the growth chart.",
    student:
      "Growth requires energy intake that meets losses, basal needs, activity and the large cost of growth in infancy. Infants often cross centiles in the first weeks as they settle to their genetic channel, then track a centile with normal variation.",
    advanced: "Linear growth in infancy depends mostly on nutrition, while from early childhood growth hormone and thyroid hormone dominate, so the age at which faltering starts hints at the mechanism.",
  },
  keyPoints: [
    "Accurate weight plotted on a UK-WHO chart is the key test.",
    "Inadequate intake is the commonest cause; watch a feed or meal.",
    "Weight falls before length in undernutrition; length falling first suggests endocrine or genetic causes.",
    "Most children need no blood tests; target tests to clues such as diarrhoea or a murmur.",
    "Consider neglect, and look after the family as well as the child.",
  ],
  mechanism: [
    {
      id: "balance",
      kind: "trigger",
      label: "Growth needs energy intake to exceed needs and losses",
      why: {
        beginner: "A child grows only when they take in more food than they use for living, moving and repairing.",
        student: "Weight gain reflects energy intake minus losses, basal metabolic needs and activity; in infancy a large share of intake is spent on growth, so small deficits show quickly on the chart.",
      },
      claims: ["PDP-FTT-010"],
    },
    {
      id: "intake",
      kind: "process",
      label: "Inadequate intake: feeding difficulty, too little offered or neglect",
      from: [{ id: "balance", verb: "is not met when there is", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The child does not get or take enough food: feeding is difficult, meals are stressful, not enough is offered, or care is lacking.",
        student: "Breastfeeding or formula preparation problems, unstructured or stressful mealtimes, food refusal, oromotor dysfunction (cleft palate, neurodisability), parental mental illness, poverty and neglect. Family and feeding factors interact, so causation in any one child is often mixed.",
      },
      claims: ["PDP-FTT-010"],
    },
    {
      id: "absorption",
      kind: "process",
      label: "Poor absorption or excess losses",
      from: [{ id: "balance", verb: "is lost through", type: "causes" }],
      predict: "Why might coeliac disease appear months after a baby's first solid foods rather than at birth?",
      why: {
        beginner: "Food is eaten but the gut cannot absorb it, or it is lost through vomiting or diarrhoea.",
        student: "Coeliac disease (after gluten introduction), cow's milk protein allergy, cystic fibrosis (pancreatic insufficiency), persistent vomiting from reflux or obstruction, and chronic diarrhoea.",
      },
      claims: ["PDP-FTT-010"],
    },
    {
      id: "requirement",
      kind: "process",
      label: "Increased requirements from chronic illness",
      from: [{ id: "balance", verb: "is outstripped by", type: "causes" }],
      why: {
        beginner: "An illness makes the body use more energy, for example a heart working harder or a body fighting infection.",
        student: "Congenital heart disease (increased work of breathing and cardiac work, plus tiring during feeds), chronic lung disease, chronic infection including HIV and tuberculosis, chronic kidney disease, hyperthyroidism, malignancy.",
      },
      claims: ["PDP-FTT-010"],
    },
    {
      id: "chart",
      kind: "sign",
      label: "Weight falling across centiles, length relatively preserved",
      from: [{ id: "intake", verb: "shows on the chart as", type: "reveals" }],
      why: {
        beginner: "The weight line drops down the chart, while height keeps up for longer.",
        student: "Undernutrition lowers weight before length and head circumference; a fall across centile spaces, judged against the starting centile, defines faltering. Small, proportionate growth parallel to a low centile suggests constitutional smallness.",
      },
      claims: ["PDP-FTT-010", "PDP-FTT-020"],
    },
    {
      id: "gut",
      kind: "symptom",
      label: "Chronic diarrhoea, bulky stools, distension, vomiting",
      from: [{ id: "absorption", verb: "shows as", type: "causes" }],
      why: {
        beginner: "Runny, bulky or smelly stools, a swollen tummy or frequent vomiting point to the gut.",
        student: "Steatorrhoea and distension with wasting suggest malabsorption (coeliac disease, cystic fibrosis); eczema, vomiting and blood in stool suggest cow's milk protein allergy.",
      },
      claims: ["PDP-FTT-010"],
    },
    {
      id: "cardiac",
      kind: "sign",
      label: "Murmur, fast breathing, sweating and tiring with feeds",
      from: [{ id: "requirement", verb: "shows as", type: "causes" }],
      why: {
        beginner: "A baby whose heart is working hard breathes fast, sweats and gets tired during feeds.",
        student: "Signs of heart failure from a left-to-right shunt: tachypnoea, sweating, hepatomegaly, a murmur and short, interrupted feeds.",
      },
      claims: ["PDP-FTT-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Targeted tests: urine, coeliac serology, blood count, ferritin",
      from: [
        { id: "absorption", verb: "is revealed by", type: "reveals" },
        { id: "requirement", verb: "may be revealed by", type: "reveals" },
      ],
      why: {
        beginner: "A few simple tests are chosen to match the clues, such as a urine test and blood tests for coeliac disease or anaemia.",
        student: "Urine culture for occult urinary tract infection; coeliac serology (tissue transglutaminase IgA with total IgA) on a gluten-containing diet; full blood count, ferritin, renal and liver function, thyroid function as indicated; sweat test if cystic fibrosis is suspected.",
      },
      claims: ["PDP-FTT-010", "PDP-FTT-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Developmental harm, micronutrient deficiency and missed neglect",
      from: [
        { id: "intake", verb: "if prolonged leads to", type: "risk" },
        { id: "absorption", verb: "if untreated leads to", type: "risk" },
      ],
      why: {
        beginner: "Long-term poor nutrition can affect how a child's brain develops and their health, and may be a sign that the child is not being cared for.",
        student: "Prolonged undernutrition is associated with poorer cognitive development, iron deficiency, rickets and infection; faltering growth can be a sign of neglect that needs safeguarding action.",
      },
      claims: ["PDP-FTT-010"],
    },
  ],
  mindMap: [
    { label: "Inadequate intake", items: ["Breastfeeding or formula problems", "Stressful mealtimes or food refusal", "Oromotor problems or cleft palate", "Neurodisability", "Poverty", "Neglect"] },
    { label: "Absorption or losses", items: ["Coeliac disease", "Cow's milk protein allergy", "Cystic fibrosis", "Persistent vomiting", "Chronic diarrhoea"] },
    { label: "Increased requirements", items: ["Congenital heart disease", "Chronic lung disease", "Chronic infection", "Chronic kidney disease", "Hyperthyroidism"] },
    { label: "Impaired use", items: ["Genetic syndromes", "Inborn errors of metabolism", "Endocrine disorders"] },
    { label: "Red flags", items: ["Weight below the low centiles or falling fast", "Length also falling", "Diarrhoea or vomiting", "Breathlessness or murmur", "Developmental delay", "Safeguarding concern"] },
    { label: "Key tests", items: ["Accurate weight and length on UK-WHO chart", "Observed feed or meal", "Urine culture", "Coeliac serology", "Full blood count and ferritin"] },
  ],
  presentation: {
    symptoms: [
      { text: "Short or difficult feeds, food refusal, stressful mealtimes", node: "intake", presents: ["infant-feeding-problems"] },
      { text: "Loose, bulky, offensive stools, distended abdomen", node: "gut", presents: ["diarrhoea", "abdominal-distension", "bowel-habit-change"] },
      { text: "Frequent vomiting", node: "gut", presents: ["vomiting"] },
      { text: "Breathless, sweaty, tires during feeds", node: "cardiac", presents: ["breathlessness"] },
      { text: "Recurrent chest infections and cough", node: "requirement", presents: ["cough"] },
    ],
    signs: [
      { text: "Weight crossing centiles downwards on the growth chart", node: "chart", claims: ["PDP-FTT-020"] },
      { text: "Wasted buttocks and thin limbs, pallor", node: "gut", presents: ["pallor-of-the-skin-and-conjunctiva"] },
      { text: "Murmur, tachypnoea, hepatomegaly", node: "cardiac", presents: ["heart-murmurs"] },
      { text: "Poor hygiene, unexplained injuries, developmental delay", node: "harm", presents: ["child-abuse-and-neglect", "abnormal-development-developmental-delay"] },
    ],
    labs: [
      { text: "Positive coeliac serology", node: "tests" },
      { text: "Iron deficiency anaemia", node: "tests", presents: ["anaemia-presentation"] },
      { text: "Positive urine culture", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Accurate weight, length and head circumference plotted on a UK-WHO chart, with previous measurements",
        shows: {
          beginner: "Whether the child really is falling across the lines, and whether height and head size are affected too.",
          student: "Pattern of faltering (weight alone or length too), timing of onset, weight-for-length; compare with birth centile and parental heights.",
        },
        node: "chart",
        claims: ["PDP-FTT-001"],
      },
      { test: "Feeding history and observation of a feed or meal; full examination", shows: "Amount offered and taken, feeding behaviour, parent-child interaction, signs of disease or neglect.", node: "intake", claims: ["PDP-FTT-001", "PDP-FTT-020"] },
      { test: "Urine dipstick and culture", shows: "Occult urinary tract infection.", node: "tests", claims: ["PDP-FTT-020"] },
    ],
    confirmatory: [
      { test: "Coeliac serology, full blood count, ferritin, renal, liver and thyroid function when clinical features suggest an organic cause", shows: "Coeliac disease, anaemia, renal or liver disease, thyroid disease.", node: "tests", claims: ["PDP-FTT-001", "PDP-FTT-020"] },
    ],
    definitive: [
      { test: "Specialist tests directed by findings: endoscopy and biopsy for coeliac disease, sweat test for cystic fibrosis, echocardiogram for heart disease, genetic or metabolic tests", shows: "Confirms the specific cause.", node: "absorption", claims: ["PDP-FTT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Severely undernourished, dehydrated or unwell child: admit for assessment and careful nutritional rehabilitation, watching for refeeding problems", claims: ["PDP-FTT-001", "PDP-FTT-020"] },
    ],
    firstLine: [
      { action: "Feeding support: breastfeeding assessment, correct formula preparation, structured meals and snacks, calm mealtimes, with health visitor and dietitian input", claims: ["PDP-FTT-001", "PDP-FTT-020"] },
      { action: "Set a plan with regular, accurate weighing at agreed intervals and clear goals", claims: ["PDP-FTT-001", "PDP-FTT-020"] },
    ],
    definitive: [
      { action: "Treat any cause found: gluten-free diet for coeliac disease, cow's milk protein exclusion for allergy, cardiac treatment, pancreatic enzymes and nutrition for cystic fibrosis", claims: ["PDP-FTT-020"] },
    ],
    escalation: [
      { action: "Refer to a paediatrician if weight keeps falling despite support, there are red flags, or an organic cause is suspected", claims: ["PDP-FTT-001", "PDP-FTT-020"] },
      { action: "Concern about neglect: follow local safeguarding procedures and discuss with the safeguarding lead", claims: ["PDP-FTT-020"] },
    ],
  },
  reasoning: [
    { answer: "Growth needs energy intake that exceeds the needs of metabolism, activity and losses; children track a centile once settled." },
    { answer: "Too little intake, poor absorption or losses, increased requirements from illness, or impaired use leaves too little for growth." },
    { answer: "Weight falls across centiles, then length and head growth; prolonged undernutrition harms development and immunity." },
    { answer: "Usually found on a growth chart or raised by parents; feeding difficulties, gut symptoms or signs of illness point to the branch." },
    { answer: "Most likely: inadequate intake from feeding difficulties. Others: cow's milk protein allergy, coeliac disease, urinary tract infection, congenital heart disease, cystic fibrosis. Most dangerous to miss: neglect, heart disease, severe malnutrition." },
    { answer: "Weight below the low centiles or falling fast, length also falling, persistent diarrhoea or vomiting, breathlessness or murmur, developmental delay, safeguarding concerns." },
    { answer: "Measure and plot accurately, observe feeding, support intake, target tests to clues, and treat the cause." },
    { answer: "A specific cause changes the treatment; failure to respond to feeding support brings paediatric referral; neglect brings safeguarding." },
  ],
  twist: {
    change: "A 3-month-old is falling across weight centiles, breathes fast during feeds, sweats, and takes a long time to finish a bottle. There is a loud pansystolic murmur.",
    consequence: "Increased requirement and poor intake from heart failure, for example a large ventricular septal defect: refer for urgent paediatric cardiology assessment and echocardiogram.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why weight falters before length in a child who is not getting enough food.",
      prompt: "Which tissues does the body protect first when energy is short?",
      keyPoints: ["Energy balance is negative", "Fat and muscle stores are used first", "Weight falls before linear growth slows", "Prolonged deficit slows length then head growth", "Length falling first suggests a different cause"],
      model: "When intake is less than needs, the body first uses fat and muscle stores, so weight falls. Linear growth slows only once the deficit is prolonged, and head growth is protected longest. A child whose length falls before or more than weight is more likely to have an endocrine or genetic cause.",
      rule: "Undernutrition: weight first, then length.",
    },
    q2: {
      kind: "recognition",
      stem: "A 10-month-old is brought for a routine review. His weight has fallen from the 50th to below the 2nd centile. He is dirty, has a severe nappy rash, is quiet and watchful, and has missed his immunisations. His parent does not engage with feeding advice.",
      prompt: "What must be considered and what should be done?",
      keyPoints: ["Severe faltering growth", "Signs of poor care", "Missed health care", "Neglect", "Safeguarding referral alongside medical assessment"],
      model: "Severe faltering growth with poor hygiene, missed immunisations and a withdrawn child suggests neglect. The doctor should assess for medical causes, document carefully, discuss with the safeguarding lead and refer to children's social care, while ensuring the child is fed and safe.",
      answerLabel: "Neglect",
      rule: "Faltering growth plus poor care: think neglect.",
    },
    q3: {
      kind: "discrimination",
      stem: "An 18-month-old is on the 2nd centile for both weight and length, and has followed this line since birth. Both parents are short. He is well, eats well and develops normally.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Constitutionally small, healthy child", why: "Correct. Small but proportionate, tracking the same centile since birth with short parents." },
        { text: "Faltering growth from inadequate intake", why: "He has not crossed centiles and is eating well.", errorType: "reading" },
        { text: "Coeliac disease", why: "Would usually cause weight to fall across centiles after gluten introduction, with symptoms.", errorType: "discrimination" },
        { text: "Growth hormone deficiency", why: "Would cause length to fall across centiles over time.", errorType: "discrimination" },
        { text: "Neglect", why: "He is well cared for and growing steadily.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Faltering growth is about crossing centiles, not position on the chart alone; a child tracking a low centile in line with the parents is usually healthy.",
      rule: "Small and steady is not faltering.",
    },
    q4: {
      kind: "investigation",
      stem: "A 9-month-old has weight falling across centiles. Feeding history is unremarkable and examination is normal. There are no other symptoms.",
      lead: "Which test should be done first?",
      options: [
        { text: "Urine dipstick and culture", why: "Correct. A urinary tract infection can cause faltering growth without obvious symptoms in infants." },
        { text: "Sweat test", why: "Reserved for features suggesting cystic fibrosis.", errorType: "sequencing" },
        { text: "Endoscopy", why: "Only after positive serology or specialist assessment.", errorType: "sequencing" },
        { text: "MRI brain", why: "No neurological signs.", errorType: "application" },
        { text: "Full genetic panel", why: "Not a first test without dysmorphism or developmental concerns.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "After accurate measurement and feeding assessment, a urine culture is a simple first test; other tests follow the clues.",
      rule: "Unexplained faltering in an infant: check the urine.",
    },
    q5: {
      kind: "management",
      stem: "A 7-month-old's weight has fallen from the 50th to the 25th centile since solids started. She is well, the examination is normal, and her mother describes stressful mealtimes with very small amounts eaten.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Feeding support with health visitor and dietitian input, structured calm mealtimes and regular weighing", why: "Correct. Inadequate intake is the most likely cause, and support usually works." },
        { text: "Admit to hospital", why: "She is well; admission is for severe undernutrition or illness.", errorType: "threshold" },
        { text: "Start a nasogastric tube feed", why: "An invasive step not needed at this stage.", errorType: "sequencing" },
        { text: "Arrange a full panel of blood tests", why: "Not needed without clinical clues; most children do not need bloods.", errorType: "application" },
        { text: "Refer to children's social care", why: "There is no indication of neglect.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Start with feeding assessment and support, then review weight; escalate if faltering continues or red flags appear.",
      rule: "Most faltering growth is about intake: support feeding first.",
    },
  },
  levels: {
    "Growth needs energy intake to exceed needs and losses": { beginner: "Growth needs enough food" },
    "Inadequate intake: feeding difficulty, too little offered or neglect": { beginner: "Not enough food taken in" },
    "Poor absorption or excess losses": { beginner: "Food not absorbed or lost" },
    "Increased requirements from chronic illness": { beginner: "Illness uses up more energy" },
    "Weight falling across centiles, length relatively preserved": { beginner: "Weight drops down the chart" },
    "Chronic diarrhoea, bulky stools, distension, vomiting": { beginner: "Tummy and stool problems" },
    "Murmur, fast breathing, sweating and tiring with feeds": { beginner: "Signs the heart is working hard" },
    "Targeted tests: urine, coeliac serology, blood count, ferritin": { beginner: "A few tests chosen by the clues" },
    "Developmental harm, micronutrient deficiency and missed neglect": { beginner: "Harm to development and health" },
  },
  enquiry: {
    opening: "Doctors once divided faltering growth into 'organic' and 'non-organic' causes, but that split is now seen as too simple.",
    questions: [
      {
        question: "Does mild faltering growth in infancy have lasting effects on cognitive development?",
        status: "debated",
        answer: {
          beginner: "Severe poor nutrition can affect development, but whether mild faltering does is less clear.",
          student: "Some cohort studies have found small average differences in later cognitive scores, while others find little effect once family and social factors are taken into account.",
          advanced: "Confounding is the central problem: the same social and family factors that contribute to poor intake also affect development, so separating the effect of nutrition from the environment requires careful adjustment and is never complete.",
        },
        discriminate: "Do infants whose faltering is corrected early differ in later development from similar infants whose faltering persists?",
        limits: "Definitions of faltering vary between studies, and long follow-up is needed.",
        claims: ["PDP-FTT-010"],
      },
    ],
  },
  sources: [S.ng75, S.ukGuidance, S.textbook],
  claims: [
    { id: "PDP-FTT-010", text: "Growth as energy balance; causes of faltering growth grouped as inadequate intake, poor absorption or losses, increased requirements and impaired use; the pattern of weight falling before length in undernutrition; features of coeliac disease, cow's milk protein allergy, cystic fibrosis and congenital heart disease; constitutional smallness and regression to the mean; complications including developmental effects and missed neglect; and uncertainty about long-term cognitive effects. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PDP-FTT-001", text: "NICE NG75: most infants regain birth weight by 3 weeks; weight loss of more than 10% in the early days prompts clinical assessment, feeding assessment and support, with weighing no more than daily; thresholds for concern: a fall across 1 or more weight centile spaces if birthweight was below the 9th centile, 2 or more if between the 9th and 91st, 3 or more if above the 91st, or weight below the 2nd centile; measure length to 2 years and height after, plot on UK-WHO charts, use mid-parental height and BMI centile (below 0.4th suggests undernutrition); clinical, developmental and social assessment with a feeding history and observed feeds; consider tests for urinary tract infection and coeliac disease, others only if indicated; weigh no more often than daily under 1 month, weekly at 1 to 6 months, fortnightly at 6 to 12 months and monthly from 1 year; refer for underlying disorder, failure to respond, short stature, rapid weight loss, severe undernutrition or safeguarding concerns; do not admit unless acutely unwell or for a specific reason; enteral tube feeding only after specialist assessment and failed interventions, with goals and a withdrawal plan.", source: "nice-ng75", locator: "Recommendations 1.1.1-1.1.6, 1.2.1-1.2.32, 1.3.1-1.3.3, 1.4.1-1.4.4", review: "unreviewed" },
    { id: "PDP-FTT-020", text: "Assessment of faltering growth with accurate measurement on UK-WHO charts, thresholds that depend on the starting centile, feeding history and observed feed, examination and urine culture; targeted blood tests including coeliac serology on a gluten-containing diet; specialist tests by findings; feeding support with health visitor and dietitian, structured mealtimes and regular weighing; treating specific causes; admission for severe undernutrition with attention to refeeding; paediatric referral for persistent faltering or red flags; and safeguarding procedures when neglect is suspected. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
