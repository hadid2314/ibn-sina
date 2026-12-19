import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Abdominal distension (presentation). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const abdominalDistension: TopicPage = {
  slug: "abdominal-distension",
  vignette: {
    text:
      "A 58-year-old man who drinks heavily notices over six weeks that his trousers no longer fasten and he is breathless lying flat. His flanks are dull to percussion and the dullness moves when he rolls onto his side. He has spider naevi on his chest and his ankles are swollen. He is not in pain and is opening his bowels normally.",
    question: "What is filling his abdomen, what is the likely cause, and what is the first test?",
    reveal:
      "Free fluid (ascites), most likely from portal hypertension in alcohol-related cirrhosis. The first test is a diagnostic ascitic tap: albumin to calculate the serum-ascites albumin gradient, cell count to look for spontaneous bacterial peritonitis, culture, protein and cytology. Treat with salt restriction and a diuretic built around spironolactone, and drain a large, tense collection.",
  },
  summary: {
    beginner:
      "A swollen tummy has a short list of causes: fat, fluid, gas, stool, a baby, or a big lump. Tapping the tummy and asking a few questions usually tells them apart. Some causes, such as a blocked bowel, are emergencies.",
    student:
      "Abdominal distension: think the five Fs (fat, fluid, flatus, faeces, fetus) plus a large mass or organ. Ascites gives shifting dullness; bowel obstruction gives a tympanic, tender abdomen with vomiting and absolute constipation; pregnancy must be excluded in anyone who could be pregnant. Key tests: pregnancy test, liver function and albumin, ultrasound, diagnostic paracentesis with serum-ascites albumin gradient (SAAG), and CT when obstruction or malignancy is suspected. Persistent bloating in a woman needs CA125 and pelvic ultrasound to look for ovarian cancer.",
    advanced:
      "Functional bloating shows that the feeling of distension and measured girth can part company: in abdominophrenic dyssynergia the diaphragm descends and the anterior wall relaxes, so girth rises without much extra gas. A high SAAG points to portal hypertension, but mixed causes (cirrhosis with peritoneal malignancy or tuberculosis) are common, so cytology and culture still matter.",
  },
  normal: {
    beginner: "The tummy holds the guts, a little gas and stool. Its muscular wall stays firm and flat, and the bowel keeps things moving along.",
    student:
      "Abdominal girth reflects wall tone, fat, and the volume of gas, fluid and solid within the peritoneal cavity and bowel lumen. Peristalsis clears gas and contents; Starling forces keep peritoneal fluid to a thin film.",
    advanced: "The diaphragm and anterior wall muscles adjust reflexly to intraluminal volume; failure of this accommodation reflex produces visible distension from small gas loads.",
  },
  keyPoints: [
    "Fat, fluid, flatus, faeces, fetus, and a large mass or organ.",
    "Shifting dullness: ascites; tympanic and tender with vomiting: obstruction.",
    "Pregnancy test in anyone who could be pregnant.",
    "Diagnostic tap in new ascites: SAAG, cell count, culture, cytology.",
    "Persistent bloating in a woman: think ovarian cancer.",
  ],
  mechanism: [
    {
      id: "normal",
      kind: "trigger",
      label: "Abdominal wall contains gut, gas, fluid and solids",
      why: {
        beginner: "The tummy can only stretch so far before it bulges.",
        student: "Girth rises when any compartment enlarges: wall fat, peritoneal fluid, bowel gas or contents, the uterus, or a solid organ.",
      },
      claims: ["GIP-AD-010"],
    },
    {
      id: "ascites",
      kind: "process",
      label: "Fluid collects in the peritoneal cavity",
      from: [{ id: "normal", verb: "when Starling forces fail,", type: "causes" }],
      why: {
        beginner: "High pressure in the liver veins, or a leaky lining, lets fluid seep into the belly.",
        student: "Portal hypertension raises sinusoidal pressure and triggers sodium retention (high SAAG); peritoneal malignancy or infection make a protein-rich exudate (low SAAG).",
      },
      claims: ["GIP-AD-010"],
    },
    {
      id: "obstruction",
      kind: "process",
      label: "Gas and fluid trapped above a bowel blockage",
      from: [{ id: "normal", verb: "when the lumen is blocked,", type: "causes" }],
      predict: "If the blockage is in the distal colon, will vomiting come early or late?",
      why: {
        beginner: "Gas and fluid build up behind the blockage like traffic behind a crash.",
        student: "Swallowed air and secretions accumulate proximally. Small bowel causes: adhesions, hernia. Large bowel: cancer, volvulus. Distal blocks distend more and vomit later.",
      },
      claims: ["GIP-AD-010"],
    },
    {
      id: "mass",
      kind: "process",
      label: "Enlarged organ, uterus or mass",
      from: [{ id: "normal", verb: "when a solid structure grows,", type: "causes" }],
      why: {
        beginner: "A baby, a big cyst or an enlarged liver or spleen pushes the wall out.",
        student: "Pregnancy, fibroids, ovarian cyst or tumour, hepatosplenomegaly, a distended bladder. Dull centrally with resonant flanks.",
      },
      claims: ["GIP-AD-010"],
    },
    {
      id: "functional",
      kind: "process",
      label: "Functional bloating and faecal loading",
      from: [{ id: "normal", verb: "with altered motility or sensation,", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Sometimes the gut is extra sensitive, or simply full of stool, and the tummy swells as the day goes on.",
        student: "Irritable bowel syndrome and constipation: visceral hypersensitivity and a disordered wall reflex; typically worse through the day and gone by morning.",
      },
      claims: ["GIP-AD-010"],
    },
    {
      id: "shifting",
      kind: "sign",
      label: "Shifting dullness or a tympanic, tender abdomen",
      from: [
        { id: "ascites", verb: "gives", type: "reveals" },
        { id: "obstruction", verb: "gives", type: "reveals" },
      ],
      why: {
        beginner: "Tapping tells fluid (dull, moves when you roll over) from gas (drum-like).",
        student: "Fluid gravitates to the flanks and shifts with position; gas-filled loops are tympanic. Tinkling or absent bowel sounds and tenderness suggest obstruction.",
      },
      claims: ["GIP-AD-010"],
    },
    {
      id: "tap",
      kind: "lab",
      label: "Ascitic SAAG, cell count and cytology",
      from: [{ id: "ascites", verb: "is characterised by", type: "reveals" }],
      why: {
        beginner: "A small sample of the fluid shows where it came from and whether it is infected.",
        student: "SAAG of 11 g/L or more suggests portal hypertension; a raised neutrophil count suggests spontaneous bacterial peritonitis; cytology looks for malignant cells.",
      },
      claims: ["GIP-AD-010", "GIP-AD-020"],
    },
    {
      id: "sbp",
      kind: "complication",
      label: "Spontaneous bacterial peritonitis",
      from: [{ id: "ascites", verb: "can become infected:", type: "risk" }],
      why: {
        beginner: "The fluid can get infected, sometimes with few symptoms.",
        student: "Gut bacteria translocate into cirrhotic ascites; may present only with confusion, fever or worsening kidney function.",
      },
      claims: ["GIP-AD-010"],
    },
    {
      id: "strangulation",
      kind: "complication",
      label: "Strangulation and perforation",
      from: [{ id: "obstruction", verb: "if untreated leads to", type: "risk" }],
      why: {
        beginner: "A blocked bowel can lose its blood supply and burst.",
        student: "Rising wall tension compromises venous then arterial flow; constant pain, fever, tachycardia, peritonism and raised lactate are warning signs.",
      },
      claims: ["GIP-AD-010"],
    },
  ],
  mindMap: [
    { label: "Fluid", items: ["Cirrhosis with portal hypertension", "Heart failure", "Peritoneal malignancy", "Nephrotic syndrome", "Tuberculous peritonitis"] },
    { label: "Flatus and faeces", items: ["Small bowel obstruction", "Large bowel obstruction", "Pseudo-obstruction", "Faecal loading", "Irritable bowel syndrome"] },
    { label: "Solid", items: ["Pregnancy", "Fibroids", "Ovarian tumour", "Hepatosplenomegaly", "Distended bladder"] },
    { label: "Red flags", items: ["Vomiting with absolute constipation", "Peritonism", "Weight loss", "Fever in known ascites", "Persistent bloating in a woman"] },
    { label: "Key tests", items: ["Pregnancy test", "Ultrasound", "Ascitic tap", "CA125", "Abdominal X-ray or CT"] },
  ],
  presentation: {
    symptoms: [
      { text: "Gradual swelling over weeks with ankle swelling", node: "ascites", presents: ["peripheral-oedema-and-ankle-swelling"], claims: ["GIP-AD-010"] },
      { text: "Colicky pain, vomiting and no flatus", node: "obstruction", presents: ["abdominal-pain", "vomiting", "constipation-presentation"] },
      { text: "Bloating that builds through the day with altered bowel habit", node: "functional", presents: ["bowel-habit-change"] },
      { text: "Missed period", node: "mass" },
      { text: "Weight loss, early satiety or night sweats", node: "mass", presents: ["weight-loss", "night-sweats"] },
    ],
    signs: [
      { text: "Shifting dullness and a fluid thrill", node: "shifting" },
      { text: "Tympanic, distended abdomen with abnormal bowel sounds", node: "shifting" },
      { text: "Stigmata of chronic liver disease and jaundice", node: "ascites", presents: ["jaundice"] },
      { text: "Palpable organ or mass, dull centrally", node: "mass", presents: ["abdominal-mass", "organomegaly", "pelvic-mass"] },
      { text: "Peritonism, tachycardia or fever", node: "strangulation" },
    ],
    labs: [
      { text: "Low albumin, deranged liver tests, low platelets", node: "ascites" },
      { text: "High SAAG and raised ascitic neutrophils", node: "tap", claims: ["GIP-AD-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Pregnancy test, observations and urine dipstick",
        shows: {
          beginner: "Rules pregnancy in or out and checks for sickness.",
          student: "Pregnancy is excluded first in anyone who could be pregnant. Tachycardia, fever and hypotension suggest a surgical emergency or infected ascites.",
        },
        node: "mass",
        claims: ["GIP-AD-020"],
      },
      { test: "FBC, U&E, LFT, albumin, clotting, CRP, lactate", shows: "Liver synthetic function, renal function, infection and ischaemia.", node: "ascites", claims: ["GIP-AD-020"] },
    ],
    confirmatory: [
      { test: "Abdominal ultrasound", shows: "Free fluid, liver texture and portal flow, organ size, pelvic masses. Guides a tap.", node: "ascites", claims: ["GIP-AD-020"] },
      { test: "Diagnostic ascitic tap", shows: "SAAG, neutrophil count, culture, protein and cytology.", node: "tap", claims: ["GIP-AD-020"] },
      { test: "CA125 and pelvic ultrasound in women with persistent bloating", shows: "Screens for ovarian cancer.", node: "mass", claims: ["GIP-AD-001", "GIP-AD-020"] },
    ],
    definitive: [
      { test: "CT abdomen and pelvis", shows: "Level and cause of obstruction, peritoneal deposits, masses.", node: "obstruction", claims: ["GIP-AD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected obstruction: ABCDE, nil by mouth, IV fluids, nasogastric decompression, analgesia, catheter and fluid balance, urgent surgical review", claims: ["GIP-AD-020"] },
      { action: "Known ascites with fever, pain, confusion or worsening renal function: diagnostic tap and treat spontaneous bacterial peritonitis with antibiotics promptly", claims: ["GIP-AD-020"] },
    ],
    firstLine: [
      { action: "Ascites from cirrhosis: salt restriction and spironolactone, adding furosemide if needed; monitor weight, sodium, potassium and creatinine", claims: ["GIP-AD-020"] },
      { action: "Functional bloating and faecal loading: treat constipation, dietary review, explain the mechanism", claims: ["GIP-AD-020"] },
    ],
    definitive: [
      { action: "Large or tense ascites: therapeutic paracentesis with albumin replacement for large volumes", claims: ["GIP-AD-020"] },
      { action: "Treat the cause: surgery for strangulation or an obstructing tumour; oncology or gynaecology referral for malignancy", claims: ["GIP-AD-020"] },
    ],
    escalation: [
      { action: "Refractory ascites or decompensated cirrhosis: hepatology referral (TIPS or transplant assessment); suspected cancer: urgent suspected-cancer pathway", claims: ["GIP-AD-001", "GIP-AD-020"] },
    ],
  },
  reasoning: [
    { answer: "The abdomen holds gut, gas, a film of fluid and solid organs inside a compliant wall." },
    { answer: "One compartment enlarges: fluid leaks, gas and contents are trapped, or an organ or mass grows." },
    { answer: "The wall stretches, the diaphragm is pushed up, and trapped bowel or infected fluid can become dangerous." },
    { answer: "Swelling with dullness that shifts (fluid), tympany with vomiting (gas), or a central dull mass." },
    { answer: "Most likely: functional bloating, constipation, obesity, pregnancy, ascites. Most dangerous: bowel obstruction with strangulation, infected ascites, ovarian or other malignancy." },
    { answer: "Vomiting with absolute constipation, peritonism, fever in known ascites, weight loss, persistent bloating in a woman." },
    { answer: "Decompress and resuscitate obstruction; sample and treat ascites; investigate a mass by imaging." },
    { answer: "Strangulation or perforation needs surgery; SBP needs antibiotics; malignancy changes the pathway to urgent referral." },
  ],
  twist: {
    change: "The same man with ascites becomes drowsy and febrile, with mild diffuse abdominal tenderness.",
    consequence: "Suspect spontaneous bacterial peritonitis (and hepatic encephalopathy): do a diagnostic tap now and start antibiotics without waiting for culture.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why portal hypertension causes ascites.",
      prompt: "Think about pressure in the sinusoids and what the kidneys do.",
      keyPoints: ["Raised sinusoidal pressure pushes fluid out", "Splanchnic vasodilatation lowers effective arterial volume", "Renin-angiotensin-aldosterone activation retains sodium and water", "Low albumin lowers oncotic pressure"],
      model: "Scarring raises sinusoidal pressure, forcing fluid into the peritoneum. Splanchnic vasodilatation makes the circulation appear underfilled, so the kidneys retain sodium and water through the renin-angiotensin-aldosterone system. Low albumin reduces oncotic pressure, adding to the leak.",
      rule: "Pressure up, sodium kept, albumin down.",
    },
    q2: {
      kind: "recognition",
      stem: "A 70-year-old woman has a distended, tympanic abdomen, colicky pain, faeculent vomiting and has passed no flatus for two days. She has an old laparotomy scar.",
      prompt: "What is the most dangerous likely cause, and what comes first?",
      keyPoints: ["Bowel obstruction, probably adhesional small bowel", "Nil by mouth and nasogastric tube", "IV fluids and electrolyte correction", "Urgent surgical review and CT", "Watch for strangulation"],
      model: "Adhesional small bowel obstruction. Resuscitate with IV fluids, nil by mouth, decompress with a nasogastric tube, give analgesia, and get urgent surgical review and CT. Peritonism or rising lactate suggests strangulation needing surgery.",
      answerLabel: "Bowel obstruction",
      rule: "Vomiting, distension, no flatus: obstruction.",
    },
    q3: {
      kind: "investigation",
      stem: "A man with new ascites has a serum albumin of 28 g/L and an ascitic albumin of 10 g/L.",
      lead: "What does this most suggest?",
      options: [
        { text: "Portal hypertension", why: "Correct. SAAG is 18 g/L, which is 11 or more." },
        { text: "Peritoneal carcinomatosis", why: "Usually a low SAAG unless portal hypertension coexists.", errorType: "threshold" },
        { text: "Nephrotic syndrome", why: "Typically a low SAAG with low ascitic protein.", errorType: "knowledge" },
        { text: "Tuberculous peritonitis", why: "Low SAAG exudate with lymphocytes.", errorType: "knowledge" },
        { text: "Pancreatic ascites", why: "Low SAAG with a high ascitic amylase.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "SAAG = serum albumin minus ascitic albumin. A gradient of 11 g/L or more indicates portal hypertension.",
      rule: "SAAG 11 or more: portal hypertension.",
    },
    q4: {
      kind: "discrimination",
      stem: "A woman describes abdominal bloating and alternating bowel habit. Examination is normal.",
      lead: "Which feature would most make you doubt a functional cause?",
      options: [
        { text: "New bloating present every day for months, starting in her late fifties", why: "Correct. New persistent bloating in an older woman needs CA125 to look for ovarian cancer." },
        { text: "Symptoms improve after opening her bowels", why: "Typical of irritable bowel syndrome.", errorType: "discrimination" },
        { text: "Bloating is worse after meals", why: "Common in functional bloating.", errorType: "discrimination" },
        { text: "Stress makes it worse", why: "Common in functional disorders.", errorType: "discrimination" },
        { text: "Flat abdomen in the morning", why: "Supports a functional cause.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Daily variation that resets overnight suggests a functional cause; persistence, age and weight loss point away from it.",
      rule: "Persistent bloating in an older woman: CA125.",
    },
    q5: {
      kind: "management",
      stem: "A woman with cirrhotic ascites is admitted with fever and confusion. Ascitic fluid has a raised neutrophil count.",
      lead: "What is the next step?",
      options: [
        { text: "Start intravenous antibiotics now", why: "Correct. Treat spontaneous bacterial peritonitis promptly; culture results come later." },
        { text: "Wait for ascitic culture before treatment", why: "Delay raises mortality; culture is often negative.", errorType: "sequencing" },
        { text: "Large-volume paracentesis", why: "Does not treat the infection.", errorType: "application" },
        { text: "Increase the diuretic dose", why: "Risks renal failure in infection.", errorType: "mechanism" },
        { text: "Arrange CT before any treatment", why: "Does not change immediate treatment.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "A raised ascitic neutrophil count is enough to treat as SBP.",
      rule: "Neutrophils up in ascites: antibiotics now.",
      safetyCritical: true,
    },
  },
  levels: {
    "Abdominal wall contains gut, gas, fluid and solids": { beginner: "The tummy holds gut, gas, fluid and organs" },
    "Fluid collects in the peritoneal cavity": { beginner: "Fluid builds up in the belly" },
    "Gas and fluid trapped above a bowel blockage": { beginner: "Gas is trapped behind a blockage" },
    "Enlarged organ, uterus or mass": { beginner: "Something solid grows" },
    "Functional bloating and faecal loading": { beginner: "Sensitive gut or a lot of stool" },
    "Shifting dullness or a tympanic, tender abdomen": { beginner: "Tapping tells fluid from gas" },
    "Ascitic SAAG, cell count and cytology": { beginner: "Testing a sample of the fluid" },
    "Spontaneous bacterial peritonitis": { beginner: "The fluid gets infected" },
    "Strangulation and perforation": { beginner: "Bowel loses its blood supply or bursts" },
  },
  enquiry: {
    opening: "Many people with bloating feel hugely swollen, yet scans show only a little extra gas.",
    questions: [
      {
        question: "Why can a small amount of gas make the abdomen visibly swell in functional bloating?",
        status: "emerging",
        answer: {
          beginner: "The muscles of the tummy and breathing muscle seem to react the wrong way, letting the belly push out.",
          student: "Studies of abdominophrenic dyssynergia suggest the diaphragm contracts and descends while the anterior wall relaxes, so contents are pushed forward rather than accommodated.",
          advanced: "The reflex appears to be behavioural and modifiable with biofeedback in small studies; how visceral hypersensitivity and gas handling interact with it is not settled.",
        },
        discriminate: "Measure girth, gas volume on CT and diaphragm position during episodes in the same people.",
        limits: "Studies are small and specialised; the reflex may not explain all bloating.",
        claims: ["GIP-AD-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-AD-010", text: "Causes of abdominal distension (fat, fluid, flatus, faeces, fetus, mass), the pathophysiology of ascites in portal hypertension, SAAG interpretation, bowel obstruction and strangulation, spontaneous bacterial peritonitis, examination for shifting dullness, and functional bloating with abdominophrenic dyssynergia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-AD-001", text: "NICE NG12 (read 2026-12-19): ascites or a pelvic or abdominal mass not obviously fibroids needs a suspected cancer pathway referral to gynaecological oncology; in women (and trans men or non-binary people with female reproductive organs), especially at 50 and over, persistent or frequent abdominal distension (bloating), early satiety or appetite loss, pelvic or abdominal pain, or urinary urgency or frequency, particularly more than 12 times a month, should prompt primary care tests (CA125, then ultrasound if raised).", source: "nice-ng12", locator: "Recommendations 1.5.1 to 1.5.3, 1.5.6 to 1.5.9", review: "unreviewed" },
    { id: "GIP-AD-020", text: "Pregnancy test first; bloods including liver tests, albumin and lactate; ultrasound; diagnostic paracentesis with SAAG, neutrophil count, culture and cytology; CA125 and pelvic ultrasound for persistent bloating in women; CT for obstruction or malignancy; resuscitation and decompression of obstruction; prompt antibiotics for SBP; salt restriction and spironolactone-based diuretics; large-volume paracentesis with albumin; hepatology and urgent suspected-cancer referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
