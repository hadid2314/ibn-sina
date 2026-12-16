import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Mallory-Weiss tear. Teaching draft, not clinically reviewed.
 * NICE CG141 read on 2026-12-16. Mechanism and natural history need a textbook check.
 */
export const malloryWeissTear: TopicPage = {
  slug: "mallory-weiss-tear",
  vignette: {
    text:
      "A 23-year-old student vomited repeatedly after a night out. On the sixth or seventh retch she brought up streaks of bright red blood, then a small cupful. She now feels well. Pulse 88, blood pressure 124/78, haemoglobin 138 g/L, urea normal.",
    question: "Why did the blood appear only after repeated retching, and how sick is she?",
    reveal:
      "A Mallory-Weiss tear: forceful retching tore the mucosa at the gastro-oesophageal junction. She is haemodynamically stable with normal haemoglobin and urea; the Blatchford score guides whether she needs admission.",
  },
  summary: {
    beginner:
      "Hard, repeated vomiting can tear the lining where the food pipe joins the stomach. It usually bleeds a little and heals by itself.",
    student:
      "A Mallory-Weiss tear is a longitudinal mucosal laceration at or just below the gastro-oesophageal junction, caused by a sudden rise in intra-abdominal and intragastric pressure during retching or vomiting. Haematemesis typically follows non-bloody vomiting. Most stop bleeding spontaneously; risk assessment and endoscopy follow NICE upper GI bleeding guidance.",
    advanced:
      "The tear is mucosal or submucosal, unlike Boerhaave syndrome, where the full thickness of the oesophageal wall ruptures, usually on the left posterolateral distal oesophagus, causing mediastinitis. The history can be identical at the start; the difference is depth.",
  },
  normal: {
    beginner: "When we vomit, the stomach squeezes and the top of the stomach and food pipe relax to let contents out.",
    student:
      "Vomiting needs coordinated relaxation of the lower oesophageal sphincter and upper stomach with forceful contraction of the abdominal wall and diaphragm. The mucosa at the junction is folded and can stretch.",
    advanced: "Retching against a closed upper oesophageal sphincter generates large pressure gradients across the cardia, especially if a hiatus hernia is present.",
  },
  keyPoints: [
    "Classic story: vomiting or retching first, then haematemesis.",
    "Use the Blatchford score at first assessment; consider early discharge if it is 0.",
    "Endoscopy within 24 hours for stable patients, immediately after resuscitation if unstable.",
    "Most tears stop bleeding by themselves.",
    "Severe chest pain, surgical emphysema or shock after vomiting: think of Boerhaave perforation.",
  ],
  mechanism: [
    {
      id: "retching",
      kind: "trigger",
      label: "Forceful retching or vomiting",
      why: {
        beginner: "Repeated, forceful vomiting, often after alcohol.",
        student: "Alcohol, gastroenteritis, hyperemesis or any cause of repeated retching.",
      },
      claims: ["GI-MW-010"],
    },
    {
      id: "pressure",
      kind: "process",
      label: "Sudden pressure rise across the gastro-oesophageal junction",
      from: [{ id: "retching", verb: "generates", type: "causes" }],
      why: "Abdominal wall and diaphragm contract while the junction is distended, stretching the cardia mucosa.",
      claims: ["GI-MW-010"],
    },
    {
      id: "tear",
      kind: "process",
      label: "Longitudinal mucosal tear",
      from: [{ id: "pressure", verb: "splits the mucosa", type: "causes" }],
      predict: "If the tear goes only through the lining, what would you expect to happen to the bleeding over the next day?",
      why: {
        beginner: "The lining splits along its length.",
        student: "The mucosa tears longitudinally at or just below the junction, exposing submucosal vessels.",
      },
      claims: ["GI-MW-010"],
    },
    {
      id: "haematemesis",
      kind: "symptom",
      label: "Haematemesis after vomiting",
      from: [{ id: "tear", verb: "bleeds", type: "causes" }],
      why: "Blood appears after earlier non-bloody vomits because the tear happens during the retching.",
      claims: ["GI-MW-010"],
    },
    {
      id: "selflimit",
      kind: "compensation",
      label: "Bleeding usually stops on its own",
      from: [{ id: "tear", verb: "is superficial", type: "compensates" }],
      uncertain: true,
      why: {
        beginner: "Because the tear is shallow, it usually stops bleeding and heals in a few days.",
        student: "Superficial tears usually clot and heal. A minority need endoscopic haemostasis, more often with coagulopathy or portal hypertension.",
      },
      claims: ["GI-MW-010"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Ongoing bleeding and shock",
      from: [{ id: "haematemesis", verb: "can continue", type: "risk" }],
      why: "Deeper tears or impaired clotting can cause significant blood loss.",
      claims: ["GI-MW-001"],
    },
    {
      id: "boerhaave",
      kind: "complication",
      label: "Full-thickness rupture (Boerhaave) to exclude",
      from: [{ id: "pressure", verb: "if extreme, ruptures the wall", type: "risk" }],
      why: {
        beginner: "Rarely, the whole wall bursts. This is an emergency with severe chest pain.",
        student: "Full-thickness rupture spills gastric contents into the mediastinum: severe chest or upper abdominal pain, surgical emphysema, fever and shock. It is a surgical emergency, not a Mallory-Weiss tear.",
      },
      claims: ["GI-MW-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Alcohol-related vomiting", "Gastroenteritis", "Hyperemesis gravidarum", "Hiatus hernia adds risk"] },
    { label: "Mechanism", items: ["Retching", "Pressure across the cardia", "Longitudinal mucosal tear"] },
    { label: "Presentation", items: ["Vomiting then blood", "Usually small volume", "Often stable"] },
    { label: "Assessment", items: ["Blatchford score", "Full blood count and urea", "Endoscopy within 24 hours"] },
    { label: "Management", items: ["Supportive care", "Antiemetic", "Endoscopic therapy if active bleeding"] },
    { label: "Do not miss", items: ["Boerhaave syndrome", "Varices", "Peptic ulcer"] },
  ],
  presentation: {
    symptoms: [
      { text: "Bright red haematemesis after repeated non-bloody vomiting", node: "haematemesis", presents: ["haematemesis", "vomiting"] },
      { text: "Mild epigastric or lower chest discomfort", node: "tear", presents: ["abdominal-pain"] },
      { text: "Severe chest pain after vomiting (think Boerhaave)", node: "boerhaave" },
    ],
    signs: [
      { text: "Usually haemodynamically stable", node: "selflimit" },
      { text: "Tachycardia or hypotension if bleeding continues", node: "shock", claims: ["GI-MW-001"] },
      { text: "Surgical emphysema in the neck (Boerhaave)", node: "boerhaave" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Blatchford score",
        shows: {
          beginner: "A checklist that estimates how likely someone is to need treatment for the bleed.",
          student: "Uses urea, haemoglobin, blood pressure, pulse, melaena, syncope, liver disease and heart failure. A pre-endoscopy score of 0 may allow early discharge.",
        },
        claims: ["GI-MW-001"],
      },
      { test: "Full blood count, urea, clotting, group and save", shows: "Haemoglobin and urea feed the Blatchford score; urea rises when blood is digested.", node: "shock" },
    ],
    confirmatory: [
      { test: "Upper GI endoscopy", shows: "Within 24 hours if stable, immediately after resuscitation if unstable. Shows the tear and treats active bleeding.", node: "tear", claims: ["GI-MW-002"] },
    ],
    definitive: [
      { test: "CT chest with oral contrast if Boerhaave is suspected", shows: "Mediastinal air or fluid and contrast leak.", node: "boerhaave" },
    ],
  },
  management: {
    immediate: [
      { action: "Assess with ABCDE and the Blatchford score", claims: ["GI-MW-001"] },
      { action: "Resuscitate if unstable; transfuse according to the full clinical picture", claims: ["GI-MW-001"] },
    ],
    firstLine: [
      { action: "Treat the cause of vomiting, with an antiemetic" },
      { action: "Do not give PPIs before endoscopy for suspected non-variceal bleeding", claims: ["GI-MW-003"] },
    ],
    definitive: [{ action: "Endoscopic haemostasis for active bleeding: mechanical clips, or thermal or fibrin/thrombin with adrenaline; never adrenaline alone", claims: ["GI-MW-003"] }],
    escalation: [
      { action: "Rebleeding: repeat endoscopy; interventional radiology if unstable; surgery if not available", claims: ["GI-MW-003"] },
      { action: "Suspected Boerhaave: nil by mouth, broad-spectrum antibiotics, urgent surgical referral" },
    ],
  },
  reasoning: [
    { answer: "Vomiting uses coordinated relaxation of the junction and forceful abdominal contraction." },
    { answer: "Forceful retching raises pressure across the cardia and tears the mucosa longitudinally." },
    { answer: "Exposed submucosal vessels bleed, so blood follows the earlier vomits; most tears are superficial and stop." },
    { answer: "Repeated vomiting then haematemesis in a stable patient, with a tear seen at endoscopy." },
    { answer: "Peptic ulcer, varices, oesophagitis, Boerhaave perforation." },
    { answer: "Blood only after retching favours a tear; liver disease favours varices; severe chest pain and emphysema favour Boerhaave." },
    { answer: "Risk assess with the Blatchford score and arrange endoscopy within 24 hours if admitted." },
    { answer: "Do not dismiss severe pain after vomiting; do not give PPIs before endoscopy for non-variceal bleeding." },
  ],
  twist: {
    change: "Same student, but after vomiting she has severe central chest pain, crackling under the skin of her neck and a temperature of 38.5 °C.",
    consequence: "This suggests Boerhaave syndrome, a full-thickness oesophageal rupture. It is a surgical emergency: CT with contrast, nil by mouth, antibiotics, urgent surgical referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why blood typically appears only after several bouts of vomiting in a Mallory-Weiss tear.",
      prompt: "Think about when the tear happens.",
      keyPoints: ["Retching raises pressure across the gastro-oesophageal junction", "The mucosa stretches and tears during retching", "Before the tear, vomit has no blood", "After the tear, exposed vessels bleed into later vomits"],
      model: "The tear is caused by the retching itself. Repeated forceful contractions raise pressure across the junction until the mucosa splits. Earlier vomits come before the tear, so only later vomits contain blood.",
      rule: "Vomit first, blood second: think tear.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old woman at 10 weeks of pregnancy with severe vomiting brings up a small amount of fresh blood. She is stable.",
      prompt: "What is the likely cause of the blood?",
      keyPoints: ["Mallory-Weiss tear", "Hyperemesis causes repeated retching", "Stable, small volume"],
      model: "A Mallory-Weiss tear caused by repeated retching from hyperemesis gravidarum. She needs risk assessment and treatment of the vomiting.",
      answerLabel: "Mallory-Weiss tear",
      rule: "Any cause of repeated retching can tear the cardia.",
    },
    q3: {
      kind: "investigation",
      stem: "A 40-year-old man has one small haematemesis after vomiting. He is stable, has normal haemoglobin and urea, no melaena and no medical history.",
      lead: "Which tool helps decide whether he can go home?",
      options: [
        { text: "Pre-endoscopy Blatchford score", why: "Correct. A score of 0 supports considering early discharge." },
        { text: "Full Rockall score", why: "The full Rockall score needs endoscopy findings.", errorType: "sequencing" },
        { text: "Glasgow score", why: "That is a pancreatitis severity score.", errorType: "discrimination" },
        { text: "MELD score", why: "For liver disease severity.", errorType: "discrimination" },
        { text: "CURB-65", why: "For pneumonia.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "CG141: Blatchford at first assessment; consider early discharge if the pre-endoscopy score is 0.",
      rule: "Blatchford before the scope, Rockall after.",
    },
    q4: {
      kind: "management",
      stem: "A stable man with suspected Mallory-Weiss tear is admitted for endoscopy tomorrow. A junior doctor prescribes intravenous omeprazole now.",
      lead: "What does NICE advise?",
      options: [
        { text: "Do not give acid suppression before endoscopy in suspected non-variceal bleeding", why: "Correct. CG141 1.4.3." },
        { text: "Give high-dose PPI before endoscopy", why: "NICE advises against this.", errorType: "knowledge" },
        { text: "Give terlipressin", why: "For suspected variceal bleeding.", errorType: "discrimination" },
        { text: "Give tranexamic acid", why: "Not recommended by CG141 for this.", errorType: "knowledge" },
        { text: "Discharge now without endoscopy", why: "He has been admitted; endoscopy within 24 hours applies.", errorType: "application" },
      ],
      correct: 0,
      explanation: "PPIs are offered after endoscopy when there are stigmata of recent haemorrhage, not before.",
      rule: "PPIs after the scope, if stigmata.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 50-year-old man with cirrhosis vomits once, then brings up a large volume of blood. Pulse 120.",
      lead: "Which cause must be assumed first?",
      options: [
        { text: "Variceal bleeding", why: "Correct. Cirrhosis and a large bleed mean terlipressin and antibiotics now." },
        { text: "Mallory-Weiss tear", why: "Possible, but missing varices is more dangerous.", errorType: "discrimination" },
        { text: "Boerhaave syndrome", why: "Presents with pain and emphysema rather than large haematemesis.", errorType: "discrimination" },
        { text: "Oesophagitis", why: "Rarely causes a large bleed with shock.", errorType: "discrimination" },
        { text: "Swallowed blood from the nose", why: "Does not explain shock in cirrhosis.", errorType: "application" },
      ],
      correct: 0,
      explanation: "In cirrhosis, treat a significant upper GI bleed as variceal until endoscopy shows otherwise.",
      rule: "Liver disease plus big bleed: varices until proven otherwise.",
      safetyCritical: true,
    },
  },
  levels: {
    "Forceful retching or vomiting": { beginner: "Hard, repeated vomiting" },
    "Sudden pressure rise across the gastro-oesophageal junction": { beginner: "Pressure surges where the food pipe meets the stomach" },
    "Longitudinal mucosal tear": { beginner: "The lining tears" },
    "Haematemesis after vomiting": { beginner: "Blood in the vomit after the retching" },
    "Bleeding usually stops on its own": { beginner: "It usually stops bleeding by itself" },
    "Ongoing bleeding and shock": { beginner: "Sometimes the bleeding carries on" },
    "Full-thickness rupture (Boerhaave) to exclude": { beginner: "Rarely the whole wall bursts" },
    "Abdominal wall and diaphragm contract while the junction is distended, stretching the cardia mucosa.": {
      advanced: "A hiatus hernia is often found at endoscopy in people with tears, and is thought to concentrate the pressure gradient at the junction. The strength of this association needs a textbook or primary-source check.",
    },
  },
  enquiry: {
    opening: "This condition is defined by depth. Asking why the same force tears one layer in one person and the whole wall in another is the interesting question.",
    questions: [
      {
        question: "Why do most tears stay in the mucosa, while a few go through the whole wall?",
        status: "unknown",
        answer: {
          beginner: "We do not fully know. The force and the strength of the wall both matter.",
          student: "Proposed factors are the size of the pressure surge, whether the upper oesophageal sphincter is closed, and the health of the wall.",
          advanced: "Boerhaave tears typically occur in the distal left posterolateral wall, where the muscle layer is thought to be weaker. Why the same mechanism produces mucosal tears in most people is not well studied.",
        },
        limits: "Both conditions are uncommon and happen without warning, so direct measurement is impractical.",
      },
    ],
    discovery: {
      title: "Naming the tear",
      body: "Kenneth Mallory and Soma Weiss described bleeding from tears at the cardia in people who had vomited after heavy drinking, in 1929, from autopsy findings. Today the diagnosis is made at endoscopy in the living. How does the way a condition is first seen (at autopsy) bias our picture of how severe it is?",
      status: "established",
    },
  },
  sources: [S.cg141, S.textbook],
  claims: [
    { id: "GI-MW-001", text: "Blatchford score at first assessment; consider early discharge at 0; transfusion on the full clinical picture.", source: "nice-cg141", locator: "Recommendations 1.1.1, 1.1.2 and 1.2.2", review: "unreviewed" },
    { id: "GI-MW-002", text: "Endoscopy immediately after resuscitation if unstable with severe bleeding; within 24 hours for others.", source: "nice-cg141", locator: "Recommendations 1.3.1 and 1.3.2", review: "unreviewed" },
    { id: "GI-MW-003", text: "No acid suppression before endoscopy for suspected non-variceal bleeding; no adrenaline monotherapy; mechanical, thermal or fibrin/thrombin with adrenaline; repeat endoscopy for rebleeding; interventional radiology if unstable.", source: "nice-cg141", locator: "Recommendations 1.4.1 to 1.4.7", review: "unreviewed" },
    { id: "GI-MW-010", text: "Mechanism, natural history and Boerhaave distinction: retching, pressure gradient, longitudinal mucosal tear, spontaneous haemostasis, full-thickness rupture.", source: "physiology-text", review: "unreviewed" },
  ],
};
