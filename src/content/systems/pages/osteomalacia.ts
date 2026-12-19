import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Osteomalacia (adults), with a note on rickets in children. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 * Osteoporosis and fragility fractures have their own page.
 */
export const osteomalacia: TopicPage = {
  slug: "osteomalacia",
  vignette: {
    text:
      "A 38-year-old woman who rarely goes outdoors and covers her skin when she does has had aching in her hips, ribs and thighs for several months. She now finds it hard to climb stairs and to get up from a low chair, and walks with a waddle. Her bloods show a low-normal calcium, low phosphate and a raised alkaline phosphatase.",
    question: "Why do her bones ache and her thigh muscles feel weak, and what do the blood results tell you?",
    reveal:
      "Osteomalacia from vitamin D deficiency. Without enough vitamin D she absorbs too little calcium and phosphate, parathyroid hormone rises, and new bone matrix is laid down but not mineralised, so the bones are soft and painful. Low vitamin D also weakens proximal muscles. Raised alkaline phosphatase reflects busy osteoblasts. Confirm with a low 25-hydroxyvitamin D and raised parathyroid hormone, then replace vitamin D and ensure adequate calcium.",
  },
  summary: {
    beginner:
      "Osteomalacia means soft bones. The body makes the frame of new bone but cannot harden it with minerals, usually because of too little vitamin D. Bones ache, muscles at the hips and shoulders get weak, and bones can crack. In children the same problem is called rickets and bends growing bones. Vitamin D treatment usually cures it.",
    student:
      "Osteomalacia is defective mineralisation of osteoid in mature bone; rickets is the same process at open growth plates. Most common cause in the UK: vitamin D deficiency (little sun exposure, covered or darker skin, housebound or institutionalised, poor diet, obesity). Other causes: malabsorption (coeliac disease, bariatric surgery, pancreatic insufficiency), chronic kidney disease (impaired 1-alpha-hydroxylation), liver disease, enzyme-inducing anticonvulsants, and phosphate wasting (X-linked hypophosphataemia, tumour-induced osteomalacia from FGF23). Features: diffuse bone pain and tenderness, proximal myopathy with waddling gait, fractures and pseudofractures (Looser zones). Bloods: low or low-normal calcium, low phosphate, raised alkaline phosphatase, raised parathyroid hormone (secondary hyperparathyroidism), low 25-hydroxyvitamin D. Treat with vitamin D (colecalciferol) replacement and adequate calcium; use active vitamin D (alfacalcidol or calcitriol) in severe kidney disease; treat the underlying cause.",
    advanced:
      "In vitamin D deficiency secondary hyperparathyroidism maintains serum calcium at the cost of phosphate (renal wasting) and bone, so calcium can be normal while phosphate is low; the low calcium-phosphate product, not calcium alone, prevents mineralisation. Hypophosphataemic forms have normal or only mildly abnormal vitamin D and PTH but inappropriately high renal phosphate loss driven by FGF23; giving vitamin D alone does not correct them. Starting a bisphosphonate in unrecognised osteomalacia can provoke symptomatic hypocalcaemia.",
  },
  normal: {
    beginner: "Vitamin D, made in skin in sunlight and found in some foods, helps the gut absorb calcium and phosphate, the minerals that harden bone.",
    student:
      "Vitamin D3 is made in skin, hydroxylated in the liver to 25-hydroxyvitamin D (the storage form measured in blood) and in the kidney to 1,25-dihydroxyvitamin D (calcitriol), which raises gut absorption of calcium and phosphate. Osteoblasts lay down osteoid that mineralises when calcium and phosphate are sufficient.",
    advanced: "Renal 1-alpha-hydroxylase is stimulated by PTH and low phosphate and inhibited by FGF23, which also promotes renal phosphate excretion.",
  },
  keyPoints: [
    "Osteomalacia: soft bone from defective mineralisation; rickets in children.",
    "Bone pain, proximal myopathy and waddling gait.",
    "Low calcium and phosphate, raised alkaline phosphatase and PTH, low vitamin D.",
    "Looser zones (pseudofractures) on X-ray.",
    "Replace vitamin D and calcium; correct before any bisphosphonate.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Low vitamin D or phosphate",
      why: {
        beginner: "Too little sunshine or vitamin D in food, a gut that cannot absorb it, or kidneys that cannot activate it.",
        student: "Deficient intake or skin synthesis, malabsorption, liver or kidney disease, enzyme-inducing drugs, renal phosphate wasting.",
      },
      claims: ["MSK-OMAL-010"],
    },
    {
      id: "absorb",
      kind: "process",
      label: "Less calcium and phosphate absorbed",
      from: [{ id: "cause", verb: "reduces gut absorption, so", type: "causes" }],
      why: {
        beginner: "The gut takes up less of the bone minerals.",
        student: "Low calcitriol cuts intestinal calcium and phosphate absorption.",
      },
      claims: ["MSK-OMAL-010"],
    },
    {
      id: "pth",
      kind: "compensation",
      label: "Secondary hyperparathyroidism",
      from: [{ id: "absorb", verb: "lowers calcium, triggering", type: "compensates" }],
      predict: "If PTH rises to protect blood calcium, what happens to blood phosphate?",
      why: {
        beginner: "A gland in the neck raises a hormone to pull calcium out of bone and keep blood calcium up.",
        student: "PTH mobilises bone calcium and increases renal phosphate excretion, so calcium is defended but phosphate falls further.",
      },
      claims: ["MSK-OMAL-010"],
    },
    {
      id: "osteoid",
      kind: "process",
      label: "Unmineralised osteoid accumulates",
      from: [
        { id: "absorb", verb: "starves new bone of mineral, so", type: "causes" },
        { id: "pth", verb: "lowers phosphate further, so", type: "worsens" },
      ],
      why: {
        beginner: "The bone frame is built but stays soft.",
        student: "A low calcium-phosphate product prevents mineralisation; thick osteoid seams form and bone becomes soft and weak.",
      },
      claims: ["MSK-OMAL-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Bone pain and tenderness",
      from: [{ id: "osteoid", verb: "causes", type: "causes" }],
      why: {
        beginner: "Bones ache all over, especially the hips, back, ribs and legs, and are sore to press.",
        student: "Diffuse bone pain and tenderness, often mistaken for fibromyalgia or arthritis.",
      },
      claims: ["MSK-OMAL-010"],
    },
    {
      id: "myopathy",
      kind: "sign",
      label: "Proximal myopathy and waddling gait",
      from: [{ id: "cause", verb: "also weakens muscle, causing", type: "causes" }],
      why: "Vitamin D deficiency and low phosphate impair muscle function; difficulty rising from a chair or climbing stairs.",
      claims: ["MSK-OMAL-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Low phosphate and calcium, raised ALP and PTH",
      from: [{ id: "pth", verb: "is shown by", type: "reveals" }],
      why: "Low 25-hydroxyvitamin D; raised alkaline phosphatase from osteoblast activity; raised PTH.",
      claims: ["MSK-OMAL-020"],
    },
    {
      id: "fracture",
      kind: "complication",
      label: "Looser zones and fractures",
      from: [{ id: "osteoid", verb: "weakens bone, leading to", type: "risk" }],
      why: "Pseudofractures (Looser zones) at the femoral neck, pubic rami, ribs and scapula; true fractures; bone deformity and bowing in children (rickets).",
      claims: ["MSK-OMAL-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Low sunlight exposure", "Dietary lack", "Malabsorption", "Chronic kidney disease", "Liver disease", "Anticonvulsants", "Phosphate wasting"] },
    { label: "At risk", items: ["Darker skin", "Covered skin", "Housebound or care home", "Pregnancy and breastfeeding", "Obesity", "After bariatric surgery"] },
    { label: "Features", items: ["Bone pain", "Bone tenderness", "Proximal myopathy", "Waddling gait", "Fractures", "Looser zones"] },
    { label: "Bloods", items: ["Low or normal calcium", "Low phosphate", "High alkaline phosphatase", "High PTH", "Low 25-hydroxyvitamin D"] },
    { label: "Rickets", items: ["Bowed legs", "Widened wrists", "Rickety rosary", "Delayed walking", "Hypocalcaemic seizures"] },
  ],
  presentation: {
    symptoms: [
      { text: "Diffuse bone aching, often in hips, back and ribs", node: "pain", presents: ["bone-pain", "back-pain"], claims: ["MSK-OMAL-010"] },
      { text: "Difficulty climbing stairs or rising from a chair", node: "myopathy", presents: ["limb-weakness", "neuromuscular-weakness"] },
      { text: "Tiredness and muscle aches", node: "myopathy", presents: ["fatigue", "muscle-pain-myalgia"] },
      { text: "Child with bowed legs or delayed walking", node: "fracture", presents: ["musculoskeletal-deformities", "limping-child"] },
    ],
    signs: [
      { text: "Bone tenderness on pressure", node: "pain" },
      { text: "Waddling gait, proximal weakness", node: "myopathy", presents: ["abnormal-gait"] },
      { text: "Signs of hypocalcaemia when severe (tingling, carpopedal spasm)", node: "bloods", presents: ["altered-sensation-numbness-and-tingling"] },
    ],
    labs: [
      { text: "Low phosphate, low or normal calcium, raised alkaline phosphatase", node: "bloods", presents: ["electrolyte-abnormalities"], claims: ["MSK-OMAL-020"] },
      { text: "Low 25-hydroxyvitamin D and raised PTH", node: "bloods", claims: ["MSK-OMAL-020"] },
      { text: "Looser zones on X-ray", node: "fracture" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Bone profile (calcium, phosphate, alkaline phosphatase), renal and liver function",
        shows: {
          beginner: "Blood tests for bone minerals and the bone-building enzyme.",
          student: "Low phosphate and raised alkaline phosphatase with low or normal calcium; renal and liver function identify causes.",
        },
        node: "bloods",
        claims: ["MSK-OMAL-020"],
      },
      { test: "25-hydroxyvitamin D and parathyroid hormone", shows: "Low vitamin D with secondary hyperparathyroidism.", node: "bloods", claims: ["MSK-OMAL-001", "MSK-OMAL-020"] },
    ],
    confirmatory: [
      { test: "Coeliac serology, and tests for other causes as indicated (urine phosphate, FGF23)", shows: "Malabsorption and phosphate-wasting disorders.", node: "cause", claims: ["MSK-OMAL-020"] },
      { test: "X-rays of painful sites", shows: "Looser zones, fractures, reduced bone density; rickets changes at growth plates in children.", node: "fracture", claims: ["MSK-OMAL-020"] },
    ],
    definitive: [
      { test: "Bone biopsy with tetracycline labelling (rarely needed)", shows: "Widened osteoid seams and delayed mineralisation confirm the diagnosis when it is unclear.", node: "osteoid", claims: ["MSK-OMAL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Symptomatic hypocalcaemia (tetany, seizures, arrhythmia): treat as an emergency with intravenous calcium and cardiac monitoring", claims: ["MSK-OMAL-020"] },
    ],
    firstLine: [
      { action: "Vitamin D deficiency: colecalciferol loading followed by maintenance, with adequate dietary calcium or a supplement", claims: ["MSK-OMAL-020"] },
      { action: "Check calcium soon after starting loading doses (to reveal primary hyperparathyroidism), then recheck bone profile and alkaline phosphatase over months", claims: ["MSK-OMAL-020"] },
    ],
    definitive: [
      { action: "Treat the cause: gluten-free diet in coeliac disease, review anticonvulsants, advice on sunlight and diet, long-term maintenance in those at risk", claims: ["MSK-OMAL-020"] },
      { action: "Severe chronic kidney disease: active vitamin D (alfacalcidol or calcitriol) under renal supervision", claims: ["MSK-OMAL-020"] },
    ],
    escalation: [
      { action: "Hypophosphataemic or atypical osteomalacia: specialist metabolic bone referral (phosphate, active vitamin D or targeted therapy; search for an FGF23-secreting tumour)", claims: ["MSK-OMAL-020"] },
      { action: "Children with rickets: paediatric management and family screening; vitamin D supplements for at-risk infants and children", claims: ["MSK-OMAL-001", "MSK-OMAL-020"] },
    ],
  },
  reasoning: [
    { answer: "Vitamin D enables calcium and phosphate absorption so that new osteoid can mineralise." },
    { answer: "Low vitamin D or phosphate means osteoid is laid down but not mineralised." },
    { answer: "Soft, painful bones, pseudofractures and fractures, and proximal muscle weakness." },
    { answer: "Diffuse bone pain, tenderness, proximal myopathy and a waddling gait; bowing in children." },
    { answer: "Osteoporosis, polymyalgia rheumatica, myopathy, myeloma, metastases, fibromyalgia, hyperparathyroidism." },
    { answer: "Symptomatic hypocalcaemia, fractures, and in children seizures or severe deformity." },
    { answer: "Replace vitamin D and calcium, treat the cause, and monitor biochemistry." },
    { answer: "Kidney disease, malabsorption, phosphate wasting and planned bisphosphonate treatment change the plan." },
  ],
  twist: {
    change: "A man with long-standing chronic kidney disease has bone pain, low calcium, high phosphate and a very high PTH; 25-hydroxyvitamin D is normal.",
    consequence: "The kidneys cannot make active vitamin D and phosphate is retained: this is CKD-mineral and bone disorder, not simple deficiency. Colecalciferol alone will not help; active vitamin D, phosphate control and renal management are needed.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why phosphate is low in vitamin D deficiency even when calcium is normal.",
      prompt: "Follow parathyroid hormone.",
      keyPoints: ["Less calcium and phosphate absorbed", "Calcium falls slightly", "PTH rises", "PTH releases calcium from bone", "PTH increases renal phosphate excretion", "Calcium normalised, phosphate low"],
      model: "Low vitamin D reduces gut absorption of calcium and phosphate. The fall in calcium raises PTH, which pulls calcium from bone and increases renal phosphate loss. Calcium is restored to near normal but phosphate falls, so the calcium-phosphate product is too low to mineralise osteoid.",
      rule: "PTH defends calcium, sacrifices phosphate.",
    },
    q2: {
      kind: "recognition",
      stem: "A pelvic X-ray in a woman with bone pain shows narrow lucent bands running across the cortex of the pubic rami on both sides, with no displacement.",
      prompt: "What are these and what do they suggest?",
      keyPoints: ["Transverse lucent bands", "Symmetrical", "Pubic rami, femoral neck, ribs", "Looser zones (pseudofractures)", "Osteomalacia"],
      model: "Looser zones, or pseudofractures: bands of unmineralised osteoid typical of osteomalacia.",
      answerLabel: "Looser zones",
      rule: "Symmetrical lucent bands: think osteomalacia.",
    },
    q3: {
      kind: "investigation",
      stem: "Which biochemical pattern fits osteomalacia due to vitamin D deficiency?",
      lead: "Choose one.",
      options: [
        { text: "Low or normal calcium, low phosphate, raised ALP, raised PTH", why: "Correct. Secondary hyperparathyroidism with poor mineralisation." },
        { text: "Normal calcium, phosphate and ALP", why: "Typical of osteoporosis.", errorType: "discrimination" },
        { text: "High calcium, low phosphate, raised PTH", why: "Primary hyperparathyroidism.", errorType: "discrimination" },
        { text: "Normal calcium and phosphate with very high ALP", why: "Typical of Paget disease.", errorType: "discrimination" },
        { text: "Low calcium, high phosphate, low PTH", why: "Hypoparathyroidism.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "PTH rises to defend calcium; phosphate falls; ALP rises with osteoblast activity.",
      rule: "Osteomalacia: low phos, high ALP, high PTH.",
    },
    q4: {
      kind: "management",
      stem: "A woman with osteoporosis on DXA is also found to have low vitamin D and a raised alkaline phosphatase. Alendronic acid is planned.",
      lead: "What should happen first?",
      options: [
        { text: "Replace vitamin D and calcium before starting the bisphosphonate", why: "Correct. A bisphosphonate in untreated deficiency can cause hypocalcaemia." },
        { text: "Start alendronic acid now and add vitamin D later", why: "Risks hypocalcaemia and treats the wrong problem first.", errorType: "sequencing" },
        { text: "Give denosumab instead", why: "Also risks hypocalcaemia if vitamin D is low.", errorType: "knowledge" },
        { text: "Parathyroidectomy", why: "PTH is raised secondarily; it will settle with vitamin D.", errorType: "mechanism" },
        { text: "No treatment; repeat DXA in two years", why: "Untreated osteomalacia worsens.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Correct vitamin D deficiency first; then reassess bone treatment.",
      rule: "Vitamin D before bisphosphonate.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 35-year-old with bone pain has very low phosphate, high urinary phosphate loss, normal calcium and normal 25-hydroxyvitamin D.",
      lead: "Which is most likely?",
      options: [
        { text: "Phosphate-wasting osteomalacia (for example FGF23-driven)", why: "Correct. Renal phosphate loss with normal vitamin D stores." },
        { text: "Nutritional vitamin D deficiency", why: "Vitamin D is normal.", errorType: "reading" },
        { text: "Osteoporosis", why: "Phosphate is normal in osteoporosis.", errorType: "discrimination" },
        { text: "Hypoparathyroidism", why: "Calcium would be low and phosphate high.", errorType: "mechanism" },
        { text: "Paget disease", why: "Phosphate is normal.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Excess FGF23 (genetic or tumour-induced) causes renal phosphate wasting and low calcitriol.",
      rule: "Low phosphate with normal vitamin D: think phosphate wasting.",
    },
  },
  levels: {
    "Low vitamin D or phosphate": { beginner: "Not enough vitamin D" },
    "Less calcium and phosphate absorbed": { beginner: "Fewer bone minerals taken in" },
    "Secondary hyperparathyroidism": { beginner: "A hormone rises to protect blood calcium" },
    "Unmineralised osteoid accumulates": { beginner: "New bone stays soft" },
    "Bone pain and tenderness": { beginner: "Aching, tender bones" },
    "Proximal myopathy and waddling gait": { beginner: "Weak hips and a waddle" },
    "Low phosphate and calcium, raised ALP and PTH": { beginner: "Blood tests show the pattern" },
    "Looser zones and fractures": { beginner: "Cracks in the bones" },
  },
  enquiry: {
    opening: "Vitamin D supplements cure osteomalacia, so many people take them hoping to prevent other diseases too.",
    questions: [
      {
        question: "Does taking vitamin D prevent fractures in people who are not deficient?",
        status: "debated",
        answer: {
          beginner: "It clearly helps people who are short of it, but in people with normal levels it does not seem to prevent many broken bones.",
          student: "Correcting deficiency treats osteomalacia; large trials of supplementation in replete populations have not shown clear fracture reduction, though combined calcium and vitamin D may help in deficient, institutionalised older people.",
          advanced: "Benefit appears to depend on baseline status, dose regimen (very large intermittent doses may increase falls) and co-administration of calcium; trials are heterogeneous.",
        },
        discriminate: "Trials stratified by baseline 25-hydroxyvitamin D measuring fractures and falls.",
        limits: "Many trials enrolled people with adequate vitamin D, diluting any effect.",
        claims: ["MSK-OMAL-010"],
      },
    ],
  },
  sources: [S.ph56, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-OMAL-010", text: "Vitamin D synthesis and activation; calcium and phosphate absorption; secondary hyperparathyroidism and renal phosphate loss; FGF23 and phosphate-wasting disorders; defective osteoid mineralisation; causes and risk groups; bone pain, proximal myopathy, Looser zones and rickets; CKD-mineral and bone disorder; hypocalcaemia with bisphosphonates in deficiency; debate on vitamin D supplementation and fractures. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-OMAL-001", text: "NICE PH56: groups at risk who should take a daily supplement providing the reference nutrient intake are infants and children under 4, pregnant and breastfeeding women (particularly teenagers and young women), people over 65, people with low or no sun exposure (covering the skin, housebound or confined indoors) and people with dark skin (for example of African, African-Caribbean or South Asian family origin). Sunlight in the UK only makes vitamin D from about April to October. Do not routinely test vitamin D status unless there are symptoms of deficiency, a particularly high risk, or a clinical reason such as osteomalacia or a fall.", source: "nice-ph56", locator: "Recommendations 1, 3 and 7", review: "unreviewed" },
    { id: "MSK-OMAL-020", text: "Bone profile, renal and liver function, 25-hydroxyvitamin D and PTH; coeliac serology and phosphate studies for other causes; X-ray for Looser zones; bone biopsy rarely; emergency treatment of symptomatic hypocalcaemia with intravenous calcium; colecalciferol loading then maintenance with adequate calcium; check calcium after starting; treat the cause; active vitamin D in severe CKD; specialist referral for hypophosphataemic forms; paediatric management of rickets and supplementation of at-risk children. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
