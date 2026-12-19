import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Surgical site infection. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; prevention and treatment points are not yet checked against
 * NICE or other UK guidance.
 */
export const surgicalSiteInfection: TopicPage = {
  slug: "surgical-site-infection",
  vignette: {
    text:
      "A 58-year-old woman with type 2 diabetes and a high body mass index had an open right hemicolectomy six days ago. She was recovering well, but today her temperature is 38.2 °C and the lower end of her wound is red, swollen and more painful. When the nurse presses beside it, cloudy fluid oozes between the clips.",
    question: "Why does this appear around day five to seven rather than on the first night, and what is the single most useful treatment?",
    reveal:
      "A surgical site infection. Bacteria that entered the wound during the operation need several days to multiply in the dead space, clot and damaged tissue before pus forms, so the wound usually declares itself towards the end of the first week. Pus must be let out: removing some clips or sutures to open and drain the wound, sending a swab, and adding antibiotics when there is spreading cellulitis or systemic illness. A fever with a wound that looks innocent should prompt a search for a deep collection.",
  },
  summary: {
    beginner:
      "An operation cuts through the skin, which is the body's main barrier against germs. If enough bacteria settle in the wound and the body cannot clear them, the wound becomes red, sore and swollen and may leak pus, usually several days after surgery. Most are treated by letting the pus out and, if needed, antibiotics. Much of the care around an operation is designed to stop this happening.",
    student:
      "Surgical site infection (SSI) is infection of the incision or of the organ or space operated on, arising within 30 days of surgery (longer when an implant has been left in). It is classified by depth: superficial incisional (skin and subcutaneous tissue), deep incisional (fascia and muscle) and organ or space (for example an intra-abdominal abscess). Risk rises with the degree of wound contamination (clean, clean-contaminated, contaminated, dirty) and with patient factors such as diabetes, obesity, smoking, malnutrition and immunosuppression. Staphylococcus aureus is the commonest organism; bowel surgery adds coliforms and anaerobes. Typical presentation is a painful, red, discharging wound with or without fever around days five to seven. Treatment is drainage of pus, a wound swab, and antibiotics when there is cellulitis or systemic illness; deep collections need imaging and drainage. Prevention is a bundle: antibiotic prophylaxis at induction when indicated, antiseptic skin preparation, avoiding razors, and keeping the patient warm, oxygenated and normoglycaemic.",
    advanced:
      "Whether contamination becomes infection depends on inoculum, virulence and local host defence. Foreign material, haematoma, dead space and devitalised tissue lower the infecting dose by orders of magnitude, which is why prophylaxis is given for clean surgery that leaves a prosthesis. Prophylaxis works only if tissue antibiotic levels are adequate when the skin is incised; later doses add little. Wound appearance alone is unreliable: surveillance definitions require features such as purulent discharge, organisms from an aseptically taken sample with signs of inflammation, or a surgeon's decision to reopen the wound, and a positive swab from a healthy wound is colonisation, not infection.",
  },
  normal: {
    beginner:
      "Intact skin keeps bacteria out. After a cut, a clot seals the gap, white cells clear any germs that got in, and the edges of a stitched wound seal over within a day or two.",
    student:
      "A sutured wound heals by primary intention: haemostasis, then inflammation (neutrophils followed by macrophages), proliferation (fibroblasts, collagen, new vessels) and remodelling. The epithelium bridges a closed incision within about 48 hours, after which bacteria from outside rarely enter. Good perfusion and oxygen delivery are needed for neutrophil killing and collagen synthesis.",
    advanced:
      "Neutrophil oxidative killing depends on tissue oxygen tension, so hypothermia (vasoconstriction), hypovolaemia, hyperglycaemia and smoking each impair wound defence in the hours after incision. This early period is when the outcome of contamination is largely decided.",
  },
  keyPoints: [
    "Infection of the incision or operated space within 30 days of surgery; longer if an implant was placed.",
    "Three depths: superficial incisional, deep incisional, organ or space.",
    "Usually declares itself around days five to seven with pain, redness, swelling and discharge.",
    "Pus needs drainage: open the wound; antibiotics are for cellulitis or systemic illness.",
    "Fever with a clean-looking wound after abdominal surgery: look for a deep collection or anastomotic leak.",
    "Severe pain, rapid spread or systemic toxicity in the first 48 hours suggests necrotising infection: urgent surgical review.",
  ],
  mechanism: [
    {
      id: "incision",
      kind: "trigger",
      label: "Surgical incision in a patient with risk factors",
      why: {
        beginner: "The cut breaks the skin barrier. Diabetes, obesity, smoking and long or bowel operations make infection more likely.",
        student: "Patient factors (diabetes, obesity, smoking, malnutrition, immunosuppression, age) and operative factors (contaminated or dirty wound class, long duration, emergency surgery, implants, poor haemostasis).",
      },
      claims: ["INF-SSI-010"],
    },
    {
      id: "inoculum",
      kind: "process",
      label: "Bacteria contaminate the wound at operation",
      from: [{ id: "incision", verb: "allows", type: "causes" }],
      why: {
        beginner: "Germs from the patient's own skin, or from the bowel if it is opened, get into the wound during the operation.",
        student: "Most organisms are endogenous: skin flora (Staphylococcus aureus, coagulase-negative staphylococci) and, when a viscus is opened, coliforms and anaerobes. Exogenous sources are staff, instruments and theatre air.",
      },
      claims: ["INF-SSI-010"],
    },
    {
      id: "defence",
      kind: "process",
      label: "Local defences are overwhelmed",
      from: [
        { id: "inoculum", verb: "with a large enough dose", type: "causes" },
        { id: "incision", verb: "leaves haematoma, dead tissue or implant, which", type: "worsens" },
      ],
      predict: "A clean hernia repair with mesh is given antibiotic prophylaxis, but a clean operation without mesh often is not. Why should a foreign body change the decision?",
      why: {
        beginner: "Blood clot, dead tissue or an implant give bacteria a place to hide where white cells and antibiotics reach poorly.",
        student: "Foreign material, haematoma, dead space and ischaemic tissue lower the number of bacteria needed to establish infection; hypothermia, hypoxia and hyperglycaemia impair neutrophil killing.",
      },
      claims: ["INF-SSI-010"],
    },
    {
      id: "suppuration",
      kind: "process",
      label: "Bacterial multiplication and pus formation",
      from: [{ id: "defence", verb: "over several days leads to", type: "causes" }],
      why: {
        beginner: "The bacteria multiply and white cells pour in to fight them. The mixture of dead cells and bacteria is pus.",
        student: "Acute inflammation with neutrophil infiltration and liquefaction produces pus under tension within the wound or a deeper space.",
      },
      claims: ["INF-SSI-010"],
    },
    {
      id: "wound",
      kind: "sign",
      label: "Red, hot, swollen, tender wound with purulent discharge",
      from: [{ id: "suppuration", verb: "shows as", type: "causes" }],
      why: {
        beginner: "The wound becomes more painful instead of less, looks red and puffy, and may leak pus.",
        student: "Increasing pain after initial improvement, spreading erythema, induration, warmth and discharge, typically around days five to seven. Deep infection may show only as fever, pain and failure to progress.",
      },
      claims: ["INF-SSI-010"],
    },
    {
      id: "markers",
      kind: "lab",
      label: "Raised white cell count and CRP; organism on swab or pus",
      from: [{ id: "suppuration", verb: "is reflected in", type: "reveals" }],
      why: {
        beginner: "Blood tests show the body is fighting infection, and a sample of the pus shows which germ is responsible.",
        student: "C-reactive protein (CRP) rises after any operation and should then fall; a secondary rise or failure to fall suggests infection. Culture of pus guides antibiotic choice.",
      },
      claims: ["INF-SSI-010"],
    },
    {
      id: "deep",
      kind: "complication",
      label: "Wound dehiscence, deep abscess or implant infection",
      from: [{ id: "suppuration", verb: "if undrained can extend to", type: "risk" }],
      why: {
        beginner: "Infection can break the wound open, collect as an abscess deep inside, or settle on an implant such as a joint or mesh.",
        student: "Infection weakens the repair (superficial or full-thickness dehiscence), forms organ or space collections, and on prosthetic material forms biofilm that antibiotics alone rarely clear. Later problems include incisional hernia and poor scarring.",
      },
      claims: ["INF-SSI-010"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Sepsis",
      from: [
        { id: "suppuration", verb: "can spread to cause", type: "risk" },
        { id: "deep", verb: "raises the risk of", type: "risk" },
      ],
      why: {
        beginner: "If bacteria or their products reach the bloodstream the whole body becomes unwell.",
        student: "A dysregulated host response with organ dysfunction; a post-operative patient with new confusion, tachycardia, hypotension or a rising early warning score needs sepsis assessment and source control.",
      },
      claims: ["INF-SSI-010"],
    },
  ],
  mindMap: [
    { label: "Depth", items: ["Superficial incisional", "Deep incisional", "Organ or space"] },
    { label: "Wound class", items: ["Clean", "Clean-contaminated", "Contaminated", "Dirty"] },
    { label: "Patient risks", items: ["Diabetes", "Obesity", "Smoking", "Malnutrition", "Immunosuppression", "Older age"] },
    { label: "Operative risks", items: ["Bowel opened", "Long operation", "Emergency surgery", "Implant", "Haematoma", "Hypothermia"] },
    { label: "Organisms", items: ["Staphylococcus aureus including MRSA", "Streptococci", "Coliforms", "Anaerobes"] },
    { label: "Prevention", items: ["Prophylactic antibiotic at induction", "Antiseptic skin preparation", "Clippers not razors", "Warmth", "Glucose control", "Sterile technique"] },
  ],
  presentation: {
    symptoms: [
      { text: "Wound pain that increases after the first few days", node: "wound", presents: ["post-operative-care-and-complications"], claims: ["INF-SSI-010"] },
      { text: "Discharge from the wound, sometimes offensive", node: "wound" },
      { text: "Fever, malaise, poor appetite", node: "suppuration", presents: ["fever"] },
      { text: "Deep infection: abdominal or joint pain, ileus, failure to progress", node: "deep", presents: ["abdominal-pain"] },
    ],
    signs: [
      { text: "Erythema, warmth, swelling, tenderness and induration around the incision", node: "wound", claims: ["INF-SSI-010"] },
      { text: "Pus on pressure, fluctuance, or gaping of the wound edges", node: "wound" },
      { text: "Tachycardia, hypotension, new confusion or a rising early warning score", node: "sepsis", presents: ["deteriorating-patient"] },
      { text: "Pain out of proportion, dusky skin, blistering or crepitus: necrotising infection", node: "sepsis" },
    ],
    labs: [
      { text: "Raised white cell count; CRP that rises again or fails to fall", node: "markers" },
      { text: "Organism grown from pus or an aseptically taken wound swab", node: "markers" },
      { text: "Raised lactate when septic", node: "sepsis" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination of the wound with observations and an early warning score",
        shows: {
          beginner: "Looking at and gently pressing the wound usually gives the diagnosis, and the observations show how unwell the person is.",
          student: "The diagnosis is clinical. Mark the edge of any erythema, note discharge and the integrity of the closure, and assess for sepsis.",
        },
        node: "wound",
        claims: ["INF-SSI-020"],
      },
      { test: "Wound swab or pus for microscopy, culture and sensitivities", shows: "The organism and its sensitivities, including MRSA. Send pus in preference to a surface swab when it is available.", node: "markers", claims: ["INF-SSI-020"] },
      { test: "Full blood count, CRP, urea and electrolytes, glucose; blood cultures and lactate if systemically unwell", shows: "Degree of inflammation, organ function, glycaemic control and bacteraemia.", node: "markers", claims: ["INF-SSI-020"] },
    ],
    confirmatory: [
      { test: "Ultrasound of the wound", shows: "A subcutaneous or subfascial collection that can be drained.", node: "deep", claims: ["INF-SSI-020"] },
    ],
    definitive: [
      { test: "CT with contrast (or imaging appropriate to the operated site)", shows: "Organ or space collections, anastomotic leak or infection around an implant, and a route for drainage.", node: "deep", claims: ["INF-SSI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess for sepsis and treat it promptly: cultures, intravenous antibiotics, fluids and senior review", claims: ["INF-SSI-020"] },
      { action: "Tell the operating team; urgent surgical review if necrotising infection or full-thickness dehiscence is suspected", claims: ["INF-SSI-020"] },
    ],
    firstLine: [
      { action: "Drain pus: remove enough sutures or clips to open the infected part of the wound; send pus for culture", claims: ["INF-SSI-001", "INF-SSI-020"] },
      { action: "Antibiotics when there is cellulitis, systemic illness or a deep infection, chosen by the operation site and local policy and then narrowed by culture results", claims: ["INF-SSI-001", "INF-SSI-020"] },
      { action: "Analgesia, optimise glucose control and nutrition, support stopping smoking", claims: ["INF-SSI-020"] },
    ],
    definitive: [
      { action: "Leave an opened wound to heal by secondary intention with an interactive dressing and tissue viability advice (not Eusol and gauze or moist cotton gauze); consider negative pressure dressing or delayed closure for larger defects", claims: ["INF-SSI-001", "INF-SSI-020"] },
      { action: "Deep or organ-space collection: radiological or surgical drainage", claims: ["INF-SSI-020"] },
    ],
    escalation: [
      { action: "Return to theatre for debridement, washout or management of an anastomotic leak; critical care if septic shock", claims: ["INF-SSI-020"] },
      { action: "Infected prosthesis (joint, mesh, graft): specialist team and microbiology; washout, prolonged antibiotics or removal of the implant", claims: ["INF-SSI-020"] },
      { action: "Prevention for future patients: a single intravenous antibiotic dose at induction for prosthetic, clean-contaminated or contaminated surgery (not routinely for clean surgery), alcohol-based chlorhexidine skin preparation, electric clippers on the day if hair must be removed (never razors), oxygen saturation above 95%, warming, and reporting to surveillance", claims: ["INF-SSI-001", "INF-SSI-020"] },
    ],
  },
  reasoning: [
    { answer: "Skin is the barrier; a closed incision seals within about two days and well-perfused tissue clears small numbers of bacteria." },
    { answer: "Bacteria introduced at operation exceed what local defences can clear, helped by haematoma, dead tissue, implants or poor perfusion." },
    { answer: "Pus forms in the wound or a deeper space; it can break down the closure, seed an implant or spread to cause sepsis." },
    { answer: "A wound that becomes more painful, red, swollen and discharging around days five to seven, with or without fever." },
    { answer: "Haematoma or seroma, normal healing erythema, suture reaction, dehiscence without infection, and other causes of post-operative fever (chest, urine, lines, venous thromboembolism, anastomotic leak)." },
    { answer: "Sepsis, necrotising infection (severe pain, rapid spread, crepitus), full-thickness dehiscence, and deep collection or leak behind a clean-looking wound." },
    { answer: "Source control first: let pus out. Add antibiotics for cellulitis, systemic illness or deep infection and narrow them by culture." },
    { answer: "An implant, a deep collection on imaging, systemic illness or resistant organisms each move the plan from bedside drainage towards imaging, theatre and specialist input." },
  ],
  twist: {
    change: "The same woman is febrile on day six with a rising CRP and a distended, tender abdomen, but her wound is clean and dry.",
    consequence: "The source is now likely to be deep: an anastomotic leak or intra-abdominal collection. Opening the wound will not help; she needs sepsis treatment, contrast CT and the surgical team, with drainage or re-operation.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a haematoma or an implant in a wound makes infection more likely after the same degree of contamination.",
      prompt: "Think about the infecting dose and what white cells and antibiotics can reach.",
      keyPoints: ["Contamination is almost universal; infection depends on dose and defence", "Clot, dead tissue and foreign material are poorly perfused", "Neutrophils and antibiotics reach them poorly", "Fewer bacteria are needed; biofilm forms on implants"],
      model: "Most wounds are contaminated to some degree, and well-perfused tissue clears a small inoculum. Haematoma, dead tissue and prosthetic material have no blood supply, so neutrophils and antibiotics penetrate poorly and bacteria can multiply and form biofilm. The number of organisms needed to establish infection falls sharply, which is why haemostasis, gentle tissue handling and prophylaxis for implant surgery matter.",
      rule: "Infection is dose against defence; foreign material tips the balance.",
    },
    q2: {
      kind: "recognition",
      stem: "Thirty hours after an emergency laparotomy a man has severe wound pain out of proportion to its appearance, a heart rate of 130 beats per minute and thin grey discharge with dusky skin at the wound edge.",
      prompt: "What must be suspected, and what is needed?",
      keyPoints: ["Too early and too toxic for an ordinary wound infection", "Pain out of proportion, dusky skin, thin discharge", "Necrotising soft tissue infection", "Resuscitation, broad-spectrum intravenous antibiotics and urgent surgical debridement"],
      model: "A necrotising soft tissue infection, classically streptococcal or clostridial when it appears within the first 48 hours. It is a surgical emergency: resuscitate, give broad-spectrum intravenous antibiotics and arrange immediate surgical exploration and debridement without waiting for imaging.",
      answerLabel: "Necrotising infection",
      rule: "Early, painful and toxic: think necrotising infection and call the surgeon.",
    },
    q3: {
      kind: "management",
      stem: "Seven days after an open appendicectomy a well, afebrile man has a 3 cm fluctuant, tender swelling at the medial end of his wound with a rim of erythema confined to the wound edge.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "Open that part of the wound to drain the pus and send a sample for culture", why: "Correct. A localised collection needs drainage; antibiotics are added for spreading cellulitis or systemic illness." },
        { text: "Oral antibiotics alone and review in a week", why: "Antibiotics penetrate pus poorly; undrained collections persist or extend.", errorType: "application" },
        { text: "Urgent CT of the abdomen before any other step", why: "He is well and the collection is superficial and palpable; imaging is for suspected deep infection.", errorType: "sequencing" },
        { text: "Apply a topical antibiotic cream to the wound", why: "Does not treat a collection and promotes resistance.", errorType: "knowledge" },
        { text: "Reassure that this is normal healing", why: "Fluctuance and increasing tenderness at a week indicate a collection, not the healing ridge.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Source control is the treatment for a superficial wound abscess. The opened wound then heals by secondary intention.",
      rule: "If there is pus, let it out.",
    },
    q4: {
      kind: "management",
      stem: "A woman is listed for an elective total hip replacement. The team is planning antibiotic prophylaxis.",
      lead: "When should the prophylactic antibiotic be given?",
      options: [
        { text: "Shortly before the skin incision, at induction of anaesthesia", why: "Correct. Tissue levels must be adequate when contamination occurs." },
        { text: "As a five-day oral course starting on discharge", why: "Prolonged courses after closure add resistance and adverse effects without benefit.", errorType: "sequencing" },
        { text: "The evening before surgery only", why: "Levels will have fallen by the time of incision.", errorType: "sequencing" },
        { text: "Only if the wound becomes red afterwards", why: "That is treatment, not prophylaxis; implant surgery warrants prophylaxis.", errorType: "application" },
        { text: "Not at all, because the operation is clean", why: "Clean surgery involving a prosthesis or implant is an indication.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Prophylaxis aims for effective tissue concentrations at the time of incision; a repeat dose is considered for long operations or major blood loss.",
      rule: "Prophylaxis is about timing: in the tissues before the knife.",
    },
    q5: {
      kind: "discrimination",
      stem: "On day two after an uncomplicated laparoscopic cholecystectomy a woman has a temperature of 37.9 °C. Her wounds are dry with a thin pink margin and are not tender. She has basal crackles and is taking shallow breaths because of pain.",
      lead: "What is the most likely cause of her temperature?",
      options: [
        { text: "Atelectasis or early chest infection", why: "Correct. Early low-grade fever with shallow breathing and basal signs points to the chest; the wounds look healthy." },
        { text: "Superficial surgical site infection", why: "Usually appears later, with a painful, swollen, discharging wound.", errorType: "discrimination" },
        { text: "Intra-abdominal abscess", why: "Typically presents later, towards the end of the first week, with swinging fever and ileus.", errorType: "sequencing" },
        { text: "Deep vein thrombosis", why: "Possible later cause of low-grade fever but there are no limb signs and the chest findings explain it.", errorType: "reading" },
        { text: "Wound dehiscence", why: "The wounds are intact and dry.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Timing helps with post-operative fever: the chest early, the wound and collections towards the end of the first week. A thin pink margin on a non-tender wound is normal healing.",
      rule: "Day two fever: look at the chest before blaming the wound.",
    },
  },
  levels: {
    "Surgical incision in a patient with risk factors": { beginner: "An operation cut, plus things that raise the risk" },
    "Bacteria contaminate the wound at operation": { beginner: "Germs get into the wound during surgery" },
    "Local defences are overwhelmed": { beginner: "The body cannot clear the germs" },
    "Bacterial multiplication and pus formation": { beginner: "Germs multiply and pus forms" },
    "Red, hot, swollen, tender wound with purulent discharge": { beginner: "A red, sore, leaking wound" },
    "Raised white cell count and CRP; organism on swab or pus": { beginner: "Blood tests and a swab show infection" },
    "Wound dehiscence, deep abscess or implant infection": { beginner: "The wound can open or infection can go deep" },
    "Sepsis": { beginner: "Infection can make the whole body ill" },
  },
  enquiry: {
    opening: "Almost every surgical wound contains some bacteria by the time it is closed, yet most never become infected.",
    questions: [
      {
        question: "Why do most contaminated wounds heal cleanly while a few become infected?",
        status: "established",
        answer: {
          beginner: "It depends on how many germs got in, how aggressive they are, and how well the body can reach and kill them. Blood clot, dead tissue or an implant shelter germs, and being cold, short of oxygen or having high sugar weakens the white cells.",
          student: "The outcome is a balance of inoculum and virulence against local and systemic defence. Wound class predicts the dose; foreign material and devitalised tissue lower the dose needed; perfusion, oxygenation, temperature and glucose determine neutrophil function in the first hours. Prevention bundles act on each of these.",
          advanced: "The principle is well established, but the contribution of each preventive measure is harder to pin down because they are studied as bundles and baseline rates differ by procedure. Whether particular measures (for example high inspired oxygen, or decolonisation of all patients against only carriers) add benefit remains debated.",
        },
        discriminate: "Comparing infection rates for the same operation with and without a single measure, with standard surveillance after discharge, separates the effect of that measure from the rest of the bundle.",
        limits: "Many infections appear after discharge and are missed without active follow-up, so reported rates depend on how hard cases are looked for.",
        claims: ["INF-SSI-010", "INF-SSI-020"],
      },
    ],
  },
  sources: [S.ng125, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-SSI-010", text: "Wound healing by primary intention; definition (within 30 days, longer with an implant) and depth classification of surgical site infection; wound contamination classes; patient and operative risk factors; usual organisms; the role of inoculum, foreign material, haematoma, perfusion, temperature and glucose; typical timing and clinical features; dehiscence, deep collection, implant infection, necrotising infection and sepsis as complications; timing of causes of post-operative fever. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-SSI-001", text: "NICE NG125: shower with soap before surgery; consider nasal mupirocin with chlorhexidine wash where Staphylococcus aureus is a likely cause; clippers not razors; antibiotic prophylaxis for prosthetic or implant, clean-contaminated and contaminated surgery but not routinely for clean surgery, as a single intravenous dose on starting anaesthesia, repeated if the operation outlasts the half-life; alcohol-based chlorhexidine as first-choice skin preparation; keep saturation above 95%; no wound irrigation or intracavity lavage to prevent infection; cover with an interactive dressing; sterile saline for cleansing for 48 hours; tap water after 48 hours if a wound is opened to drain pus; interactive dressings and tissue viability advice for healing by secondary intention, not Eusol and gauze; when infection is suspected because of cellulitis, give an antibiotic that covers the likely organisms, guided by local resistance and microbiology.", source: "nice-ng125", locator: "Recommendations 1.1.2, 1.2.1-1.2.18, 1.3.8-1.3.22, 1.4.1-1.4.11", review: "unreviewed" },
    { id: "INF-SSI-020", text: "Examination and early warning scores, bloods and blood cultures, imaging, sepsis management, informing the operating team, drainage of deep collections, return to theatre, infected prostheses and negative pressure therapy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
