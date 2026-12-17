import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Hiatus hernia. Teaching draft, not clinically reviewed.
 * NICE CG184 (reflux management) and NG12 1.2.1 read 2026-12-16/17.
 * Anatomy, types and paraoesophageal complications rest on textbook teaching (check pending).
 */
export const hiatusHernia: TopicPage = {
  slug: "hiatus-hernia",
  vignette: {
    text:
      "A 62-year-old woman with a BMI of 34 has had heartburn for years, worse when she bends over or lies flat after supper. She now wakes coughing with a sour taste in her mouth. An endoscopy for her symptoms reports 'a 4 cm sliding hiatus hernia with grade B oesophagitis'.",
    question: "Why does part of the stomach sliding above the diaphragm make reflux worse?",
    reveal:
      "A sliding hiatus hernia moves the gastro-oesophageal junction above the diaphragm, so the crural 'pinch' no longer supports the lower oesophageal sphincter, and a pocket of acid sits above the diaphragm ready to reflux. Treat the reflux: lifestyle change, weight loss and a PPI. A rolling (paraoesophageal) hernia is different: it can twist and strangulate.",
  },
  summary: {
    beginner:
      "A hiatus hernia is when part of the stomach pushes up through the gap in the diaphragm where the food pipe passes. It often causes heartburn. Most need only treatment for reflux.",
    student:
      "Sliding hiatus hernia (most common): the gastro-oesophageal junction moves above the diaphragm, weakening the anti-reflux barrier and causing GORD. Rolling (paraoesophageal) hernia: the junction stays in place but part of the fundus rolls up beside the oesophagus; it can cause obstruction, volvulus and strangulation. Risks include obesity, age, pregnancy and raised intra-abdominal pressure. Often found on endoscopy or imaging. Manage reflux as per NICE CG184 (lifestyle, PPI, fundoplication in selected people); symptomatic paraoesophageal hernias are considered for surgery.",
    advanced:
      "The anti-reflux barrier has two components: the intrinsic LOS and the extrinsic crural diaphragm. Axial separation of these in a sliding hernia lowers barrier pressure and creates an acid pocket that refluxes during transient LOS relaxations.",
  },
  normal: {
    beginner: "The food pipe passes through a gap in the diaphragm to join the stomach. The diaphragm muscle helps keep the valve shut.",
    student:
      "The oesophagus passes through the oesophageal hiatus formed by the right crus. The phreno-oesophageal ligament anchors the gastro-oesophageal junction just below the diaphragm. The LOS and crural diaphragm together resist reflux.",
    advanced: "The angle of His and intra-abdominal position of the LOS add to the barrier by allowing abdominal pressure to compress the sphincter.",
  },
  keyPoints: [
    "Sliding: junction moves up, reflux. Rolling: stomach rolls beside the oesophagus, risk of strangulation.",
    "Risks: obesity, age, pregnancy, raised abdominal pressure.",
    "Treat reflux: lifestyle advice, full-dose PPI for 4 or 8 weeks.",
    "Laparoscopic fundoplication can be considered in selected people.",
    "Dysphagia needs a suspected cancer pathway referral.",
  ],
  mechanism: [
    {
      id: "pressure",
      kind: "trigger",
      label: "Raised abdominal pressure and weak hiatus",
      why: {
        beginner: "Extra weight, pregnancy or straining push the stomach upwards through a widened gap.",
        student: "Obesity, pregnancy, ageing and laxity of the phreno-oesophageal ligament widen the hiatus.",
      },
      claims: ["GI-HH-010"],
    },
    {
      id: "sliding",
      kind: "process",
      label: "Sliding hernia: junction moves above the diaphragm",
      from: [{ id: "pressure", verb: "pushes the gastro-oesophageal junction up as a", type: "causes" }],
      predict: "If the diaphragm no longer squeezes the sphincter, what happens when the stomach is full and the person lies down?",
      why: "The crural diaphragm no longer supports the LOS.",
      claims: ["GI-HH-010"],
    },
    {
      id: "barrier",
      kind: "process",
      label: "Weaker anti-reflux barrier and an acid pocket above the diaphragm",
      from: [{ id: "sliding", verb: "separates the sphincter from the crura, creating", type: "causes" }],
      why: "Acid refluxes more easily, especially lying down or bending.",
      claims: ["GI-HH-010"],
    },
    {
      id: "gord",
      kind: "symptom",
      label: "Heartburn, regurgitation, night cough",
      from: [{ id: "barrier", verb: "allows acid reflux causing", type: "causes" }],
      why: "Reflux symptoms are managed as GORD with lifestyle change and acid suppression.",
      claims: ["GI-HH-001", "GI-HH-002"],
    },
    {
      id: "oesophagitis",
      kind: "complication",
      label: "Oesophagitis, stricture, Barrett oesophagus",
      from: [{ id: "gord", verb: "with prolonged exposure causes", type: "risk" }],
      why: "Severe oesophagitis needs 8 weeks of full-dose PPI then maintenance.",
      claims: ["GI-HH-002"],
    },
    {
      id: "rolling",
      kind: "process",
      label: "Rolling hernia: fundus beside the oesophagus",
      from: [{ id: "pressure", verb: "can push the fundus up as a", type: "causes" }],
      why: "The junction stays put; reflux is less prominent.",
      claims: ["GI-HH-010"],
    },
    {
      id: "strangulation",
      kind: "complication",
      label: "Gastric volvulus and strangulation",
      from: [{ id: "rolling", verb: "can twist, causing", type: "risk" }],
      why: "Severe chest or epigastric pain, retching without vomiting and inability to pass an NG tube: emergency.",
      claims: ["GI-HH-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Sliding (most)", "Rolling (paraoesophageal)", "Mixed"] },
    { label: "Risks", items: ["Obesity", "Older age", "Pregnancy", "Chronic cough", "Straining"] },
    { label: "Features", items: ["Heartburn", "Regurgitation", "Night cough", "Dysphagia", "Chest pain in rolling hernia"] },
    { label: "Management", items: ["Weight loss", "Raise head of bed", "PPI", "Fundoplication", "Repair of rolling hernia"] },
  ],
  presentation: {
    symptoms: [
      { text: "Heartburn worse bending or lying down", node: "gord", presents: ["abdominal-pain"], claims: ["GI-HH-001"] },
      { text: "Regurgitation and night cough", node: "gord", presents: ["vomiting"] },
      { text: "Difficulty swallowing", node: "oesophagitis", presents: ["swallowing-problems"], claims: ["GI-HH-003"] },
      { text: "Severe pain and retching in a rolling hernia", node: "strangulation", presents: ["nausea"] },
    ],
    signs: [
      { text: "Usually no signs", node: "sliding" },
    ],
    labs: [
      { text: "Usually normal; anaemia from oesophagitis or Cameron ulcers", node: "oesophagitis" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Endoscopy when indicated (for example alarm features or 55 and over with weight loss)",
        shows: {
          beginner: "A camera test shows the hernia and any damage to the food pipe.",
          student: "Shows hernia size, oesophagitis and Barrett oesophagus; dysphagia needs a suspected cancer pathway referral.",
        },
        node: "oesophagitis",
        claims: ["GI-HH-003"],
      },
    ],
    confirmatory: [
      { test: "Barium swallow or CT", shows: "Defines the type of hernia, especially paraoesophageal.", node: "rolling" },
    ],
    definitive: [
      { test: "pH monitoring and manometry before surgery", shows: "Confirms acid reflux and checks oesophageal motility.", node: "barrier", claims: ["GI-HH-002"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected strangulated rolling hernia: emergency surgical assessment", claims: ["GI-HH-010"] },
    ],
    firstLine: [
      { action: "Lifestyle advice: weight loss, avoid precipitants, raise head of bed, eat main meal well before bed", claims: ["GI-HH-001"] },
      { action: "Full-dose PPI for 4 or 8 weeks; lowest effective dose if symptoms recur", claims: ["GI-HH-002"] },
    ],
    definitive: [
      { action: "Consider laparoscopic fundoplication for confirmed acid reflux responding to PPI when the person does not wish to continue or cannot tolerate acid suppression", claims: ["GI-HH-002"] },
    ],
    escalation: [
      { action: "Symptomatic paraoesophageal hernia: surgical repair considered", claims: ["GI-HH-010"] },
    ],
  },
  reasoning: [
    { answer: "The LOS and crural diaphragm together form the anti-reflux barrier." },
    { answer: "A sliding hernia separates them; a rolling hernia puts stomach beside the oesophagus." },
    { answer: "Sliding: reflux. Rolling: obstruction, volvulus, strangulation." },
    { answer: "Obese older person with long-standing reflux; hernia found on endoscopy." },
    { answer: "GORD without hernia, peptic ulcer, cardiac pain, oesophageal cancer." },
    { answer: "Dysphagia, weight loss or bleeding need urgent investigation." },
    { answer: "Lifestyle, PPI, fundoplication in selected people; repair symptomatic rolling hernias." },
    { answer: "Do not attribute dysphagia to a hernia without excluding cancer." },
  ],
  twist: {
    change: "A 75-year-old woman with a known rolling hiatus hernia has sudden severe chest pain and retches without bringing anything up.",
    consequence: "Possible gastric volvulus with strangulation: exclude cardiac causes in parallel and arrange emergency surgical assessment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a sliding hiatus hernia worsens reflux.",
      prompt: "Two parts make the barrier.",
      keyPoints: ["Barrier is LOS plus crural diaphragm", "Sliding hernia moves the LOS above the crura", "Loss of extrinsic squeeze lowers barrier pressure", "Acid pocket in the hernia refluxes easily"],
      model: "The anti-reflux barrier is the LOS plus the squeeze of the crural diaphragm. A sliding hernia lifts the LOS above the crura, removing that squeeze, and leaves a pocket of acid above the diaphragm that refluxes easily, especially lying down.",
      rule: "Separate sphincter from diaphragm, lose the seal.",
    },
    q2: {
      kind: "recognition",
      stem: "A 50-year-old has heartburn and a small sliding hiatus hernia on endoscopy with mild oesophagitis.",
      prompt: "How is this managed?",
      keyPoints: ["Treat as GORD", "Lifestyle advice", "Full-dose PPI 4 or 8 weeks", "Step down to lowest effective dose"],
      model: "Manage as GORD: lifestyle advice and a full-dose PPI for 4 or 8 weeks, then the lowest dose that controls symptoms.",
      answerLabel: "Treat the reflux",
      rule: "Sliding hernia: treat the reflux.",
    },
    q3: {
      kind: "investigation",
      stem: "A 60-year-old with a known hiatus hernia develops difficulty swallowing solids.",
      lead: "What is needed?",
      options: [
        { text: "Suspected cancer pathway referral", why: "Correct. NG12 1.2.1: dysphagia." },
        { text: "Double PPI dose and review in 3 months", why: "Delays cancer assessment.", errorType: "threshold" },
        { text: "Attribute it to the hernia", why: "Dysphagia must be investigated.", errorType: "application" },
        { text: "Barium swallow in 6 months", why: "Too slow.", errorType: "threshold" },
        { text: "Antacids only", why: "Ignores a red flag.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Dysphagia at any age is a suspected cancer pathway referral.",
      rule: "Dysphagia: refer urgently.",
    },
    q4: {
      kind: "management",
      stem: "A man with confirmed acid reflux and a sliding hernia responds well to PPI but does not want lifelong tablets.",
      lead: "What may be considered?",
      options: [
        { text: "Laparoscopic fundoplication", why: "Correct. CG184." },
        { text: "Oesophagectomy", why: "Far too radical.", errorType: "threshold" },
        { text: "Stop PPI with no alternative", why: "Symptoms will return.", errorType: "application" },
        { text: "Antibiotics", why: "Not relevant.", errorType: "knowledge" },
        { text: "Gastric bypass for everyone", why: "Not the recommendation.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Fundoplication wraps the fundus around the lower oesophagus and repairs the hiatus.",
      rule: "PPI works but unwanted: consider fundoplication.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which hernia carries the risk of strangulation?",
      lead: "Choose one.",
      options: [
        { text: "Rolling (paraoesophageal) hiatus hernia", why: "Correct." },
        { text: "Small sliding hiatus hernia", why: "Mainly causes reflux.", errorType: "discrimination" },
        { text: "Umbilical hernia in a baby", why: "Usually closes spontaneously.", errorType: "discrimination" },
        { text: "Diastasis recti", why: "Not a true hernia.", errorType: "discrimination" },
        { text: "Barrett oesophagus", why: "Not a hernia.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The fundus can twist (volvulus) and lose its blood supply.",
      rule: "Rolling can strangle.",
    },
  },
  levels: {
    "Raised abdominal pressure and weak hiatus": { beginner: "Pressure pushes up through a weak gap" },
    "Sliding hernia: junction moves above the diaphragm": { beginner: "The top of the stomach slides up" },
    "Weaker anti-reflux barrier and an acid pocket above the diaphragm": { beginner: "The valve leaks" },
    "Heartburn, regurgitation, night cough": { beginner: "Heartburn and acid coming up" },
    "Oesophagitis, stricture, Barrett oesophagus": { beginner: "Damage to the food pipe" },
    "Rolling hernia: fundus beside the oesophagus": { beginner: "Part of the stomach rolls up beside the food pipe" },
    "Gastric volvulus and strangulation": { beginner: "The stomach twists and loses blood supply" },
  },
  enquiry: {
    opening: "Many people have a hiatus hernia without symptoms. Size alone does not decide who suffers.",
    questions: [
      {
        question: "Why do some people with large hiatus hernias have no reflux symptoms?",
        status: "emerging",
        answer: {
          beginner: "Feeling reflux depends on the nerves in the food pipe as well as how much acid comes up.",
          student: "Oesophageal sensitivity, acid clearance and saliva vary between people, so acid exposure and symptoms do not always match.",
          advanced: "Acid pocket position relative to the diaphragm may matter more than hernia size; high-resolution manometry studies are refining this.",
        },
        discriminate: "Would people whose acid pocket sits above the diaphragm have more reflux than those with the same hernia size but a lower pocket?",
        limits: "Acid pocket position changes with meals and posture.",
        claims: ["GI-HH-010"],
      },
    ],
  },
  sources: [S.cg184, S.ng12, S.textbook],
  claims: [
    { id: "GI-HH-001", text: "Offer simple lifestyle advice; avoid known precipitants; raise the head of the bed and have the main meal well before bed.", source: "nice-cg184", locator: "Recommendations 1.2.1 and 1.2.2", review: "unreviewed" },
    { id: "GI-HH-002", text: "Full-dose PPI for 4 or 8 weeks in GORD, lowest dose if symptoms recur; severe oesophagitis 8 weeks then maintenance; consider laparoscopic fundoplication for confirmed acid reflux with adequate PPI response when the person does not wish to continue or cannot tolerate acid suppression.", source: "nice-cg184", locator: "Recommendations 1.6.2 to 1.6.9, 1.10.1 and 1.11.1", review: "unreviewed" },
    { id: "GI-HH-003", text: "Suspected cancer pathway referral for oesophageal cancer with dysphagia, or aged 55 and over with weight loss and upper abdominal pain, reflux or dyspepsia.", source: "nice-ng12", locator: "Recommendation 1.2.1", review: "unreviewed" },
    { id: "GI-HH-010", text: "Anatomy and types of hiatus hernia, crural diaphragm and acid pocket mechanism, paraoesophageal volvulus and strangulation, repair indications. Not covered by NICE; textbook verification pending.", source: "physiology-text", review: "unreviewed" },
  ],
};
