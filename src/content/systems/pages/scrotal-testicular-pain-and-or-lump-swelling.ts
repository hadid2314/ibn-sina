import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Scrotal or testicular pain and/or lump or swelling: separating testicular torsion (a surgical emergency) from
 * epididymo-orchitis, benign fluid collections, inguinal hernia and testicular cancer. Teaching draft, not clinically
 * reviewed. Investigation and management points come from general UK teaching and have not yet been checked against
 * UK guidance.
 */
export const scrotalTesticularPainAndOrLumpSwelling: TopicPage = {
  slug: "scrotal-testicular-pain-and-or-lump-swelling",
  vignette: {
    text:
      "A 14-year-old boy wakes at 5 am with sudden severe pain in his left testis and lower abdomen. He has vomited twice. He has no urinary symptoms and is not sexually active. The left testis is exquisitely tender, sits higher than the right and lies horizontally. The cremasteric reflex is absent on the left.",
    question: "What is the most likely cause, and what should happen next?",
    reveal:
      "Testicular torsion: the spermatic cord has twisted, cutting off venous drainage and then arterial supply. Sudden severe pain with vomiting, a high-riding horizontal testis and an absent cremasteric reflex in an adolescent are classic. This is a surgical emergency: give analgesia and take him straight to theatre for scrotal exploration, detorsion and fixation of both testes. Do not delay for an ultrasound scan; testicular salvage falls steeply after about 6 hours.",
  },
  summary: {
    beginner:
      "Pain or a lump in the scrotum has a few main causes: a twisted testicle (an emergency), an infection, a collection of fluid or swollen veins, a hernia, or a cancer of the testicle. Sudden severe pain in a boy or young man is treated as a twisted testicle until proven otherwise. A painless lump in the testicle itself needs an urgent scan.",
    student:
      "Acute scrotal pain: testicular torsion until proven otherwise, especially in adolescents; it needs urgent surgical exploration without waiting for imaging. Epididymo-orchitis is more gradual, with urinary symptoms or urethral discharge; under about 35 it is usually sexually acquired (Chlamydia trachomatis, Neisseria gonorrhoeae), in older men usually enteric organisms with urinary tract disease. Painless swelling: decide whether you can get above it (if not, inguinal hernia), whether it is separate from the testis (epididymal cyst, varicocele) and whether it transilluminates (hydrocele). A hard, painless intratesticular mass is testicular cancer until proven otherwise: urgent ultrasound, tumour markers (alpha-fetoprotein, AFP; beta human chorionic gonadotrophin, beta-hCG; lactate dehydrogenase, LDH) and urgent urology referral.",
    advanced:
      "Clinical signs overlap: torsion can be intermittent or partial with milder pain, the cremasteric reflex is imperfect, and Prehn's sign (pain relief on elevation) does not reliably separate torsion from epididymitis. Torsion of a testicular appendage (hydatid of Morgagni) mimics torsion in prepubertal boys and may show a blue dot. A hydrocele in a young man can be secondary to a tumour, so the testis behind it must be imaged.",
  },
  normal: {
    beginner: "Each testis hangs in the scrotum on a cord that carries its blood vessels, nerves and the tube that carries sperm.",
    student:
      "The testis descends from the abdomen, carrying its blood supply (testicular artery from the aorta) and T10 innervation, so testicular pain can be felt in the lower abdomen. It is anchored posteriorly; the epididymis lies behind it and the tunica vaginalis surrounds its front.",
    advanced: "A 'bell-clapper' deformity, where the tunica vaginalis attaches high on the cord, lets the testis rotate freely and predisposes to intravaginal torsion; it is often bilateral, hence fixation of both sides.",
  },
  keyPoints: [
    "Sudden severe testicular pain in a young male is torsion until proven otherwise: straight to theatre, no scan first.",
    "Testicular salvage falls steeply after about 6 hours of torsion.",
    "Gradual pain with urinary symptoms or discharge suggests epididymo-orchitis; test for sexually transmitted infection.",
    "Cannot get above it: hernia. Separate from the testis and transilluminates: cyst or hydrocele.",
    "Hard painless lump in the testis: urgent ultrasound, tumour markers and urgent urology referral.",
  ],
  mechanism: [
    {
      id: "anatomy",
      kind: "trigger",
      label: "Testis hangs on its cord, with visceral pain referred to the groin and abdomen",
      why: {
        beginner: "The testicle hangs on a cord of vessels; pain from it is often felt low in the tummy too.",
        student: "Testicular afferents travel with the testicular vessels to around T10, so testicular pain refers to the periumbilical region and groin; scrotal skin has somatic innervation.",
      },
      claims: ["MHP-SCR-010"],
    },
    {
      id: "torsion",
      kind: "process",
      label: "Spermatic cord twists, blocking venous then arterial flow (torsion)",
      from: [{ id: "anatomy", verb: "is threatened when", type: "causes" }],
      predict: "Why is a scrotal ultrasound not done before surgery in a boy with classic torsion?",
      why: {
        beginner: "The cord twists and the testicle's blood supply is cut off.",
        student: "Rotation of the testis on its cord (often with a bell-clapper deformity) first obstructs venous return, causing congestion, then arterial inflow, causing infarction. Peaks in adolescence and the newborn period.",
      },
      claims: ["MHP-SCR-010"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Ascending infection inflames the epididymis and testis (epididymo-orchitis)",
      from: [{ id: "anatomy", verb: "is inflamed when", type: "causes" }],
      why: {
        beginner: "Germs travel up the tubes from the urethra and inflame the coiled tube behind the testicle.",
        student: "Organisms ascend the vas deferens: sexually transmitted (chlamydia, gonorrhoea) in younger men; enteric organisms in older men with outflow obstruction or instrumentation. Mumps causes orchitis. Pain builds over hours to days.",
      },
      claims: ["MHP-SCR-010"],
    },
    {
      id: "fluid",
      kind: "process",
      label: "Fluid or veins collect around the testis (hydrocele, cyst, varicocele, hernia)",
      from: [{ id: "anatomy", verb: "is surrounded by swelling when", type: "causes" }],
      why: {
        beginner: "Fluid, a small cyst, swollen veins or a loop of bowel can make the scrotum swell, usually without much pain.",
        student: "Hydrocele: fluid in the tunica vaginalis surrounding the testis. Epididymal cyst: separate, above and behind the testis. Varicocele: dilated pampiniform plexus, usually left, 'bag of worms', reduces lying down. Inguinoscrotal hernia: cannot get above it, may have a cough impulse.",
      },
      claims: ["MHP-SCR-010"],
    },
    {
      id: "tumour",
      kind: "process",
      label: "Germ cells transform into a testicular tumour",
      from: [{ id: "anatomy", verb: "is replaced when", type: "causes" }],
      why: {
        beginner: "Cells inside the testicle grow out of control and make a hard lump.",
        student: "Most testicular cancers are germ cell tumours (seminoma and non-seminomatous), commonest in young men; risk factors include undescended testis and a previous testicular tumour. Usually a painless, hard, intratesticular mass.",
      },
      claims: ["MHP-SCR-010"],
    },
    {
      id: "acute",
      kind: "symptom",
      label: "Sudden severe pain with vomiting; high, horizontal testis",
      from: [{ id: "torsion", verb: "presents as", type: "causes" }],
      why: {
        beginner: "Very sudden, very bad pain, often with being sick; the testicle sits higher than normal.",
        student: "Abrupt onset, often waking from sleep or after exercise, with nausea and vomiting, a tender high-riding testis lying horizontally and an absent cremasteric reflex. Previous brief episodes suggest intermittent torsion.",
      },
      claims: ["MHP-SCR-010"],
    },
    {
      id: "transil",
      kind: "sign",
      label: "Can get above it, separate from the testis, transilluminates",
      from: [{ id: "fluid", verb: "is shown by", type: "reveals" }],
      why: "Getting above the swelling excludes a hernia; a hydrocele surrounds the testis and transilluminates; an epididymal cyst is separate and transilluminates; a varicocele feels like a bag of worms and empties lying flat.",
      claims: ["MHP-SCR-010"],
    },
    {
      id: "markers",
      kind: "lab",
      label: "Solid intratesticular mass on ultrasound; raised AFP, beta-hCG or LDH",
      from: [{ id: "tumour", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A scan shows a solid lump inside the testicle, and blood tests may show tumour chemicals.",
        student: "Ultrasound confirms an intratesticular solid lesion. AFP is raised in non-seminomatous tumours (not pure seminoma); beta-hCG can be raised in both; LDH reflects tumour burden. Normal markers do not exclude cancer.",
      },
      claims: ["MHP-SCR-020"],
    },
    {
      id: "loss",
      kind: "complication",
      label: "Testicular infarction and loss; spread of tumour or abscess",
      from: [
        { id: "torsion", verb: "if delayed, causes", type: "risk" },
        { id: "infect", verb: "can progress to", type: "risk" },
      ],
      why: "Prolonged torsion infarcts the testis, with reduced fertility potential. Untreated epididymo-orchitis can form an abscess; delayed diagnosis of a tumour allows spread to retroperitoneal nodes and lungs.",
      claims: ["MHP-SCR-010"],
    },
  ],
  mindMap: [
    { label: "Acute painful", items: ["Testicular torsion", "Torsion of testicular appendage", "Epididymo-orchitis", "Mumps orchitis", "Trauma and haematoma", "Strangulated hernia"] },
    { label: "Painless swelling", items: ["Hydrocele", "Epididymal cyst", "Varicocele", "Inguinoscrotal hernia"] },
    { label: "Testicular mass", items: ["Seminoma", "Non-seminomatous germ cell tumour", "Lymphoma in older men"] },
    { label: "Referred pain", items: ["Ureteric colic", "Abdominal aortic aneurysm", "Inguinal nerve entrapment"] },
    { label: "Red flags", items: ["Sudden severe pain in a young male", "Vomiting with scrotal pain", "Hard intratesticular lump", "Varicocele that does not empty lying down", "Fever with spreading scrotal redness"] },
    { label: "Key tests", items: ["Surgical exploration if torsion suspected", "Urinalysis and first-void urine NAAT", "Scrotal ultrasound", "AFP, beta-hCG, LDH"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden severe testicular pain, often with lower abdominal pain and vomiting", node: "acute", presents: ["abdominal-pain", "vomiting"] },
      { text: "Gradual pain and swelling with dysuria, frequency or urethral discharge", node: "infect", presents: ["urinary-symptoms", "urethral-discharge-and-genital-ulcers-warts"] },
      { text: "Painless scrotal swelling, heavy or dragging", node: "fluid" },
      { text: "Painless hard lump in the testis, sometimes a dull ache", node: "tumour" },
      { text: "Groin swelling extending into the scrotum, worse on standing or coughing", node: "fluid", presents: ["lump-in-groin"] },
    ],
    signs: [
      { text: "High-riding, horizontal, very tender testis; absent cremasteric reflex", node: "acute" },
      { text: "Tender, swollen epididymis behind the testis; fever", node: "infect", presents: ["fever"] },
      { text: "Transilluminating swelling; can get above it", node: "transil" },
      { text: "Hard, irregular, non-tender mass within the testis", node: "tumour" },
      { text: "Gynaecomastia or abdominal mass with a testicular lump", node: "markers", presents: ["gynaecomastia", "abdominal-mass"] },
    ],
    labs: [
      { text: "Leucocytes and nitrites in urine; positive NAAT for chlamydia or gonorrhoea", node: "infect", claims: ["MHP-SCR-020"] },
      { text: "Raised AFP, beta-hCG or LDH", node: "markers", claims: ["MHP-SCR-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment; if torsion is suspected, urgent surgical review for exploration without waiting for imaging",
        shows: {
          beginner: "If the testicle might be twisted, the surgeon looks directly rather than waiting for a scan.",
          student: "Torsion is a clinical diagnosis; imaging must not delay exploration. A normal-looking Doppler does not exclude intermittent or partial torsion.",
        },
        node: "torsion",
        claims: ["MHP-SCR-001"],
      },
      { test: "Urinalysis, midstream urine culture and first-void urine nucleic acid amplification test (NAAT) for chlamydia and gonorrhoea", shows: "Supports epididymo-orchitis and identifies the organism; urethral swab if discharge.", node: "infect", claims: ["MHP-SCR-001", "MHP-SCR-020"] },
    ],
    confirmatory: [
      { test: "Scrotal ultrasound with Doppler (urgent for any testicular mass)", shows: "Intratesticular solid mass versus extratesticular cyst, hydrocele or varicocele; inflamed epididymis; abscess.", node: "markers", claims: ["MHP-SCR-002", "MHP-SCR-020"] },
      { test: "Tumour markers: AFP, beta-hCG and LDH before orchidectomy", shows: "Support the diagnosis, help classify the tumour and act as a baseline for follow-up.", node: "markers", claims: ["MHP-SCR-020"] },
    ],
    definitive: [
      { test: "Scrotal exploration (suspected torsion); radical inguinal orchidectomy with histology (suspected tumour); staging CT", shows: "Confirms torsion and viability; tumour type; spread to nodes, lungs or elsewhere.", node: "loss", claims: ["MHP-SCR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected torsion: analgesia, nil by mouth, immediate urology or paediatric surgical referral for scrotal exploration, detorsion and fixation of both testes (orchidectomy if non-viable)", claims: ["MHP-SCR-001", "MHP-SCR-020"] },
    ],
    firstLine: [
      { action: "Epididymo-orchitis: antibiotics guided by likely organism (cover for gonorrhoea and chlamydia if sexually acquired; for enteric organisms if urinary source), analgesia, scrotal support; sexual health referral and partner notification", claims: ["MHP-SCR-020"] },
      { action: "Suspected testicular cancer: urgent suspected cancer referral to urology", claims: ["MHP-SCR-003", "MHP-SCR-020"] },
    ],
    definitive: [
      { action: "Testicular cancer: radical inguinal orchidectomy, then surveillance, chemotherapy or radiotherapy by type and stage; offer sperm banking before treatment", claims: ["MHP-SCR-020"] },
      { action: "Benign swelling: reassure if asymptomatic; surgery for large or symptomatic hydroceles, cysts, varicoceles; refer hernias for repair", claims: ["MHP-SCR-002", "MHP-SCR-020"] },
    ],
    escalation: [
      { action: "Any doubt about torsion: explore. Abscess, Fournier gangrene or sepsis: urgent urology and senior review. Right-sided or non-emptying varicocele: image the kidney", claims: ["MHP-SCR-001", "MHP-SCR-020"] },
    ],
  },
  reasoning: [
    { answer: "The testis hangs on its vascular cord inside the tunica vaginalis, with visceral pain referred to around T10." },
    { answer: "The cord twists, infection ascends, fluid or veins collect around the testis, a hernia descends, or germ cells form a tumour." },
    { answer: "Infarction of the testis within hours in torsion; abscess in infection; spread of tumour if missed." },
    { answer: "Onset and severity of pain, vomiting, urinary and sexual history, whether you can get above it, whether it is in or separate from the testis, and transillumination." },
    { answer: "Acute pain: torsion (most dangerous), epididymo-orchitis, torsion of an appendage, trauma, referred ureteric pain. Swelling: hydrocele, cyst, varicocele, hernia; testicular cancer (dangerous)." },
    { answer: "Sudden severe pain in a young male, vomiting, a high horizontal testis, a hard intratesticular lump, spreading scrotal cellulitis." },
    { answer: "Explore suspected torsion immediately; treat infection by likely organism; refer a testicular mass urgently; reassure or repair benign swellings." },
    { answer: "Age, sexual history, speed of onset, viability at surgery, tumour markers and stage change the plan." },
  ],
  twist: {
    change: "Instead, a 26-year-old man notices a painless, hard lump on the front of his right testis while showering. There is no tenderness or fever, and you cannot separate the lump from the testis.",
    consequence: "Testicular cancer is the concern. Arrange urgent scrotal ultrasound and tumour markers (AFP, beta-hCG, LDH) and refer urgently to urology; discuss sperm banking before orchidectomy.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a boy with testicular torsion may complain mainly of lower abdominal pain and vomiting.",
      prompt: "Where does the testis come from in development, and what nerve supply does it bring?",
      keyPoints: ["Testis develops near the kidney", "Descends carrying its vessels and nerves", "Visceral afferents enter around T10", "Pain referred to periumbilical and lower abdomen", "Visceral pain triggers nausea and vomiting"],
      model: "The testis develops high on the posterior abdominal wall and descends carrying its blood supply and visceral innervation from about T10. Ischaemic visceral pain is referred to the dermatome of that segment around the umbilicus and lower abdomen and is accompanied by autonomic effects such as nausea and vomiting. Always examine the testes in a boy with abdominal pain.",
      rule: "Boy with abdominal pain: examine the testes.",
    },
    q2: {
      kind: "recognition",
      stem: "A 16-year-old has had 2 hours of sudden right testicular pain after football. He has vomited. The right testis is high and very tender and the cremasteric reflex is absent.",
      prompt: "What is the most dangerous diagnosis and what is the next step?",
      keyPoints: ["Sudden onset in adolescent", "Vomiting", "High-riding tender testis", "Absent cremasteric reflex", "Torsion: immediate exploration"],
      model: "Testicular torsion. Give analgesia and refer immediately for scrotal exploration, detorsion and bilateral fixation; do not delay for ultrasound.",
      answerLabel: "Testicular torsion",
      rule: "Sudden pain, young testis: theatre, not scanner.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 40-year-old man has a soft, painless scrotal swelling. You can get above it, it surrounds the testis, which cannot be felt separately, and it glows when a torch is held against it.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Hydrocele", why: "Correct. Transilluminating fluid surrounding the testis, above which you can get." },
        { text: "Epididymal cyst", why: "Also transilluminates but is separate from, and usually above and behind, the testis.", errorType: "discrimination" },
        { text: "Inguinoscrotal hernia", why: "You cannot get above a hernia.", errorType: "discrimination" },
        { text: "Varicocele", why: "Feels like a bag of worms, does not transilluminate and empties lying down.", errorType: "discrimination" },
        { text: "Testicular tumour", why: "A solid intratesticular mass that does not transilluminate, though a tumour can cause a secondary hydrocele.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Can get above it plus transillumination plus a testis that cannot be felt separately points to hydrocele; ultrasound checks the testis behind it.",
      rule: "Above it, glows, testis hidden: hydrocele.",
    },
    q4: {
      kind: "investigation",
      stem: "A 24-year-old sexually active man has 3 days of increasing right scrotal pain with dysuria. The epididymis is tender and swollen; the testis lies normally and the cremasteric reflex is present.",
      lead: "Which investigation is most useful?",
      options: [
        { text: "First-void urine NAAT for chlamydia and gonorrhoea", why: "Correct. In younger sexually active men epididymo-orchitis is usually sexually acquired." },
        { text: "Serum AFP and beta-hCG", why: "Tumour markers are for a suspected testicular tumour.", errorType: "application" },
        { text: "CT abdomen and pelvis", why: "Not indicated for uncomplicated epididymo-orchitis.", errorType: "application" },
        { text: "Prostate-specific antigen", why: "Not relevant to this presentation.", errorType: "knowledge" },
        { text: "Blood cultures only", why: "Only if systemically unwell; they do not identify sexually transmitted organisms.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Gradual onset, urinary symptoms and a tender epididymis suggest epididymo-orchitis; NAAT guides treatment and partner notification.",
      rule: "Young man, epididymitis: test for STIs.",
    },
    q5: {
      kind: "management",
      stem: "A 13-year-old boy has had 3 hours of severe left testicular pain with vomiting. Examination suggests torsion. The radiology department offers an ultrasound in 2 hours.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Immediate scrotal exploration with detorsion and bilateral fixation", why: "Correct. Torsion is a clinical diagnosis and salvage is time-critical." },
        { text: "Wait for the ultrasound to confirm", why: "Imaging delays surgery and a normal scan does not exclude torsion.", errorType: "sequencing" },
        { text: "Antibiotics for epididymo-orchitis", why: "Sudden onset with vomiting in an adolescent points to torsion.", errorType: "discrimination" },
        { text: "Analgesia and review in the morning", why: "Delay risks losing the testis.", errorType: "threshold" },
        { text: "Fix only the affected testis", why: "The predisposing anatomy is often bilateral, so both are fixed.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Suspected torsion goes straight to theatre; both testes are fixed because the bell-clapper deformity is usually bilateral.",
      rule: "Torsion: explore both, now.",
      safetyCritical: true,
    },
  },
  levels: {
    "Testis hangs on its cord, with visceral pain referred to the groin and abdomen": { beginner: "The testicle hangs on a cord" },
    "Spermatic cord twists, blocking venous then arterial flow (torsion)": { beginner: "The cord twists" },
    "Ascending infection inflames the epididymis and testis (epididymo-orchitis)": { beginner: "Infection travels up" },
    "Fluid or veins collect around the testis (hydrocele, cyst, varicocele, hernia)": { beginner: "Fluid, veins or bowel cause swelling" },
    "Germ cells transform into a testicular tumour": { beginner: "A cancer grows in the testicle" },
    "Sudden severe pain with vomiting; high, horizontal testis": { beginner: "Sudden bad pain and vomiting" },
    "Can get above it, separate from the testis, transilluminates": { beginner: "Fluid lumps glow with a torch" },
    "Solid intratesticular mass on ultrasound; raised AFP, beta-hCG or LDH": { beginner: "Scan and blood markers show a tumour" },
    "Testicular infarction and loss; spread of tumour or abscess": { beginner: "The testicle can die or cancer spread" },
  },
  enquiry: {
    opening: "Testicular cancer is one of the most curable solid cancers, yet why it has become more common in young men over recent decades is still not explained.",
    questions: [
      {
        question: "Why has the incidence of testicular germ cell tumours risen?",
        status: "debated",
        answer: {
          beginner: "Scientists think something that happens while a baby boy is developing in the womb may matter, but the exact cause is not known.",
          student: "Germ cell tumours arise from germ cell neoplasia in situ, thought to originate in fetal life. Undescended testis and family history are established risk factors; environmental exposures in pregnancy have been proposed.",
          advanced: "The 'testicular dysgenesis' hypothesis links cryptorchidism, hypospadias, poor semen quality and germ cell tumours to disturbed fetal testis development, but which exposures, if any, drive the trend is unresolved.",
        },
        discriminate: "Do cohorts with measured exposures in pregnancy show a dose-related risk of germ cell tumours in sons?",
        limits: "Long latency, rare outcome and difficulty measuring exposures decades earlier.",
        claims: ["MHP-SCR-010"],
      },
    ],
  },
  sources: [S.ng12, S.cksScrotal, S.ukGuidance, S.textbook],
  claims: [
    { id: "MHP-SCR-010", text: "Descent, blood supply and visceral innervation of the testis with referred pain; mechanism of torsion and the bell-clapper deformity; ascending infection in epididymo-orchitis by age group; hydrocele, epididymal cyst, varicocele and inguinoscrotal hernia and how to tell them apart on examination; germ cell tumours and their risk factors; complications of delayed diagnosis; uncertain causes of rising incidence. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MHP-SCR-001", text: "Suspect testicular torsion in anyone with acute scrotal pain and/or swelling before other causes are considered. Assessment covers the pain history, swelling, previous episodes, systemic symptoms, sexual history, trauma and urinary symptoms, and examination of the scrotum and groins (testicular lie, size, tenderness, transillumination), with STI or UTI tests if indicated. Arrange emergency admission to urology or paediatric surgery for suspected torsion, strangulated hernia, severe epididymo-orchitis with possible sepsis or abscess, or a haematocele after acute trauma.", source: "nice-cks-scrotal-pain-swelling", locator: "CKS Scrotal pain and swelling: Summary", review: "unreviewed" },
    { id: "MHP-SCR-002", text: "Suspect testicular torsion first in any acute scrotal pain or swelling. Examine testicular lie, size, consistency, transillumination and the groins. Arrange urgent scrotal ultrasound for non-acute swelling when the diagnosis is uncertain, symptoms persist or are unexplained, it is unclear whether a swelling is testicular, a hydrocele occurs at age 18 to 40, or after trauma with pain. Emergency admission for suspected torsion or strangulated hernia. Refer hydrocele to paediatric surgery or urology depending on age, size and symptoms.", source: "nice-cks-scrotal-pain-swelling", locator: "CKS Scrotal pain and swelling: Summary", review: "unreviewed" },
    { id: "MHP-SCR-003", text: "NICE NG12 (updated April 2026): consider a suspected cancer pathway referral for a non-painful enlargement or change in shape or texture of the testis, and consider an urgent direct access ultrasound for unexplained or persistent testicular symptoms.", source: "nice-ng12", locator: "Recommendations 1.6.7 and 1.6.8", review: "unreviewed" },
    { id: "MHP-SCR-020", text: "Torsion as a clinical diagnosis with immediate exploration, detorsion and bilateral fixation without waiting for imaging, and salvage falling after about 6 hours; urinalysis, culture and first-void NAAT for epididymo-orchitis with antibiotics by likely organism, sexual health referral and partner notification; urgent scrotal ultrasound and AFP, beta-hCG and LDH for a testicular mass; urgent suspected cancer referral, radical inguinal orchidectomy, staging and sperm banking; surgery for symptomatic benign swellings; imaging the kidney for a non-emptying or right-sided varicocele; escalation for abscess or Fournier gangrene. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
