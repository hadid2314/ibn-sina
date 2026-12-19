import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Chlamydia (genital Chlamydia trachomatis infection). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const chlamydia: TopicPage = {
  slug: "chlamydia",
  vignette: {
    text:
      "A 21-year-old student attends for a contraception review and mentions light bleeding after sex for the past month. She has no pain, fever or change in discharge that she has noticed. She has had a new partner for three months and they do not use condoms. On speculum examination the cervix is red, bleeds when touched with a swab, and has a little mucopurulent discharge at the os. A pregnancy test is negative.",
    question: "How can an infection that will be found on her swab have caused so few symptoms, and why does it still matter?",
    reveal:
      "Genital chlamydia. The organism lives inside the cells lining the cervix and provokes only a low-grade inflammation, so most people feel nothing; the inflamed cervix bleeds on contact. Left alone it can climb to the fallopian tubes and scar them, risking pelvic inflammatory disease, ectopic pregnancy and infertility. A vulvovaginal swab for nucleic acid amplification testing confirms it, and doxycycline for seven days, with partner notification, treats it.",
  },
  summary: {
    beginner:
      "Chlamydia is the most commonly diagnosed bacterial infection passed on through sex in the UK. Most people who have it feel completely well, so it spreads without anyone knowing. When it does cause symptoms these are discharge, stinging when passing urine, or bleeding after sex or between periods. Untreated, it can damage the tubes that carry eggs and make it harder to get pregnant. A simple swab or urine test finds it and a week of antibiotic tablets cures it. Partners need testing and treating too.",
    student:
      "Chlamydia trachomatis (serovars D to K) is an obligate intracellular bacterium infecting columnar epithelium of the endocervix, urethra, rectum, pharynx and conjunctiva. Most infections are asymptomatic (the majority of women and about half of men). Women: postcoital or intermenstrual bleeding, altered discharge, dysuria, mucopurulent cervicitis. Men: urethral discharge and dysuria. Diagnosis is by nucleic acid amplification test (NAAT): a vulvovaginal swab in women, first-void urine in men, with rectal and pharyngeal swabs by exposure. First-line treatment is doxycycline for 7 days; azithromycin is the usual alternative in pregnancy, with a test of cure. Abstain from sex until treatment is complete, notify partners and screen for other sexually transmitted infections (STIs) including HIV and syphilis. Complications: pelvic inflammatory disease (PID), tubal infertility, ectopic pregnancy, chronic pelvic pain, perihepatitis, epididymo-orchitis, sexually acquired reactive arthritis and neonatal conjunctivitis or pneumonia.",
    advanced:
      "Tubal damage is driven more by the host response than by the organism: repeated or persistent infection provokes a delayed-type reaction to chlamydial antigens, and the degree of scarring varies widely between individuals. Natural immunity is partial and short-lived, so reinfection is common and each episode adds risk. Serovars L1 to L3 cause lymphogranuloma venereum (LGV), an invasive infection of lymphatic tissue presenting mainly as proctitis in men who have sex with men, which needs a longer course of doxycycline. How much population screening reduces PID remains uncertain.",
  },
  normal: {
    beginner: "The neck of the womb and the urine tube are lined by a delicate single layer of cells. Mucus and the immune system keep bacteria from the vagina out of the womb and tubes.",
    student:
      "The endocervix and urethra are lined by columnar epithelium, unlike the squamous epithelium of the vagina. Cervical mucus and local immunity keep the upper genital tract sterile. The ciliated tubal epithelium moves the egg and embryo towards the uterus.",
    advanced: "Cervical ectropion in young women and with combined hormonal contraception exposes more columnar epithelium, a plausible reason for higher susceptibility in adolescents.",
  },
  keyPoints: [
    "Usually silent: test on risk, not on symptoms.",
    "NAAT on a vulvovaginal swab (women) or first-void urine (men).",
    "Doxycycline for 7 days first line; not in pregnancy.",
    "Notify and treat partners; no sex until both are treated.",
    "Bleeding after sex or between periods in a young woman: think chlamydia.",
    "Complications: PID, ectopic pregnancy, infertility, epididymo-orchitis, reactive arthritis.",
  ],
  mechanism: [
    {
      id: "exposure",
      kind: "trigger",
      label: "Condomless sex with an infected partner",
      why: {
        beginner: "The bacteria pass in genital fluids during vaginal, anal or oral sex, or from mother to baby at birth.",
        student: "Risk factors: age under 25, a new partner or more than one partner in the past year, inconsistent condom use, previous STI.",
      },
      claims: ["INF-CHL-010"],
    },
    {
      id: "entry",
      kind: "process",
      label: "Elementary bodies enter columnar epithelial cells",
      from: [{ id: "exposure", verb: "delivers", type: "causes" }],
      why: {
        beginner: "Tiny hardy forms of the bacterium attach to the lining cells and are taken inside.",
        student: "The infectious elementary body is endocytosed and prevents fusion of its vacuole with lysosomes. Target tissue: endocervix, urethra, rectum, pharynx, conjunctiva.",
      },
      claims: ["INF-CHL-010"],
    },
    {
      id: "cycle",
      kind: "process",
      label: "Slow replication inside an inclusion; quiet, low-grade inflammation",
      from: [{ id: "entry", verb: "is followed by", type: "causes" }],
      predict: "The organism hides inside cells and divides slowly. How many infected people would you expect to have symptoms?",
      why: {
        beginner: "Inside the cell it changes into a dividing form, multiplies over two to three days and then bursts out to infect neighbours. Hidden in cells, it causes little reaction.",
        student: "Reticulate bodies replicate within an inclusion, then revert to elementary bodies and are released over roughly 48 to 72 hours. The intracellular niche evades antibody and provokes only modest neutrophil and lymphocyte infiltration, so most infections are asymptomatic and can persist for months.",
      },
      claims: ["INF-CHL-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Discharge, dysuria, postcoital or intermenstrual bleeding (often none)",
      from: [{ id: "cycle", verb: "sometimes causes", type: "causes" }],
      why: {
        beginner: "The inflamed lining can leak discharge, sting when urine passes and bleed when touched.",
        student: "Cervicitis gives a friable cervix and mucopurulent discharge; urethritis gives dysuria and a mucoid or clear urethral discharge; rectal infection is usually silent.",
      },
      claims: ["INF-CHL-010"],
    },
    {
      id: "naat",
      kind: "lab",
      label: "NAAT positive on vulvovaginal swab or first-void urine",
      from: [{ id: "cycle", verb: "is detected by", type: "reveals" }],
      why: {
        beginner: "The test finds the bacterium's genetic material. It cannot be grown on an ordinary culture plate because it only lives inside cells.",
        student: "NAAT is highly sensitive and specific. A test too soon after exposure can be falsely negative; repeat about two weeks after exposure. Urine microscopy may show sterile pyuria.",
      },
      claims: ["INF-CHL-010"],
    },
    {
      id: "ascend",
      kind: "process",
      label: "Ascends to endometrium and fallopian tubes, or along the vas to the epididymis",
      from: [{ id: "cycle", verb: "if untreated spreads upward and", type: "causes" }],
      why: {
        beginner: "Over weeks to months the infection can climb from the neck of the womb into the womb and tubes, or in men to the tube behind the testicle.",
        student: "Ascent occurs in a minority of untreated infections. Repeated infection increases the inflammatory response and the risk of damage.",
      },
      claims: ["INF-CHL-010"],
    },
    {
      id: "pid",
      kind: "complication",
      label: "PID and tubal scarring: ectopic pregnancy, infertility, chronic pelvic pain",
      from: [{ id: "ascend", verb: "inflames and scars the tubes, causing", type: "risk" }],
      why: {
        beginner: "Inflamed tubes heal with scars that can block them or trap a pregnancy inside them.",
        student: "Salpingitis destroys cilia and causes adhesions and hydrosalpinx. Perihepatitis (Fitz-Hugh-Curtis syndrome) gives right upper quadrant pain. Damage can follow clinically silent infection.",
      },
      uncertain: true,
      claims: ["INF-CHL-010"],
    },
    {
      id: "male",
      kind: "complication",
      label: "Epididymo-orchitis; sexually acquired reactive arthritis",
      from: [{ id: "ascend", verb: "in men causes", type: "risk" }],
      why: "Unilateral testicular pain and swelling in a sexually active young man. Reactive arthritis (with urethritis and conjunctivitis) follows in a small minority, more often in those carrying HLA-B27.",
      claims: ["INF-CHL-010"],
    },
    {
      id: "neonate",
      kind: "complication",
      label: "Neonatal conjunctivitis and pneumonia",
      from: [{ id: "exposure", verb: "at delivery transmits to the baby, causing", type: "risk" }],
      why: "Conjunctivitis typically appears one to two weeks after birth, later than gonococcal ophthalmia; an afebrile pneumonia may follow in the first months.",
      claims: ["INF-CHL-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Age under 25", "New partner", "More than one partner in a year", "No condom use", "Previous STI"] },
    { label: "Sites", items: ["Endocervix", "Urethra", "Rectum", "Pharynx", "Conjunctiva"] },
    { label: "Complications", items: ["Pelvic inflammatory disease", "Ectopic pregnancy", "Tubal infertility", "Perihepatitis", "Epididymo-orchitis", "Reactive arthritis", "Neonatal infection", "Lymphogranuloma venereum"] },
    { label: "Management", items: ["Doxycycline", "Azithromycin in pregnancy", "Partner notification", "Abstain until treated", "Full STI screen", "Retest young people"] },
    { label: "Differentials", items: ["Gonorrhoea", "Mycoplasma genitalium", "Trichomoniasis", "Bacterial vaginosis", "Urinary tract infection", "Cervical ectropion or cancer"] },
  ],
  presentation: {
    symptoms: [
      { text: "No symptoms in most women and about half of men", node: "cycle" },
      { text: "Bleeding after sex or between periods", node: "symptoms", presents: ["abnormal-vaginal-bleeding"] },
      { text: "Change in vaginal discharge; urethral discharge in men", node: "symptoms", presents: ["vaginal-discharge", "urethral-discharge-and-genital-ulcers-warts"] },
      { text: "Stinging on passing urine", node: "symptoms", presents: ["urinary-symptoms"] },
      { text: "Lower abdominal pain or deep pain during sex (suggests PID)", node: "pid", presents: ["pelvic-pain", "painful-sexual-intercourse"] },
      { text: "One-sided testicular pain and swelling", node: "male", presents: ["scrotal-testicular-pain-and-or-lump-swelling"] },
    ],
    signs: [
      { text: "Friable cervix with contact bleeding and mucopurulent discharge", node: "symptoms" },
      { text: "Cervical motion and adnexal tenderness in PID", node: "pid" },
      { text: "Often a normal examination", node: "cycle" },
    ],
    labs: [
      { text: "Positive NAAT", node: "naat" },
      { text: "Sterile pyuria: white cells in urine with negative standard culture", node: "naat", presents: ["abnormal-urinalysis"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "NAAT: vulvovaginal swab (self-taken or clinician-taken) in women; first-void urine in men",
        shows: {
          beginner: "A swab or urine sample finds the bacterium's genetic material.",
          student: "The test of choice. Add rectal and pharyngeal swabs according to sexual history. If exposure was very recent, repeat about two weeks after exposure.",
        },
        node: "naat",
        claims: ["INF-CHL-001"],
      },
      { test: "Pregnancy test in women with pain or bleeding", shows: "Excludes ectopic pregnancy and guides antibiotic choice.", node: "pid", claims: ["INF-CHL-020"] },
    ],
    confirmatory: [
      { test: "Full STI screen: gonorrhoea NAAT on the same sample, and blood tests for HIV and syphilis", shows: "Co-infection is common; one STI is a reason to test for the others.", node: "naat", claims: ["INF-CHL-001", "INF-CHL-020"] },
    ],
    definitive: [
      { test: "LGV testing of a chlamydia-positive rectal sample in people with proctitis", shows: "Identifies the invasive L serovars, which need longer treatment.", node: "entry", claims: ["INF-CHL-020"] },
      { test: "Test of cure in pregnancy, and where symptoms persist or adherence is doubtful", shows: "Not needed routinely after doxycycline. Taken some weeks after treatment because NAAT detects dead organisms for a time.", node: "naat", claims: ["INF-CHL-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat on clinical suspicion without waiting for results if there is PID or epididymo-orchitis, or if a partner has confirmed infection", claims: ["INF-CHL-020"] },
    ],
    firstLine: [
      { action: "Doxycycline for 7 days", detail: { beginner: "A week of antibiotic capsules.", student: "Contraindicated in pregnancy and breastfeeding. Azithromycin is the usual alternative; it is less effective for rectal infection." }, claims: ["INF-CHL-001"] },
      { action: "Advise no sex, including with condoms and oral sex, until the patient and partners have completed treatment (or for 7 days after single-dose azithromycin)", claims: ["INF-CHL-001"] },
      { action: "Partner notification: test and treat current and recent partners, supported by the sexual health service", claims: ["INF-CHL-001"] },
    ],
    definitive: [
      { action: "Pregnancy or breastfeeding: after specialist discussion, azithromycin, amoxicillin or erythromycin (doxycycline is contraindicated in pregnancy), followed by a test of cure in pregnancy", claims: ["INF-CHL-001"] },
      { action: "Offer a repeat test 3 to 6 months after treatment to people under 25 (consider it over 25 if at high risk), because reinfection is common; condom advice and contraception review", claims: ["INF-CHL-001", "INF-CHL-020"] },
    ],
    escalation: [
      { action: "PID: a broader regimen covering gonorrhoea and anaerobes for a longer course; admit if systemically unwell, pregnant or a tubo-ovarian abscess is suspected", claims: ["INF-CHL-020"] },
      { action: "Persistent urethritis or cervicitis after treatment: check adherence and re-exposure, test for Mycoplasma genitalium and gonorrhoea, and refer to genitourinary medicine", claims: ["INF-CHL-020"] },
    ],
  },
  reasoning: [
    { answer: "Columnar epithelium lines the endocervix and urethra; mucus and local immunity keep the upper tract sterile and cilia move the egg along the tube." },
    { answer: "An obligate intracellular bacterium enters these cells, replicates slowly in an inclusion and largely escapes immune notice." },
    { answer: "Low-grade local inflammation, then in a minority ascent to the tubes or epididymis, where the host response scars." },
    { answer: "Usually nothing. Otherwise bleeding after sex or between periods, discharge, dysuria; pelvic or testicular pain once it has ascended." },
    { answer: "Gonorrhoea, Mycoplasma genitalium, trichomoniasis, bacterial vaginosis, urinary tract infection, ectropion, and cervical cancer for postcoital bleeding." },
    { answer: "Pelvic pain with a positive pregnancy test (ectopic), fever with adnexal tenderness (PID or abscess), acute testicular pain where torsion is possible, and a sticky eye in a newborn." },
    { answer: "Find it with a NAAT, clear it with an intracellularly active antibiotic, and break the chain: partners treated, no sex until then, test for other STIs." },
    { answer: "Pregnancy (no doxycycline, test of cure), rectal infection with proctitis (think LGV), upper tract involvement (broader, longer treatment) and persistent symptoms (other organisms)." },
  ],
  twist: {
    change: "The same woman also has three days of lower abdominal pain, deep pain during sex and tenderness on moving the cervix.",
    consequence: "This is pelvic inflammatory disease until proven otherwise. Do a pregnancy test, start a broader antibiotic regimen that also covers gonorrhoea and anaerobes without waiting for swab results, and review within days.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why most chlamydial infections cause no symptoms yet can still lead to infertility.",
      prompt: "Where does the organism live, and what does the damage?",
      keyPoints: ["Obligate intracellular, slow life cycle in an inclusion", "Evades antibody; only low-grade inflammation", "Persists and ascends to the tubes", "Host immune response scars the tubal epithelium"],
      model: "Chlamydia trachomatis replicates slowly inside epithelial cells, hidden from antibody and causing little acute inflammation, so infection is silent and can persist for months. In some women it ascends to the fallopian tubes, where chronic or repeated infection provokes a cell-mediated response that destroys cilia and leaves adhesions, blocking the tube or delaying the embryo.",
      rule: "Silent at the cervix, scarring in the tube.",
    },
    q2: {
      kind: "recognition",
      stem: "A 23-year-old man has five days of stinging on passing urine and a clear discharge at the urethral opening in the mornings. Urine dipstick shows leucocytes only and a standard urine culture is negative.",
      prompt: "What is the likely diagnosis and how do you confirm it?",
      keyPoints: ["Non-gonococcal urethritis, chlamydia most likely", "Sterile pyuria", "First-void urine NAAT for chlamydia and gonorrhoea", "Full STI screen and partner notification"],
      model: "Urethritis with a negative standard culture in a young sexually active man is most often chlamydia. Send a first-void urine NAAT for chlamydia and gonorrhoea, offer HIV and syphilis testing, treat with doxycycline and arrange partner notification.",
      answerLabel: "Chlamydial urethritis",
      rule: "Sterile pyuria in the young: test for chlamydia.",
    },
    q3: {
      kind: "investigation",
      stem: "A 19-year-old woman with no symptoms asks for a chlamydia test after a new partner four weeks ago.",
      lead: "Which is the most appropriate test?",
      options: [
        { text: "Self-taken vulvovaginal swab for NAAT", why: "Correct. The preferred sample in women." },
        { text: "Mid-stream urine for culture", why: "Chlamydia does not grow on standard culture, and mid-stream urine misses urethral cells.", errorType: "knowledge" },
        { text: "High vaginal swab for microscopy and culture", why: "Looks for candida, bacterial vaginosis and trichomonas, not an intracellular organism.", errorType: "discrimination" },
        { text: "Chlamydia serology", why: "Antibody tests do not diagnose current genital infection.", errorType: "application" },
        { text: "Cervical cytology", why: "A screening test for cervical cancer, not for infection.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "NAAT detects chlamydial nucleic acid with high sensitivity. Vulvovaginal swabs perform better than urine in women and can be self-taken.",
      rule: "Women: vulvovaginal NAAT. Men: first-void urine NAAT.",
    },
    q4: {
      kind: "management",
      stem: "A 26-year-old woman who is 10 weeks pregnant has a positive chlamydia NAAT. She has no symptoms and no allergies.",
      lead: "Which treatment is most appropriate?",
      options: [
        { text: "Azithromycin, with a test of cure", why: "Correct. The usual choice in pregnancy." },
        { text: "Doxycycline for 7 days", why: "Tetracyclines are contraindicated in pregnancy (fetal teeth and bone).", errorType: "application" },
        { text: "Ofloxacin", why: "Quinolones are avoided in pregnancy.", errorType: "application" },
        { text: "Intramuscular ceftriaxone", why: "Treats gonorrhoea; cephalosporins act poorly on intracellular chlamydia.", errorType: "mechanism" },
        { text: "Defer treatment until after delivery", why: "Untreated infection risks neonatal conjunctivitis and pneumonia and pregnancy complications.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Treat in pregnancy with a macrolide, test for cure because adherence and efficacy are less certain, and treat partners.",
      rule: "Pregnant: no doxycycline; test of cure.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 22-year-old man has a week of pain and swelling of the left knee and right ankle, sore red eyes and dysuria. Three weeks ago he had a urethral discharge that settled. He is afebrile; the knee aspirate has white cells but no organisms or crystals.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Sexually acquired reactive arthritis", why: "Correct. Arthritis, conjunctivitis and urethritis weeks after genital infection, with sterile joint fluid." },
        { text: "Disseminated gonococcal infection", why: "Causes septic arthritis or tenosynovitis with a pustular rash, not conjunctivitis with sterile fluid.", errorType: "discrimination" },
        { text: "Staphylococcal septic arthritis", why: "Usually one hot joint in a febrile patient with organisms on Gram stain or culture.", errorType: "discrimination" },
        { text: "Gout", why: "Crystals would be seen, and it does not explain the eyes and urethra.", errorType: "reading" },
        { text: "Rheumatoid arthritis", why: "Symmetrical small-joint disease developing over months.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Reactive arthritis is a sterile, immune-mediated asymmetrical oligoarthritis of the lower limbs following genital or gut infection. Test and treat for chlamydia and manage the arthritis symptomatically.",
      rule: "Urethritis, eyes, joints: reactive arthritis.",
    },
  },
  levels: {
    "Condomless sex with an infected partner": { beginner: "Sex without a condom with someone infected" },
    "Elementary bodies enter columnar epithelial cells": { beginner: "The bacteria get inside lining cells" },
    "Slow replication inside an inclusion; quiet, low-grade inflammation": { beginner: "They multiply slowly and quietly" },
    "Discharge, dysuria, postcoital or intermenstrual bleeding (often none)": { beginner: "Discharge, stinging or bleeding, often nothing" },
    "NAAT positive on vulvovaginal swab or first-void urine": { beginner: "A swab or urine test finds it" },
    "Ascends to endometrium and fallopian tubes, or along the vas to the epididymis": { beginner: "It can climb higher" },
    "PID and tubal scarring: ectopic pregnancy, infertility, chronic pelvic pain": { beginner: "Scarred tubes: pain and trouble conceiving" },
    "Epididymo-orchitis; sexually acquired reactive arthritis": { beginner: "Sore testicle; sore joints" },
    "Neonatal conjunctivitis and pneumonia": { beginner: "A baby can catch it at birth" },
  },
  enquiry: {
    opening: "Chlamydia is found and treated in very large numbers, on the reasoning that this protects fertility. How strong is that reasoning?",
    questions: [
      {
        question: "How often does untreated chlamydia actually damage the tubes, and does screening prevent it?",
        status: "debated",
        answer: {
          beginner: "Most untreated infections clear without lasting harm, but a few lead to tube damage, and nobody can tell in advance who is at risk. Whether testing everyone young lowers the number who are harmed is still argued about.",
          student: "Only a minority of untreated infections progress to PID, and a minority of those to tubal infertility; estimates vary widely with study design. Many infections clear spontaneously within a year or so. Trials of screening suggest some reduction in PID, but the size of the effect is uncertain, which is one reason the English screening programme now focuses on reducing harm in young women rather than on lowering prevalence.",
          advanced: "Progression risk appears to depend on repeated exposure and on host immune genetics rather than on a single infection, so reinfection after treatment (which also interrupts developing immunity, the 'arrested immunity' hypothesis) may partly offset the benefit of case-finding. Serological markers of past infection correlate with tubal damage at population level but cannot assign cause in an individual.",
        },
        discriminate: "Long-term follow-up of screened and unscreened cohorts with tubal outcomes, rather than PID diagnoses alone, would separate a real fertility benefit from earlier detection.",
        limits: "It is unethical to leave known infection untreated, so natural history rests on old, small or indirect studies, and clinical PID is an imprecise outcome.",
        claims: ["INF-CHL-010", "INF-CHL-020"],
      },
    ],
  },
  sources: [S.cksChlamydia, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-CHL-010", text: "Chlamydia trachomatis as an obligate intracellular bacterium with elementary and reticulate bodies; tropism for columnar epithelium; why infection is commonly asymptomatic; clinical features in women and men; ascent and immune-mediated tubal damage; complications including PID, ectopic pregnancy, infertility, perihepatitis, epididymo-orchitis, reactive arthritis, neonatal infection and LGV; risk factors; natural history and the uncertainty about progression rates and screening benefit. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-CHL-001", text: "Chlamydia is the most common bacterial STI in the UK and is asymptomatic in at least 70% of women and 50% of men. The National Chlamydia Screening Programme recommends annual screening for sexually active women under 25, or more often with a change of partner. Sample of choice: vulvovaginal swab in women, first-void urine in men. Treat promptly; ideally refer to genitourinary medicine for treatment, STI screening and partner notification. First line: doxycycline 100 mg twice daily for 7 days (contraindicated in pregnancy); in pregnancy or breastfeeding, after specialist discussion, azithromycin, amoxicillin or erythromycin. No sex, even with condoms, until the person and partners have completed treatment (or 7 days after azithromycin). Test of cure in pregnancy, poor adherence or persisting symptoms. Repeat test 3 to 6 months after treatment for under 25s.", source: "nice-cks-chlamydia-uncomplicated-genital", locator: "CKS Chlamydia - uncomplicated genital: Summary", review: "unreviewed" },
    { id: "INF-CHL-020", text: "Extragenital sampling by exposure and repeat testing about two weeks after exposure; pregnancy test; LGV testing; empirical treatment before results; PID regimen and admission; Mycoplasma genitalium testing for persistent symptoms. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
