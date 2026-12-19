import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Intestinal ischaemia. Teaching draft, not clinically reviewed.
 * No NICE guideline covers mesenteric or colonic ischaemia; all clinical content is textbook teaching awaiting verification.
 */
export const intestinalIschaemia: TopicPage = {
  slug: "intestinal-ischaemia",
  vignette: {
    text:
      "A 78-year-old woman with atrial fibrillation who stopped her anticoagulant a month ago has sudden, severe central abdominal pain. She is writhing and asking for more morphine, yet when you press on her abdomen it is soft and only mildly tender. Her lactate is 5.2 mmol/L.",
    question: "Why is the pain so much worse than the examination suggests?",
    reveal:
      "Acute mesenteric ischaemia, probably an embolus from the left atrium blocking the superior mesenteric artery. The bowel wall is starved of oxygen and the visceral nerves fire intensely, but the parietal peritoneum is not yet inflamed, so there is little tenderness or guarding. Peritonitis only appears once the bowel wall dies. A raised lactate supports it but a normal lactate does not exclude it. CT angiography and urgent vascular and surgical review are needed.",
  },
  summary: {
    beginner:
      "Intestinal ischaemia means the bowel is not getting enough blood. It causes severe belly pain, often worse than the examination looks. Without blood the bowel can die, so it is an emergency.",
    student:
      "Acute mesenteric ischaemia: embolism (atrial fibrillation), arterial thrombosis on atherosclerosis, venous thrombosis, or non-occlusive low-flow states. Pain is out of proportion to signs; lactate and acidosis rise late. CT angiography is the key test. Treat with resuscitation, antibiotics, anticoagulation and revascularisation, with resection of dead bowel. Chronic mesenteric ischaemia: post-prandial pain, food fear and weight loss. Ischaemic colitis: watershed areas (splenic flexure), left-sided pain with bloody diarrhoea, usually settling with supportive care.",
    advanced:
      "Mucosa is most vulnerable because villus tips sit at the end of a countercurrent vascular arrangement. Reperfusion adds oxidant injury. Gut barrier failure allows bacterial translocation, driving sepsis and multi-organ failure.",
  },
  normal: {
    beginner: "Three main arteries from the aorta feed the gut, and veins drain it to the liver.",
    student:
      "The coeliac axis supplies foregut, the superior mesenteric artery the midgut, and the inferior mesenteric artery the hindgut. Collaterals link them; the splenic flexure and rectosigmoid junction are watershed zones.",
    advanced: "Gut blood flow rises after meals; collaterals allow slow-onset arterial narrowing to be tolerated until two vessels are affected.",
  },
  keyPoints: [
    "Pain out of proportion to examination: think mesenteric ischaemia.",
    "Atrial fibrillation, vascular disease, low-flow states, clotting tendency.",
    "CT angiography is the key test; lactate can be normal early.",
    "Resuscitate, anticoagulate, revascularise, resect dead bowel.",
    "Ischaemic colitis: left-sided pain and bloody diarrhoea in an older person.",
  ],
  mechanism: [
    {
      id: "supply",
      kind: "trigger",
      label: "Blood supply to the bowel falls",
      why: {
        beginner: "A clot, a narrowed artery or very low blood pressure cuts the bowel's blood flow.",
        student: "Embolus (often from AF), thrombosis on atheroma, mesenteric venous thrombosis, or non-occlusive ischaemia in shock or with vasoconstrictors.",
      },
      claims: ["GI-ISC-010"],
    },
    {
      id: "mucosa",
      kind: "process",
      label: "Mucosa starved of oxygen first",
      from: [{ id: "supply", verb: "deprives the inner lining, causing", type: "causes" }],
      predict: "Which layer dies first, and which layer must be inflamed before the abdomen becomes tender?",
      why: "Villus tips are furthest from the blood supply.",
      claims: ["GI-ISC-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Severe pain with few signs",
      from: [{ id: "mucosa", verb: "fires visceral pain fibres causing", type: "causes" }],
      why: "The parietal peritoneum is not yet involved, so there is little tenderness.",
      claims: ["GI-ISC-010"],
    },
    {
      id: "lactate",
      kind: "lab",
      label: "Rising lactate and acidosis",
      from: [{ id: "mucosa", verb: "switches to anaerobic metabolism shown by", type: "reveals" }],
      why: "Supportive but not sensitive early.",
      claims: ["GI-ISC-010"],
    },
    {
      id: "infarction",
      kind: "complication",
      label: "Full-thickness infarction and perforation",
      from: [{ id: "mucosa", verb: "if not reversed progresses to", type: "worsens" }],
      why: "Dead bowel inflames the peritoneum and can perforate.",
      claims: ["GI-ISC-010"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Barrier failure and sepsis",
      from: [{ id: "infarction", verb: "lets bacteria through, causing", type: "worsens" }],
      why: "Multi-organ failure; high mortality.",
      claims: ["GI-ISC-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Arterial embolism", "Arterial thrombosis", "Venous thrombosis", "Non-occlusive", "Ischaemic colitis", "Chronic mesenteric ischaemia"] },
    { label: "Risks", items: ["Atrial fibrillation", "Atherosclerosis", "Heart failure, shock", "Thrombophilia", "Vasoconstrictors"] },
    { label: "Tests", items: ["CT angiography", "Lactate, blood gas", "FBC, U&E", "Colonoscopy for ischaemic colitis"] },
    { label: "Treatment", items: ["Resuscitation", "Antibiotics", "Heparin", "Revascularisation", "Resection", "Second-look surgery"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden severe central abdominal pain", node: "pain", presents: ["abdominal-pain"], claims: ["GI-ISC-010"] },
      { text: "Vomiting and diarrhoea, sometimes bloody", node: "mucosa", presents: ["vomiting", "bleeding-per-rectum", "diarrhoea"] },
      { text: "Chronic: pain after meals, fear of eating, weight loss", node: "supply", presents: ["weight-loss"] },
    ],
    signs: [
      { text: "Soft abdomen with little tenderness early", node: "pain", claims: ["GI-ISC-010"] },
      { text: "Peritonitis and shock late", node: "infarction" },
      { text: "Irregular pulse from atrial fibrillation", node: "supply" },
    ],
    labs: [
      { text: "Raised lactate, metabolic acidosis, raised white cells", node: "lactate", claims: ["GI-ISC-010"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Blood gas with lactate, FBC, U&E, clotting, ECG",
        shows: {
          beginner: "Blood tests show if the body is short of oxygen; a heart tracing looks for an irregular rhythm.",
          student: "Lactate and acidosis support ischaemia but can be normal early; ECG for AF.",
        },
        node: "lactate",
        claims: ["GI-ISC-010"],
      },
    ],
    confirmatory: [
      { test: "CT angiography", shows: "Vessel occlusion, bowel wall changes, pneumatosis, portal venous gas.", node: "supply", claims: ["GI-ISC-010"] },
    ],
    definitive: [
      { test: "Laparotomy findings; colonoscopy for ischaemic colitis", shows: "Viability of bowel; colonic mucosal ischaemia.", node: "infarction" },
    ],
  },
  management: {
    immediate: [
      { action: "Resuscitation, oxygen, fluids, analgesia, broad-spectrum antibiotics, nil by mouth", claims: ["GI-ISC-010"] },
      { action: "Urgent senior surgical and vascular review", claims: ["GI-ISC-010"] },
    ],
    firstLine: [
      { action: "Systemic anticoagulation with heparin unless contraindicated", claims: ["GI-ISC-010"] },
      { action: "Revascularisation (endovascular or open) and resection of non-viable bowel", claims: ["GI-ISC-010"] },
    ],
    definitive: [
      { action: "Planned second-look laparotomy; long-term anticoagulation for embolic or venous causes", claims: ["GI-ISC-010"] },
    ],
    escalation: [
      { action: "Critical care; discuss ceilings of care when bowel loss is extensive", claims: ["GI-ISC-010"] },
    ],
  },
  reasoning: [
    { answer: "The gut has three arterial territories with collaterals and watershed zones." },
    { answer: "Embolus, thrombosis, venous clot or low flow reduces supply." },
    { answer: "Mucosa dies first; transmural infarction, perforation and sepsis follow." },
    { answer: "Older person with AF, severe pain, soft abdomen, raised lactate." },
    { answer: "Perforation, pancreatitis, ruptured aneurysm, obstruction." },
    { answer: "Peritonitis, shock and acidosis mean dead bowel." },
    { answer: "Resuscitate, anticoagulate, image, revascularise and resect." },
    { answer: "A normal lactate does not exclude ischaemia; do not wait for peritonism." },
  ],
  twist: {
    change: "A 70-year-old after cardiac surgery on noradrenaline develops abdominal distension and rising lactate with patent mesenteric arteries on CT.",
    consequence: "Non-occlusive mesenteric ischaemia: low flow and vasoconstriction. Improve perfusion and consider surgery if bowel is dead.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why mesenteric ischaemia causes severe pain with a soft abdomen.",
      prompt: "Which nerves fire, and which lining is inflamed?",
      keyPoints: ["Visceral pain from ischaemic bowel", "Mucosa affected first", "Parietal peritoneum not yet inflamed", "Peritonism only when transmural"],
      model: "Ischaemic bowel fires visceral pain fibres, producing severe poorly localised pain. The parietal peritoneum, which causes tenderness and guarding, is only inflamed once infarction is transmural, so early on the abdomen is soft.",
      rule: "Pain out of proportion: think ischaemia.",
    },
    q2: {
      kind: "recognition",
      stem: "An 80-year-old with AF has sudden severe abdominal pain, a soft abdomen and lactate 4.8 mmol/L.",
      prompt: "What is the likely diagnosis and test?",
      keyPoints: ["Acute mesenteric ischaemia", "Embolus from AF", "CT angiography", "Urgent surgical and vascular review"],
      model: "Acute mesenteric ischaemia from an embolus. Request CT angiography and urgent surgical and vascular review.",
      answerLabel: "Acute mesenteric ischaemia",
      rule: "AF plus pain out of proportion: CT angiography.",
    },
    q3: {
      kind: "investigation",
      stem: "Suspected acute mesenteric ischaemia.",
      lead: "Best investigation?",
      options: [
        { text: "CT angiography", why: "Correct." },
        { text: "Abdominal X-ray", why: "Often normal early.", errorType: "knowledge" },
        { text: "Colonoscopy", why: "Not for small bowel arterial occlusion.", errorType: "application" },
        { text: "Repeat lactate in 6 hours before imaging", why: "Delays diagnosis.", errorType: "threshold" },
        { text: "Ultrasound of the gallbladder", why: "Wrong organ.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "CT angiography shows the vessels and the bowel wall.",
      rule: "Suspect ischaemia: CT angiography.",
    },
    q4: {
      kind: "management",
      stem: "CT shows SMA embolus with viable-looking bowel.",
      lead: "Which is part of first-line treatment?",
      options: [
        { text: "Heparin and urgent revascularisation", why: "Correct." },
        { text: "Oral antibiotics and discharge", why: "Dangerous.", errorType: "threshold" },
        { text: "Laxatives", why: "Not relevant.", errorType: "knowledge" },
        { text: "Watch and wait for peritonitis", why: "By then bowel is dead.", errorType: "sequencing" },
        { text: "PPI", why: "Not relevant.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Restore flow before the bowel dies.",
      rule: "Restore flow fast.",
    },
    q5: {
      kind: "discrimination",
      stem: "An older woman has left-sided crampy pain then bloody diarrhoea after an episode of low blood pressure.",
      lead: "Most likely?",
      options: [
        { text: "Ischaemic colitis", why: "Correct. Watershed area after low flow." },
        { text: "Haemorrhoids", why: "Would not cause pain after hypotension.", errorType: "discrimination" },
        { text: "Coeliac disease", why: "Not acute or bloody.", errorType: "knowledge" },
        { text: "Hiatus hernia", why: "Upper GI.", errorType: "knowledge" },
        { text: "Acute appendicitis", why: "Right-sided, not bloody.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "The splenic flexure is a watershed zone.",
      rule: "Low flow, left pain, blood: ischaemic colitis.",
    },
  },
  levels: {
    "Blood supply to the bowel falls": { beginner: "Blood to the bowel is cut off" },
    "Mucosa starved of oxygen first": { beginner: "The inner lining runs out of oxygen" },
    "Severe pain with few signs": { beginner: "Terrible pain but a soft belly" },
    "Rising lactate and acidosis": { beginner: "Blood shows the body is short of oxygen" },
    "Full-thickness infarction and perforation": { beginner: "The bowel wall dies and can burst" },
    "Barrier failure and sepsis": { beginner: "Germs get into the blood" },
  },
  enquiry: {
    opening: "Diagnosis is often late. Is there a blood test that could find dying bowel early?",
    questions: [
      {
        question: "Can a biomarker detect mesenteric ischaemia before infarction?",
        status: "unknown",
        answer: {
          beginner: "Scientists are looking for a blood test that shows the bowel is in trouble early, but none is reliable yet.",
          student: "Lactate and D-dimer are not specific; intestinal fatty acid binding protein and others have been studied without a clear winner.",
          advanced: "Studies are small and heterogeneous; CT angiography remains the diagnostic standard.",
        },
        discriminate: "Would a marker released from villus tip cells rise before lactate in patients later proven to have ischaemia?",
        limits: "Low prevalence and mixed controls make accuracy estimates unstable.",
        claims: ["GI-ISC-010"],
      },
    ],
  },
  sources: [S.textbook],
  claims: [
    { id: "GI-ISC-010", text: "Arterial supply and watershed zones, causes of acute, chronic and non-occlusive mesenteric ischaemia and ischaemic colitis, pain out of proportion to signs, lactate limitations, CT angiography, anticoagulation, revascularisation and resection. No NICE guideline covers intestinal ischaemia; textbook verification pending.", source: "physiology-text", review: "unreviewed" },
  ],
};
