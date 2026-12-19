import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Abscess (general principles, centred on skin and soft tissue). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 * Brain, lung, liver, breast, perianal and peritonsillar abscesses have their own pages.
 */
export const abscess: TopicPage = {
  slug: "abscess",
  vignette: {
    text:
      "A 34-year-old man with type 2 diabetes has a painful lump in his right armpit that has grown over four days. It is now 4 cm across, red, hot and exquisitely tender, and the centre feels soft and gives under the finger. He has taken a friend's antibiotic tablets for two days without improvement. His temperature is 37.9 °C and his capillary glucose is 16 mmol/L.",
    question: "Why have two days of antibiotics made no difference, and what will?",
    reveal:
      "A skin abscess. Bacteria and dead neutrophils have liquefied the tissue into a walled-off pocket of pus. The pocket has no blood supply, so antibiotics reach it poorly and work badly in its acidic, low-oxygen contents. The treatment is incision and drainage. Antibiotics are added when there is spreading cellulitis, systemic upset or impaired immunity, and his diabetes needs attention because high glucose weakens neutrophils.",
  },
  summary: {
    beginner:
      "An abscess is a pocket of pus that the body has walled off. It forms when bacteria get into tissue and white blood cells pile in to fight them. It shows as a hot, red, painful swelling that becomes soft in the middle. Tablets alone rarely cure it because medicine cannot get into the pocket well. The pus has to be let out.",
    student:
      "An abscess is a localised collection of pus (neutrophils, bacteria and liquefied tissue) surrounded by a wall of inflamed granulation and fibrous tissue. Skin abscesses are usually caused by Staphylococcus aureus; abscesses near the mouth, bowel or genital tract are often mixed with anaerobes. Features: a tender, warm, erythematous swelling that becomes fluctuant, with or without fever. Risk factors include diabetes, immunosuppression, injecting drug use, obesity and skin disease. Treatment is source control: incision and drainage (I&D), or image-guided drainage for deep collections. Antibiotics are an adjunct for surrounding cellulitis, systemic features, immunocompromise or sites that cannot be fully drained. Deep abscesses present with swinging fever, raised inflammatory markers and organ-specific symptoms.",
    advanced:
      "The simple rule 'pus must be drained' has exceptions: small deep collections and some organ abscesses can resolve with prolonged antibiotics alone or with needle aspiration, and the benefit of adding antibiotics after adequate drainage of a simple skin abscess is modest. Recurrent or multiple abscesses should prompt thought about staphylococcal carriage, toxin-producing strains such as Panton-Valentine leukocidin (PVL) S. aureus, hidradenitis suppurativa, diabetes, injecting, inflammatory bowel disease (perianal) and, rarely, neutrophil disorders. A 'cold' abscess with little inflammation suggests tuberculosis.",
  },
  normal: {
    beginner: "Skin keeps bacteria out. If some get in, white blood cells arrive through the bloodstream, eat them, and the area heals.",
    student:
      "Intact skin and mucosa are the main barrier. After a breach, resident macrophages release cytokines, vessels dilate and leak, and neutrophils migrate out to phagocytose bacteria. Most small inoculations are cleared and the tissue resolves.",
    advanced: "Clearance depends on neutrophil number and function (chemotaxis, oxidative burst), complement and opsonising antibody; hyperglycaemia, steroids and neutropenia each impair a different part.",
  },
  keyPoints: [
    "Abscess = walled-off pus. Fluctuance is the sign that pus has formed.",
    "Source control first: drain it. Antibiotics alone usually fail.",
    "Add antibiotics for cellulitis, systemic illness, immunocompromise or undrainable sites.",
    "Check glucose; ask about injecting and recurrent boils.",
    "Swinging fever with no focus: look for a deep collection with imaging.",
  ],
  mechanism: [
    {
      id: "entry",
      kind: "trigger",
      label: "Bacteria enter tissue: skin breach, blocked gland, injection, spread from an organ",
      why: {
        beginner: "A cut, a blocked hair root or gland, or a dirty needle lets bacteria into tissue that is normally clean.",
        student: "S. aureus dominates in skin; mixed aerobes and anaerobes near mucosal surfaces. Diabetes, immunosuppression, injecting drug use and foreign material raise the risk.",
      },
      claims: ["INF-ABS-010"],
    },
    {
      id: "neutrophils",
      kind: "process",
      label: "Acute inflammation: neutrophils flood in",
      from: [{ id: "entry", verb: "provokes", type: "causes" }],
      why: {
        beginner: "Blood vessels widen and leak, and huge numbers of white cells move in to attack the bacteria.",
        student: "Cytokines and bacterial products drive vasodilatation, exudate and neutrophil chemotaxis; this gives heat, redness, swelling and pain.",
      },
      claims: ["INF-ABS-010"],
    },
    {
      id: "pus",
      kind: "process",
      label: "Liquefactive necrosis forms pus",
      from: [{ id: "neutrophils", verb: "release enzymes, causing", type: "causes" }],
      why: {
        beginner: "The white cells and bacteria die and their contents dissolve the tissue into thick fluid: pus.",
        student: "Neutrophil proteases and bacterial toxins digest tissue; pus is dead and living neutrophils, bacteria and liquefied debris.",
      },
      claims: ["INF-ABS-010"],
    },
    {
      id: "wall",
      kind: "compensation",
      label: "A wall of fibrin and granulation tissue contains it",
      from: [{ id: "pus", verb: "is contained by", type: "compensates" }],
      predict: "The wall stops the infection spreading. What does the same wall do to an antibiotic arriving in the blood?",
      why: {
        beginner: "The body builds a wall round the pus to stop it spreading. The wall also keeps blood, and medicine, out.",
        student: "The cavity is avascular, acidic and hypoxic with a high bacterial load: antibiotics penetrate poorly and several classes work less well there. Hence drainage.",
      },
      claims: ["INF-ABS-010"],
    },
    {
      id: "lump",
      kind: "sign",
      label: "Hot, red, tender, fluctuant swelling",
      from: [{ id: "pus", verb: "under tension shows as", type: "causes" }],
      why: {
        beginner: "The swelling throbs because the pus is under pressure. A soft, giving centre means pus has collected.",
        student: "Early on there is firm induration (cellulitis or phlegmon); fluctuance marks liquefaction. The abscess may 'point' and discharge spontaneously.",
      },
      claims: ["INF-ABS-010"],
    },
    {
      id: "systemic",
      kind: "symptom",
      label: "Fever, malaise; swinging fever with deep collections",
      from: [{ id: "neutrophils", verb: "release cytokines, causing", type: "causes" }],
      why: "Interleukin-1, interleukin-6 and tumour necrosis factor reset the hypothalamic set point. A deep abscess may show only a spiking fever, sweats and weight loss.",
      claims: ["INF-ABS-010"],
    },
    {
      id: "markers",
      kind: "lab",
      label: "Raised neutrophils and CRP; collection on ultrasound or CT",
      from: [{ id: "pus", verb: "is revealed by", type: "reveals" }],
      why: {
        beginner: "Blood tests show the body is fighting infection, and a scan shows the pocket of fluid.",
        student: "Neutrophilia and raised C-reactive protein (CRP); ultrasound shows a hypoechoic collection, CT a rim-enhancing collection. Pus culture identifies the organism.",
      },
      claims: ["INF-ABS-010"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Spread: cellulitis, bacteraemia, sepsis, seeding of distant sites",
      from: [{ id: "wall", verb: "if breached allows", type: "risk" }],
      why: {
        beginner: "If bacteria escape the wall they can spread through the skin or into the blood and make the person very unwell.",
        student: "S. aureus bacteraemia can seed heart valves, bone and joints. Risk is higher with diabetes, immunosuppression and injecting.",
      },
      claims: ["INF-ABS-010"],
    },
    {
      id: "track",
      kind: "complication",
      label: "Rupture, sinus or fistula; recurrence",
      from: [{ id: "pus", verb: "tracks along tissue planes to form", type: "risk" }],
      why: "Pus follows the path of least resistance to a surface or a hollow organ. An undrained or partly drained cavity re-collects.",
      claims: ["INF-ABS-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Diabetes", "Immunosuppression", "Injecting drug use", "Obesity", "Skin disease or trauma", "Foreign body"] },
    { label: "Organisms", items: ["Staphylococcus aureus (skin)", "Streptococci", "Anaerobes and coliforms near mucosa", "MRSA and PVL strains", "Tuberculosis (cold abscess)"] },
    { label: "Sites", items: ["Skin and soft tissue", "Perianal", "Breast", "Dental and peritonsillar", "Intra-abdominal and pelvic", "Liver, lung, brain", "Psoas and epidural"] },
    { label: "Treatment", items: ["Incision and drainage", "Image-guided drainage", "Pus for culture", "Antibiotics as adjunct", "Treat the cause"] },
    { label: "Mimics", items: ["Cellulitis", "Infected cyst", "Hidradenitis suppurativa", "Necrotising fasciitis", "Hernia or aneurysm (do not incise)"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painful, throbbing swelling that grows over days", node: "lump", presents: ["subcutaneous-lump"] },
      { text: "Fever, sweats and malaise", node: "systemic", presents: ["fever"] },
      { text: "Deep abscess: spiking fever, weight loss and symptoms of the organ involved", node: "systemic", presents: ["night-sweats"] },
    ],
    signs: [
      { text: "Warm, red, tender swelling, firm at first then fluctuant", node: "lump", presents: ["skin-lesion"] },
      { text: "Surrounding spreading erythema (cellulitis) or tender regional lymph nodes", node: "spread", presents: ["lymphadenopathy"] },
      { text: "Pointing or spontaneous discharge of pus", node: "track" },
      { text: "Pain out of proportion, dusky skin or crepitus: suspect necrotising infection", node: "spread" },
    ],
    labs: [
      { text: "Raised white cell count (neutrophils) and CRP", node: "markers" },
      { text: "Raised glucose or HbA1c in undiagnosed diabetes", node: "entry" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination, observations and capillary glucose",
        shows: {
          beginner: "A simple skin abscess is diagnosed by looking and feeling. A sugar check looks for diabetes.",
          student: "Fluctuance confirms pus. Observations screen for sepsis. Glucose identifies new or poorly controlled diabetes.",
        },
        node: "lump",
        claims: ["INF-ABS-020"],
      },
      { test: "FBC, CRP, renal function; blood cultures if febrile or systemically unwell", shows: "Size of the inflammatory response and whether bacteria have reached the blood.", node: "markers", claims: ["INF-ABS-020"] },
    ],
    confirmatory: [
      { test: "Ultrasound of the swelling", shows: "Separates a drainable collection from cellulitis alone when examination is uncertain, and shows depth and nearby vessels.", node: "markers", claims: ["INF-ABS-020"] },
      { test: "Pus swab or sample for microscopy, culture and sensitivities", shows: "The organism and its sensitivities, including MRSA; most useful in recurrent, severe or atypical cases.", node: "pus", claims: ["INF-ABS-001", "INF-ABS-020"] },
    ],
    definitive: [
      { test: "CT or MRI for suspected deep collections", shows: "A rim-enhancing collection, its source and a route for drainage. MRI is preferred for spine and brain.", node: "markers", claims: ["INF-ABS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess for sepsis and for necrotising infection; if either is present resuscitate, take cultures, give intravenous antibiotics and get urgent surgical review", claims: ["INF-ABS-020"] },
      { action: "Analgesia", claims: ["INF-ABS-020"] },
    ],
    firstLine: [
      { action: "Incision and drainage under local or general anaesthetic, breaking down loculi and sending pus for culture", detail: { beginner: "A small cut lets the pus out. This is the cure.", student: "Leave the wound open to heal by secondary intention. Very small boils may settle with warm compresses or discharge on their own." }, claims: ["INF-ABS-001", "INF-ABS-020"] },
      { action: "Add an antibiotic active against S. aureus (commonly flucloxacillin) if there is surrounding cellulitis, fever or systemic upset, immunocompromise or diabetes, or a site that is hard to drain; cover anaerobes near mucosal sites", claims: ["INF-ABS-001", "INF-ABS-020"] },
    ],
    definitive: [
      { action: "Deep collections: image-guided percutaneous drainage or surgery, with antibiotics guided by culture", claims: ["INF-ABS-020"] },
      { action: "Treat the cause: optimise diabetes, harm reduction for injecting, remove foreign material, look for an underlying fistula or organ source", claims: ["INF-ABS-020"] },
    ],
    escalation: [
      { action: "Not settling after drainage: re-examine and re-image for a residual collection, review culture results (MRSA, PVL S. aureus) and seek microbiology advice", claims: ["INF-ABS-020"] },
      { action: "Recurrent abscesses: check for diabetes, consider staphylococcal carriage and decolonisation, hidradenitis suppurativa and, for perianal disease, Crohn disease", claims: ["INF-ABS-001", "INF-ABS-020"] },
    ],
  },
  reasoning: [
    { answer: "Skin and mucosa keep bacteria out; neutrophils clear the few that get in and the tissue resolves." },
    { answer: "A large or protected bacterial load defeats clearance: neutrophils and bacteria die, tissue liquefies into pus, and the body walls it off." },
    { answer: "The walled cavity has no blood supply, so the host and antibiotics cannot sterilise it; pressure causes pain, and escape causes cellulitis, bacteraemia or a sinus." },
    { answer: "A hot, red, tender swelling that becomes fluctuant, with or without fever; deep abscesses give swinging fever and organ symptoms." },
    { answer: "Cellulitis without a collection, infected epidermoid cyst, hidradenitis suppurativa, necrotising fasciitis, and in the groin a hernia, lymph node or false aneurysm." },
    { answer: "Sepsis; pain out of proportion, dusky skin or crepitus; abscess on the face, hand, perineum or spine; an immunocompromised or diabetic patient; a pulsatile groin lump in someone who injects." },
    { answer: "Source control by drainage is the treatment; antibiotics are an adjunct for spread, systemic illness or vulnerable hosts; then treat whatever allowed it." },
    { answer: "Failure to settle means undrained pus, a resistant organism or an underlying cause; recurrence prompts a search for diabetes, carriage or a fistula." },
  ],
  twist: {
    change: "The same swelling is in the groin of a man who injects drugs, and it pulsates.",
    consequence: "This may be an infected false aneurysm of the femoral artery. Do not incise it: arrange urgent imaging and vascular surgical review, because opening it causes catastrophic bleeding.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why antibiotics alone usually fail to cure an established abscess.",
      prompt: "Think about what the wall does and what conditions are like inside.",
      keyPoints: ["Cavity is avascular, walled by fibrin and granulation tissue", "Poor antibiotic penetration", "Acidic, hypoxic pus with a high bacterial load reduces antibiotic activity", "Drainage removes the load and lets host defences work"],
      model: "The abscess cavity is walled off and has no blood supply, so drug delivered in the blood reaches the pus poorly. Inside, the low pH, low oxygen, protein binding and the sheer number of slowly dividing bacteria all reduce antibiotic effect. Drainage removes the bacterial load and necrotic material and lets perfused tissue and neutrophils finish the job.",
      rule: "Pus needs a way out.",
    },
    q2: {
      kind: "recognition",
      stem: "A man has a 3 cm red, hot, tender swelling on his thigh. Two days ago it was firm throughout; today the centre is soft and gives under the finger.",
      prompt: "What has happened, and what does it mean for treatment?",
      keyPoints: ["Firm induration was cellulitis or early inflammation", "Fluctuance means liquefaction into pus", "Now needs incision and drainage", "Antibiotics only as an adjunct if indicated"],
      model: "The inflamed tissue has liquefied into a collection of pus: an abscess. Fluctuance is the sign that there is something to drain, so the treatment is now incision and drainage rather than antibiotics alone.",
      answerLabel: "Abscess ready for drainage",
      rule: "Fluctuant means drainable.",
    },
    q3: {
      kind: "management",
      stem: "A healthy 25-year-old woman has a 3 cm fluctuant abscess on her forearm. There is a 1 cm rim of redness, she is afebrile and her observations are normal.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "Incision and drainage", why: "Correct. A simple fluctuant abscess is treated by drainage." },
        { text: "Oral flucloxacillin alone and review in a week", why: "Antibiotics penetrate a walled collection poorly; the pus stays.", errorType: "mechanism" },
        { text: "Intravenous antibiotics and admission", why: "She has no systemic features or spreading cellulitis.", errorType: "threshold" },
        { text: "Topical fusidic acid", why: "A topical agent cannot reach a deep collection.", errorType: "application" },
        { text: "CT of the forearm", why: "A superficial fluctuant abscess is a clinical diagnosis.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Source control is the treatment. Antibiotics are added for cellulitis, systemic illness, immunocompromise or sites that cannot be drained fully.",
      rule: "Simple abscess: drain it.",
    },
    q4: {
      kind: "investigation",
      stem: "A 68-year-old man had a perforated appendix removed ten days ago. He now has spiking evening fevers, hiccups and right shoulder-tip pain. His wound is clean. CRP and neutrophils are rising.",
      lead: "Which investigation is most likely to find the cause?",
      options: [
        { text: "CT of the abdomen and pelvis with contrast", why: "Correct. A swinging fever after contaminated surgery suggests a deep collection, here subphrenic." },
        { text: "Wound swab", why: "The wound is clean; the source is deep.", errorType: "reading" },
        { text: "Chest radiograph only", why: "May show a raised hemidiaphragm or effusion but does not define or locate a collection for drainage.", errorType: "sequencing" },
        { text: "Urine culture", why: "Does not explain shoulder-tip pain and hiccups from diaphragmatic irritation.", errorType: "discrimination" },
        { text: "Repeat CRP in 48 hours", why: "Delays the diagnosis of a drainable collection.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Diaphragmatic irritation (hiccups, referred shoulder-tip pain) with a swinging fever after peritoneal contamination points to a subphrenic abscess. Cross-sectional imaging locates it and guides drainage.",
      rule: "Swinging fever after surgery: find the collection.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 52-year-old woman with diabetes has a red, swollen thigh after a minor scratch. Over six hours the pain has become unbearable although the skin looks only mildly red, with a dusky patch and reduced sensation over it. Pulse 124, blood pressure 92/54 mmHg.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Necrotising fasciitis", why: "Correct. Pain out of proportion, dusky anaesthetic skin, rapid progression and shock." },
        { text: "Simple skin abscess", why: "An abscess is localised and fluctuant and does not cause shock within hours.", errorType: "discrimination" },
        { text: "Uncomplicated cellulitis", why: "Cellulitis is painful in proportion to its appearance and spreads more slowly.", errorType: "discrimination" },
        { text: "Deep vein thrombosis", why: "Does not cause dusky numb skin or septic shock.", errorType: "reading" },
        { text: "Erythema nodosum", why: "Tender shin nodules without systemic collapse.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Necrotising infection spreads along fascia beneath skin that looks deceptively normal. It needs resuscitation, broad intravenous antibiotics and immediate surgical debridement, not simple incision.",
      rule: "Pain beyond the signs: think necrotising.",
      safetyCritical: true,
    },
  },
  levels: {
    "Bacteria enter tissue: skin breach, blocked gland, injection, spread from an organ": { beginner: "Bacteria get into the tissue" },
    "Acute inflammation: neutrophils flood in": { beginner: "White blood cells rush in" },
    "Liquefactive necrosis forms pus": { beginner: "Dead cells and tissue turn to pus" },
    "A wall of fibrin and granulation tissue contains it": { beginner: "The body walls the pus off" },
    "Hot, red, tender, fluctuant swelling": { beginner: "A hot, sore lump with a soft centre" },
    "Fever, malaise; swinging fever with deep collections": { beginner: "Fever and feeling unwell" },
    "Raised neutrophils and CRP; collection on ultrasound or CT": { beginner: "Blood tests and a scan show it" },
    "Spread: cellulitis, bacteraemia, sepsis, seeding of distant sites": { beginner: "Infection can spread to skin or blood" },
    "Rupture, sinus or fistula; recurrence": { beginner: "It can burst, tunnel or come back" },
  },
  enquiry: {
    opening: "Surgeons have long taught that a drained abscess needs no antibiotic. That turns out to be nearly, but not quite, true.",
    questions: [
      {
        question: "If drainage removes the pus, do antibiotics afterwards add anything for a simple skin abscess?",
        status: "debated",
        answer: {
          beginner: "Letting the pus out cures most people. Adding antibiotic tablets seems to help a few more heal and may make another abscess less likely, but it also causes side effects, so doctors do not agree on giving them to everyone.",
          student: "Drainage alone cures most simple abscesses. Randomised trials of anti-staphylococcal antibiotics after drainage have reported a modest improvement in cure and fewer early recurrences, set against more adverse effects and antibiotic exposure. UK practice generally reserves them for cellulitis, systemic features and higher-risk patients.",
          advanced: "The trial populations had a high prevalence of community MRSA, which limits transfer to settings where methicillin-sensitive strains dominate. The plausible mechanism for benefit is treatment of the surrounding cellulitic rim and of skin carriage rather than of the cavity itself. The balance of benefit against resistance and harm at population level is unresolved.",
        },
        discriminate: "A trial in a low-MRSA population comparing drainage alone with drainage plus antibiotic, reporting cure, recurrence and adverse effects, would show whether the benefit transfers.",
        limits: "Existing trials excluded large abscesses, immunocompromised patients and those with systemic illness, who are the people most likely to be given antibiotics anyway.",
        claims: ["INF-ABS-010", "INF-ABS-020"],
      },
    ],
  },
  sources: [S.cksBoils, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-ABS-010", text: "Acute inflammation, neutrophil recruitment, liquefactive necrosis and pus formation; the abscess wall and why antibiotics penetrate and act poorly; usual organisms by site; clinical features of superficial and deep abscesses; routes of spread, sinus and fistula formation; risk factors; features of necrotising infection and of an infected false aneurysm; the debate about antibiotics after drainage. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-ABS-001", text: "CKS boils and carbuncles: mostly Staphylococcus aureus (including MRSA and PVL-producing strains). Urgent same-day incision and drainage for all carbuncles and large or fluctuant boils; small boils usually drain after moist heat (3 to 4 times a day). Consider admission for IV antibiotics if systemically unwell, cellulitis, a site where complications are serious (such as the face) or immunocompromise. Antibiotic (flucloxacillin first line; erythromycin or clarithromycin if penicillin-allergic) for cellulitis, fever, facial lesion, severe pain or comorbidity such as diabetes or immunosuppression. Recurrent: swab and treat for 7 days, mention suspected PVL on the form and discuss confirmed PVL with microbiology; swab the nose (and perineum, groin, axillae, umbilicus if extensive) for carriage; decolonise only after the acute infection has resolved; consider family and close contacts.", source: "nice-cks-boils-carbuncles-staphylococcal-carriage", locator: "Summary", review: "unreviewed" },
    { id: "INF-ABS-020", text: "Clinical diagnosis with sepsis assessment and glucose check; bloods and cultures when unwell; ultrasound when uncertain and cross-sectional imaging for deep collections; incision and drainage as primary treatment; adjunctive anti-staphylococcal antibiotics (commonly flucloxacillin) for cellulitis, systemic features, immunocompromise, diabetes or undrainable sites; image-guided drainage of deep collections; assessment of recurrence including MRSA, PVL S. aureus and decolonisation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
