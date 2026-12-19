import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hypoglycaemia in people with and without diabetes. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; thresholds, treatment steps and driving advice have not been checked
 * against guidance.
 */
export const hypoglycaemia: TopicPage = {
  slug: "hypoglycaemia",
  vignette: {
    text:
      "A 24-year-old man with type 1 diabetes is found by his flatmate at 2 a.m., sweating heavily, pale and talking nonsense. He had played five-a-side football that evening, then gone to the pub and drunk four pints, and took his usual bedtime insulin without eating supper. He pushes his flatmate away and cannot follow instructions. He then becomes unrousable.",
    question: "What is the single most useful bedside test, and why did this happen hours after the exercise and the alcohol?",
    reveal:
      "Severe hypoglycaemia. A capillary glucose will be very low. Exercise made his muscles more sensitive to insulin for many hours, alcohol stopped his liver making new glucose, and he took insulin without food. Because he cannot swallow safely he needs intramuscular glucagon or intravenous glucose, not anything by mouth, followed by long-acting carbohydrate once awake and a review of what led to the episode.",
  },
  summary: {
    beginner:
      "The brain runs almost entirely on sugar from the blood. If blood sugar falls too low, usually because of insulin or certain diabetes tablets, the body sounds an alarm with sweating, shaking and hunger. If nothing is done the brain runs short: confusion, odd behaviour, fits and unconsciousness. Fast sugar by mouth treats it; if the person cannot swallow, an injection is needed.",
    student:
      "In people treated for diabetes, hypoglycaemia is a blood glucose below 4.0 mmol/L. Causes are insulin or sulfonylurea in excess of need: missed or late meals, exercise, alcohol, dose errors, weight loss and declining renal function. Autonomic symptoms (sweating, tremor, palpitations, hunger) come first, then neuroglycopenic ones (confusion, drowsiness, slurred speech, seizures, coma). If conscious and able to swallow, give 15 to 20 g of fast-acting carbohydrate and recheck after 10 to 15 minutes; if not, give intramuscular glucagon 1 mg or intravenous glucose. Follow with long-acting carbohydrate and find the cause. In people without diabetes, confirm Whipple's triad, then measure insulin and C-peptide during an episode.",
    advanced:
      "Repeated hypoglycaemia lowers the glucose level at which adrenaline is released, so warning symptoms arrive after cognition is already impaired (impaired awareness of hypoglycaemia); strict avoidance of low glucose for some weeks can restore warning. In type 1 diabetes the glucagon response to hypoglycaemia is lost within a few years of diagnosis. Glucagon depends on liver glycogen, so it works poorly after prolonged fasting, in alcohol excess and in liver disease, and sulfonylurea-induced hypoglycaemia can recur for many hours.",
  },
  normal: {
    beginner: "Between meals the liver releases stored sugar to keep the blood level steady. If the level starts to drop, the body stops making insulin and releases hormones that push sugar back up.",
    student:
      "As glucose falls, insulin secretion stops first, then glucagon and adrenaline rise to increase glycogenolysis and gluconeogenesis, followed more slowly by cortisol and growth hormone. Adrenaline also produces the warning symptoms.",
    advanced: "The brain cannot store glucose or use fatty acids, and adapts to ketones only over days. Neurones in the hypothalamus sense glucose and trigger the autonomic response.",
  },
  keyPoints: [
    "Below 4.0 mmol/L in treated diabetes is hypoglycaemia: 'four is the floor'.",
    "Any confused, drowsy or fitting patient needs a capillary glucose at once.",
    "Can swallow: 15 to 20 g fast-acting carbohydrate, recheck in 10 to 15 minutes.",
    "Cannot swallow: intramuscular glucagon 1 mg or intravenous glucose. Nothing by mouth.",
    "Sulfonylurea hypoglycaemia recurs: admit and monitor.",
  ],
  mechanism: [
    {
      id: "mismatch",
      kind: "trigger",
      label: "Insulin or sulfonylurea exceeds need",
      why: {
        beginner: "Too much medicine for the food eaten: a missed meal, extra exercise, alcohol or a dose mistake.",
        student: "Missed or delayed carbohydrate, exercise, alcohol, dosing or injection-site errors, weight loss, and reduced clearance of insulin and sulfonylureas in kidney disease.",
      },
      claims: ["EN-HGLY-010"],
    },
    {
      id: "insulin",
      kind: "process",
      label: "Insulin stays high as glucose falls",
      from: [{ id: "mismatch", verb: "means that", type: "causes" }],
      predict: "In a healthy person insulin secretion stops when glucose drops. What is different about injected insulin?",
      why: {
        beginner: "Injected insulin cannot be switched off, so it keeps pushing sugar into cells and stops the liver releasing more.",
        student: "Exogenous or sulfonylurea-driven insulin is not suppressed by falling glucose; it continues to drive uptake and to inhibit hepatic glucose output.",
      },
      claims: ["EN-HGLY-010"],
    },
    {
      id: "low",
      kind: "lab",
      label: "Blood glucose below 4.0 mmol/L",
      from: [{ id: "insulin", verb: "drives glucose down, measured as", type: "reveals" }],
      why: {
        beginner: "A finger-prick test shows a low sugar. This takes seconds and should be done on anyone who is confused or drowsy.",
        student: "Capillary glucose is the immediate test; a laboratory sample confirms when the cause is uncertain. Brain function is impaired at around 3 mmol/L and below.",
      },
      claims: ["EN-HGLY-010"],
    },
    {
      id: "counter",
      kind: "compensation",
      label: "Glucagon and adrenaline released",
      from: [{ id: "low", verb: "triggers", type: "compensates" }],
      why: {
        beginner: "The body's emergency hormones tell the liver to release stored sugar.",
        student: "Glucagon and adrenaline stimulate glycogenolysis and gluconeogenesis. In long-standing type 1 diabetes the glucagon response fails, leaving adrenaline as the main defence.",
      },
      claims: ["EN-HGLY-010"],
    },
    {
      id: "autonomic",
      kind: "symptom",
      label: "Sweating, tremor, palpitations, hunger",
      from: [{ id: "counter", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "The adrenaline surge is the warning: shaky, sweaty, hungry and anxious.",
        student: "Autonomic symptoms prompt the person to eat. They are blunted by repeated hypoglycaemia and long diabetes duration, and tremor and palpitations are masked by beta-blockers.",
      },
      claims: ["EN-HGLY-010"],
    },
    {
      id: "neuro",
      kind: "symptom",
      label: "Confusion, slurred speech, odd behaviour, drowsiness",
      from: [{ id: "low", verb: "starves the brain of fuel, causing", type: "causes" }],
      why: {
        beginner: "The brain is short of sugar. The person may seem drunk, irritable or vacant.",
        student: "Neuroglycopenia: poor concentration, incoordination, aggression, visual disturbance and focal deficits that can mimic stroke or intoxication.",
      },
      claims: ["EN-HGLY-010"],
    },
    {
      id: "severe",
      kind: "complication",
      label: "Seizure, coma, injury, arrhythmia",
      from: [{ id: "neuro", verb: "if untreated progresses to", type: "risk" }],
      why: {
        beginner: "A very low sugar can cause a fit or unconsciousness, and accidents while driving or at height.",
        student: "Severe hypoglycaemia is an episode needing another person's help. Prolonged episodes risk permanent neurological injury; adrenaline and QT prolongation may provoke arrhythmia.",
      },
      claims: ["EN-HGLY-010"],
    },
    {
      id: "unaware",
      kind: "complication",
      label: "Impaired awareness of hypoglycaemia",
      from: [{ id: "low", verb: "when repeated resets the alarm, causing", type: "worsens" }],
      why: {
        beginner: "After repeated low sugars the alarm goes off later and later, until confusion arrives before any warning.",
        student: "Antecedent hypoglycaemia lowers the glycaemic threshold for the adrenaline response, so neuroglycopenia precedes symptoms. The risk of severe episodes rises several-fold.",
      },
      claims: ["EN-HGLY-010"],
    },
  ],
  mindMap: [
    { label: "Causes in diabetes", items: ["Missed or late meal", "Exercise", "Alcohol", "Insulin dose or site error", "Sulfonylureas", "Kidney disease", "Weight loss"] },
    { label: "Causes without diabetes", items: ["Alcohol", "Sepsis or critical illness", "Liver failure", "Adrenal insufficiency", "Insulinoma", "After bariatric surgery", "Factitious insulin or sulfonylurea"] },
    { label: "Autonomic symptoms", items: ["Sweating", "Tremor", "Palpitations", "Hunger", "Anxiety"] },
    { label: "Neuroglycopenic symptoms", items: ["Confusion", "Slurred speech", "Drowsiness", "Seizures", "Coma"] },
    { label: "Treatment", items: ["Fast-acting carbohydrate by mouth", "Glucose gel", "Intramuscular glucagon", "Intravenous glucose", "Long-acting carbohydrate afterwards"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sweating, shaking, palpitations, hunger, anxiety", node: "autonomic", presents: ["palpitations", "tremor", "feeling-anxious"] },
      { text: "Confusion, poor concentration, irritability or aggression", node: "neuro", presents: ["confusion-acute-and-chronic", "behaviour-personality-change"] },
      { text: "Night sweats, nightmares or a morning headache after nocturnal episodes", node: "low", presents: ["night-sweats", "headache"] },
      { text: "No warning at all before confusion", node: "unaware" },
    ],
    signs: [
      { text: "Pallor, sweating, tachycardia", node: "autonomic", presents: ["pallor-of-the-skin-and-conjunctiva"] },
      { text: "Slurred speech, unsteadiness or focal weakness that resolves with glucose", node: "neuro", presents: ["unsteadiness"] },
      { text: "Seizure or reduced conscious level", node: "severe", presents: ["fits-seizures", "decreased-loss-of-consciousness"] },
    ],
    labs: [
      { text: "Capillary glucose below 4.0 mmol/L", node: "low" },
      { text: "In people without diabetes: laboratory glucose, insulin and C-peptide taken during an episode", node: "insulin" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Capillary blood glucose",
        shows: {
          beginner: "Whether the sugar is low. It should be checked in anyone who is confused, drowsy, fitting or 'drunk'.",
          student: "Confirms hypoglycaemia within seconds. Do not delay treatment for a laboratory sample when the person is known to have treated diabetes.",
        },
        node: "low",
        claims: ["EN-HGLY-020"],
      },
      { test: "Review of the cause: food, exercise, alcohol, doses and injection sites, new medicines, renal function", shows: "Why it happened and how to prevent the next episode.", node: "mismatch", claims: ["EN-HGLY-001"] },
    ],
    confirmatory: [
      { test: "In people without diabetes: Whipple's triad (symptoms, a low laboratory glucose, relief when glucose is corrected)", shows: "That the symptoms are truly caused by hypoglycaemia before a cause is pursued.", node: "low", claims: ["EN-HGLY-020"] },
      { test: "Insulin, C-peptide and a sulfonylurea screen taken while glucose is low", shows: "High insulin with low C-peptide means injected insulin; both high means an insulinoma or a sulfonylurea; both low points to alcohol, liver or adrenal disease or critical illness.", node: "insulin", claims: ["EN-HGLY-020"] },
    ],
    definitive: [
      { test: "Supervised prolonged fast with paired samples, then imaging to localise an insulinoma", shows: "Reproduces fasting hypoglycaemia under observation when spontaneous episodes cannot be captured.", node: "insulin", claims: ["EN-HGLY-020"] },
      { test: "Morning cortisol or short Synacthen test when adrenal insufficiency is possible", shows: "Cortisol deficiency as a cause of recurrent or unexplained hypoglycaemia.", node: "counter", claims: ["EN-HGLY-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Conscious and able to swallow: 15 to 20 g of fast-acting carbohydrate (glucose tablets, a sugary drink or fruit juice); recheck after 10 to 15 minutes and repeat if still below 4.0 mmol/L", claims: ["EN-HGLY-020"] },
      { action: "Unconscious, fitting or unable to swallow safely: nothing by mouth; intramuscular glucagon 1 mg or intravenous glucose (10% or 20%) through a large vein, with airway care", claims: ["EN-HGLY-001", "EN-HGLY-020"] },
    ],
    firstLine: [
      { action: "Once glucose is above 4.0 mmol/L and the person is alert, give long-acting carbohydrate such as bread, biscuits or the next meal", claims: ["EN-HGLY-020"] },
      { action: "Do not omit the next insulin dose in type 1 diabetes; review the dose instead", claims: ["EN-HGLY-020"] },
    ],
    definitive: [
      { action: "Find and correct the cause: education on carbohydrate, exercise and alcohol, dose adjustment, injection technique, review of sulfonylureas and renal function", claims: ["EN-HGLY-001"] },
      { action: "Driving advice: check glucose before and during journeys, do not drive below 5 mmol/L, stop and treat if low and wait until fully recovered; severe episodes may need to be reported to the DVLA", claims: ["EN-HGLY-020"] },
    ],
    escalation: [
      { action: "Sulfonylurea or long-acting insulin overdose, or no recovery after treatment: admit for prolonged monitoring and a glucose infusion", claims: ["EN-HGLY-020"] },
      { action: "Recurrent severe episodes or impaired awareness: specialist diabetes review, structured education, continuous glucose monitoring with alarms, and a glucagon kit for family", claims: ["EN-HGLY-001", "EN-HGLY-020"] },
    ],
  },
  reasoning: [
    { answer: "Falling glucose switches off insulin and releases glucagon and adrenaline, protecting the brain's fuel supply." },
    { answer: "Injected insulin or a sulfonylurea cannot be switched off, so glucose keeps falling." },
    { answer: "An adrenaline alarm first, then failing brain function, then seizure and coma." },
    { answer: "Sweaty, shaky and hungry, then confused, slurred or aggressive; sometimes simply found unconscious." },
    { answer: "Alcohol intoxication, stroke, seizure disorder, head injury, sepsis, and in the well non-diabetic person anxiety." },
    { answer: "Reduced consciousness, seizure, inability to swallow, sulfonylurea as the cause, and episodes without warning." },
    { answer: "Raise glucose quickly by the safest route, then sustain it with long-acting carbohydrate and remove the cause." },
    { answer: "If the person cannot swallow safely the route changes to injection; if the cause is long-acting, they are admitted." },
  ],
  twist: {
    change: "The patient is instead an 82-year-old woman taking gliclazide who has had vomiting for two days and whose kidney function has declined. She wakes fully after intravenous glucose.",
    consequence: "She should not go home. A sulfonylurea goes on stimulating insulin release for many hours, longer with reduced renal clearance, so hypoglycaemia is likely to recur. She needs admission, regular glucose checks and often a glucose infusion, and her diabetes treatment should be changed.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with long-standing type 1 diabetes and frequent low readings may become confused without any warning symptoms.",
      prompt: "What produces the warning, and what has happened to it?",
      keyPoints: ["Warning symptoms come from adrenaline release", "Repeated hypoglycaemia lowers the glucose threshold for that release", "Glucagon response is already lost in type 1 diabetes", "Neuroglycopenia now comes first", "Avoiding low glucose can restore awareness"],
      model: "Warning symptoms are produced by the autonomic response, chiefly adrenaline. Each episode of hypoglycaemia lowers the glucose level at which that response is triggered, until it lies below the level at which brain function fails. With the glucagon response already lost, the person becomes confused before feeling anything. Strictly avoiding hypoglycaemia for several weeks can reset the threshold.",
      rule: "Hypos beget hypos: each one mutes the alarm.",
    },
    q2: {
      kind: "recognition",
      stem: "A man is brought in by police after being found staggering and aggressive outside a shop. He smells faintly of alcohol, is drenched in sweat and has an insulin pen in his pocket.",
      prompt: "What must be done before anything else?",
      keyPoints: ["Apparent intoxication", "Sweating", "Evidence of insulin treatment", "Capillary glucose immediately"],
      model: "Check a capillary glucose immediately. Hypoglycaemia mimics drunkenness, and alcohol itself makes hypoglycaemia more likely. If low, treat at once by the route that is safe for his conscious level.",
      answerLabel: "Hypoglycaemia until proved otherwise",
      rule: "Confused or 'drunk': check the glucose.",
    },
    q3: {
      kind: "management",
      stem: "A 30-year-old woman with type 1 diabetes on a medical ward is unresponsive with a capillary glucose of 1.6 mmol/L. She has no intravenous access and attempts to cannulate are failing.",
      lead: "What is the most appropriate immediate treatment?",
      options: [
        { text: "Intramuscular glucagon 1 mg", why: "Correct. It needs no venous access and mobilises liver glycogen within minutes." },
        { text: "Glucose gel squeezed between the teeth and gums", why: "Unsafe in an unresponsive person because of the risk of aspiration.", errorType: "application" },
        { text: "A sugary drink by mouth", why: "She cannot swallow safely.", errorType: "application" },
        { text: "Subcutaneous rapid-acting insulin", why: "Would lower glucose further.", errorType: "mechanism" },
        { text: "Wait for the laboratory glucose result", why: "Treatment must not be delayed.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Without venous access, intramuscular glucagon is the treatment for severe hypoglycaemia. Continue to seek access for intravenous glucose if she does not respond within about ten minutes.",
      rule: "Cannot swallow, no line: glucagon into muscle.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A 40-year-old nurse without diabetes has had three episodes of confusion with laboratory glucose below 2.5 mmol/L, each relieved by glucose. During the last episode insulin was very high and C-peptide was undetectable.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Administration of exogenous insulin", why: "Correct. Injected insulin contains no C-peptide and suppresses the body's own secretion." },
        { text: "Insulinoma", why: "Endogenous insulin is released with C-peptide, so both would be high.", errorType: "discrimination" },
        { text: "Sulfonylurea ingestion", why: "Stimulates the pancreas, so C-peptide would be high.", errorType: "mechanism" },
        { text: "Adrenal insufficiency", why: "Insulin would be appropriately suppressed.", errorType: "reading" },
        { text: "Alcohol excess", why: "Insulin would be low.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "C-peptide is released in equal amounts with endogenous insulin. High insulin with absent C-peptide means the insulin came from outside the body; this needs sensitive handling and safeguarding thought.",
      rule: "Insulin high, C-peptide low: it was injected.",
    },
    q5: {
      kind: "discrimination",
      stem: "A man with alcohol dependence and poor nutrition is found unconscious with a glucose of 1.9 mmol/L. He is given intramuscular glucagon with little response.",
      lead: "Why was glucagon ineffective?",
      options: [
        { text: "His liver glycogen stores are depleted", why: "Correct. Glucagon acts by releasing glucose from glycogen, and alcohol also blocks gluconeogenesis." },
        { text: "Glucagon is destroyed by alcohol in the blood", why: "There is no such interaction.", errorType: "guessing" },
        { text: "He has become resistant to insulin", why: "Insulin resistance would raise glucose, not prevent glucagon acting.", errorType: "mechanism" },
        { text: "The dose given is only effective in children", why: "The standard adult dose was used.", errorType: "threshold" },
        { text: "Glucagon only works by mouth", why: "It is given by injection.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Glucagon needs glycogen to work. In malnutrition, alcohol excess, liver disease and prolonged fasting, intravenous glucose is required, and thiamine is given in alcohol dependence.",
      rule: "No glycogen, no response to glucagon: give glucose.",
    },
  },
  levels: {
    "Insulin or sulfonylurea exceeds need": { beginner: "Too much diabetes medicine for the food eaten" },
    "Insulin stays high as glucose falls": { beginner: "Insulin keeps working" },
    "Blood glucose below 4.0 mmol/L": { beginner: "Low sugar on a finger-prick test" },
    "Glucagon and adrenaline released": { beginner: "Emergency hormones fire" },
    "Sweating, tremor, palpitations, hunger": { beginner: "Sweaty, shaky and hungry" },
    "Confusion, slurred speech, odd behaviour, drowsiness": { beginner: "Muddled, as if drunk" },
    "Seizure, coma, injury, arrhythmia": { beginner: "Fits and unconsciousness" },
    "Impaired awareness of hypoglycaemia": { beginner: "The warning signs fade" },
  },
  enquiry: {
    opening: "The body's alarm for low glucose can be trained out of existence by low glucose itself.",
    questions: [
      {
        question: "Why does one episode of hypoglycaemia make the next more likely and harder to notice?",
        status: "emerging",
        answer: {
          beginner: "After a low sugar the brain seems to get used to it and waits for an even lower level before sounding the alarm. Avoiding low sugars for a few weeks brings the alarm back.",
          student: "Recent hypoglycaemia reduces the adrenaline and symptom responses to a later episode, a phenomenon called hypoglycaemia-associated autonomic failure. Sleep and prior exercise have a similar effect. Scrupulous avoidance of hypoglycaemia restores awareness in many people.",
          advanced: "Proposed mechanisms include increased brain glucose transport, use of alternative fuels such as lactate, and altered hypothalamic glucose sensing, none of which is established as the single explanation. Continuous glucose monitoring reduces time spent low but does not by itself restore the physiological response in everyone.",
        },
        discriminate: "Measuring adrenaline and symptom scores during controlled lowering of glucose, before and after a period of strict avoidance, shows whether the threshold has shifted.",
        limits: "Most mechanistic data come from small clamp studies and animal models.",
        claims: ["EN-HGLY-010"],
      },
    ],
  },
  sources: [S.ng17, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-HGLY-010", text: "Glucose counter-regulation, why exogenous insulin and sulfonylureas cause hypoglycaemia, the effects of exercise and alcohol, autonomic and neuroglycopenic symptoms, severe hypoglycaemia and its consequences, loss of the glucagon response in type 1 diabetes, impaired awareness, dependence of glucagon on liver glycogen, and the meaning of insulin and C-peptide patterns. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-HGLY-001", text: "NICE NG17 (type 1 diabetes in adults): assess hypoglycaemia awareness at each annual review with the Gold or Clarke score; impaired awareness of glucose below 3 mmol/L carries a much higher risk of severe hypoglycaemia. For impaired awareness: structured education in flexible basal-bolus insulin therapy, then extra hypoglycaemia education; do not relax glucose targets; review regimens and offer an insulin pump or real-time continuous glucose monitoring; refer to a specialist centre if severe episodes recur. A fast-acting glucose is needed if the person can swallow. With reduced consciousness: intramuscular glucagon by a trained family member or friend (or intravenous glucose by skilled professionals), check at 10 minutes and give intravenous glucose if not improving, then oral carbohydrate when safe, with observation for relapse. If hypoglycaemia becomes problematic, review the insulin regimen, meals, activity and alcohol, injection technique and sites, organic causes such as gastroparesis, insulin sensitivity (renin-angiotensin drugs, renal failure), mental health and self-management skills.", source: "nice-ng17", locator: "Recommendations 1.9.1 to 1.9.16", review: "unreviewed" },
    { id: "EN-HGLY-020", text: "The 4.0 mmol/L threshold; capillary glucose testing; 15 to 20 g fast-acting carbohydrate with recheck at 10 to 15 minutes; glucagon dose; long-acting carbohydrate afterwards; not omitting insulin; admission for sulfonylurea-related episodes; investigation of hypoglycaemia without diabetes; driving advice. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
