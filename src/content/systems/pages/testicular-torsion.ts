import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Testicular torsion. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE or other UK guidance.
 */
export const testicularTorsion: TopicPage = {
  slug: "testicular-torsion",
  vignette: {
    text:
      "A 14-year-old boy is woken at 4 am by sudden, severe pain in his left testicle. He has vomited twice and walks into the emergency department bent forward. He had two shorter episodes of the same pain last month that settled on their own. The left testis is swollen, very tender, lies higher than the right and sits sideways. Stroking the inner thigh does not make it rise. He has no urinary symptoms and his urine dipstick is negative.",
    question: "What has happened to the blood supply of this testis, and why can it not wait until the morning?",
    reveal:
      "Torsion of the spermatic cord. The testis has twisted on its cord, first blocking the veins and then the artery, and the tissue begins to die within hours. The diagnosis is clinical. He needs analgesia, nothing to eat or drink, and immediate referral for surgical exploration of the scrotum without waiting for a scan. At operation the testis is untwisted and, if it recovers, both testes are fixed in place.",
  },
  summary: {
    beginner:
      "In testicular torsion a testicle twists on the cord that carries its blood supply. The blood cannot get in or out, which causes sudden severe pain, and the testicle can die within hours. It is most common in teenage boys. It is an emergency: an operation to untwist and fix the testicle has to happen as soon as possible.",
    student:
      "Testicular torsion is twisting of the spermatic cord with ischaemia of the testis. It peaks in adolescence, with a smaller peak in the neonatal period. Most cases are intravaginal and are allowed by the bell-clapper deformity, in which the tunica vaginalis attaches high on the cord so the testis hangs free; the anomaly is usually bilateral. It presents with sudden severe unilateral scrotal pain, often with nausea, vomiting and lower abdominal pain. Signs are a high-riding testis with a horizontal lie, marked tenderness and an absent cremasteric reflex. The diagnosis is clinical and treatment is immediate surgical exploration: salvage is best within about six hours of onset and falls steeply after that. Imaging must not delay surgery. At operation the testis is untwisted and both sides are fixed (bilateral orchidopexy); a dead testis is removed.",
    advanced:
      "The six-hour figure is a guide, not a cut-off: outcome depends on the number of twists as well as time, and partial or intermittent torsion can keep a testis viable for longer, so late presentation alone does not rule out exploration. Doppler ultrasound has false negatives (early or partial torsion with preserved arterial flow), which is why a convincing clinical picture goes to theatre whatever a scan shows. Testes that look viable at surgery can still atrophy later.",
  },
  normal: {
    beginner: "Each testicle hangs on a cord containing its artery, veins and the sperm tube. Normally the back of the testicle is anchored inside the scrotum so it cannot spin.",
    student:
      "The spermatic cord carries the testicular artery, the pampiniform venous plexus, lymphatics, the vas deferens and the cremaster muscle. The tunica vaginalis normally covers only the front and sides of the testis, leaving its posterior surface fixed to the scrotal wall. The cremasteric reflex (genitofemoral nerve, L1 and L2) raises the testis when the inner thigh is stroked.",
    advanced: "The testis depends almost entirely on the testicular artery, with small collateral supply from the cremasteric artery and the artery to the vas, all of which run in the cord and are occluded together when it twists.",
  },
  keyPoints: [
    "Sudden severe testicular pain in a boy or young man is torsion until shown otherwise.",
    "The diagnosis is clinical: do not wait for ultrasound when suspicion is high.",
    "Immediate surgical exploration; salvage is best within about six hours.",
    "High-riding testis, horizontal lie, absent cremasteric reflex.",
    "Fix both testes: the bell-clapper deformity is usually bilateral.",
    "Lower abdominal pain and vomiting in a boy: always examine the scrotum.",
  ],
  mechanism: [
    {
      id: "bell",
      kind: "trigger",
      label: "Bell-clapper deformity: testis free within the tunica vaginalis",
      why: {
        beginner: "In some boys the testicle is not anchored at the back and hangs like the clapper inside a bell, free to spin.",
        student: "The tunica vaginalis attaches high on the cord and surrounds the testis completely, giving a horizontal lie and a mobile testis. It is usually bilateral. Rapid testicular growth at puberty, cremaster contraction during sleep, exercise or minor trauma provide the twisting force. Neonatal torsion is extravaginal: the whole cord and tunica twist together.",
      },
      claims: ["MH-TT-010"],
    },
    {
      id: "twist",
      kind: "process",
      label: "Spermatic cord twists",
      from: [{ id: "bell", verb: "allows", type: "causes" }],
      why: {
        beginner: "The testicle rotates and winds up the cord, like twisting a hosepipe.",
        student: "The testis usually rotates inwards, towards the midline. The cord shortens as it twists, and the degree of rotation determines how quickly flow stops.",
      },
      claims: ["MH-TT-010"],
    },
    {
      id: "venous",
      kind: "process",
      label: "Venous outflow blocked, then arterial inflow",
      from: [{ id: "twist", verb: "compresses the vessels, so", type: "causes" }],
      predict: "Veins have thin walls and low pressure; the artery has a thick wall and high pressure. Which is blocked first, and what does that do to the testis?",
      why: {
        beginner: "The soft veins are squeezed shut first, so blood gets in but cannot get out and the testicle swells. Then the artery is blocked too.",
        student: "Venous occlusion causes congestion and oedema inside the unyielding tunica albuginea; rising pressure and further twisting then stop arterial flow.",
      },
      claims: ["MH-TT-010"],
    },
    {
      id: "ischaemia",
      kind: "process",
      label: "Testicular ischaemia",
      from: [{ id: "venous", verb: "causes", type: "causes" }],
      why: {
        beginner: "Without fresh blood the tissue is starved of oxygen and starts to die.",
        student: "Germ cells are the most sensitive to ischaemia, then Sertoli cells; Leydig cells survive longest. Injury becomes irreversible within hours.",
      },
      claims: ["MH-TT-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Sudden severe testicular pain with vomiting",
      from: [{ id: "ischaemia", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "The pain comes on in seconds or minutes and is bad enough to cause sickness. It can be felt in the lower tummy instead of the scrotum.",
        student: "Visceral afferents from the testis travel with its sympathetic supply to T10 and T11, so pain is referred to the lower abdomen and comes with nausea and vomiting. Onset is often during sleep. Earlier brief episodes suggest intermittent torsion that untwisted on its own.",
      },
      claims: ["MH-TT-010"],
    },
    {
      id: "lie",
      kind: "sign",
      label: "High-riding testis, horizontal lie, absent cremasteric reflex",
      from: [{ id: "twist", verb: "shortens the cord, giving", type: "causes" }],
      why: {
        beginner: "The twisted cord pulls the testicle up and turns it sideways. The normal reflex that lifts the testicle stops working.",
        student: "A shortened cord lifts the testis and the bell-clapper anatomy lets it lie transversely. Loss of the cremasteric reflex is the most useful single sign, though its presence does not exclude torsion. Lifting the testis does not ease the pain (negative Prehn sign).",
      },
      claims: ["MH-TT-010"],
    },
    {
      id: "doppler",
      kind: "lab",
      label: "Clear urine; reduced or absent flow on Doppler ultrasound",
      from: [{ id: "ischaemia", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "The urine test is normal, unlike in an infection. A scan can show poor blood flow, but waiting for one wastes time.",
        student: "Urinalysis is typically negative, which helps against epididymo-orchitis. Colour Doppler shows reduced or absent intratesticular flow, but it can be falsely reassuring in partial or early torsion, so it is kept for cases where torsion is unlikely.",
      },
      claims: ["MH-TT-010", "MH-TT-020"],
    },
    {
      id: "loss",
      kind: "complication",
      label: "Infarction and loss of the testis",
      from: [{ id: "ischaemia", verb: "if not relieved within hours leads to", type: "causes" }],
      why: {
        beginner: "A testicle left twisted dies and has to be removed. One healthy testicle is usually enough for normal hormones and fertility.",
        student: "Haemorrhagic infarction needs orchidectomy. A salvaged testis may later atrophy. Sperm counts can be reduced after torsion, possibly through reperfusion injury or an immune response once the blood-testis barrier is broken, though the mechanism is not established.",
      },
      claims: ["MH-TT-010"],
    },
  ],
  mindMap: [
    { label: "Who", items: ["Adolescents", "Neonates", "Undescended testis", "Previous brief episodes"] },
    { label: "Symptoms", items: ["Sudden severe scrotal pain", "Lower abdominal pain", "Nausea and vomiting", "Woken from sleep"] },
    { label: "Signs", items: ["High-riding testis", "Horizontal lie", "Absent cremasteric reflex", "No relief on lifting"] },
    { label: "Differentials", items: ["Torsion of a testicular appendage", "Epididymo-orchitis", "Incarcerated inguinal hernia", "Trauma", "Idiopathic scrotal oedema", "Tumour"] },
    { label: "Treatment", items: ["Analgesia", "Nil by mouth", "Immediate exploration", "Bilateral orchidopexy", "Orchidectomy if dead"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden severe pain in one testis, often waking him from sleep", node: "pain", presents: ["scrotal-testicular-pain-and-or-lump-swelling"] },
      { text: "Lower abdominal or groin pain, sometimes the only complaint in a child", node: "pain", presents: ["abdominal-pain"] },
      { text: "Nausea and vomiting", node: "pain", presents: ["nausea", "vomiting"] },
      { text: "Previous short episodes of similar pain that settled", node: "twist" },
    ],
    signs: [
      { text: "Swollen, firm, extremely tender testis", node: "venous", presents: ["scrotal-testicular-pain-and-or-lump-swelling"] },
      { text: "Testis high in the scrotum with a horizontal lie", node: "lie" },
      { text: "Absent cremasteric reflex on the affected side", node: "lie" },
      { text: "Pain not relieved by lifting the testis", node: "lie" },
      { text: "Later: red, oedematous scrotal skin and a reactive hydrocoele", node: "loss" },
      { text: "Neonate: firm, discoloured, non-tender scrotal swelling", node: "loss" },
    ],
    labs: [
      { text: "Urine dipstick usually negative", node: "doppler" },
      { text: "Doppler ultrasound: reduced or absent intratesticular blood flow, twisted cord", node: "doppler" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and examination of the abdomen, groins and scrotum",
        shows: {
          beginner: "The story and the look and feel of the testicle are enough to decide on an operation.",
          student: "Torsion is a clinical diagnosis. Sudden onset, vomiting, a high horizontal testis and an absent cremasteric reflex make it likely enough to explore.",
        },
        node: "lie",
        claims: ["MH-TT-001"],
      },
      { test: "Urine dipstick", shows: "Usually negative in torsion; leucocytes and nitrites point towards infection but do not exclude torsion.", node: "doppler", claims: ["MH-TT-001", "MH-TT-020"] },
    ],
    confirmatory: [
      { test: "Colour Doppler ultrasound, only when torsion is thought unlikely and only if it causes no delay", shows: "Reduced or absent testicular flow supports torsion; increased flow in the epididymis suggests epididymo-orchitis. A normal scan does not exclude partial or intermittent torsion.", node: "doppler", claims: ["MH-TT-020"] },
    ],
    definitive: [
      { test: "Surgical exploration of the scrotum", shows: "The only test that confirms or excludes torsion with certainty, and the treatment. A negative exploration is accepted as the price of not missing a torsion.", node: "twist", claims: ["MH-TT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat suspected torsion as a surgical emergency: immediate referral to the on-call urology or surgical team, keep nil by mouth, give analgesia and an antiemetic", claims: ["MH-TT-001", "MH-TT-020"] },
      { action: "Do not delay for imaging or for transfer if the receiving team can operate", claims: ["MH-TT-020"] },
    ],
    firstLine: [
      { action: "Emergency scrotal exploration, ideally within six hours of the onset of pain: untwist the cord, wrap the testis in warm saline swabs and reassess its colour and bleeding", claims: ["MH-TT-020"] },
      { action: "Consent before surgery includes possible removal of the testis", claims: ["MH-TT-020"] },
    ],
    definitive: [
      { action: "Viable testis: fix it to the scrotal wall and fix the other testis at the same operation (bilateral orchidopexy)", detail: "The bell-clapper deformity is usually present on both sides, so the other testis is at risk of twisting later.", claims: ["MH-TT-020"] },
      { action: "Non-viable testis: orchidectomy, with fixation of the other side; a prosthesis can be offered later", claims: ["MH-TT-020"] },
    ],
    escalation: [
      { action: "If theatre will be delayed, an experienced clinician may attempt manual detorsion (rotating the testis outwards, like opening a book) as a temporary measure; exploration is still required", claims: ["MH-TT-020"] },
      { action: "Intermittent torsion with a normal examination between attacks: refer for elective bilateral orchidopexy and advise urgent return if pain recurs", claims: ["MH-TT-020"] },
    ],
  },
  reasoning: [
    { answer: "The testis hangs on a cord that carries all of its blood supply, and its posterior surface is normally anchored so it cannot rotate." },
    { answer: "A testis lying free inside the tunica vaginalis twists on its cord." },
    { answer: "Veins are blocked first, the testis swells, then arterial flow stops and the tissue infarcts within hours." },
    { answer: "Sudden severe one-sided scrotal or lower abdominal pain with vomiting in an adolescent; a high, horizontal, tender testis with no cremasteric reflex." },
    { answer: "Torsion of a testicular appendage (younger boys, tenderness at the upper pole, blue dot), epididymo-orchitis (gradual onset, urinary symptoms or discharge, fever), incarcerated hernia, trauma, idiopathic scrotal oedema, and tumour with bleeding." },
    { answer: "Any acute scrotal pain in a child or young man. A boy with abdominal pain and vomiting whose scrotum has not been examined." },
    { answer: "Time decides the outcome, so explore on clinical suspicion, untwist, and fix both sides because the anatomy is bilateral." },
    { answer: "Gradual onset with urinary symptoms and a present cremasteric reflex make infection more likely and allow a scan; a late presentation with a dead testis changes the operation to orchidectomy but the other side is still fixed." },
  ],
  twist: {
    change: "A 9-year-old boy has two days of gradually increasing scrotal pain, is walking comfortably and has a small tender nodule with a bluish dot at the upper pole of a testis that lies normally, with a present cremasteric reflex.",
    consequence: "This is torsion of a testicular appendage (hydatid of Morgagni). If torsion of the testis can be confidently excluded, it is treated with rest and simple analgesia; if there is doubt, the scrotum is still explored.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a twisted testis swells before it loses its arterial supply.",
      prompt: "Compare the walls and pressures of the veins and the artery in the cord.",
      keyPoints: ["Veins are thin-walled and low pressure", "Twisting occludes veins first", "Arterial inflow continues, causing congestion and oedema", "Tunica albuginea cannot stretch, so pressure rises", "Arterial flow then stops and the testis infarcts"],
      model: "Twisting compresses the thin-walled, low-pressure veins before the artery. Blood continues to enter but cannot leave, so the testis becomes congested and oedematous inside its tight capsule. The rising pressure, together with further twisting, then stops arterial inflow and the testis becomes ischaemic and infarcts.",
      rule: "Veins first, artery second.",
    },
    q2: {
      kind: "recognition",
      stem: "A 15-year-old boy has three hours of sudden right testicular pain and vomiting. The testis is high, lies horizontally and the cremasteric reflex is absent.",
      prompt: "What is the diagnosis and the next step?",
      keyPoints: ["Sudden onset", "High-riding horizontal testis", "Absent cremasteric reflex", "Clinical diagnosis", "Immediate surgical exploration"],
      model: "Testicular torsion. Refer immediately for emergency scrotal exploration, with analgesia and nil by mouth; do not wait for a scan.",
      answerLabel: "Testicular torsion",
      rule: "Suspect it, explore it.",
    },
    q3: {
      kind: "management",
      stem: "A 13-year-old boy has two hours of sudden severe left testicular pain. The testis is high-riding and exquisitely tender, and the cremasteric reflex is absent. Urinalysis is negative.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Immediate surgical exploration", why: "Correct. The picture is typical and time determines salvage." },
        { text: "Doppler ultrasound first", why: "Delays surgery and can be falsely normal.", errorType: "sequencing" },
        { text: "Oral antibiotics and review in 48 hours", why: "Treats epididymo-orchitis, which this is not.", errorType: "discrimination" },
        { text: "Analgesia and observe overnight", why: "The testis may be lost by morning.", errorType: "threshold" },
        { text: "Urine culture and await the result", why: "A negative dipstick already makes infection unlikely.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Torsion is a clinical diagnosis and exploration should not wait for imaging.",
      rule: "Theatre, not the scanner.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "At exploration a twisted left testis is untwisted and regains a healthy colour.",
      lead: "What should the surgeon do next?",
      options: [
        { text: "Fix both testes", why: "Correct. The predisposing anatomy is usually bilateral." },
        { text: "Fix the left testis only", why: "Leaves the right at risk of later torsion.", errorType: "mechanism" },
        { text: "Remove the left testis", why: "A viable testis is preserved.", errorType: "application" },
        { text: "Close without fixation", why: "Torsion can recur.", errorType: "knowledge" },
        { text: "Fix the right testis at a second operation in six months", why: "It is done at the same operation.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Bilateral orchidopexy prevents recurrence on the affected side and torsion of the other.",
      rule: "One twists, fix two.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 24-year-old man has three days of increasing pain and swelling of the right hemiscrotum with dysuria and a temperature of 38.2 °C. The testis lies normally, the epididymis is thickened and tender, and the cremasteric reflex is present.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Epididymo-orchitis", why: "Correct. Gradual onset, fever, urinary symptoms and a present reflex." },
        { text: "Testicular torsion", why: "Onset is sudden, the lie is abnormal and the reflex is usually absent; if doubt remains he is still explored.", errorType: "discrimination" },
        { text: "Torsion of a testicular appendage", why: "Seen in younger boys, without fever or dysuria.", errorType: "discrimination" },
        { text: "Testicular cancer", why: "Usually a painless lump in the testis.", errorType: "reading" },
        { text: "Varicocele", why: "A painless bag-of-worms swelling that appears on standing.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Tempo, infective symptoms and the cremasteric reflex separate infection from torsion, but none is absolute.",
      rule: "Gradual and febrile: infection. Sudden: torsion.",
    },
  },
  levels: {
    "Bell-clapper deformity: testis free within the tunica vaginalis": { beginner: "A testicle that is not anchored" },
    "Spermatic cord twists": { beginner: "The cord twists" },
    "Venous outflow blocked, then arterial inflow": { beginner: "Blood cannot leave, then cannot enter" },
    "Testicular ischaemia": { beginner: "The testicle is starved of oxygen" },
    "Sudden severe testicular pain with vomiting": { beginner: "Sudden severe pain and sickness" },
    "High-riding testis, horizontal lie, absent cremasteric reflex": { beginner: "Testicle sits high and sideways" },
    "Clear urine; reduced or absent flow on Doppler ultrasound": { beginner: "Normal urine; scan shows poor blood flow" },
    "Infarction and loss of the testis": { beginner: "The testicle dies" },
  },
  enquiry: {
    opening: "Losing one testis should leave the other to carry on normally, yet some men have low sperm counts after torsion.",
    questions: [
      {
        question: "Why can torsion of one testis be followed by reduced sperm production overall?",
        status: "debated",
        answer: {
          beginner: "Nobody is sure. One idea is that the damaged testicle exposes sperm to the immune system, which then attacks sperm on both sides. Another is that the testicles were not quite normal to begin with.",
          student: "Three explanations are offered: antisperm antibodies formed after the blood-testis barrier is broken, reperfusion injury with reflex changes in blood flow to the other testis, and a pre-existing developmental abnormality of both testes that also accounts for the bell-clapper anatomy. None is proven.",
          advanced: "Animal models show contralateral damage after unilateral torsion, but human follow-up studies are small and inconsistent, and many men father children normally. The findings do not clearly support removing a doubtful testis to protect the other one.",
        },
        discriminate: "Long-term comparison of semen quality and antisperm antibodies in men who had orchidectomy, men whose testis was salvaged and men who had elective fixation for intermittent torsion.",
        limits: "Few men are followed into adulthood, and baseline fertility before torsion is unknown.",
        claims: ["MH-TT-010"],
      },
    ],
  },
  sources: [S.cksScrotal, S.ukGuidance, S.textbook],
  claims: [
    { id: "MH-TT-010", text: "Anatomy of the spermatic cord and tunica vaginalis; bell-clapper deformity and intravaginal versus extravaginal torsion; sequence of venous then arterial occlusion and ischaemic injury; referred pain and vomiting; clinical signs including the cremasteric reflex; urinalysis and Doppler findings and their limits; differential diagnosis of the acute scrotum; infarction, atrophy and proposed effects on fertility. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MH-TT-001", text: "Suspect testicular torsion in anyone with acute scrotal pain and/or swelling before other causes are considered. Assessment covers the pain history, swelling, previous episodes, systemic symptoms, sexual history, trauma and urinary symptoms, and examination of the scrotum and groins (testicular lie, size, tenderness, transillumination), with STI or UTI tests if indicated. Arrange emergency admission to urology or paediatric surgery for suspected torsion, strangulated hernia, severe epididymo-orchitis with possible sepsis or abscess, or a haematocele after acute trauma.", source: "nice-cks-scrotal-pain-swelling", locator: "CKS Scrotal pain and swelling: Summary", review: "unreviewed" },
    { id: "MH-TT-020", text: "Doppler ultrasound only if torsion unlikely and without delay; nil by mouth and antiemetic; exploration within six hours; consent for orchidectomy; bilateral fixation; manual detorsion; elective orchidopexy for intermittent torsion. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
