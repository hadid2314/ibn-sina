import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Syphilis. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; testing and treatment points are not yet checked against
 * UK guidance.
 */
export const syphilis: TopicPage = {
  slug: "syphilis",
  vignette: {
    text:
      "A 29-year-old man attends a sexual health clinic with a widespread, non-itchy, coppery-red rash that includes his palms and soles. He feels tired and achy and has noticed lumps in his neck and groins. Two months ago he had a single firm sore on his penis that did not hurt and healed by itself within a few weeks, so he did not seek advice. He has had several new partners this year.",
    question: "How are the healed sore and the present rash connected, and why did the sore's disappearance not mean the infection had gone?",
    reveal:
      "Secondary syphilis. Treponema pallidum entered at the site of the sore (the primary chancre), which heals without treatment while the organism spreads through the blood. Weeks later the disseminated infection shows as a rash involving the palms and soles, generalised lymphadenopathy and mucosal lesions. Diagnosis is by serology (and PCR from any lesion), treatment is intramuscular benzathine benzylpenicillin, and he needs a full sexual health screen including an HIV test, partner notification and follow-up serology.",
  },
  summary: {
    beginner:
      "Syphilis is an infection caught mainly through sex. It starts as a painless sore where the germ got in, which heals by itself. Weeks later the germ, now spread through the body, causes a rash and a flu-like illness, and these also settle. The infection then hides for years and, untreated, can later damage the brain, nerves, heart and other organs, or pass from a pregnant woman to her baby. A blood test finds it and penicillin injections cure it.",
    student:
      "Syphilis is caused by the spirochaete Treponema pallidum, transmitted sexually, vertically and rarely by blood. Primary: a painless, indurated ulcer (chancre) with painless regional lymphadenopathy about three weeks after exposure, healing spontaneously. Secondary (weeks later): systemic illness, generalised non-itchy rash including palms and soles, condylomata lata, mucous patches, generalised lymphadenopathy, patchy alopecia; highly infectious. Latent: positive serology without signs (early or late). Tertiary (years later): gummas, cardiovascular syphilis (aortitis, aortic regurgitation, aneurysm) and neurosyphilis (tabes dorsalis, general paresis, Argyll Robertson pupils). Neurosyphilis and eye or ear involvement can occur at any stage. Test with a treponemal antibody test (stays positive for life) and a non-treponemal test such as the rapid plasma reagin (RPR), whose titre tracks activity and response to treatment; use dark-ground microscopy or PCR on lesions. Treat with parenteral penicillin (benzathine benzylpenicillin); warn of the Jarisch-Herxheimer reaction; test for HIV and other infections; notify partners; all pregnant women are offered screening.",
    advanced:
      "The stages overlap, and the pathology throughout is an obliterative endarteritis with a plasma-cell-rich infiltrate; tertiary lesions reflect a delayed-type hypersensitivity response to few organisms. Serology has pitfalls: both tests may be negative in very early primary disease, a very high antibody titre can give a falsely negative non-treponemal test (the prozone effect), biological false positives occur in pregnancy, autoimmune disease and other infections, and treponemal tests cannot separate syphilis from the endemic treponematoses (yaws, pinta, bejel). HIV co-infection is common and may alter presentation. Because the organism cannot be routinely cultured, penicillin remains standard on the basis of long clinical experience more than modern trials.",
  },
  normal: {
    beginner: "Intact skin and the moist lining of the genitals, mouth and rectum keep most germs out, and the immune system usually clears those that enter.",
    student:
      "Mucosal and skin barriers, innate immunity and then antibody and T-cell responses contain most bacterial infections. The placenta protects the fetus from most maternal organisms, and antenatal screening looks for the few that cross.",
    advanced: "Treponema pallidum has few exposed outer-membrane proteins and varies those it has, so it evades antibody and persists despite a vigorous immune response; infection does not give lasting protective immunity and reinfection is common.",
  },
  keyPoints: [
    "Painless indurated genital ulcer with painless nodes: primary syphilis until proven otherwise.",
    "Rash on the palms and soles with lymphadenopathy: think secondary syphilis.",
    "Treponemal tests stay positive for life; the RPR titre shows activity and should fall after treatment.",
    "Treatment is parenteral penicillin; warn about the Jarisch-Herxheimer reaction.",
    "Always offer HIV testing and a full screen, and trace partners.",
    "Untreated infection in pregnancy causes miscarriage, stillbirth and congenital syphilis.",
  ],
  mechanism: [
    {
      id: "exposure",
      kind: "trigger",
      label: "Sexual or vertical exposure to Treponema pallidum",
      why: {
        beginner: "The germ passes from one person to another during sex through contact with a sore, or from mother to baby in the womb.",
        student: "Transmission needs contact with an infectious lesion of early syphilis (oral, vaginal or anal sex) or passage across the placenta. Risk is higher with multiple partners and condomless sex; incidence is highest in gay, bisexual and other men who have sex with men.",
      },
      claims: ["INF-SYP-010"],
    },
    {
      id: "entry",
      kind: "process",
      label: "Spirochaetes enter through mucosa or tiny breaks in skin and multiply",
      from: [{ id: "exposure", verb: "allows", type: "causes" }],
      why: {
        beginner: "The thin, spiral germ slips through tiny breaks in the skin or lining and slowly multiplies where it entered.",
        student: "The organism divides slowly at the entry site, provoking an obliterative endarteritis with lymphocytes and plasma cells. The incubation period is about three weeks, with a wide range.",
      },
      claims: ["INF-SYP-010"],
    },
    {
      id: "chancre",
      kind: "sign",
      label: "Painless indurated chancre with regional lymph nodes",
      from: [{ id: "entry", verb: "produces", type: "causes" }],
      predict: "The ulcer is full of organisms yet heals without treatment. Does healing mean the infection has cleared?",
      why: {
        beginner: "A firm, usually single, painless sore appears where the germ entered. It heals in a few weeks even without treatment, so it is easily missed.",
        student: "A clean-based, indurated, usually solitary and painless ulcer with rubbery non-tender nodes. It may be hidden on the cervix, in the rectum or in the mouth. Local immunity heals the ulcer in a few weeks but does not eradicate infection.",
      },
      claims: ["INF-SYP-010"],
    },
    {
      id: "spread",
      kind: "process",
      label: "Spread through blood and lymph to every organ",
      from: [{ id: "entry", verb: "is followed within days by", type: "causes" }],
      why: {
        beginner: "Even before the sore appears, the germ has begun to travel around the body in the blood.",
        student: "Dissemination is early and wide, including to the central nervous system and, in pregnancy, across the placenta.",
      },
      claims: ["INF-SYP-010"],
    },
    {
      id: "secondary",
      kind: "symptom",
      label: "Rash including palms and soles, malaise, generalised lymphadenopathy",
      from: [{ id: "spread", verb: "weeks later shows as", type: "causes" }],
      why: {
        beginner: "Some weeks later there is a flu-like illness with swollen glands and a rash that does not itch and often covers the palms and soles.",
        student: "Secondary syphilis: symmetrical maculopapular rash, condylomata lata in moist flexures, mucous patches and snail-track ulcers, patchy alopecia, and sometimes hepatitis, nephrotic syndrome, uveitis or meningitis. Lesions are infectious and resolve spontaneously.",
      },
      claims: ["INF-SYP-010"],
    },
    {
      id: "serology",
      kind: "lab",
      label: "Positive treponemal antibody test and RPR",
      from: [{ id: "spread", verb: "provokes antibodies, giving", type: "reveals" }],
      why: {
        beginner: "The body makes antibodies that a blood test can detect. One kind stays for life; the other rises and falls with how active the infection is.",
        student: "Treponemal tests (enzyme immunoassay, TPPA) become positive early and usually remain so for life. Non-treponemal tests (RPR, VDRL) detect antibody to cardiolipin; the titre is highest in secondary disease and falls with treatment.",
      },
      claims: ["INF-SYP-010"],
    },
    {
      id: "latent",
      kind: "process",
      label: "Latent infection: no signs, positive serology",
      from: [{ id: "secondary", verb: "settles into", type: "causes" }],
      why: {
        beginner: "The rash fades and the person feels well, but the germ is still present and only a blood test will show it.",
        student: "Early latent infection can relapse to infectious secondary disease; late latent infection is not sexually infectious but can still be passed to a fetus and can progress.",
      },
      claims: ["INF-SYP-010"],
    },
    {
      id: "tertiary",
      kind: "complication",
      label: "Tertiary disease: neurosyphilis, aortitis, gummas",
      from: [{ id: "latent", verb: "after years, in some untreated people, progresses to", type: "risk" }],
      why: {
        beginner: "Years later, in some people who were never treated, slow inflammation damages the brain and spinal cord, the main artery from the heart, or forms rubbery lumps in skin and bone.",
        student: "Endarteritis of the vasa vasorum weakens the ascending aorta (aneurysm, aortic regurgitation). Neurosyphilis includes meningovascular disease, general paresis (dementia, personality change) and tabes dorsalis (dorsal column loss, lightning pains, Argyll Robertson pupils). Gummas are granulomatous lesions of skin, bone or viscera.",
      },
      claims: ["INF-SYP-010"],
    },
    {
      id: "congenital",
      kind: "complication",
      label: "Congenital syphilis, miscarriage or stillbirth",
      from: [{ id: "spread", verb: "in pregnancy crosses the placenta, causing", type: "risk" }],
      why: {
        beginner: "An infected mother can pass the germ to her baby, which may be lost or be born with the infection. Treating the mother early in pregnancy prevents this.",
        student: "Risk is greatest with early maternal infection. Outcomes include miscarriage, stillbirth, prematurity, and early (rash, snuffles, hepatosplenomegaly, bone lesions) or late (Hutchinson teeth, interstitial keratitis, deafness, saddle nose) congenital disease.",
      },
      claims: ["INF-SYP-010"],
    },
  ],
  mindMap: [
    { label: "Stages", items: ["Primary", "Secondary", "Early latent", "Late latent", "Tertiary", "Congenital"] },
    { label: "Secondary features", items: ["Palm and sole rash", "Condylomata lata", "Mucous patches", "Lymphadenopathy", "Patchy alopecia", "Uveitis"] },
    { label: "Tertiary", items: ["Gumma", "Aortitis and aneurysm", "Tabes dorsalis", "General paresis", "Argyll Robertson pupil"] },
    { label: "Tests", items: ["Dark-ground microscopy", "PCR of lesion", "Treponemal EIA or TPPA", "RPR or VDRL titre", "CSF examination"] },
    { label: "Management", items: ["Benzathine benzylpenicillin", "Jarisch-Herxheimer warning", "HIV and STI screen", "Partner notification", "Follow-up RPR"] },
    { label: "Genital ulcer differentials", items: ["Herpes simplex", "Chancroid", "Lymphogranuloma venereum", "Behcet disease", "Trauma", "Malignancy"] },
  ],
  presentation: {
    symptoms: [
      { text: "A single painless genital, anal or oral sore that heals by itself", node: "chancre", presents: ["urethral-discharge-and-genital-ulcers-warts"], claims: ["INF-SYP-010"] },
      { text: "Non-itchy generalised rash, including palms and soles", node: "secondary", presents: ["skin-rash-acute-and-chronic"], claims: ["INF-SYP-010"] },
      { text: "Fever, malaise, sore throat, headache, muscle aches", node: "secondary", presents: ["fever"] },
      { text: "No symptoms: found on screening (antenatal, sexual health, blood donation)", node: "latent" },
      { text: "Late: memory and personality change, shooting leg pains, unsteadiness, visual or hearing loss", node: "tertiary", presents: ["memory-loss"] },
    ],
    signs: [
      { text: "Indurated, clean-based ulcer with rubbery, non-tender regional nodes", node: "chancre", presents: ["vulval-itching-lesion"] },
      { text: "Generalised lymphadenopathy", node: "secondary", presents: ["lymphadenopathy"] },
      { text: "Condylomata lata (flat, moist, wart-like plaques), mucous patches, patchy hair loss", node: "secondary" },
      { text: "Argyll Robertson pupils, loss of proprioception and reflexes, aortic regurgitation murmur", node: "tertiary" },
      { text: "Newborn with rash, bloody nasal discharge, hepatosplenomegaly", node: "congenital" },
    ],
    labs: [
      { text: "Positive treponemal antibody test with a reactive RPR titre", node: "serology" },
      { text: "Treponema pallidum on dark-ground microscopy or PCR of a lesion", node: "chancre" },
      { text: "Neurosyphilis: raised cerebrospinal fluid white cells and protein", node: "tertiary" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Syphilis serology: treponemal antibody test with a quantitative non-treponemal test (RPR)",
        shows: {
          beginner: "A blood test shows whether the person has ever had syphilis and how active it is now.",
          student: "A treponemal test screens; a second, different treponemal test confirms; the RPR titre gives activity and a baseline for follow-up. Repeat if exposure was recent and the first test is negative.",
        },
        node: "serology",
        claims: ["INF-SYP-001", "INF-SYP-020"],
      },
      { test: "Full sexual health screen: HIV, hepatitis B and C as indicated, chlamydia and gonorrhoea", shows: "Co-infection is common and changes management.", node: "exposure", claims: ["INF-SYP-001", "INF-SYP-020"] },
    ],
    confirmatory: [
      { test: "Dark-ground microscopy or PCR of fluid from an ulcer or moist lesion", shows: "The organism itself, useful in early primary disease before serology turns positive. Swab for herpes simplex at the same time.", node: "chancre", claims: ["INF-SYP-001", "INF-SYP-020"] },
    ],
    definitive: [
      { test: "Assessment for neurological, eye, ear and cardiovascular involvement, with lumbar puncture and imaging when symptoms or signs suggest it", shows: "Neurosyphilis (cerebrospinal fluid pleocytosis, raised protein, reactive serology) or aortic disease, which change the treatment regimen and follow-up.", node: "tertiary", claims: ["INF-SYP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Refer to or manage with a sexual health (genitourinary medicine) service; advise no sexual contact until treatment and follow-up advice are complete", claims: ["INF-SYP-001"] },
      { action: "Pregnancy with positive serology, or any neurological, eye or ear symptoms: urgent specialist assessment", claims: ["INF-SYP-020"] },
    ],
    firstLine: [
      { action: "Intramuscular benzathine benzylpenicillin: a single dose for early infection, a longer weekly course for late latent infection", claims: ["INF-SYP-020"] },
      { action: "Warn about the Jarisch-Herxheimer reaction (fever, rigors, headache and aches within hours of the first dose in early disease): self-limiting, managed with rest and paracetamol, and not a penicillin allergy", claims: ["INF-SYP-020"] },
      { action: "Partner notification with testing and treatment of contacts; offer HIV testing and other screening", claims: ["INF-SYP-001", "INF-SYP-020"] },
    ],
    definitive: [
      { action: "Follow-up RPR titres over the following months: a fourfold fall indicates response; a fourfold rise suggests reinfection or treatment failure", claims: ["INF-SYP-020"] },
      { action: "Penicillin allergy: specialist choice of an alternative such as doxycycline in non-pregnant adults, or desensitisation when penicillin is essential", claims: ["INF-SYP-020"] },
    ],
    escalation: [
      { action: "Neurosyphilis, ocular or otological syphilis: specialist regimen that achieves treponemicidal levels in cerebrospinal fluid, often with steroid cover", claims: ["INF-SYP-020"] },
      { action: "Pregnancy: treat promptly with penicillin under joint sexual health and obstetric care, with a birth plan for assessment of the baby", claims: ["INF-SYP-020"] },
      { action: "Cardiovascular syphilis: cardiology assessment alongside treatment", claims: ["INF-SYP-020"] },
    ],
  },
  reasoning: [
    { answer: "Skin and mucosa keep organisms out, and immune responses normally clear those that enter; the placenta shields the fetus from most infections." },
    { answer: "Treponema pallidum enters through mucosa or micro-abrasions, multiplies locally and spreads through the blood within days, evading the immune response." },
    { answer: "A local ulcer, then disseminated disease, then latency; years later vascular inflammation damages the aorta and nervous system, and in pregnancy the fetus is infected." },
    { answer: "Painless genital ulcer; later a non-itchy rash on trunk, palms and soles with lymphadenopathy; often no symptoms and found on screening." },
    { answer: "Ulcer: herpes simplex (painful, multiple), chancroid, lymphogranuloma venereum, Behcet disease, malignancy. Rash: pityriasis rosea, drug eruption, HIV seroconversion, viral exanthem, guttate psoriasis." },
    { answer: "Visual loss, hearing loss, headache with meningism, stroke in a young adult or cognitive change (neurosyphilis at any stage), and any positive result in pregnancy." },
    { answer: "Confirm with serology, stage the infection, treat with penicillin at a duration set by the stage, warn about the Jarisch-Herxheimer reaction, test for HIV, treat partners and document serological cure." },
    { answer: "Late or unknown duration, neurological or eye involvement, pregnancy, HIV co-infection and penicillin allergy each change the regimen or the intensity of follow-up." },
  ],
  twist: {
    change: "The same man also reports two weeks of blurred vision and a painful red eye.",
    consequence: "Ocular involvement (uveitis) is managed as neurosyphilis: he needs urgent ophthalmology and specialist assessment and a neurosyphilis regimen, not the single intramuscular dose used for uncomplicated early infection.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the two kinds of blood test for syphilis behave differently after successful treatment.",
      prompt: "What does each test detect?",
      keyPoints: ["Treponemal tests detect antibody to the organism itself", "They usually stay positive for life", "Non-treponemal tests (RPR, VDRL) detect antibody to cardiolipin released during active infection", "Their titre falls after treatment and rises with reinfection"],
      model: "Treponemal tests detect specific antibody to Treponema pallidum, which persists for life once formed, so they show that infection has occurred at some time. Non-treponemal tests detect antibody to cardiolipin-type lipid released by tissue damage and the organism during active infection; the titre is highest in secondary disease and falls after treatment, so it is used to judge activity, response and reinfection.",
      rule: "Treponemal test: ever infected. RPR titre: how active now.",
    },
    q2: {
      kind: "recognition",
      stem: "Six hours after her first penicillin injection for secondary syphilis, a woman develops a temperature of 38.5 °C, rigors, headache and muscle aches, and her rash looks brighter. She has no wheeze, lip swelling or urticaria, and her blood pressure is normal.",
      prompt: "What is this, and what should be done?",
      keyPoints: ["Onset hours after the first dose in early disease", "Fever, rigors, headache, myalgia, flare of rash", "No features of anaphylaxis", "Jarisch-Herxheimer reaction: reassure, paracetamol, continue treatment"],
      model: "A Jarisch-Herxheimer reaction: an inflammatory response to products released from dying spirochaetes. It is self-limiting within about a day and is treated with rest, fluids and paracetamol. It is not an allergy, and penicillin should not be withheld in future. Extra care is taken in pregnancy and in neurological or cardiovascular disease.",
      answerLabel: "Jarisch-Herxheimer reaction",
      rule: "Fever hours after the first dose is the reaction to dying organisms, not allergy.",
    },
    q3: {
      kind: "investigation",
      stem: "A 34-year-old man has a single painless, firm ulcer on the shaft of his penis for one week, with rubbery non-tender inguinal nodes. Sexual contact with a new partner was four weeks ago.",
      lead: "Which approach is most likely to establish the diagnosis today?",
      options: [
        { text: "Dark-ground microscopy or PCR of fluid from the ulcer, with syphilis serology", why: "Correct. Direct detection finds the organism in early primary disease, when serology may still be negative." },
        { text: "Urine nucleic acid test for chlamydia and gonorrhoea only", why: "Part of the screen but does not test for the cause of a painless indurated ulcer.", errorType: "application" },
        { text: "Bacterial culture of an ulcer swab for Treponema pallidum", why: "The organism cannot be grown on routine culture media.", errorType: "knowledge" },
        { text: "RPR alone, and reassure if negative", why: "Non-treponemal tests can be negative in early primary disease.", errorType: "threshold" },
        { text: "Biopsy of the ulcer as the first test", why: "Unnecessarily invasive; reserved for atypical or persistent lesions.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "In early primary syphilis the lesion is teeming with organisms while antibody is still developing, so test the lesion directly and send serology, repeating it if negative.",
      rule: "Early ulcer: test the lesion and the blood.",
    },
    q4: {
      kind: "management",
      stem: "A 25-year-old man has confirmed early latent syphilis. He has no neurological, eye or ear symptoms and no drug allergies.",
      lead: "What is the standard treatment?",
      options: [
        { text: "Intramuscular benzathine benzylpenicillin", why: "Correct. Long-acting parenteral penicillin is the standard treatment for early syphilis." },
        { text: "Oral phenoxymethylpenicillin for five days", why: "Does not give the sustained treponemicidal levels needed for a slowly dividing organism.", errorType: "mechanism" },
        { text: "A single dose of oral metronidazole", why: "Treats anaerobes and protozoa, not spirochaetes.", errorType: "knowledge" },
        { text: "No treatment because he has no symptoms", why: "Latent infection can relapse, be transmitted and progress to tertiary disease.", errorType: "application" },
        { text: "Topical antibiotic to the site of the original sore", why: "The infection is systemic from an early stage.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Treponema pallidum divides slowly, so treatment must keep penicillin levels above the killing concentration for a sustained period; a depot intramuscular preparation does this.",
      rule: "Slow-dividing organism: long-acting penicillin.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 22-year-old woman has several small, shallow, very painful ulcers on the vulva that began as blisters three days ago, with tender inguinal nodes, dysuria and a low-grade fever.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Primary genital herpes", why: "Correct. Multiple painful ulcers from vesicles with tender nodes and systemic upset." },
        { text: "Primary syphilis", why: "The chancre is classically single, indurated and painless with non-tender nodes.", errorType: "discrimination" },
        { text: "Secondary syphilis", why: "Causes a generalised rash and moist flat plaques, not a painful vesicular eruption.", errorType: "discrimination" },
        { text: "Genital warts", why: "Painless papules, not ulcers.", errorType: "reading" },
        { text: "Candidiasis", why: "Causes itching, soreness and discharge; fissures can occur but not vesicles with tender nodes and fever.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Pain separates the common causes of genital ulcers: herpes is painful and multiple, the syphilitic chancre painless and usually single. Both can coexist, so syphilis serology is still sent.",
      rule: "Painful and multiple: herpes. Painless and single: syphilis.",
    },
  },
  levels: {
    "Sexual or vertical exposure to Treponema pallidum": { beginner: "Caught through sex, or by a baby in the womb" },
    "Spirochaetes enter through mucosa or tiny breaks in skin and multiply": { beginner: "The germ gets in through tiny breaks and multiplies" },
    "Painless indurated chancre with regional lymph nodes": { beginner: "A firm painless sore that heals by itself" },
    "Spread through blood and lymph to every organ": { beginner: "The germ spreads around the body" },
    "Rash including palms and soles, malaise, generalised lymphadenopathy": { beginner: "A rash on palms and soles, with swollen glands" },
    "Positive treponemal antibody test and RPR": { beginner: "Blood tests turn positive" },
    "Latent infection: no signs, positive serology": { beginner: "The infection hides without symptoms" },
    "Tertiary disease: neurosyphilis, aortitis, gummas": { beginner: "Years later: damage to brain, nerves and heart" },
    "Congenital syphilis, miscarriage or stillbirth": { beginner: "The baby can be infected or lost" },
  },
  enquiry: {
    opening: "The first sore of syphilis heals without any treatment, which is exactly why the infection so often goes on to do harm.",
    questions: [
      {
        question: "Why do the early lesions heal while the organism survives in the body for decades?",
        status: "emerging",
        answer: {
          beginner: "The immune system clears most of the germs from the sore, so it heals. But the germ has very few markers on its surface for the immune system to grip, and it keeps changing them, so some survive in hiding.",
          student: "Local cell-mediated immunity clears organisms from early lesions. Persistence is attributed to the organism's sparse outer-membrane proteins, antigenic variation of surface proteins, slow division and residence in sites the immune response reaches poorly. The details are incompletely understood.",
          advanced: "Study has been limited because Treponema pallidum could not be grown in sustained laboratory culture until recently and is still not cultured in routine practice. Antigenic variation in a family of surface proteins is the best supported mechanism of evasion, but why only a minority of untreated people develop tertiary disease is not known.",
        },
        discriminate: "Following the surface protein variants in organisms taken from the same infection over time would show whether new variants appear as antibody to the old ones develops.",
        limits: "Much of what is taught about the untreated course comes from observations made before antibiotics, some gathered unethically; modern data on untreated disease cannot and should not be collected.",
        claims: ["INF-SYP-010"],
      },
    ],
  },
  sources: [S.cksSyphilis, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-SYP-010", text: "Transmission and early dissemination of Treponema pallidum; obliterative endarteritis; incubation of about three weeks; features of primary, secondary, latent, tertiary (gumma, cardiovascular, neurosyphilis) and congenital syphilis; behaviour of treponemal and non-treponemal antibody tests, including early false negatives, the prozone effect and biological false positives; mechanism of the Jarisch-Herxheimer reaction; immune evasion and persistence; differential diagnosis of genital ulcers and of the rash. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-SYP-001", text: "Syphilis (Treponema pallidum) is mostly sexually transmitted from infectious lesions. Early syphilis (within 2 years: primary, secondary, early latent) and late syphilis (late latent, tertiary); untreated, about a third progress. Complications: neurosyphilis at any stage, cardiovascular disease (aortic aneurysm, aortic regurgitation), gummas, adverse pregnancy outcomes and easier HIV transmission. Suspect with a solitary painless indurated chancre, non-itchy rash on palms and soles, condylomata lata, oral patches, generalised lymphadenopathy or unexplained neurological or eye symptoms. Refer all suspected syphilis to a sexual health service; advise no sexual contact until syphilis is excluded or treatment success is confirmed. Testing may include lesion swabs and serology; interpretation needs specialist input and often repeat testing. Offer other STI screening and partner notification through the clinic.", source: "nice-cks-syphilis", locator: "CKS Syphilis: Summary", review: "unreviewed" },
    { id: "INF-SYP-020", text: "Serology types (treponemal and RPR); dark-ground microscopy or PCR; lumbar puncture and imaging for neurological involvement; urgent assessment in pregnancy and neurological symptoms; benzathine benzylpenicillin regimens; Jarisch-Herxheimer reaction; RPR follow-up; penicillin allergy alternatives; neurosyphilis regimen; pregnancy and cardiovascular management. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
