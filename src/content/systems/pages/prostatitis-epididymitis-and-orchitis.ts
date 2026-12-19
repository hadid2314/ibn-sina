import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Prostatitis, epididymitis and orchitis. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; not yet checked against NICE or other UK guidance.
 */
export const prostatitisEpididymitisAndOrchitis: TopicPage = {
  slug: "prostatitis-epididymitis-and-orchitis",
  vignette: {
    text:
      "A 24-year-old man has had an aching, swollen left side of the scrotum that has built up over three days. It hurts to walk. He has noticed a little clear discharge from the penis and stinging when he passes urine. He has a new partner. The swelling is at the back of the testis, it is very tender, the testis lies normally and stroking the inner thigh still makes it rise. His temperature is 37.9 °C.",
    question: "Why has an infection that began in the urethra ended up at the back of the testis, and what must be ruled out first?",
    reveal:
      "Acute epididymo-orchitis, most likely sexually acquired. Organisms from the urethra travel backwards along the vas deferens to the epididymis, which swells and becomes painful over days. Testicular torsion must be excluded first: if it cannot be, he needs urgent surgical exploration. Otherwise test urine and a urethral sample for chlamydia and gonorrhoea, treat with antibiotics that cover both without waiting for results, and arrange testing and treatment for partners.",
  },
  summary: {
    beginner:
      "Germs that get into the tube you pass urine through can travel backwards into the prostate gland or into the coiled tube behind the testicle. The prostate infection causes fever, pain between the legs and painful, difficult peeing. The testicle infection causes a sore, swollen scrotum that builds up over days. In younger men the germs are usually caught through sex; in older men they usually come from the bladder. Antibiotics treat both. Sudden severe testicle pain is different: it may be a twisted testicle and is an emergency.",
    student:
      "Epididymo-orchitis is inflammation of the epididymis, with or without the testis, usually from retrograde spread of infection. In sexually active younger men the usual organisms are Chlamydia trachomatis and Neisseria gonorrhoeae; in older men, and after catheters or instrumentation, enteric organisms such as Escherichia coli from a urinary tract infection (UTI). Onset is over days, with a tender swollen epididymis and a preserved cremasteric reflex. Torsion is the key differential and is excluded clinically or by exploration. Send mid-stream urine (MSU) and nucleic acid amplification tests (NAATs) for chlamydia and gonorrhoea, then treat empirically by likely organism. Mumps causes an isolated viral orchitis a few days after parotitis. Acute bacterial prostatitis presents with fever, perineal pain, voiding symptoms and an exquisitely tender prostate, and needs a prolonged course of an antibiotic that penetrates the prostate. Chronic prostatitis (chronic pelvic pain syndrome) is pelvic or perineal pain with urinary symptoms lasting more than three months.",
    advanced:
      "The age rule is a proxy for the sexual and urological history, which matters more: enteric organisms cause sexually acquired epididymitis in men who have insertive anal sex, and a young man with no sexual risk and a structural urinary tract problem behaves like an older one. Most chronic prostatitis is not demonstrably bacterial; pain is thought to involve pelvic floor dysfunction, neural sensitisation and psychosocial factors, which is why repeated antibiotics disappoint. In children, epididymitis is uncommon, and torsion of a testicular appendage and true torsion dominate the differential.",
  },
  normal: {
    beginner:
      "Sperm are made in the testicle, mature in a coiled tube behind it called the epididymis, and travel up a tube called the vas to join the urine tube inside the prostate gland. Urine and semen normally flow outwards, which keeps germs out.",
    student:
      "The epididymis lies posterolateral to the testis and drains through the vas deferens to the ejaculatory ducts, which open into the prostatic urethra alongside the prostatic ducts. Antegrade flow of urine and semen, the length of the male urethra and antibacterial prostatic secretions protect against ascending infection.",
    advanced:
      "Prostatic ducts in the peripheral zone enter the urethra obliquely and are prone to intraprostatic urinary reflux. The acini lie behind a lipid epithelial barrier with an acidic interior, so only lipid-soluble antibiotics reach useful concentrations once acute inflammation settles.",
  },
  keyPoints: [
    "Scrotal pain building over days with a tender epididymis and an intact cremasteric reflex: epididymo-orchitis.",
    "Sudden severe testicular pain is torsion until proven otherwise; do not wait for imaging if it cannot be excluded.",
    "Sexual history decides the likely organism more reliably than age alone.",
    "Acute prostatitis: fever, perineal pain, voiding symptoms and a very tender prostate; needs a prolonged antibiotic course.",
    "Mumps orchitis follows parotitis by a few days in post-pubertal males.",
    "Sexually acquired infection: test, treat, and notify partners.",
  ],
  mechanism: [
    {
      id: "organism",
      kind: "trigger",
      label: "Sexually acquired or urinary organisms in the urethra",
      why: {
        beginner: "Germs arrive either through sex or from an infection in the bladder.",
        student: "Chlamydia and gonorrhoea in sexually active men; E. coli and other enteric organisms with UTI, bladder outflow obstruction, catheters, instrumentation or insertive anal sex.",
      },
      claims: ["MH-PEO-010"],
    },
    {
      id: "mumps",
      kind: "trigger",
      label: "Mumps virus in the blood after puberty",
      why: {
        beginner: "The mumps virus travels in the blood and can settle in the testicle.",
        student: "Haematogenous viral orchitis, typically several days after parotitis, in unvaccinated post-pubertal males. The epididymis is spared at first.",
      },
      claims: ["MH-PEO-010"],
    },
    {
      id: "ascend",
      kind: "process",
      label: "Retrograde spread into prostatic ducts or along the vas",
      from: [{ id: "organism", verb: "travel backwards by", type: "causes" }],
      predict: "The vas runs from the urethra to the tail of the epididymis. Which part of the scrotal contents will become tender first?",
      why: {
        beginner: "The germs travel the wrong way up the tubes that normally carry semen.",
        student: "Infected urine refluxes into the prostatic and ejaculatory ducts. Spread along the vas reaches the tail of the epididymis first, then the whole epididymis and the testis.",
      },
      claims: ["MH-PEO-010"],
    },
    {
      id: "inflame",
      kind: "process",
      label: "Acute inflammation of the prostate, epididymis or testis",
      from: [
        { id: "ascend", verb: "seeds", type: "causes" },
        { id: "mumps", verb: "directly infects the testis, causing", type: "causes" },
      ],
      why: {
        beginner: "The body sends blood and white cells to fight the germs, so the tissue swells and hurts.",
        student: "Neutrophil infiltration and oedema within a tight capsule raise tissue pressure. In the testis the unyielding tunica albuginea means swelling can compromise blood supply.",
      },
      claims: ["MH-PEO-010"],
    },
    {
      id: "scrotal",
      kind: "symptom",
      label: "Unilateral scrotal pain and swelling over days",
      from: [{ id: "inflame", verb: "in the epididymis is felt as", type: "causes" }],
      why: {
        beginner: "The swollen tube behind the testicle aches and the scrotum becomes red and puffy. It builds up over days, not minutes.",
        student: "Gradual onset, often with urethral discharge or dysuria. The epididymis is tender and thickened, the testis lies normally, the cremasteric reflex is present and a reactive hydrocele may form. Relief on elevation is unreliable.",
      },
      claims: ["MH-PEO-010"],
    },
    {
      id: "prostate",
      kind: "sign",
      label: "Fever, perineal pain and a tender, boggy prostate",
      from: [{ id: "inflame", verb: "in the prostate produces", type: "causes" }],
      why: {
        beginner: "A swollen prostate hurts between the legs, squeezes the urine tube and makes the man feverish and unwell.",
        student: "Perineal, suprapubic, penile or rectal pain, dysuria, frequency, poor stream and pain on ejaculation or defaecation. Gentle rectal examination finds a hot, swollen, exquisitely tender gland.",
      },
      claims: ["MH-PEO-010"],
    },
    {
      id: "urine",
      kind: "lab",
      label: "Pyuria, positive urine culture or positive NAAT",
      from: [{ id: "ascend", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Tests on urine find white cells and the germ responsible.",
        student: "Dipstick leucocytes and nitrites and a positive MSU point to enteric organisms. A first-void urine NAAT detects chlamydia and gonorrhoea; microscopy of a urethral smear shows urethritis.",
      },
      claims: ["MH-PEO-020"],
    },
    {
      id: "abscess",
      kind: "complication",
      label: "Abscess, sepsis or acute urinary retention",
      from: [{ id: "inflame", verb: "if severe or untreated leads to", type: "risk" }],
      why: {
        beginner: "Pus can collect, infection can spread into the blood, and a swollen prostate can block the flow of urine completely.",
        student: "Scrotal or prostatic abscess, bacteraemia from the highly vascular prostate, and retention from prostatic oedema. Failure to improve within a few days should prompt imaging.",
      },
      claims: ["MH-PEO-010"],
    },
    {
      id: "late",
      kind: "complication",
      label: "Testicular atrophy, reduced fertility and chronic pain",
      from: [{ id: "inflame", verb: "can heal with scarring, causing", type: "risk" }],
      why: {
        beginner: "Scarring can block the sperm tube or shrink the testicle, and pain can linger.",
        student: "Epididymal obstruction, testicular infarction or atrophy (notably after mumps orchitis, though sterility is uncommon), chronic epididymitis and chronic prostatitis.",
      },
      claims: ["MH-PEO-010"],
    },
  ],
  mindMap: [
    { label: "Organisms", items: ["Chlamydia trachomatis", "Neisseria gonorrhoeae", "Escherichia coli and other enteric organisms", "Mumps virus", "Tuberculosis (rare)"] },
    { label: "Risk factors", items: ["New or multiple partners", "Insertive anal sex", "Bladder outflow obstruction", "Catheter or instrumentation", "Prostate biopsy", "No mumps vaccination"] },
    { label: "Scrotal differentials", items: ["Testicular torsion", "Torsion of a testicular appendage", "Testicular tumour", "Strangulated inguinal hernia", "Trauma", "Fournier gangrene"] },
    { label: "Prostatitis types", items: ["Acute bacterial", "Chronic bacterial", "Chronic pelvic pain syndrome", "Asymptomatic inflammation"] },
    { label: "Complications", items: ["Abscess", "Sepsis", "Urinary retention", "Atrophy", "Subfertility", "Chronic pain"] },
  ],
  presentation: {
    symptoms: [
      { text: "Scrotal pain and swelling on one side, building over days", node: "scrotal", presents: ["scrotal-testicular-pain-and-or-lump-swelling"] },
      { text: "Urethral discharge or dysuria", node: "organism", presents: ["urethral-discharge-and-genital-ulcers-warts", "urinary-symptoms"] },
      { text: "Perineal, pelvic or rectal pain with frequency, urgency and poor stream", node: "prostate", presents: ["pelvic-pain", "urinary-symptoms"] },
      { text: "Fever and rigors", node: "inflame", presents: ["fever"] },
      { text: "Parotid swelling a few days before testicular pain", node: "mumps" },
    ],
    signs: [
      { text: "Tender, thickened epididymis; testis in normal lie; cremasteric reflex present", node: "scrotal" },
      { text: "Red, oedematous scrotal skin, sometimes a reactive hydrocele", node: "inflame" },
      { text: "Hot, swollen, very tender prostate on gentle rectal examination", node: "prostate" },
      { text: "Palpable bladder if retention has developed", node: "abscess" },
    ],
    labs: [
      { text: "Urine dipstick positive for leucocytes, with or without nitrites", node: "urine" },
      { text: "Positive NAAT for chlamydia or gonorrhoea, or positive urine culture", node: "urine" },
      { text: "Raised white cell count and C-reactive protein; prostate-specific antigen is raised by prostatitis and misleading if measured now", node: "inflame" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment aimed at excluding torsion",
        shows: {
          beginner: "A twisted testicle hurts suddenly and severely. If the doctor cannot be sure, the man goes to theatre without waiting for scans.",
          student: "Sudden onset, a high-riding or horizontal testis, absent cremasteric reflex, nausea and vomiting, and a young patient favour torsion. If it cannot be excluded, refer for immediate surgical exploration.",
        },
        node: "scrotal",
        claims: ["MH-PEO-020"],
      },
      { test: "Urine dipstick and mid-stream urine for culture", shows: "Evidence of urinary infection and the organism and sensitivities to guide treatment.", node: "urine", claims: ["MH-PEO-001", "MH-PEO-020"] },
      { test: "First-void urine NAAT for chlamydia and gonorrhoea; urethral smear and gonococcal culture where available", shows: "Sexually acquired infection. Culture gives gonococcal antibiotic sensitivities.", node: "urine", claims: ["MH-PEO-020"] },
    ],
    confirmatory: [
      { test: "Bloods (full blood count, C-reactive protein, renal function) and blood cultures if systemically unwell", shows: "Severity and bacteraemia, particularly in acute prostatitis.", node: "inflame", claims: ["MH-PEO-020"] },
      { test: "Scrotal ultrasound with Doppler", shows: "An enlarged, hyperaemic epididymis; also abscess or an underlying tumour when the picture is atypical or not settling. It must not delay exploration for suspected torsion.", node: "abscess", claims: ["MH-PEO-020"] },
    ],
    definitive: [
      { test: "Imaging of the prostate (transrectal ultrasound, CT or MRI) when fever persists despite treatment", shows: "Prostatic abscess needing drainage.", node: "abscess", claims: ["MH-PEO-020"] },
      { test: "Urological assessment of the urinary tract after enteric epididymo-orchitis or prostatitis", shows: "Bladder outflow obstruction or a structural abnormality that allowed the infection.", node: "organism", claims: ["MH-PEO-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "If torsion cannot be excluded: urgent urology or surgical referral for scrotal exploration", claims: ["MH-PEO-020"] },
      { action: "Sepsis, inability to take oral antibiotics, acute retention or suspected abscess: admit for intravenous antibiotics and fluids; relieve retention (suprapubic catheterisation is traditionally preferred in acute prostatitis)", claims: ["MH-PEO-001", "MH-PEO-020"] },
    ],
    firstLine: [
      { action: "Epididymo-orchitis, probably sexually acquired: empirical treatment covering gonorrhoea and chlamydia (standard UK teaching is intramuscular ceftriaxone with a course of oral doxycycline), ideally through a sexual health clinic", claims: ["MH-PEO-020"] },
      { action: "Epididymo-orchitis, probably enteric: an oral quinolone such as ofloxacin, after discussing its safety warnings, adjusted to the urine culture", claims: ["MH-PEO-020"] },
      { action: "Acute bacterial prostatitis: midstream urine for culture first, then oral ciprofloxacin or ofloxacin (trimethoprim with specialist advice if a fluoroquinolone is unsuitable) for 14 days, then review and stop or continue for a further 14 days; paracetamol with or without a weak opioid, or ibuprofen, for pain", claims: ["MH-PEO-001"] },
      { action: "Analgesia, scrotal support and rest; mumps orchitis is managed supportively", claims: ["MH-PEO-020"] },
    ],
    definitive: [
      { action: "Sexually acquired infection: full sexually transmitted infection screen, partner notification, and no sex until patient and partners have completed treatment", claims: ["MH-PEO-020"] },
      { action: "Review within a few days: no improvement means reconsider the diagnosis (torsion, tumour, abscess) and arrange ultrasound", claims: ["MH-PEO-020"] },
      { action: "Chronic prostatitis or chronic pelvic pain syndrome: explanation, analgesia, a trial of an alpha-blocker for voiding symptoms, and a multimodal approach to pain rather than repeated antibiotics", claims: ["MH-PEO-020"] },
    ],
    escalation: [
      { action: "Abscess: surgical or image-guided drainage. Persistent testicular lump after treatment: ultrasound to exclude tumour", claims: ["MH-PEO-020"] },
      { action: "Recurrent or enteric infection: urology referral to look for an underlying cause", claims: ["MH-PEO-020"] },
    ],
  },
  reasoning: [
    { answer: "Urine and semen flow outwards through the vas, ejaculatory ducts and urethra, which keeps the prostate and epididymis sterile." },
    { answer: "Organisms from the urethra or bladder travel backwards into the prostatic ducts or along the vas; mumps reaches the testis through the blood." },
    { answer: "Acute inflammation in an enclosed organ: swelling, pain and fever, with risks of abscess, sepsis, retention, atrophy and subfertility." },
    { answer: "Epididymo-orchitis: one-sided scrotal pain and swelling over days, often with urethritis or UTI symptoms. Prostatitis: fever, perineal pain, voiding symptoms and a tender prostate." },
    { answer: "Testicular torsion, torsion of an appendage, testicular tumour, strangulated hernia, trauma, Fournier gangrene; for prostatitis, cystitis, pyelonephritis and benign prostatic enlargement." },
    { answer: "Sudden severe pain, a high-riding testis, an absent cremasteric reflex, sepsis, retention, or spreading skin necrosis all need same-day surgical assessment." },
    { answer: "Exclude torsion, sample for organisms, then treat empirically by the likely source (sexual or enteric) with antibiotics that reach the tissue, and treat partners." },
    { answer: "Failure to settle in a few days (abscess, tumour, wrong diagnosis), enteric organisms (look for a urinary tract cause), and symptoms beyond three months (chronic pelvic pain syndrome, managed differently)." },
  ],
  twist: {
    change: "The same man's pain instead began suddenly two hours ago during football, he has vomited twice, the testis sits high and the cremasteric reflex is absent.",
    consequence: "This is testicular torsion until proven otherwise. He needs immediate surgical exploration, because the testis is salvageable only for a few hours; antibiotics and an ultrasound request would waste that time.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a urethral infection produces a swollen, tender epididymis.",
      prompt: "Trace the route the organism takes.",
      keyPoints: ["Organism in the urethra (sexually acquired or urinary)", "Retrograde spread through the ejaculatory duct and vas deferens", "Reaches the tail of the epididymis first", "Acute inflammation and oedema cause gradual pain and swelling"],
      model: "Organisms in the urethra pass backwards through the ejaculatory ducts and along the vas deferens to the tail of the epididymis. Acute inflammation there causes swelling and pain that build over days and can extend to the whole epididymis and the testis.",
      rule: "Infection runs backwards along the vas.",
    },
    q2: {
      kind: "recognition",
      stem: "A 68-year-old man with a poor urinary stream has two days of fever, rigors, pain between the scrotum and anus, and stinging and difficulty passing urine. Gentle rectal examination finds a hot, swollen, exquisitely tender prostate.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Systemic upset with fever", "Perineal pain", "Voiding symptoms", "Tender, boggy prostate"],
      model: "Acute bacterial prostatitis, usually from enteric organisms. Send urine for culture, assess for sepsis and retention, and start a prolonged course of an antibiotic that penetrates the prostate.",
      answerLabel: "Acute bacterial prostatitis",
      rule: "Fever, perineal pain and a tender prostate.",
    },
    q3: {
      kind: "management",
      stem: "A 16-year-old boy has had severe left testicular pain for three hours with vomiting. The testis is high in the scrotum and extremely tender, and the cremasteric reflex is absent. Urinalysis is normal.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Immediate referral for surgical exploration of the scrotum", why: "Correct. Torsion cannot be excluded and the testis has only hours." },
        { text: "Oral antibiotics and review in 48 hours", why: "Treats epididymo-orchitis, which has a gradual onset and an intact reflex.", errorType: "discrimination" },
        { text: "Outpatient scrotal ultrasound", why: "Imaging must not delay exploration when torsion is likely.", errorType: "sequencing" },
        { text: "Send a first-void urine NAAT and await the result", why: "Appropriate for suspected sexually acquired infection, not for this picture.", errorType: "application" },
        { text: "Analgesia and scrotal support", why: "Supportive care alone risks losing the testis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Sudden onset, vomiting, a high-riding testis and an absent cremasteric reflex indicate torsion; exploration is both the test and the treatment.",
      rule: "Sudden testicular pain: explore, do not image.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A 72-year-old man with a long-term urinary catheter develops a painful swollen right hemiscrotum over four days. The epididymis is tender and the urine dipstick shows leucocytes and nitrites.",
      lead: "Which organism is most likely?",
      options: [
        { text: "Escherichia coli", why: "Correct. Enteric urinary organisms are the usual cause in older men and after catheterisation." },
        { text: "Chlamydia trachomatis", why: "The usual cause in sexually active younger men; less likely with a catheter and a nitrite-positive urine.", errorType: "discrimination" },
        { text: "Neisseria gonorrhoeae", why: "Sexually acquired and usually accompanied by purulent urethral discharge.", errorType: "discrimination" },
        { text: "Mumps virus", why: "Causes orchitis after parotitis, without urinary infection.", errorType: "knowledge" },
        { text: "Staphylococcus saprophyticus", why: "A cause of cystitis in young women.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "The source predicts the organism: a catheter and an infected urine point to enteric bacteria ascending from the bladder.",
      rule: "Catheter or UTI: think enteric.",
    },
    q5: {
      kind: "management",
      stem: "A 26-year-old man has four days of right scrotal pain and urethral discharge. The epididymis is tender, the cremasteric reflex is present and torsion has been confidently excluded. Samples have been sent.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Empirical antibiotics covering gonorrhoea and chlamydia now, with partner notification", why: "Correct. Treat on clinical grounds and manage contacts." },
        { text: "Wait for the NAAT result before treating", why: "Delay risks abscess and reduced fertility; treatment is empirical.", errorType: "sequencing" },
        { text: "A short course of trimethoprim", why: "Covers urinary organisms, not the likely sexually acquired ones.", errorType: "application" },
        { text: "Scrotal support and review in a week without antibiotics", why: "Supportive care alone is for viral orchitis.", errorType: "knowledge" },
        { text: "Urgent prostate-specific antigen test", why: "Not relevant, and raised by any genitourinary inflammation.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Urethral discharge in a sexually active young man makes chlamydia or gonorrhoea likely; standard UK teaching is to treat both at presentation and involve sexual health services.",
      rule: "Treat the man and his partners.",
    },
  },
  levels: {
    "Sexually acquired or urinary organisms in the urethra": { beginner: "Germs get into the urine tube" },
    "Mumps virus in the blood after puberty": { beginner: "Mumps virus travels in the blood" },
    "Retrograde spread into prostatic ducts or along the vas": { beginner: "Germs travel backwards up the tubes" },
    "Acute inflammation of the prostate, epididymis or testis": { beginner: "The gland or testicle becomes inflamed" },
    "Unilateral scrotal pain and swelling over days": { beginner: "One side of the scrotum swells and aches" },
    "Fever, perineal pain and a tender, boggy prostate": { beginner: "Fever and a sore, swollen prostate" },
    "Pyuria, positive urine culture or positive NAAT": { beginner: "Urine tests find the germ" },
    "Abscess, sepsis or acute urinary retention": { beginner: "Pus, blood infection or blocked urine" },
    "Testicular atrophy, reduced fertility and chronic pain": { beginner: "Shrinkage, fertility problems or lasting pain" },
  },
  enquiry: {
    opening: "Many men have prostatitis symptoms for months, yet their cultures stay negative and antibiotics do little.",
    questions: [
      {
        question: "If chronic prostatitis is an infection, why are bacteria so rarely found?",
        status: "debated",
        answer: {
          beginner: "In most men with long-lasting symptoms no germ can be found. The pain seems to come from tense pelvic muscles and over-sensitive nerves as well as, or instead of, the gland itself.",
          student: "Only a minority of chronic cases are chronic bacterial prostatitis, with recurrent UTI from the same organism. The rest are labelled chronic pelvic pain syndrome; proposed contributors include pelvic floor muscle dysfunction, neural sensitisation, past infection and psychological factors, none of which is proven as the single cause.",
          advanced: "Inflammatory cells in prostatic fluid correlate poorly with symptoms, and inflammation is found in men without pain. This weakens a simple gland-centred model and supports treating it as a chronic pain condition with phenotype-directed, multimodal care. Whether unculturable organisms contribute in a subgroup remains unresolved.",
        },
        discriminate: "Recurrent urinary infection with the same organism between episodes points to true bacterial prostatitis; pain without bacteriuria and with pelvic floor tenderness points away from it.",
        limits: "Definitions vary between studies, symptoms fluctuate naturally, and placebo responses in treatment trials are large.",
        claims: ["MH-PEO-010"],
      },
    ],
  },
  sources: [S.ng110, S.ukGuidance, S.textbook],
  claims: [
    { id: "MH-PEO-010", text: "Anatomy of the epididymis, vas, ejaculatory and prostatic ducts; retrograde spread of urethral and urinary organisms; the usual organisms by sexual and urological history; mumps orchitis; clinical features of epididymo-orchitis, acute bacterial prostatitis and chronic pelvic pain syndrome; features distinguishing torsion; complications including abscess, sepsis, retention, atrophy and subfertility; and current ideas on the cause of chronic prostatitis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MH-PEO-001", text: "NICE NG110 (acute prostatitis, adults): offer an antibiotic after sending a midstream urine for culture; first choice oral ciprofloxacin 500 mg or ofloxacin 200 mg twice a day for 14 days then review (MHRA fluoroquinolone restrictions apply), trimethoprim 200 mg twice a day with specialist advice if a fluoroquinolone is not appropriate; review after 14 days and stop or continue for a further 14 days; oral first line, review intravenous antibiotics by 48 hours; analgesia and fluids; refer to hospital with sepsis, acute urinary retention or suspected prostatic abscess.", source: "nice-ng110", locator: "Recommendations 1.1.1-1.1.7, 1.2.1-1.2.2, 1.3.1-1.3.4, table 1", review: "unreviewed" },
    { id: "MH-PEO-020", text: "Epididymo-orchitis (exclusion of torsion, NAAT testing, empirical regimens for sexually acquired and enteric infection, ultrasound, partner notification), prostate imaging and follow-up urology assessment. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
