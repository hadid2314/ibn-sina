import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Abnormal eating or exercising behaviour: how restriction, bingeing, purging and compulsive exercise arise and how
 * to separate eating disorders from medical and psychiatric mimics, with medical risk assessment first. Teaching draft,
 * not clinically reviewed. Investigation and management points come from general UK teaching and have not yet been
 * checked against UK guidance.
 */
export const abnormalEatingOrExercisingBehaviour: TopicPage = {
  slug: "abnormal-eating-or-exercising-behaviour",
  vignette: {
    text:
      "A 17-year-old girl is brought to her GP by her mother, who has noticed she skips meals, runs every morning before school and has lost a lot of weight over six months. Her periods stopped four months ago. She says she feels fine and is 'just eating healthily'. She looks thin, her hands are cold and blue, and there is fine downy hair on her forearms. Pulse 42 per minute and regular; blood pressure falls on standing and she feels dizzy.",
    question: "What is the most likely cause, and what must be assessed first?",
    reveal:
      "This is most likely anorexia nervosa: deliberate restriction and over-exercise driven by fear of weight gain, with amenorrhoea, lanugo and acrocyanosis from starvation. The first priority is medical risk, not the diagnosis. Marked bradycardia and a postural fall in blood pressure are danger signs. She needs height, weight and BMI centile, temperature, lying and standing blood pressure and pulse, an ECG and bloods (electrolytes including phosphate and magnesium, glucose, full blood count, liver and thyroid function), and same-day discussion with paediatrics and the eating disorder service about admission for medical stabilisation.",
  },
  summary: {
    beginner:
      "Some people eat far too little, eat large amounts and then make themselves sick, or exercise far more than is healthy, usually because of fears about weight and shape. These are eating disorders. They can strain the heart and upset the body's salts, which can be dangerous. Other illnesses, like an overactive thyroid or diabetes, can also change eating and weight, so doctors check for them too.",
    student:
      "The main eating disorders are anorexia nervosa (restriction, low weight, fear of weight gain, distorted body image), bulimia nervosa (recurrent binges with compensatory vomiting, laxatives, fasting or exercise, usually at normal weight), binge eating disorder (binges without compensation) and avoidant/restrictive food intake disorder (ARFID, restriction without body image concern). Screen with the SCOFF questions. Assess medical risk first: BMI or BMI centile, rate of weight loss, heart rate, lying and standing blood pressure, temperature, ECG (QT interval), electrolytes, glucose, phosphate and magnesium. Exclude mimics: thyrotoxicosis, type 1 diabetes (including insulin omission), coeliac and inflammatory bowel disease, malignancy, depression and stimulant use. Treatment is eating-disorder-focused psychological therapy, with family-based treatment for young people, and medical stabilisation with careful refeeding when risk is high.",
    advanced:
      "Starvation itself drives many features once thought to be personality traits: rigidity, preoccupation with food, low mood and social withdrawal all worsen with malnutrition and improve with weight restoration. BMI alone underestimates risk in fast weight loss, in children, and when patients water-load or hide weights before weighing. The highest-risk period for refeeding syndrome is the first days of nutrition, when insulin drives phosphate, potassium and magnesium into cells.",
  },
  normal: {
    beginner: "Hunger, fullness and the urge to move are normally balanced by the brain so that weight stays fairly steady.",
    student:
      "The hypothalamus integrates signals from leptin (fat stores), ghrelin (empty stomach), insulin and gut peptides, while reward circuits shape food choice. Energy intake and expenditure are matched over weeks, and reproductive hormones depend on adequate energy availability.",
    advanced:
      "In low energy availability, gonadotrophin-releasing hormone pulsatility falls (functional hypothalamic amenorrhoea), thyroid hormone conversion shifts towards reverse T3 and resting energy expenditure drops: adaptations that protect survival but complicate weight restoration.",
  },
  keyPoints: [
    "Assess medical risk before anything else: weight trajectory, pulse, lying and standing blood pressure, temperature, ECG, electrolytes, glucose.",
    "Purging causes hypokalaemia and metabolic alkalosis; laxative misuse can cause acidosis.",
    "Exclude mimics: thyrotoxicosis, type 1 diabetes, coeliac disease, inflammatory bowel disease, malignancy, depression.",
    "Refeeding syndrome: hypophosphataemia in the first days of nutrition; monitor electrolytes and give thiamine.",
    "Ask about mood, self-harm and suicidal thoughts; eating disorders carry a high mortality.",
  ],
  mechanism: [
    {
      id: "balance",
      kind: "trigger",
      label: "Appetite, weight and activity normally balanced by brain and gut signals",
      why: {
        beginner: "The brain normally keeps eating and moving in balance, but worries, pressures and brain chemistry can upset it.",
        student: "Biological vulnerability (genetic loading, perfectionism, anxiety), psychological factors (low self-esteem, need for control) and social pressures (weight-focused sport, dieting culture, bullying) act on homeostatic and reward control of eating.",
      },
      claims: ["PSP-EAT-010"],
    },
    {
      id: "restrict",
      kind: "process",
      label: "Fear of weight gain drives restriction and over-exercise (anorexia nervosa)",
      from: [{ id: "balance", verb: "is overridden when", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "A strong fear of gaining weight makes the person eat very little and exercise a lot, even when already thin.",
        student: "Restriction relieves anxiety and gives a sense of control, which reinforces it; starvation then increases rigidity and preoccupation with food. The relative weight of genetic, temperamental and social factors is not settled.",
      },
      claims: ["PSP-EAT-010"],
    },
    {
      id: "purge",
      kind: "process",
      label: "Binge-purge cycles with vomiting, laxatives or exercise (bulimia nervosa)",
      from: [{ id: "balance", verb: "is disrupted when", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Strict dieting leads to episodes of eating a lot in one go, followed by guilt and getting rid of the food.",
        student: "Rigid dietary rules break down into binges; shame drives compensation by self-induced vomiting, laxatives, diuretics, fasting or exercise, which maintains the cycle. Weight is often normal, so it is easily missed. Binge eating disorder lacks the compensation.",
      },
      claims: ["PSP-EAT-010"],
    },
    {
      id: "mimic",
      kind: "process",
      label: "Medical, psychiatric or drug causes change appetite or weight",
      from: [{ id: "balance", verb: "is also disturbed by", type: "causes" }],
      why: {
        beginner: "Some body illnesses and medicines change appetite or burn off weight and can look like an eating disorder.",
        student: "Thyrotoxicosis, type 1 diabetes (and deliberate insulin omission), coeliac and inflammatory bowel disease, malignancy, Addison disease, depression, psychosis with food-related delusions, obsessive-compulsive disorder, and stimulant use. ARFID restricts food from sensory aversion or fear of choking or vomiting.",
      },
      claims: ["PSP-EAT-010"],
    },
    {
      id: "lowweight",
      kind: "symptom",
      label: "Low weight, amenorrhoea, cold intolerance and compulsive exercise",
      from: [{ id: "restrict", verb: "produces", type: "causes" }],
      why: {
        beginner: "The body slows down to save energy: periods stop, the person feels cold and tired, yet keeps exercising.",
        student: "Energy deficit suppresses the hypothalamic-pituitary-gonadal axis (amenorrhoea, low libido), lowers metabolic rate and reduces bone density. Exercise is often secret, driven and done despite injury or illness.",
      },
      claims: ["PSP-EAT-010"],
    },
    {
      id: "starvesigns",
      kind: "sign",
      label: "Bradycardia, postural hypotension, hypothermia and lanugo",
      from: [{ id: "restrict", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "A very slow pulse, low blood pressure on standing, low temperature and fine body hair are warning signs.",
        student: "Starvation reduces sympathetic drive and cardiac muscle mass. Marked bradycardia, a postural drop or rise in pulse, hypothermia and inability to rise from a squat without using the arms indicate high medical risk.",
      },
      claims: ["PSP-EAT-010", "PSP-EAT-020"],
    },
    {
      id: "salts",
      kind: "lab",
      label: "Hypokalaemia, metabolic alkalosis, hypoglycaemia and long QT",
      from: [
        { id: "purge", verb: "is shown by", type: "reveals" },
        { id: "restrict", verb: "is shown by", type: "reveals" },
      ],
      predict: "Why does repeated vomiting cause a low potassium and a high bicarbonate?",
      why: {
        beginner: "Vomiting and starving upset the body's salts and sugar, which can make the heart rhythm unstable.",
        student: "Vomiting loses hydrogen and chloride ions; volume depletion activates aldosterone, which drives renal potassium loss and bicarbonate retention. Laxative misuse can cause hypokalaemia with a metabolic acidosis. Starvation causes hypoglycaemia; electrolyte loss and cardiac atrophy prolong the QT interval.",
      },
      claims: ["PSP-EAT-010", "PSP-EAT-020"],
    },
    {
      id: "danger",
      kind: "complication",
      label: "Arrhythmia, refeeding syndrome and suicide",
      from: [
        { id: "salts", verb: "can trigger", type: "risk" },
        { id: "starvesigns", verb: "can progress to", type: "risk" },
      ],
      why: {
        beginner: "The heart can stop, salt levels can crash when eating restarts, and some people take their own lives.",
        student: "Ventricular arrhythmia from hypokalaemia and long QT; refeeding syndrome (hypophosphataemia, hypokalaemia, hypomagnesaemia, fluid overload, Wernicke encephalopathy) when nutrition restarts; suicide. Anorexia nervosa has one of the highest mortality rates of any psychiatric disorder.",
      },
      claims: ["PSP-EAT-010"],
    },
  ],
  mindMap: [
    { label: "Eating disorders", items: ["Anorexia nervosa", "Bulimia nervosa", "Binge eating disorder", "ARFID", "Other specified feeding or eating disorder"] },
    { label: "Psychiatric", items: ["Depression", "Obsessive-compulsive disorder", "Psychosis with food-related beliefs", "Substance use (stimulants)"] },
    { label: "Medical mimics", items: ["Thyrotoxicosis", "Type 1 diabetes and insulin omission", "Coeliac disease", "Inflammatory bowel disease", "Malignancy", "Addison disease"] },
    { label: "Red flags", items: ["Marked bradycardia", "Postural hypotension or syncope", "Hypothermia", "Rapid weight loss", "Electrolyte disturbance or long QT", "Suicidal thoughts"] },
    { label: "Key tests", items: ["Weight, height and BMI or centile", "Lying and standing BP and pulse", "ECG", "Electrolytes, phosphate, magnesium, glucose", "Full blood count, liver and thyroid function", "Coeliac serology"] },
  ],
  presentation: {
    symptoms: [
      { text: "Restricting food, rules about eating, fear of weight gain, feeling fat when thin", node: "restrict", presents: ["weight-loss"] },
      { text: "Excessive or secret exercise, exercising through injury or illness", node: "lowweight" },
      { text: "Binges with loss of control, followed by vomiting, laxatives or fasting", node: "purge", presents: ["vomiting"] },
      { text: "Missed periods, tiredness, feeling cold, dizziness on standing", node: "lowweight", presents: ["amenorrhoea", "dizziness"] },
      { text: "Low mood, self-harm or suicidal thoughts", node: "danger", presents: ["altered-mood", "suicidal-thoughts"] },
      { text: "Heat intolerance, thirst and polyuria, diarrhoea or night sweats (suggest a medical cause)", node: "mimic", presents: ["polydipsia-thirst", "diarrhoea"] },
    ],
    signs: [
      { text: "Low BMI or falling centile; muscle wasting; inability to rise from a squat without using the arms", node: "starvesigns" },
      { text: "Bradycardia, postural hypotension, hypothermia, cold peripheries, lanugo", node: "starvesigns", presents: ["low-blood-pressure"] },
      { text: "Calluses on the knuckles, parotid swelling, dental erosion", node: "purge" },
      { text: "Self-harm scars", node: "danger", presents: ["self-harm-presentation"] },
    ],
    labs: [
      { text: "Low potassium, high bicarbonate, low phosphate or magnesium, low glucose", node: "salts", claims: ["PSP-EAT-020"] },
      { text: "Prolonged QT interval or bradycardia on ECG", node: "salts", claims: ["PSP-EAT-020"] },
      { text: "Abnormal thyroid function, raised glucose or positive coeliac serology (a mimic)", node: "mimic" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Weight, height, BMI (or BMI centile in under-18s), rate of weight loss, temperature, lying and standing blood pressure and pulse",
        shows: {
          beginner: "Measures how much weight has been lost and how hard the body is struggling.",
          student: "Core of the medical risk assessment; weigh in a gown and consider water-loading or hidden weights. A squat test checks muscle strength.",
        },
        node: "starvesigns",
        claims: ["PSP-EAT-020"],
      },
      { test: "12-lead ECG", shows: "Bradycardia, prolonged QT interval and arrhythmia from electrolyte disturbance.", node: "salts", claims: ["PSP-EAT-020"] },
      { test: "Urea and electrolytes, phosphate, magnesium, calcium, glucose, full blood count, liver function", shows: "Hypokalaemia, alkalosis, hypoglycaemia, low phosphate, bone marrow suppression and transaminitis from starvation.", node: "salts", claims: ["PSP-EAT-020"] },
    ],
    confirmatory: [
      { test: "SCOFF screening questions and a full eating, weight and exercise history, with collateral from family", shows: "Supports an eating disorder and defines its type (restricting, bingeing, purging, ARFID).", node: "restrict", claims: ["PSP-EAT-001", "PSP-EAT-020"] },
      { test: "Thyroid function, coeliac serology, HbA1c and inflammatory markers when the story allows", shows: "Excludes thyrotoxicosis, coeliac disease, diabetes and inflammatory bowel disease.", node: "mimic", claims: ["PSP-EAT-020"] },
    ],
    definitive: [
      { test: "Specialist eating disorder assessment, including mental state and risk", shows: "Confirms the diagnosis, assesses comorbidity and suicide risk, and plans treatment and level of care.", node: "restrict", claims: ["PSP-EAT-020"] },
      { test: "Bone densitometry (DEXA) in prolonged low weight or amenorrhoea", shows: "Osteopenia or osteoporosis from oestrogen deficiency and malnutrition.", node: "lowweight", claims: ["PSP-EAT-001", "PSP-EAT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess medical risk; if high (marked bradycardia, postural instability, hypothermia, electrolyte disturbance, long QT, syncope), arrange same-day medical admission for stabilisation", claims: ["PSP-EAT-020"] },
      { action: "Ask about self-harm and suicidal thoughts and act on the risk found; involve parents or carers and consider safeguarding for under-18s", claims: ["PSP-EAT-020"] },
    ],
    firstLine: [
      { action: "Refer early to the community eating disorder service; do not wait for weight to fall further", claims: ["PSP-EAT-001"] },
      { action: "Eating-disorder-focused psychological therapy: family-based treatment for children and young people, individual eating-disorder-focused therapy for adults; guided self-help is an early option for bulimia and binge eating", claims: ["PSP-EAT-001", "PSP-EAT-020"] },
    ],
    definitive: [
      { action: "Medical stabilisation with cautious refeeding: start nutrition, check phosphate, potassium, magnesium and glucose closely in the first days, give thiamine and correct deficits", claims: ["PSP-EAT-001", "PSP-EAT-020"] },
      { action: "Treat medical mimics and comorbid depression or anxiety; plan dental care and bone health", claims: ["PSP-EAT-020"] },
    ],
    escalation: [
      { action: "Inpatient eating disorder unit for high risk or failure to improve; treatment under mental health law can be considered when life is at risk and the person refuses", claims: ["PSP-EAT-001", "PSP-EAT-020"] },
    ],
  },
  reasoning: [
    { answer: "Hypothalamic and gut signals balance intake and expenditure; reproductive and thyroid axes depend on adequate energy." },
    { answer: "Fear of weight gain drives restriction or binge-purge cycles; medical or psychiatric illness can also alter appetite and weight." },
    { answer: "Starvation slows the heart and suppresses hormones; purging depletes potassium; both can cause arrhythmia." },
    { answer: "Rules about food, secret exercise, vomiting or laxatives, amenorrhoea, cold intolerance, bradycardia, lanugo, knuckle calluses." },
    { answer: "Most likely: anorexia nervosa, bulimia nervosa, binge eating disorder, ARFID. Most dangerous to miss: thyrotoxicosis, type 1 diabetes, malignancy, depression with suicide risk." },
    { answer: "Marked bradycardia, postural hypotension or syncope, hypothermia, rapid weight loss, electrolyte disturbance, long QT, suicidal thoughts." },
    { answer: "Assess and treat medical risk first, then refer for eating-disorder-focused psychological therapy; refeed cautiously with electrolyte monitoring." },
    { answer: "High medical risk means admission; a medical cause changes the treatment; refusal with risk to life raises capacity and mental health law questions." },
  ],
  twist: {
    change: "The same girl has type 1 diabetes, and her HbA1c has risen sharply while she has lost weight.",
    consequence: "Deliberate insulin omission to lose weight becomes likely. She is at risk of diabetic ketoacidosis and early complications; check ketones and involve the diabetes team alongside the eating disorder service.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why repeated self-induced vomiting causes hypokalaemia and a metabolic alkalosis.",
      prompt: "What is lost in vomit, and how does the kidney respond to volume loss?",
      keyPoints: ["Vomit contains hydrochloric acid", "Loss of hydrogen ions raises bicarbonate", "Volume depletion activates renin and aldosterone", "Aldosterone drives potassium loss in urine", "Chloride depletion keeps the kidney retaining bicarbonate"],
      model: "Vomiting loses hydrochloric acid, raising plasma bicarbonate. Volume depletion activates the renin-angiotensin-aldosterone system, so the kidney retains sodium in exchange for potassium and hydrogen ions, worsening hypokalaemia and alkalosis. Chloride depletion stops the kidney excreting the excess bicarbonate.",
      rule: "Vomit acid, keep bicarbonate, lose potassium.",
    },
    q2: {
      kind: "recognition",
      stem: "A 22-year-old woman with known anorexia nervosa feels faint. Pulse 36 per minute, temperature 35.2 °C, blood pressure falls on standing. Potassium is low and the ECG shows a prolonged QT interval.",
      prompt: "What is the immediate danger and what should happen?",
      keyPoints: ["High medical risk", "Bradycardia, hypothermia, postural instability", "Hypokalaemia and long QT", "Risk of fatal arrhythmia", "Same-day medical admission"],
      model: "She is at high medical risk of a fatal arrhythmia. She needs same-day admission for monitoring, careful electrolyte correction and cautious refeeding with phosphate monitoring, with input from the eating disorder service.",
      answerLabel: "High-risk anorexia nervosa needing admission",
      rule: "Slow, cold, faint and low potassium: admit.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 24-year-old woman has lost weight over three months despite eating more than usual. She feels hot, anxious and shaky, and her periods are lighter. Pulse 112 per minute; fine tremor.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Thyrotoxicosis", why: "Correct. Weight loss with increased appetite, heat intolerance, tremor and tachycardia." },
        { text: "Anorexia nervosa", why: "Appetite is restrained, not increased, and starvation causes bradycardia.", errorType: "discrimination" },
        { text: "Bulimia nervosa", why: "Weight is usually normal and there would be bingeing and compensation.", errorType: "discrimination" },
        { text: "Generalised anxiety disorder", why: "Anxiety does not explain weight loss with high appetite; check thyroid function first.", errorType: "knowledge" },
        { text: "Coeliac disease", why: "Weight loss with bowel symptoms, not heat intolerance and tremor.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Weight loss with a large appetite and a fast pulse points to a hypermetabolic state, not an eating disorder.",
      rule: "Eating more and losing weight: think thyroid.",
    },
    q4: {
      kind: "investigation",
      stem: "A 16-year-old boy has lost weight rapidly, trains for hours a day and admits making himself sick. He feels dizzy.",
      lead: "Which investigation is most important first?",
      options: [
        { text: "ECG with urea and electrolytes, glucose, phosphate and magnesium", why: "Correct. Purging and starvation cause hypokalaemia and arrhythmia; this defines medical risk." },
        { text: "DEXA scan", why: "Relevant later for bone health, not to judge immediate risk.", errorType: "sequencing" },
        { text: "Brain MRI", why: "Not indicated without neurological features.", errorType: "application" },
        { text: "Coeliac serology alone", why: "May be useful but misses the immediate risk.", errorType: "sequencing" },
        { text: "Psychological questionnaire only", why: "Medical risk must be assessed first.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Electrolytes and the ECG identify the patients who could die soon.",
      rule: "Purging: check potassium and the ECG.",
    },
    q5: {
      kind: "management",
      stem: "A 19-year-old woman with severe anorexia nervosa is admitted for medical stabilisation. Her phosphate is at the lower limit of normal.",
      lead: "What is the most appropriate nutritional plan?",
      options: [
        { text: "Start nutrition cautiously with thiamine and close monitoring of phosphate, potassium, magnesium and glucose", why: "Correct. This limits refeeding syndrome." },
        { text: "Give a high-calorie diet from day one to restore weight quickly", why: "Without monitoring, rapid refeeding risks dangerous falls in phosphate.", errorType: "application" },
        { text: "Withhold food until phosphate is high", why: "Delaying nutrition prolongs starvation.", errorType: "knowledge" },
        { text: "Start an antidepressant before feeding", why: "Medication does not treat starvation, and mood often improves with nutrition.", errorType: "sequencing" },
        { text: "Discharge for outpatient therapy", why: "She was admitted because medical risk is high.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Insulin released with feeding drives phosphate into cells; feed, but monitor and replace.",
      rule: "Feed carefully, watch phosphate.",
      safetyCritical: true,
    },
  },
  levels: {
    "Appetite, weight and activity normally balanced by brain and gut signals": { beginner: "The brain balances eating and moving" },
    "Fear of weight gain drives restriction and over-exercise (anorexia nervosa)": { beginner: "Fear of weight gain, eating too little" },
    "Binge-purge cycles with vomiting, laxatives or exercise (bulimia nervosa)": { beginner: "Bingeing then getting rid of food" },
    "Medical, psychiatric or drug causes change appetite or weight": { beginner: "Other illnesses that change weight" },
    "Low weight, amenorrhoea, cold intolerance and compulsive exercise": { beginner: "Thin, no periods, cold, always exercising" },
    "Bradycardia, postural hypotension, hypothermia and lanugo": { beginner: "Slow pulse, low blood pressure, cold" },
    "Hypokalaemia, metabolic alkalosis, hypoglycaemia and long QT": { beginner: "Salts and sugar go wrong" },
    "Arrhythmia, refeeding syndrome and suicide": { beginner: "The heart and life are at risk" },
  },
  enquiry: {
    opening: "People with anorexia nervosa often keep exercising hard while starving, which seems to contradict the body's drive to save energy.",
    questions: [
      {
        question: "Why does starvation increase rather than reduce the drive to exercise in anorexia nervosa?",
        status: "debated",
        answer: {
          beginner: "Exercising may calm anxiety and feel like control, and starving animals also become more restless, so both mind and body may push activity up.",
          student: "Psychological explanations stress compensation for eating and relief of anxiety. Animal models of activity-based anorexia show restricted feeding increases wheel running, suggesting a biological foraging response, possibly linked to low leptin.",
          advanced: "Whether hyperactivity is a cause, a consequence or a maintaining factor is unresolved, and animal models capture only part of the human disorder, in which body image and fear of weight gain are central.",
        },
        discriminate: "Does lowering the drive to exercise during weight restoration change relapse rates, independent of weight gain?",
        limits: "Animal findings may not transfer to humans; self-reported exercise is unreliable.",
        claims: ["PSP-EAT-010"],
      },
    ],
  },
  sources: [S.ng69, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-EAT-010", text: "Biopsychosocial model of eating disorders; homeostatic control of appetite and energy balance; features of anorexia nervosa, bulimia nervosa, binge eating disorder and ARFID; physiological effects of starvation and purging (bradycardia, hypotension, amenorrhoea, hypokalaemic alkalosis, long QT); medical and psychiatric mimics; complications including arrhythmia, refeeding syndrome and suicide; activity-based anorexia models. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-EAT-001", text: "NG69: do not use screening tools such as SCOFF alone or single measures such as BMI to decide on treatment; refer immediately to a community eating disorder service when suspected. Anorexia: adults consider CBT-ED, MANTRA or SSCM; children and young people consider FT-AN; encourage a multivitamin; medication never the sole treatment. Binge eating disorder: guided self-help, then group CBT-ED. Bulimia: adults guided self-help then CBT-ED; young people FT-BN. Assess fluids and electrolytes with compensatory behaviours; acute medical care for severe electrolyte imbalance, malnutrition, dehydration or organ failure; oral electrolyte replacement unless severe. ECG monitoring with medicines that affect the heart. Consider bone density scan after 2 years underweight (adults) or 1 year (children); no routine oestrogen for low bone density in young people. No absolute BMI threshold for admission; admit for medical stabilisation and starting refeeding when outpatient care is unsafe.", source: "nice-ng69", locator: "Recommendations 1.2.5 to 1.2.10, 1.3.4 to 1.3.24, 1.4.2 to 1.4.9, 1.5.2 to 1.5.11, 1.8.17, 1.10.1 to 1.10.23, 1.11.1 to 1.11.5", review: "unreviewed" },
    { id: "PSP-EAT-020", text: "Medical risk assessment (weight, BMI or centile, rate of loss, temperature, lying and standing BP and pulse, squat test, ECG, electrolytes, phosphate, magnesium, glucose, blood count, liver function); SCOFF screening and collateral history; tests for mimics; specialist assessment; DEXA; same-day admission for high risk; suicide risk and safeguarding; early referral to eating disorder services; family-based treatment for young people and eating-disorder-focused therapy for adults, guided self-help for bulimia and binge eating; cautious refeeding with thiamine and electrolyte monitoring; inpatient care and mental health law when life is at risk. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
