import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Appetite change (presentation). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const appetiteChange: TopicPage = {
  slug: "appetite-change",
  vignette: {
    text:
      "A 67-year-old retired builder says he has 'gone off his food' over three months. He fills up after a few mouthfuls and has lost about 7 kg. He sleeps poorly and his wife says he seems flat, but he says he would eat if he could. He has a smoker's cough and has had indigestion recently. He is pale.",
    question: "Is this loss of appetite from low mood or from a physical illness, and what should be done first?",
    reveal:
      "Early satiety, weight loss, indigestion and pallor in an older smoker point to a physical cause, most worryingly upper gastrointestinal cancer, even though low mood is also present. He needs examination, bloods including FBC, ferritin, calcium, liver and renal function, and urgent direct-access endoscopy or a suspected-cancer referral. Low mood should be assessed too, not assumed to explain everything.",
  },
  summary: {
    beginner:
      "Appetite is controlled by the brain, using signals from the gut and from fat stores. Illness, low mood, medicines and some hormones can turn it down or up. Losing appetite with weight loss needs checking, because it can be the first sign of a serious illness.",
    student:
      "Appetite change: reduced appetite (anorexia as a symptom) or increased appetite (hyperphagia). Reduced: malignancy, chronic infection (tuberculosis, HIV), organ failure (heart, kidney, liver), depression, dementia, hypercalcaemia, hypothyroidism, adrenal insufficiency, medicines (opioids, metformin, digoxin, antibiotics, chemotherapy), alcohol. Increased: hyperthyroidism and uncontrolled diabetes (with weight loss), corticosteroids and some antipsychotics, atypical depression, binge eating disorder, pregnancy (with weight gain). Distinguish lack of hunger from fear of eating (pain, early satiety, dysphagia) and from deliberate restriction (eating disorders). Initial tests: weight trend, FBC, ferritin, U&E, LFT, calcium, glucose and HbA1c, TSH, CRP; then targeted imaging or endoscopy.",
    advanced:
      "Cancer and chronic inflammatory disease reduce appetite through cytokines such as interleukin-1, interleukin-6 and tumour necrosis factor acting on the hypothalamus; the resulting cachexia includes muscle loss that feeding alone does not reverse. In anorexia nervosa hunger is usually present but overridden, so 'loss of appetite' is a misleading description.",
  },
  normal: {
    beginner: "Hunger hormones from an empty stomach and fullness signals from food and fat stores tell the brain when to eat and when to stop.",
    student:
      "The hypothalamic arcuate nucleus integrates ghrelin (hunger, from the stomach), leptin (long-term fat stores), insulin and gut peptides such as peptide YY and GLP-1 (satiety). NPY/AgRP neurones drive feeding; POMC neurones suppress it. Reward and mood circuits modulate these drives.",
    advanced: "Vagal afferents carry stretch and nutrient signals to the brainstem; cortical and limbic input explains why mood, habit and smell can override homeostatic signals.",
  },
  keyPoints: [
    "Ask whether it is lack of hunger, fear of eating, early fullness or deliberate restriction.",
    "Reduced appetite with weight loss: exclude cancer, chronic infection and organ failure.",
    "Increased appetite with weight loss: hyperthyroidism or uncontrolled diabetes.",
    "Review medicines: steroids and antipsychotics raise appetite; opioids and metformin can lower it.",
    "Low mood can be both cause and consequence; do not stop at it.",
  ],
  mechanism: [
    {
      id: "hypothalamus",
      kind: "trigger",
      label: "Hypothalamus balances hunger and satiety signals",
      why: {
        beginner: "A control centre in the brain weighs up signals of hunger and fullness.",
        student: "Arcuate nucleus integrates ghrelin, leptin, insulin and gut peptides, with input from reward, mood and the brainstem.",
      },
      claims: ["GIP-APP-010"],
    },
    {
      id: "cytokines",
      kind: "process",
      label: "Inflammatory cytokines suppress appetite",
      from: [{ id: "hypothalamus", verb: "in cancer and chronic illness is reset by", type: "causes" }],
      why: {
        beginner: "Chemicals released in long illnesses or cancer switch hunger off.",
        student: "Interleukin-1, interleukin-6 and TNF act centrally; seen in malignancy, tuberculosis, HIV, heart, kidney and liver failure.",
      },
      claims: ["GIP-APP-010"],
    },
    {
      id: "gut",
      kind: "process",
      label: "Gut disease makes eating uncomfortable",
      from: [{ id: "hypothalamus", verb: "receives early fullness signals when", type: "causes" }],
      why: {
        beginner: "A blockage, ulcer or pain makes people eat less even though they are hungry.",
        student: "Gastric outlet obstruction, gastric cancer, peptic ulcer, gastroparesis, dysphagia, mesenteric ischaemia (food fear).",
      },
      claims: ["GIP-APP-010"],
    },
    {
      id: "mood",
      kind: "process",
      label: "Mood and cognition alter drive to eat",
      from: [{ id: "hypothalamus", verb: "is overridden by", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Feeling low, anxious or confused can take away or increase the wish to eat.",
        student: "Depression usually reduces appetite (atypical depression increases it); dementia, anxiety, grief and loneliness reduce intake; eating disorders restrict or binge despite hunger.",
      },
      claims: ["GIP-APP-010"],
    },
    {
      id: "metabolic",
      kind: "process",
      label: "Hormones, chemistry and medicines shift appetite",
      from: [{ id: "hypothalamus", verb: "is pushed up or down by", type: "causes" }],
      predict: "Why does a person with untreated hyperthyroidism eat more but lose weight?",
      why: {
        beginner: "Thyroid, sugar and steroid hormones, blood calcium and some medicines turn appetite up or down.",
        student: "Up: hyperthyroidism, uncontrolled diabetes, steroids, some antipsychotics. Down: hypercalcaemia, uraemia, hypothyroidism, adrenal insufficiency, opioids, digoxin, metformin, alcohol.",
      },
      claims: ["GIP-APP-010"],
    },
    {
      id: "weight",
      kind: "symptom",
      label: "Weight trend tells the story",
      from: [
        { id: "cytokines", verb: "causes weight loss in", type: "reveals" },
        { id: "metabolic", verb: "can cause gain or loss in", type: "reveals" },
      ],
      why: {
        beginner: "Weighing the person over time shows whether the change matters.",
        student: "Reduced appetite with weight loss suggests organic disease; increased appetite with weight loss suggests a catabolic state; increased appetite with gain suggests drugs, mood or binge eating.",
      },
      claims: ["GIP-APP-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Anaemia, raised calcium, abnormal TSH or glucose",
      from: [
        { id: "metabolic", verb: "is shown by", type: "reveals" },
        { id: "cytokines", verb: "raises CRP and lowers haemoglobin in", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests pick up many physical causes.",
        student: "FBC and ferritin (bleeding tumour), CRP, calcium, U&E, LFT, TSH, glucose and HbA1c; targeted tests such as HIV and chest X-ray.",
      },
      claims: ["GIP-APP-020"],
    },
    {
      id: "malnutrition",
      kind: "complication",
      label: "Malnutrition and cachexia",
      from: [{ id: "weight", verb: "if sustained loss leads to", type: "risk" }],
      why: {
        beginner: "Not eating for long weakens muscles, healing and the immune system.",
        student: "Muscle loss, falls, pressure ulcers, infection, poor wound healing; screen with a validated tool such as MUST.",
      },
      claims: ["GIP-APP-010", "GIP-APP-020"],
    },
    {
      id: "refeeding",
      kind: "complication",
      label: "Refeeding syndrome",
      from: [{ id: "malnutrition", verb: "on rapid refeeding risks", type: "risk" }],
      why: "Insulin drives phosphate, potassium and magnesium into cells; low phosphate can cause heart failure, arrhythmia and weakness. Start feeding cautiously with monitoring and supplementation.",
      claims: ["GIP-APP-010", "GIP-APP-020"],
    },
  ],
  mindMap: [
    { label: "Reduced: physical", items: ["Gastrointestinal cancer", "Other malignancy", "Tuberculosis and HIV", "Heart, kidney or liver failure", "Hypercalcaemia", "Hypothyroidism", "Adrenal insufficiency"] },
    { label: "Reduced: mind and medicines", items: ["Depression", "Dementia", "Anxiety and grief", "Opioids", "Metformin", "Digoxin", "Alcohol"] },
    { label: "Increased", items: ["Hyperthyroidism", "Uncontrolled diabetes", "Corticosteroids", "Some antipsychotics", "Binge eating disorder", "Pregnancy"] },
    { label: "Red flags", items: ["Weight loss", "Early satiety", "Dysphagia", "Anaemia", "Persistent vomiting", "Night sweats"] },
    { label: "Key tests", items: ["Serial weight", "FBC and ferritin", "Calcium", "TSH", "HbA1c", "CRP", "Endoscopy if indicated"] },
  ],
  presentation: {
    symptoms: [
      { text: "Reduced appetite with unintentional weight loss", node: "weight", presents: ["weight-loss"], claims: ["GIP-APP-010"] },
      { text: "Early fullness, indigestion or trouble swallowing", node: "gut", presents: ["swallowing-problems", "nausea", "vomiting"] },
      { text: "Low mood, poor sleep and loss of interest", node: "mood", presents: ["altered-mood", "sleep-problems"] },
      { text: "Eating more but losing weight, with heat intolerance or thirst", node: "metabolic", presents: ["polydipsia-thirst"] },
      { text: "Eating more and gaining weight on a new medicine", node: "metabolic", presents: ["weight-gain"] },
      { text: "Fevers, night sweats or cough", node: "cytokines", presents: ["fever", "night-sweats", "cough"] },
      { text: "Restriction or bingeing despite hunger", node: "mood", presents: ["abnormal-eating-or-exercising-behaviour"] },
    ],
    signs: [
      { text: "Muscle wasting, loose clothes, low BMI", node: "malnutrition" },
      { text: "Pallor, epigastric mass or lymph nodes", node: "gut", presents: ["abdominal-mass", "lymphadenopathy"] },
      { text: "Tremor, tachycardia and goitre", node: "metabolic" },
    ],
    labs: [
      { text: "Iron deficiency anaemia", node: "bloods", presents: ["anaemia-presentation"] },
      { text: "Raised calcium or abnormal thyroid function", node: "bloods" },
      { text: "Raised CRP", node: "cytokines" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History with collateral, medicine review, weight trend and nutritional screening",
        shows: {
          beginner: "Finding out what has changed and how much weight has gone.",
          student: "Separate hunger, fear of eating, early satiety and restriction; record weight against previous values; screen nutritional risk.",
        },
        node: "weight",
        claims: ["GIP-APP-020"],
      },
      { test: "FBC, ferritin, U&E, LFT, calcium, CRP, TSH, glucose and HbA1c", shows: "Anaemia, organ failure, hypercalcaemia, thyroid disease and diabetes.", node: "bloods", claims: ["GIP-APP-020"] },
    ],
    confirmatory: [
      { test: "Targeted tests: chest X-ray, HIV test, coeliac serology, depression screening questions", shows: "Infection, lung cancer, malabsorption and mood disorder.", node: "cytokines", claims: ["GIP-APP-001", "GIP-APP-020"] },
    ],
    definitive: [
      { test: "Upper GI endoscopy or CT when red flags are present", shows: "Upper gastrointestinal and other cancers.", node: "gut", claims: ["GIP-APP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Look for red flags: weight loss with dysphagia, upper abdominal mass, anaemia, persistent vomiting; refer on the urgent suspected-cancer pathway when present", claims: ["GIP-APP-001", "GIP-APP-020"] },
    ],
    firstLine: [
      { action: "Treat the cause and stop or change medicines that alter appetite where possible", claims: ["GIP-APP-020"] },
      { action: "Nutritional support: dietitian, food fortification, oral nutritional supplements; assess mood and treat depression", claims: ["GIP-APP-020"] },
    ],
    definitive: [
      { action: "Specific treatment: cancer pathway, thyroid or diabetes treatment, management of organ failure, eating disorder service referral", claims: ["GIP-APP-020"] },
    ],
    escalation: [
      { action: "Severe malnutrition: admission with cautious refeeding, phosphate, potassium and magnesium monitoring; urgent eating disorder input if medically unstable", claims: ["GIP-APP-020"] },
    ],
  },
  reasoning: [
    { answer: "The hypothalamus balances hunger and fullness signals from gut, fat stores and mood." },
    { answer: "Cytokines, gut disease, mood, hormones or medicines push that balance up or down." },
    { answer: "Intake changes and weight follows: loss leads to malnutrition, gain to metabolic risk." },
    { answer: "Reduced or increased hunger, early fullness, fear of eating or deliberate restriction, with a weight trend." },
    { answer: "Most likely: acute illness, depression, medicines. Most dangerous: gastrointestinal or other cancer, tuberculosis or HIV, hypercalcaemia, adrenal insufficiency, an eating disorder with medical instability." },
    { answer: "Unintentional weight loss, dysphagia, anaemia, persistent vomiting, night sweats, very low BMI." },
    { answer: "Find and treat the cause, review medicines, and support nutrition." },
    { answer: "Red flags trigger urgent referral; severe malnutrition needs admission and careful refeeding." },
  ],
  twist: {
    change: "The man's appetite is increased, not reduced; he still loses weight and has palpitations and a tremor.",
    consequence: "Hyperthyroidism is now the leading cause: check TSH and free T4, control symptoms with a beta-blocker and refer to endocrinology.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why patients with advanced cancer lose their appetite.",
      prompt: "Think about signals reaching the hypothalamus.",
      keyPoints: ["Tumour and host release interleukin-1, interleukin-6 and TNF", "Cytokines act on the hypothalamus to suppress hunger", "Altered taste, nausea and early satiety contribute", "Cachexia causes muscle loss that feeding alone does not reverse"],
      model: "Tumour and immune cells release cytokines (interleukin-1, interleukin-6, TNF) that act on the hypothalamus to suppress hunger and drive catabolism. Nausea, taste change, pain and early satiety add to this. The result is cachexia, with muscle loss that extra calories alone do not reverse.",
      rule: "Cytokines switch hunger off.",
    },
    q2: {
      kind: "recognition",
      stem: "A 70-year-old woman has lost her appetite and 6 kg over two months. She now has difficulty swallowing solid food.",
      prompt: "What must be excluded and how quickly?",
      keyPoints: ["Oesophageal or gastric cancer", "Dysphagia is a red flag", "Urgent direct-access upper GI endoscopy", "Suspected-cancer pathway"],
      model: "Oesophageal or gastric cancer. Dysphagia with weight loss needs urgent upper GI endoscopy on the suspected-cancer pathway.",
      answerLabel: "Upper GI cancer",
      rule: "Dysphagia with weight loss: urgent endoscopy.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 28-year-old woman reports a large appetite, weight loss, palpitations, heat intolerance and loose stools.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Hyperthyroidism", why: "Correct. Increased appetite with weight loss and adrenergic features." },
        { text: "Anorexia nervosa", why: "Restriction with low intake, not a large appetite and heat intolerance.", errorType: "discrimination" },
        { text: "Depression", why: "Usually reduces appetite; no adrenergic features.", errorType: "discrimination" },
        { text: "Coeliac disease", why: "Can cause weight loss and loose stools but not heat intolerance and palpitations.", errorType: "reading" },
        { text: "Corticosteroid use", why: "Increases appetite but usually with weight gain.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Increased appetite with weight loss means increased expenditure or losses: hyperthyroidism or uncontrolled diabetes.",
      rule: "Eating more, losing weight: thyroid or sugar.",
    },
    q4: {
      kind: "investigation",
      stem: "A 74-year-old man has reduced appetite, constipation, thirst and confusion. He has a history of lung cancer.",
      lead: "Which test is most useful first?",
      options: [
        { text: "Serum adjusted calcium", why: "Correct. Hypercalcaemia of malignancy causes anorexia, constipation, thirst and confusion." },
        { text: "CT head", why: "Consider later; the cluster points to a metabolic cause.", errorType: "sequencing" },
        { text: "Thyroid function", why: "Less likely to explain thirst and constipation together.", errorType: "discrimination" },
        { text: "Faecal calprotectin", why: "For inflammatory bowel disease, not this picture.", errorType: "guessing" },
        { text: "Depression screening", why: "Exclude a physical cause first.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Bones, stones, groans and psychic moans: anorexia, constipation, polyuria, thirst and confusion suggest hypercalcaemia.",
      rule: "Anorexia, constipation, confusion: check calcium.",
    },
    q5: {
      kind: "management",
      stem: "A severely malnourished man who has eaten almost nothing for two weeks is admitted.",
      lead: "What is the key safety step when feeding is started?",
      options: [
        { text: "Start feeding cautiously and monitor and replace phosphate, potassium and magnesium", why: "Correct. Prevents refeeding syndrome." },
        { text: "Start full calorie feeding at once", why: "Risks refeeding syndrome.", errorType: "threshold" },
        { text: "Withhold food until all tests are back", why: "Delays needed nutrition.", errorType: "sequencing" },
        { text: "Give intravenous glucose alone", why: "Glucose drives phosphate into cells and can precipitate refeeding.", errorType: "mechanism" },
        { text: "Start an appetite stimulant only", why: "Does not address risk or need.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Insulin release on refeeding shifts electrolytes into cells. Start low, monitor closely, supplement, and give thiamine.",
      rule: "Refeed slowly, watch phosphate.",
      safetyCritical: true,
    },
  },
  levels: {
    "Hypothalamus balances hunger and satiety signals": { beginner: "The brain balances hunger and fullness" },
    "Inflammatory cytokines suppress appetite": { beginner: "Illness chemicals switch hunger off" },
    "Gut disease makes eating uncomfortable": { beginner: "Eating hurts or fills too fast" },
    "Mood and cognition alter drive to eat": { beginner: "Mood changes the wish to eat" },
    "Hormones, chemistry and medicines shift appetite": { beginner: "Hormones and medicines change hunger" },
    "Weight trend tells the story": { beginner: "Weight shows if it matters" },
    "Anaemia, raised calcium, abnormal TSH or glucose": { beginner: "Blood tests find physical causes" },
    "Malnutrition and cachexia": { beginner: "The body wastes away" },
    "Refeeding syndrome": { beginner: "Danger when feeding restarts" },
  },
  enquiry: {
    opening: "People with cancer can lose muscle even when they manage to eat enough calories.",
    questions: [
      {
        question: "Why does feeding not reverse cancer cachexia the way it reverses simple starvation?",
        status: "emerging",
        answer: {
          beginner: "In cancer the body is told to break down muscle, so extra food alone cannot rebuild it.",
          student: "Cytokines and tumour factors drive muscle protein breakdown and fat loss while blunting appetite; in starvation the body spares protein and recovers with food.",
          advanced: "Systemic inflammation, insulin resistance and activation of muscle proteolytic pathways appear central; trials of single drugs targeting appetite or inflammation have had limited effect, and multimodal approaches are being tested.",
        },
        discriminate: "Measure muscle mass and inflammatory markers in matched patients given the same nutrition with and without anti-inflammatory treatment.",
        limits: "Cachexia definitions differ and patients are heterogeneous.",
        claims: ["GIP-APP-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-APP-010", text: "Hypothalamic regulation of appetite (ghrelin, leptin, insulin, gut peptides, NPY/AgRP and POMC neurones); cytokine-mediated anorexia and cancer cachexia; gastrointestinal, psychological, endocrine, metabolic and drug causes of reduced and increased appetite; malnutrition and refeeding syndrome physiology. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-APP-001", text: "NICE NG12 (read 2026-12-19): unexplained appetite loss is a symptom of several cancers (lung, oesophageal, stomach, colorectal, pancreatic, bladder, renal); assess for additional symptoms and signs, and offer urgent investigation, a suspected cancer pathway referral or a non-specific symptoms pathway referral. At 40 and over, appetite loss counts towards an urgent chest X-ray for lung cancer (with one other symptom, or alone if they have ever smoked).", source: "nice-ng12", locator: "Recommendations 1.13.3, 1.1.2", review: "unreviewed" },
    { id: "GIP-APP-020", text: "History with collateral, medicine review, serial weight and nutritional screening (for example MUST); initial bloods FBC, ferritin, U&E, LFT, calcium, CRP, TSH, glucose and HbA1c; targeted chest X-ray, HIV, coeliac serology and mood screening; endoscopy or CT and urgent suspected-cancer referral for red flags; dietetic support; cautious refeeding with electrolyte monitoring and thiamine; eating disorder referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
