import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Urinary tract calculi (renal and ureteric stones). Teaching draft, not clinically reviewed.
 * No UK guideline was read for this page: investigation and management are general UK teaching and flagged unchecked.
 */
export const urinaryTractCalculi: TopicPage = {
  slug: "urinary-tract-calculi",
  vignette: {
    text:
      "A 36-year-old delivery driver is brought in at the end of a hot week, doubled over and unable to keep still. The pain began suddenly in his right loin two hours ago, comes in waves that make him vomit and now shoots into his groin and the tip of his penis. He is afebrile with normal blood pressure. His abdomen is soft. Urine dipstick shows blood only.",
    question: "Why does the pain come in waves and move, and why can he not lie still?",
    reveal:
      "Ureteric colic from a stone. A crystal mass formed in concentrated urine has dropped into the ureter; the ureter contracts hard against it and the kidney's capsule stretches as pressure rises, giving waves of visceral pain referred along the same nerve segments to the groin and genitalia. Because nothing is inflamed against the abdominal wall, movement does not make it worse. He needs a non-steroidal anti-inflammatory drug for pain, a check for fever and renal function, and a non-contrast CT to confirm the stone, its size and its position.",
  },
  summary: {
    beginner:
      "Stones form when substances in the urine, most often calcium salts, become concentrated enough to crystallise. A stone sitting in the kidney may cause nothing. When one moves into the narrow tube to the bladder it causes sudden, severe pain in the side that comes in waves and spreads to the groin. Small stones usually pass by themselves; larger ones are broken up or removed. A blocked kidney with an infection is an emergency.",
    student:
      "Most stones are calcium oxalate or calcium phosphate; others are struvite (infection with urease-producing organisms such as Proteus, forming staghorn calculi), uric acid (radiolucent on plain film, associated with gout and acidic urine) and cystine (cystinuria). Risk factors: dehydration, high salt and animal protein intake, hypercalciuria, hyperparathyroidism, gout, inflammatory bowel disease or ileal resection (enteric hyperoxaluria), recurrent infection, anatomical abnormalities and some medicines. Presentation: sudden colicky loin-to-groin pain, restlessness, nausea and haematuria. Investigation: urinalysis, renal function, calcium and urate, and urgent non-contrast CT of the kidneys, ureters and bladder (CT KUB); ultrasound for pregnant women and children. Management: an NSAID is first-line analgesia; small ureteric stones often pass spontaneously, helped by an alpha-blocker for distal stones; otherwise shockwave lithotripsy, ureteroscopy or percutaneous nephrolithotomy according to size and site. Fever with an obstructing stone requires urgent decompression. Prevent recurrence with fluids and dietary change.",
    advanced:
      "Supersaturation is necessary but not sufficient: healthy urine is often supersaturated yet stone free because citrate, magnesium and urinary proteins inhibit crystal growth and aggregation. Many calcium oxalate stones grow attached to plaques of calcium phosphate in the papillary interstitium (Randall's plaques), not free in the urine. Colic pain is driven by prostaglandin-mediated rises in renal blood flow and pelvic pressure as well as by ureteric spasm, which is why NSAIDs work on the mechanism and not just the symptom.",
  },
  normal: {
    beginner:
      "Urine carries dissolved salts out of the body. Enough water, and natural substances in urine that stop crystals sticking together, keep them dissolved. The ureter moves urine to the bladder by gentle waves of squeezing.",
    student:
      "Calcium, oxalate, phosphate and urate are kept in solution by urine volume, pH and inhibitors such as citrate. The ureter is narrowest at the pelviureteric junction, where it crosses the pelvic brim over the iliac vessels, and at the vesicoureteric junction.",
    advanced:
      "Urinary pH determines solubility: uric acid and cystine precipitate in acidic urine, calcium phosphate and struvite in alkaline urine. Visceral afferents from the kidney and ureter enter the cord at T10 to L2.",
  },
  keyPoints: [
    "Colicky loin-to-groin pain in a restless patient with haematuria.",
    "NSAID is first-line analgesia.",
    "Non-contrast CT KUB is the investigation of choice; ultrasound in pregnancy and children.",
    "Fever with an obstructing stone: urgent decompression.",
    "Over 60 with first 'renal colic': exclude a leaking abdominal aortic aneurysm.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Concentrated urine and excess stone-forming solutes",
      why: {
        beginner: "Not drinking enough, a salty diet, or the body putting too much calcium or other salts into the urine.",
        student: "Low urine volume, hypercalciuria, hyperoxaluria, hyperuricosuria, low citrate, abnormal urinary pH, infection with urease-producing bacteria, and stasis from anatomical abnormalities.",
      },
      claims: ["KID-CALC-010"],
    },
    {
      id: "crystal",
      kind: "process",
      label: "Crystals form and grow into a stone",
      from: [{ id: "risk", verb: "supersaturates urine, so", type: "causes" }],
      why: {
        beginner: "The salts can no longer stay dissolved, so crystals form and stick together.",
        student: "Supersaturation leads to nucleation, growth and aggregation, often anchored on the renal papilla. Urease splits urea to ammonia, alkalinising urine and precipitating struvite as a staghorn calculus.",
      },
      claims: ["KID-CALC-010"],
    },
    {
      id: "lodge",
      kind: "process",
      label: "Stone lodges in the ureter",
      from: [{ id: "crystal", verb: "detaches and", type: "causes" }],
      predict: "The ureter has three natural narrowings. Where is a small stone most likely to stop?",
      why: {
        beginner: "The stone leaves the kidney and gets stuck in the narrow tube to the bladder.",
        student: "Stones arrest at the pelviureteric junction, the pelvic brim or, most often for small stones, the vesicoureteric junction.",
      },
      claims: ["KID-CALC-010"],
    },
    {
      id: "pressure",
      kind: "process",
      label: "Ureteric spasm and raised pressure above the stone",
      from: [{ id: "lodge", verb: "obstructs flow, causing", type: "causes" }],
      why: {
        beginner: "The tube squeezes hard to push the stone on, and pressure builds up behind it in the kidney.",
        student: "Hyperperistalsis against the obstruction, with prostaglandin-driven increases in renal blood flow and urine production, raises collecting system pressure and stretches the renal capsule.",
      },
      claims: ["KID-CALC-010"],
    },
    {
      id: "colic",
      kind: "symptom",
      label: "Colicky loin-to-groin pain, vomiting",
      from: [{ id: "pressure", verb: "is felt as", type: "causes" }],
      why: "Visceral pain entering at T10 to L2 is referred to the loin, iliac fossa, groin, testis or labium as the stone descends. Shared autonomic pathways cause nausea and vomiting. The patient writhes because no position relieves it.",
      claims: ["KID-CALC-010"],
    },
    {
      id: "haematuria",
      kind: "lab",
      label: "Haematuria on dipstick",
      from: [{ id: "lodge", verb: "abrades the urothelium, shown by", type: "reveals" }],
      why: {
        beginner: "The stone scratches the lining and a little blood appears in the urine.",
        student: "Present in most but not all patients; its absence does not exclude a stone. Nitrites and leucocytes raise concern about infection.",
      },
      claims: ["KID-CALC-010"],
    },
    {
      id: "hydro",
      kind: "sign",
      label: "Renal angle tenderness and hydronephrosis",
      from: [{ id: "pressure", verb: "dilates the kidney, causing", type: "causes" }],
      why: "The obstructed kidney is tender to percussion; imaging shows a dilated ureter and collecting system above the stone.",
      claims: ["KID-CALC-010"],
    },
    {
      id: "infected",
      kind: "complication",
      label: "Infected obstructed kidney and sepsis",
      from: [{ id: "pressure", verb: "stagnant urine above the stone risks", type: "risk" }],
      why: {
        beginner: "Bacteria trapped behind the stone turn the kidney into an abscess that antibiotics cannot reach.",
        student: "Pyonephrosis under pressure seeds the bloodstream. Antibiotics penetrate poorly without drainage, so urgent nephrostomy or stenting is required.",
      },
      claims: ["KID-CALC-010"],
    },
    {
      id: "renal",
      kind: "complication",
      label: "Kidney injury and recurrent stones",
      from: [{ id: "pressure", verb: "if prolonged or bilateral causes", type: "risk" }],
      why: "Prolonged obstruction scars the kidney; obstruction of a single functioning kidney or both sides causes acute kidney injury. Without prevention about half of people form another stone within several years.",
      claims: ["KID-CALC-010"],
    },
  ],
  mindMap: [
    { label: "Stone types", items: ["Calcium oxalate", "Calcium phosphate", "Struvite (infection, staghorn)", "Uric acid (radiolucent)", "Cystine"] },
    { label: "Risk factors", items: ["Dehydration", "High salt and animal protein", "Hyperparathyroidism", "Gout", "Bowel disease or resection", "Recurrent urinary infection", "Family history", "Anatomical abnormality"] },
    { label: "Sites of impaction", items: ["Pelviureteric junction", "Pelvic brim", "Vesicoureteric junction"] },
    { label: "Treatment", items: ["NSAID analgesia", "Watchful waiting", "Alpha-blocker", "Shockwave lithotripsy", "Ureteroscopy", "Percutaneous nephrolithotomy", "Nephrostomy or stent"] },
    { label: "Prevention", items: ["High fluid intake", "Less salt", "Normal dietary calcium", "Potassium citrate", "Thiazide", "Treat the cause"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden severe loin pain in waves, radiating to the groin, testis or labium", node: "colic", presents: ["loin-pain", "abdominal-pain"], claims: ["KID-CALC-010"] },
      { text: "Nausea and vomiting", node: "colic", presents: ["vomiting", "nausea"] },
      { text: "Visible or dipstick haematuria", node: "haematuria", presents: ["haematuria"] },
      { text: "Urgency, frequency and strangury as the stone nears the bladder", node: "lodge", presents: ["urinary-symptoms"] },
      { text: "Fever or rigors", node: "infected", presents: ["fever"] },
    ],
    signs: [
      { text: "Restless, unable to find a comfortable position", node: "colic" },
      { text: "Renal angle tenderness with a soft abdomen", node: "hydro" },
      { text: "Pyrexia, tachycardia or hypotension suggests an infected obstructed system", node: "infected", presents: ["deteriorating-patient"] },
    ],
    labs: [
      { text: "Blood on urine dipstick; nitrites or leucocytes if infected", node: "haematuria", presents: ["abnormal-urinalysis"] },
      { text: "Raised creatinine if obstruction is bilateral or in a single kidney", node: "renal", presents: ["acute-kidney-injury-presentation"] },
      { text: "Raised calcium or urate pointing to a cause", node: "risk" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urine dipstick and culture; pregnancy test where relevant",
        shows: {
          beginner: "Blood supports a stone. Signs of infection in the urine change the urgency.",
          student: "Haematuria supports the diagnosis; nitrites, leucocytes or a positive culture with obstruction signal an emergency. Pregnancy changes the imaging choice.",
        },
        node: "haematuria",
        claims: ["KID-CALC-020"],
      },
      { test: "Urea and electrolytes, full blood count, C-reactive protein, calcium and urate", shows: "Renal function before NSAIDs and to detect obstruction of a single kidney; infection; an underlying metabolic cause.", node: "renal", claims: ["KID-CALC-001","KID-CALC-020"] },
    ],
    confirmatory: [
      { test: "Non-contrast CT of the kidneys, ureters and bladder, within 24 hours", shows: "Shows almost all stones with their size, position and density, hydronephrosis, and alternative diagnoses. Ultrasound first in pregnancy and in children and young people.", node: "lodge", claims: ["KID-CALC-001"] },
    ],
    definitive: [
      { test: "Stone analysis, and metabolic assessment in recurrent or high-risk stone formers", shows: "Stone composition and, where indicated, serum parathyroid hormone and 24-hour urine chemistry guide prevention.", node: "crystal", claims: ["KID-CALC-001","KID-CALC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Analgesia with an NSAID by any route (commonly rectal or intramuscular diclofenac); intravenous paracetamol if NSAIDs are contraindicated or insufficient, then an opioid; no antispasmodics; antiemetic", claims: ["KID-CALC-001"] },
      { action: "Fever or sepsis with an obstructing stone: intravenous antibiotics and emergency decompression by nephrostomy or ureteric stent", claims: ["KID-CALC-020"] },
    ],
    firstLine: [
      { action: "Small ureteric stone with controlled pain, no infection and normal renal function: watchful waiting, as most stones under 5 mm pass spontaneously; sieve the urine and arrange follow-up imaging", claims: ["KID-CALC-020"] },
      { action: "Consider an alpha-blocker such as tamsulosin for a distal ureteric stone under 10 mm", claims: ["KID-CALC-001"] },
    ],
    definitive: [
      { action: "Ureteric stone with renal colic: treat within 48 hours if pain is not tolerated or the stone is unlikely to pass. Adults: ureteric stone under 10 mm, shockwave lithotripsy (SWL), or ureteroscopy if SWL is unsuitable; 10 to 20 mm, ureteroscopy. Renal stone under 10 mm, SWL; 10 to 20 mm, ureteroscopy or SWL", claims: ["KID-CALC-001"] },
      { action: "Renal stones over 20 mm including staghorn: percutaneous nephrolithotomy (PCNL); asymptomatic renal stones under 5 mm can be watched", claims: ["KID-CALC-001"] },
      { action: "Prevent recurrence: 2.5 to 3 litres of water a day with fresh lemon juice, avoid fizzy drinks, salt no more than 6 g a day, normal calcium intake (700 to 1,200 mg); for recurrent mainly calcium oxalate stones consider potassium citrate, or a thiazide if hypercalciuria; treat hyperparathyroidism, gout or infection", claims: ["KID-CALC-001","KID-CALC-020"] },
    ],
    escalation: [
      { action: "Admit under urology for uncontrolled pain, a solitary or transplanted kidney, bilateral stones, acute kidney injury, pregnancy or any sign of infection", claims: ["KID-CALC-020"] },
    ],
  },
  reasoning: [
    { answer: "Urine volume, pH and inhibitors such as citrate keep salts dissolved, and the ureter carries urine by peristalsis through three natural narrowings." },
    { answer: "Supersaturated urine forms crystals that grow into a stone, which then lodges in the ureter." },
    { answer: "Obstruction raises pressure and provokes spasm; stagnant urine can become infected and prolonged obstruction damages the kidney." },
    { answer: "Sudden colicky loin-to-groin pain in a restless patient, with vomiting and haematuria." },
    { answer: "Ruptured abdominal aortic aneurysm, pyelonephritis, appendicitis, diverticulitis, biliary colic, ectopic pregnancy, ovarian or testicular torsion and musculoskeletal pain." },
    { answer: "Fever or sepsis, anuria or a single kidney, uncontrolled pain, and an older patient in whom an aneurysm has not been excluded." },
    { answer: "Relieve pain with an NSAID, confirm the stone and its size by CT, let small stones pass and remove the rest, and always drain an infected obstructed kidney." },
    { answer: "Stone size and site, infection, renal function, pregnancy and a solitary kidney decide between waiting, intervention and emergency drainage." },
  ],
  twist: {
    change: "The patient is a 71-year-old man with hypertension who smokes. He has sudden left loin pain radiating to the groin, looks grey and sweaty, and his blood pressure is 92/54 mmHg. He has never had a stone.",
    consequence: "A first presentation of 'renal colic' at this age with hypotension is a leaking abdominal aortic aneurysm until proven otherwise. He needs immediate senior and vascular review and urgent imaging; an NSAID and a routine stone scan would lose time and harm him.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why an NSAID is effective for the pain of ureteric colic.",
      prompt: "What do prostaglandins do in an obstructed kidney?",
      keyPoints: ["Obstruction triggers prostaglandin release", "Prostaglandins dilate the afferent arteriole and raise renal blood flow and urine output", "Pressure in the collecting system rises and the capsule stretches", "NSAIDs block prostaglandin synthesis, lowering pressure", "They also reduce ureteric oedema and spasm"],
      model: "Obstruction causes the kidney to release prostaglandins, which dilate the afferent arteriole and increase blood flow and urine production, driving up pressure in the collecting system and stretching the capsule. An NSAID inhibits prostaglandin synthesis, so the pressure falls, and it also reduces ureteric smooth muscle spasm and oedema around the stone. It therefore treats the cause of the pain.",
      rule: "NSAIDs lower the pressure, not just the pain.",
    },
    q2: {
      kind: "recognition",
      stem: "A 48-year-old woman with a known 7 mm right ureteric stone, awaiting treatment, returns with a temperature of 38.9 °C, rigors, heart rate 120 beats per minute and worsening right loin pain.",
      prompt: "What is the diagnosis and the definitive emergency treatment?",
      keyPoints: ["Obstructing stone plus fever", "Infected obstructed kidney", "Sepsis resuscitation and intravenous antibiotics", "Urgent decompression", "Nephrostomy or ureteric stent, stone treated later"],
      model: "An infected obstructed kidney. Alongside sepsis treatment with cultures, intravenous antibiotics and fluids, she needs emergency decompression by percutaneous nephrostomy or a retrograde ureteric stent. The stone is dealt with once the infection has settled.",
      answerLabel: "Infected obstructed kidney: drain it",
      rule: "Stone plus fever equals drainage.",
    },
    q3: {
      kind: "investigation",
      stem: "A 40-year-old man has typical ureteric colic. He is afebrile, the dipstick shows blood and his creatinine is normal. His pain has settled after diclofenac.",
      lead: "Which imaging investigation is most appropriate?",
      options: [
        { text: "Non-contrast CT of the kidneys, ureters and bladder", why: "Correct. The most sensitive and specific test; shows size and site." },
        { text: "Plain abdominal radiograph", why: "Misses radiolucent and small stones.", errorType: "knowledge" },
        { text: "Intravenous urogram", why: "Superseded by CT.", errorType: "knowledge" },
        { text: "Contrast-enhanced CT of the abdomen in the portal venous phase", why: "Contrast can obscure stones; the stone protocol is unenhanced.", errorType: "application" },
        { text: "MRI of the abdomen", why: "Stones are poorly seen on MRI.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Unenhanced CT confirms the diagnosis and gives the information needed to plan treatment.",
      rule: "Suspected stone: non-contrast CT KUB.",
    },
    q4: {
      kind: "management",
      stem: "CT shows a 4 mm stone at the right vesicoureteric junction with mild hydronephrosis. The patient is comfortable on oral analgesia, afebrile, with normal renal function and two kidneys.",
      lead: "What is the most appropriate plan?",
      options: [
        { text: "Discharge with analgesia, advice to return if feverish or in uncontrolled pain, and follow-up imaging", why: "Correct. A stone of this size at the lower ureter is very likely to pass." },
        { text: "Emergency nephrostomy", why: "For an infected or threatened obstructed kidney.", errorType: "threshold" },
        { text: "Percutaneous nephrolithotomy", why: "For large renal stones.", errorType: "application" },
        { text: "Oral antibiotics for seven days", why: "There is no evidence of infection.", errorType: "knowledge" },
        { text: "Restrict fluids until the stone passes", why: "A good fluid intake is encouraged.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Size and position predict spontaneous passage; safety-net advice covers the dangerous complications.",
      rule: "Small, distal, uncomplicated: let it pass.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 55-year-old woman has recurrent urinary tract infections with Proteus mirabilis. Her urine is persistently alkaline and a radiograph shows a large branching opacity filling the right renal pelvis and calyces.",
      lead: "What is the most likely composition of the stone?",
      options: [
        { text: "Struvite (magnesium ammonium phosphate)", why: "Correct. Urease-producing bacteria alkalinise urine and form staghorn calculi." },
        { text: "Uric acid", why: "Forms in acidic urine and is radiolucent on plain film.", errorType: "discrimination" },
        { text: "Calcium oxalate", why: "The commonest stone, but not linked to Proteus or a staghorn shape.", errorType: "discrimination" },
        { text: "Cystine", why: "Occurs in inherited cystinuria, usually presenting young.", errorType: "knowledge" },
        { text: "Cholesterol", why: "A component of gallstones, not urinary stones.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "The organism, urine pH and shape identify an infection stone, which needs complete removal to clear the infection.",
      rule: "Proteus, alkaline urine, staghorn: struvite.",
    },
  },
  levels: {
    "Concentrated urine and excess stone-forming solutes": { beginner: "Too little water, too much salt in the urine" },
    "Crystals form and grow into a stone": { beginner: "Crystals clump into a stone" },
    "Stone lodges in the ureter": { beginner: "The stone sticks in the tube to the bladder" },
    "Ureteric spasm and raised pressure above the stone": { beginner: "The tube squeezes and pressure builds" },
    "Colicky loin-to-groin pain, vomiting": { beginner: "Waves of severe pain from side to groin" },
    "Haematuria on dipstick": { beginner: "Blood in the urine" },
    "Renal angle tenderness and hydronephrosis": { beginner: "A tender, swollen kidney" },
    "Infected obstructed kidney and sepsis": { beginner: "A blocked kidney can become infected" },
    "Kidney injury and recurrent stones": { beginner: "Kidney damage and more stones later" },
  },
  enquiry: {
    opening: "It seems obvious that someone with calcium stones should eat less calcium. The opposite turns out to be closer to the truth.",
    questions: [
      {
        question: "Why does a low-calcium diet not protect against calcium oxalate stones?",
        status: "established",
        answer: {
          beginner: "Calcium in food grabs hold of oxalate in the gut and carries it out in the stool. Eat too little calcium and more oxalate is absorbed and ends up in the urine, where it forms stones.",
          student: "Dietary calcium binds oxalate in the intestinal lumen, forming an insoluble complex that is not absorbed. Restricting calcium increases free oxalate absorption and urinary oxalate excretion, which raises calcium oxalate supersaturation more than the small fall in urinary calcium lowers it. A normal calcium intake with reduced salt and animal protein is advised.",
          advanced: "Urinary oxalate has a larger effect on calcium oxalate supersaturation than urinary calcium, mole for mole. The same mechanism explains enteric hyperoxaluria in fat malabsorption, where calcium is bound by unabsorbed fatty acids and oxalate is left free. Calcium supplements taken away from meals do not bind dietary oxalate and may behave differently from dietary calcium.",
        },
        discriminate: "Measuring 24-hour urinary oxalate and calcium on controlled diets of differing calcium content shows directly which change dominates.",
        limits: "Dietary studies rely on adherence and on urinary chemistry as a stand-in for stone events, and results in men with hypercalciuria may not apply to everyone.",
        claims: ["KID-CALC-010"],
      },
    ],
  },
  sources: [S.ng118, S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-CALC-010", text: "Stone types and their associations; supersaturation, inhibitors and urinary pH; risk factors; sites of ureteric narrowing; mechanism and referral of colic pain and the role of prostaglandins; haematuria; hydronephrosis; infected obstructed kidney; recurrence; relation between dietary calcium, intestinal oxalate absorption and stone risk. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-CALC-001", text: "NG118: suspected renal colic, urgent (within 24 hours) low-dose non-contrast CT in adults; ultrasound in pregnancy and first in children. Analgesia: NSAID by any route first, IV paracetamol if not suitable or insufficient, then consider opioids; no antispasmodics. Consider alpha-blockers for distal ureteric stones under 10 mm. Ureteric stone with colic: surgical treatment within 48 hours if pain not tolerated or stone unlikely to pass. Tables: renal under 10 mm offer SWL; 10 to 20 mm consider URS or SWL; over 20 mm offer PCNL. Ureteric under 10 mm offer SWL; 10 to 20 mm offer URS. Watchful waiting for asymptomatic renal stones under 5 mm. Measure serum calcium; consider stone analysis. Prevention: 2.5 to 3 L water, lemon juice, avoid carbonated drinks, salt 6 g or less, normal calcium; potassium citrate or thiazide for recurrent calcium oxalate stones.", source: "nice-ng118", locator: "Recommendations 1.1.1 to 1.1.3, 1.2.1 to 1.2.4, 1.3.1, 1.5.1 to 1.5.5 (tables 1 and 2), 1.7.1, 1.7.2, 1.8.1 to 1.8.5", review: "unreviewed" },
    { id: "KID-CALC-020", text: "Blood tests other than calcium; decompression of an infected obstructed kidney; admission criteria; follow-up imaging and spontaneous passage rates. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
