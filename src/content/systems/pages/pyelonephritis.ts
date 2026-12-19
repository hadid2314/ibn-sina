import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Acute pyelonephritis. Teaching draft, not clinically reviewed.
 * No UK guideline was read for this page: investigation and management are general UK teaching and flagged unchecked.
 */
export const pyelonephritis: TopicPage = {
  slug: "pyelonephritis",
  vignette: {
    text:
      "A 26-year-old woman has had burning on passing urine and frequency for three days. Since last night she has had shaking chills, vomiting and a constant ache in her right loin. Her temperature is 39.1 °C, heart rate 112 beats per minute and blood pressure 104/62 mmHg. She winces when the right renal angle is tapped. Urine dipstick is positive for nitrite and leucocytes, and a pregnancy test is negative.",
    question: "What has changed between day one and day three, and why does it matter for treatment?",
    reveal:
      "Acute pyelonephritis. Bacteria that began in the bladder have climbed the ureter into the renal pelvis and the kidney tissue itself, so a local infection has become a systemic one with fever, rigors and loin pain. She needs a urine culture before antibiotics, an antibiotic that reaches the kidney for a longer course than cystitis, an assessment for sepsis, and admission if she cannot keep fluids and tablets down.",
  },
  summary: {
    beginner:
      "Pyelonephritis is an infection of the kidney. It usually starts as a bladder infection that travels upwards. It causes fever, shivering, pain in the side of the back and vomiting, and people feel much more unwell than with a simple bladder infection. It needs antibiotics promptly, sometimes in hospital through a drip.",
    student:
      "Acute pyelonephritis is infection of the renal pelvis and parenchyma, most often ascending Escherichia coli. Features: fever, rigors, loin pain and renal angle tenderness, nausea and vomiting, with or without lower urinary tract symptoms. Send a midstream urine (MSU) for culture before starting antibiotics; treat empirically according to local guidance (an oral cephalosporin is a common first choice, with intravenous therapy if unwell) for a longer course than cystitis, and review with culture results. Admit for sepsis, vomiting, pregnancy, obstruction or other risk of complications. Image the urinary tract if there is suspected obstruction, no response within about 48 hours, or recurrent infection. An infected obstructed kidney is a urological emergency needing drainage. Complications: sepsis, renal or perinephric abscess, emphysematous pyelonephritis (especially in diabetes) and scarring.",
    advanced:
      "Uropathogenic E. coli carrying P fimbriae bind glycolipid receptors on urothelium and resist ureteric flow; most adult cases therefore occur without anatomical reflux. Haematogenous seeding (for example Staphylococcus aureus) is uncommon and gives cortical abscesses with fewer urinary symptoms. Older adults may present with delirium or falls and no localising features, and bacteriuria alone does not establish the diagnosis in them.",
  },
  normal: {
    beginner:
      "Urine is normally sterile above the bladder. It flows one way, from the kidneys down the ureters, and regular complete emptying of the bladder washes bacteria out.",
    student:
      "Defences are unidirectional flow, the oblique vesicoureteric junction acting as a valve during voiding, complete bladder emptying, urinary acidity and osmolality, uromodulin (which binds bacteria) and mucosal immunity.",
    advanced:
      "The renal medulla is relatively hypoxic and hypertonic, which impairs neutrophil function and explains why infection establishes more readily there than in the cortex.",
  },
  keyPoints: [
    "Fever, rigors and loin pain: upper tract infection, not cystitis.",
    "Urine culture before antibiotics.",
    "Longer antibiotic course than cystitis, chosen to reach renal tissue.",
    "No improvement in 48 hours: image for obstruction or abscess.",
    "Infected obstructed kidney needs urgent decompression.",
  ],
  mechanism: [
    {
      id: "colonise",
      kind: "trigger",
      label: "Bowel bacteria enter the bladder",
      why: {
        beginner: "Bacteria from the gut reach the opening of the urethra and travel up into the bladder.",
        student: "Periurethral colonisation by uropathogenic E. coli, helped by a short female urethra, sexual intercourse, catheters, pregnancy, diabetes, stones and incomplete emptying.",
      },
      claims: ["KID-PYE-010"],
    },
    {
      id: "ascend",
      kind: "process",
      label: "Bacteria ascend the ureter",
      from: [{ id: "colonise", verb: "multiply and", type: "causes" }],
      why: {
        beginner: "Some bacteria can cling to the lining and climb against the flow of urine.",
        student: "Adhesins such as P fimbriae allow ascent; vesicoureteric reflux, obstruction and the ureteric dilatation of pregnancy make it easier.",
      },
      claims: ["KID-PYE-010"],
    },
    {
      id: "parenchyma",
      kind: "process",
      label: "Infection of renal pelvis and parenchyma",
      from: [{ id: "ascend", verb: "reach the kidney, causing", type: "causes" }],
      predict: "Infection has moved from a hollow organ lined by mucosa into solid, richly perfused tissue. How will the illness change?",
      why: {
        beginner: "The infection now sits in the kidney tissue, where there is a rich blood supply.",
        student: "Neutrophils infiltrate the tubules and interstitium, with oedema and microabscesses, typically patchy and wedge shaped.",
      },
      claims: ["KID-PYE-010"],
    },
    {
      id: "systemic",
      kind: "symptom",
      label: "Fever, rigors, vomiting",
      from: [{ id: "parenchyma", verb: "releases cytokines and bacteria to blood, causing", type: "causes" }],
      why: "Tissue invasion produces a systemic inflammatory response; bacteraemia is common. Cystitis alone does not cause high fever or rigors.",
      claims: ["KID-PYE-010"],
    },
    {
      id: "loin",
      kind: "sign",
      label: "Loin pain and renal angle tenderness",
      from: [{ id: "parenchyma", verb: "swells the kidney and stretches its capsule, causing", type: "causes" }],
      why: {
        beginner: "The swollen kidney stretches its tight covering, which hurts in the side of the back.",
        student: "Capsular stretch gives constant loin pain and tenderness at the costovertebral angle, usually unilateral.",
      },
      claims: ["KID-PYE-010"],
    },
    {
      id: "urine",
      kind: "lab",
      label: "Pyuria, positive culture, raised CRP",
      from: [{ id: "parenchyma", verb: "is shown by", type: "reveals" }],
      why: "White cells and bacteria in the urine, sometimes white cell casts; raised white cell count and C-reactive protein (CRP). Culture identifies the organism and sensitivities.",
      claims: ["KID-PYE-010"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Sepsis",
      from: [{ id: "systemic", verb: "can progress to", type: "risk" }],
      why: "Gram-negative bacteraemia can cause hypotension and organ dysfunction; the urinary tract is one of the commonest sources of sepsis.",
      claims: ["KID-PYE-010"],
    },
    {
      id: "abscess",
      kind: "complication",
      label: "Abscess, pyonephrosis, scarring",
      from: [{ id: "parenchyma", verb: "if obstructed, severe or untreated leads to", type: "risk" }],
      why: {
        beginner: "Pus can collect in or around the kidney, especially if urine cannot drain, and repeated infections leave scars.",
        student: "Obstruction turns infection into pyonephrosis; microabscesses coalesce into renal or perinephric abscess; gas-forming infection (emphysematous pyelonephritis) occurs mainly in diabetes. Recurrent childhood infection with reflux causes scarring and later hypertension or chronic kidney disease.",
      },
      claims: ["KID-PYE-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Female sex", "Pregnancy", "Diabetes", "Stones or obstruction", "Catheter", "Vesicoureteric reflux", "Immunosuppression"] },
    { label: "Organisms", items: ["Escherichia coli", "Klebsiella", "Proteus", "Enterococcus", "Pseudomonas"] },
    { label: "Admit if", items: ["Sepsis", "Vomiting or dehydration", "Pregnancy", "Suspected obstruction", "No response to oral treatment"] },
    { label: "Complications", items: ["Sepsis", "Renal or perinephric abscess", "Pyonephrosis", "Emphysematous pyelonephritis", "Renal scarring"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fever and shaking chills", node: "systemic", presents: ["fever"], claims: ["KID-PYE-010"] },
      { text: "Constant loin or flank pain, usually one-sided", node: "loin", presents: ["loin-pain"] },
      { text: "Nausea and vomiting", node: "systemic", presents: ["vomiting", "nausea"] },
      { text: "Dysuria, frequency and urgency (may be absent)", node: "colonise", presents: ["urinary-symptoms"] },
      { text: "New confusion or falls in an older adult", node: "sepsis", presents: ["confusion-acute-and-chronic"] },
    ],
    signs: [
      { text: "Renal angle tenderness", node: "loin" },
      { text: "Pyrexia and tachycardia; hypotension suggests sepsis", node: "sepsis", presents: ["deteriorating-patient"] },
    ],
    labs: [
      { text: "Nitrite and leucocytes on dipstick; bacterial growth on culture", node: "urine", presents: ["abnormal-urinalysis"] },
      { text: "Raised white cell count and CRP", node: "urine" },
      { text: "Raised creatinine or lactate in severe illness or obstruction", node: "sepsis", presents: ["acute-kidney-injury-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Midstream urine for microscopy, culture and sensitivities, taken before antibiotics",
        shows: {
          beginner: "Finds which bacterium is responsible and which antibiotics will work against it.",
          student: "Confirms infection and guides a change of antibiotic if the organism is resistant. Dipstick supports the diagnosis but does not replace culture.",
        },
        node: "urine",
        claims: ["KID-PYE-020"],
      },
      { test: "Observations and sepsis screen: full blood count, urea and electrolytes, CRP, lactate and blood cultures if unwell", shows: "Severity, renal function and bacteraemia.", node: "sepsis", claims: ["KID-PYE-020"] },
      { test: "Pregnancy test in women of childbearing age", shows: "Pregnancy changes the choice of antibiotic and the threshold for admission.", node: "ascend", claims: ["KID-PYE-020"] },
    ],
    confirmatory: [
      { test: "Renal tract ultrasound", shows: "Hydronephrosis, stones or a collection. Arranged urgently if obstruction is suspected or there is acute kidney injury, and when there is no response to treatment.", node: "abscess", claims: ["KID-PYE-020"] },
    ],
    definitive: [
      { test: "CT of the kidneys, ureters and bladder (contrast-enhanced for abscess; non-contrast for stones)", shows: "Defines obstruction, abscess or gas in the kidney when the patient is very unwell or not improving.", node: "abscess", claims: ["KID-PYE-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Recognise and treat sepsis: cultures, prompt intravenous antibiotics, intravenous fluids, oxygen if needed and monitoring of urine output and lactate", claims: ["KID-PYE-020"] },
      { action: "Fever with an obstructed kidney: urgent urology referral for decompression by nephrostomy or ureteric stent", claims: ["KID-PYE-020"] },
    ],
    firstLine: [
      { action: "Send a urine culture before antibiotics. Non-pregnant adults: oral cefalexin for 7 to 10 days first choice; co-amoxiclav (7 to 10 days) or trimethoprim (14 days) only if culture shows sensitivity; ciprofloxacin (7 days) only if others are unsuitable, given MHRA fluoroquinolone restrictions", claims: ["KID-PYE-001"] },
      { action: "Paracetamol for pain (a low-dose weak opioid such as codeine may be added over 12 years), and good oral fluid intake", claims: ["KID-PYE-001"] },
      { action: "Reassess if not improving within 48 hours or worse at any time, and adjust the antibiotic to the culture result", claims: ["KID-PYE-001"] },
    ],
    definitive: [
      { action: "Admit for intravenous antibiotics when there is sepsis, persistent vomiting, dehydration, pregnancy, significant comorbidity or failure of oral treatment; review IV antibiotics by 48 hours and step down to oral when possible", claims: ["KID-PYE-001","KID-PYE-020"] },
      { action: "After recovery, look for a correctable cause in men, in recurrent infection and in children (stones, obstruction, reflux, incomplete emptying)", claims: ["KID-PYE-020"] },
    ],
    escalation: [
      { action: "No improvement after 48 hours of appropriate antibiotics: image for abscess or obstruction, involve urology and microbiology, and drain collections", claims: ["KID-PYE-020"] },
    ],
  },
  reasoning: [
    { answer: "Urine above the bladder is sterile; one-way flow, a competent vesicoureteric junction and complete emptying keep it so." },
    { answer: "Bacteria from the bowel colonise the bladder and ascend the ureter into the renal pelvis and parenchyma." },
    { answer: "Tissue invasion causes a systemic response and capsular stretch; obstruction or delay leads to sepsis, abscess and scarring." },
    { answer: "Fever, rigors, vomiting and unilateral loin pain with renal angle tenderness, often after lower urinary symptoms." },
    { answer: "Renal colic, appendicitis, cholecystitis, ectopic pregnancy, pelvic inflammatory disease, lower lobe pneumonia and ruptured abdominal aortic aneurysm in older patients." },
    { answer: "Signs of sepsis, an obstructed infected kidney, pregnancy, and failure to improve within 48 hours." },
    { answer: "Culture first, then give an antibiotic that reaches renal tissue for long enough; decide early between home and hospital on severity and ability to take oral treatment." },
    { answer: "Obstruction, abscess, pregnancy, male sex, diabetes or a resistant organism each change the antibiotic, the setting or the need for imaging and drainage." },
  ],
  twist: {
    change: "The same woman has a CT that shows an 8 mm stone in the right ureter with a dilated kidney above it.",
    consequence: "Antibiotics alone will not control infection behind a blockage. This is an infected obstructed kidney and she needs emergency decompression with a nephrostomy or ureteric stent as well as intravenous antibiotics; the stone itself is treated later.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why pyelonephritis causes high fever and rigors whereas cystitis does not.",
      prompt: "Compare the tissue involved in each.",
      keyPoints: ["Cystitis is a superficial mucosal infection", "Pyelonephritis invades renal parenchyma", "Kidney is highly vascular", "Cytokines and bacteria enter the bloodstream", "Systemic inflammatory response and bacteraemia"],
      model: "Cystitis is confined to the bladder mucosa, so symptoms are local. In pyelonephritis bacteria invade the renal interstitium, a highly vascular tissue; inflammatory cytokines and often bacteria themselves enter the blood, causing fever, rigors and sometimes sepsis.",
      rule: "Fever and rigors mean tissue invasion.",
    },
    q2: {
      kind: "recognition",
      stem: "A 60-year-old man with type 2 diabetes is treated in hospital for pyelonephritis. After 72 hours of an antibiotic to which the organism is sensitive he still has a swinging fever and loin pain.",
      prompt: "What should be suspected, and what is the next step?",
      keyPoints: ["Failure to respond by 48 to 72 hours", "Diabetes as a risk factor", "Renal or perinephric abscess, obstruction or emphysematous infection", "Cross-sectional imaging", "Drainage and urology input"],
      model: "A complication: renal or perinephric abscess, an obstructed infected system or, in diabetes, emphysematous pyelonephritis. He needs urgent CT and urological review for drainage.",
      answerLabel: "Abscess or obstruction: image now",
      rule: "Not better in 48 hours: scan the kidney.",
    },
    q3: {
      kind: "investigation",
      stem: "A 30-year-old woman has fever, rigors and left loin pain. She is not septic, is drinking and is not pregnant. The GP plans oral antibiotics at home.",
      lead: "Which investigation should be sent before the first dose?",
      options: [
        { text: "Midstream urine for culture and sensitivities", why: "Correct. It guides a change of antibiotic if the organism is resistant." },
        { text: "Urine dipstick only", why: "Supports the diagnosis but gives no organism or sensitivities.", errorType: "application" },
        { text: "CT of the kidneys, ureters and bladder", why: "Kept for suspected obstruction or failure to respond.", errorType: "sequencing" },
        { text: "Blood cultures alone", why: "Urine culture has a much higher yield in someone who is not septic.", errorType: "application" },
        { text: "Serum procalcitonin", why: "Does not guide antibiotic choice here.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Culture before antibiotics is the single most useful test in upper urinary tract infection.",
      rule: "Culture, then treat.",
    },
    q4: {
      kind: "management",
      stem: "A woman who is 24 weeks pregnant has a temperature of 38.8 °C, right loin pain and vomiting. Dipstick shows nitrite and leucocytes.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Admit for intravenous antibiotics and fluids after sending urine and blood cultures", why: "Correct. Pyelonephritis in pregnancy risks sepsis and preterm labour." },
        { text: "Three days of oral antibiotic at home", why: "This is a short course for uncomplicated cystitis.", errorType: "threshold" },
        { text: "Await the culture result before treating", why: "Delay risks sepsis.", errorType: "sequencing" },
        { text: "Oral ciprofloxacin at home", why: "Quinolones are avoided in pregnancy, and she is vomiting.", errorType: "application" },
        { text: "Advise fluids and paracetamol only", why: "Bacterial kidney infection needs antibiotics.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Pregnancy lowers the threshold for admission, and vomiting rules out oral treatment.",
      rule: "Pregnant with pyelonephritis: admit.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 34-year-old man has sudden severe left loin pain that comes in waves and radiates to the groin. He cannot lie still. He is afebrile and the dipstick shows blood only.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Ureteric colic from a stone", why: "Correct. Colicky loin-to-groin pain, restlessness and haematuria without fever." },
        { text: "Acute pyelonephritis", why: "Would give constant pain with fever and pyuria.", errorType: "discrimination" },
        { text: "Appendicitis", why: "Pain is right-sided and the patient lies still.", errorType: "discrimination" },
        { text: "Testicular torsion", why: "Scrotal pain with a tender, high-riding testis.", errorType: "reading" },
        { text: "Musculoskeletal back pain", why: "Related to movement and does not cause haematuria.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Character of pain, fever and the dipstick pattern separate colic from infection; the two can coexist, which is the emergency.",
      rule: "Colic writhes, infection burns with fever.",
    },
  },
  levels: {
    "Bowel bacteria enter the bladder": { beginner: "Gut bacteria get into the bladder" },
    "Bacteria ascend the ureter": { beginner: "Bacteria climb up towards the kidney" },
    "Infection of renal pelvis and parenchyma": { beginner: "The kidney itself becomes infected" },
    "Fever, rigors, vomiting": { beginner: "High temperature, shivering and being sick" },
    "Loin pain and renal angle tenderness": { beginner: "Pain and tenderness in the side of the back" },
    "Pyuria, positive culture, raised CRP": { beginner: "Tests show pus cells and bacteria in the urine" },
    "Sepsis": { beginner: "The infection can spread to the blood" },
    "Abscess, pyonephrosis, scarring": { beginner: "Pus can collect and the kidney can scar" },
  },
  enquiry: {
    opening: "Most women with cystitis never develop a kidney infection, although the same species of bacterium causes both.",
    questions: [
      {
        question: "Why do bacteria reach the kidney in some people and stay in the bladder in others?",
        status: "emerging",
        answer: {
          beginner: "It depends on both sides. Some bacteria have better 'grappling hooks' for climbing, and some people have features, such as a blockage, pregnancy or diabetes, that make the climb easier.",
          student: "Strains causing pyelonephritis more often carry P fimbriae and other virulence factors. Host factors include reflux, obstruction, pregnancy, diabetes and instrumentation. In anatomically normal adults, bacterial virulence appears to matter most.",
          advanced: "Variation in innate immune signalling in the urothelium has been linked to susceptibility to upper tract infection and to scarring in children, suggesting that an exaggerated or deficient host response, as well as the organism, shapes the outcome.",
        },
        discriminate: "Comparing the virulence genes of isolates from cystitis and pyelonephritis in people with and without structural abnormalities shows how much the organism contributes compared with the host.",
        limits: "Most genetic association studies are small and in children; findings have not yet changed clinical practice.",
        claims: ["KID-PYE-010"],
      },
    ],
  },
  sources: [S.ng111, S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-PYE-010", text: "Normal urinary tract defences; ascending infection with uropathogenic E. coli and the role of adhesins; risk factors; pathology of acute pyelonephritis; clinical features and how they differ from cystitis and from ureteric colic; complications including sepsis, abscess, pyonephrosis, emphysematous pyelonephritis and scarring. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-PYE-001", text: "NG111: send a midstream urine for culture before antibiotics (16 and over); offer an antibiotic, orally first unless unable or severely unwell; review IV by 48 hours. Non-pregnant adults: cefalexin 7 to 10 days first choice; co-amoxiclav 7 to 10 days or trimethoprim 14 days only with known susceptibility; ciprofloxacin 7 days only if others unsuitable (MHRA restriction). IV options include co-amoxiclav (combined or susceptible), cefuroxime, ceftriaxone, gentamicin or amikacin. Change to the culture result using a narrow-spectrum drug. Reassess if worse or not improving in 48 hours. Refer to hospital for sepsis or serious illness; consider referral if dehydrated or unable to take oral treatment, pregnant, or at higher risk of complications. Paracetamol with or without codeine, and fluids.", source: "nice-ng111", locator: "Recommendations 1.1.2 to 1.1.11, 1.2.1, 1.2.2, 1.3.1 to 1.3.3 (table 1)", review: "unreviewed" },
    { id: "KID-PYE-020", text: "Sepsis bloods and lactate; pregnancy testing; ultrasound and CT for obstruction or abscess; decompression of an obstructed infected kidney; looking for causes after recovery. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
