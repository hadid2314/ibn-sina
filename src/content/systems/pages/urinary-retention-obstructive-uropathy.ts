import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Urinary retention (acute and chronic) and obstructive uropathy. Teaching draft, not clinically reviewed.
 * No UK guideline was read for this page: investigation and management are general UK teaching and flagged unchecked.
 */
export const urinaryRetentionObstructiveUropathy: TopicPage = {
  slug: "urinary-retention-obstructive-uropathy",
  vignette: {
    text:
      "A 74-year-old man comes to the emergency department at 3 am, pacing and unable to sit. He has not passed urine for 14 hours despite a strong urge. For two years he has had a weak stream, hesitancy and getting up three times a night. Three days ago he started an over-the-counter cold remedy and codeine for a cough, and he has not opened his bowels for five days. There is a tender, dull swelling rising from the pelvis to just below the umbilicus.",
    question: "Why tonight, when his prostate has been slowly enlarging for years?",
    reveal:
      "Acute urinary retention on a background of benign prostatic enlargement. His outflow was already narrowed; the decongestant tightened the bladder neck, the antihistamine and codeine weakened bladder contraction, and constipation added pressure, so the bladder could no longer overcome the resistance. He needs a urethral catheter now with the drained volume recorded, a check of renal function, treatment of the precipitants, and an alpha-blocker before a trial without catheter.",
  },
  summary: {
    beginner:
      "Urinary retention means being unable to empty the bladder. It can come on suddenly and painfully, or build up slowly and painlessly over months. The commonest cause in men is an enlarged prostate. If urine cannot drain, pressure backs up to the kidneys and can damage them; this is called obstructive uropathy. The first treatment is to drain the urine, usually with a catheter, and then to deal with the blockage.",
    student:
      "Acute urinary retention (AUR) is a sudden, painful inability to void with a palpable bladder. Causes: benign prostatic enlargement (BPE) most often, plus constipation, medicines (antimuscarinics, opioids, sympathomimetics, anaesthesia), urinary tract infection, urethral stricture, clot retention, post-operative state, pelvic masses and neurological causes including cauda equina syndrome. Treat by catheterisation, recording the residual volume, then start an alpha-blocker in men with BPE and plan a trial without catheter. Chronic retention is painless: low-pressure retention spares the kidneys, whereas high-pressure retention causes bilateral hydronephrosis and renal impairment, often presenting with nocturnal enuresis. Obstructive uropathy is any structural or functional obstruction to urine flow; it can arise at any level from the renal pelvis to the urethra, causes post-renal acute kidney injury (AKI) when both kidneys or a single functioning kidney are affected, and is diagnosed by ultrasound showing hydronephrosis. After relief, watch for post-obstructive diuresis and decompression haematuria. Obstruction with infection is an emergency requiring drainage.",
    advanced:
      "Obstruction raises tubular pressure and at first glomerular filtration is maintained by afferent dilatation; within hours vasoconstrictors reduce renal blood flow and filtration falls, followed over weeks by tubular atrophy and interstitial fibrosis. Recovery depends on the duration and completeness of obstruction. Hydronephrosis may be absent early, in volume depletion or when the ureters are encased, as in retroperitoneal fibrosis or malignancy, so a normal ultrasound does not exclude obstruction when suspicion is high.",
  },
  normal: {
    beginner:
      "Urine flows from each kidney down a ureter to the bladder. The bladder stores it at low pressure and then squeezes it out through the urethra when the outlet relaxes.",
    student:
      "Voiding requires a parasympathetic (S2 to S4) detrusor contraction coordinated with relaxation of the bladder neck (alpha-1 adrenergic tone) and external sphincter. The bladder fills at low pressure, which allows the ureters to drain into it; ureteric peristalsis carries urine against only a small pressure gradient.",
    advanced:
      "Glomerular filtration depends on the hydrostatic pressure gradient between glomerular capillary and Bowman's space; any rise in pressure transmitted back from the collecting system directly opposes filtration.",
  },
  keyPoints: [
    "Painful palpable bladder and unable to void: catheterise and record the volume.",
    "Painless distended bladder with nocturnal enuresis: chronic high-pressure retention; check renal function.",
    "Always ask about back pain, leg weakness and saddle numbness: cauda equina syndrome.",
    "AKI: exclude obstruction with a renal tract ultrasound.",
    "After relief, monitor for post-obstructive diuresis.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Outflow obstruction or a failing detrusor",
      why: {
        beginner: "Something blocks the way out, most often an enlarged prostate, or the bladder muscle or its nerves stop working properly.",
        student: "Obstructive: BPE, prostate cancer, stricture, clot, stone, constipation, pelvic mass or prolapse. Detrusor failure: antimuscarinics, opioids, anaesthesia, pain, diabetic neuropathy, cauda equina or spinal cord disease. Bladder neck tone is raised by sympathomimetics. Upper tract: stones, tumours, strictures, retroperitoneal fibrosis.",
      },
      claims: ["KID-URO-010"],
    },
    {
      id: "retention",
      kind: "process",
      label: "Bladder cannot empty",
      from: [{ id: "cause", verb: "means outlet resistance exceeds detrusor pressure, so", type: "causes" }],
      why: {
        beginner: "The squeeze of the bladder cannot beat the resistance of the outlet, and urine stays behind.",
        student: "Acute retention follows a sudden rise in resistance or fall in contractility; chronic retention develops as the detrusor decompensates against long-standing obstruction and the residual volume climbs.",
      },
      claims: ["KID-URO-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Suprapubic pain and inability to void",
      from: [{ id: "retention", verb: "when sudden stretches the bladder wall, causing", type: "causes" }],
      why: "Rapid distension is intensely painful. In chronic retention the bladder has stretched slowly, sensation is blunted and there is no pain.",
      claims: ["KID-URO-010"],
    },
    {
      id: "bladder",
      kind: "sign",
      label: "Palpable bladder, dull to percussion",
      from: [{ id: "retention", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "The full bladder can be felt as a smooth swelling rising out of the pelvis.",
        student: "A midline suprapubic mass that is dull to percussion and that you cannot get below. Tender in acute retention; non-tender, often very large, in chronic retention.",
      },
      claims: ["KID-URO-010"],
    },
    {
      id: "pressure",
      kind: "process",
      label: "Back pressure on ureters and kidneys",
      from: [{ id: "retention", verb: "with high bladder pressure transmits", type: "causes" }],
      predict: "Pressure in the renal pelvis rises towards the pressure that drives filtration. What happens to the glomerular filtration rate?",
      why: {
        beginner: "Pressure builds up behind the blockage, all the way back to the kidneys, and they swell.",
        student: "A high-pressure bladder prevents ureteric drainage on both sides; an upper tract obstruction does the same on one side. The ureter and pelvicalyceal system dilate and pressure in Bowman's space rises.",
      },
      claims: ["KID-URO-010"],
    },
    {
      id: "hydro",
      kind: "lab",
      label: "Hydronephrosis on ultrasound, raised creatinine",
      from: [{ id: "pressure", verb: "is revealed by", type: "reveals" }],
      why: {
        beginner: "A scan shows swollen kidneys and a blood test shows that they are not clearing waste.",
        student: "Dilated calyces and renal pelvis on ultrasound. Creatinine rises only when both kidneys, or a single functioning kidney, are obstructed; potassium may be high with a metabolic acidosis.",
      },
      claims: ["KID-URO-010"],
    },
    {
      id: "aki",
      kind: "complication",
      label: "Post-renal kidney injury and permanent scarring",
      from: [{ id: "pressure", verb: "if not relieved causes", type: "risk" }],
      why: "Filtration falls as tubular pressure rises and renal blood flow drops; prolonged obstruction causes tubular atrophy and fibrosis. Early relief allows recovery, late relief may not.",
      claims: ["KID-URO-010"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Infection of stagnant urine and urosepsis",
      from: [{ id: "retention", verb: "stagnant urine predisposes to", type: "risk" }],
      why: "Stasis allows bacteria to multiply; an infected obstructed system cannot be cleared by antibiotics alone and can cause severe sepsis.",
      claims: ["KID-URO-010"],
    },
    {
      id: "diuresis",
      kind: "complication",
      label: "Post-obstructive diuresis",
      from: [{ id: "aki", verb: "after drainage can be followed by", type: "risk" }],
      why: {
        beginner: "Once the blockage is relieved the kidneys can pour out huge amounts of urine for a day or two and the body runs dry.",
        student: "Retained urea and sodium drive an osmotic diuresis, and damaged tubules cannot concentrate urine. Usually self-limiting; a pathological diuresis causes hypovolaemia and loss of sodium and potassium.",
      },
      claims: ["KID-URO-010"],
    },
  ],
  mindMap: [
    { label: "Causes of retention", items: ["Benign prostatic enlargement", "Constipation", "Medicines", "Urinary tract infection", "Urethral stricture", "Clot retention", "Post-operative", "Cauda equina syndrome", "Pelvic mass or prolapse"] },
    { label: "Upper tract obstruction", items: ["Ureteric stone", "Urothelial tumour", "Pelviureteric junction obstruction", "Retroperitoneal fibrosis", "Pelvic malignancy", "Ureteric stricture"] },
    { label: "Types of retention", items: ["Acute, painful", "Chronic low pressure", "Chronic high pressure with hydronephrosis", "Acute on chronic"] },
    { label: "After drainage", items: ["Record residual volume", "Post-obstructive diuresis", "Decompression haematuria", "Alpha-blocker", "Trial without catheter"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden inability to pass urine with severe lower abdominal pain", node: "pain", presents: ["abdominal-pain", "oliguria-anuria"], claims: ["KID-URO-010"] },
      { text: "Preceding weak stream, hesitancy, straining, dribbling and nocturia", node: "cause", presents: ["urinary-symptoms"] },
      { text: "Painless dribbling or bed-wetting at night (chronic retention with overflow)", node: "retention", presents: ["nocturnal-enuresis"] },
      { text: "Loin pain when the upper tract is obstructed", node: "pressure", presents: ["loin-pain"] },
      { text: "Back pain, leg weakness, saddle numbness or bowel disturbance", node: "cause", presents: ["back-pain", "limb-weakness"] },
    ],
    signs: [
      { text: "Suprapubic mass, dull to percussion", node: "bladder", presents: ["abdominal-mass", "abdominal-distension"] },
      { text: "Enlarged prostate or loaded rectum on rectal examination; reduced anal tone in cauda equina syndrome", node: "cause", presents: ["constipation-presentation"] },
      { text: "Fever and tachycardia suggest infection above an obstruction", node: "sepsis", presents: ["fever"] },
    ],
    labs: [
      { text: "Raised creatinine and urea; raised potassium", node: "hydro", presents: ["acute-kidney-injury-presentation", "electrolyte-abnormalities"] },
      { text: "Large volume on bladder scan", node: "bladder" },
      { text: "Hydronephrosis on ultrasound", node: "hydro" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Bladder scan",
        shows: {
          beginner: "A quick bedside ultrasound that measures how much urine is in the bladder.",
          student: "Confirms retention and estimates the volume. In a patient in pain with an obviously palpable bladder, catheterisation should not be delayed for it.",
        },
        node: "bladder",
        claims: ["KID-URO-020"],
      },
      { test: "Urea and electrolytes, urinalysis and urine culture, full blood count and inflammatory markers", shows: "Renal impairment and hyperkalaemia, infection and haematuria.", node: "hydro", claims: ["KID-URO-020"] },
      { test: "Examination including rectal examination and lower limb and perineal neurology", shows: "Prostate size, constipation, pelvic mass and signs of cauda equina syndrome.", node: "cause", claims: ["KID-URO-020"] },
    ],
    confirmatory: [
      { test: "Renal tract ultrasound", shows: "Hydronephrosis, bladder wall thickening, residual volume and prostate size. Arranged promptly when renal function is impaired or the residual is large, and in any unexplained AKI.", node: "hydro", claims: ["KID-URO-001", "KID-URO-020"] },
    ],
    definitive: [
      { test: "CT of the kidneys, ureters and bladder, or CT urogram", shows: "Level and cause of upper tract obstruction: stone, tumour or external compression.", node: "pressure", claims: ["KID-URO-020"] },
      { test: "Urgent MRI of the lumbosacral spine if cauda equina syndrome is suspected", shows: "Compression of the cauda equina needing emergency decompression.", node: "cause", claims: ["KID-URO-020"] },
      { test: "Prostate-specific antigen, deferred", shows: "Retention, catheterisation and infection all raise the level, so it is measured later when the acute episode has settled.", node: "cause", claims: ["KID-URO-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute retention: urethral catheterisation with aseptic technique and analgesia; record the volume drained in the first 15 minutes or so", claims: ["KID-URO-020"] },
      { action: "If a urethral catheter cannot be passed, call urology for a suprapubic catheter; do not force it", claims: ["KID-URO-020"] },
      { action: "Infected obstructed kidney: intravenous antibiotics and emergency decompression by percutaneous nephrostomy or retrograde ureteric stent", claims: ["KID-URO-001", "KID-URO-020"] },
    ],
    firstLine: [
      { action: "Treat precipitants: relieve constipation, stop or reduce culprit medicines, treat infection, control pain", claims: ["KID-URO-020"] },
      { action: "Men with benign prostatic enlargement: start an alpha-blocker such as tamsulosin and arrange a trial without catheter after a short period", claims: ["KID-URO-020"] },
      { action: "After relieving chronic or high-pressure retention: monitor urine output, weight, blood pressure and electrolytes for post-obstructive diuresis, and replace fluid if output is excessive", claims: ["KID-URO-020"] },
    ],
    definitive: [
      { action: "Treat the cause: transurethral resection of the prostate or another bladder outflow procedure, stone removal, stricture surgery, or treatment of a tumour", claims: ["KID-URO-020"] },
      { action: "A 5-alpha reductase inhibitor may be added for a large prostate to reduce the risk of further retention", claims: ["KID-URO-020"] },
    ],
    escalation: [
      { action: "High-pressure chronic retention with renal impairment: keep the catheter until definitive surgery; no trial without catheter", claims: ["KID-URO-020"] },
      { action: "Failed trial without catheter or unfit for surgery: clean intermittent self-catheterisation or a long-term catheter", claims: ["KID-URO-020"] },
      { action: "Life-threatening hyperkalaemia or fluid overload not improving after relief of obstruction: nephrology review for renal replacement therapy", claims: ["KID-URO-020"] },
    ],
  },
  reasoning: [
    { answer: "The bladder stores urine at low pressure and empties by coordinated detrusor contraction and outlet relaxation, allowing the kidneys to drain freely." },
    { answer: "The outlet is blocked or the detrusor fails, so urine is retained; or a ureter is blocked higher up." },
    { answer: "Pressure rises behind the obstruction, filtration falls, urine stagnates and becomes infected, and prolonged obstruction scars the kidney." },
    { answer: "Acute: painful inability to void with a tender bladder. Chronic: painless distension, overflow, nocturnal enuresis or a raised creatinine." },
    { answer: "Anuria from pre-renal or intrinsic kidney injury (empty bladder), a blocked catheter, and other lower abdominal masses or pain." },
    { answer: "Cauda equina features, fever with obstruction, AKI with hyperkalaemia, and clot retention with heavy haematuria." },
    { answer: "Drain first, then find and remove the cause, and protect the kidneys before and after relief." },
    { answer: "A large residual with renal impairment, neurological signs, infection above an obstruction, or a failed trial without catheter each changes the plan." },
  ],
  twist: {
    change: "The patient is a 43-year-old woman with two days of severe low back pain shooting down both legs. She cannot feel herself passing urine, has numbness around the perineum and a painless bladder containing a large volume.",
    consequence: "This is cauda equina syndrome until proven otherwise: retention from loss of bladder nerve supply, not from an outlet blockage. She needs an emergency MRI of the lumbosacral spine and urgent spinal surgical review; a catheter protects the bladder but does not treat the cause.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why bilateral ureteric obstruction causes the glomerular filtration rate to fall.",
      prompt: "Which pressures drive and oppose filtration?",
      keyPoints: ["Filtration depends on glomerular capillary pressure minus Bowman's space pressure and oncotic pressure", "Obstruction raises pressure in the collecting system and tubules", "Pressure in Bowman's space rises", "Net filtration pressure falls", "Later vasoconstriction reduces renal blood flow"],
      model: "Net filtration pressure is the glomerular capillary hydrostatic pressure minus the pressure in Bowman's space and the plasma oncotic pressure. Obstruction raises pressure throughout the collecting system and tubules back to Bowman's space, so net filtration pressure falls. Within hours, intrarenal vasoconstriction also reduces glomerular blood flow, and filtration falls further.",
      rule: "Back pressure opposes filtration.",
    },
    q2: {
      kind: "recognition",
      stem: "An 80-year-old man is catheterised for a painless distended bladder and a creatinine of 480 µmol/L. Over the next six hours he passes very large volumes of urine every hour, becomes light-headed on sitting up and his blood pressure falls.",
      prompt: "What is happening and how is it managed?",
      keyPoints: ["Relief of chronic high-pressure retention", "Post-obstructive diuresis", "Osmotic load and impaired concentrating ability", "Hourly urine output, daily weights and electrolytes", "Intravenous fluid replacement, avoiding chasing every millilitre"],
      model: "Post-obstructive diuresis. Retained urea and sodium and tubules that cannot concentrate produce a large diuresis, which has become pathological and left him volume depleted. He needs close monitoring of urine output, lying and standing blood pressure, weight and electrolytes, with intravenous fluid to replace part of the losses.",
      answerLabel: "Post-obstructive diuresis",
      rule: "Relieve the obstruction, then watch the output.",
    },
    q3: {
      kind: "investigation",
      stem: "A 69-year-old woman with cervical cancer has a creatinine that has risen from 80 to 390 µmol/L over two weeks. She is passing little urine, is not dehydrated and the bladder scan shows a small volume.",
      lead: "Which investigation is most important next?",
      options: [
        { text: "Renal tract ultrasound", why: "Correct. It looks for bilateral hydronephrosis from ureteric obstruction by pelvic tumour." },
        { text: "Renal biopsy", why: "Obstruction must be excluded first.", errorType: "sequencing" },
        { text: "Urine protein:creatinine ratio", why: "Helps in glomerular disease, not in finding obstruction.", errorType: "application" },
        { text: "Repeat bladder scan in 24 hours", why: "The bladder is empty because the block is above it.", errorType: "mechanism" },
        { text: "Serum prostate-specific antigen", why: "Not applicable.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "An empty bladder does not exclude obstruction: the ureters may be blocked. Ultrasound is the first test in unexplained AKI.",
      rule: "AKI with no clear cause: ultrasound for obstruction.",
    },
    q4: {
      kind: "management",
      stem: "A 68-year-old man with painful acute retention is catheterised and 900 mL drains. Creatinine is normal. Rectal examination shows a smooth enlarged prostate and he is not constipated.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Start an alpha-blocker and plan a trial without catheter", why: "Correct. An alpha-blocker relaxes the bladder neck and prostate and improves the chance of voiding." },
        { text: "Remove the catheter immediately and discharge", why: "Retention is likely to recur without treatment.", errorType: "sequencing" },
        { text: "Measure prostate-specific antigen today to exclude cancer", why: "The level is raised by retention and catheterisation and would mislead.", errorType: "application" },
        { text: "Emergency transurethral resection of the prostate", why: "Surgery is elective, after a failed trial without catheter or for complications.", errorType: "threshold" },
        { text: "Start an antimuscarinic for bladder spasm", why: "Weakens detrusor contraction and promotes retention.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Uncomplicated acute retention from prostatic enlargement: drain, relax the outlet, then test voiding.",
      rule: "Drain, alpha-block, trial without catheter.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 77-year-old man has been wetting the bed for a month. He has no pain. His bladder is palpable to the umbilicus and non-tender, creatinine is 310 µmol/L and ultrasound shows bilateral hydronephrosis.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "High-pressure chronic urinary retention", why: "Correct. Painless retention with overflow at night and back-pressure renal impairment." },
        { text: "Acute urinary retention", why: "Would be painful and of sudden onset.", errorType: "discrimination" },
        { text: "Low-pressure chronic retention", why: "The upper tracts and renal function are preserved.", errorType: "discrimination" },
        { text: "Overactive bladder", why: "Gives urgency with small volumes and an empty bladder after voiding.", errorType: "discrimination" },
        { text: "Bilateral ureteric stones", why: "Would be painful and the bladder would not be distended.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Pain, bladder size, renal function and the upper tracts separate the patterns of retention.",
      rule: "Painless big bladder plus hydronephrosis: high-pressure retention.",
    },
  },
  levels: {
    "Outflow obstruction or a failing detrusor": { beginner: "A blocked outlet or a weak bladder muscle" },
    "Bladder cannot empty": { beginner: "Urine stays in the bladder" },
    "Suprapubic pain and inability to void": { beginner: "Painful and unable to pass urine" },
    "Palpable bladder, dull to percussion": { beginner: "A swollen bladder can be felt" },
    "Back pressure on ureters and kidneys": { beginner: "Pressure backs up to the kidneys" },
    "Hydronephrosis on ultrasound, raised creatinine": { beginner: "Scan shows swollen kidneys; blood test shows poor function" },
    "Post-renal kidney injury and permanent scarring": { beginner: "The kidneys are damaged and may scar" },
    "Infection of stagnant urine and urosepsis": { beginner: "Trapped urine becomes infected" },
    "Post-obstructive diuresis": { beginner: "A flood of urine after the blockage is cleared" },
  },
  enquiry: {
    opening: "Generations of doctors were taught to clamp the catheter and empty an overfull bladder in stages. The reasoning sounded sensible, and the evidence for it turned out to be thin.",
    questions: [
      {
        question: "Should a very distended bladder be drained slowly to prevent bleeding and collapse?",
        status: "debated",
        answer: {
          beginner: "Probably not. Letting the urine drain freely seems to be as safe as stopping and starting, and it is simpler. The important part is watching the patient afterwards.",
          student: "Decompression haematuria and a fall in blood pressure do occur after drainage of large volumes. The small comparative studies available have not shown that gradual, clamped drainage reduces them compared with rapid complete drainage, and clamping risks leaving the bladder under pressure. Current teaching is to drain freely and monitor.",
          advanced: "Bladder pressure falls steeply with the first few hundred millilitres whatever the method, so staged drainage of the remaining volume does little to slow decompression. Haematuria is thought to come from mucosal vessels that have lost the tamponade of wall tension, and is usually self-limiting.",
        },
        discriminate: "A randomised comparison of free against clamped drainage with enough patients to detect a difference in significant haematuria or hypotension would settle it.",
        limits: "Existing trials are small and events requiring intervention are uncommon, so a modest benefit or harm cannot be excluded.",
        claims: ["KID-URO-010"],
      },
    ],
  },
  sources: [S.ng148, S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-URO-010", text: "Physiology of voiding and filtration pressures; causes of acute and chronic retention and of upper tract obstruction; low- and high-pressure chronic retention; effect of back pressure on glomerular filtration and the time course of renal damage; clinical features; infection above an obstruction; post-obstructive diuresis and decompression haematuria; cauda equina syndrome as a cause; evidence on rapid versus gradual bladder drainage. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-URO-001", text: "Detect AKI by a creatinine rise of 26 micromol/L or more within 48 hours, a 50% or more rise known or presumed within 7 days, or urine output below 0.5 mL/kg/hour for more than 6 hours in adults (8 hours in children; children also a 25% fall in eGFR in 7 days); monitor creatinine, typically daily in hospital. Urine dipstick for blood, protein, leucocytes, nitrites and glucose as soon as AKI is suspected; think of nephritis if haematuria and proteinuria without infection or catheter trauma. Ultrasound not routinely when the cause is identified; within 6 hours if pyonephrosis suspected; within 24 hours if no cause found or at risk of obstruction. Refer upper tract obstruction to urology (immediately for pyonephrosis, obstructed solitary kidney, bilateral obstruction or complications); nephrostomy or stenting within 12 hours. Do not routinely offer loop diuretics (consider for fluid overload awaiting RRT or during recovery); do not offer low-dose dopamine. Refer immediately for RRT if hyperkalaemia, metabolic acidosis, uraemic complications, fluid overload or pulmonary oedema do not respond to medical management; discuss with nephrology within 24 hours for possible vasculitis, glomerulonephritis, interstitial nephritis or myeloma, no clear cause, inadequate response, complications, stage 3 AKI, a transplant, or CKD stage 4 or 5.", source: "nice-ng148", locator: "Recommendations 1.3.1, 1.3.2, 1.4.2 to 1.4.6, 1.5.1 to 1.5.5, 1.5.8, 1.5.11, 1.5.15", review: "unreviewed" },
    { id: "KID-URO-020", text: "Bladder scan, renal function, urinalysis and examination including neurology; renal tract ultrasound for hydronephrosis and in unexplained AKI; CT for upper tract obstruction; urgent MRI for suspected cauda equina syndrome; deferring PSA; immediate catheterisation with recorded residual volume and suprapubic route if needed; emergency decompression of an infected obstructed kidney; treating precipitants; alpha-blocker and trial without catheter; monitoring for post-obstructive diuresis; definitive surgery; long-term catheter options. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
