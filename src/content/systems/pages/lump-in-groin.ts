import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Lump in groin (presentation). Fast-pass teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against NICE or other UK guidance.
 */
export const lumpInGroin: TopicPage = {
  slug: "lump-in-groin",
  vignette: {
    text:
      "A 74-year-old woman has a painful lump in her right groin that appeared yesterday and will not go back. She has vomited three times and has not opened her bowels or passed wind since. The lump is firm, tender, lies below and lateral to the pubic tubercle and has no cough impulse. Her abdomen is distended with tinkling bowel sounds.",
    question: "What is the lump, and what must happen first?",
    reveal:
      "An incarcerated femoral hernia causing small bowel obstruction, possibly strangulated. Bowel has entered the narrow, rigid femoral canal and become trapped. Keep her nil by mouth, give intravenous fluids and analgesia, pass a nasogastric tube, check bloods including lactate, and arrange emergency surgical repair the same day.",
  },
  summary: {
    beginner:
      "A lump in the groin is most often a hernia, where part of the gut or fatty tissue pushes through a weak spot in the belly wall. Other causes include swollen glands, a swollen vein, a bulging artery or an abscess. A hernia that becomes painful, hard and will not go back can cut off the blood supply to the bowel and is an emergency.",
    student:
      "Groin lump: inguinal hernia (most common; above and medial to the pubic tubercle, often reducible with a cough impulse), femoral hernia (below and lateral to the pubic tubercle, commoner in older women, high risk of strangulation), inguinal lymphadenopathy (drains the leg, perineum, anal canal below the dentate line and lower abdominal wall), saphena varix (soft, disappears lying down, cough thrill), femoral artery aneurysm (pulsatile and expansile), abscess, lipoma, undescended or ectopic testis, and psoas abscess. Examine standing and lying, find the pubic tubercle, check reducibility, cough impulse, pulsation, and examine the scrotum, lymph node drainage area and abdomen. Ultrasound when unclear. Painful, tender, irreducible lump with vomiting: emergency surgery.",
    advanced:
      "Indirect inguinal hernias pass through the deep ring lateral to the inferior epigastric vessels along a patent processus vaginalis; direct hernias bulge through the posterior wall medial to them, and the distinction is reliably made only at operation. The femoral canal's rigid borders (inguinal ligament, lacunar ligament, pectineal line) explain the high strangulation risk. A Richter hernia traps only part of the bowel wall, so it can strangulate without obstructing.",
  },
  normal: {
    beginner: "The groin has a tunnel in the belly wall (the inguinal canal), a gap beside the big leg vessels (the femoral canal), the main artery and vein to the leg, and lymph glands. Normally nothing bulges.",
    student:
      "The inguinal canal runs from the deep to the superficial ring above the inguinal ligament, carrying the spermatic cord or round ligament. The femoral canal lies medial to the femoral vein below the inguinal ligament. Superficial inguinal nodes drain the lower limb, perineum, external genitalia (not the testes) and anal canal below the dentate line.",
    advanced: "Testicular lymph drains to para-aortic nodes, following the gonadal vessels, so testicular cancer does not usually enlarge inguinal nodes unless the scrotal skin is involved.",
  },
  keyPoints: [
    "Find the pubic tubercle: inguinal hernias lie above and medial, femoral hernias below and lateral.",
    "Femoral hernias strangulate more often; refer all for repair.",
    "Tender, irreducible lump with vomiting or obstruction: emergency surgery.",
    "Pulsatile, expansile lump: femoral artery aneurysm; do not aspirate.",
    "Hard inguinal nodes: examine the leg, perineum, anal canal and genitalia for a primary.",
  ],
  mechanism: [
    {
      id: "normal",
      kind: "trigger",
      label: "Groin canals, vessels and nodes lie in the abdominal wall",
      why: {
        beginner: "The groin has natural weak spots and important vessels and glands.",
        student: "Inguinal canal, femoral canal, femoral vessels, long saphenous junction and superficial inguinal nodes.",
      },
      claims: ["GIP-LIG-010"],
    },
    {
      id: "inguinal",
      kind: "process",
      label: "Inguinal hernia through the canal",
      from: [{ id: "normal", verb: "is breached when raised pressure causes", type: "causes" }],
      why: {
        beginner: "Gut or fat pushes through the weak tunnel above the groin crease.",
        student: "Indirect (patent processus vaginalis, can reach the scrotum) or direct (weak posterior wall). Above and medial to the pubic tubercle; usually reducible with a cough impulse.",
      },
      claims: ["GIP-LIG-010"],
    },
    {
      id: "femoral",
      kind: "process",
      label: "Femoral hernia through the narrow femoral canal",
      from: [{ id: "normal", verb: "is breached lower when", type: "causes" }],
      predict: "Why does a femoral hernia trap bowel more often than an inguinal hernia?",
      why: {
        beginner: "Gut pushes through a small, stiff gap next to the leg vein, where it easily gets stuck.",
        student: "Below and lateral to the pubic tubercle; commoner in women; narrow rigid neck, so often irreducible and prone to strangulation.",
      },
      claims: ["GIP-LIG-010"],
    },
    {
      id: "nodes",
      kind: "process",
      label: "Inguinal lymph nodes enlarge",
      from: [{ id: "normal", verb: "swells when infection or cancer causes", type: "causes" }],
      why: {
        beginner: "Glands swell when fighting infection or when cancer spreads to them.",
        student: "Infection of the leg or genitalia, sexually transmitted infection, lymphoma, metastases from melanoma, squamous cancer of the vulva, penis or anal canal. Often several, no cough impulse.",
      },
      claims: ["GIP-LIG-010"],
    },
    {
      id: "vascular",
      kind: "process",
      label: "Saphena varix or femoral artery aneurysm",
      from: [{ id: "normal", verb: "dilates when vessel walls weaken, causing", type: "causes" }],
      why: {
        beginner: "A swollen vein or a bulging artery can form a lump.",
        student: "Saphena varix: soft, disappears lying down, cough thrill, with varicose veins. Femoral aneurysm: pulsatile and expansile; can follow arterial puncture (false aneurysm) or accompany aortic aneurysm.",
      },
      claims: ["GIP-LIG-010"],
    },
    {
      id: "lump",
      kind: "sign",
      label: "Lump: position, reducibility, cough impulse, pulsation",
      from: [
        { id: "inguinal", verb: "gives a reducible", type: "causes" },
        { id: "femoral", verb: "gives an often irreducible", type: "causes" },
        { id: "nodes", verb: "gives firm multiple", type: "causes" },
        { id: "vascular", verb: "gives a soft or pulsatile", type: "causes" },
      ],
      why: {
        beginner: "Where the lump sits and how it behaves tells you what it is.",
        student: "Relation to the pubic tubercle, reducibility, cough impulse, pulsation, transillumination, and whether you can get above it (scrotal swellings) separate the causes.",
      },
      claims: ["GIP-LIG-010"],
    },
    {
      id: "uss",
      kind: "lab",
      label: "Ultrasound confirms the contents",
      from: [{ id: "lump", verb: "is clarified by", type: "reveals" }],
      why: {
        beginner: "A scan shows whether the lump is bowel, a gland, a vein or an artery.",
        student: "Groin ultrasound with dynamic manoeuvres for occult hernias; duplex for vascular lumps; CT if obstruction is suspected; node biopsy if malignancy is suspected.",
      },
      claims: ["GIP-LIG-020"],
    },
    {
      id: "strangulation",
      kind: "complication",
      label: "Incarceration, obstruction and strangulation",
      from: [
        { id: "femoral", verb: "commonly leads to", type: "risk" },
        { id: "inguinal", verb: "less often leads to", type: "risk" },
      ],
      why: {
        beginner: "Trapped bowel can block and lose its blood supply, which can kill the bowel.",
        student: "Irreducible, tender, red lump; colicky pain, vomiting, distension, absolute constipation; fever, tachycardia and raised lactate suggest ischaemia. Emergency surgery.",
      },
      claims: ["GIP-LIG-010"],
    },
  ],
  mindMap: [
    { label: "Hernias", items: ["Indirect inguinal", "Direct inguinal", "Femoral"] },
    { label: "Lymph nodes", items: ["Reactive (leg or genital infection)", "Sexually transmitted infection", "Lymphoma", "Metastatic melanoma", "Anal, vulval or penile cancer"] },
    { label: "Vascular", items: ["Saphena varix", "Femoral artery aneurysm", "False aneurysm after puncture"] },
    { label: "Other", items: ["Abscess", "Lipoma", "Undescended or ectopic testis", "Hydrocele of the cord", "Psoas abscess"] },
    { label: "Red flags", items: ["Tender irreducible lump", "Vomiting and distension", "Pulsatile expansile lump", "Hard fixed nodes", "Weight loss and night sweats"] },
    { label: "Key tests", items: ["Examination standing and lying", "Groin ultrasound", "Duplex ultrasound", "CT if obstruction", "Node biopsy"] },
  ],
  presentation: {
    symptoms: [
      { text: "When it appeared, whether it goes back, pain, change with standing or straining", node: "lump", presents: ["subcutaneous-lump"], claims: ["GIP-LIG-010"] },
      { text: "Colicky abdominal pain, vomiting, no flatus or stool", node: "strangulation", presents: ["abdominal-pain", "vomiting", "abdominal-distension", "constipation-presentation"] },
      { text: "Leg or genital skin infection, genital ulcers or discharge", node: "nodes", presents: ["urethral-discharge-and-genital-ulcers-warts"] },
      { text: "Night sweats, weight loss, a changing mole", node: "nodes", presents: ["night-sweats", "weight-loss", "skin-lesion"] },
      { text: "Recent femoral arterial puncture (angiography)", node: "vascular" },
    ],
    signs: [
      { text: "Above and medial to the pubic tubercle, reducible, cough impulse", node: "inguinal" },
      { text: "Below and lateral to the pubic tubercle, often irreducible", node: "femoral" },
      { text: "Several firm or rubbery nodes, no cough impulse", node: "nodes", presents: ["lymphadenopathy"] },
      { text: "Soft lump that vanishes lying down with a cough thrill; or a pulsatile expansile lump", node: "vascular" },
      { text: "Tender, red, tense, irreducible lump with a distended abdomen", node: "strangulation" },
      { text: "Empty scrotum on the same side; can or cannot get above a scrotal swelling", node: "lump", presents: ["scrotal-testicular-pain-and-or-lump-swelling"] },
    ],
    labs: [
      { text: "Raised lactate and white cell count in strangulation", node: "strangulation" },
      { text: "Hernia, node, varix or aneurysm on ultrasound", node: "uss" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Examination standing and lying: relation to the pubic tubercle, reducibility, cough impulse, pulsation; examine the scrotum, abdomen, leg and perineum",
        shows: {
          beginner: "Most groin lumps can be identified by careful examination.",
          student: "Separates hernia, node, vascular lump and scrotal swelling, and finds the drainage source for nodes.",
        },
        node: "lump",
        claims: ["GIP-LIG-020"],
      },
      { test: "If painful and irreducible: full blood count, urea and electrolytes, lactate, venous gas", shows: "Dehydration, inflammation and bowel ischaemia.", node: "strangulation", claims: ["GIP-LIG-020"] },
    ],
    confirmatory: [
      { test: "Groin ultrasound (duplex for a suspected vascular lump)", shows: "Hernia and its contents, lymph node features, varix or aneurysm.", node: "uss", claims: ["GIP-LIG-020"] },
      { test: "CT abdomen and pelvis if obstruction is suspected", shows: "Obstructed bowel and the hernia as the cause.", node: "strangulation", claims: ["GIP-LIG-020"] },
    ],
    definitive: [
      { test: "Node biopsy (core or excision) for persistent or suspicious nodes", shows: "Lymphoma or metastatic cancer.", node: "nodes", claims: ["GIP-LIG-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Painful irreducible hernia or obstruction: nil by mouth, intravenous fluids, analgesia, nasogastric tube, emergency surgical referral for repair", claims: ["GIP-LIG-020"] },
    ],
    firstLine: [
      { action: "Femoral hernia: refer for repair promptly because of the strangulation risk", claims: ["GIP-LIG-020"] },
      { action: "Symptomatic inguinal hernia: refer for elective repair (mesh, open or laparoscopic); watchful waiting may suit a minimally symptomatic hernia", claims: ["GIP-LIG-020"] },
      { action: "Advise the patient to seek urgent help if the hernia becomes painful, tender or will not go back", claims: ["GIP-LIG-020"] },
    ],
    definitive: [
      { action: "Treat the cause of reactive nodes; refer suspected malignant nodes on an urgent cancer pathway; vascular referral for femoral aneurysm; drain an abscess", claims: ["GIP-LIG-001", "GIP-LIG-020"] },
    ],
    escalation: [
      { action: "Strangulated bowel: emergency laparotomy or bowel resection; critical care if septic", claims: ["GIP-LIG-020"] },
    ],
  },
  reasoning: [
    { answer: "The groin contains the inguinal and femoral canals, the femoral vessels and the superficial inguinal nodes." },
    { answer: "Contents herniate through a canal, nodes enlarge, or vessels dilate." },
    { answer: "Hernias can incarcerate, obstruct and strangulate; nodes may signal infection or cancer; aneurysms can rupture or thrombose." },
    { answer: "A lump whose position, reducibility, cough impulse and pulsation point to its origin." },
    { answer: "Inguinal hernia, lymphadenopathy, femoral hernia, saphena varix, femoral aneurysm, lipoma, abscess, undescended testis; strangulated hernia is the dangerous one." },
    { answer: "Tender irreducible lump, vomiting and distension, pulsatile expansile lump, hard fixed nodes with systemic symptoms." },
    { answer: "Recognise and operate on strangulation now; repair femoral and symptomatic inguinal hernias electively; investigate nodes for their source." },
    { answer: "Obstruction, signs of ischaemia, frailty, or features of malignancy change the urgency and the specialty." },
  ],
  twist: {
    change: "A 66-year-old man had coronary angiography through the right femoral artery two days ago and now has a tender, pulsatile groin lump with a bruit.",
    consequence: "A femoral false aneurysm. Confirm with duplex ultrasound and refer to vascular or interventional radiology; do not aspirate or incise.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why femoral hernias are more likely to strangulate than inguinal hernias.",
      prompt: "Think about the size and walls of the femoral canal.",
      keyPoints: ["Femoral canal is narrow", "Borders are rigid (inguinal and lacunar ligaments, pectineal line)", "Bowel becomes trapped", "Venous congestion then arterial compromise"],
      model: "The femoral canal has a small, rigid neck bounded by ligaments and bone. Bowel that enters it is easily trapped; swelling obstructs venous return, oedema increases and arterial supply is cut off, so the bowel becomes ischaemic.",
      rule: "Narrow rigid neck: high strangulation risk.",
    },
    q2: {
      kind: "recognition",
      stem: "An 80-year-old woman has a tender, irreducible lump below and lateral to the pubic tubercle, with vomiting and abdominal distension.",
      prompt: "What is the diagnosis and the next step?",
      keyPoints: ["Below and lateral to the pubic tubercle", "Irreducible and tender", "Bowel obstruction", "Emergency surgery"],
      model: "Incarcerated or strangulated femoral hernia with small bowel obstruction. Resuscitate and refer for emergency surgical repair.",
      answerLabel: "Strangulated femoral hernia",
      rule: "Tender irreducible groin lump with vomiting: theatre.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 60-year-old man with varicose veins has a soft groin lump that disappears when he lies down and has a thrill when he coughs.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Saphena varix", why: "Correct. Soft, disappears lying down, cough thrill, with varicose veins." },
        { text: "Femoral artery aneurysm", why: "Would be pulsatile and expansile.", errorType: "discrimination" },
        { text: "Inguinal lymphadenopathy", why: "Nodes do not vanish lying down.", errorType: "reading" },
        { text: "Strangulated hernia", why: "Would be tender and irreducible.", errorType: "discrimination" },
        { text: "Lipoma", why: "Does not change with posture or have a thrill.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "A dilated saphenofemoral junction fills on standing and transmits a fluid thrill on coughing.",
      rule: "Soft, vanishes lying, thrill: saphena varix.",
    },
    q4: {
      kind: "investigation",
      stem: "A 45-year-old has groin pain on lifting but no lump on examination.",
      lead: "Which test is most useful?",
      options: [
        { text: "Dynamic groin ultrasound", why: "Correct. Can show an occult hernia during straining." },
        { text: "Plain abdominal X-ray", why: "Does not show a hernia sac.", errorType: "knowledge" },
        { text: "Lymph node biopsy", why: "No node is present.", errorType: "application" },
        { text: "Colonoscopy", why: "Not relevant to a groin hernia.", errorType: "knowledge" },
        { text: "Immediate surgical exploration", why: "Image first when examination is normal.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Ultrasound with Valsalva can demonstrate an occult hernia.",
      rule: "Suspected hernia, no lump: ultrasound.",
    },
    q5: {
      kind: "management",
      stem: "A 70-year-old woman has a painless, reducible lump below and lateral to the pubic tubercle found on routine examination.",
      lead: "What is the best management?",
      options: [
        { text: "Refer for prompt surgical repair", why: "Correct. Femoral hernias carry a high risk of strangulation." },
        { text: "Watchful waiting", why: "Reserved for selected minimally symptomatic inguinal hernias.", errorType: "discrimination" },
        { text: "A truss", why: "Not a treatment for femoral hernia.", errorType: "knowledge" },
        { text: "Emergency laparotomy tonight", why: "It is reducible and painless: urgent elective repair, not emergency.", errorType: "threshold" },
        { text: "Repeat examination in 6 months", why: "Delays repair of a high-risk hernia.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "All femoral hernias are referred for repair because of their strangulation risk.",
      rule: "Femoral hernia: always repair.",
    },
  },
  levels: {
    "Groin canals, vessels and nodes lie in the abdominal wall": { beginner: "The groin's tunnels, vessels and glands" },
    "Inguinal hernia through the canal": { beginner: "Gut pushes through the groin tunnel" },
    "Femoral hernia through the narrow femoral canal": { beginner: "Gut pushes through a small gap by the leg vein" },
    "Inguinal lymph nodes enlarge": { beginner: "Swollen glands" },
    "Saphena varix or femoral artery aneurysm": { beginner: "Swollen vein or bulging artery" },
    "Lump: position, reducibility, cough impulse, pulsation": { beginner: "Where the lump is and how it behaves" },
    "Ultrasound confirms the contents": { beginner: "A scan shows what it is" },
    "Incarceration, obstruction and strangulation": { beginner: "Trapped bowel loses its blood supply" },
  },
  enquiry: {
    opening: "Inguinal hernias are many times commoner in men, yet femoral hernias are relatively commoner in women.",
    questions: [
      {
        question: "Why do men get inguinal hernias so much more often than women?",
        status: "established",
        answer: {
          beginner: "Before birth, the testes travel through the groin tunnel and leave it wider and weaker in men.",
          student: "Testicular descent drags the processus vaginalis through the inguinal canal; failure of it to close gives a ready-made sac for an indirect hernia, and the canal is wider in men to carry the spermatic cord.",
          advanced: "Collagen metabolism, smoking, raised intra-abdominal pressure and family history also contribute; the wider female pelvis is thought to explain the relative frequency of femoral hernias in women.",
        },
        discriminate: "Compare the rate of patent processus vaginalis and hernia in boys and girls followed from birth.",
        limits: "Many people with a patent processus never develop a hernia, so it is necessary but not sufficient.",
        claims: ["GIP-LIG-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-LIG-010", text: "Anatomy of the inguinal and femoral canals and superficial inguinal lymph drainage; indirect and direct inguinal hernias; femoral hernia and its strangulation risk; inguinal lymphadenopathy causes; saphena varix and femoral (including false) aneurysm; examination features (pubic tubercle, reducibility, cough impulse, pulsation); incarceration, obstruction and strangulation; why inguinal hernias are commoner in men. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-LIG-001", text: "NICE NG12 (read 2026-12-19): consider a very urgent full blood count for leukaemia in adults with generalised lymphadenopathy, pallor, persistent fatigue, unexplained fever, infection, bruising, bleeding, petechiae or hepatosplenomegaly (offer it in children and young people). Consider a suspected cancer pathway referral for non-Hodgkin or Hodgkin lymphoma in adults with unexplained lymphadenopathy (or splenomegaly for non-Hodgkin), taking account of fever, night sweats, breathlessness, pruritus or weight loss; in children and young people consider a very urgent referral (within 48 hours). Children with unexplained petechiae or hepatosplenomegaly need immediate assessment for leukaemia.", source: "nice-ng12", locator: "Recommendations 1.10.1 to 1.10.8", review: "unreviewed" },
    { id: "GIP-LIG-020", text: "Examination standing and lying with scrotal, abdominal and drainage-area examination; bloods and lactate if painful and irreducible; groin ultrasound and duplex; CT for obstruction; node biopsy; emergency resuscitation and surgical repair for strangulation or obstruction; prompt repair of femoral hernias; elective repair or watchful waiting for inguinal hernias; safety-netting; urgent cancer referral for suspicious nodes; vascular referral for aneurysm. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
