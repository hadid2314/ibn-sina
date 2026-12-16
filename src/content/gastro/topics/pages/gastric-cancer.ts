import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Gastric cancer. Teaching draft, not clinically reviewed.
 * NICE NG12 and NG83 read on 2026-12-16.
 */
export const gastricCancer: TopicPage = {
  slug: "gastric-cancer",
  vignette: {
    text:
      "A 69-year-old woman feels full after a few mouthfuls and has lost 8 kg over 4 months. She has a vague ache in her upper abdomen and feels tired. Haemoglobin 96 g/L with a low mean cell volume. On examination there is a firm node above her left collarbone.",
    question: "What links early fullness, iron deficiency and a node in the neck, and what is the next step?",
    reveal:
      "Gastric cancer: a tumour stiffens the stomach wall and bleeds slowly, and the left supraclavicular node (Virchow node) suggests lymphatic spread. Age 55 and over with weight loss and upper abdominal pain needs a suspected cancer pathway referral for endoscopy and biopsy.",
  },
  summary: {
    beginner:
      "Stomach cancer usually grows slowly and quietly. People feel full quickly, lose weight, and may become anaemic from slow bleeding. It is often found late.",
    student:
      "Most gastric cancers are adenocarcinomas. Chronic H pylori infection is the main risk factor, through atrophic gastritis and intestinal metaplasia. Presentation is usually late, with dyspepsia, early satiety, weight loss and anaemia. Diagnosis is endoscopy and biopsy, staging with CT and staging laparoscopy, and treatment for curable disease is chemotherapy before and after gastrectomy.",
    advanced:
      "The intestinal type follows the Correa cascade (gastritis, atrophy, intestinal metaplasia, dysplasia, carcinoma); the diffuse type infiltrates without forming glands, can thicken the whole stomach wall (linitis plastica), and includes hereditary cases with CDH1 (E-cadherin) mutations.",
  },
  normal: {
    beginner: "The stomach stretches to hold a meal, mixes it with acid and passes it on slowly.",
    student:
      "The fundus relaxes to accommodate a meal (receptive relaxation), the antrum grinds, and the pylorus meters chyme into the duodenum. The mucosa secretes acid, pepsinogen and intrinsic factor.",
    advanced: "Accommodation is a vagally mediated reflex; a stiff, infiltrated wall cannot relax, which is the basis of early satiety in diffuse cancers.",
  },
  keyPoints: [
    "Refer on the suspected cancer pathway for dysphagia, or age 55 and over with weight loss and upper abdominal pain, reflux or dyspepsia.",
    "Consider referral for an upper abdominal mass consistent with stomach cancer.",
    "Chronic H pylori infection is the major risk factor.",
    "Potentially curable gastric cancer: staging laparoscopy, then chemotherapy before and after surgery.",
    "Gastric outlet obstruction: uncovered self-expanding metal stent or palliative surgery.",
  ],
  mechanism: [
    {
      id: "hp",
      kind: "trigger",
      label: "Chronic H pylori infection and other risks",
      why: {
        beginner: "A long-standing stomach germ infection is the main cause. Smoking, salty and smoked food and family history add risk.",
        student: "Decades of H pylori infection cause chronic inflammation. Other risks include smoking, diets high in salt and preserved foods, pernicious anaemia and family history.",
      },
      claims: ["GI-GC-007"],
    },
    {
      id: "atrophy",
      kind: "process",
      label: "Atrophic gastritis and intestinal metaplasia",
      from: [{ id: "hp", verb: "destroys glands", type: "causes" }],
      why: "Chronic inflammation destroys gastric glands (atrophy) and the lining is replaced by intestinal-type cells. Acid output falls.",
      claims: ["GI-GC-007"],
    },
    {
      id: "carcinoma",
      kind: "process",
      label: "Dysplasia, then adenocarcinoma",
      from: [{ id: "atrophy", verb: "progresses through", type: "risk" }],
      why: {
        beginner: "Over years some cells become abnormal and turn into cancer.",
        student: "A minority of metaplastic areas accumulate mutations, become dysplastic and then invasive.",
      },
      uncertain: true,
      claims: ["GI-GC-007"],
    },
    {
      id: "wall",
      kind: "process",
      label: "Tumour stiffens the wall and narrows the outlet",
      from: [{ id: "carcinoma", verb: "infiltrates", type: "causes" }],
      predict: "If the stomach wall cannot stretch, what happens when someone starts eating?",
      why: "Infiltration stops the fundus relaxing to accept food. A tumour near the pylorus narrows the outlet.",
      claims: ["GI-GC-007"],
    },
    {
      id: "satiety",
      kind: "symptom",
      label: "Early satiety, dyspepsia, upper abdominal pain",
      from: [{ id: "wall", verb: "prevents accommodation", type: "causes" }],
      why: {
        beginner: "The stomach cannot stretch, so people feel full after a few mouthfuls.",
        student: "Without accommodation, intragastric pressure rises quickly as food enters, causing fullness and discomfort.",
      },
      claims: ["GI-GC-001"],
    },
    {
      id: "weight",
      kind: "symptom",
      label: "Weight loss",
      from: [
        { id: "satiety", verb: "reduces intake", type: "causes" },
        { id: "carcinoma", verb: "drives cachexia", type: "causes" },
      ],
      why: "Lower intake plus cancer-related catabolism.",
      claims: ["GI-GC-001"],
    },
    {
      id: "bleed",
      kind: "lab",
      label: "Iron deficiency anaemia",
      from: [{ id: "carcinoma", verb: "bleeds slowly", type: "causes" }],
      why: "The ulcerated tumour surface bleeds slowly. Low haemoglobin with upper abdominal pain at 55 or over is a NICE reason to consider endoscopy.",
      claims: ["GI-GC-002"],
    },
    {
      id: "vomit",
      kind: "symptom",
      label: "Vomiting from outlet obstruction",
      from: [{ id: "wall", verb: "blocks the pylorus", type: "causes" }],
      why: "Antral tumours narrow the outlet, causing vomiting of food eaten hours earlier.",
      claims: ["GI-GC-006"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Spread: Virchow node, liver, peritoneum, ovaries",
      from: [{ id: "carcinoma", verb: "spreads", type: "causes" }],
      why: {
        beginner: "The cancer can spread to a gland above the left collarbone, the liver and the lining of the belly.",
        student: "Lymphatic spread reaches the left supraclavicular node via the thoracic duct. Peritoneal spread causes ascites and can seed the ovaries (Krukenberg tumour). This is why staging laparoscopy is offered.",
      },
      claims: ["GI-GC-003"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["H pylori", "Smoking", "Salty and preserved food", "Pernicious anaemia", "Family history and CDH1"] },
    { label: "Mechanism", items: ["Atrophic gastritis", "Intestinal metaplasia", "Dysplasia", "Adenocarcinoma"] },
    { label: "Symptoms", items: ["Early satiety", "Dyspepsia", "Weight loss", "Vomiting", "Anaemia"] },
    { label: "Signs", items: ["Epigastric mass", "Virchow node", "Ascites", "Jaundice from liver spread"] },
    { label: "Tests", items: ["Endoscopy and biopsy", "CT", "Staging laparoscopy", "HER2 if advanced"] },
    { label: "Management", items: ["MDT", "Chemotherapy before and after gastrectomy", "D2 lymph node dissection", "Stent or bypass for obstruction", "Palliative care"] },
  ],
  presentation: {
    symptoms: [
      { text: "Early fullness and loss of appetite", node: "satiety", presents: ["nausea"] },
      { text: "Upper abdominal pain or dyspepsia", node: "satiety", presents: ["abdominal-pain"], claims: ["GI-GC-001"] },
      { text: "Unintentional weight loss", node: "weight", presents: ["weight-loss"], claims: ["GI-GC-001"] },
      { text: "Vomiting", node: "vomit", presents: ["vomiting"], claims: ["GI-GC-002"] },
      { text: "Vomiting blood or black stools", node: "bleed", presents: ["haematemesis", "melaena"], claims: ["GI-GC-002"] },
    ],
    signs: [
      { text: "Upper abdominal mass", node: "wall", presents: ["abdominal-mass"], claims: ["GI-GC-001"] },
      { text: "Left supraclavicular node", node: "spread" },
      { text: "Ascites", node: "spread", presents: ["abdominal-distension"] },
    ],
    labs: [{ text: "Iron deficiency anaemia or raised platelet count", node: "bleed", claims: ["GI-GC-002"] }],
  },
  investigations: {
    initial: [
      { test: "Suspected cancer pathway referral for upper GI endoscopy", shows: "For dysphagia, or 55 and over with weight loss and upper GI symptoms; consider for an upper abdominal mass.", node: "satiety", claims: ["GI-GC-001"] },
      { test: "Full blood count", shows: "Anaemia or raised platelets.", node: "bleed", claims: ["GI-GC-002"] },
    ],
    confirmatory: [{ test: "Endoscopy with multiple biopsies", shows: "Confirms adenocarcinoma and its type.", node: "carcinoma" }],
    definitive: [
      { test: "CT chest, abdomen and pelvis", shows: "Local extent, nodes, liver and lung spread.", node: "spread" },
      { test: "Staging laparoscopy for potentially curable cancer", shows: "Finds peritoneal spread that CT can miss.", node: "spread", claims: ["GI-GC-003"] },
      { test: "HER2 testing in advanced adenocarcinoma", shows: "Decides whether HER2-targeted therapy is an option.", claims: ["GI-GC-003"] },
    ],
  },
  management: {
    immediate: [
      { action: "Nutritional assessment and specialist dietetic support", claims: ["GI-GC-005"] },
      { action: "Treat anaemia and look for bleeding" },
    ],
    firstLine: [{ action: "Review in a specialist oesophago-gastric multidisciplinary meeting with a clinical nurse specialist", claims: ["GI-GC-004"] }],
    definitive: [
      { action: "Chemotherapy before and after surgery for people having radical gastrectomy", claims: ["GI-GC-004"] },
      { action: "Consider D2 lymph node dissection at curative gastrectomy", claims: ["GI-GC-004"] },
    ],
    escalation: [
      { action: "Advanced disease: palliative combination chemotherapy if fit, with targeted or immune therapy depending on HER2 and PD-L1", claims: ["GI-GC-006"] },
      { action: "Outlet obstruction: uncovered self-expanding metal stent or palliative surgery", claims: ["GI-GC-006"] },
    ],
  },
  reasoning: [
    { answer: "The stomach accommodates meals, mixes with acid and empties through the pylorus." },
    { answer: "Chronic H pylori gastritis leads through atrophy and metaplasia to dysplasia and adenocarcinoma." },
    { answer: "A stiff wall causes early satiety; bleeding causes anaemia; outlet narrowing causes vomiting; spread causes nodes, ascites and liver disease." },
    { answer: "Older person with dyspepsia, early satiety, weight loss and iron deficiency; a mass on endoscopy with malignant biopsy." },
    { answer: "Peptic ulcer, oesophageal cancer, pancreatic cancer, functional dyspepsia, gastric lymphoma." },
    { answer: "Weight loss, anaemia and age point away from benign dyspepsia." },
    { answer: "Suspected cancer pathway referral for endoscopy with biopsy." },
    { answer: "Do not keep prescribing PPIs to people over 55 with weight loss; follow gastric ulcers to healing." },
  ],
  twist: {
    change: "Same symptoms in a 32-year-old whose mother and uncle both had stomach cancer in their 40s.",
    consequence: "Young age and family clustering suggest a hereditary diffuse gastric cancer syndrome. She needs specialist and genetic referral, not reassurance because of her age.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why stomach cancer can cause early satiety before it blocks the outlet.",
      prompt: "Think about what the stomach normally does as food arrives.",
      keyPoints: ["The fundus normally relaxes to accommodate a meal", "Tumour infiltration stiffens the wall", "A stiff stomach cannot relax", "Pressure rises quickly with small volumes", "Fullness is felt early"],
      model: "Normally the fundus relaxes as food arrives, so pressure stays low. A tumour infiltrating the wall stiffens it, so it cannot relax; pressure rises after a few mouthfuls and the person feels full.",
      rule: "A stomach that cannot stretch fills early.",
    },
    q2: {
      kind: "recognition",
      stem: "A 74-year-old man with weight loss has a hard, non-tender lymph node in the left supraclavicular fossa.",
      prompt: "Which abdominal cancers drain to this node, and why?",
      keyPoints: ["Virchow node", "Gastric cancer most classically", "Lymph from the abdomen drains via the thoracic duct", "The thoracic duct enters the venous system at the left neck"],
      model: "A Virchow node. Abdominal lymph drains through the thoracic duct, which joins the venous system at the left jugulosubclavian junction, so gastric and other abdominal cancers can spread to the left supraclavicular node.",
      answerLabel: "Virchow node: abdominal cancer, classically gastric",
      rule: "Left supraclavicular node: look in the abdomen.",
    },
    q3: {
      kind: "investigation",
      stem: "A 66-year-old man has CT-staged gastric adenocarcinoma with no distant spread. Surgery is being planned with curative intent.",
      lead: "Which further staging test should be offered?",
      options: [
        { text: "Staging laparoscopy", why: "Correct. NICE offers it to all with potentially curable gastric cancer." },
        { text: "PET-CT for everyone", why: "For gastric cancer, PET-CT is considered only if metastatic disease is suspected.", errorType: "discrimination" },
        { text: "Barium meal", why: "Adds nothing after endoscopy and CT.", errorType: "knowledge" },
        { text: "Tumour markers", why: "Not a staging test.", errorType: "knowledge" },
        { text: "No further tests", why: "Peritoneal spread is often missed on CT.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "NG83 1.3.5: offer staging laparoscopy to all people with potentially curable gastric cancer.",
      rule: "Look inside the abdomen before a curative gastrectomy.",
    },
    q4: {
      kind: "management",
      stem: "A 60-year-old woman has resectable gastric adenocarcinoma and is fit for surgery.",
      lead: "Which treatment plan does NICE recommend?",
      options: [
        { text: "Chemotherapy before and after surgery", why: "Correct. NG83 1.4.10." },
        { text: "Surgery alone", why: "Perioperative chemotherapy is offered to people having radical resection.", errorType: "knowledge" },
        { text: "Radiotherapy alone", why: "Not radical treatment for gastric cancer.", errorType: "knowledge" },
        { text: "Endoscopic stent", why: "For palliation of obstruction.", errorType: "application" },
        { text: "H pylori eradication only", why: "Does not treat an established cancer.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "NICE: offer chemotherapy before and after surgery to people with gastric cancer who are having radical surgical resection.",
      rule: "Curative gastrectomy is sandwiched by chemotherapy.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 61-year-old man has dyspepsia for 6 months despite PPI, with no weight loss. Haemoglobin is normal and platelets are raised. He has also had nausea.",
      lead: "What does NICE suggest?",
      options: [
        { text: "Consider non-urgent direct access upper GI endoscopy", why: "Correct. 55 or over with raised platelets and nausea, or treatment-resistant dyspepsia." },
        { text: "Suspected cancer pathway referral", why: "He does not have dysphagia or weight loss, which define that route.", errorType: "threshold" },
        { text: "Double the PPI and review in 3 months", why: "Treatment-resistant dyspepsia at 55 or over warrants endoscopy.", errorType: "threshold" },
        { text: "Reassure", why: "Ignores raised platelets and resistant symptoms.", errorType: "reading" },
        { text: "Abdominal ultrasound", why: "Does not assess the stomach lining.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "NG12 1.2.9 lists treatment-resistant dyspepsia, and raised platelets with nausea, as reasons to consider non-urgent direct access endoscopy at 55 or over.",
      rule: "Know the difference between refer and consider endoscopy.",
    },
  },
  levels: {
    "Chronic H pylori infection and other risks": { beginner: "A long-standing stomach germ and other risks" },
    "Atrophic gastritis and intestinal metaplasia": { beginner: "The stomach lining thins and changes type" },
    "Dysplasia, then adenocarcinoma": { beginner: "Cells become abnormal, then cancer" },
    "Tumour stiffens the wall and narrows the outlet": { beginner: "The cancer makes the stomach stiff and narrows its exit" },
    "Early satiety, dyspepsia, upper abdominal pain": { beginner: "Feeling full quickly, indigestion, upper tummy pain" },
    "Weight loss": { beginner: "Losing weight without trying" },
    "Iron deficiency anaemia": { beginner: "Low iron from slow bleeding" },
    "Vomiting from outlet obstruction": { beginner: "Vomiting because food cannot leave the stomach" },
    "Spread: Virchow node, liver, peritoneum, ovaries": { beginner: "Spread to a neck gland, the liver and the belly lining" },
    "Chronic inflammation destroys gastric glands (atrophy) and the lining is replaced by intestinal-type cells. Acid output falls.": {
      advanced: "Low acid allows other bacteria to colonise and may increase formation of carcinogenic N-nitroso compounds. Eradicating H pylori before atrophy is extensive is thought to reduce cancer risk; after metaplasia is established the benefit is less clear.",
    },
    "Infiltration stops the fundus relaxing to accept food. A tumour near the pylorus narrows the outlet.": {
      advanced: "Diffuse-type tumours spread through the submucosa with little mucosal change, so endoscopy can look near normal while the wall is rigid; deep biopsies may be needed.",
    },
  },
  enquiry: {
    opening: "Stomach cancer has become much less common in the UK over a century. Asking why tells us a lot about its causes.",
    questions: [
      {
        question: "Why has stomach cancer become less common in countries like the UK?",
        status: "emerging",
        answer: {
          beginner: "Fewer people catch the stomach germ in childhood, and food is stored in fridges rather than salted or smoked.",
          student: "Falling H pylori infection with better sanitation, and refrigeration replacing salting and smoking, are the leading explanations.",
          advanced: "Junctional (cardia) adenocarcinoma has not fallen in the same way, consistent with a different cause linked to reflux and obesity.",
        },
        discriminate: "Compare trends in non-cardia and cardia cancer within the same population.",
      },
      {
        question: "Does eradicating H pylori prevent stomach cancer?",
        status: "emerging",
        answer: {
          beginner: "Studies suggest it helps, especially if done early.",
          student: "Trials in high-incidence populations suggest eradication reduces gastric cancer, particularly before atrophy and metaplasia are established.",
          advanced: "Whether population screen-and-treat is worthwhile in low-incidence countries such as the UK is debated, weighing benefit against antibiotic resistance.",
        },
        limits: "Most trials are from high-incidence East Asian populations; results may not transfer.",
      },
    ],
  },
  sources: [S.ng12, S.ng83, S.textbook],
  claims: [
    { id: "GI-GC-001", text: "Consider suspected cancer pathway referral for an upper abdominal mass consistent with stomach cancer; refer for dysphagia, or aged 55 and over with weight loss and upper abdominal pain, reflux or dyspepsia.", source: "nice-ng12", locator: "Recommendations 1.2.6 and 1.2.7", review: "unreviewed" },
    { id: "GI-GC-002", text: "Consider non-urgent direct access endoscopy for haematemesis; and at 55 or over for treatment-resistant dyspepsia, upper abdominal pain with low haemoglobin, raised platelets with listed symptoms, or nausea or vomiting with listed symptoms.", source: "nice-ng12", locator: "Recommendations 1.2.8 and 1.2.9", review: "unreviewed" },
    { id: "GI-GC-003", text: "Offer staging laparoscopy to all with potentially curable gastric cancer; PET-CT only if metastatic disease suspected and it guides management; HER2 testing in advanced adenocarcinoma.", source: "nice-ng83", locator: "Recommendations 1.3.5, 1.3.7 and 1.3.8", review: "unreviewed" },
    { id: "GI-GC-004", text: "MDT review and clinical nurse specialist; chemotherapy before and after surgery for radical resection; consider D2 lymph node dissection.", source: "nice-ng83", locator: "Recommendations 1.1.1, 1.2.1, 1.4.10 and 1.4.12", review: "unreviewed" },
    { id: "GI-GC-005", text: "Nutritional assessment and specialist dietetic support.", source: "nice-ng83", locator: "Recommendation 1.6.1", review: "unreviewed" },
    { id: "GI-GC-006", text: "Palliative combination chemotherapy for untreated advanced disease (performance status 0 to 2); HER2- and PD-L1-dependent options in linked appraisals; uncovered self-expanding metal stents or palliative surgery for outflow obstruction.", source: "nice-ng83", locator: "Recommendations 1.5.4, 1.5.8 to 1.5.10 and 1.5.24", review: "unreviewed" },
    { id: "GI-GC-007", text: "Mechanism: H pylori, atrophic gastritis, intestinal metaplasia, dysplasia, accommodation, Virchow node and peritoneal spread, epidemiological trends.", source: "physiology-text", review: "unreviewed" },
  ],
};
