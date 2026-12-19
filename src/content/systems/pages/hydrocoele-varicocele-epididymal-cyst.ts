import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hydrocoele, varicocele and epididymal cyst: the benign scrotal swellings. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against NICE.
 */
export const hydrocoeleVaricoceleEpididymalCyst: TopicPage = {
  slug: "hydrocoele-varicocele-epididymal-cyst",
  vignette: {
    text:
      "A 34-year-old man has noticed a dragging ache and a soft swelling in the left side of his scrotum that is more obvious at the end of a day on his feet. Standing, the swelling above the testis feels like a bag of worms and enlarges when he coughs. When he lies down it empties away. Both testes feel smooth and normal, though the left is a little smaller. He and his partner have been trying to conceive for a year.",
    question: "Why is this swelling nearly always on the left, and why does it disappear when he lies flat?",
    reveal:
      "A varicocele: dilated veins of the pampiniform plexus. The left testicular vein is long and joins the left renal vein at a right angle, so its valves fail more readily and blood pools when he stands. Lying down removes the column of pressure and the veins drain. Confirm with ultrasound, arrange semen analysis given the difficulty conceiving, and refer to urology to discuss embolisation or ligation. A varicocele that does not drain on lying down needs imaging of the kidneys.",
  },
  summary: {
    beginner:
      "Three harmless things commonly cause a lump or swelling in the scrotum. A hydrocoele is a bag of clear fluid around the testicle. A varicocele is a cluster of swollen veins above the testicle, like varicose veins. An epididymal cyst is a small fluid-filled lump in the coiled tube behind the testicle. None is cancer, but each must be told apart from a lump in the testicle itself, which could be.",
    student:
      "Hydrocoele: fluid within the tunica vaginalis; the swelling surrounds the testis so the testis is hard to feel, it transilluminates and you can get above it. In infants it is from a patent processus vaginalis and usually resolves; in adults it is primary or secondary to tumour, infection, torsion or trauma. Varicocele: dilated pampiniform plexus, mostly left-sided, a 'bag of worms' on standing that drains on lying, associated with subfertility. Epididymal cyst: smooth, fluctuant, transilluminating lump felt separate from and usually above and behind the testis. Ultrasound confirms the diagnosis and shows the testis is normal. Most need reassurance only; surgery or embolisation is for symptoms, size or (varicocele) subfertility or testicular growth arrest.",
    advanced:
      "The examination questions that sort scrotal lumps (can I get above it, is it separate from the testis, does it transilluminate, is it tender) localise the swelling to an anatomical layer, but they do not exclude a tumour beneath a hydrocoele. A new hydrocoele in a young adult, a right-sided or non-reducing varicocele, and any lump within the body of the testis override the benign pattern. Whether repairing a varicocele improves live birth rates remains uncertain.",
  },
  normal: {
    beginner: "Each testicle sits in a thin slippery bag, with a coiled tube behind it that stores sperm and a cord above it that carries its blood vessels.",
    student:
      "The testis descends through the inguinal canal taking a pouch of peritoneum, the processus vaginalis, which closes off to leave the tunica vaginalis around the testis. The epididymis lies posterolaterally. The pampiniform plexus drains to the testicular vein: the right joins the inferior vena cava obliquely; the left joins the left renal vein at a right angle.",
    advanced: "The pampiniform plexus acts as a countercurrent heat exchanger that keeps the testis cooler than core temperature, which spermatogenesis requires. The tunica vaginalis secretes and reabsorbs a thin film of fluid.",
  },
  keyPoints: [
    "Lump separate from the testis and transilluminates: epididymal cyst. Testis within the swelling and transilluminates: hydrocoele.",
    "Bag of worms on standing that drains on lying down: varicocele.",
    "Cannot get above the swelling: inguinoscrotal hernia.",
    "A lump in the body of the testis is cancer until proven otherwise: urgent ultrasound and referral.",
    "New hydrocoele in a young man, or a varicocele that is right-sided, sudden or does not drain: look for an underlying tumour.",
  ],
  mechanism: [
    {
      id: "layers",
      kind: "trigger",
      label: "A swelling arises outside the testis itself",
      why: {
        beginner: "The lump comes from the bag around the testicle, the veins above it or the tube behind it, not the testicle.",
        student: "Extratesticular swellings arise from the tunica vaginalis, the pampiniform plexus or the epididymis. Extratesticular lumps are nearly always benign; intratesticular lumps are usually malignant.",
      },
      claims: ["MH-SCR-010"],
    },
    {
      id: "hydro",
      kind: "process",
      label: "Hydrocoele: fluid in the tunica vaginalis",
      from: [{ id: "layers", verb: "in the sac around the testis gives", type: "causes" }],
      why: {
        beginner: "In babies a channel from the tummy stays open and lets fluid down. In adults the sac makes more fluid than it absorbs.",
        student: "Communicating (infant): patent processus vaginalis lets peritoneal fluid track down. Non-communicating (adult): imbalance of secretion and absorption, either primary or secondary to tumour, epididymo-orchitis, torsion or trauma.",
      },
      claims: ["MH-SCR-010"],
    },
    {
      id: "hydroSign",
      kind: "sign",
      label: "Transilluminating swelling enclosing the testis",
      from: [{ id: "hydro", verb: "is found as", type: "causes" }],
      why: "Clear fluid surrounds the testis, so the testis is not felt separately, light shines through, and the examining fingers can get above it at the neck of the scrotum.",
      claims: ["MH-SCR-010"],
    },
    {
      id: "vari",
      kind: "process",
      label: "Varicocele: dilated pampiniform plexus",
      from: [{ id: "layers", verb: "in the veins of the cord gives", type: "causes" }],
      predict: "The left testicular vein joins the renal vein at a right angle; the right joins the vena cava obliquely. Which side fails?",
      why: {
        beginner: "The valves in the vein fail, so blood falls back and pools when standing, like varicose veins in the leg.",
        student: "Valve incompetence and the long, perpendicular course of the left testicular vein into the left renal vein make the left side by far the commoner. Obstruction of the renal vein (for example by renal tumour) can cause a secondary varicocele.",
      },
      claims: ["MH-SCR-010"],
    },
    {
      id: "variSign",
      kind: "sign",
      label: "Bag of worms that drains on lying down",
      from: [{ id: "vari", verb: "is found as", type: "causes" }],
      why: "Gravity fills the veins on standing and with a Valsalva manoeuvre; lying flat empties a primary varicocele. It does not transilluminate.",
      claims: ["MH-SCR-010"],
    },
    {
      id: "cyst",
      kind: "process",
      label: "Epididymal cyst: fluid-filled cyst of the epididymis",
      from: [{ id: "layers", verb: "in the epididymis gives", type: "causes" }],
      why: {
        beginner: "A small bubble of fluid forms in the coiled tube behind the testicle. It can be felt as a separate smooth lump.",
        student: "Usually in the head of the epididymis, often multiple and bilateral, common in middle age. It is smooth, fluctuant, transilluminates and is separate from the testis. A spermatocele is the same clinically but contains sperm.",
      },
      claims: ["MH-SCR-010"],
    },
    {
      id: "uss",
      kind: "lab",
      label: "Ultrasound shows the lump and a normal testis",
      from: [
        { id: "hydro", verb: "is confirmed by", type: "reveals" },
        { id: "vari", verb: "is confirmed by", type: "reveals" },
        { id: "cyst", verb: "is confirmed by", type: "reveals" },
      ],
      why: "Scrotal ultrasound shows anechoic fluid around the testis, an anechoic cyst in the epididymis, or dilated veins with reflux on Doppler, and most importantly examines the testis itself.",
      claims: ["MH-SCR-020"],
    },
    {
      id: "fertility",
      kind: "complication",
      label: "Subfertility and a smaller testis",
      from: [{ id: "vari", verb: "is associated with", type: "risk" }],
      uncertain: true,
      why: {
        beginner: "The pooled warm blood may heat the testicle and reduce sperm production, although many men with a varicocele have children without difficulty.",
        student: "Varicoceles are commoner in men with abnormal semen analysis and may reduce testicular volume. Raised scrotal temperature is the leading explanation; the size of the effect and the benefit of repair are debated.",
      },
      claims: ["MH-SCR-010"],
    },
    {
      id: "missed",
      kind: "complication",
      label: "An underlying tumour is missed",
      from: [
        { id: "hydro", verb: "if secondary, may hide", type: "risk" },
        { id: "vari", verb: "if secondary, may signal", type: "risk" },
      ],
      why: "A reactive hydrocoele can conceal a testicular tumour that cannot be palpated through tense fluid. A varicocele that is sudden, right-sided or fails to drain may reflect venous obstruction by a renal or retroperitoneal mass.",
      claims: ["MH-SCR-010"],
    },
  ],
  mindMap: [
    { label: "Examination questions", items: ["Can I get above it?", "Is it separate from the testis?", "Does it transilluminate?", "Is it tender?", "Does it change on standing?"] },
    { label: "Hydrocoele", items: ["Patent processus vaginalis in infants", "Primary in adults", "Secondary to tumour, infection, torsion or trauma"] },
    { label: "Varicocele", items: ["Left-sided", "Bag of worms", "Drains on lying down", "Subfertility"] },
    { label: "Epididymal cyst", items: ["Separate from the testis", "Above and behind", "Often multiple", "Spermatocele"] },
    { label: "Other scrotal lumps", items: ["Testicular cancer", "Inguinoscrotal hernia", "Epididymo-orchitis", "Testicular torsion", "Haematocele"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painless scrotal swelling, sometimes heavy or uncomfortable when large", node: "hydro", presents: ["scrotal-testicular-pain-and-or-lump-swelling"] },
      { text: "Dragging ache worse on standing and at the end of the day", node: "vari", presents: ["scrotal-testicular-pain-and-or-lump-swelling"] },
      { text: "Small painless lump found by chance on self-examination", node: "cyst", presents: ["scrotal-testicular-pain-and-or-lump-swelling"] },
      { text: "Difficulty conceiving", node: "fertility", presents: ["infertility-subfertility-presentation"] },
      { text: "Infant with scrotal swelling that varies in size through the day", node: "hydro" },
    ],
    signs: [
      { text: "Swelling that transilluminates, with the testis not felt separately; can get above it", node: "hydroSign" },
      { text: "Bag of worms above the testis on standing, with a cough impulse, emptying when supine", node: "variSign" },
      { text: "Smooth fluctuant lump above and behind the testis, separate from it, transilluminating", node: "cyst" },
      { text: "Varicocele that is right-sided, of sudden onset or does not drain when lying down", node: "missed" },
    ],
    labs: [
      { text: "Ultrasound: fluid, cyst or dilated veins with a normal testis", node: "uss" },
      { text: "Semen analysis may show a low count or reduced motility with a varicocele", node: "fertility" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Examination standing and lying, with transillumination",
        shows: {
          beginner: "Feeling where the lump is and shining a torch through it sorts out most scrotal swellings.",
          student: "Decide whether you can get above the swelling, whether it is separate from the testis, whether it transilluminates and whether it changes with posture. Examine the abdomen and groins.",
        },
        node: "layers",
        claims: ["MH-SCR-010"],
      },
    ],
    confirmatory: [
      { test: "Scrotal ultrasound", shows: "Confirms the diagnosis and examines the testis. Arrange it whenever the testis cannot be felt properly, the diagnosis is uncertain, or a hydrocoele is new in a young adult.", node: "uss", claims: ["MH-SCR-001", "MH-SCR-020"] },
      { test: "Semen analysis for a man with a varicocele and difficulty conceiving", shows: "Whether sperm count, motility or morphology is reduced.", node: "fertility", claims: ["MH-SCR-020"] },
    ],
    definitive: [
      { test: "Imaging of the kidneys and retroperitoneum for a right-sided, sudden or non-reducing varicocele", shows: "A renal or retroperitoneal mass obstructing venous drainage.", node: "missed", claims: ["MH-SCR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "A lump in the body of the testis, or a swelling where the testis cannot be assessed: urgent ultrasound and suspected cancer referral", claims: ["MH-SCR-020"] },
      { action: "Sudden severe scrotal pain: treat as testicular torsion with same-day surgical assessment, without waiting for imaging", claims: ["MH-SCR-001", "MH-SCR-020"] },
    ],
    firstLine: [
      { action: "Reassure and explain once the diagnosis is confirmed; no treatment is needed for a small, symptom-free hydrocoele, varicocele or epididymal cyst", claims: ["MH-SCR-020"] },
      { action: "Infant hydrocoele: observe, as most resolve in the first one to two years as the processus vaginalis closes", claims: ["MH-SCR-020"] },
    ],
    definitive: [
      { action: "Hydrocoele that is large or troublesome: surgical repair; aspiration alone usually recurs. Infant hydrocoele that persists: ligation of the patent processus", claims: ["MH-SCR-001", "MH-SCR-020"] },
      { action: "Varicocele with pain, abnormal semen analysis in a couple with subfertility, or reduced testicular growth in an adolescent: refer for radiological embolisation or surgical ligation", claims: ["MH-SCR-020"] },
      { action: "Epididymal cyst that is large or painful: excision, with caution in men who want children because surgery can obstruct the epididymis", claims: ["MH-SCR-020"] },
    ],
    escalation: [
      { action: "Refer to urology when the diagnosis is uncertain after ultrasound, when a secondary cause is suspected, or when symptoms persist", claims: ["MH-SCR-001", "MH-SCR-020"] },
    ],
  },
  reasoning: [
    { answer: "The testis lies in the tunica vaginalis with the epididymis behind it and the pampiniform plexus draining it through the cord." },
    { answer: "Fluid collects in the tunica vaginalis, the veins of the plexus dilate from valve failure, or a cyst forms in the epididymis." },
    { answer: "Usually only a swelling or ache; a varicocele may impair sperm production, and a secondary hydrocoele or varicocele may hide a tumour." },
    { answer: "A painless scrotal swelling sorted by position relative to the testis, transillumination and change with posture." },
    { answer: "Testicular cancer, inguinoscrotal hernia, epididymo-orchitis, testicular torsion, haematocele and, rarely, scrotal oedema from heart or renal failure." },
    { answer: "A lump within the testis, a testis that cannot be felt through the swelling, acute severe pain, or a varicocele that is right-sided, sudden or non-reducing." },
    { answer: "Prove the testis is normal, then treat only symptoms, size or fertility concerns." },
    { answer: "Any feature of a secondary cause moves the plan from reassurance to imaging and urgent referral; age matters, as infant hydrocoeles are watched and adult ones investigated." },
  ],
  twist: {
    change: "A 28-year-old man has a tense, transilluminating swelling that appeared over a month, and the testis cannot be felt through it.",
    consequence: "A new hydrocoele in a young adult may be secondary to a testicular tumour. Transillumination does not exclude this. He needs an urgent scrotal ultrasound rather than reassurance.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why primary varicoceles are much commoner on the left.",
      prompt: "Compare where the two testicular veins drain.",
      keyPoints: ["Left testicular vein drains into the left renal vein at a right angle", "Right drains obliquely into the inferior vena cava", "Left vein is longer with a higher pressure column", "Valve incompetence allows reflux and pooling on standing"],
      model: "The left testicular vein is longer and enters the left renal vein at a right angle, whereas the right enters the inferior vena cava obliquely. The left therefore carries a taller, higher-pressure column of blood, its valves fail more readily, and blood refluxes into the pampiniform plexus on standing.",
      rule: "Left vein, right angle, renal vein.",
    },
    q2: {
      kind: "recognition",
      stem: "A 50-year-old man has a 1 cm smooth, non-tender lump at the upper pole of the right testis. It can be felt separately from the testis and it transilluminates.",
      prompt: "What is the most likely diagnosis and how is it confirmed?",
      keyPoints: ["Separate from the testis", "Above and behind", "Transilluminates", "Ultrasound confirms"],
      model: "An epididymal cyst. Scrotal ultrasound confirms a simple cyst in the epididymis and a normal testis; small symptom-free cysts need reassurance only.",
      answerLabel: "Epididymal cyst",
      rule: "Separate and bright: epididymal cyst.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 60-year-old man has a large, painless right scrotal swelling. It transilluminates brightly, the examiner can get above it, and the testis cannot be felt as a separate structure.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Hydrocoele", why: "Correct. Fluid in the tunica vaginalis encloses the testis and transilluminates." },
        { text: "Epididymal cyst", why: "The testis would be felt separately from the lump.", errorType: "discrimination" },
        { text: "Inguinoscrotal hernia", why: "You cannot get above a hernia, and it does not usually transilluminate.", errorType: "discrimination" },
        { text: "Varicocele", why: "Feels like a bag of worms, changes with posture and does not transilluminate.", errorType: "discrimination" },
        { text: "Testicular tumour", why: "A solid mass does not transilluminate, though one can lie beneath a hydrocoele.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Position relative to the testis and transillumination separate the benign swellings. Ultrasound is still needed when the testis cannot be felt.",
      rule: "Testis inside the glow: hydrocoele.",
    },
    q4: {
      kind: "investigation",
      stem: "A 58-year-old man has a left-sided varicocele that appeared over a few weeks. It remains full when he lies flat. He has also had an episode of visible haematuria.",
      lead: "Which investigation is most important?",
      options: [
        { text: "Imaging of the kidneys", why: "Correct. A new, non-reducing varicocele may be due to renal vein obstruction by a renal tumour." },
        { text: "Semen analysis", why: "Relevant to fertility, not to the cause of a sudden non-reducing varicocele.", errorType: "application" },
        { text: "Testicular tumour markers", why: "The testis is not the suspected primary.", errorType: "discrimination" },
        { text: "Urine culture alone", why: "Infection does not explain the varicocele, and haematuria at this age needs imaging.", errorType: "reading" },
        { text: "No investigation; reassure", why: "Misses the features of a secondary varicocele.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Primary varicoceles develop around puberty and empty on lying down. Late onset, failure to drain or a right-sided varicocele suggest obstruction above.",
      rule: "Varicocele that will not drain: image the kidneys.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "The parents of a 4-month-old boy have noticed a soft, painless swelling of the right scrotum that is larger in the evening. It transilluminates, the testis is palpable within it, and there is no groin lump.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Reassure and observe, with review if it persists", why: "Correct. Most infant hydrocoeles resolve as the processus vaginalis closes." },
        { text: "Urgent surgical repair this week", why: "That is for an inguinal hernia in infancy, not a simple hydrocoele.", errorType: "discrimination" },
        { text: "Needle aspiration", why: "The fluid reaccumulates through the patent processus, and it risks infection.", errorType: "mechanism" },
        { text: "Course of oral antibiotics", why: "There is no infection.", errorType: "knowledge" },
        { text: "Tumour markers and CT", why: "Not indicated for a typical communicating hydrocoele in infancy.", errorType: "application" },
      ],
      correct: 0,
      explanation: "A communicating hydrocoele varies in size with posture and usually closes spontaneously; surgery is for those that persist.",
      rule: "Infant hydrocoele: wait.",
    },
  },
  levels: {
    "A swelling arises outside the testis itself": { beginner: "A lump forms next to the testicle, not in it" },
    "Hydrocoele: fluid in the tunica vaginalis": { beginner: "Hydrocoele: fluid in the bag around the testicle" },
    "Transilluminating swelling enclosing the testis": { beginner: "A swelling that lights up with a torch" },
    "Varicocele: dilated pampiniform plexus": { beginner: "Varicocele: swollen veins above the testicle" },
    "Bag of worms that drains on lying down": { beginner: "Feels like a bag of worms; empties when lying down" },
    "Epididymal cyst: fluid-filled cyst of the epididymis": { beginner: "Epididymal cyst: a small bubble behind the testicle" },
    "Ultrasound shows the lump and a normal testis": { beginner: "A scan shows the lump and a healthy testicle" },
    "Subfertility and a smaller testis": { beginner: "Possible effect on fertility" },
    "An underlying tumour is missed": { beginner: "A hidden growth could be missed" },
  },
  enquiry: {
    opening: "Varicoceles are found more often in men attending fertility clinics than in other men, yet most men with one father children.",
    questions: [
      {
        question: "Does treating a varicocele improve a couple's chance of having a baby?",
        status: "debated",
        answer: {
          beginner: "It is not certain. Fixing the veins can improve the sperm test, but it is less clear that it leads to more babies.",
          student: "Repair tends to improve semen parameters in men with a palpable varicocele and abnormal semen analysis. Whether this translates into more pregnancies and live births is disputed, so treatment is selective rather than routine.",
          advanced: "Proposed mechanisms are scrotal hyperthermia from loss of countercurrent cooling, reflux of renal and adrenal metabolites, and oxidative damage to sperm DNA. The clinical evidence is limited by small trials, mixed populations and the use of semen measures rather than live birth as the outcome.",
        },
        discriminate: "Trials that randomise couples with a clinical varicocele and abnormal semen, and count live births rather than sperm counts, would settle the question.",
        limits: "Subclinical varicoceles found only on ultrasound have not been shown to benefit from treatment.",
        claims: ["MH-SCR-010", "MH-SCR-020"],
      },
    ],
  },
  sources: [S.cksScrotal, S.ukGuidance, S.textbook],
  claims: [
    { id: "MH-SCR-010", text: "Descent of the testis and the processus vaginalis, anatomy of the tunica vaginalis, epididymis and pampiniform plexus, drainage of the testicular veins and the left-sided predominance of varicocele, primary and secondary hydrocoele, clinical signs that sort scrotal swellings, association of varicocele with subfertility and proposed mechanisms, and secondary causes. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MH-SCR-001", text: "Suspect testicular torsion first in any acute scrotal pain or swelling. Examine testicular lie, size, consistency, transillumination and the groins. Arrange urgent scrotal ultrasound for non-acute swelling when the diagnosis is uncertain, symptoms persist or are unexplained, it is unclear whether a swelling is testicular, a hydrocele occurs at age 18 to 40, or after trauma with pain. Emergency admission for suspected torsion or strangulated hernia. Refer hydrocele to paediatric surgery or urology depending on age, size and symptoms.", source: "nice-cks-scrotal-pain-swelling", locator: "CKS Scrotal pain and swelling: Summary", review: "unreviewed" },
    { id: "MH-SCR-020", text: "Semen analysis and renal imaging for varicocele; suspected cancer referral for an intratesticular lump; reassurance for small asymptomatic lesions; infant hydrocoele observation; surgical repair and excision; varicocele embolisation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
