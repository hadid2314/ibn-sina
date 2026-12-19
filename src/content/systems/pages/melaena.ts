import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Melaena (presentation). Fast-pass teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against NICE or other UK guidance.
 */
export const melaena: TopicPage = {
  slug: "melaena",
  vignette: {
    text:
      "A 71-year-old man has passed three black, sticky, foul-smelling stools since yesterday and nearly fainted getting off the toilet. He takes aspirin and naproxen for arthritis and has had a burning upper abdominal pain for a month. Pulse is 110 per minute and blood pressure 108/70 mmHg lying, falling on standing. Haemoglobin is 86 g/L; urea is high with a normal creatinine.",
    question: "Where is the blood coming from, and what should be done in the first hour?",
    reveal:
      "Melaena from an upper gastrointestinal bleed, most likely a peptic ulcer caused by aspirin and an NSAID. Blood digested on its way through the gut turns black and tarry, and the protein load raises the urea. Resuscitate with large-bore access, cross-match and transfuse if needed, calculate the Glasgow-Blatchford score, stop the NSAID, and arrange endoscopy within 24 hours (sooner if unstable).",
  },
  summary: {
    beginner:
      "Melaena means black, sticky, tar-like stool with a strong smell. It happens when blood from high up in the gut, usually the stomach or the first part of the small bowel, is digested on the way out. It is a sign of internal bleeding and needs urgent hospital assessment. Iron tablets also make stool black but not sticky or smelly.",
    student:
      "Melaena: black, tarry, offensive stool from digested blood, usually from an upper gastrointestinal (GI) source proximal to the ligament of Treitz, sometimes from the small bowel or right colon with slow transit. Causes mirror haematemesis: peptic ulcer (H. pylori, NSAIDs), varices, oesophagitis and gastritis, upper GI cancer, angiodysplasia and Dieulafoy lesion. Mimics: iron, bismuth, liquorice and dark food (black but formed, not tarry). Confirm by rectal examination. Assess with ABCDE and the Glasgow-Blatchford score; raised urea relative to creatinine supports an upper source. Resuscitate, then upper GI endoscopy; if negative, consider capsule endoscopy, CT angiography or colonoscopy.",
    advanced:
      "Conversion of haemoglobin to black haematin by acid and bacteria takes time, so melaena needs blood to stay in the gut for many hours; a brisk upper GI bleed with rapid transit can instead present as red or maroon rectal bleeding with shock. Upper GI bleeds raise urea through absorbed blood protein and reduced renal perfusion; the urea to creatinine ratio supports but does not prove an upper source.",
  },
  normal: {
    beginner: "Normal stool is brown because of pigments made from old red blood cells and processed by the liver. Blood is not normally in the gut.",
    student:
      "Stool colour comes from stercobilin, derived from bilirubin by gut bacteria. Blood entering the upper gut is exposed to acid, pepsin and bacteria, which convert haemoglobin to haematin and sulphide compounds.",
    advanced: "Transit time, the site of bleeding and the volume together determine whether blood appears as melaena, maroon stool or fresh red blood.",
  },
  keyPoints: [
    "Black, tarry, sticky, offensive stool: digested blood, usually from an upper GI source.",
    "Iron and bismuth make stool black but formed and not tarry.",
    "Resuscitate first, then calculate the Glasgow-Blatchford score.",
    "Raised urea with normal creatinine supports an upper GI bleed.",
    "Endoscopy within 24 hours, immediately after resuscitation if unstable.",
  ],
  mechanism: [
    {
      id: "transit",
      kind: "trigger",
      label: "Blood in the upper gut is digested in transit",
      why: {
        beginner: "Blood that enters the gut high up is broken down on its long way through.",
        student: "Acid, pepsin and bacteria convert haemoglobin to black haematin; this needs hours of transit.",
      },
      claims: ["GIP-MEL-010"],
    },
    {
      id: "ulcer",
      kind: "process",
      label: "Peptic ulcer bleeds",
      from: [{ id: "transit", verb: "is the commonest source when NSAIDs or H. pylori cause a", type: "causes" }],
      why: {
        beginner: "A sore in the stomach or duodenum bleeds into the gut.",
        student: "Ulcer erodes a vessel; risk factors are NSAIDs, aspirin, H. pylori, anticoagulants, steroids with NSAIDs, and older age.",
      },
      claims: ["GIP-MEL-010"],
    },
    {
      id: "varices",
      kind: "process",
      label: "Variceal or portal hypertensive bleeding",
      from: [{ id: "transit", verb: "is filled when cirrhosis causes", type: "causes" }],
      why: {
        beginner: "Swollen veins from liver scarring can bleed into the gullet or stomach.",
        student: "Oesophageal or gastric varices and portal hypertensive gastropathy; signs of chronic liver disease; often also haematemesis.",
      },
      claims: ["GIP-MEL-010"],
    },
    {
      id: "slow",
      kind: "process",
      label: "Slow ooze: cancer, angiodysplasia, oesophagitis",
      from: [{ id: "transit", verb: "is fed by a slower", type: "causes" }],
      why: {
        beginner: "A growth or abnormal blood vessels ooze slowly.",
        student: "Gastric or oesophageal cancer (weight loss, dysphagia), angiodysplasia (older patients, often small bowel), oesophagitis, gastritis, Dieulafoy lesion; small bowel or right colon with slow transit.",
      },
      claims: ["GIP-MEL-010"],
    },
    {
      id: "stool",
      kind: "symptom",
      label: "Black, tarry, sticky, offensive stool",
      from: [
        { id: "ulcer", verb: "produces", type: "causes" },
        { id: "varices", verb: "produces", type: "causes" },
        { id: "slow", verb: "produces", type: "causes" },
      ],
      predict: "How would you tell melaena from black stool caused by iron tablets?",
      why: {
        beginner: "The stool is black like tar, sticks to the pan and smells very bad.",
        student: "Tarry consistency and smell distinguish melaena from iron or bismuth (black, formed, greenish tinge, no smell). Confirm on rectal examination.",
      },
      claims: ["GIP-MEL-010"],
    },
    {
      id: "urea",
      kind: "lab",
      label: "Raised urea, falling haemoglobin",
      from: [{ id: "stool", verb: "is accompanied by", type: "reveals" }],
      why: {
        beginner: "Digested blood raises a waste product in the blood test, and the blood count falls.",
        student: "Blood protein is digested and absorbed as urea; renal hypoperfusion adds to it. Haemoglobin may be normal early and falls with haemodilution. Both feed the Glasgow-Blatchford score.",
      },
      claims: ["GIP-MEL-010", "GIP-MEL-020"],
    },
    {
      id: "endoscopy",
      kind: "lab",
      label: "Endoscopy finds the source",
      from: [{ id: "stool", verb: "is traced by", type: "reveals" }],
      why: {
        beginner: "A camera passed into the stomach finds and treats the bleeding point.",
        student: "Upper GI endoscopy finds most sources; if negative, capsule endoscopy, CT angiography or colonoscopy look for small bowel or right colonic bleeding.",
      },
      claims: ["GIP-MEL-020"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Hypovolaemia, shock and myocardial ischaemia",
      from: [{ id: "stool", verb: "if heavy or prolonged causes", type: "risk" }],
      why: {
        beginner: "Losing a lot of blood makes people faint and can strain the heart.",
        student: "Postural hypotension, tachycardia, syncope, oliguria; anaemia and hypotension can provoke angina or myocardial infarction in older patients.",
      },
      claims: ["GIP-MEL-010"],
    },
  ],
  mindMap: [
    { label: "Upper GI", items: ["Peptic ulcer", "Varices", "Oesophagitis and gastritis", "Upper GI cancer", "Dieulafoy lesion"] },
    { label: "Small bowel and right colon", items: ["Angiodysplasia", "Meckel diverticulum", "Small bowel tumour", "Right-sided colon cancer (slow transit)"] },
    { label: "Mimics", items: ["Oral iron", "Bismuth", "Liquorice and blueberries", "Swallowed blood from epistaxis"] },
    { label: "Risk factors", items: ["NSAIDs and aspirin", "Anticoagulants", "Alcohol and cirrhosis", "H. pylori", "Older age"] },
    { label: "Red flags", items: ["Syncope or postural drop", "Shock", "Chronic liver disease", "Anticoagulation", "Chest pain"] },
    { label: "Key tests", items: ["Rectal examination", "Full blood count", "Urea and creatinine", "Clotting", "Cross-match", "Upper GI endoscopy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Black, sticky, tarry, offensive stools; how many and when", node: "stool", presents: ["stool-colour-change"], claims: ["GIP-MEL-010"] },
      { text: "Dizziness, fainting, breathlessness, chest pain", node: "shock", presents: ["blackouts-and-faints", "chest-pain"] },
      { text: "Epigastric pain, NSAID, aspirin or anticoagulant use", node: "ulcer", presents: ["abdominal-pain", "patient-on-anti-coagulant-therapy", "patient-on-anti-platelet-therapy"] },
      { text: "Vomiting blood or coffee grounds", node: "ulcer", presents: ["haematemesis"] },
      { text: "Alcohol excess or known liver disease", node: "varices" },
      { text: "Weight loss, dysphagia, early satiety", node: "slow", presents: ["weight-loss", "swallowing-problems"] },
      { text: "Iron or bismuth use (a mimic)", node: "stool" },
    ],
    signs: [
      { text: "Melaena on rectal examination", node: "stool" },
      { text: "Tachycardia, postural hypotension, pallor, cool peripheries", node: "shock", presents: ["low-blood-pressure", "pallor-of-the-skin-and-conjunctiva", "shock-presentation"] },
      { text: "Stigmata of chronic liver disease", node: "varices", presents: ["jaundice"] },
      { text: "Epigastric tenderness or mass", node: "slow", presents: ["abdominal-mass"] },
    ],
    labs: [
      { text: "Raised urea with normal or near-normal creatinine", node: "urea" },
      { text: "Low haemoglobin; microcytosis suggests longer-standing loss", node: "urea", presents: ["anaemia-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE, lying and standing blood pressure, rectal examination, full blood count, urea and electrolytes, liver function, clotting, cross-match",
        shows: {
          beginner: "How much blood is lost, whether it is really blood, and how urgent it is.",
          student: "Confirms melaena, assesses haemodynamic status and supplies the Glasgow-Blatchford score.",
        },
        node: "urea",
        claims: ["GIP-MEL-020"],
      },
      { test: "Glasgow-Blatchford score", shows: "Need for intervention; very low-risk patients may be considered for outpatient care.", node: "urea", claims: ["GIP-MEL-001"] },
      { test: "ECG and troponin if chest pain or significant anaemia in an older patient", shows: "Demand myocardial ischaemia.", node: "shock", claims: ["GIP-MEL-020"] },
    ],
    confirmatory: [
      { test: "Upper GI endoscopy within 24 hours, immediately after resuscitation if unstable", shows: "Source of bleeding, with endoscopic treatment; Rockall score after.", node: "endoscopy", claims: ["GIP-MEL-001"] },
    ],
    definitive: [
      { test: "If endoscopy is negative: colonoscopy, capsule endoscopy or CT angiography", shows: "Small bowel or right colonic source.", node: "endoscopy", claims: ["GIP-MEL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE resuscitation, two large-bore cannulas, fluid and blood transfusion as needed; major haemorrhage protocol if massive bleeding", claims: ["GIP-MEL-020"] },
      { action: "Correct clotting and manage anticoagulants and antiplatelets with senior or specialist advice; stop NSAIDs", claims: ["GIP-MEL-001", "GIP-MEL-020"] },
    ],
    firstLine: [
      { action: "Endoscopic haemostasis for active bleeding or a visible vessel; proton pump inhibitor after endoscopic treatment of non-variceal bleeding", claims: ["GIP-MEL-001", "GIP-MEL-020"] },
      { action: "Suspected varices: terlipressin and antibiotics before endoscopy", claims: ["GIP-MEL-001", "GIP-MEL-020"] },
    ],
    definitive: [
      { action: "Treat the cause: H. pylori eradication, stop or replace ulcer-causing drugs, gastroprotection if antiplatelets must continue, iron replacement", claims: ["GIP-MEL-020"] },
    ],
    escalation: [
      { action: "Rebleeding or failed endoscopic control: repeat endoscopy, interventional radiology or surgery; critical care for shock", claims: ["GIP-MEL-001", "GIP-MEL-020"] },
    ],
  },
  reasoning: [
    { answer: "Normal stool is brown from bile pigment; blood entering the upper gut is digested by acid and bacteria over hours." },
    { answer: "An upper GI lesion bleeds (ulcer, varices, cancer, angiodysplasia) and the blood is converted to black haematin." },
    { answer: "Blood loss causes anaemia, raised urea and, if heavy, shock and myocardial ischaemia." },
    { answer: "Black, tarry, sticky, offensive stool, sometimes with haematemesis, dizziness or syncope." },
    { answer: "Peptic ulcer, oesophagitis and gastritis, varices, upper GI cancer, angiodysplasia; mimics are iron and bismuth." },
    { answer: "Syncope, shock, chronic liver disease, anticoagulation, chest pain, ongoing bleeding." },
    { answer: "Resuscitate, risk-score, manage antithrombotics, then endoscopy to find and stop the bleeding." },
    { answer: "Suspected varices, instability, negative endoscopy or rebleeding change the drugs, timing and next test." },
  ],
  twist: {
    change: "A 40-year-old woman taking ferrous sulfate for heavy periods reports black stools. She is well, observations are normal, and the stool on rectal examination is dark green-black, formed and not sticky.",
    consequence: "This is iron discolouration, not melaena. Reassure, but recheck the history for bleeding symptoms and review her iron deficiency.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why bleeding from the duodenum produces black stool, while bleeding from the rectum produces red blood.",
      prompt: "What happens to blood on its way through the gut?",
      keyPoints: ["Acid, enzymes and bacteria act on haemoglobin", "Haemoglobin converted to black haematin", "Needs hours in the gut", "Rectal blood passes before it can be altered"],
      model: "Blood from the duodenum travels the length of the gut and is exposed to acid, enzymes and bacteria for hours, which convert haemoglobin to black haematin and produce the tarry, foul stool. Rectal blood leaves too quickly to be altered and stays red.",
      rule: "The higher and slower, the blacker.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with melaena collapses in the bathroom. Pulse 130, blood pressure 78/45 mmHg, cold and clammy.",
      prompt: "What is happening and what is the immediate priority?",
      keyPoints: ["Upper GI bleed", "Hypovolaemic shock", "ABCDE and large-bore access", "Blood transfusion and major haemorrhage protocol"],
      model: "Hypovolaemic shock from an upper GI bleed. Call for help, ABCDE, two large-bore cannulas, cross-match, transfuse and activate the major haemorrhage protocol, then arrange immediate endoscopy after resuscitation.",
      answerLabel: "Hypovolaemic shock",
      rule: "Melaena plus shock: resuscitate, then scope.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 66-year-old on ibuprofen has black stools and a urea of 18 mmol/L with a normal creatinine. He has no liver disease.",
      lead: "What is the most likely source?",
      options: [
        { text: "Duodenal ulcer", why: "Correct. NSAID use, melaena and raised urea point to an upper GI ulcer." },
        { text: "Sigmoid diverticular bleed", why: "Usually fresh red blood per rectum.", errorType: "discrimination" },
        { text: "Haemorrhoids", why: "Bright red blood on the paper.", errorType: "discrimination" },
        { text: "Oesophageal varices", why: "No liver disease.", errorType: "reading" },
        { text: "Iron tablets", why: "Would not raise the urea.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Upper GI bleeding raises urea through absorbed blood protein; NSAIDs make peptic ulcer the likeliest cause.",
      rule: "Melaena, NSAIDs, raised urea: ulcer.",
    },
    q4: {
      kind: "investigation",
      stem: "A stable man with melaena has a normal upper GI endoscopy and colonoscopy, but his haemoglobin keeps falling.",
      lead: "What is the next investigation?",
      options: [
        { text: "Capsule endoscopy or CT angiography of the small bowel", why: "Correct. Looks for a small bowel source such as angiodysplasia." },
        { text: "Barium swallow", why: "Does not show small bowel bleeding.", errorType: "knowledge" },
        { text: "Repeat colonoscopy only", why: "Colonoscopy has already been done; the small bowel is unexamined.", errorType: "sequencing" },
        { text: "Faecal immunochemical test", why: "Already known to be bleeding.", errorType: "application" },
        { text: "Discharge with iron", why: "Ongoing bleeding needs a source.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "When upper and lower endoscopy are negative, look at the small bowel.",
      rule: "Both scopes negative: look at the small bowel.",
    },
    q5: {
      kind: "management",
      stem: "A woman with melaena from a bleeding gastric ulcer has had endoscopic clips applied successfully.",
      lead: "Which medicine should be started now?",
      options: [
        { text: "Proton pump inhibitor", why: "Correct. Reduces rebleeding after endoscopic treatment of non-variceal bleeding." },
        { text: "Terlipressin", why: "For variceal bleeding.", errorType: "discrimination" },
        { text: "Naproxen for pain", why: "NSAIDs caused the problem.", errorType: "application" },
        { text: "Tranexamic acid routinely", why: "Not routine in standard UK teaching for upper GI bleeding.", errorType: "knowledge" },
        { text: "Warfarin", why: "No indication; would worsen bleeding.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Acid suppression stabilises the clot on the ulcer base after endoscopic haemostasis.",
      rule: "After ulcer haemostasis: PPI.",
    },
  },
  levels: {
    "Blood in the upper gut is digested in transit": { beginner: "Blood is digested on its way through" },
    "Peptic ulcer bleeds": { beginner: "A stomach sore bleeds" },
    "Variceal or portal hypertensive bleeding": { beginner: "Swollen veins from liver disease bleed" },
    "Slow ooze: cancer, angiodysplasia, oesophagitis": { beginner: "Slow oozing from a growth or vessels" },
    "Black, tarry, sticky, offensive stool": { beginner: "Black, tarry stool" },
    "Raised urea, falling haemoglobin": { beginner: "Blood tests show the bleed" },
    "Endoscopy finds the source": { beginner: "A camera finds the bleeding" },
    "Hypovolaemia, shock and myocardial ischaemia": { beginner: "Fainting and strain on the heart" },
  },
  enquiry: {
    opening: "The urea rises after an upper GI bleed but usually not after a bleed from the colon.",
    questions: [
      {
        question: "Why does an upper GI bleed raise the blood urea?",
        status: "established",
        answer: {
          beginner: "Blood in the gut is digested like a protein meal, and the body turns the extra protein into urea.",
          student: "Blood protein is digested and absorbed in the small intestine and the amino acids are converted to urea by the liver; reduced kidney perfusion from blood loss adds to the rise while creatinine changes less.",
          advanced: "Blood in the colon is not absorbed as amino acids to the same degree. A high urea to creatinine ratio supports an upper source but has limited sensitivity and is confounded by kidney disease and dehydration.",
        },
        discriminate: "Compare urea and creatinine in patients with endoscopically proven upper and lower sources of similar volume.",
        limits: "Chronic kidney disease, dehydration and steroids also raise urea.",
        claims: ["GIP-MEL-010"],
      },
    ],
  },
  sources: [S.cg141, S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-MEL-010", text: "Conversion of haemoglobin to haematin by acid, enzymes and bacteria; transit time and stool colour; sources of melaena (peptic ulcer, varices, cancer, angiodysplasia, small bowel and right colon); mimics (iron, bismuth); raised urea from absorbed blood protein and renal hypoperfusion; haemoglobin lag; hypovolaemia and demand ischaemia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-MEL-001", text: "Use the Blatchford score at first assessment and the full Rockall score after endoscopy. Consider early discharge for a pre-endoscopy Blatchford score of 0. Endoscopy immediately after resuscitation for unstable severe bleeding; within 24 hours for everyone else. No acid suppression before endoscopy for suspected non-variceal bleeding; offer PPI after endoscopy with stigmata of recent haemorrhage. Consider repeat endoscopy at high rebleeding risk; offer repeat endoscopy for rebleeding; interventional radiology for unstable rebleeding, urgent surgery if not promptly available. Offer terlipressin at presentation for suspected variceal bleeding; stop after definitive haemostasis or 5 days (footnote: licence at publication 72 hours). Offer prophylactic antibiotics at presentation for suspected or confirmed variceal bleeding. Continue low-dose aspirin for secondary prevention once haemostasis is achieved; stop other NSAIDs in the acute phase; discuss clopidogrel with the specialist and patient.", source: "nice-cg141", locator: "Recommendation 1.1.1; Recommendation 1.1.2; Recommendations 1.3.1 and 1.3.2; Recommendations 1.4.3 and 1.4.4; Recommendations 1.4.5 to 1.4.7; Recommendation 1.5.1 and its footnote; Recommendation 1.5.2; Recommendations 1.6.1 to 1.6.3", review: "unreviewed" },
    { id: "GIP-MEL-020", text: "ABCDE with postural blood pressure and rectal examination; bloods and cross-match; Glasgow-Blatchford score with possible outpatient care for very low risk; ECG and troponin when relevant; endoscopy within 24 hours or immediately after resuscitation if unstable; Rockall score; colonoscopy, capsule endoscopy or CT angiography if endoscopy is negative; transfusion and major haemorrhage protocol; antithrombotic management; stopping NSAIDs; endoscopic haemostasis and PPI afterwards; no routine tranexamic acid; terlipressin and antibiotics for suspected varices; H. pylori eradication, gastroprotection and iron; repeat endoscopy, interventional radiology or surgery for rebleeding. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
