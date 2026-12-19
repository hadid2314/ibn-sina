import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Eating disorders: anorexia nervosa, bulimia nervosa, binge eating disorder and related conditions.
 * Teaching draft, not clinically reviewed. Written from general UK teaching; investigation and management
 * points are not yet checked against UK guidance.
 */
export const eatingDisorders: TopicPage = {
  slug: "eating-disorders",
  vignette: {
    text:
      "A 16-year-old girl is brought by her father, who says she has lost a great deal of weight over six months. She began 'eating healthily' before a dance competition, now avoids family meals and runs every morning. Her periods stopped four months ago. She says she feels fine and that her thighs are still too big. She is thin and cold to the touch, with fine downy hair on her back. Her pulse is 44 beats per minute and she feels faint on standing.",
    question: "Why is her heart rate so slow, why have her periods stopped, and why does she say she is fine?",
    reveal:
      "Anorexia nervosa with signs of medical risk. Fear of weight gain and a distorted view of her body drive restriction and over-exercise. Starvation makes the body conserve energy: heart rate, blood pressure and temperature fall, and the hypothalamus switches off the reproductive axis. Denial of illness is part of the condition. She needs an urgent medical risk assessment (observations, electrocardiogram, electrolytes), urgent referral to the eating disorder service, family-based therapy and supervised restoration of nutrition with precautions against refeeding syndrome.",
  },
  summary: {
    beginner:
      "Eating disorders are serious illnesses in which thoughts about food, weight and body shape take over. In anorexia nervosa a person eats too little and becomes dangerously underweight while still feeling fat. In bulimia nervosa a person binges and then tries to undo it by vomiting or other means, usually at a normal weight. In binge eating disorder a person binges without trying to undo it. They harm the body as well as the mind and can be fatal, but people do recover, especially with early help.",
    student:
      "Anorexia nervosa: restriction of intake leading to low body weight, intense fear of weight gain and disturbed body image; restricting or binge-purge subtypes. Bulimia nervosa: recurrent binge eating with compensatory behaviour (vomiting, laxatives, fasting, exercise) and self-evaluation dominated by shape and weight, usually at normal weight. Binge eating disorder: binges with distress but no compensation. Avoidant/restrictive food intake disorder (ARFID): restriction without weight or shape concern. Physical risk comes from starvation (bradycardia, hypotension, hypothermia, hypoglycaemia), from purging (hypokalaemia with metabolic alkalosis) and from refeeding (hypophosphataemia). Treatment is psychological, delivered by an eating disorder service, with medical monitoring: family therapy for young people, eating-disorder-focused cognitive behavioural therapy (CBT-ED) for adults. Anorexia nervosa has one of the highest mortality rates of any psychiatric disorder, from medical complications and suicide.",
    advanced:
      "Body mass index (BMI) alone is a poor guide to risk: rate of weight loss, cardiovascular instability, electrolytes, muscle weakness and purging matter as much, and people at normal or high weight can be seriously unwell. Many effects once thought psychological, such as rigidity, food preoccupation and low mood, are reproduced by starvation in healthy volunteers and reverse with refeeding, so psychological assessment at low weight is provisional. Diagnoses are unstable over time, with frequent movement between anorexia and bulimia.",
  },
  normal: {
    beginner: "Hunger and fullness signals keep eating in step with what the body needs. A healthy weight supports growth, periods, strong bones and a steady heart.",
    student:
      "The hypothalamus integrates leptin, ghrelin, insulin and gut signals to regulate appetite and energy expenditure. Adequate energy availability permits pulsatile gonadotrophin-releasing hormone secretion, normal thyroid hormone conversion and bone formation.",
    advanced: "Leptin falls with loss of fat mass and signals energy deficit to the hypothalamus, suppressing the reproductive and thyroid axes and raising cortisol.",
  },
  keyPoints: [
    "Ask about eating, weight control behaviours and body image in any young person with weight loss, amenorrhoea or unexplained hypokalaemia.",
    "Medical risk is judged on more than BMI: pulse, blood pressure, temperature, muscle strength, ECG and electrolytes.",
    "Purging: low potassium, metabolic alkalosis, dental erosion, parotid swelling, calluses on the knuckles.",
    "Refeeding syndrome: falling phosphate, potassium and magnesium when nutrition restarts.",
    "Refer early to an eating disorder service; treatment is psychological with medical monitoring.",
  ],
  mechanism: [
    {
      id: "predisposing",
      kind: "trigger",
      label: "Genes, perfectionism, low self-esteem, adolescence, family history",
      why: {
        beginner: "Some people are more vulnerable because of their genes, personality and stage of life.",
        student: "Predisposing: heritable risk, perfectionism and anxiety traits, low self-esteem, adolescence and female sex (though all sexes are affected), family history of eating disorder, depression or substance misuse, and adverse experiences.",
      },
      claims: ["PSY-ED-010"],
    },
    {
      id: "precipitant",
      kind: "trigger",
      label: "Dieting, comments about weight, life transitions, weight-focused sport",
      why: "Precipitating: a diet, teasing or criticism about weight, puberty, exams, loss, and activities that reward leanness such as dance, gymnastics and distance running.",
      claims: ["PSY-ED-010"],
    },
    {
      id: "overvalued",
      kind: "process",
      label: "Self-worth becomes tied to weight, shape and control",
      from: [{ id: "predisposing", verb: "primes", type: "causes" }, { id: "precipitant", verb: "sets off", type: "causes" }],
      why: {
        beginner: "Controlling food and weight starts to feel like the main measure of being good enough.",
        student: "The core psychopathology: overvaluation of shape, weight and their control, with fear of weight gain and body image disturbance. It is an overvalued idea rather than a delusion.",
      },
      claims: ["PSY-ED-010"],
    },
    {
      id: "behaviours",
      kind: "process",
      label: "Restriction, over-exercise, bingeing and purging",
      from: [{ id: "overvalued", verb: "drives", type: "causes" }],
      why: {
        beginner: "The person eats less and less, exercises hard, or swings between bingeing and getting rid of the food.",
        student: "Dietary restriction and rules, driven exercise, self-induced vomiting, laxative or diuretic misuse. Strict restriction increases hunger and triggers binges, which bring guilt and further compensation.",
      },
      claims: ["PSY-ED-010"],
    },
    {
      id: "starvation",
      kind: "process",
      label: "Starvation state: energy conservation and rigid, food-focused thinking",
      from: [{ id: "behaviours", verb: "produces", type: "causes" }, { id: "overvalued", verb: "is then entrenched by", type: "worsens" }],
      predict: "The body is short of energy and must save it. What will happen to heart rate, temperature and periods?",
      why: {
        beginner: "A starved body slows everything down to save energy, and a starved brain thinks about food all the time and becomes more rigid.",
        student: "Perpetuating: low leptin suppresses the gonadal and thyroid axes, metabolic rate falls and gastric emptying slows (early fullness). Starvation itself increases preoccupation with food, rigidity, low mood and social withdrawal, which strengthen the disorder.",
      },
      claims: ["PSY-ED-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Weight loss, amenorrhoea, feeling cold, dizziness, fatigue, constipation",
      from: [{ id: "starvation", verb: "is experienced as", type: "causes" }],
      why: "Hypothalamic amenorrhoea, cold intolerance, postural dizziness, bloating and constipation. Many patients deny symptoms or do not see them as a problem.",
      claims: ["PSY-ED-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Bradycardia, hypotension, hypothermia, lanugo; knuckle calluses, dental erosion, parotid swelling",
      from: [{ id: "starvation", verb: "is seen as", type: "causes" }, { id: "behaviours", verb: "when purging leaves", type: "causes" }],
      why: {
        beginner: "A slow pulse, low blood pressure, cold hands and fine body hair show starvation. Worn teeth, swollen cheeks and marks on the knuckles point to repeated vomiting.",
        student: "Starvation: bradycardia, postural hypotension, hypothermia, lanugo hair, peripheral oedema, proximal muscle weakness. Vomiting: Russell's sign, enamel erosion and parotid enlargement.",
      },
      claims: ["PSY-ED-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Hypokalaemia, low phosphate, low glucose, low gonadotrophins, prolonged QT interval",
      from: [{ id: "behaviours", verb: "through purging causes", type: "reveals" }, { id: "starvation", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Blood salts and sugar can be dangerously low, and the heart tracing can show a risk of abnormal rhythms.",
        student: "Vomiting gives hypokalaemic, hypochloraemic metabolic alkalosis. Starvation gives low luteinising and follicle-stimulating hormone and oestradiol, low triiodothyronine, raised cortisol and cholesterol, leucopenia and hypoglycaemia. Bloods may be normal despite severe illness.",
      },
      claims: ["PSY-ED-010", "PSY-ED-020"],
    },
    {
      id: "complications",
      kind: "complication",
      label: "Arrhythmia and sudden death, refeeding syndrome, osteoporosis, growth failure, suicide",
      from: [{ id: "bloods", verb: "leads to", type: "risk" }, { id: "starvation", verb: "over time causes", type: "risk" }],
      why: {
        beginner: "The heart can develop a dangerous rhythm, bones thin, growth stalls, and starting to eat again too fast can upset the blood salts. The risk of suicide is raised.",
        student: "Electrolyte disturbance and QT prolongation cause arrhythmia. On refeeding, insulin drives phosphate, potassium and magnesium into cells, risking cardiac failure, arrhythmia and seizures. Oestrogen deficiency and low weight reduce bone density. Depression, self-harm and suicide are common.",
      },
      claims: ["PSY-ED-010"],
    },
  ],
  mindMap: [
    { label: "Diagnoses", items: ["Anorexia nervosa", "Bulimia nervosa", "Binge eating disorder", "ARFID", "Other specified feeding or eating disorder"] },
    { label: "Starvation signs", items: ["Bradycardia", "Postural hypotension", "Hypothermia", "Lanugo", "Muscle weakness", "Amenorrhoea"] },
    { label: "Purging signs", items: ["Hypokalaemia", "Metabolic alkalosis", "Dental erosion", "Parotid swelling", "Knuckle calluses"] },
    { label: "Exclude", items: ["Coeliac disease", "Inflammatory bowel disease", "Type 1 diabetes", "Hyperthyroidism", "Malignancy", "Depression"] },
    { label: "Treatment", items: ["Family therapy for young people", "CBT-ED", "Guided self-help for bulimia and binge eating", "Medical monitoring", "Dietetic support"] },
    { label: "Refeeding syndrome", items: ["Low phosphate", "Low potassium", "Low magnesium", "Fluid overload", "Thiamine deficiency"] },
  ],
  presentation: {
    symptoms: [
      { text: "Weight loss with fear of weight gain and feeling fat despite being thin", node: "overvalued", presents: ["weight-loss", "abnormal-eating-or-exercising-behaviour"] },
      { text: "Periods stop or never start", node: "symptoms", presents: ["amenorrhoea"] },
      { text: "Binge eating followed by vomiting, laxatives, fasting or exercise", node: "behaviours", presents: ["vomiting"] },
      { text: "Dizziness or fainting, tiredness, feeling cold, constipation", node: "symptoms", presents: ["blackouts-and-faints", "fatigue"] },
      { text: "Low mood, anxiety, social withdrawal, thoughts of self-harm", node: "complications", presents: ["altered-mood"] },
    ],
    signs: [
      { text: "Low weight for height, slow pulse, low blood pressure with postural drop, low temperature", node: "signs", presents: ["low-blood-pressure"] },
      { text: "Lanugo hair, cold blue extremities, difficulty rising from a squat", node: "signs" },
      { text: "Knuckle calluses, eroded dental enamel, swollen parotid glands", node: "signs" },
    ],
    labs: [
      { text: "Low potassium with metabolic alkalosis in vomiting", node: "bloods", presents: ["electrolyte-abnormalities"] },
      { text: "Low phosphate, magnesium or glucose; ECG with bradycardia or prolonged QT interval", node: "bloods" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of eating, weight control behaviours, body image, mood and risk, with a collateral account for young people",
        shows: {
          beginner: "Gentle, direct questions show what the person eats, how they control weight and how they see their body.",
          student: "Establishes restriction, bingeing, purging, exercise, weight history and rate of loss, menstrual history, and attitudes to weight and shape. Screening questions such as the SCOFF questionnaire can prompt this. Ask about self-harm and suicidal thoughts.",
        },
        node: "overvalued",
        claims: ["PSY-ED-020"],
      },
      { test: "Weight, height and BMI (centile charts under 18), pulse, lying and standing blood pressure, temperature, muscle strength (sit-up and squat-to-stand test)", shows: "Physical risk: bradycardia, postural drop, hypothermia and weakness indicate danger whatever the weight.", node: "signs", claims: ["PSY-ED-020"] },
    ],
    confirmatory: [
      { test: "Urea and electrolytes, phosphate, magnesium, calcium, glucose, liver function, full blood count; ECG", shows: "Hypokalaemia, low phosphate, hypoglycaemia, and bradycardia or QT prolongation that require urgent medical care.", node: "bloods", claims: ["PSY-ED-020"] },
      { test: "Tests to exclude other causes of weight loss as indicated: coeliac serology, thyroid function, inflammatory markers, glucose", shows: "Organic illness can coexist with or mimic an eating disorder.", node: "symptoms", claims: ["PSY-ED-020"] },
    ],
    definitive: [
      { test: "Assessment by a specialist eating disorder service; consider a bone density scan after 2 years of underweight in adults or 1 year in children (earlier with bone pain or fractures)", shows: "Confirms the diagnosis, sets the treatment plan and identifies low bone density.", node: "complications", claims: ["PSY-ED-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Medical risk assessment at every contact; signs of high risk (marked bradycardia, hypotension, hypothermia, electrolyte disturbance, ECG change, rapid weight loss, weakness) need same-day medical assessment and usually admission", claims: ["PSY-ED-001","PSY-ED-020"] },
      { action: "Ask about self-harm and suicidal thoughts and agree a safety plan", claims: ["PSY-ED-020"] },
    ],
    firstLine: [
      { action: "Refer immediately to a community, age-appropriate eating disorder service; do not use SCOFF alone; do not wait for weight to fall further and do not use BMI alone to decide", claims: ["PSY-ED-001"] },
      { action: "Children and young people: family therapy focused on anorexia (FT-AN) or bulimia (FT-BN). Adults with anorexia: consider CBT-ED, MANTRA or specialist supportive clinical management; dietary advice only within a multidisciplinary approach, with dietetic advice and a multivitamin", claims: ["PSY-ED-001"] },
      { action: "Binge eating disorder: guided self-help, then group CBT-ED (16 weekly sessions) if not effective after 4 weeks. Bulimia in adults: consider guided self-help, then individual CBT-ED (up to 20 sessions). Medication is never the sole treatment", claims: ["PSY-ED-001"] },
    ],
    definitive: [
      { action: "Regular monitoring of weight, observations, bloods and ECG, shared between primary care and the eating disorder service; dental review for people who vomit", claims: ["PSY-ED-020"] },
      { action: "Avoid medicines that prolong the QT interval or worsen electrolyte loss; correct electrolytes; advise not brushing the teeth straight after vomiting", claims: ["PSY-ED-001","PSY-ED-020"] },
    ],
    escalation: [
      { action: "Inpatient refeeding under a specialist team with a dietitian: check phosphate, potassium and magnesium before and frequently during refeeding, replace as needed and give thiamine", claims: ["PSY-ED-001","PSY-ED-020"] },
      { action: "If life is at risk and treatment is refused: assess capacity and consider the Mental Health Act, under which treatment for an eating disorder, including feeding, can be given", claims: ["PSY-ED-020"] },
    ],
  },
  reasoning: [
    { answer: "Hypothalamic appetite control matches intake to need, and adequate energy keeps the reproductive, thyroid and skeletal systems working." },
    { answer: "In a vulnerable person, dieting or a comment about weight ties self-worth to weight and shape, driving restriction, bingeing or purging." },
    { answer: "Starvation slows the heart, lowers temperature and stops periods; purging depletes potassium; starvation itself makes thinking more rigid and entrenches the illness." },
    { answer: "A young person with weight loss, amenorrhoea and denial; or a person of normal weight with secret bingeing, vomiting, dental erosion and low potassium." },
    { answer: "Coeliac disease, inflammatory bowel disease, type 1 diabetes, hyperthyroidism, malignancy, depression, obsessive-compulsive disorder, ARFID, substance misuse." },
    { answer: "Bradycardia, hypotension or postural drop, hypothermia, muscle weakness, low potassium or phosphate, prolonged QT interval, rapid weight loss, suicidal thoughts." },
    { answer: "Make the person medically safe, restore nutrition carefully, and treat the underlying overvaluation of weight and shape with specialist psychological therapy, involving the family for young people." },
    { answer: "High medical risk needs admission; age under 18 favours family therapy; type 1 diabetes, pregnancy or refusal of life-saving treatment need joint specialist care." },
  ],
  twist: {
    change: "A 24-year-old woman of normal weight attends with palpitations. Her potassium is low with a metabolic alkalosis, her dental enamel is eroded and she has calluses on her knuckles.",
    consequence: "Normal weight does not exclude an eating disorder. This is bulimia nervosa with purging, and the immediate danger is arrhythmia from hypokalaemia: she needs an ECG, potassium replacement and referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why starting to feed a severely malnourished person can cause dangerous hypophosphataemia.",
      prompt: "What does the return of carbohydrate do to insulin and to phosphate?",
      keyPoints: ["Starvation depletes total body phosphate, potassium and magnesium", "Carbohydrate raises insulin", "Insulin drives glucose and electrolytes into cells and phosphate is used to make ATP", "Serum levels fall: arrhythmia, heart failure, seizures"],
      model: "During starvation, total body phosphate, potassium and magnesium are depleted although serum levels may look normal. Refeeding with carbohydrate triggers insulin release, which moves glucose, potassium, magnesium and phosphate into cells, where phosphate is consumed in making ATP. Serum levels fall abruptly, causing arrhythmia, cardiac failure, weakness and seizures. Thiamine demand also rises.",
      rule: "Insulin returns, phosphate disappears.",
    },
    q2: {
      kind: "recognition",
      stem: "A 15-year-old gymnast has lost weight rapidly, has not had a period for five months, eats alone, and insists she is overweight. Her pulse is 46 beats per minute.",
      prompt: "What is the diagnosis and what makes this urgent?",
      keyPoints: ["Restriction with low weight", "Fear of weight gain and body image disturbance", "Amenorrhoea from hypothalamic suppression", "Bradycardia signals medical risk"],
      model: "Anorexia nervosa. Bradycardia with rapid weight loss indicates significant medical risk, so she needs same-day physical assessment with ECG and bloods and urgent referral to the eating disorder service.",
      answerLabel: "Anorexia nervosa",
      rule: "Weight loss, amenorrhoea, feels fat: anorexia.",
    },
    q3: {
      kind: "investigation",
      stem: "A 20-year-old woman with bulimia nervosa vomits several times a day and reports palpitations and muscle cramps.",
      lead: "Which abnormality is most likely?",
      options: [
        { text: "Hypokalaemia with metabolic alkalosis", why: "Correct. Loss of gastric acid and volume depletion cause renal potassium loss and alkalosis." },
        { text: "Hyperkalaemia with metabolic acidosis", why: "The opposite pattern, seen in renal failure.", errorType: "mechanism" },
        { text: "Hyponatraemia with normal potassium", why: "Potassium loss is the characteristic danger.", errorType: "knowledge" },
        { text: "Hypercalcaemia", why: "Not a feature of vomiting.", errorType: "guessing" },
        { text: "Normal anion gap metabolic acidosis", why: "This follows laxative-induced diarrhoea, not vomiting.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Vomiting loses hydrogen and chloride; volume depletion drives aldosterone and potassium loss.",
      rule: "Vomiting: low potassium, alkalosis.",
    },
    q4: {
      kind: "management",
      stem: "A 14-year-old with anorexia nervosa is medically stable. Her family want to know what treatment she will be offered.",
      lead: "What is the first-line treatment?",
      options: [
        { text: "Anorexia-focused family therapy", why: "Correct. Family-based treatment is first line for children and young people." },
        { text: "Fluoxetine", why: "Medicines are not a primary treatment for anorexia nervosa.", errorType: "knowledge" },
        { text: "Admission for nasogastric feeding", why: "Reserved for high medical risk; she is stable.", errorType: "threshold" },
        { text: "Dietary advice alone", why: "Does not address the psychological core.", errorType: "application" },
        { text: "Olanzapine", why: "Not first line; occasionally used by specialists.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Young people: family therapy delivered by the eating disorder service, with medical monitoring.",
      rule: "Under 18: family therapy first.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 19-year-old has episodes of eating very large amounts with loss of control, followed by self-induced vomiting, three times a week for six months. Her BMI is in the normal range and she judges herself mainly by her shape.",
      lead: "Which diagnosis fits best?",
      options: [
        { text: "Bulimia nervosa", why: "Correct. Binges with compensatory behaviour and overvaluation of shape at normal weight." },
        { text: "Anorexia nervosa, binge-purge subtype", why: "Requires significantly low weight.", errorType: "threshold" },
        { text: "Binge eating disorder", why: "Has no regular compensatory behaviour.", errorType: "discrimination" },
        { text: "Avoidant/restrictive food intake disorder", why: "Restriction without weight or shape concern.", errorType: "discrimination" },
        { text: "Cyclical vomiting syndrome", why: "Vomiting is not self-induced or linked to binges.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Weight separates bulimia from binge-purge anorexia; compensation separates it from binge eating disorder.",
      rule: "Binge, purge, normal weight: bulimia.",
    },
  },
  levels: {
    "Genes, perfectionism, low self-esteem, adolescence, family history": { beginner: "Genes, personality and stage of life" },
    "Dieting, comments about weight, life transitions, weight-focused sport": { beginner: "A diet, a comment or a stressful change" },
    "Self-worth becomes tied to weight, shape and control": { beginner: "Feeling good enough depends on weight" },
    "Restriction, over-exercise, bingeing and purging": { beginner: "Eating too little, over-exercising, bingeing, being sick" },
    "Starvation state: energy conservation and rigid, food-focused thinking": { beginner: "A starved body slows down; a starved mind fixes on food" },
    "Weight loss, amenorrhoea, feeling cold, dizziness, fatigue, constipation": { beginner: "Thin, no periods, cold, dizzy, tired" },
    "Bradycardia, hypotension, hypothermia, lanugo; knuckle calluses, dental erosion, parotid swelling": { beginner: "Slow pulse, low pressure, cold; worn teeth and marked knuckles" },
    "Hypokalaemia, low phosphate, low glucose, low gonadotrophins, prolonged QT interval": { beginner: "Low blood salts and sugar; risky heart tracing" },
    "Arrhythmia and sudden death, refeeding syndrome, osteoporosis, growth failure, suicide": { beginner: "Dangerous heart rhythm, thin bones, risk to life" },
  },
  enquiry: {
    opening: "People with anorexia nervosa often become more rigid, anxious and preoccupied with food as they lose weight.",
    questions: [
      {
        question: "Are the rigid thinking and food preoccupation of anorexia nervosa causes of the illness or consequences of starvation?",
        status: "debated",
        answer: {
          beginner: "Both. Some traits, such as perfectionism, are there beforehand. But starving makes anyone think about food constantly and become more rigid and low, which then makes the illness harder to escape.",
          student: "Semi-starvation in healthy volunteers produces food preoccupation, ritualised eating, low mood, irritability and social withdrawal, which improve with refeeding. This shows that much of the mental state is a consequence of starvation and acts as a perpetuating factor. Traits such as perfectionism and cognitive inflexibility are also reported before onset and after recovery, suggesting a predisposing role.",
          advanced: "Separating trait from state is difficult because pre-illness measures are rare and recovered samples may differ from those who do not recover. Genetic studies reporting correlations between anorexia nervosa and both psychiatric and metabolic traits have led some to propose that it is partly a disorder of energy regulation, which would blur the distinction further.",
        },
        discriminate: "Measuring cognitive flexibility in at-risk young people before any weight loss, and again in the same people after full weight restoration, would separate predisposing traits from starvation effects.",
        limits: "Such prospective studies need very large cohorts because the illness is uncommon, so most evidence is retrospective.",
        claims: ["PSY-ED-010"],
      },
    ],
  },
  sources: [S.ng69, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-ED-010", text: "Definitions of anorexia nervosa, bulimia nervosa, binge eating disorder and ARFID; predisposing, precipitating and perpetuating factors; overvaluation of weight and shape; endocrine and cardiovascular effects of starvation; signs and biochemical effects of purging; refeeding syndrome; bone, growth and mortality outcomes; psychological effects of starvation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-ED-001", text: "NG69: do not use screening tools such as SCOFF alone or single measures such as BMI to decide on treatment; refer immediately to a community eating disorder service when suspected. Anorexia: adults consider CBT-ED, MANTRA or SSCM; children and young people consider FT-AN; encourage a multivitamin; medication never the sole treatment. Binge eating disorder: guided self-help, then group CBT-ED. Bulimia: adults guided self-help then CBT-ED; young people FT-BN. Assess fluids and electrolytes with compensatory behaviours; acute medical care for severe electrolyte imbalance, malnutrition, dehydration or organ failure; oral electrolyte replacement unless severe. ECG monitoring with medicines that affect the heart. Consider bone density scan after 2 years underweight (adults) or 1 year (children); no routine oestrogen for low bone density in young people. No absolute BMI threshold for admission; admit for medical stabilisation and starting refeeding when outpatient care is unsafe.", source: "nice-ng69", locator: "Recommendations 1.2.5 to 1.2.10, 1.3.4 to 1.3.24, 1.4.2 to 1.4.9, 1.5.2 to 1.5.11, 1.8.17, 1.10.1 to 1.10.23, 1.11.1 to 1.11.5", review: "unreviewed" },
    { id: "PSY-ED-020", text: "Physical risk thresholds and observations (MEED guidance); blood tests; refeeding electrolyte and thiamine protocol; dental advice; Mental Health Act use. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
