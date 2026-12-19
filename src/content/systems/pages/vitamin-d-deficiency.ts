import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Vitamin D deficiency (with osteomalacia and rickets). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching, not checked against NICE or other UK guidance.
 */
export const vitaminDDeficiency: TopicPage = {
  slug: "vitamin-d-deficiency",
  vignette: {
    text:
      "A 34-year-old woman who covers her skin outdoors and rarely goes outside describes aching bones in her hips and lower back for a year, and difficulty climbing stairs and getting up from a chair. She walks with a waddling gait. Pressing on her shins is painful. Her calcium is at the low end of normal, phosphate is low and alkaline phosphatase is raised.",
    question: "Why are her bones sore and her thigh muscles weak, and what pattern do the bloods show?",
    reveal:
      "Vitamin D deficiency causing osteomalacia. Without enough vitamin D, the gut absorbs too little calcium and phosphate; parathyroid hormone rises, holding calcium up at the cost of phosphate and bone. New bone matrix is laid down but not mineralised, so bones become soft and painful, and proximal muscles weaken. Treat with colecalciferol (a loading course then maintenance), check calcium, and advise on sun exposure and long-term supplements.",
  },
  summary: {
    beginner:
      "Vitamin D helps the body take calcium from food to build strong bones. Most comes from sunlight on the skin. People who get little sun, have darker skin or cover up are at risk. Lack of it causes soft, aching bones and weak muscles in adults, and bent legs in children (rickets). It is treated with vitamin D tablets.",
    student:
      "Vitamin D deficiency is diagnosed by a low serum 25-hydroxyvitamin D (25(OH)D). In UK teaching below 25 nmol/L is deficient and 25 to 50 nmol/L may be inadequate for some. Risk: little sun exposure, covered skin, darker skin, older age, care home residents, obesity, pregnancy and breastfeeding, malabsorption, chronic kidney or liver disease and enzyme-inducing drugs. Low vitamin D reduces gut calcium and phosphate absorption, causing secondary hyperparathyroidism: calcium low or normal, phosphate low, alkaline phosphatase (ALP) and parathyroid hormone (PTH) high. Adults develop osteomalacia (bone pain, proximal myopathy, Looser zones); children develop rickets (bowed legs, widened wrists, delayed walking, hypocalcaemic seizures in infants). Treat with colecalciferol, a loading regimen when deficient with symptoms or before a bone-active drug, then maintenance. Check calcium after loading to unmask primary hyperparathyroidism.",
    advanced:
      "Most people with a low 25(OH)D have no symptoms, and benefits of supplementation outside bone health are not established. Measured 25(OH)D varies with season and assay. Kidney 1-alpha-hydroxylation is regulated by PTH and phosphate, so in chronic kidney disease the active form (calcitriol) is low even with adequate 25(OH)D; such patients need active vitamin D analogues, not just colecalciferol.",
  },
  normal: {
    beginner: "Sunlight makes vitamin D in the skin. The liver and kidneys turn it into an active hormone that helps absorb calcium from food.",
    student:
      "UVB converts 7-dehydrocholesterol in the skin to cholecalciferol (D3); diet provides D2 and D3. The liver makes 25(OH)D (the storage form measured in blood) and the kidney makes 1,25-dihydroxyvitamin D (calcitriol), which increases gut calcium and phosphate absorption.",
    advanced: "PTH stimulates renal 1-alpha-hydroxylase; FGF23 and high phosphate suppress it. Calcitriol feeds back to suppress PTH.",
  },
  keyPoints: [
    "Measure serum 25-hydroxyvitamin D; below 25 nmol/L is deficient.",
    "Pattern: calcium low or normal, phosphate low, ALP raised, PTH raised.",
    "Adults: osteomalacia with bone pain and proximal myopathy. Children: rickets.",
    "Treat with colecalciferol: loading then maintenance; check calcium after loading.",
    "At-risk groups: little sun, covered or darker skin, pregnancy, older people, malabsorption.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Little sun, darker or covered skin, poor diet, malabsorption",
      why: {
        beginner: "Not enough sunlight on the skin or not enough vitamin D in food.",
        student: "Also UK latitude in winter, housebound or care home residents, obesity, pregnancy, exclusive breastfeeding without supplement, coeliac disease, chronic liver or kidney disease, enzyme-inducing drugs (phenytoin, carbamazepine, rifampicin).",
      },
      claims: ["GM-VD-010"],
    },
    {
      id: "low",
      kind: "lab",
      label: "Low serum 25-hydroxyvitamin D",
      from: [{ id: "risk", verb: "lowers", type: "causes" }],
      why: {
        beginner: "The blood test shows the body's vitamin D store is low.",
        student: "25(OH)D reflects stores; values vary with season and assay.",
      },
      claims: ["GM-VD-020"],
    },
    {
      id: "absorb",
      kind: "process",
      label: "Less calcium and phosphate absorbed from the gut",
      from: [{ id: "low", verb: "means less calcitriol, so", type: "causes" }],
      why: {
        beginner: "Without vitamin D the gut takes in less calcium from food.",
        student: "Reduced calcitriol lowers active intestinal calcium and phosphate absorption.",
      },
      claims: ["GM-VD-010"],
    },
    {
      id: "pth",
      kind: "compensation",
      label: "PTH rises: calcium held up, phosphate lost",
      from: [{ id: "absorb", verb: "triggers", type: "compensates" }],
      predict: "Calcium is often normal in vitamin D deficiency. What has the body done to keep it there, and at what cost?",
      why: {
        beginner: "A gland in the neck pulls calcium out of bone and makes the kidneys waste phosphate.",
        student: "Secondary hyperparathyroidism mobilises bone calcium and increases renal phosphate excretion: calcium low-normal, phosphate low, PTH high.",
      },
      claims: ["GM-VD-010"],
    },
    {
      id: "osteoid",
      kind: "process",
      label: "Bone matrix not mineralised (osteomalacia, rickets)",
      from: [{ id: "pth", verb: "with low phosphate leaves", type: "causes" }],
      why: {
        beginner: "New bone is made but not hardened, so it stays soft.",
        student: "Low calcium-phosphate product prevents mineralisation of osteoid; in children the growth plates are also affected (rickets). Osteoblast activity raises ALP.",
      },
      claims: ["GM-VD-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Bone pain, tenderness and proximal muscle weakness",
      from: [{ id: "osteoid", verb: "causes", type: "causes" }],
      why: {
        beginner: "Aching bones, especially hips, back and legs, and weak thigh muscles.",
        student: "Diffuse bone pain and tenderness, proximal myopathy with waddling gait and difficulty rising from a chair; often misread as fibromyalgia or depression.",
      },
      claims: ["GM-VD-001"],
    },
    {
      id: "rickets",
      kind: "sign",
      label: "Children: bowed legs, widened wrists, delayed walking",
      from: [{ id: "osteoid", verb: "in growing bone shows as", type: "causes" }],
      why: {
        beginner: "Soft bones in children bend under weight.",
        student: "Genu varum or valgum, wrist widening, rachitic rosary at costochondral junctions, frontal bossing, delayed fontanelle closure, delayed dentition and faltering growth.",
      },
      claims: ["GM-VD-001"],
    },
    {
      id: "complications",
      kind: "complication",
      label: "Fractures, hypocalcaemic seizures, tetany",
      from: [
        { id: "osteoid", verb: "weakens bone, leading to", type: "risk" },
        { id: "absorb", verb: "if severe, causes", type: "risk" },
      ],
      why: {
        beginner: "Weak bones break easily; very low calcium can cause cramps or fits, especially in babies.",
        student: "Pseudofractures (Looser zones) and fragility fractures; hypocalcaemia with tetany, seizures, laryngospasm and cardiomyopathy in infants.",
      },
      claims: ["GM-VD-010"],
    },
  ],
  mindMap: [
    { label: "Risk groups", items: ["Little sun exposure", "Darker skin", "Covered skin", "Older and housebound", "Pregnancy and breastfeeding", "Obesity", "Malabsorption", "CKD and liver disease", "Enzyme-inducing drugs"] },
    { label: "Bloods", items: ["Low 25(OH)D", "Calcium low or normal", "Low phosphate", "Raised ALP", "Raised PTH"] },
    { label: "Adults", items: ["Bone pain", "Proximal myopathy", "Waddling gait", "Looser zones"] },
    { label: "Children", items: ["Bowed legs", "Widened wrists", "Rachitic rosary", "Delayed walking", "Hypocalcaemic seizures"] },
    { label: "Treatment", items: ["Colecalciferol loading", "Maintenance", "Check calcium", "Sun and diet advice", "Active analogues in CKD"] },
  ],
  presentation: {
    symptoms: [
      { text: "Aching bones in the back, hips and legs", node: "pain", presents: ["bone-pain"], claims: ["GM-VD-001"] },
      { text: "Difficulty climbing stairs or rising from a chair", node: "pain", presents: ["neuromuscular-weakness", "muscle-pain-myalgia"] },
      { text: "Tiredness and generalised aches", node: "pain", presents: ["fatigue"] },
      { text: "Infant seizures or tetany from low calcium", node: "complications", presents: ["fits-seizures"] },
    ],
    signs: [
      { text: "Bone tenderness and waddling gait", node: "pain", presents: ["abnormal-gait"] },
      { text: "Bowed legs, widened wrists, rachitic rosary in children", node: "rickets", presents: ["musculoskeletal-deformities", "limping-child"], claims: ["GM-VD-001"] },
      { text: "Faltering growth in children", node: "rickets", presents: ["faltering-growth-failure-to-thrive-presentation"] },
    ],
    labs: [
      { text: "Low 25-hydroxyvitamin D", node: "low", claims: ["GM-VD-020"] },
      { text: "Calcium low or normal, phosphate low, ALP and PTH raised", node: "pth", presents: ["electrolyte-abnormalities"], claims: ["GM-VD-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Serum 25-hydroxyvitamin D",
        shows: {
          beginner: "Measures the body's vitamin D store.",
          student: "Below 25 nmol/L deficient. Test when there are symptoms, a bone condition, or before starting a bone-active drug; routine testing of well people is not needed.",
        },
        node: "low",
        claims: ["GM-VD-001", "GM-VD-020"],
      },
      { test: "Bone profile (calcium, phosphate, ALP), U&E, LFTs", shows: "Secondary hyperparathyroidism pattern and kidney or liver causes.", node: "pth", claims: ["GM-VD-020"] },
    ],
    confirmatory: [
      { test: "PTH; coeliac serology if malabsorption suspected", shows: "Raised PTH confirms secondary hyperparathyroidism; coeliac disease as a cause.", node: "pth", claims: ["GM-VD-020"] },
    ],
    definitive: [
      { test: "X-ray of painful areas; wrist and knee X-rays in children", shows: "Looser zones (pseudofractures) in osteomalacia; cupping, splaying and fraying of the metaphyses in rickets. Bone biopsy is rarely needed.", node: "osteoid", claims: ["GM-VD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Symptomatic hypocalcaemia (tetany, seizures, prolonged QT): treat as an emergency with intravenous calcium and cardiac monitoring, then replace vitamin D", claims: ["GM-VD-020"] },
    ],
    firstLine: [
      { action: "Deficiency with symptoms, bone disease or before an antiresorptive drug: oral colecalciferol as a loading regimen, then maintenance", claims: ["GM-VD-020"] },
      { action: "Ensure adequate dietary calcium; advise safe sun exposure and foods containing vitamin D", claims: ["GM-VD-001", "GM-VD-020"] },
    ],
    definitive: [
      { action: "Check adjusted calcium about a month after loading; a rise to hypercalcaemia suggests primary hyperparathyroidism unmasked", claims: ["GM-VD-020"] },
      { action: "Long-term daily supplement for at-risk groups, including pregnancy, breastfeeding, infants and young children, and people with little sun exposure", claims: ["GM-VD-001"] },
    ],
    escalation: [
      { action: "Chronic kidney disease, malabsorption or failure to respond: specialist input; active vitamin D analogues (alfacalcidol, calcitriol) in advanced kidney disease; consider other causes such as hypophosphataemic rickets", claims: ["GM-VD-020"] },
    ],
  },
  reasoning: [
    { answer: "Skin makes vitamin D in sunlight; liver and kidney activate it so the gut absorbs calcium and phosphate." },
    { answer: "Little sun, covered or darker skin, poor intake or malabsorption lower 25(OH)D and calcitriol." },
    { answer: "Low absorption drives PTH up; calcium is defended but phosphate falls and bone is not mineralised." },
    { answer: "Bone pain, proximal weakness and waddling gait in adults; bowed legs, widened wrists and delayed walking in children." },
    { answer: "Primary hyperparathyroidism, osteoporosis (normal bloods), Paget disease (raised ALP, normal calcium and phosphate), polymyalgia rheumatica, myositis, bone metastases, hypophosphataemic rickets." },
    { answer: "Hypocalcaemic seizures or tetany, particularly in infants, and prolonged QT: emergency." },
    { answer: "Replace with colecalciferol, then maintain, with calcium and sun advice; treat the cause." },
    { answer: "Kidney disease needs active analogues; hypercalcaemia after loading suggests primary hyperparathyroidism; poor response suggests malabsorption or another cause." },
  ],
  twist: {
    change: "The same woman's bloods show raised calcium, low phosphate, raised PTH and low 25(OH)D.",
    consequence: "A raised calcium with raised PTH is not explained by vitamin D deficiency alone: suspect primary hyperparathyroidism. Replace vitamin D cautiously with calcium monitoring and refer to endocrinology.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why phosphate is low but calcium is often normal in vitamin D deficiency.",
      prompt: "What does PTH do to calcium and to phosphate?",
      keyPoints: ["Less gut absorption of calcium and phosphate", "PTH rises", "PTH releases calcium from bone", "PTH increases renal phosphate loss", "Calcium defended, phosphate falls"],
      model: "Low vitamin D reduces gut absorption of calcium and phosphate. The fall in calcium raises PTH, which releases calcium from bone and increases renal calcium reabsorption, holding calcium near normal, while it also increases urinary phosphate excretion, so phosphate falls.",
      rule: "PTH saves calcium and spends phosphate.",
    },
    q2: {
      kind: "recognition",
      stem: "A 15-month-old breastfed child of South Asian heritage, not given supplements, has bowed legs, widened wrists and has not started walking. ALP is high.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Breastfed without supplement", "Darker skin", "Bowed legs, widened wrists", "Delayed walking", "Raised ALP"],
      model: "Nutritional rickets from vitamin D deficiency; confirm with 25(OH)D, bone profile, PTH and wrist X-ray, and treat with vitamin D and adequate calcium.",
      answerLabel: "Rickets",
      rule: "Bowed legs and wide wrists: rickets.",
    },
    q3: {
      kind: "management",
      stem: "A 58-year-old with osteoporosis is to start alendronic acid. Her 25(OH)D is low and calcium normal.",
      lead: "What should happen first?",
      options: [
        { text: "Replace vitamin D (loading then maintenance) before starting the bisphosphonate", why: "Correct. Starting an antiresorptive while deficient risks hypocalcaemia." },
        { text: "Start alendronic acid now and recheck vitamin D in a year", why: "Risks symptomatic hypocalcaemia.", errorType: "sequencing" },
        { text: "Intravenous calcium", why: "Only for symptomatic or severe hypocalcaemia.", errorType: "application" },
        { text: "Calcitriol", why: "Active analogues are for kidney disease or specific disorders, not simple deficiency.", errorType: "knowledge" },
        { text: "No treatment as calcium is normal", why: "Normal calcium does not mean vitamin D is adequate.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Correct vitamin D deficiency before starting an antiresorptive, and ensure adequate calcium intake.",
      rule: "Fill vitamin D before a bisphosphonate.",
    },
    q4: {
      kind: "investigation",
      stem: "A 40-year-old has diffuse bone pain. Calcium is low-normal, phosphate low, ALP raised.",
      lead: "Which test best confirms the cause?",
      options: [
        { text: "Serum 25-hydroxyvitamin D", why: "Correct. Measures vitamin D stores." },
        { text: "Serum 1,25-dihydroxyvitamin D", why: "Can be normal or high from raised PTH; does not reflect stores.", errorType: "mechanism" },
        { text: "DXA scan", why: "Measures bone density; does not distinguish osteomalacia from osteoporosis.", errorType: "discrimination" },
        { text: "Serum protein electrophoresis", why: "For myeloma, which usually raises calcium.", errorType: "reading" },
        { text: "Bone biopsy", why: "Rarely needed.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "25(OH)D is the storage form and the right test for deficiency; 1,25(OH)2D is misleading because PTH drives its production.",
      rule: "Measure 25, not 1,25.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 70-year-old has a raised ALP and bone pain in one tibia, with normal calcium and phosphate.",
      lead: "Which diagnosis fits best?",
      options: [
        { text: "Paget disease of bone", why: "Correct. Isolated raised ALP with normal calcium and phosphate and localised bone pain." },
        { text: "Osteomalacia", why: "Expect low phosphate and often low-normal calcium, with diffuse pain.", errorType: "discrimination" },
        { text: "Osteoporosis", why: "Bloods are normal, including ALP.", errorType: "knowledge" },
        { text: "Primary hyperparathyroidism", why: "Expect high calcium.", errorType: "reading" },
        { text: "Myeloma", why: "Usually normal ALP and often high calcium.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Bone profile patterns separate these conditions: vitamin D deficiency gives low phosphate and raised ALP and PTH.",
      rule: "Read the bone profile as a pattern.",
    },
  },
  levels: {
    "Little sun, darker or covered skin, poor diet, malabsorption": { beginner: "Too little sun or vitamin D" },
    "Low serum 25-hydroxyvitamin D": { beginner: "Low vitamin D in the blood" },
    "Less calcium and phosphate absorbed from the gut": { beginner: "Less calcium taken in" },
    "PTH rises: calcium held up, phosphate lost": { beginner: "A hormone takes calcium from bone" },
    "Bone matrix not mineralised (osteomalacia, rickets)": { beginner: "Soft bones" },
    "Bone pain, tenderness and proximal muscle weakness": { beginner: "Aching bones, weak thighs" },
    "Children: bowed legs, widened wrists, delayed walking": { beginner: "Bent legs in children" },
    "Fractures, hypocalcaemic seizures, tetany": { beginner: "Breaks, cramps and fits" },
  },
  enquiry: {
    opening: "Low vitamin D levels are linked with many diseases, from infections to depression, yet supplements rarely prevent them in trials.",
    questions: [
      {
        question: "Does low vitamin D cause non-bone diseases, or is it a marker of poor health?",
        status: "debated",
        answer: {
          beginner: "People who are ill often stay indoors, so their vitamin D falls; low vitamin D may be a sign of illness rather than its cause.",
          student: "Observational studies link low 25(OH)D to many conditions, but large randomised trials of supplements in people who were not deficient have mostly not shown benefit outside bone health. Reverse causation and confounding (inactivity, obesity, inflammation) explain much of the association.",
          advanced: "Benefits may exist in people who are truly deficient, who were under-represented in trials. Mendelian randomisation studies help separate cause from association but have their own assumptions.",
        },
        discriminate: "Trials that recruit only people who are deficient at baseline would test whether correcting deficiency prevents disease.",
        limits: "Assay variation and seasonal change make single levels hard to interpret.",
        claims: ["GM-VD-010"],
      },
    ],
  },
  sources: [S.ph56, S.ukGuidance, S.textbook],
  claims: [
    { id: "GM-VD-001", text: "Clinical features of osteomalacia (bone pain and tenderness, proximal myopathy, waddling gait) and rickets (bowed legs, widened wrists, rachitic rosary, frontal bossing, delayed walking and dentition, faltering growth). Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-VD-010", text: "Vitamin D synthesis and activation (skin, liver, kidney), regulation by PTH, phosphate and FGF23; risk factors for deficiency; secondary hyperparathyroidism with low phosphate and raised ALP; failure of osteoid mineralisation; Looser zones, fractures and hypocalcaemic complications; differential bone profile patterns; and the debated evidence on non-skeletal effects of supplementation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-VD-001", text: "NICE PH56: groups at risk who should take a daily supplement providing the reference nutrient intake are infants and children under 4, pregnant and breastfeeding women (particularly teenagers and young women), people over 65, people with low or no sun exposure (covering the skin, housebound or confined indoors) and people with dark skin (for example of African, African-Caribbean or South Asian family origin). Sunlight in the UK only makes vitamin D from about April to October. Do not routinely test vitamin D status unless there are symptoms of deficiency, a particularly high risk, or a clinical reason such as osteomalacia or a fall.", source: "nice-ph56", locator: "Recommendations 1, 3 and 7", review: "unreviewed" },
    { id: "GM-VD-020", text: "Serum 25-hydroxyvitamin D with below 25 nmol/L as deficient; testing when symptomatic, with bone disease or before antiresorptive treatment; bone profile, PTH, coeliac serology and X-rays; emergency intravenous calcium for symptomatic hypocalcaemia; oral colecalciferol loading then maintenance; checking calcium after loading for unmasked primary hyperparathyroidism; replacing vitamin D before bisphosphonates; daily supplements for at-risk groups; active analogues and specialist input in kidney disease or poor response. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
