import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Erythema nodosum. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management not yet checked against UK guidance.
 */
export const erythemaNodosum: TopicPage = {
  slug: "erythema-nodosum",
  vignette: {
    text:
      "A 27-year-old woman has had a week of painful red lumps on the front of both shins. They are warm, raised and very tender, and the older ones are turning a bruise-like purple. Her ankles ache and she has felt feverish. Three weeks ago she had a bad sore throat. She started a combined oral contraceptive pill two months ago.",
    question: "The lumps are in the legs, but where should you look for the cause?",
    reveal:
      "Erythema nodosum. The nodules are an immune reaction in the fat under the skin, set off by something elsewhere in the body: here most likely the streptococcal sore throat, possibly the pill. The skin settles by itself over weeks without scarring. The real task is to look for the trigger (infection, sarcoidosis, inflammatory bowel disease, tuberculosis, medicines, pregnancy) and to give rest, leg elevation and simple pain relief.",
  },
  summary: {
    beginner:
      "Erythema nodosum is a crop of sore red lumps, usually on the shins. It is not a skin infection. It is the body's immune system reacting in the fat under the skin to a trigger somewhere else, such as a throat infection, a medicine or a bowel or lung condition. The lumps fade like bruises over a few weeks and leave no scars. Doctors look for the trigger and treat the pain.",
    student:
      "Erythema nodosum (EN) is an acute septal panniculitis (inflammation of subcutaneous fat) presenting as tender, warm, erythematous nodules, classically on both shins, often with fever, malaise and arthralgia. It is a reaction pattern, not a diagnosis in itself: causes include streptococcal infection, sarcoidosis, inflammatory bowel disease (IBD), tuberculosis (TB), medicines (combined oral contraceptive, sulfonamides, penicillins), pregnancy and, rarely, malignancy; many cases are idiopathic. Lesions bruise as they fade and heal without ulceration or scarring over weeks. Work-up looks for the cause (throat swab or anti-streptolysin O titre, chest X-ray, inflammatory markers, pregnancy test where relevant). Treatment is of the cause plus rest, elevation and non-steroidal anti-inflammatory drugs (NSAIDs).",
    advanced:
      "EN is thought to be a delayed-type hypersensitivity response to a range of antigens, localised to the fibrous septa of subcutaneous fat, with no true vasculitis. Why the shins are favoured is not established. The combination of EN, bilateral hilar lymphadenopathy and ankle arthritis (Lofgren syndrome) is an acute form of sarcoidosis with a good prognosis. Nodules that ulcerate, scar, sit on the calves or persist should prompt biopsy for other panniculitides and vasculitis. NSAIDs can flare IBD, so analgesic choice depends on the cause.",
  },
  normal: {
    beginner: "Under the skin is a cushioning layer of fat, divided into small lobes by thin walls that carry blood vessels.",
    student:
      "The subcutis is made of fat lobules separated by fibrous septa carrying vessels and nerves. It insulates, cushions and stores energy. Inflammation here (panniculitis) is felt as deep, tender nodules rather than a surface rash.",
    advanced: "Panniculitis is classified histologically as mostly septal or mostly lobular, with or without vasculitis; EN is the prototype septal panniculitis without vasculitis.",
  },
  keyPoints: [
    "Tender red nodules on both shins that bruise as they fade and never ulcerate or scar.",
    "A reaction pattern: always look for the cause (streptococcus, sarcoidosis, IBD, TB, medicines, pregnancy).",
    "Chest X-ray matters: bilateral hilar lymphadenopathy points to sarcoidosis or TB.",
    "Self-limiting over weeks; rest, elevation and simple analgesia.",
    "Ulceration, scarring or persistence is not typical: reconsider the diagnosis and biopsy.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Infection, sarcoidosis, IBD, medicines or pregnancy",
      why: {
        beginner: "Something elsewhere in the body, such as a throat infection or a new medicine, sets the immune system off.",
        student: "Streptococcal pharyngitis, sarcoidosis, IBD, TB, medicines (combined pill, sulfonamides, penicillins), pregnancy, rarely lymphoma. Often no cause is found.",
      },
      claims: ["SK-EN-010"],
    },
    {
      id: "hypersens",
      kind: "process",
      label: "Delayed hypersensitivity reaction",
      from: [{ id: "trigger", verb: "provokes", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The immune system overreacts to the trigger, and the reaction settles in the legs rather than where the trigger is.",
        student: "Thought to be a delayed-type hypersensitivity response to varied antigens; the exact immunology and the reason for the pretibial site are not established.",
      },
      claims: ["SK-EN-010"],
    },
    {
      id: "pannic",
      kind: "process",
      label: "Septal panniculitis without vasculitis",
      from: [{ id: "hypersens", verb: "localises to subcutaneous fat as", type: "causes" }],
      predict: "The inflammation is deep in the fat, not in the epidermis. What will the lesion look and feel like, and will it scale or blister?",
      why: {
        beginner: "The walls between the fat lobes under the skin become inflamed and swollen.",
        student: "Inflammatory cells fill the septa between fat lobules. The epidermis is spared, so there is no scale, blistering or ulceration.",
      },
      claims: ["SK-EN-010"],
    },
    {
      id: "nodules",
      kind: "sign",
      label: "Tender red nodules on the shins",
      from: [{ id: "pannic", verb: "is felt and seen as", type: "causes" }],
      why: {
        beginner: "Deep swelling pushes the skin up into warm, sore, red lumps that are easier to feel than to see.",
        student: "Bilateral, ill-defined, warm, tender nodules a few centimetres across, usually pretibial; sometimes thighs and forearms.",
      },
      claims: ["SK-EN-010"],
    },
    {
      id: "systemic",
      kind: "symptom",
      label: "Fever, malaise and joint pain",
      from: [{ id: "hypersens", verb: "also causes", type: "causes" }],
      why: {
        beginner: "The same immune reaction makes the person feel unwell and makes the joints ache, especially the ankles.",
        student: "Systemic cytokine release gives fever and malaise; arthralgia, mostly of ankles and knees, may precede or outlast the nodules.",
      },
      claims: ["SK-EN-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Raised inflammatory markers; tests point to the cause",
      from: [{ id: "hypersens", verb: "is reflected in", type: "reveals" }],
      why: {
        beginner: "Blood tests show inflammation, and a chest X-ray or throat swab may show what started it.",
        student: "Raised C-reactive protein (CRP) and erythrocyte sedimentation rate (ESR). Raised anti-streptolysin O titre after streptococcal infection; bilateral hilar lymphadenopathy on chest X-ray in sarcoidosis.",
      },
      claims: ["SK-EN-010"],
    },
    {
      id: "bruise",
      kind: "sign",
      label: "Bruise-like fading without scars",
      from: [{ id: "nodules", verb: "over weeks resolve with", type: "causes" }],
      why: {
        beginner: "As the lumps settle they go purple, then yellow-green like a bruise, and the skin returns to normal.",
        student: "Lesions flatten and pass through bruise-like colour changes over a few weeks. Fat lobules are not destroyed, so there is no atrophy or scarring.",
      },
      claims: ["SK-EN-010"],
    },
    {
      id: "missed",
      kind: "complication",
      label: "Missed underlying disease or recurrence",
      from: [{ id: "trigger", verb: "if not looked for leads to", type: "risk" }],
      why: {
        beginner: "The lumps are harmless, but the condition behind them may not be, and the lumps can come back if it is not dealt with.",
        student: "The harm in EN is failing to find sarcoidosis, TB, IBD or malignancy. Recurrent or chronic EN suggests a persisting trigger.",
      },
      claims: ["SK-EN-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Idiopathic", "Streptococcal infection", "Sarcoidosis", "Inflammatory bowel disease", "Tuberculosis", "Medicines", "Pregnancy", "Malignancy (rare)"] },
    { label: "Medicines", items: ["Combined oral contraceptive", "Sulfonamides", "Penicillins"] },
    { label: "Features", items: ["Tender shin nodules", "Bilateral", "Fever and arthralgia", "Bruise-like fading", "No ulcer, no scar"] },
    { label: "Look-alikes", items: ["Cellulitis", "Superficial thrombophlebitis", "Insect bites", "Other panniculitis", "Vasculitis"] },
    { label: "Treatment", items: ["Treat the cause", "Rest and elevation", "NSAIDs", "Support stockings"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painful red lumps on the shins appearing over days", node: "nodules", presents: ["skin-rash-acute-and-chronic", "subcutaneous-lump"], claims: ["SK-EN-010"] },
      { text: "Fever, tiredness and feeling generally unwell", node: "systemic", presents: ["fever"] },
      { text: "Aching ankles and knees", node: "systemic", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "Symptoms of the trigger: sore throat, cough, diarrhoea, new medicine", node: "trigger" },
    ],
    signs: [
      { text: "Bilateral warm, tender, ill-defined erythematous nodules, usually pretibial", node: "nodules", presents: ["skin-lesion"] },
      { text: "Older lesions flat and bruise-coloured; no ulceration or scarring", node: "bruise" },
      { text: "Signs of the cause: tonsillar exudate, lymphadenopathy, abdominal tenderness", node: "trigger" },
    ],
    labs: [
      { text: "Raised CRP and ESR", node: "tests" },
      { text: "Chest X-ray: bilateral hilar lymphadenopathy suggests sarcoidosis (or TB)", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis with a history aimed at the cause",
        shows: {
          beginner: "The look and feel of the lumps is usually enough. The questions are about recent infections, medicines, pregnancy, bowel and chest symptoms.",
          student: "The diagnosis is clinical. Ask about sore throat, medicines, pregnancy, bowel symptoms, cough, weight loss, night sweats and TB exposure.",
        },
        node: "nodules",
        claims: ["SK-EN-020"],
      },
      { test: "Full blood count, CRP and ESR; pregnancy test where relevant", shows: "Confirms inflammation and screens for an underlying cause.", node: "tests", claims: ["SK-EN-020"] },
    ],
    confirmatory: [
      { test: "Throat swab or anti-streptolysin O titre", shows: "Evidence of recent streptococcal infection.", node: "trigger", claims: ["SK-EN-020"] },
      { test: "Chest X-ray", shows: "Bilateral hilar lymphadenopathy in sarcoidosis; changes of TB.", node: "tests", claims: ["SK-EN-020"] },
      { test: "Directed tests by history: stool tests and faecal calprotectin, TB testing", shows: "Looks for IBD, enteric infection or TB when the history suggests them.", node: "trigger", claims: ["SK-EN-020"] },
    ],
    definitive: [
      { test: "Deep incisional skin biopsy including fat (atypical cases only)", shows: "Septal panniculitis without vasculitis. Reserved for atypical site, ulceration, scarring or persistence.", node: "pannic", claims: ["SK-EN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Reassure that the skin lesions are self-limiting and non-scarring; rest and elevate the legs", claims: ["SK-EN-020"] },
    ],
    firstLine: [
      { action: "Identify and treat the cause: treat infection, stop a causative medicine where possible", claims: ["SK-EN-020"] },
      { action: "Simple analgesia or an NSAID for pain (avoid NSAIDs if IBD is suspected); support stockings or bandages", claims: ["SK-EN-020"] },
    ],
    definitive: [
      { action: "Refer for the underlying condition where found (respiratory for sarcoidosis or TB, gastroenterology for IBD)", claims: ["SK-EN-020"] },
    ],
    escalation: [
      { action: "Persistent, recurrent or atypical disease: dermatology review and biopsy; specialist options include oral corticosteroids once infection (especially TB) has been excluded", claims: ["SK-EN-020"] },
    ],
  },
  reasoning: [
    { answer: "Subcutaneous fat sits in lobules separated by fibrous septa that carry vessels; it cushions and insulates." },
    { answer: "An immune reaction to a trigger elsewhere inflames the septa of the fat, mostly over the shins." },
    { answer: "Deep tender nodules with fever and joint pain; they resolve without scarring, but the trigger may be a serious disease." },
    { answer: "Crops of painful red lumps on both shins in a young adult, often a woman, fading like bruises over weeks." },
    { answer: "Cellulitis (usually one leg, spreading), superficial thrombophlebitis, insect bites, vasculitis and other forms of panniculitis." },
    { answer: "Weight loss, night sweats, cough or haemoptysis (TB, lymphoma, sarcoidosis), bloody diarrhoea (IBD), or lesions that ulcerate." },
    { answer: "Find and treat the cause; support the patient with rest, elevation and analgesia while the skin settles by itself." },
    { answer: "Suspected IBD changes the analgesic (avoid NSAIDs); atypical or persistent lesions need biopsy; steroids wait until infection is excluded." },
  ],
  twist: {
    change: "The same woman has no sore throat history, but her chest X-ray shows bilateral hilar lymphadenopathy and both ankles are swollen.",
    consequence: "This triad (erythema nodosum, bilateral hilar lymphadenopathy, ankle arthritis) is Lofgren syndrome, an acute presentation of sarcoidosis. It usually resolves, but she needs respiratory follow-up rather than a search for streptococcus.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why erythema nodosum produces deep tender nodules that heal without scarring, rather than a scaly or blistering rash.",
      prompt: "Which layer is inflamed, and what is spared?",
      keyPoints: ["Reaction to a trigger elsewhere", "Inflammation of the septa of subcutaneous fat", "Epidermis spared: no scale or blisters", "No vasculitis or fat destruction, so no ulcer or scar"],
      model: "Erythema nodosum is a hypersensitivity reaction that localises to the fibrous septa of the subcutaneous fat. Because the inflammation is deep, the lesion is a tender nodule felt under intact skin; the epidermis is not involved, so there is no scale or blistering. There is no vasculitis and the fat lobules are not destroyed, so the nodules fade like bruises and leave no ulcer or scar.",
      rule: "Deep, septal, non-destructive: nodules that bruise and vanish.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old woman has tender red nodules on both shins, ankle pain and a dry cough. Chest X-ray shows bilateral hilar lymphadenopathy.",
      prompt: "What is the underlying diagnosis?",
      keyPoints: ["Erythema nodosum", "Bilateral hilar lymphadenopathy", "Ankle arthritis", "Acute sarcoidosis (Lofgren syndrome)"],
      model: "Acute sarcoidosis presenting as Lofgren syndrome: erythema nodosum, bilateral hilar lymphadenopathy and ankle arthritis. TB must still be considered for hilar nodes.",
      answerLabel: "Sarcoidosis",
      rule: "Shin nodules plus hilar nodes: think sarcoidosis.",
    },
    q3: {
      kind: "investigation",
      stem: "A 25-year-old man has typical erythema nodosum. He has no sore throat, takes no medicines and has had a cough and night sweats for six weeks.",
      lead: "Which investigation is most important next?",
      options: [
        { text: "Chest X-ray", why: "Correct. Cough and night sweats with erythema nodosum raise TB and sarcoidosis; the chest X-ray looks for both." },
        { text: "Skin biopsy of a nodule", why: "The skin diagnosis is already clinical; biopsy does not find the cause.", errorType: "sequencing" },
        { text: "Skin swab for culture", why: "The nodules are not infected; the skin surface is intact.", errorType: "mechanism" },
        { text: "Venous duplex ultrasound of both legs", why: "Bilateral tender nodules are not the picture of deep vein thrombosis.", errorType: "discrimination" },
        { text: "Patch testing", why: "Patch testing is for contact allergic dermatitis, a different mechanism.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Erythema nodosum is a sign of something else. Respiratory and constitutional symptoms direct the search to the chest.",
      rule: "Treat the nodules as a clue, then follow the history.",
    },
    q4: {
      kind: "management",
      stem: "A 22-year-old woman has erythema nodosum two weeks after a sore throat. She is otherwise well, is not pregnant, and her chest X-ray is normal.",
      lead: "What is the most appropriate management of the skin lesions?",
      options: [
        { text: "Rest, leg elevation and an NSAID, with reassurance that they resolve", why: "Correct. The lesions are self-limiting; treatment is supportive." },
        { text: "Oral flucloxacillin for two weeks", why: "This treats cellulitis; the nodules are sterile inflammation.", errorType: "discrimination" },
        { text: "Potent topical corticosteroid under occlusion", why: "The inflammation is in the fat, too deep for topical treatment to help.", errorType: "mechanism" },
        { text: "Incision and drainage of the largest nodules", why: "They are not abscesses and contain no pus.", errorType: "knowledge" },
        { text: "Immediate high-dose oral prednisolone", why: "Not first line, and steroids should wait until infection has been excluded.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Most cases settle over weeks with supportive care once the trigger has been addressed.",
      rule: "Support the legs, treat the trigger.",
    },
    q5: {
      kind: "discrimination",
      stem: "A woman with painful red lumps on her legs is being assessed.",
      lead: "Which feature would make erythema nodosum unlikely and prompt a biopsy?",
      options: [
        { text: "Lesions that ulcerate and heal with scars", why: "Correct. Erythema nodosum does not ulcerate or scar; this suggests vasculitis or another panniculitis." },
        { text: "Both shins affected", why: "Bilateral pretibial lesions are typical.", errorType: "discrimination" },
        { text: "Bruise-like colour as lesions fade", why: "This is the expected course.", errorType: "knowledge" },
        { text: "Aching ankles", why: "Arthralgia commonly accompanies it.", errorType: "knowledge" },
        { text: "A raised ESR", why: "Inflammatory markers are usually raised.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Ulceration, scarring, calf predominance and persistence are atypical and need histology.",
      rule: "If it ulcerates or scars, it is not erythema nodosum.",
    },
  },
  levels: {
    "Infection, sarcoidosis, IBD, medicines or pregnancy": { beginner: "A trigger elsewhere in the body" },
    "Delayed hypersensitivity reaction": { beginner: "The immune system overreacts" },
    "Septal panniculitis without vasculitis": { beginner: "The fat under the skin becomes inflamed" },
    "Tender red nodules on the shins": { beginner: "Sore red lumps on the shins" },
    "Fever, malaise and joint pain": { beginner: "Feeling feverish, tired and achy" },
    "Raised inflammatory markers; tests point to the cause": { beginner: "Tests show inflammation and hint at the trigger" },
    "Bruise-like fading without scars": { beginner: "Lumps fade like bruises" },
    "Missed underlying disease or recurrence": { beginner: "The hidden cause can be missed" },
  },
  enquiry: {
    opening: "Triggers as different as a sore throat, a contraceptive pill and sarcoidosis produce the same lumps in the same place.",
    questions: [
      {
        question: "Why do such different triggers all cause nodules on the shins?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows for certain. The skin over the shins seems to be a place where this kind of immune reaction settles easily, but the reason has not been proved.",
          student: "Erythema nodosum is regarded as a common final reaction pattern of the subcutaneous septa to many antigens. Suggested reasons for the pretibial site include local features of blood flow, venous pressure and lymphatic drainage in the lower leg, but none is established.",
          advanced: "The delayed hypersensitivity model is inferred mainly from histology and clinical associations rather than from a defined antigen-specific mechanism. Site preference is explained by hypothesis only (gravitational venous stasis, a relatively sparse lymphatic network, mechanical exposure), and these have not been tested in a way that separates them.",
        },
        discriminate: "If gravity and venous pressure matter, lesions should be fewer in people on bed rest and should favour dependent sites in those who are not ambulant.",
        limits: "The condition is self-limiting and rarely biopsied, so mechanistic studies are few and small.",
        claims: ["SK-EN-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-EN-010", text: "Erythema nodosum as a septal panniculitis without vasculitis, thought to be a delayed hypersensitivity reaction; its causes (streptococcal infection, sarcoidosis, inflammatory bowel disease, tuberculosis, medicines, pregnancy, malignancy, idiopathic); clinical features, bruise-like resolution without scarring, Lofgren syndrome and the differential diagnosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-EN-020", text: "Clinical diagnosis; work-up for the cause with blood count, inflammatory markers, throat swab or anti-streptolysin O titre, chest X-ray and directed tests; biopsy only for atypical cases; management by treating the cause, rest, elevation, analgesia or NSAIDs (avoided in suspected inflammatory bowel disease), support stockings, and specialist treatment including corticosteroids only after infection is excluded. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
