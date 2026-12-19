import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Osteoporosis and fragility fractures. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 * Fractures in general, osteomalacia and fracture complications have their own pages.
 */
export const osteoporosisAndFragilityFractures: TopicPage = {
  slug: "osteoporosis-and-fragility-fractures",
  vignette: {
    text:
      "A 71-year-old woman tripped on a rug at home and fell onto her outstretched hand, breaking her wrist. Her mother broke a hip in her seventies. She went through the menopause at 44, is slim, smokes, and took steroid tablets for several months last year for a chest condition. Her calcium and alkaline phosphatase are normal.",
    question: "Why did a fall from standing break her wrist, and what should happen once the wrist is treated?",
    reveal:
      "A fragility fracture from osteoporosis. Bone mass and quality have fallen with early menopause, age, low body weight, smoking and glucocorticoids, so a force that normal bone tolerates breaks it. After the wrist is managed she needs a fracture risk assessment, DXA scanning where it will guide treatment, a search for secondary causes, falls assessment, calcium and vitamin D repletion, and usually an oral bisphosphonate.",
  },
  summary: {
    beginner:
      "Osteoporosis means the bones have become thin and fragile, so they break after minor falls. It causes no pain until a bone breaks, typically the wrist, spine or hip. It is common in older women after the menopause. Tablets can strengthen the bones and preventing falls protects them.",
    student:
      "Osteoporosis is reduced bone mass with microarchitectural deterioration, increasing fragility. A fragility fracture follows a fall from standing height or less; classic sites are the distal radius, vertebrae, proximal femur and proximal humerus. Risk factors: age, female sex, early menopause, low body mass index, smoking, alcohol excess, family history of hip fracture, glucocorticoids, rheumatoid arthritis, hyperthyroidism, hypogonadism, malabsorption, chronic kidney and liver disease, and some medicines (aromatase inhibitors, androgen deprivation, some anticonvulsants). Assess risk with a tool such as FRAX or QFracture, and measure bone mineral density by dual-energy X-ray absorptiometry (DXA): a T-score of -2.5 or lower defines osteoporosis, between -1 and -2.5 osteopenia. Bone profile is usually normal; check for secondary causes. Treatment: calcium and vitamin D repletion, falls prevention, and an oral bisphosphonate (alendronic acid or risedronate) first line, taken on an empty stomach, upright, with water. Alternatives include zoledronic acid, denosumab, raloxifene, hormone replacement therapy in younger postmenopausal women, and anabolic agents (teriparatide, romosozumab) for very high risk.",
    advanced:
      "Bone density explains only part of fracture risk; falls, bone quality and prior fracture matter independently, which is why risk calculators combine clinical factors with DXA. Bisphosphonates bind bone mineral and persist for years, allowing drug holidays; denosumab does not, so stopping it without follow-on therapy causes rebound bone loss and multiple vertebral fractures. Rare adverse effects of long-term antiresorptives are osteonecrosis of the jaw and atypical femoral fractures.",
  },
  normal: {
    beginner: "Bone is constantly broken down and rebuilt. Up to young adulthood more is built than removed; after that the balance slowly tips.",
    student:
      "Osteoclasts resorb and osteoblasts form bone in coupled remodelling units. Oestrogen restrains osteoclast activity; peak bone mass is reached in early adulthood and is largely genetically determined.",
    advanced: "RANKL from osteoblast-lineage cells activates osteoclasts; osteoprotegerin is its decoy receptor. Oestrogen loss raises RANKL and lengthens osteoclast survival.",
  },
  keyPoints: [
    "Fragility fracture: from standing height or less; think osteoporosis.",
    "DXA T-score -2.5 or lower: osteoporosis.",
    "Bone profile is normal in osteoporosis; abnormal results suggest another cause.",
    "Oral bisphosphonate first line, with calcium and vitamin D if deficient.",
    "Prevent falls as well as strengthening bone.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Oestrogen loss, age, glucocorticoids and other risks",
      why: {
        beginner: "The menopause, getting older, some medicines and lifestyle tip the balance towards losing bone.",
        student: "Menopause, ageing, glucocorticoids, low weight, smoking, alcohol, immobility, endocrine and inflammatory disease; low peak bone mass.",
      },
      claims: ["MSK-OP-010"],
    },
    {
      id: "remodel",
      kind: "process",
      label: "Resorption outpaces formation",
      from: [{ id: "risk", verb: "tips remodelling so that", type: "causes" }],
      why: {
        beginner: "Bone is removed faster than it is rebuilt.",
        student: "Oestrogen loss raises osteoclast activity; glucocorticoids suppress osteoblasts; each remodelling cycle leaves a small deficit.",
      },
      claims: ["MSK-OP-010"],
    },
    {
      id: "thin",
      kind: "process",
      label: "Low bone mass and weakened architecture",
      from: [{ id: "remodel", verb: "over years produces", type: "causes" }],
      predict: "Mineral content per unit of bone is normal in osteoporosis. What then is wrong?",
      why: {
        beginner: "There is less bone, and the inner struts become thin and broken.",
        student: "Normally mineralised but reduced bone; trabeculae perforate and lose connections; cortex thins. Contrast osteomalacia, where mineralisation is defective.",
      },
      claims: ["MSK-OP-010"],
    },
    {
      id: "dxa",
      kind: "lab",
      label: "Low T-score on DXA, normal bone profile",
      from: [{ id: "thin", verb: "is measured as", type: "reveals" }],
      why: "DXA compares density with a young adult mean; calcium, phosphate and alkaline phosphatase are normal in primary osteoporosis.",
      claims: ["MSK-OP-020"],
    },
    {
      id: "fall",
      kind: "process",
      label: "Low-energy fall",
      from: [{ id: "thin", verb: "means an ordinary fall", type: "worsens" }],
      why: {
        beginner: "A trip that would not break normal bone is now enough.",
        student: "Falls risk (sarcopenia, poor balance, medicines, vision, hazards) adds to bone fragility.",
      },
      claims: ["MSK-OP-010"],
    },
    {
      id: "fracture",
      kind: "complication",
      label: "Fragility fracture: wrist, spine, hip, humerus",
      from: [{ id: "fall", verb: "causes", type: "causes" }],
      why: {
        beginner: "Wrist, spine, hip and shoulder are the usual bones to break.",
        student: "Vertebral fractures can occur without a fall; any fragility fracture greatly raises the risk of the next.",
      },
      claims: ["MSK-OP-010"],
    },
    {
      id: "vertebra",
      kind: "sign",
      label: "Height loss, kyphosis, back pain",
      from: [{ id: "fracture", verb: "in the spine shows as", type: "causes" }],
      why: "Wedge and crush fractures shorten the spine; many are silent and found on imaging.",
      claims: ["MSK-OP-010"],
    },
    {
      id: "hip",
      kind: "complication",
      label: "Hip fracture: disability and death",
      from: [{ id: "fracture", verb: "at the hip leads to", type: "risk" }],
      why: "Hip fracture causes loss of independence and substantial mortality in the following year.",
      claims: ["MSK-OP-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Age", "Female sex and early menopause", "Low body mass index", "Smoking and alcohol", "Glucocorticoids", "Family history of hip fracture", "Rheumatoid arthritis"] },
    { label: "Secondary causes", items: ["Hyperthyroidism", "Hyperparathyroidism", "Hypogonadism", "Coeliac disease", "Myeloma", "Chronic kidney disease", "Cushing syndrome"] },
    { label: "Assessment", items: ["FRAX or QFracture", "DXA", "Bone profile", "Vertebral imaging", "Falls assessment"] },
    { label: "Treatment", items: ["Calcium and vitamin D", "Alendronic acid", "Risedronate", "Zoledronic acid", "Denosumab", "Raloxifene", "HRT", "Teriparatide", "Romosozumab"] },
    { label: "Adverse effects", items: ["Oesophagitis", "Osteonecrosis of the jaw", "Atypical femoral fracture", "Hypocalcaemia", "Rebound after stopping denosumab"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fracture after a fall from standing height", node: "fracture", presents: ["falls", "minor-trauma"], claims: ["MSK-OP-010"] },
      { text: "Sudden back pain, or none, with a vertebral fracture", node: "vertebra", presents: ["back-pain"] },
      { text: "Usually no symptoms until a fracture", node: "thin" },
    ],
    signs: [
      { text: "Loss of height and thoracic kyphosis", node: "vertebra", presents: ["musculoskeletal-deformities"] },
      { text: "Shortened, externally rotated leg after a fall", node: "hip", presents: ["abnormal-gait"] },
      { text: "Frailty, low body weight", node: "risk", presents: ["frailty"] },
    ],
    labs: [
      { text: "DXA T-score -2.5 or lower", node: "dxa", claims: ["MSK-OP-020"] },
      { text: "Normal calcium, phosphate and alkaline phosphatase (unless healing fracture)", node: "dxa" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Fracture risk assessment with a validated tool (FRAX or QFracture)",
        shows: {
          beginner: "A calculator estimates the chance of a break over the next ten years.",
          student: "Combines age, sex, weight, prior fracture, family history, glucocorticoids, smoking, alcohol and secondary causes; FRAX or QFracture from age 40 to 90 (QFracture 30 to 39) gives a 10-year major osteoporotic fracture risk; 10% or more prompts a DXA scan.",
        },
        node: "risk",
        claims: ["MSK-OP-001"],
      },
      { test: "Bone profile, renal and liver function, full blood count, thyroid function, vitamin D; myeloma screen, coeliac serology, testosterone in men when indicated", shows: "Secondary causes and readiness for treatment.", node: "risk", claims: ["MSK-OP-020"] },
    ],
    confirmatory: [
      { test: "DXA of hip and lumbar spine", shows: "T-score defines osteoporosis or osteopenia and refines risk; Offer it from age 30 after a hip or vertebral fragility fracture, a major osteoporotic fracture in the last 2 years or 2 or more fragility fractures; not needed if it would not change the decision, for example in frailty.", node: "dxa", claims: ["MSK-OP-001"] },
    ],
    definitive: [
      { test: "Spinal X-ray or vertebral fracture assessment", shows: "Silent vertebral fractures; consider VFA with the DXA in men 70 and over and women 60 and over, or younger people with height loss over 4 cm, kyphosis, unexplained back pain or glucocorticoid use.", node: "vertebra", claims: ["MSK-OP-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat the fracture (hip fracture: early surgery and orthogeriatric care); analgesia", claims: ["MSK-OP-020"] },
    ],
    firstLine: [
      { action: "Correct vitamin D deficiency and ensure adequate calcium intake before or alongside antiresorptive treatment", claims: ["MSK-OP-020"] },
      { action: "Oral bisphosphonate (alendronic acid or risedronate): on an empty stomach with a full glass of water, staying upright for 30 minutes; check dental health first", claims: ["MSK-OP-020"] },
      { action: "Falls prevention: strength and balance training, medication review, vision and home hazards; stop smoking, limit alcohol", claims: ["MSK-OP-020"] },
    ],
    definitive: [
      { action: "If oral bisphosphonates are not tolerated or not suitable: intravenous zoledronic acid, denosumab, raloxifene, or HRT in younger postmenopausal women", claims: ["MSK-OP-020"] },
      { action: "Review after several years of bisphosphonate for a possible drug holiday; denosumab must not be stopped without follow-on treatment", claims: ["MSK-OP-020"] },
    ],
    escalation: [
      { action: "Very high risk or multiple vertebral fractures: specialist referral for anabolic treatment (teriparatide or romosozumab)", claims: ["MSK-OP-020"] },
      { action: "Atypical features (young, male without cause, abnormal bone profile): investigate secondary causes in specialist care", claims: ["MSK-OP-020"] },
    ],
  },
  reasoning: [
    { answer: "Bone is remodelled continuously; oestrogen and mechanical loading keep resorption and formation balanced." },
    { answer: "Resorption outpaces formation, leaving less, normally mineralised bone with weakened architecture." },
    { answer: "Bones break with low-energy falls, especially wrist, spine, hip and humerus." },
    { answer: "Silent until a fracture; then pain, deformity, height loss or kyphosis." },
    { answer: "Osteomalacia, myeloma, metastases, hyperparathyroidism, Paget disease." },
    { answer: "Hip fracture, multiple vertebral fractures, abnormal bloods suggesting malignancy or metabolic disease." },
    { answer: "Replete calcium and vitamin D, reduce resorption with an antiresorptive, and prevent falls." },
    { answer: "Glucocorticoids, renal impairment, intolerance, very high risk and fracture on treatment change the choice of drug." },
  ],
  twist: {
    change: "Her bloods before starting treatment show a raised alkaline phosphatase, low phosphate and low-normal calcium, and she has aching bones and difficulty rising from a chair.",
    consequence: "This suggests osteomalacia rather than, or as well as, osteoporosis. Check vitamin D and parathyroid hormone and correct vitamin D deficiency before a bisphosphonate, which could otherwise cause hypocalcaemia.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the menopause leads to fragility fractures.",
      prompt: "Link oestrogen to osteoclasts and then to fracture.",
      keyPoints: ["Oestrogen restrains osteoclasts", "Loss raises resorption", "Formation does not keep up", "Trabecular perforation and cortical thinning", "Low-energy fall breaks weakened bone"],
      model: "Oestrogen normally limits osteoclast activity. After the menopause resorption rises and formation cannot match it, so trabeculae thin and perforate and the cortex thins. Bone mass and strength fall until a fall from standing height causes a fracture.",
      rule: "Less oestrogen, more resorption, weaker bone.",
    },
    q2: {
      kind: "recognition",
      stem: "A 79-year-old woman has lost 5 cm in height over a few years and has a stooped upper back. She has had episodes of sudden back pain.",
      prompt: "What is the likely cause?",
      keyPoints: ["Older woman", "Height loss", "Kyphosis", "Episodes of back pain", "Vertebral fractures"],
      model: "Osteoporotic vertebral compression fractures. Image the spine and assess bone health.",
      answerLabel: "Osteoporotic vertebral fractures",
      rule: "Height loss and kyphosis: look for vertebral fractures.",
    },
    q3: {
      kind: "investigation",
      stem: "A DXA scan in a 66-year-old woman shows a femoral neck T-score of -2.8.",
      lead: "How is this classified?",
      options: [
        { text: "Osteoporosis", why: "Correct. A T-score of -2.5 or lower." },
        { text: "Osteopenia", why: "Osteopenia is between -1 and -2.5.", errorType: "threshold" },
        { text: "Normal", why: "Normal is -1 or above.", errorType: "threshold" },
        { text: "Osteomalacia", why: "DXA cannot distinguish defective mineralisation; this needs bloods.", errorType: "discrimination" },
        { text: "Use the Z-score instead", why: "Z-scores compare with age-matched people; T-scores define osteoporosis in older adults.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "T-score compares with a young adult mean.",
      rule: "-2.5 or lower: osteoporosis.",
    },
    q4: {
      kind: "management",
      stem: "A woman starting alendronic acid asks how to take it.",
      lead: "Which advice is correct?",
      options: [
        { text: "Swallow it with a full glass of water on an empty stomach and stay upright for 30 minutes before eating", why: "Correct. Reduces oesophageal irritation and improves absorption." },
        { text: "Take it with breakfast and milk", why: "Food and calcium block absorption.", errorType: "knowledge" },
        { text: "Take it at bedtime lying down", why: "Raises the risk of oesophagitis.", errorType: "application" },
        { text: "Chew the tablet", why: "Irritates the mouth and oesophagus.", errorType: "knowledge" },
        { text: "Take it with the calcium supplement", why: "Calcium binds the drug; separate them.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Poor absorption and oesophageal injury explain the instructions.",
      rule: "Empty stomach, water, upright.",
    },
    q5: {
      kind: "management",
      stem: "A woman has had denosumab for five years and wishes to stop.",
      lead: "What is the key point?",
      options: [
        { text: "Do not stop without follow-on treatment, usually a bisphosphonate, because of rebound bone loss", why: "Correct. Rapid loss after stopping can cause multiple vertebral fractures." },
        { text: "Stop now; the effect lasts for years", why: "That applies to bisphosphonates, not denosumab.", errorType: "discrimination" },
        { text: "Switch to calcium alone", why: "Insufficient to prevent rebound.", errorType: "knowledge" },
        { text: "Double the dose interval gradually", why: "Not standard; rebound still occurs.", errorType: "guessing" },
        { text: "Check DXA in 10 years", why: "Bone loss is rapid after stopping.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Denosumab is not retained in bone; its effect wears off quickly.",
      rule: "Never just stop denosumab.",
    },
  },
  levels: {
    "Oestrogen loss, age, glucocorticoids and other risks": { beginner: "Menopause, age, steroids and lifestyle" },
    "Resorption outpaces formation": { beginner: "Bone removed faster than rebuilt" },
    "Low bone mass and weakened architecture": { beginner: "Thin, fragile bone" },
    "Low T-score on DXA, normal bone profile": { beginner: "A scan shows low density" },
    "Low-energy fall": { beginner: "A simple trip" },
    "Fragility fracture: wrist, spine, hip, humerus": { beginner: "A bone breaks easily" },
    "Height loss, kyphosis, back pain": { beginner: "Shrinking and stooping" },
    "Hip fracture: disability and death": { beginner: "A hip break can be life-changing" },
  },
  enquiry: {
    opening: "Bisphosphonates prevent fractures, yet years of use can cause an unusual fracture of the thigh bone.",
    questions: [
      {
        question: "How can a drug that strengthens bone also cause atypical femoral fractures?",
        status: "emerging",
        answer: {
          beginner: "By slowing bone renewal, the drug may stop tiny cracks from being repaired, so they slowly grow.",
          student: "Suppressed remodelling may allow microdamage to accumulate in the lateral femoral cortex, which carries high tensile load; the absolute risk is small compared with fractures prevented.",
          advanced: "Femoral geometry, ethnicity and glucocorticoid use modify risk, and risk falls after stopping, supporting a mechanism linked to remodelling suppression; the full mechanism is not settled.",
        },
        discriminate: "Comparing microdamage and cortical properties in biopsies from treated and untreated people with and without atypical fractures.",
        limits: "Events are rare, so evidence is mainly observational.",
        claims: ["MSK-OP-010"],
      },
    ],
  },
  sources: [S.ng259, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-OP-010", text: "Bone remodelling, oestrogen and RANKL, peak bone mass, risk factors and secondary causes of osteoporosis, distinction from osteomalacia, fragility fracture sites, vertebral fracture and kyphosis, outcomes after hip fracture, falls risk, pharmacology of bisphosphonates and denosumab, osteonecrosis of the jaw and atypical femoral fractures. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-OP-001", text: "NG259: assess fracture risk at 50 and over or after menopause with a previous fragility fracture or glucocorticoids (5 mg or more prednisolone for over 3 months); consider it in men 75 and over, women 65 and over, and people with risk factors. Use FRAX or QFracture (10-year major osteoporotic fracture risk) and the same tool throughout. Offer DXA at 30 and over after a hip or vertebral fragility fracture, a major osteoporotic fracture in the last 2 years or 2 or more fragility fractures; consider DXA if 10-year risk is 10% or more. Consider VFA with DXA in men 70 and over and women 60 and over. Consider treatment at 50 and over or after menopause with a previous hip or vertebral fragility fracture, prednisolone 15 mg or more for 3 months or more, T-score -2.5 or less, or T-score -1.5 or less with a fragility fracture, glucocorticoids or accelerated bone loss; shared decision. Do not routinely repeat DXA within 2 years.", source: "nice-ng259", locator: "Recommendations 1.1.1, 1.1.2, 1.3.1, 1.3.3, 1.4.1, 1.4.2, 1.5.1, 1.5.2, 1.7.1, 1.7.3, 1.10.1", review: "unreviewed" },
    { id: "MSK-OP-020", text: "T-score definitions of osteoporosis and osteopenia (WHO); secondary-cause blood tests; vitamin D and calcium; oral bisphosphonate first line with administration advice; falls prevention; alternatives zoledronic acid, denosumab, raloxifene and HRT; drug holidays and denosumab follow-on; anabolic treatment; hip fracture care. NG259 does not cover drug choice. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
