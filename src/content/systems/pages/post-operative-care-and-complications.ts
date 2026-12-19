import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Post-operative care and complications: routine care after surgery (observations, analgesia, fluids, mobilisation,
 * VTE prevention) and recognition of complications by time course (haemorrhage, respiratory, renal, infective,
 * anastomotic, thromboembolic, delirium). Teaching draft, not clinically reviewed. Investigation and management points
 * come from general UK teaching and have not yet been checked against UK guidance.
 */
export const postOperativeCareAndComplications: TopicPage = {
  slug: "post-operative-care-and-complications",
  vignette: {
    text:
      "A 71-year-old man is on day 4 after an elective bowel resection with an anastomosis. He was recovering well, but this evening he has new abdominal pain, a temperature of 38.4 °C, heart rate 118 per minute, blood pressure 96/60 mmHg and respiratory rate 24 per minute. He has passed little urine over the last few hours. His abdomen is more tender than this morning.",
    question: "What is the most likely cause, and what should you do first?",
    reveal:
      "This is sepsis after bowel surgery, and on day 4 to 7 an anastomotic leak is the cause to fear most: bowel contents leak into the abdomen and cause peritonitis. Tachycardia is often the earliest sign. He needs an immediate ABCDE assessment, the sepsis pathway (blood cultures, lactate, broad-spectrum antibiotics, fluid resuscitation, urine output monitoring), a senior surgical review now, and urgent imaging (usually CT with contrast) to look for a leak or collection. Many leaks need a return to theatre. Other causes of fever after surgery (chest, urine, wound, lines, clots) are considered, but they must not delay treating sepsis.",
  },
  summary: {
    beginner:
      "After an operation, the team checks observations, controls pain, keeps the person hydrated, gets them moving and prevents blood clots. Complications tend to happen at typical times: bleeding early, chest and wound infections and leaks over the first days, and clots later. A rising heart rate, fever, low urine output or new pain are warning signs.",
    student:
      "Routine post-operative care: observations with an early warning score (NEWS2), multimodal analgesia, fluid balance and early oral intake, urine output monitoring, wound and drain checks, early mobilisation, chest physiotherapy, VTE prophylaxis, and restarting usual medicines. Complications by timing: immediate (hours: primary haemorrhage, airway problems, anaesthetic effects), early (days: atelectasis and pneumonia, acute kidney injury (AKI), urinary retention, ileus, delirium, wound and line infection, anastomotic leak, reactionary or secondary haemorrhage), late (weeks: deep vein thrombosis (DVT) and pulmonary embolism (PE), wound dehiscence, collections, incisional hernia, adhesions). Fever is assessed by timing and source; the classic causes are often taught as wind, water, wound, walking and wonder drugs.",
    advanced:
      "Early mild fever is often the inflammatory response to tissue injury rather than infection, so timing and trend matter more than a single reading. Tachycardia, oliguria and rising inflammatory markers after the expected peak are more reliable signals of a leak than the temperature. Atelectasis is commonly blamed for early fever, but its causal role is debated. Failure to rescue (not recognising and escalating a complication in time) explains much of the variation in post-operative mortality between hospitals.",
  },
  normal: {
    beginner: "After an operation, a person is sore and tired for a few days, then gradually eats, moves and passes urine and stool normally again.",
    student:
      "The stress response causes a short period of inflammation, fluid retention and reduced urine output, insulin resistance and reduced gut motility, all of which settle over the first few days. Inflammatory markers rise and then fall in an uncomplicated recovery.",
    advanced: "Antidiuretic hormone and aldosterone release reduce urine output early after surgery, so oliguria must be interpreted alongside volume status and creatinine rather than treated reflexively with fluid.",
  },
  keyPoints: [
    "Use the early warning score; persistent tachycardia is often the first sign of a complication.",
    "Think by time course: haemorrhage early; chest, wound, urine and leak over days; clots later.",
    "Day 3 to 7 sepsis after bowel surgery: anastomotic leak until proven otherwise.",
    "Oliguria: check the catheter, volume status and creatinine; treat the cause.",
    "Prevent: analgesia, mobilisation, physiotherapy, VTE prophylaxis, early feeding.",
  ],
  mechanism: [
    {
      id: "injury",
      kind: "trigger",
      label: "Surgical tissue injury, anaesthesia and immobility after the operation",
      why: {
        beginner: "An operation damages tissue, the anaesthetic affects breathing and the gut, and the person moves less.",
        student: "The stress and inflammatory response, residual anaesthetic and opioid effects, wound pain limiting breathing and coughing, reduced gut motility and immobility together set the scene for complications.",
      },
      claims: ["OTP-PSC-010"],
    },
    {
      id: "bleed",
      kind: "process",
      label: "Bleeding: primary, reactionary or secondary haemorrhage",
      from: [{ id: "injury", verb: "can lead to", type: "causes" }],
      why: {
        beginner: "A blood vessel can bleed during, soon after, or days after the operation.",
        student: "Primary at operation; reactionary within about the first day as blood pressure recovers or a ligature slips; secondary days later, usually from infection eroding a vessel. Anticoagulants and coagulopathy increase risk.",
      },
      claims: ["OTP-PSC-010"],
    },
    {
      id: "chest",
      kind: "process",
      label: "Shallow breathing collapses alveoli: atelectasis and pneumonia",
      from: [{ id: "injury", verb: "impairs breathing, causing", type: "causes" }],
      why: {
        beginner: "Pain and drowsiness make breathing shallow, so parts of the lungs collapse and can become infected.",
        student: "Upper abdominal and thoracic incisions, opioids and immobility reduce lung volumes and cough; retained secretions cause atelectasis and hospital-acquired pneumonia. Aspiration is a further risk.",
      },
      claims: ["OTP-PSC-010"],
    },
    {
      id: "sepsis",
      kind: "process",
      label: "Infection: wound, urine, line, collection or anastomotic leak",
      from: [{ id: "injury", verb: "opens routes for", type: "causes" }],
      predict: "Why is persistent tachycardia often noticed before fever when an anastomosis leaks?",
      why: {
        beginner: "Germs can enter through the wound, the catheter, a drip, or a leaking join in the bowel.",
        student: "Surgical site infection, catheter-associated urinary infection, cannula and central line infection, intra-abdominal collection, and anastomotic leak (typically days 3 to 7) causing peritonitis and sepsis.",
      },
      claims: ["OTP-PSC-010"],
    },
    {
      id: "clot",
      kind: "process",
      label: "Stasis, endothelial injury and hypercoagulability cause DVT and PE",
      from: [{ id: "injury", verb: "activates", type: "causes" }],
      why: {
        beginner: "Lying still and the body's response to surgery make blood clot more easily in the leg veins, and clots can travel to the lungs.",
        student: "All three elements of Virchow's triad are present after surgery, especially major orthopaedic, pelvic and cancer surgery; risk persists for weeks.",
      },
      claims: ["OTP-PSC-010"],
    },
    {
      id: "warning",
      kind: "sign",
      label: "Tachycardia, fever, hypotension, oliguria or new pain",
      from: [
        { id: "bleed", verb: "shows as", type: "reveals" },
        { id: "sepsis", verb: "shows as", type: "reveals" },
        { id: "clot", verb: "shows as", type: "reveals" },
      ],
      why: {
        beginner: "A fast pulse, high temperature, low blood pressure, passing little urine or new pain mean something is going wrong.",
        student: "Rising early warning score; oliguria (below about 0.5 mL/kg/h); new abdominal pain or peritonism; breathlessness and pleuritic pain; calf swelling; confusion. Timing narrows the cause.",
      },
      claims: ["OTP-PSC-010", "OTP-PSC-020"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Falling haemoglobin, rising CRP or creatinine, raised lactate",
      from: [{ id: "warning", verb: "is investigated by", type: "reveals" }],
      why: {
        beginner: "Blood tests show bleeding, infection, kidney strain or poor circulation.",
        student: "Falling haemoglobin (bleeding); C-reactive protein (CRP) rising again or failing to fall after the early peak (leak, collection, infection); rising creatinine (AKI); raised lactate (hypoperfusion); blood gas for acidosis.",
      },
      claims: ["OTP-PSC-020"],
    },
    {
      id: "fail",
      kind: "complication",
      label: "Septic shock, haemorrhagic shock, AKI, PE or death",
      from: [
        { id: "warning", verb: "if not escalated leads to", type: "risk" },
        { id: "clot", verb: "can cause", type: "risk" },
      ],
      why: {
        beginner: "If warning signs are missed, the person can become very unwell or die.",
        student: "Failure to rescue: delayed recognition of leak, bleeding or PE leads to multi-organ failure. AKI follows hypovolaemia, sepsis and nephrotoxic drugs.",
      },
      claims: ["OTP-PSC-010"],
    },
  ],
  mindMap: [
    { label: "Immediate (hours)", items: ["Primary or reactionary haemorrhage", "Airway obstruction", "Residual anaesthesia", "Hypotension", "Nausea and vomiting"] },
    { label: "Early (days)", items: ["Atelectasis and pneumonia", "AKI and urinary retention", "Ileus", "Delirium", "Wound and line infection", "Anastomotic leak"] },
    { label: "Late (weeks)", items: ["DVT and PE", "Wound dehiscence", "Intra-abdominal collection", "Incisional hernia", "Adhesions"] },
    { label: "Fever by source", items: ["Wind (chest)", "Water (urine)", "Wound", "Walking (VTE)", "Wonder drugs (drug reactions)", "Lines and collections"] },
    { label: "Red flags", items: ["Persistent tachycardia", "Hypotension", "Oliguria", "Peritonism", "Falling haemoglobin", "Rising lactate"] },
    { label: "Routine care", items: ["NEWS2 observations", "Multimodal analgesia", "Fluid balance", "Early mobilisation", "Physiotherapy", "VTE prophylaxis"] },
  ],
  presentation: {
    symptoms: [
      { text: "New or worsening abdominal pain after initial improvement", node: "sepsis", presents: ["abdominal-pain"] },
      { text: "Breathlessness, cough or pleuritic chest pain", node: "chest", presents: ["breathlessness", "pain-on-inspiration"] },
      { text: "Calf pain or swelling", node: "clot", presents: ["swollen-limb-s"] },
      { text: "Confusion or agitation, especially in older patients", node: "warning", presents: ["confusion-acute-and-chronic"] },
      { text: "Vomiting, distension and no flatus", node: "injury", presents: ["vomiting", "abdominal-distension"] },
    ],
    signs: [
      { text: "Persistent tachycardia, fever and rising early warning score", node: "warning", presents: ["fever", "deteriorating-patient"], claims: ["OTP-PSC-020"] },
      { text: "Hypotension with blood in drains or a tense, swelling wound", node: "bleed", presents: ["shock-presentation"] },
      { text: "Red, hot, discharging wound or wound breakdown", node: "sepsis" },
      { text: "Reduced breath sounds and crackles at the bases", node: "chest" },
      { text: "Low urine output or a palpable bladder", node: "warning", presents: ["oliguria-anuria"] },
    ],
    labs: [
      { text: "Falling haemoglobin", node: "labs", claims: ["OTP-PSC-020"] },
      { text: "CRP rising again after the early post-operative peak", node: "labs", claims: ["OTP-PSC-020"] },
      { text: "Rising creatinine, raised lactate", node: "labs", presents: ["acute-kidney-injury-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment, review of observations chart, fluid balance, drains, wound, drug chart and operation note",
        shows: {
          beginner: "How unwell the person is and clues to where the problem is.",
          student: "Trend in early warning score, urine output and drain output; what operation was done and when; anticoagulants, opioids and nephrotoxic drugs.",
        },
        node: "warning",
        claims: ["OTP-PSC-020"],
      },
      { test: "Blood count, renal function, CRP, clotting, group and save, lactate and blood gas; blood cultures if febrile", shows: "Bleeding, infection, AKI and hypoperfusion.", node: "labs", claims: ["OTP-PSC-020"] },
    ],
    confirmatory: [
      { test: "Chest radiograph; urine dip and culture; wound swab", shows: "Consolidation or collapse; urinary infection; wound infection organism.", node: "chest", claims: ["OTP-PSC-020"] },
      { test: "CT with contrast of the operative site", shows: "Anastomotic leak, collection or bleeding.", node: "sepsis", claims: ["OTP-PSC-020"] },
    ],
    definitive: [
      { test: "CT pulmonary angiography or leg vein ultrasound if PE or DVT suspected", shows: "Pulmonary emboli or proximal DVT.", node: "clot", claims: ["OTP-PSC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE; oxygen to target; IV access and fluid resuscitation; sepsis pathway with cultures and broad-spectrum antibiotics if sepsis suspected", claims: ["OTP-PSC-020"] },
      { action: "Bleeding: apply pressure where possible, resuscitate with blood products, correct coagulopathy and call the surgical team", claims: ["OTP-PSC-020"] },
    ],
    firstLine: [
      { action: "Routine care: early warning score observations, multimodal analgesia, fluid balance and early oral intake, early mobilisation, chest physiotherapy and VTE prophylaxis", claims: ["OTP-PSC-001", "OTP-PSC-020"] },
      { action: "Oliguria: check and flush or insert a catheter, assess volume status, give a fluid challenge if hypovolaemic, stop nephrotoxic drugs", claims: ["OTP-PSC-020"] },
    ],
    definitive: [
      { action: "Treat the cause: antibiotics and source control (drainage of collections, return to theatre for leak or bleeding), anticoagulation for confirmed VTE balancing surgical bleeding risk", claims: ["OTP-PSC-020"] },
      { action: "Ileus: correct electrolytes, minimise opioids, nasogastric decompression if vomiting; delirium: treat causes, reorientate, avoid sedatives where possible", claims: ["OTP-PSC-020"] },
    ],
    escalation: [
      { action: "Rising early warning score or suspected leak or bleeding: senior surgical review now; critical care outreach or intensive care for organ support", claims: ["OTP-PSC-020"] },
    ],
  },
  reasoning: [
    { answer: "After surgery the stress response causes brief inflammation, fluid retention and reduced gut motility that settle over a few days." },
    { answer: "Bleeding, lung collapse and infection, a leaking anastomosis, wound problems, AKI, ileus, delirium or thrombosis disrupt recovery." },
    { answer: "Shock, sepsis, organ failure and death if not recognised and treated quickly." },
    { answer: "Tachycardia, fever, hypotension, oliguria, new pain, breathlessness, confusion; timing after surgery narrows the cause." },
    { answer: "Common: atelectasis or chest infection, urinary infection, wound infection, ileus, urinary retention. Dangerous: anastomotic leak, haemorrhage, PE, sepsis, AKI." },
    { answer: "Persistent tachycardia, hypotension, oliguria, peritonism, falling haemoglobin, rising lactate, rising early warning score." },
    { answer: "Resuscitate and treat sepsis or bleeding immediately, find the source with targeted tests and imaging, and gain source control." },
    { answer: "The type of operation and the day after surgery change the likely cause; instability moves the plan to theatre or critical care." },
  ],
  twist: {
    change: "The same man is instead on day 9, afebrile, and suddenly becomes breathless with pleuritic chest pain and a heart rate of 120 per minute; his oxygen saturation has fallen.",
    consequence: "Pulmonary embolism becomes the leading diagnosis. He needs CT pulmonary angiography and anticoagulation, with the surgical team weighing the bleeding risk, and thrombolysis or other options if he becomes unstable.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why patients after upper abdominal surgery are prone to chest complications.",
      prompt: "What happens to breathing and coughing when an upper abdominal wound hurts?",
      keyPoints: ["Wound pain limits deep breathing and coughing", "Opioids and residual anaesthesia depress breathing", "Reduced lung volumes cause alveolar collapse", "Retained secretions allow infection", "Analgesia, physiotherapy and mobilisation prevent this"],
      model: "Pain from an upper abdominal incision makes patients breathe shallowly and avoid coughing; opioids and residual anaesthetic depress breathing further. Small airways and alveoli at the bases collapse (atelectasis), secretions are retained and can become infected (pneumonia). Good analgesia, chest physiotherapy and early mobilisation counteract each link.",
      rule: "Pain stops breathing deeply; treat the pain and get them moving.",
    },
    q2: {
      kind: "recognition",
      stem: "A 64-year-old woman on day 5 after an anterior resection has persistent tachycardia, new abdominal pain and guarding, and a CRP that fell after surgery but is now rising again.",
      prompt: "What complication must be suspected?",
      keyPoints: ["Day 3 to 7 after bowel anastomosis", "Persistent tachycardia", "Peritonism", "Rising CRP after the early peak", "Anastomotic leak: sepsis pathway, CT, senior surgical review"],
      model: "Anastomotic leak. She needs the sepsis pathway, urgent senior surgical review and CT with contrast; many leaks need return to theatre or drainage.",
      answerLabel: "Anastomotic leak",
      rule: "Day 3 to 7 sepsis after bowel surgery: leak until proven otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 78-year-old man has passed no urine for 6 hours on day 1 after hip surgery. He is comfortable, with stable observations and a palpable, dull suprapubic mass. He has no catheter.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Acute urinary retention", why: "Correct. A palpable bladder with no output in an older man after surgery, often worsened by opioids and anaesthesia." },
        { text: "Pre-renal AKI from hypovolaemia", why: "Would not cause a palpable distended bladder; observations are stable.", errorType: "reading" },
        { text: "Acute tubular necrosis", why: "Renal causes do not fill the bladder.", errorType: "mechanism" },
        { text: "Normal post-operative oliguria", why: "Complete absence of urine with a palpable bladder is not normal.", errorType: "threshold" },
        { text: "Ureteric injury", why: "Unlikely after hip surgery and would not cause a full bladder.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Always check for an obstructed outflow (bladder scan, catheter) before treating low urine output as a renal or volume problem.",
      rule: "No urine: scan the bladder first.",
    },
    q4: {
      kind: "investigation",
      stem: "A 50-year-old woman has a temperature of 38.6 °C, heart rate 112 per minute and new abdominal pain on day 5 after a laparoscopic bowel resection.",
      lead: "Which investigation is most likely to confirm the cause?",
      options: [
        { text: "CT abdomen and pelvis with contrast", why: "Correct. Shows anastomotic leak or collection." },
        { text: "Abdominal radiograph", why: "Poor at showing leaks or collections; free gas is expected after surgery.", errorType: "knowledge" },
        { text: "Urine dip only", why: "Does not explain new abdominal pain and tachycardia.", errorType: "application" },
        { text: "Repeat observations in 4 hours", why: "Delays diagnosis of a dangerous complication.", errorType: "sequencing" },
        { text: "Leg vein ultrasound", why: "VTE does not explain abdominal pain and peritonism.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Once resuscitation and the sepsis pathway are under way, CT is the key test for leak or collection.",
      rule: "Suspected leak: CT with contrast.",
    },
    q5: {
      kind: "management",
      stem: "A 66-year-old man 4 hours after a thyroidectomy has a rapidly swelling neck, stridor and difficulty breathing.",
      lead: "What is the most appropriate immediate action?",
      options: [
        { text: "Call for senior help and open the wound sutures at the bedside to release the haematoma", why: "Correct. A compressing haematoma threatens the airway; decompression is life-saving while anaesthetic and surgical help arrive." },
        { text: "Arrange an urgent ultrasound of the neck", why: "Delays decompression of a threatened airway.", errorType: "sequencing" },
        { text: "Give nebulised salbutamol", why: "Stridor here is from external compression, not bronchospasm.", errorType: "mechanism" },
        { text: "Check serum calcium", why: "Hypocalcaemia occurs later and does not explain a swelling neck.", errorType: "discrimination" },
        { text: "Observe and reassess in an hour", why: "Airway compromise can progress within minutes.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Reactionary haemorrhage after neck surgery can obstruct the airway; release the haematoma and secure the airway immediately.",
      rule: "Swelling neck after thyroid surgery: open the wound.",
      safetyCritical: true,
    },
  },
  levels: {
    "Surgical tissue injury, anaesthesia and immobility after the operation": { beginner: "Surgery, anaesthetic and lying still" },
    "Bleeding: primary, reactionary or secondary haemorrhage": { beginner: "Bleeding early or late" },
    "Shallow breathing collapses alveoli: atelectasis and pneumonia": { beginner: "Lungs collapse and get infected" },
    "Infection: wound, urine, line, collection or anastomotic leak": { beginner: "Infection or a leaking join" },
    "Stasis, endothelial injury and hypercoagulability cause DVT and PE": { beginner: "Blood clots in legs or lungs" },
    "Tachycardia, fever, hypotension, oliguria or new pain": { beginner: "Warning signs on the chart" },
    "Falling haemoglobin, rising CRP or creatinine, raised lactate": { beginner: "Blood tests show the problem" },
    "Septic shock, haemorrhagic shock, AKI, PE or death": { beginner: "Becoming very unwell" },
  },
  enquiry: {
    opening: "A slight fever on the first day after surgery is very common, and it is often blamed on collapsed lung bases.",
    questions: [
      {
        question: "Does atelectasis actually cause early post-operative fever?",
        status: "debated",
        answer: {
          beginner: "Doctors have long said that collapsed lung bases cause fever after surgery, but studies have not clearly shown this. The fever may simply be the body's reaction to the operation.",
          student: "Atelectasis and early fever are both common, so they often occur together, but studies have not consistently shown a causal link; the inflammatory response to tissue injury is an alternative explanation. Either way, early mild fever in a well patient is rarely infection.",
          advanced: "Cytokine release from surgical tissue injury plausibly explains early fever; separating it from atelectasis is difficult because both scale with operation size and pain.",
        },
        discriminate: "Whether the degree of atelectasis on imaging predicts fever independently of operation size and inflammatory markers.",
        limits: "Observational studies with variable definitions of fever and atelectasis.",
        claims: ["OTP-PSC-010"],
      },
    ],
  },
  sources: [S.ng89, S.ukGuidance, S.textbook],
  claims: [
    { id: "OTP-PSC-010", text: "Physiology of the post-operative stress response; time course of complications (primary, reactionary and secondary haemorrhage; atelectasis and pneumonia; wound, urinary, line and intra-abdominal infection; anastomotic leak typically days 3 to 7; ileus; urinary retention; AKI; delirium; DVT and PE from Virchow's triad; dehiscence, hernia and adhesions); causes of post-operative fever; oliguria threshold of about 0.5 mL/kg/h; failure to rescue; and the debated role of atelectasis in early fever. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OTP-PSC-001", text: "Assess every surgical and trauma patient for VTE and bleeding risk on admission or by the first consultant review with a published tool, and reassess at consultant review or if the condition changes; start pharmacological prophylaxis within 14 hours of the decision to admit when used. Abdominal surgery at increased risk: mechanical prophylaxis (anti-embolism stockings or intermittent pneumatic compression) from admission until mobility returns, plus LMWH or fondaparinux for at least 7 days if VTE risk outweighs bleeding risk; consider extending to 28 days after major abdominal cancer surgery. No anti-embolism stockings in peripheral arterial disease, peripheral neuropathy, fragile skin, severe leg oedema or poor fit.", source: "nice-ng89", locator: "Recommendations 1.1.5 to 1.1.8, 1.3.1 and 1.14.1 to 1.14.4", review: "unreviewed" },
    { id: "OTP-PSC-020", text: "Post-operative care and response to complications: early warning score observations, multimodal analgesia, fluid balance and early feeding, mobilisation, physiotherapy, VTE prophylaxis; ABCDE and sepsis pathway; bleeding management with blood products and coagulopathy correction; investigations (blood count, renal function, CRP trend, clotting, lactate, cultures, chest radiograph, urine and wound cultures, CT with contrast for leak or collection, CT pulmonary angiography or leg ultrasound for VTE); oliguria approach starting with the catheter and bladder; source control and return to theatre; ileus and delirium care; immediate decompression of a neck haematoma after thyroid surgery; senior and critical care escalation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
