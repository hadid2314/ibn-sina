import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hospital acquired (healthcare-associated) infections: device, wound, chest and gut infections arising in
 * hospital, with prevention. Teaching draft, not clinically reviewed. Fast pass: investigation and
 * management are general UK teaching and are not yet checked against UK guidance.
 */
export const hospitalAcquiredInfections: TopicPage = {
  slug: "hospital-acquired-infections",
  vignette: {
    text:
      "A 79-year-old woman is six days into an admission for a fractured neck of femur, repaired on day two. She has had a urinary catheter since theatre and a course of co-amoxiclav for a presumed chest infection. This morning she is newly muddled, with a temperature of 38.4 °C, a heart rate of 112 beats per minute and three loose, offensive stools overnight. Her wound looks dry.",
    question: "She was well on arrival. What has hospital care done to make infection likely, and where would you look for it?",
    reveal:
      "A hospital acquired infection, with several candidates created by her care: the catheter (urinary infection), antibiotics (Clostridioides difficile diarrhoea), immobility after surgery (pneumonia), the wound and any cannula. Screen for sepsis, examine every device and the wound, send blood cultures, urine and a stool sample for C. difficile testing, isolate her, stop the unnecessary antibiotic and remove the catheter if it is no longer needed.",
  },
  summary: {
    beginner:
      "People can catch infections because of being in hospital. Illness and old age weaken defences, tubes and wounds give germs a way in, antibiotics upset the body's helpful bacteria, and germs pass between patients on hands and equipment. The commonest are infections of urine, chest, wounds, drips and the gut. Clean hands and removing tubes as soon as possible prevent many of them.",
    student:
      "A hospital acquired infection (HAI), also called a healthcare-associated infection (HCAI), is one that was neither present nor incubating on admission; by convention it appears 48 hours or more after admission. The main types are catheter-associated urinary tract infection, hospital acquired pneumonia (including ventilator-associated), surgical site infection, intravascular line infection with bacteraemia, and Clostridioides difficile infection, plus outbreaks such as norovirus. Organisms are more often resistant: meticillin-resistant Staphylococcus aureus (MRSA), Gram-negative bacilli including Pseudomonas, and enterococci. Management is sepsis recognition, cultures before antibiotics, source control (remove the device, drain the collection), antibiotics by local policy with early review, and isolation. Prevention rests on hand hygiene, asepsis, device care and antimicrobial stewardship.",
    advanced:
      "Colonisation is far commoner than infection: a positive catheter urine, wound swab or sputum culture without clinical features is not an indication for antibiotics, and treating it drives resistance and C. difficile. Onset after 48 hours is a surveillance convention, not biology; surgical site infection is counted for weeks after an operation and longer with an implant, and infection after recent discharge behaves like hospital flora. Biofilm on devices explains why antibiotics often fail until the device is removed.",
  },
  normal: {
    beginner: "Skin, a cough, the flow of urine and the friendly bacteria of the gut keep harmful germs out or in check.",
    student:
      "Intact skin and mucosa, mucociliary clearance and cough, unobstructed urinary flow, gastric acid and a stable commensal flora that resists colonisation by pathogens, backed by innate and adaptive immunity.",
    advanced: "Colonisation resistance depends on a diverse anaerobic gut flora competing for nutrients and modifying bile acids; broad-spectrum antibiotics remove it within days.",
  },
  keyPoints: [
    "New fever, confusion or deterioration after 48 hours in hospital: look for a hospital acquired infection.",
    "Check every device and wound: catheter, cannula, central line, drain, surgical site, chest.",
    "Cultures before antibiotics, and remove or replace the device if it is the source.",
    "Diarrhoea after antibiotics: isolate, test for C. difficile, wash hands with soap and water.",
    "A positive culture without symptoms is colonisation and is not treated.",
  ],
  mechanism: [
    {
      id: "host",
      kind: "trigger",
      label: "Vulnerable patient admitted to hospital",
      why: {
        beginner: "Being old, frail, very ill, recently operated on or on treatment that weakens immunity makes infection easier.",
        student: "Extremes of age, diabetes, malnutrition, immunosuppression, critical illness, surgery and prolonged stay all lower host defence.",
      },
      claims: ["INF-HAI-010"],
    },
    {
      id: "barrier",
      kind: "process",
      label: "Devices and wounds breach normal barriers",
      from: [{ id: "host", verb: "then receives care in which", type: "causes" }],
      why: {
        beginner: "Catheters, drips, breathing tubes and surgical cuts give germs a direct path past the skin and other defences.",
        student: "Urinary catheters bypass urethral flushing, intravascular lines breach skin, endotracheal tubes bypass the cough and glottis, and incisions expose tissue. Bacteria form biofilm on device surfaces.",
      },
      claims: ["INF-HAI-010"],
    },
    {
      id: "flora",
      kind: "process",
      label: "Antibiotics disrupt the normal flora",
      from: [{ id: "host", verb: "is often given antibiotics, so", type: "causes" }],
      why: {
        beginner: "Antibiotics kill helpful bacteria as well as harmful ones, leaving room for tougher germs to take over.",
        student: "Loss of colonisation resistance selects resistant organisms and lets C. difficile spores germinate and produce toxin. Broad-spectrum agents carry the highest risk.",
      },
      claims: ["INF-HAI-010"],
    },
    {
      id: "transmission",
      kind: "process",
      label: "Hospital organisms spread on hands, equipment and surfaces",
      from: [{ id: "host", verb: "is exposed while", type: "causes" }],
      why: {
        beginner: "Germs travel from one patient to the next on unwashed hands, equipment and surfaces.",
        student: "Contact spread is the main route; airborne and faecal-oral spread cause outbreaks such as norovirus. Spores of C. difficile survive on surfaces and resist alcohol hand rub.",
      },
      claims: ["INF-HAI-010"],
    },
    {
      id: "colonisation",
      kind: "process",
      label: "Colonisation with resistant hospital flora",
      from: [
        { id: "flora", verb: "leaves space for", type: "causes" },
        { id: "transmission", verb: "delivers organisms for", type: "causes" },
      ],
      predict: "A catheter urine sample grows bacteria but the patient is well. Is this an infection?",
      why: {
        beginner: "The new germs settle on the skin, in the nose, gut or on a tube without yet causing illness.",
        student: "Within days of admission the skin, oropharynx and gut carry hospital organisms such as MRSA and resistant Gram-negative bacilli. Colonisation alone needs no antibiotic.",
      },
      claims: ["INF-HAI-010"],
    },
    {
      id: "infection",
      kind: "process",
      label: "Invasion at a breached site: urine, lung, wound, line or gut",
      from: [
        { id: "colonisation", verb: "progresses to", type: "causes" },
        { id: "barrier", verb: "provides the route for", type: "causes" },
      ],
      why: {
        beginner: "The germs move through the opening and multiply in the bladder, lungs, wound, blood or bowel.",
        student: "Catheter-associated urinary infection, hospital acquired or ventilator-associated pneumonia, surgical site infection, line-related bacteraemia and C. difficile colitis are the main syndromes.",
      },
      claims: ["INF-HAI-010"],
    },
    {
      id: "features",
      kind: "symptom",
      label: "New fever, confusion or site-specific symptoms",
      from: [{ id: "infection", verb: "presents as", type: "causes" }],
      why: {
        beginner: "A raised temperature, new muddle, cough, a red or leaking wound, or diarrhoea, appearing days into the stay.",
        student: "Older people may show only delirium, falls or a rising early warning score. Site clues: purulent sputum and new hypoxia, wound erythema or discharge, erythema at a line site, loin pain, watery diarrhoea.",
      },
      claims: ["INF-HAI-010"],
    },
    {
      id: "cultures",
      kind: "lab",
      label: "Raised inflammatory markers and positive cultures or toxin test",
      from: [{ id: "infection", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "Blood tests show inflammation, and samples from the suspected site grow the germ.",
        student: "Raised white cell count and C-reactive protein; organism and sensitivities from blood, urine, sputum, wound or line tip; stool testing for C. difficile toxin.",
      },
      claims: ["INF-HAI-020"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Sepsis, resistant infection and outbreaks",
      from: [{ id: "infection", verb: "if unchecked leads to", type: "risk" }],
      why: {
        beginner: "The infection can spread to the blood and cause organ failure, be hard to treat, and pass to other patients.",
        student: "Bacteraemia with organ dysfunction, metastatic infection such as endocarditis from line sepsis, toxic megacolon in C. difficile, longer stay, higher mortality and ward outbreaks.",
      },
      claims: ["INF-HAI-010"],
    },
  ],
  mindMap: [
    { label: "Main types", items: ["Catheter-associated urinary infection", "Hospital acquired pneumonia", "Surgical site infection", "Line infection and bacteraemia", "C. difficile infection", "Norovirus outbreaks"] },
    { label: "Organisms", items: ["MRSA", "Escherichia coli and Klebsiella", "Pseudomonas aeruginosa", "Enterococci", "Clostridioides difficile", "Candida"] },
    { label: "Risk factors", items: ["Indwelling devices", "Surgery", "Antibiotics", "Long stay or intensive care", "Frailty and immunosuppression"] },
    { label: "Prevention", items: ["Hand hygiene", "Aseptic technique", "Daily device review and early removal", "Isolation and screening", "Antimicrobial stewardship", "Surgical prophylaxis"] },
    { label: "Management", items: ["Sepsis screen", "Cultures first", "Source control", "Antibiotics by local policy", "Review with results"] },
  ],
  presentation: {
    symptoms: [
      { text: "New fever or rigors days into an admission", node: "features", presents: ["fever", "deteriorating-patient"], claims: ["INF-HAI-010"] },
      { text: "New confusion or falls in an older person", node: "features", presents: ["confusion-acute-and-chronic"] },
      { text: "New cough, purulent sputum or breathlessness", node: "infection", presents: ["cough", "breathlessness"] },
      { text: "Watery diarrhoea and abdominal pain during or after antibiotics", node: "flora", presents: ["diarrhoea"], claims: ["INF-HAI-010"] },
      { text: "Wound pain, redness or discharge after an operation", node: "barrier", presents: ["post-operative-care-and-complications"] },
    ],
    signs: [
      { text: "Raised early warning score: fever, tachycardia, tachypnoea, hypotension", node: "sepsis", presents: ["low-blood-pressure"] },
      { text: "Erythema, pus or tenderness at a cannula, line or surgical site", node: "barrier" },
      { text: "New crackles or bronchial breathing with falling oxygen saturation", node: "infection" },
      { text: "Suprapubic or loin tenderness with a catheter in place", node: "infection", presents: ["urinary-symptoms"] },
    ],
    labs: [
      { text: "Raised white cell count and C-reactive protein; raised lactate in sepsis", node: "cultures" },
      { text: "Positive blood, urine, sputum or wound culture with sensitivities", node: "cultures", claims: ["INF-HAI-020"] },
      { text: "Stool positive for C. difficile toxin", node: "cultures", claims: ["INF-HAI-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Observations with an early warning score, sepsis screen and a head-to-toe search for the source",
        shows: {
          beginner: "How ill the patient is, and which tube, wound or organ the infection is coming from.",
          student: "Severity and source: inspect every device and wound, examine chest and abdomen, and review the drug chart for recent antibiotics.",
        },
        node: "features",
        claims: ["INF-HAI-001", "INF-HAI-020"],
      },
      { test: "Blood cultures before antibiotics, with full blood count, C-reactive protein, renal function and lactate", shows: "Bacteraemia, the inflammatory response and organ dysfunction.", node: "cultures", claims: ["INF-HAI-001", "INF-HAI-020"] },
    ],
    confirmatory: [
      { test: "Samples directed by the suspected site: urine culture, sputum culture, wound swab or pus", shows: "The organism and its sensitivities. Interpret with the clinical picture, because devices and wounds are often colonised.", node: "colonisation", claims: ["INF-HAI-020"] },
      { test: "Chest X-ray if respiratory symptoms or signs", shows: "New consolidation supporting hospital acquired pneumonia.", node: "infection", claims: ["INF-HAI-020"] },
      { test: "Stool sample for C. difficile testing if diarrhoea", shows: "Toxin-producing C. difficile.", node: "flora", claims: ["INF-HAI-020"] },
    ],
    definitive: [
      { test: "Paired blood cultures from the line and a peripheral vein, or culture of the removed line tip", shows: "A line as the source of bacteraemia.", node: "barrier", claims: ["INF-HAI-020"] },
      { test: "Imaging (ultrasound or CT) for a deep collection after surgery; echocardiography in Staphylococcus aureus bacteraemia", shows: "An abscess needing drainage, or endocarditis.", node: "sepsis", claims: ["INF-HAI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Sepsis: senior review, oxygen if hypoxic, intravenous fluids, cultures and then intravenous antibiotics within the first hour, with urine output monitoring", claims: ["INF-HAI-001", "INF-HAI-020"] },
      { action: "Isolate patients with diarrhoea or a suspected transmissible infection, and use the correct protective equipment", claims: ["INF-HAI-020"] },
    ],
    firstLine: [
      { action: "Source control: remove or change the catheter or line, open and drain an infected wound or collection", claims: ["INF-HAI-020"] },
      { action: "Empirical antibiotics from the local hospital policy for hospital acquired infection, covering resistant organisms according to the site and the patient's previous cultures", claims: ["INF-HAI-020"] },
      { action: "C. difficile infection: stop the provoking antibiotic if possible, stop antimotility drugs and review proton pump inhibitors, replace fluids, and give oral vancomycin", claims: ["INF-HAI-020"] },
    ],
    definitive: [
      { action: "Review at 48 to 72 hours with culture results: narrow, switch to oral, or stop; document the indication and duration", claims: ["INF-HAI-020"] },
      { action: "Prevention for every patient: hand hygiene at each contact, aseptic insertion and daily review of devices with removal as soon as they are not needed, MRSA screening and decolonisation, surgical antibiotic prophylaxis, early mobilisation", claims: ["INF-HAI-020"] },
    ],
    escalation: [
      { action: "Microbiology advice for resistant organisms, Staphylococcus aureus bacteraemia or failure to improve; critical care for septic shock; surgeons for deep collections or severe colitis; inform the infection prevention and control team of outbreaks", claims: ["INF-HAI-020"] },
    ],
  },
  reasoning: [
    { answer: "Barriers (skin, cough, urine flow), a stable commensal flora and immunity keep pathogens out." },
    { answer: "Illness lowers defence, devices and wounds breach barriers, antibiotics strip the flora, and hospital organisms are carried in on hands and equipment." },
    { answer: "Colonisation with resistant flora, then infection of urine, lung, wound, bloodstream or gut, which can progress to sepsis." },
    { answer: "A new fever, delirium or rising early warning score after 48 hours, with clues at a device, wound, chest or bowel." },
    { answer: "Non-infective causes of post-operative fever: venous thromboembolism, atelectasis, drug reaction, transfusion reaction, haematoma, gout." },
    { answer: "Sepsis with hypotension or raised lactate, line-related Staphylococcus aureus bacteraemia, severe C. difficile colitis, and any cluster of cases on a ward." },
    { answer: "Culture, control the source, treat by local policy for likely resistant organisms, then narrow with results and isolate where spread is possible." },
    { answer: "Colonisation without symptoms is not treated; a device that cannot be removed, resistance on culture or immunosuppression calls for specialist advice." },
  ],
  twist: {
    change: "Her catheter urine sample grows a mixed heavy growth, but her fever and confusion settle once the diarrhoea is treated and she has no urinary symptoms.",
    consequence: "This is catheter colonisation, not infection. Giving another antibiotic would not help her and would raise the risk of C. difficile relapse and resistance. Remove the catheter instead.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a course of broad-spectrum antibiotics in hospital leads to Clostridioides difficile diarrhoea.",
      prompt: "What did the normal gut bacteria do, and where does the organism come from?",
      keyPoints: ["Normal flora provides colonisation resistance", "Antibiotics remove it", "Spores acquired by contact germinate", "Toxins damage the colon"],
      model: "The normal gut flora prevents pathogens from establishing themselves. Broad-spectrum antibiotics remove much of it. C. difficile spores, swallowed after contact spread in hospital or already carried, germinate and multiply, releasing toxins that inflame the colon and cause watery diarrhoea and, in severe cases, pseudomembranous colitis.",
      rule: "Antibiotics clear the competition; spores take over.",
    },
    q2: {
      kind: "recognition",
      stem: "A man on parenteral nutrition through a central line develops rigors and a temperature of 39 °C. The line site is red. Chest, urine and abdomen are normal.",
      prompt: "What is the likely source and what must happen to it?",
      keyPoints: ["Fever with rigors", "Central line in place", "Erythema at the exit site", "Cultures then line removal"],
      model: "A central line infection with bacteraemia. Take blood cultures from the line and a peripheral vein, start antibiotics by local policy and arrange removal of the line.",
      answerLabel: "Line sepsis",
      rule: "Fever with a line: suspect the line.",
    },
    q3: {
      kind: "management",
      stem: "A patient on day five of an intravenous cephalosporin develops profuse watery diarrhoea. A stool test confirms C. difficile infection. You examine her and are leaving the side room.",
      lead: "How should you clean your hands?",
      options: [
        { text: "Wash with soap and water", why: "Correct. Washing physically removes spores." },
        { text: "Alcohol hand rub", why: "Alcohol does not kill C. difficile spores.", errorType: "knowledge" },
        { text: "Alcohol hand rub applied twice", why: "Repeating an ineffective method does not help.", errorType: "application" },
        { text: "No cleaning is needed because gloves were worn", why: "Hands are contaminated when gloves are removed.", errorType: "mechanism" },
        { text: "Wipe hands with a disposable paper towel", why: "This does not decontaminate hands.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Spores resist alcohol, so hands are washed with soap and water after contact with a patient with diarrhoea, in addition to gloves, apron and isolation.",
      rule: "Diarrhoea: soap and water.",
    },
    q4: {
      kind: "management",
      stem: "An 84-year-old man with a long-term urinary catheter is admitted after a fall. He is alert and afebrile with normal observations. A routine catheter urine sample grows Escherichia coli.",
      lead: "What is the most appropriate action?",
      options: [
        { text: "No antibiotic; review whether the catheter is still needed", why: "Correct. Bacteriuria in a catheterised patient without symptoms is colonisation." },
        { text: "A course of oral antibiotics guided by sensitivities", why: "Treating colonisation gives no benefit and selects resistance.", errorType: "application" },
        { text: "Intravenous antibiotics", why: "There are no features of infection or sepsis.", errorType: "threshold" },
        { text: "Repeat urine dipstick to confirm infection", why: "Dipsticks are unreliable in catheterised patients.", errorType: "knowledge" },
        { text: "Long-term prophylactic antibiotics", why: "Promotes resistance and C. difficile without preventing infection.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Catheters are almost always colonised. Treat only when there are clinical features of infection, and remove catheters that are no longer needed.",
      rule: "Treat the patient, not the culture.",
    },
    q5: {
      kind: "discrimination",
      stem: "On the first day after an abdominal operation a patient has a temperature of 37.9 °C, basal crackles that clear on coughing, a clean wound and normal urine.",
      lead: "What is the most likely cause of the fever?",
      options: [
        { text: "Atelectasis and the inflammatory response to surgery", why: "Correct. Very early low-grade fever is usually not infection." },
        { text: "Surgical site infection", why: "Typically appears several days after surgery.", errorType: "sequencing" },
        { text: "C. difficile infection", why: "There is no diarrhoea.", errorType: "reading" },
        { text: "Anastomotic leak with abscess", why: "Usually later, with pain, ileus and a more unwell patient.", errorType: "discrimination" },
        { text: "Central line infection", why: "No line is described, and this is very early.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Timing guides the cause of post-operative fever: the first day or two is usually the response to surgery and atelectasis; chest, urine, wound and line infections and thrombosis follow over the next days.",
      rule: "Time the fever to find the cause.",
    },
  },
  levels: {
    "Vulnerable patient admitted to hospital": { beginner: "A frail or ill person comes into hospital" },
    "Devices and wounds breach normal barriers": { beginner: "Tubes and cuts let germs in" },
    "Antibiotics disrupt the normal flora": { beginner: "Antibiotics kill helpful bacteria" },
    "Hospital organisms spread on hands, equipment and surfaces": { beginner: "Germs spread on hands and equipment" },
    "Colonisation with resistant hospital flora": { beginner: "Tough hospital germs settle on the body" },
    "Invasion at a breached site: urine, lung, wound, line or gut": { beginner: "Germs invade the bladder, lungs, wound, blood or bowel" },
    "New fever, confusion or site-specific symptoms": { beginner: "New fever, muddle, cough or diarrhoea" },
    "Raised inflammatory markers and positive cultures or toxin test": { beginner: "Tests show inflammation and find the germ" },
    "Sepsis, resistant infection and outbreaks": { beginner: "Blood poisoning and spread to others" },
  },
  enquiry: {
    opening: "Two patients have the same bacterium growing from the same catheter. One is ill and one is perfectly well.",
    questions: [
      {
        question: "Why does colonisation become infection in some patients and not in others?",
        status: "emerging",
        answer: {
          beginner: "Germs can live on the body harmlessly. Whether they cause illness depends on how many there are, whether they have a way in, and how strong the person's defences are.",
          student: "Progression depends on organism load and virulence, a route past the barrier such as a device or wound, biofilm formation and the host's immunity. This is why a culture result alone never defines infection.",
          advanced: "Disruption of the microbiome appears to be a common precursor, with a single resistant species coming to dominate the gut before invasive infection in some high-risk groups. How far restoring or protecting the flora can prevent infection is an active research question rather than settled practice, outside recurrent C. difficile.",
        },
        discriminate: "If gut dominance drives infection, the invading organism should match the dominant gut strain and appear there first.",
        limits: "Most evidence is observational and from specialised units, so it may not apply to general wards.",
        claims: ["INF-HAI-010"],
      },
    ],
  },
  sources: [S.ng253, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-HAI-010", text: "Definition of hospital acquired infection (onset 48 hours or more after admission), host, device, antibiotic and transmission factors, colonisation versus infection, biofilm, colonisation resistance and C. difficile pathogenesis, the main syndromes and organisms, clinical features including atypical presentation in older people, and the timing of post-operative fever. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-HAI-001", text: "Adults 16 and over (not pregnant or recently pregnant), hospital settings: grade risk with history, examination and NEWS2 using clinical judgement (7 or more high, 5 to 6 medium, 1 to 4 low, 0 very low); a single parameter scoring 3 needs high-priority review by FY2 or above; mottled or ashen skin, non-blanching rash or cyanosis, or deterioration, raise risk above the score. Recalculate every 30 minutes (high), hourly (medium), 4 to 6 hours (low). Take microbiological and blood samples before antimicrobials. High risk: urgent FY2+ assessment; venous gas with glucose and lactate, blood culture, FBC, CRP, U&E, creatinine, LFTs, clotting, consider procalcitonin; broad-spectrum IV antibiotics within 1 hour of the NEWS2 score; IV fluid bolus within 1 hour unless contraindicated, isotonic crystalloid (balanced such as Hartmann's, or 0.9% saline), 250 mL ideally over 10 to 15 minutes, repeat to 1,000 mL total with reassessment, then senior advice. Vasopressors after discussion with critical care, possibly peripherally. No response within 1 hour: senior decision maker attends, critical care involved. Medium risk with lactate over 2 mmol/L or AKI: treat as high risk; otherwise review within 1 hour and consider deferring antibiotics up to 3 hours (low risk up to 6 hours).", source: "nice-ng253", locator: "Recommendations 1.6.1 to 1.6.5, 1.8.1 to 1.8.9, 1.8.11, 1.8.15 to 1.8.23", review: "unreviewed" },
    { id: "INF-HAI-020", text: "Sepsis screening with cultures before antibiotics and treatment within the first hour; site-directed samples, chest X-ray and C. difficile stool testing; paired line cultures and imaging for collections; source control by device removal and drainage; empirical antibiotics by local policy with review at 48 to 72 hours; oral vancomycin, stopping the provoking antibiotic and isolation for C. difficile; soap and water hand washing for diarrhoeal illness; no treatment of asymptomatic catheter bacteriuria; prevention by hand hygiene, asepsis, device review, MRSA screening and decolonisation, and stewardship. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
