import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Gonorrhoea (Neisseria gonorrhoeae infection). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const gonorrhoea: TopicPage = {
  slug: "gonorrhoea",
  vignette: {
    text:
      "A 24-year-old man has had a thick yellow-green discharge from the penis and burning on passing urine for two days. It began four days after sex without a condom with a new partner while on holiday abroad. He has no fever, rash, joint pain or testicular pain. On examination there is profuse purulent discharge at the urethral opening. A Gram-stained smear of the discharge shows many neutrophils, some containing pairs of Gram-negative cocci.",
    question: "Why are the symptoms so prompt and so purulent, and why is a culture sent as well as a molecular test?",
    reveal:
      "Gonococcal urethritis. The organism attaches to the urethral lining and provokes an intense neutrophil response within days, producing frank pus. It has acquired resistance to almost every antibiotic used against it, so a culture for sensitivities is taken before treatment, and infection acquired abroad raises that concern. Treatment is a single intramuscular dose of ceftriaxone, with testing for other infections, partner notification and a test of cure.",
  },
  summary: {
    beginner:
      "Gonorrhoea is a bacterial infection passed on through sex. In men it usually causes a thick discharge from the penis and burning on passing urine within a few days. In women it often causes no symptoms, or a change in discharge or bleeding. It can also infect the throat and rectum silently. Untreated it can spread to the womb and tubes, the testicles, the joints or a baby's eyes at birth. It is cured by an antibiotic injection, but the bacterium is steadily becoming resistant to antibiotics.",
    student:
      "Neisseria gonorrhoeae is a Gram-negative diplococcus infecting columnar epithelium of the urethra, endocervix, rectum, pharynx and conjunctiva. Urethral infection in men is usually symptomatic within 2 to 5 days (purulent discharge, dysuria); endocervical infection is asymptomatic in up to half of women, and rectal and pharyngeal infections are usually silent. Diagnosis is by nucleic acid amplification test (NAAT) on first-void urine or a vulvovaginal swab plus swabs of exposed sites; microscopy of urethral discharge gives a rapid presumptive diagnosis in symptomatic men; culture must be taken before treatment for antimicrobial sensitivities. First-line treatment is a single intramuscular dose of ceftriaxone; oral ciprofloxacin may be used only when sensitivity is known. All patients need a test of cure, testing for chlamydia, HIV and syphilis, and partner notification. Complications: pelvic inflammatory disease (PID), epididymo-orchitis, disseminated gonococcal infection (DGI) with arthritis, tenosynovitis and skin lesions, and ophthalmia neonatorum.",
    advanced:
      "The gonococcus changes its surface continuously: pili and opacity proteins undergo antigenic and phase variation, so infection leaves no useful immunity and vaccine design has repeatedly failed. It is also naturally competent for DNA uptake, acquiring resistance determinants from commensal Neisseria in the pharynx, which acts as a silent reservoir where drug penetration is poorer. Strains resistant to ceftriaxone have been reported, and treatment recommendations change in response to surveillance. Recurrent or disseminated neisserial infection should raise the possibility of terminal complement deficiency.",
  },
  normal: {
    beginner: "The linings of the urine tube and the neck of the womb make mucus and antibodies that wash away or trap most bacteria.",
    student:
      "Columnar and transitional epithelium of the urethra and endocervix is protected by mucus, secretory IgA, urine flow and complement. The mature squamous epithelium of the adult vagina resists gonococcal infection.",
    advanced: "Terminal complement components (C5 to C9) form the membrane attack complex that lyses Neisseria; their absence predisposes specifically to disseminated neisserial infection.",
  },
  keyPoints: [
    "Purulent urethral discharge within days of exposure in a man: gonorrhoea until proven otherwise.",
    "Women and extragenital sites are often silent: swab every exposed site.",
    "NAAT to diagnose, culture before treatment for sensitivities.",
    "Single intramuscular dose of ceftriaxone; test of cure for everyone.",
    "Screen for chlamydia, HIV and syphilis; notify partners.",
    "Hot joint, tenosynovitis and pustules in a young adult: think disseminated gonococcal infection.",
  ],
  mechanism: [
    {
      id: "exposure",
      kind: "trigger",
      label: "Condomless vaginal, anal or oral sex with an infected partner",
      why: {
        beginner: "The bacteria pass between moist linings during sex, or to a baby's eyes during birth.",
        student: "Risk factors: young age, new or multiple partners, men who have sex with men, previous STI, sex abroad. Transmission per act is efficient, particularly from men to women.",
      },
      claims: ["INF-GON-010"],
    },
    {
      id: "attach",
      kind: "process",
      label: "Pili and opacity proteins attach to columnar epithelium",
      from: [{ id: "exposure", verb: "allows", type: "causes" }],
      why: {
        beginner: "Hair-like hooks on the bacterium grip the lining cells so urine cannot flush it away.",
        student: "Type IV pili and Opa proteins mediate adherence and invasion; an IgA protease cleaves mucosal antibody.",
      },
      claims: ["INF-GON-010"],
    },
    {
      id: "pus",
      kind: "process",
      label: "Intense neutrophil response",
      from: [{ id: "attach", verb: "and its endotoxin provoke", type: "causes" }],
      why: {
        beginner: "The body sends huge numbers of white cells. Dead cells and bacteria make pus.",
        student: "Lipo-oligosaccharide triggers a brisk neutrophil influx; gonococci survive inside neutrophils, hence intracellular diplococci on Gram stain.",
      },
      claims: ["INF-GON-010"],
    },
    {
      id: "discharge",
      kind: "symptom",
      label: "Purulent discharge and dysuria; often silent in women, throat and rectum",
      from: [{ id: "pus", verb: "is seen as", type: "causes" }],
      predict: "The male urethra is a narrow tube; the endocervix opens into the vagina, and the throat is swallowed clear. Where will infection be noticed and where will it be missed?",
      why: {
        beginner: "In a man, pus has only one way out and is obvious. In a woman, or in the throat or back passage, the same infection may go unnoticed.",
        student: "Men: discharge and dysuria within 2 to 5 days in most. Women: altered discharge, lower abdominal pain, intermenstrual bleeding, or nothing. Rectal infection may give discharge or pain; pharyngeal infection is nearly always asymptomatic.",
      },
      claims: ["INF-GON-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "NAAT positive; Gram-negative intracellular diplococci; culture for sensitivities",
      from: [{ id: "pus", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A sensitive genetic test finds it; a culture grows it so the laboratory can check which antibiotics still work.",
        student: "NAAT is the most sensitive test at all sites. Microscopy is sensitive in symptomatic male urethritis and poor elsewhere. Culture is needed for susceptibility testing and surveillance.",
      },
      claims: ["INF-GON-010"],
    },
    {
      id: "variation",
      kind: "process",
      label: "Antigenic variation and acquired resistance: no lasting immunity",
      from: [{ id: "attach", verb: "proteins keep changing, giving", type: "causes" }],
      why: {
        beginner: "The bacterium keeps changing its coat, so the body does not recognise it next time, and it readily picks up ways to resist antibiotics.",
        student: "Reinfection is common. Sequential loss of sulfonamides, penicillin, tetracyclines, quinolones and, increasingly, macrolides and oral cephalosporins has left ceftriaxone as the mainstay.",
      },
      claims: ["INF-GON-010"],
    },
    {
      id: "ascend",
      kind: "complication",
      label: "Ascending infection: PID, epididymo-orchitis, infertility",
      from: [{ id: "pus", verb: "if untreated spreads upward to cause", type: "risk" }],
      why: {
        beginner: "The infection can climb to the womb and tubes or to the testicle and leave scarring.",
        student: "Salpingitis with tubal scarring (ectopic pregnancy, infertility, chronic pelvic pain), tubo-ovarian abscess, perihepatitis; in men epididymo-orchitis and, rarely, prostatitis or urethral stricture.",
      },
      claims: ["INF-GON-010"],
    },
    {
      id: "dgi",
      kind: "complication",
      label: "Disseminated gonococcal infection: arthritis, tenosynovitis, skin lesions",
      from: [{ id: "attach", verb: "rarely is followed by bloodstream spread, causing", type: "risk" }],
      why: {
        beginner: "Rarely the bacteria enter the blood and settle in joints and skin.",
        student: "Either a triad of migratory polyarthralgia, tenosynovitis and sparse pustular lesions, or a purulent septic arthritis. The mucosal site is often asymptomatic; swab all sites. More likely with complement deficiency, pregnancy and menstruation.",
      },
      claims: ["INF-GON-010"],
    },
    {
      id: "neonate",
      kind: "complication",
      label: "Ophthalmia neonatorum",
      from: [{ id: "exposure", verb: "at delivery infects the baby's eyes, causing", type: "risk" }],
      why: "Profuse purulent conjunctivitis within the first few days of life; it can perforate the cornea and blind, so it is an emergency.",
      claims: ["INF-GON-010"],
    },
  ],
  mindMap: [
    { label: "Sites", items: ["Urethra", "Endocervix", "Rectum", "Pharynx", "Conjunctiva", "Joints and skin (disseminated)"] },
    { label: "Diagnosis", items: ["NAAT at each exposed site", "Urethral smear microscopy", "Culture and sensitivities", "Chlamydia, HIV, syphilis tests"] },
    { label: "Treatment", items: ["Ceftriaxone intramuscularly", "Ciprofloxacin only if sensitive", "Test of cure", "Partner notification", "Abstain until treated"] },
    { label: "Complications", items: ["Pelvic inflammatory disease", "Epididymo-orchitis", "Infertility", "Septic arthritis", "Ophthalmia neonatorum", "Increased HIV transmission"] },
    { label: "Differentials", items: ["Chlamydia", "Mycoplasma genitalium", "Trichomoniasis", "Urinary tract infection", "Reactive arthritis", "Staphylococcal septic arthritis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Thick yellow-green urethral discharge and burning on passing urine", node: "discharge", presents: ["urethral-discharge-and-genital-ulcers-warts", "urinary-symptoms"] },
      { text: "Women: change in discharge, bleeding between periods or after sex, or no symptoms", node: "discharge", presents: ["vaginal-discharge", "abnormal-vaginal-bleeding"] },
      { text: "Anal discharge, pain or bleeding; sore throat is unusual", node: "discharge", presents: ["perianal-symptoms"] },
      { text: "Lower abdominal pain and deep pain during sex", node: "ascend", presents: ["pelvic-pain", "painful-sexual-intercourse"] },
      { text: "One-sided testicular pain and swelling", node: "ascend", presents: ["scrotal-testicular-pain-and-or-lump-swelling"] },
      { text: "Painful swollen joint or painful tendons of the wrist and hand, with fever", node: "dgi", presents: ["joint-pain-swelling-stiffness-acute-and-chronic", "fever"] },
    ],
    signs: [
      { text: "Purulent urethral discharge; mucopurulent cervicitis with contact bleeding", node: "pus" },
      { text: "Cervical motion and adnexal tenderness in PID", node: "ascend" },
      { text: "A few pustules with a red halo on the hands and feet", node: "dgi", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Newborn with swollen lids and profuse pus from the eyes", node: "neonate", presents: ["red-eye"] },
    ],
    labs: [
      { text: "Positive NAAT from urine, vulvovaginal, rectal or pharyngeal sample", node: "tests" },
      { text: "Gram-negative diplococci inside neutrophils on a urethral smear", node: "tests" },
      { text: "Culture with antimicrobial sensitivities", node: "variation" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "NAAT: first-void urine in men, vulvovaginal swab in women, plus rectal and pharyngeal swabs by sexual history",
        shows: {
          beginner: "A very sensitive test that finds the bacterium's genetic material wherever it is hiding.",
          student: "Most sensitive test at every site. A reactive result from a low-prevalence population or an extragenital site is confirmed by the laboratory with a second target.",
        },
        node: "tests",
        claims: ["INF-GON-001", "INF-GON-020"],
      },
      { test: "Microscopy of a Gram-stained urethral (or cervical) smear in symptomatic patients, where available", shows: "Intracellular Gram-negative diplococci allow diagnosis and treatment at the same visit.", node: "tests", claims: ["INF-GON-020"] },
    ],
    confirmatory: [
      { test: "Culture from every infected site before antibiotics", shows: "Antimicrobial sensitivities, to guide treatment if first-line fails and to track resistance.", node: "variation", claims: ["INF-GON-001"] },
      { test: "Chlamydia NAAT, and blood tests for HIV and syphilis", shows: "Co-infection, especially with chlamydia, is common.", node: "tests", claims: ["INF-GON-001"] },
    ],
    definitive: [
      { test: "Suspected disseminated infection: blood cultures, joint aspirate for microscopy, culture and NAAT, and swabs of all mucosal sites", shows: "Joint and blood cultures are often negative; the organism is more often found at a silent mucosal site.", node: "dgi", claims: ["INF-GON-020"] },
      { test: "Test of cure after treatment", shows: "Confirms eradication and detects treatment failure from resistance; timing depends on the test used.", node: "variation", claims: ["INF-GON-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Refer to or discuss with a sexual health service; take cultures, then treat at the first visit when microscopy is positive or a partner has confirmed infection", claims: ["INF-GON-001", "INF-GON-020"] },
      { action: "Neonatal conjunctivitis, septic arthritis or suspected disseminated infection: same-day hospital assessment and intravenous treatment", claims: ["INF-GON-001", "INF-GON-020"] },
    ],
    firstLine: [
      { action: "A single intramuscular dose of ceftriaxone", detail: { beginner: "One injection cures most infections.", student: "Oral ciprofloxacin as a single dose is an option only when sensitivity is known before treatment. Ceftriaxone is also used in pregnancy." }, claims: ["INF-GON-020"] },
      { action: "No sex until 7 days after the patient and partners have been treated", claims: ["INF-GON-020"] },
      { action: "Partner notification with testing and treatment of recent partners", claims: ["INF-GON-001"] },
    ],
    definitive: [
      { action: "Test of cure for all patients, and treat chlamydia if present or not excluded", claims: ["INF-GON-001", "INF-GON-020"] },
      { action: "Offer HIV and syphilis testing, hepatitis B vaccination and HIV pre-exposure prophylaxis where indicated, and condom advice", claims: ["INF-GON-001", "INF-GON-020"] },
    ],
    escalation: [
      { action: "Treatment failure or a resistant isolate: seek specialist and microbiology advice, re-culture, treat according to sensitivities and report to public health surveillance", claims: ["INF-GON-001", "INF-GON-020"] },
      { action: "PID or epididymo-orchitis: ceftriaxone plus a longer oral regimen covering chlamydia (and anaerobes in PID)", claims: ["INF-GON-020"] },
    ],
  },
  reasoning: [
    { answer: "Mucus, IgA, urine flow and complement protect the columnar epithelium of the urethra and endocervix." },
    { answer: "The gonococcus adheres with pili, cleaves IgA and provokes an intense neutrophil response, while varying its surface to escape immunity." },
    { answer: "Pus at the infected site; ascent to tubes or epididymis; rarely bloodstream spread to joints and skin; infection of the newborn eye." },
    { answer: "Men: purulent discharge and dysuria within days. Women: often silent, or discharge and bleeding. Throat and rectum: usually silent." },
    { answer: "Chlamydia and other non-gonococcal urethritis, trichomoniasis, urinary tract infection; for the joint, reactive arthritis and other septic arthritis." },
    { answer: "Fever with a hot joint or pustular rash, acute testicular pain (exclude torsion), pelvic pain with fever or a positive pregnancy test, and purulent conjunctivitis in a newborn." },
    { answer: "Culture first, then one injectable dose observed in clinic; prove cure; treat the sexual network and test for other infections." },
    { answer: "Known sensitivities (an oral option), infection acquired abroad or treatment failure (resistance), upper tract or disseminated disease (longer and broader treatment), and recurrent infection (prevention, complement testing if disseminated)." },
  ],
  twist: {
    change: "A week later the same man has not had the injection and now has a hot swollen knee, painful wrists and three small pustules on his fingers.",
    consequence: "This is disseminated gonococcal infection. He needs admission, joint aspiration, blood cultures and swabs of all mucosal sites, then intravenous ceftriaxone, rather than a single outpatient dose.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person can catch gonorrhoea repeatedly and why no single antibiotic has remained reliable.",
      prompt: "Think about what the organism does to its surface and its DNA.",
      keyPoints: ["Antigenic and phase variation of pili and Opa proteins", "No protective immune memory", "Natural competence: takes up DNA, including from pharyngeal commensal Neisseria", "Stepwise resistance to successive antibiotic classes"],
      model: "The gonococcus continually varies its main surface proteins, so antibodies raised in one infection do not recognise the next, and infection leaves no protective immunity. It also readily takes up DNA from its surroundings, acquiring resistance genes and mutations, so each widely used antibiotic class has been lost in turn, leaving ceftriaxone as the main reliable agent.",
      rule: "It changes its coat and borrows genes.",
    },
    q2: {
      kind: "recognition",
      stem: "A 20-year-old woman has a week of fever, pain moving between her wrists, ankles and knees, tender swelling along the tendons at the back of one wrist, and four small pustules on her fingers. She has no genital symptoms.",
      prompt: "What is the likely diagnosis, and where will you find the organism?",
      keyPoints: ["Disseminated gonococcal infection", "Arthritis-dermatitis pattern with tenosynovitis", "Mucosal infection often silent", "NAAT and culture from cervix, pharynx and rectum plus blood cultures"],
      model: "Disseminated gonococcal infection. The triad of migratory joint pain, tenosynovitis and sparse pustules in a sexually active young adult is characteristic. Blood and joint cultures are often negative, so take NAAT and culture from all mucosal sites, and treat with intravenous ceftriaxone.",
      answerLabel: "Disseminated gonococcal infection",
      rule: "Joints, tendons, pustules: swab the mucosa.",
    },
    q3: {
      kind: "management",
      stem: "A 27-year-old man has microscopy-confirmed gonococcal urethritis. Culture has been sent and sensitivities are not yet known. He has no allergies.",
      lead: "Which treatment is most appropriate?",
      options: [
        { text: "Single intramuscular dose of ceftriaxone", why: "Correct. First line when sensitivities are unknown." },
        { text: "Single oral dose of ciprofloxacin", why: "Only when the isolate is known to be sensitive; quinolone resistance is common.", errorType: "threshold" },
        { text: "Oral doxycycline for 7 days", why: "Treats chlamydia; not reliable for gonorrhoea.", errorType: "discrimination" },
        { text: "Oral amoxicillin for 7 days", why: "Penicillin resistance is widespread.", errorType: "knowledge" },
        { text: "Wait for sensitivities before treating", why: "Delays cure and allows onward transmission.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Treat at the first visit with ceftriaxone once culture has been taken. Arrange a test of cure, a full STI screen and partner notification.",
      rule: "Culture, then ceftriaxone.",
    },
    q4: {
      kind: "investigation",
      stem: "A 30-year-old man who has sex with men has no symptoms. A regular partner has just been diagnosed with gonorrhoea. He reports oral and receptive anal sex.",
      lead: "Which set of samples is most appropriate?",
      options: [
        { text: "First-void urine, pharyngeal swab and rectal swab for NAAT", why: "Correct. Test every exposed site; extragenital infection is usually silent." },
        { text: "First-void urine for NAAT only", why: "Misses pharyngeal and rectal infection.", errorType: "application" },
        { text: "Mid-stream urine for culture", why: "Standard urine culture does not detect gonococci.", errorType: "knowledge" },
        { text: "Urethral smear microscopy only", why: "Insensitive in asymptomatic men and does not sample other sites.", errorType: "discrimination" },
        { text: "Blood for gonococcal serology", why: "No useful serological test exists.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Sampling follows the sexual history. As a contact he is also offered treatment, with culture from any positive site.",
      rule: "Swab where the exposure was.",
    },
    q5: {
      kind: "discrimination",
      stem: "A baby aged 3 days has both eyelids markedly swollen with thick pus pouring from the eyes.",
      lead: "What is the most likely organism?",
      options: [
        { text: "Neisseria gonorrhoeae", why: "Correct. Early onset, within the first few days, and profusely purulent." },
        { text: "Chlamydia trachomatis", why: "Typically later, at one to two weeks, and less purulent.", errorType: "discrimination" },
        { text: "Blocked nasolacrimal duct", why: "A sticky, watering eye without lid swelling or profuse pus.", errorType: "discrimination" },
        { text: "Adenovirus", why: "Watery discharge; unusual in the first days of life.", errorType: "reading" },
        { text: "Herpes simplex virus", why: "Usually later, with vesicles or keratitis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Gonococcal ophthalmia neonatorum threatens the cornea within hours to days. It needs urgent swabs, systemic antibiotic treatment and testing and treatment of the mother and her partner.",
      rule: "Pus in the first days of life: gonococcus first.",
      safetyCritical: true,
    },
  },
  levels: {
    "Condomless vaginal, anal or oral sex with an infected partner": { beginner: "Sex without a condom with someone infected" },
    "Pili and opacity proteins attach to columnar epithelium": { beginner: "The bacteria grip the lining" },
    "Intense neutrophil response": { beginner: "White cells flood in and make pus" },
    "Purulent discharge and dysuria; often silent in women, throat and rectum": { beginner: "Pus and burning, or no symptoms at all" },
    "NAAT positive; Gram-negative intracellular diplococci; culture for sensitivities": { beginner: "Tests find it and check which drugs work" },
    "Antigenic variation and acquired resistance: no lasting immunity": { beginner: "It keeps changing and resists antibiotics" },
    "Ascending infection: PID, epididymo-orchitis, infertility": { beginner: "It can climb to the tubes or testicle" },
    "Disseminated gonococcal infection: arthritis, tenosynovitis, skin lesions": { beginner: "Rarely it spreads to joints and skin" },
    "Ophthalmia neonatorum": { beginner: "A newborn's eyes can be infected" },
  },
  enquiry: {
    opening: "A century of attempts to vaccinate against gonorrhoea failed. Then a vaccine designed for a different disease appeared to offer some protection.",
    questions: [
      {
        question: "Can a vaccine against group B meningococcus protect against gonorrhoea?",
        status: "emerging",
        answer: {
          beginner: "The germ that causes one kind of meningitis is a close relative of the gonorrhoea germ. People given a vaccine against that meningitis seem to catch gonorrhoea somewhat less often. The protection is partial, and how long it lasts is not yet clear.",
          student: "Neisseria meningitidis and N. gonorrhoeae share many outer membrane proteins. Observational studies of outer membrane vesicle-containing group B meningococcal vaccines have reported a moderate reduction in gonorrhoea diagnoses among vaccinated people. On that basis the UK has begun offering the vaccine to those at highest risk. Protection is incomplete, so condoms, testing and treatment remain essential.",
          advanced: "The evidence is largely observational and so open to confounding by behaviour and health-seeking; randomised trial results have been less consistent than the observational signal. The antigens responsible, the duration of protection and the effect on pharyngeal carriage and transmission are not established. Modelling suggests that even a partially effective vaccine could matter at population level if it slows the spread of resistant strains.",
        },
        discriminate: "Randomised trials with gonorrhoea incidence at each anatomical site as the outcome, and follow-up long enough to measure waning, would separate a true vaccine effect from confounding.",
        limits: "Effect estimates vary between studies and populations, and the vaccine was not designed against the gonococcus.",
        claims: ["INF-GON-010", "INF-GON-020"],
      },
    ],
  },
  sources: [S.cksGonorrhoea, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-GON-010", text: "Neisseria gonorrhoeae as a Gram-negative diplococcus infecting columnar epithelium; adherence by pili and Opa proteins, IgA protease and the neutrophil response; incubation and symptom patterns by sex and site; antigenic variation, lack of immunity, natural competence and the history of antimicrobial resistance; complications including PID, epididymo-orchitis, disseminated infection and ophthalmia neonatorum; the association with complement deficiency; differential diagnosis; the antigenic relationship to the meningococcus and the state of vaccine evidence. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-GON-001", text: "Gonorrhoea infects the urethra, endocervix, rectum, pharynx and conjunctiva; it is symptomatic in over 90% of men (discharge, dysuria 2 to 8 days after exposure) and about 50% of women; rectal and pharyngeal infection is usually asymptomatic. Diagnose by NAAT or culture. Refer all suspected cases to a sexual health service. Admit suspected disseminated gonorrhoea and severe or complicated PID; refer conjunctival infection, other complications, treatment failure or allergy, and suspected ascending infection. Take a culture before antibiotics where possible; screen for other STIs and HIV; patient-led partner notification; follow up at 1 week. Test of cure for everyone, prioritising persistent symptoms, pharyngeal infection, non-first-line treatment or acquisition in the Asia-Pacific region.", source: "nice-cks-gonorrhoea", locator: "CKS Gonorrhoea: Summary", review: "unreviewed" },
    { id: "INF-GON-020", text: "Sampling sites and Gram-stained microscopy; investigations for disseminated infection; single-dose intramuscular ceftriaxone (dose not read on the CKS summary); no sex until 7 days after treatment; treating chlamydia; hepatitis B vaccination and HIV PrEP; reporting resistance; PID and epididymo-orchitis regimens. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
