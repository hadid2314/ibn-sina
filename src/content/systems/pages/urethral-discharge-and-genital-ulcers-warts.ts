import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Urethral discharge and genital ulcers or warts: how sexually transmitted infections produce discharge, ulcers and
 * warts, and how to tell gonorrhoea, chlamydia, herpes, syphilis and human papillomavirus apart, with the sexual health
 * approach (testing, treatment, partner notification). Teaching draft, not clinically reviewed. Investigation and
 * management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const urethralDischargeAndGenitalUlcersWarts: TopicPage = {
  slug: "urethral-discharge-and-genital-ulcers-warts",
  vignette: {
    text:
      "A 23-year-old man has had 3 days of burning when passing urine and a thick yellow-green discharge from the tip of his penis. He had unprotected sex with a new partner a week ago. He is well, afebrile, and has no testicular pain. There are no genital ulcers or rash.",
    question: "What is the most likely cause, and what should be done?",
    reveal:
      "Urethritis from a sexually transmitted infection; a short incubation and purulent discharge point to gonorrhoea, though chlamydia often coexists. Take a urethral swab for microscopy and culture (to guide antibiotic sensitivity, as resistance is a concern) and a first-void urine nucleic acid amplification test (NAAT) for gonorrhoea and chlamydia, and offer HIV and syphilis testing. Treat according to current sexual health guidance, advise abstinence until he and his partners are treated, and arrange partner notification and a test of cure. Referral to a sexual health clinic is the usual route.",
  },
  summary: {
    beginner:
      "Discharge from the penis, sores on the genitals and genital warts are usually caused by infections passed on during sex. Discharge is usually gonorrhoea or chlamydia. Painful sores are usually herpes; a painless sore may be syphilis. Warts are caused by a virus called HPV. Testing, treating partners and safer sex all matter.",
    student:
      "Urethral discharge: Neisseria gonorrhoeae (short incubation, purulent) and Chlamydia trachomatis (often mild or asymptomatic); also Mycoplasma genitalium and Trichomonas vaginalis. Diagnose by NAAT on first-void urine or swab, with culture for gonococcal sensitivities. Genital ulcers: herpes simplex virus (multiple painful vesicles that ulcerate, tender nodes) and syphilis (a single painless indurated chancre with rubbery nodes); test with HSV PCR from the ulcer and syphilis serology or PCR. Warts: human papillomavirus (HPV) types 6 and 11, soft papillomatous lesions treated with topical agents or cryotherapy; HPV vaccination prevents them. Every diagnosis needs HIV and syphilis testing, partner notification and safer sex advice.",
    advanced:
      "Gonococcal resistance has narrowed treatment to a few agents, which is why culture and test of cure matter. Asymptomatic infection is common and drives transmission. Not every genital ulcer is infective: Behçet disease, fixed drug eruption, trauma and squamous cell carcinoma must be considered when tests are negative or an ulcer fails to heal.",
  },
  normal: {
    beginner: "The inside of the urethra and the skin of the genitals form a barrier that germs usually cannot cross.",
    student:
      "The distal urethra is lined by columnar and transitional epithelium, which gonococci and chlamydia preferentially infect; genital skin and mucosa are stratified squamous epithelium, the target of herpes simplex, Treponema pallidum and HPV. Micro-abrasions during sex let organisms reach basal cells.",
    advanced: "Genital ulcers increase the risk of acquiring and transmitting HIV by breaching the epithelium and recruiting target immune cells.",
  },
  keyPoints: [
    "Discharge: gonorrhoea and chlamydia most often; test with NAAT and send gonococcal culture.",
    "Painful multiple ulcers: herpes. Painless single indurated ulcer: syphilis.",
    "Soft papillomatous lumps: genital warts from HPV types 6 and 11.",
    "Every diagnosis: HIV and syphilis testing, partner notification, abstain until treated, safer sex advice.",
    "Consider safeguarding for any sexually transmitted infection in a child or young person.",
  ],
  mechanism: [
    {
      id: "epi",
      kind: "trigger",
      label: "Sexual contact exposes urethral and genital epithelium to pathogens",
      why: {
        beginner: "During sex, germs can pass to the lining of the urethra and the genital skin.",
        student: "Columnar urethral epithelium is the target for gonorrhoea and chlamydia; squamous genital epithelium for herpes simplex, syphilis and HPV.",
      },
      claims: ["MHP-UGU-010"],
    },
    {
      id: "urethritis",
      kind: "process",
      label: "Gonococci or chlamydia infect the urethra and recruit neutrophils (urethritis)",
      from: [{ id: "epi", verb: "is infected when", type: "causes" }],
      predict: "Why is gonococcal discharge usually thicker and more obvious than chlamydial discharge?",
      why: {
        beginner: "Germs grow in the urethra and the body sends white cells, which form a discharge.",
        student: "Gonococci attach by pili and provoke an intense neutrophil response (purulent discharge, short incubation). Chlamydia is an obligate intracellular organism with milder inflammation, often asymptomatic.",
      },
      claims: ["MHP-UGU-010"],
    },
    {
      id: "herpes",
      kind: "process",
      label: "Herpes simplex virus lyses epithelial cells and hides in sensory ganglia",
      from: [{ id: "epi", verb: "is infected when", type: "causes" }],
      why: {
        beginner: "The herpes virus makes painful blisters, then sleeps in the nerves and can come back.",
        student: "HSV-1 or HSV-2 replicates in squamous epithelium causing vesicles that burst into shallow painful ulcers; latency in sacral dorsal root ganglia allows recurrences. Primary episodes can include fever and urinary retention.",
      },
      claims: ["MHP-UGU-010"],
    },
    {
      id: "syphilis",
      kind: "process",
      label: "Treponema pallidum causes a chancre and then spreads systemically (syphilis)",
      from: [{ id: "epi", verb: "is infected when", type: "causes" }],
      why: {
        beginner: "Syphilis causes a painless sore that heals by itself while the infection spreads through the body.",
        student: "Primary: painless indurated chancre with rubbery inguinal nodes. Secondary: rash including palms and soles, mucosal lesions, condylomata lata. Latent and tertiary stages follow if untreated.",
      },
      claims: ["MHP-UGU-010"],
    },
    {
      id: "hpv",
      kind: "process",
      label: "Human papillomavirus drives squamous proliferation (warts)",
      from: [{ id: "epi", verb: "is infected when", type: "causes" }],
      why: {
        beginner: "A common virus makes skin cells grow into small lumps.",
        student: "Low-risk HPV types 6 and 11 cause anogenital warts; high-risk types (notably 16 and 18) cause intraepithelial neoplasia and cancers of the cervix, anus, penis and oropharynx.",
      },
      claims: ["MHP-UGU-010"],
    },
    {
      id: "discharge",
      kind: "symptom",
      label: "Urethral discharge and dysuria",
      from: [{ id: "urethritis", verb: "causes", type: "causes" }],
      why: {
        beginner: "Burning when passing urine and fluid coming from the penis.",
        student: "Purulent discharge suggests gonorrhoea; scant or no discharge is typical of chlamydia and Mycoplasma genitalium. Many infections, especially in women, are asymptomatic.",
      },
      claims: ["MHP-UGU-010"],
    },
    {
      id: "naat",
      kind: "lab",
      label: "Positive NAAT; Gram-negative intracellular diplococci on microscopy",
      from: [{ id: "urethritis", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "Urine or swab tests find the germ's genetic material.",
        student: "NAAT on first-void urine (men) or vulvovaginal swab (women) detects gonorrhoea and chlamydia; urethral Gram stain may show diplococci in neutrophils; culture provides antibiotic sensitivities.",
      },
      claims: ["MHP-UGU-020"],
    },
    {
      id: "ulcers",
      kind: "sign",
      label: "Painful vesicles, painless indurated chancre, or soft papillomatous warts",
      from: [
        { id: "herpes", verb: "shows as", type: "reveals" },
        { id: "syphilis", verb: "shows as", type: "reveals" },
        { id: "hpv", verb: "shows as", type: "reveals" },
      ],
      why: "Multiple tender shallow ulcers with tender nodes suggest herpes; a single clean painless firm ulcer with non-tender rubbery nodes suggests syphilis; soft, painless cauliflower-like or flat lesions are warts. Examination alone can mislead, so test.",
      claims: ["MHP-UGU-010"],
    },
    {
      id: "comp",
      kind: "complication",
      label: "Ascending, disseminated or systemic infection and onward transmission",
      from: [
        { id: "urethritis", verb: "can lead to", type: "risk" },
        { id: "syphilis", verb: "can lead to", type: "risk" },
      ],
      why: "Epididymo-orchitis, pelvic inflammatory disease and infertility; reactive arthritis; disseminated gonococcal infection; neurosyphilis and cardiovascular syphilis; neonatal infection; higher risk of HIV acquisition.",
      claims: ["MHP-UGU-010"],
    },
  ],
  mindMap: [
    { label: "Discharge", items: ["Gonorrhoea", "Chlamydia", "Mycoplasma genitalium", "Trichomonas vaginalis", "Non-specific urethritis"] },
    { label: "Painful ulcers", items: ["Genital herpes", "Chancroid (rare in UK)", "Behçet disease", "Trauma"] },
    { label: "Painless ulcers", items: ["Primary syphilis", "Lymphogranuloma venereum", "Squamous cell carcinoma", "Fixed drug eruption"] },
    { label: "Lumps", items: ["Anogenital warts (HPV)", "Molluscum contagiosum", "Pearly penile papules (normal)", "Condylomata lata (secondary syphilis)"] },
    { label: "Red flags", items: ["Fever, joint pain and skin pustules", "Urinary retention", "Testicular pain", "Non-healing ulcer", "Neurological or eye symptoms", "STI in a child"] },
    { label: "Key tests", items: ["First-void urine NAAT", "Urethral swab microscopy and culture", "HSV PCR from ulcer", "Syphilis serology", "HIV test"] },
  ],
  presentation: {
    symptoms: [
      { text: "Urethral discharge and dysuria after unprotected sex", node: "discharge", presents: ["urinary-symptoms"] },
      { text: "Painful genital blisters or sores, flu-like illness, difficulty passing urine", node: "herpes" },
      { text: "Painless genital sore that heals by itself; later a rash on the palms and soles", node: "syphilis", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Painless genital or perianal lumps, sometimes itchy", node: "hpv", presents: ["perianal-symptoms"] },
      { text: "Testicular pain, pelvic pain, joint pain or eye redness", node: "comp", presents: ["scrotal-testicular-pain-and-or-lump-swelling", "pelvic-pain", "joint-pain-swelling-stiffness-acute-and-chronic", "red-eye"] },
      { text: "Abnormal vaginal discharge in a partner", node: "urethritis", presents: ["vaginal-discharge"] },
    ],
    signs: [
      { text: "Purulent or mucoid discharge at the meatus", node: "discharge" },
      { text: "Multiple shallow tender ulcers with tender inguinal nodes", node: "ulcers", presents: ["lymphadenopathy"] },
      { text: "Single firm painless ulcer with rubbery non-tender nodes", node: "ulcers" },
      { text: "Soft papillomatous or flat lesions on the genitals or perianal skin", node: "ulcers", presents: ["skin-lesion"] },
    ],
    labs: [
      { text: "Positive NAAT for gonorrhoea or chlamydia; Gram-negative intracellular diplococci", node: "naat", claims: ["MHP-UGU-001", "MHP-UGU-020"] },
      { text: "HSV PCR positive from ulcer; reactive syphilis serology", node: "ulcers", claims: ["MHP-UGU-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Sexual history (partners, timing, protection, sites, symptoms in partners) and genital examination",
        shows: {
          beginner: "Asking about recent partners and looking carefully guides which tests to do.",
          student: "Guides which sites to sample (urethral, pharyngeal, rectal), assesses risk of HIV and syphilis, and identifies ulcers, warts and complications.",
        },
        node: "epi",
        claims: ["MHP-UGU-020"],
      },
      { test: "First-void urine NAAT for gonorrhoea and chlamydia; urethral swab for microscopy and gonococcal culture if discharge", shows: "Identifies the organism; culture gives antibiotic sensitivities.", node: "naat", claims: ["MHP-UGU-001", "MHP-UGU-020"] },
    ],
    confirmatory: [
      { test: "Swab from the ulcer base for HSV PCR (and Treponema PCR where available); syphilis serology", shows: "Confirms herpes or syphilis and the stage of syphilis.", node: "ulcers", claims: ["MHP-UGU-003", "MHP-UGU-020"] },
      { test: "HIV test, and hepatitis B and C testing according to risk", shows: "Coinfection, which changes management and partner advice.", node: "comp", claims: ["MHP-UGU-020"] },
    ],
    definitive: [
      { test: "Biopsy of an atypical or non-healing ulcer or lesion", shows: "Excludes squamous cell carcinoma, intraepithelial neoplasia or non-infective causes.", node: "ulcers", claims: ["MHP-UGU-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess for complications (fever, testicular pain, joint or skin involvement, urinary retention); refer to a sexual health clinic; advise no sex until the patient and partners are treated", claims: ["MHP-UGU-001", "MHP-UGU-020"] },
    ],
    firstLine: [
      { action: "Gonorrhoea: antibiotics according to current sexual health guidance and culture sensitivities, with a test of cure. Chlamydia: oral antibiotic course (doxycycline first line outside pregnancy)", claims: ["MHP-UGU-002", "MHP-UGU-020"] },
      { action: "Genital herpes: oral antiviral (aciclovir or valaciclovir) started early, analgesia, saline bathing; suppressive treatment for frequent recurrences", claims: ["MHP-UGU-003", "MHP-UGU-020"] },
      { action: "Syphilis: intramuscular benzathine benzylpenicillin, with follow-up serology", claims: ["MHP-UGU-004", "MHP-UGU-020"] },
    ],
    definitive: [
      { action: "Genital warts: topical podophyllotoxin or imiquimod, or cryotherapy; HPV vaccination is offered as prevention", claims: ["MHP-UGU-020"] },
      { action: "Partner notification, safer sex and condom advice; consider HIV pre-exposure prophylaxis and HPV and hepatitis B vaccination when eligible", claims: ["MHP-UGU-020"] },
    ],
    escalation: [
      { action: "Disseminated gonococcal infection, neurosyphilis or ocular syphilis: admission and specialist care. Urinary retention from primary herpes: catheterisation. Sexually transmitted infection in a child or vulnerable young person: safeguarding referral", claims: ["MHP-UGU-020"] },
    ],
  },
  reasoning: [
    { answer: "Urethral columnar epithelium and genital squamous epithelium act as barriers that sexual contact can breach." },
    { answer: "Gonorrhoea and chlamydia infect the urethra; herpes lyses epithelium; syphilis forms a chancre and spreads; HPV drives proliferation." },
    { answer: "Discharge, ulcers and warts; ascending infection, infertility, systemic syphilis and increased HIV transmission." },
    { answer: "Sexual history, timing, pain, number and texture of ulcers, nodes, discharge character and systemic symptoms." },
    { answer: "Discharge: gonorrhoea, chlamydia, Mycoplasma genitalium, trichomonas. Ulcers: herpes (commonest), syphilis (dangerous if missed), then rarer infections, Behçet and cancer. Lumps: warts, molluscum, normal variants." },
    { answer: "Disseminated gonococcal infection, neurological or eye symptoms of syphilis, urinary retention, non-healing ulcer, infection in a child." },
    { answer: "Test before treating, treat the likely organism, test for HIV and syphilis, notify partners, test of cure where needed, and prevent with condoms and vaccination." },
    { answer: "Culture sensitivities, pregnancy, HIV status, complications and safeguarding concerns change the plan." },
  ],
  twist: {
    change: "Instead, the same man presents with a single painless, firm ulcer on the shaft of his penis and rubbery, non-tender inguinal lymph nodes, 3 weeks after sex with a new partner.",
    consequence: "Primary syphilis is the leading diagnosis. Take a swab for Treponema PCR, send syphilis serology and an HIV test, refer to sexual health for intramuscular benzathine benzylpenicillin, and arrange partner notification.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why genital herpes recurs at the same site after the first episode has healed.",
      prompt: "Where does the virus go after the first infection?",
      keyPoints: ["Virus infects squamous epithelium", "Travels up sensory nerves", "Latent in dorsal root ganglia", "Reactivates with triggers", "Travels back down the same nerve to the same dermatome"],
      model: "HSV replicates in epithelial cells, then enters sensory nerve endings and travels to the sacral dorsal root ganglia, where it lies latent. Triggers such as stress or illness reactivate it, and the virus travels back down the same nerve, so recurrences appear in the same area, often preceded by tingling.",
      rule: "Herpes sleeps in the ganglion and returns down the same nerve.",
    },
    q2: {
      kind: "recognition",
      stem: "A 25-year-old woman with recent urethritis in her partner presents with fever, painful joints in her wrists and knees and a few pustules on her hands.",
      prompt: "What dangerous complication should be suspected?",
      keyPoints: ["Recent gonorrhoea exposure", "Fever", "Migratory polyarthralgia or tenosynovitis", "Pustular skin lesions", "Disseminated gonococcal infection"],
      model: "Disseminated gonococcal infection, which needs admission, cultures from blood and mucosal sites, and intravenous antibiotics under specialist advice.",
      answerLabel: "Disseminated gonococcal infection",
      rule: "STI plus fever, joints and pustules: disseminated gonorrhoea.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old man has several painful, shallow genital ulcers that began as small blisters 4 days ago, with tender inguinal nodes and a mild fever.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Primary genital herpes", why: "Correct. Painful vesicles that ulcerate, tender nodes and systemic upset." },
        { text: "Primary syphilis", why: "Usually a single painless indurated ulcer with non-tender nodes.", errorType: "discrimination" },
        { text: "Genital warts", why: "Painless papillomatous lumps, not ulcers.", errorType: "knowledge" },
        { text: "Squamous cell carcinoma", why: "A slowly growing non-healing ulcer in an older man, not acute vesicles.", errorType: "discrimination" },
        { text: "Gonococcal urethritis", why: "Causes discharge and dysuria rather than ulcers.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Multiple painful ulcers starting as vesicles point to herpes; confirm with HSV PCR and start an oral antiviral.",
      rule: "Painful and many: herpes. Painless and one: syphilis.",
    },
    q4: {
      kind: "investigation",
      stem: "A 20-year-old man has dysuria and a slight clear urethral discharge for a week after sex with a new partner.",
      lead: "Which investigation is most appropriate?",
      options: [
        { text: "First-void urine NAAT for chlamydia and gonorrhoea", why: "Correct. The most sensitive test for both in men." },
        { text: "Midstream urine culture only", why: "Standard culture does not detect chlamydia and is less sensitive for gonorrhoea.", errorType: "knowledge" },
        { text: "Syphilis serology only", why: "Useful as part of screening but does not explain discharge.", errorType: "application" },
        { text: "Renal ultrasound", why: "No indication.", errorType: "application" },
        { text: "Prostate-specific antigen", why: "Not relevant to urethritis in a young man.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "NAAT on a first-void urine is the standard test for urethritis in men; add a urethral swab and culture if gonorrhoea is likely.",
      rule: "Discharge in a man: first-catch NAAT.",
    },
    q5: {
      kind: "management",
      stem: "A 22-year-old woman's NAAT is positive for chlamydia. She is not pregnant and has no symptoms of pelvic inflammatory disease.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "A course of doxycycline, partner notification, abstain until treated, and HIV and syphilis testing", why: "Correct. Treat, notify partners and screen for other infections." },
        { text: "Treat her alone without informing partners", why: "Partners must be treated to prevent reinfection and onward spread.", errorType: "application" },
        { text: "Wait for symptoms before treating", why: "Asymptomatic chlamydia still causes pelvic inflammatory disease and infertility.", errorType: "threshold" },
        { text: "Oral aciclovir", why: "An antiviral for herpes, not chlamydia.", errorType: "knowledge" },
        { text: "Intramuscular benzathine benzylpenicillin", why: "Treatment for syphilis, not chlamydia.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Chlamydia is treated with doxycycline outside pregnancy, with partner notification and full sexual health screening.",
      rule: "Treat the patient, treat the partners, test for the rest.",
    },
  },
  levels: {
    "Sexual contact exposes urethral and genital epithelium to pathogens": { beginner: "Germs passed during sex" },
    "Gonococci or chlamydia infect the urethra and recruit neutrophils (urethritis)": { beginner: "Infection of the urethra" },
    "Herpes simplex virus lyses epithelial cells and hides in sensory ganglia": { beginner: "Herpes blisters and nerve hiding" },
    "Treponema pallidum causes a chancre and then spreads systemically (syphilis)": { beginner: "Syphilis sore and spread" },
    "Human papillomavirus drives squamous proliferation (warts)": { beginner: "Wart virus makes lumps" },
    "Urethral discharge and dysuria": { beginner: "Discharge and burning" },
    "Positive NAAT; Gram-negative intracellular diplococci on microscopy": { beginner: "Tests find the germ" },
    "Painful vesicles, painless indurated chancre, or soft papillomatous warts": { beginner: "What the sore or lump looks like" },
    "Ascending, disseminated or systemic infection and onward transmission": { beginner: "Infection can spread" },
  },
  enquiry: {
    opening: "Many people with gonorrhoea or chlamydia have no symptoms at all, yet they still pass the infection on.",
    questions: [
      {
        question: "Why do some chlamydial infections cause tubal damage and infertility while most clear without harm?",
        status: "emerging",
        answer: {
          beginner: "Most chlamydia infections do not cause lasting damage, but in some people the body's reaction scars the tubes. Why this happens to some and not others is still being studied.",
          student: "Tubal damage seems to be driven by the host immune response, especially with repeated infection, rather than by the organism alone. Host genetics, reinfection and coinfection probably matter.",
          advanced: "Heat shock protein responses and specific immune genotypes have been linked to scarring, but no marker reliably predicts which infections will damage the tubes.",
        },
        discriminate: "Does a measurable host immune signature at the time of infection predict later tubal damage?",
        limits: "Long delay between infection and infertility, and many infections are never diagnosed.",
        claims: ["MHP-UGU-010"],
      },
    ],
  },
  sources: [S.cksSyphilis, S.cksHSVGenital, S.cksChlamydia, S.cksGonorrhoea, S.ukGuidance, S.textbook],
  claims: [
    { id: "MHP-UGU-010", text: "Target epithelia of sexually transmitted pathogens; mechanisms of gonococcal and chlamydial urethritis, herpes simplex infection and latency, stages of syphilis and HPV-driven proliferation with low-risk and high-risk types; clinical features separating discharge, painful and painless ulcers and warts; complications including ascending and disseminated infection, neurosyphilis and increased HIV transmission; uncertainty about tubal damage after chlamydia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MHP-UGU-001", text: "Gonorrhoea infects the urethra, endocervix, rectum, pharynx and conjunctiva; it is symptomatic in over 90% of men (discharge, dysuria 2 to 8 days after exposure) and about 50% of women; rectal and pharyngeal infection is usually asymptomatic. Diagnose by NAAT or culture. Refer all suspected cases to a sexual health service. Admit suspected disseminated gonorrhoea and severe or complicated PID; refer conjunctival infection, other complications, treatment failure or allergy, and suspected ascending infection. Take a culture before antibiotics where possible; screen for other STIs and HIV; patient-led partner notification; follow up at 1 week. Test of cure for everyone, prioritising persistent symptoms, pharyngeal infection, non-first-line treatment or acquisition in the Asia-Pacific region.", source: "nice-cks-gonorrhoea", locator: "CKS Gonorrhoea: Summary", review: "unreviewed" },
    { id: "MHP-UGU-002", text: "Chlamydia is the most common bacterial STI in the UK and is asymptomatic in at least 70% of women and 50% of men. The National Chlamydia Screening Programme recommends annual screening for sexually active women under 25, or more often with a change of partner. Sample of choice: vulvovaginal swab in women, first-void urine in men. Treat promptly; ideally refer to genitourinary medicine for treatment, STI screening and partner notification. First line: doxycycline 100 mg twice daily for 7 days (contraindicated in pregnancy); in pregnancy or breastfeeding, after specialist discussion, azithromycin, amoxicillin or erythromycin. No sex, even with condoms, until the person and partners have completed treatment (or 7 days after azithromycin). Test of cure in pregnancy, poor adherence or persisting symptoms. Repeat test 3 to 6 months after treatment for under 25s.", source: "nice-cks-chlamydia-uncomplicated-genital", locator: "CKS Chlamydia - uncomplicated genital: Summary", review: "unreviewed" },
    { id: "MHP-UGU-003", text: "HSV-1 is the most common cause of oro-labial and genital herpes in the UK; HSV-2 more often causes recurrent genital herpes. Primary HSV-2 infection is mostly asymptomatic; the virus becomes latent in sensory ganglia, and asymptomatic shedding can transmit infection. After a first symptomatic HSV-2 episode, people average 4 to 5 recurrences a year, decreasing over time. Complications include urinary retention, proctitis, autoinoculation, systemic infection and neonatal transmission. Consider a viral swab and STI screen if the person cannot attend sexual health services. Discuss oral antivirals for a first episode, and episodic or suppressive treatment for recurrences; advise on reducing transmission. Refer if severely unwell, diagnosis uncertain, no response, immunocompromised with severe symptoms, breakthrough on suppression, or pregnant (urgent sexual health referral for a suspected first episode).", source: "nice-cks-herpes-simplex-genital", locator: "CKS Herpes simplex - genital: Summary", review: "unreviewed" },
    { id: "MHP-UGU-004", text: "Syphilis (Treponema pallidum) is mostly sexually transmitted from infectious lesions. Early syphilis (within 2 years: primary, secondary, early latent) and late syphilis (late latent, tertiary); untreated, about a third progress. Complications: neurosyphilis at any stage, cardiovascular disease (aortic aneurysm, aortic regurgitation), gummas, adverse pregnancy outcomes and easier HIV transmission. Suspect with a solitary painless indurated chancre, non-itchy rash on palms and soles, condylomata lata, oral patches, generalised lymphadenopathy or unexplained neurological or eye symptoms. Refer all suspected syphilis to a sexual health service; advise no sexual contact until syphilis is excluded or treatment success is confirmed. Testing may include lesion swabs and serology; interpretation needs specialist input and often repeat testing. Offer other STI screening and partner notification through the clinic.", source: "nice-cks-syphilis", locator: "CKS Syphilis: Summary", review: "unreviewed" },
    { id: "MHP-UGU-020", text: "Sexual history and examination; first-void urine NAAT with urethral microscopy and gonococcal culture; HSV and Treponema PCR from ulcers and syphilis serology; HIV and hepatitis testing; biopsy of atypical ulcers; sexual health referral, abstinence until treated and partner notification; gonorrhoea treatment by current guidance with test of cure; doxycycline for chlamydia outside pregnancy; oral antivirals for herpes; benzathine benzylpenicillin for syphilis; topical treatments or cryotherapy for warts; HPV vaccination, condoms and pre-exposure prophylaxis; admission for disseminated infection or neurosyphilis; catheterisation for herpes-related retention; safeguarding for STI in a child. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
