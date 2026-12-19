import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Vaginal discharge: how normal discharge is produced and kept acidic, and how bacterial vaginosis, candida,
 * trichomonas, cervicitis, foreign bodies and malignancy change it. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const vaginalDischarge: TopicPage = {
  slug: "vaginal-discharge",
  vignette: {
    text:
      "A 28-year-old woman sees a practice nurse with a week of thin, greyish-white vaginal discharge with a fishy smell that is worse after sex. She has no itch or soreness, no pain and no fever. She has one regular male partner. On speculum examination there is a homogeneous grey discharge coating the vaginal walls; the cervix looks healthy. Vaginal pH on a narrow-range paper is 5.5.",
    question: "What is the most likely cause, and what should be done first?",
    reveal:
      "Bacterial vaginosis (BV): an overgrowth of mixed anaerobes replacing the normal lactobacilli, which raises vaginal pH and produces amines that smell fishy, especially when alkaline semen mixes with the discharge. A raised pH with typical discharge and no inflammation supports it; microscopy showing clue cells confirms it. Treatment is with metronidazole. BV is not classed as a sexually transmitted infection and the partner does not need treatment, but offering STI testing is sensible.",
  },
  summary: {
    beginner:
      "Some vaginal discharge is normal and changes through the month. It becomes a problem when it changes colour, smell or amount, or comes with itching, soreness, pain or bleeding. The commonest causes are an imbalance of the normal germs (bacterial vaginosis) and thrush. Some infections caught through sex also cause discharge. A swab and a simple acidity test usually tell them apart.",
    student:
      "Physiological discharge varies with the cycle, pregnancy and hormonal contraception. Non-sexually transmitted: bacterial vaginosis (thin, grey, fishy, pH above 4.5, clue cells) and vulvovaginal candidiasis (thick, white, itchy, pH 4.5 or below). Sexually transmitted: Trichomonas vaginalis (frothy yellow-green, itchy, pH raised, strawberry cervix), Chlamydia trachomatis and Neisseria gonorrhoeae (cervicitis, often asymptomatic; may cause intermenstrual or postcoital bleeding and pelvic pain). Other: retained tampon or foreign body, cervical ectropion or polyp, cervical or endometrial cancer (bloodstained discharge), fistula. Assess with a sexual history, pH, high vaginal swab or microscopy, and nucleic acid amplification tests (NAAT) for chlamydia and gonorrhoea.",
    advanced:
      "The vaginal microbiome is not a single 'normal': many women have lactobacillus-dominant communities, but some healthy women have diverse anaerobe-rich flora without symptoms. BV recurs often after treatment, possibly because of biofilm persistence and sexual transmission of BV-associated bacteria, even though it is not classed as an STI. BV in pregnancy is associated with preterm birth, but treating asymptomatic BV has not reliably reduced it.",
  },
  normal: {
    beginner: "The vagina makes a small amount of clear or white fluid that keeps it healthy. Friendly bacteria keep it slightly acidic, which stops harmful germs growing.",
    student:
      "Discharge is cervical mucus plus shed vaginal epithelial cells and transudate. Oestrogen builds glycogen-rich epithelium; lactobacilli ferment glycogen to lactic acid, keeping pH at about 3.8 to 4.5, and some produce hydrogen peroxide and bacteriocins. Mucus becomes clear and stretchy around ovulation.",
    advanced: "Low oestrogen states (before puberty, after menopause, lactation) thin the epithelium and raise pH, which changes the flora and the pattern of infections; atrophic vaginitis can cause discharge in older women.",
  },
  keyPoints: [
    "Take a sexual history: it decides whether STI testing is needed.",
    "Vaginal pH separates causes: raised in BV and trichomonas, normal in candida.",
    "Bloodstained discharge, postcoital or postmenopausal bleeding: examine the cervix and consider cancer.",
    "Pelvic pain, fever or cervical motion tenderness with discharge: think pelvic inflammatory disease.",
    "STIs need partner notification and testing for other STIs.",
  ],
  mechanism: [
    {
      id: "flora",
      kind: "trigger",
      label: "Lactobacilli keep the vagina acidic and discharge physiological",
      why: {
        beginner: "Friendly bacteria keep the vagina acidic, and normal discharge is clear or white with little smell.",
        student: "Oestrogen-driven glycogen feeds lactobacilli, which keep pH low and suppress other organisms; normal discharge varies with the cycle.",
      },
      claims: ["GYP-VDS-010"],
    },
    {
      id: "bv",
      kind: "process",
      label: "Anaerobes replace lactobacilli (bacterial vaginosis)",
      from: [{ id: "flora", verb: "is disturbed when", type: "causes" }],
      predict: "Why does the smell of BV get worse after sex?",
      why: {
        beginner: "The friendly bacteria are outgrown by others, the vagina becomes less acidic and the discharge smells fishy.",
        student: "Loss of lactobacilli allows Gardnerella vaginalis and other anaerobes to form a biofilm; pH rises above 4.5 and anaerobes produce volatile amines. Risk factors: douching, new or multiple partners, copper IUD, smoking. Little inflammation, so no itch or soreness.",
      },
      claims: ["GYP-VDS-010"],
    },
    {
      id: "candida",
      kind: "process",
      label: "Candida overgrows and inflames the vulvovaginal epithelium",
      from: [{ id: "flora", verb: "is disturbed when", type: "causes" }],
      why: {
        beginner: "A yeast that normally lives in small numbers grows too much, making the area itchy and sore.",
        student: "Candida albicans overgrows after antibiotics, in pregnancy, with poorly controlled diabetes or immunosuppression; it invades superficial epithelium and causes inflammation. pH stays normal.",
      },
      claims: ["GYP-VDS-010"],
    },
    {
      id: "sti",
      kind: "process",
      label: "Sexually transmitted organisms infect vagina or cervix",
      from: [{ id: "flora", verb: "is overcome when", type: "causes" }],
      why: {
        beginner: "Some infections caught through sex infect the vagina or the neck of the womb and change the discharge.",
        student: "Trichomonas vaginalis (a flagellated protozoan) infects vaginal epithelium; chlamydia and gonorrhoea infect columnar cells of the endocervix, causing mucopurulent cervicitis and contact bleeding. Many cervical infections are asymptomatic.",
      },
      claims: ["GYP-VDS-010"],
    },
    {
      id: "local",
      kind: "process",
      label: "Foreign body, ectropion or tumour changes discharge",
      from: [{ id: "flora", verb: "is disrupted when", type: "causes" }],
      why: {
        beginner: "A forgotten tampon, a raw-looking area on the cervix or, rarely, a cancer can also cause discharge.",
        student: "Retained tampon or other foreign body causes foul discharge; ectropion increases mucus; cervical, endometrial and vaginal cancers cause bloodstained or watery discharge; fistulae after surgery, radiotherapy or obstetric injury leak urine or faeces.",
      },
      claims: ["GYP-VDS-010"],
    },
    {
      id: "pattern",
      kind: "symptom",
      label: "Discharge character: thin and fishy, thick and itchy, frothy, or purulent",
      from: [
        { id: "bv", verb: "is seen as", type: "causes" },
        { id: "candida", verb: "is seen as", type: "causes" },
        { id: "sti", verb: "is seen as", type: "causes" },
      ],
      why: {
        beginner: "The look and smell of the discharge, and whether it itches, give strong clues.",
        student: "BV: thin, grey, fishy, non-itchy. Candida: thick white 'cottage cheese', itch, soreness, superficial dyspareunia, vulval erythema. Trichomonas: frothy yellow-green, itch, odour, strawberry cervix. Cervicitis: mucopurulent discharge, postcoital or intermenstrual bleeding.",
      },
      claims: ["GYP-VDS-010"],
    },
    {
      id: "swab",
      kind: "lab",
      label: "pH, microscopy and NAAT identify the organism",
      from: [
        { id: "bv", verb: "is confirmed by", type: "reveals" },
        { id: "sti", verb: "is confirmed by", type: "reveals" },
      ],
      why: {
        beginner: "A quick acidity test and swabs show which germ is responsible.",
        student: "pH above 4.5 in BV and trichomonas; 4.5 or below in candida. Microscopy: clue cells (BV), hyphae or spores (candida), motile trichomonads. NAAT on a vulvovaginal or endocervical swab for chlamydia, gonorrhoea and trichomonas; gonorrhoea culture for sensitivities.",
      },
      claims: ["GYP-VDS-020"],
    },
    {
      id: "pid",
      kind: "complication",
      label: "Ascending infection: pelvic inflammatory disease and tubal damage",
      from: [{ id: "sti", verb: "can ascend, causing", type: "risk" }],
      why: "Chlamydia and gonorrhoea ascend to cause endometritis and salpingitis, leading to chronic pelvic pain, subfertility and ectopic pregnancy.",
      claims: ["GYP-VDS-010"],
    },
    {
      id: "preg",
      kind: "complication",
      label: "Pregnancy complications and missed malignancy",
      from: [
        { id: "bv", verb: "in pregnancy is linked to", type: "risk" },
        { id: "local", verb: "if missed, allows", type: "risk" },
      ],
      why: "BV and trichomonas are associated with preterm birth and preterm rupture of membranes; chlamydia and gonorrhoea can infect the newborn's eyes. Attributing bloodstained discharge to infection can delay diagnosis of cervical or endometrial cancer.",
      claims: ["GYP-VDS-010"],
    },
  ],
  mindMap: [
    { label: "Physiological", items: ["Cycle-related", "Pregnancy", "Hormonal contraception", "Cervical ectropion"] },
    { label: "Non-sexually transmitted", items: ["Bacterial vaginosis", "Vulvovaginal candidiasis", "Atrophic vaginitis", "Foreign body or retained tampon"] },
    { label: "Sexually transmitted", items: ["Trichomonas vaginalis", "Chlamydia", "Gonorrhoea", "Mycoplasma genitalium"] },
    { label: "Other", items: ["Cervical polyp", "Cervical, endometrial or vaginal cancer", "Fistula", "Allergic or irritant vaginitis"] },
    { label: "Red flags", items: ["Bloodstained discharge", "Postcoital or postmenopausal bleeding", "Pelvic pain or fever", "Pregnancy", "Discharge in a child (consider safeguarding)"] },
    { label: "Key tests", items: ["Vaginal pH", "Microscopy or high vaginal swab", "NAAT for chlamydia, gonorrhoea and trichomonas", "Speculum examination", "Pregnancy test"] },
  ],
  presentation: {
    symptoms: [
      { text: "Thin, grey, fishy discharge worse after sex, no itch", node: "bv" },
      { text: "Thick white discharge with vulval itch, soreness and superficial dyspareunia", node: "candida", presents: ["vulval-itching-lesion", "painful-sexual-intercourse"] },
      { text: "Frothy yellow-green discharge with itch and odour", node: "sti" },
      { text: "Postcoital or intermenstrual bleeding with discharge", node: "sti", presents: ["abnormal-vaginal-bleeding"] },
      { text: "Pelvic pain, fever or deep dyspareunia", node: "pid", presents: ["pelvic-pain", "fever"] },
      { text: "Dysuria or partner with urethral discharge", node: "sti", presents: ["urinary-symptoms", "urethral-discharge-and-genital-ulcers-warts"] },
    ],
    signs: [
      { text: "Homogeneous grey discharge coating the vaginal walls, no inflammation", node: "pattern" },
      { text: "Vulval erythema, fissuring and white plaques", node: "pattern" },
      { text: "Strawberry cervix; mucopurulent discharge from the os and contact bleeding", node: "pattern" },
      { text: "Cervical motion tenderness or adnexal tenderness", node: "pid" },
      { text: "Retained foreign body; or a friable or ulcerated cervix", node: "local" },
    ],
    labs: [
      { text: "Vaginal pH above 4.5 (BV, trichomonas) or 4.5 and below (candida)", node: "swab", claims: ["GYP-VDS-020"] },
      { text: "Clue cells, yeast hyphae or motile trichomonads on microscopy", node: "swab", claims: ["GYP-VDS-020"] },
      { text: "Positive NAAT for chlamydia, gonorrhoea or trichomonas", node: "swab", claims: ["GYP-VDS-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History (including sexual history and pregnancy status) and examination with a speculum where appropriate",
        shows: {
          beginner: "The story and a look at the vagina and cervix narrow down the cause.",
          student: "Character of discharge, risk of STI, red flags; inspect for foreign body, cervicitis and cervical lesions. Women with typical candida symptoms and low STI risk may be treated without examination.",
        },
        node: "pattern",
        claims: ["GYP-VDS-020"],
      },
      { test: "Vaginal pH with narrow-range paper", shows: "Raised in BV and trichomonas; normal in candida.", node: "swab", claims: ["GYP-VDS-020"] },
      { test: "Pregnancy test if relevant", shows: "Pregnancy changes treatment choices and adds urgency.", node: "preg", claims: ["GYP-VDS-020"] },
    ],
    confirmatory: [
      { test: "High vaginal swab or microscopy", shows: "Clue cells, candida, trichomonas; culture for recurrent or resistant candida species.", node: "swab", claims: ["GYP-VDS-020"] },
      { test: "NAAT for chlamydia and gonorrhoea (and trichomonas), with gonorrhoea culture if positive", shows: "Confirms STI; culture gives antibiotic sensitivities.", node: "swab", claims: ["GYP-VDS-003", "GYP-VDS-020"] },
    ],
    definitive: [
      { test: "Colposcopy or biopsy for an abnormal-looking cervix; full STI screen including HIV and syphilis serology", shows: "Excludes cervical malignancy; detects co-infections.", node: "local", claims: ["GYP-VDS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Remove a retained tampon or foreign body; treat suspected PID empirically without waiting for results", claims: ["GYP-VDS-020"] },
    ],
    firstLine: [
      { action: "Bacterial vaginosis: metronidazole (oral or vaginal gel) or clindamycin cream; avoid douching; partner treatment not needed", claims: ["GYP-VDS-020"] },
      { action: "Candida: topical imidazole (for example clotrimazole) or oral fluconazole; avoid oral azoles in pregnancy and use topical treatment", claims: ["GYP-VDS-020"] },
      { action: "Trichomonas: oral metronidazole twice daily for 7 days for the patient and current partners, with abstinence until both are treated", claims: ["GYP-VDS-001", "GYP-VDS-020"] },
    ],
    definitive: [
      { action: "Chlamydia: doxycycline 100 mg twice daily for 7 days (azithromycin or another option in pregnancy). Gonorrhoea: ceftriaxone intramuscularly, guided by culture, with a test of cure", claims: ["GYP-VDS-002", "GYP-VDS-020"] },
      { action: "All STIs: partner notification, full STI screen, safer sex and contraception advice; recurrent BV or candida: look for triggers (diabetes, immunosuppression) and consider suppressive treatment", claims: ["GYP-VDS-020"] },
    ],
    escalation: [
      { action: "Refer to sexual health for confirmed STIs and partner notification; urgent suspected cancer referral for a suspicious cervix or postmenopausal bleeding; safeguarding referral for discharge or STI in a child", claims: ["GYP-VDS-020"] },
    ],
  },
  reasoning: [
    { answer: "Oestrogen builds glycogen-rich epithelium; lactobacilli make lactic acid and keep pH low; normal discharge varies with the cycle." },
    { answer: "The flora shifts to anaerobes (BV), yeast overgrows (candida), an STI infects vagina or cervix, or a foreign body, ectropion or tumour changes the secretions." },
    { answer: "Symptoms and discomfort; ascending infection with PID and tubal damage; pregnancy complications; missed malignancy if bloodstained discharge is attributed to infection." },
    { answer: "Colour, consistency, smell, itch, soreness, bleeding after sex or between periods, pelvic pain and dysuria, with a sexual history." },
    { answer: "Most likely: BV, candida, physiological. STIs: chlamydia, gonorrhoea, trichomonas. Dangerous: PID, cervical or endometrial cancer, retained foreign body with toxic shock." },
    { answer: "Bloodstained discharge, postcoital or postmenopausal bleeding, pelvic pain or fever, pregnancy, a child with discharge." },
    { answer: "Match treatment to the organism: metronidazole for BV and trichomonas, azoles for candida, specific antibiotics for chlamydia and gonorrhoea, with partner notification for STIs." },
    { answer: "Pregnancy, recurrence, positive STI tests, an abnormal cervix or systemic illness change drug choice, add partner treatment or trigger referral." },
  ],
  twist: {
    change: "The same woman also reports bleeding after sex for two months, and the cervix looks friable and bleeds on contact. She has not attended for cervical screening for six years.",
    consequence: "Cervicitis from chlamydia or gonorrhoea is possible, but cervical cancer must be excluded. Take NAAT swabs and arrange urgent referral for colposcopy if the cervix looks suspicious; a screening test is not the right test for a symptomatic woman.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why bacterial vaginosis causes a fishy smell that is worse after sex but little itching.",
      prompt: "What happens to vaginal pH and to the bacteria in BV?",
      keyPoints: ["Loss of lactobacilli", "Overgrowth of anaerobes such as Gardnerella", "pH rises above 4.5", "Anaerobes produce volatile amines, released more at alkaline pH such as after semen", "Little inflammatory response, so little itch"],
      model: "In BV, lactobacilli are replaced by Gardnerella and other anaerobes, so lactic acid falls and pH rises. Anaerobes produce amines, which are released as a fishy smell, especially when alkaline semen raises pH further after sex. Because there is little inflammation of the epithelium, itch and soreness are absent, unlike candida or trichomonas.",
      rule: "Fishy, grey, no itch, pH up: BV.",
    },
    q2: {
      kind: "recognition",
      stem: "A 23-year-old woman has a week of increased vaginal discharge, lower abdominal pain, deep dyspareunia and a temperature of 38.1 °C. There is cervical motion tenderness. Pregnancy test is negative.",
      prompt: "What is the most important diagnosis to recognise?",
      keyPoints: ["Discharge with pelvic pain", "Fever", "Deep dyspareunia", "Cervical motion tenderness", "Pelvic inflammatory disease"],
      model: "Pelvic inflammatory disease, most often from chlamydia or gonorrhoea ascending from the cervix. Take swabs, start empirical antibiotics without waiting for results, arrange partner notification and admit if systemically unwell or an abscess is suspected.",
      answerLabel: "Pelvic inflammatory disease",
      rule: "Discharge plus pelvic pain and fever: PID.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 34-year-old woman has frothy, yellow-green, offensive vaginal discharge with vulval itching. Speculum examination shows punctate haemorrhages on the cervix. Vaginal pH is 6.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Trichomonas vaginalis", why: "Correct. Frothy yellow-green discharge, itch, strawberry cervix and raised pH." },
        { text: "Bacterial vaginosis", why: "Raised pH, but discharge is thin and grey and there is no itch or cervical inflammation.", errorType: "discrimination" },
        { text: "Vulvovaginal candidiasis", why: "Itchy, but discharge is thick and white and pH is normal.", errorType: "discrimination" },
        { text: "Chlamydia", why: "Causes mucopurulent cervicitis, often asymptomatic; not frothy discharge with a strawberry cervix.", errorType: "discrimination" },
        { text: "Physiological discharge", why: "Not offensive, itchy or associated with cervical inflammation.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A strawberry cervix with frothy yellow-green discharge and a high pH is trichomonas; treat the patient and partners with metronidazole.",
      rule: "Frothy, green, strawberry cervix: trichomonas.",
    },
    q4: {
      kind: "investigation",
      stem: "A 20-year-old woman with a new partner has had increased vaginal discharge for two weeks and bleeding after sex. She has no pain.",
      lead: "What is the most appropriate investigation?",
      options: [
        { text: "NAAT swab for chlamydia and gonorrhoea", why: "Correct. Postcoital bleeding and discharge with a new partner suggest cervicitis from an STI." },
        { text: "Vaginal pH only", why: "Helps with BV and candida but does not detect chlamydia or gonorrhoea.", errorType: "application" },
        { text: "Pelvic ultrasound", why: "Not needed without pain or a mass.", errorType: "application" },
        { text: "Cervical screening test", why: "Screening is for asymptomatic women; symptoms need clinical assessment and STI testing.", errorType: "knowledge" },
        { text: "No tests; treat empirically for thrush", why: "The history does not suggest candida and misses an STI.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "STI risk with postcoital bleeding needs NAAT for chlamydia and gonorrhoea and a look at the cervix.",
      rule: "New partner plus discharge: NAAT.",
    },
    q5: {
      kind: "management",
      stem: "A 30-year-old woman who is not pregnant has thick white vaginal discharge with intense itch and soreness. Vaginal pH is 4.2. She has no STI risk factors and this is her first episode.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Topical clotrimazole or oral fluconazole", why: "Correct. Uncomplicated vulvovaginal candidiasis." },
        { text: "Oral metronidazole", why: "Treats BV and trichomonas, not candida.", errorType: "knowledge" },
        { text: "Doxycycline and partner notification", why: "For chlamydia, which this is not.", errorType: "discrimination" },
        { text: "Urgent colposcopy", why: "No suspicious cervical features or bleeding.", errorType: "application" },
        { text: "Treat her male partner as well", why: "Partners of women with uncomplicated candida do not need treatment.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Thick white itchy discharge with normal pH is candida; a single course of an azole treats it, and recurrence prompts a search for triggers.",
      rule: "Itchy, cottage cheese, normal pH: azole.",
    },
  },
  levels: {
    "Lactobacilli keep the vagina acidic and discharge physiological": { beginner: "Friendly bacteria keep the vagina healthy" },
    "Anaerobes replace lactobacilli (bacterial vaginosis)": { beginner: "The bacteria get out of balance" },
    "Candida overgrows and inflames the vulvovaginal epithelium": { beginner: "Thrush grows too much" },
    "Sexually transmitted organisms infect vagina or cervix": { beginner: "An infection caught through sex" },
    "Foreign body, ectropion or tumour changes discharge": { beginner: "Something else in the vagina or cervix" },
    "Discharge character: thin and fishy, thick and itchy, frothy, or purulent": { beginner: "How the discharge looks and smells" },
    "pH, microscopy and NAAT identify the organism": { beginner: "Swab tests find the germ" },
    "Ascending infection: pelvic inflammatory disease and tubal damage": { beginner: "Infection spreads upwards" },
    "Pregnancy complications and missed malignancy": { beginner: "Problems in pregnancy or a missed cancer" },
  },
  enquiry: {
    opening: "Bacterial vaginosis often comes back within months of successful treatment.",
    questions: [
      {
        question: "Why does bacterial vaginosis recur so often, and should partners be treated?",
        status: "debated",
        answer: {
          beginner: "The unhelpful bacteria may hide in a protective layer and may pass between partners, so they can return after treatment.",
          student: "BV-associated bacteria form a biofilm on vaginal epithelium that antibiotics do not fully clear, and epidemiology suggests sexual transmission plays a part. Trials of treating male partners have given mixed results, so standard UK teaching does not include partner treatment.",
          advanced: "More recent work has explored treating male partners with both oral and topical treatment, with some reduction in recurrence reported; whether this should change practice, and how it applies to female partners, is still being debated.",
        },
        discriminate: "Does treating partners reduce recurrence consistently across different populations and partner types?",
        limits: "Trials vary in partner treatment regimens, adherence and definitions of recurrence.",
        claims: ["GYP-VDS-010"],
      },
    ],
  },
  sources: [S.cksGonorrhoea, S.cksChlamydia, S.cksTrich, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYP-VDS-010", text: "Physiological discharge and the vaginal flora (oestrogen, glycogen, lactobacilli, acid pH); mechanisms and features of bacterial vaginosis, vulvovaginal candidiasis, trichomonas, chlamydial and gonococcal cervicitis, foreign body, ectropion, malignancy and fistula; ascending infection and PID; associations with preterm birth and neonatal infection; recurrence and partner treatment debate in BV. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYP-VDS-001", text: "Trichomoniasis is the most common non-viral STI worldwide; up to 50% of women and 15 to 50% of men are asymptomatic. Complications include preterm birth, low birthweight, infertility and increased HIV transmission. Test women with a high vaginal swab from the posterior fornix (urine or self-taken swab if microscopy is unavailable) and men with a urethral swab and/or urine; offer tests for chlamydia, gonorrhoea, HIV and syphilis. Treat with oral metronidazole 400 to 500 mg twice daily for 7 days (400 mg in breastfeeding and symptomatic pregnancy; 500 mg in HIV; specialist advice if asymptomatic in pregnancy). Treat current partners and those from the previous 4 weeks. Abstain for at least 1 week and until partners are treated and followed up. No routine test of cure. For persistent symptoms: check adherence and reinfection, reconsider the diagnosis, consider a repeat 7-day course, and seek GUM advice.", source: "nice-cks-trichomoniasis", locator: "CKS Trichomoniasis: Summary", review: "unreviewed" },
    { id: "GYP-VDS-002", text: "Chlamydia is the most common bacterial STI in the UK and is asymptomatic in at least 70% of women and 50% of men. The National Chlamydia Screening Programme recommends annual screening for sexually active women under 25, or more often with a change of partner. Sample of choice: vulvovaginal swab in women, first-void urine in men. Treat promptly; ideally refer to genitourinary medicine for treatment, STI screening and partner notification. First line: doxycycline 100 mg twice daily for 7 days (contraindicated in pregnancy); in pregnancy or breastfeeding, after specialist discussion, azithromycin, amoxicillin or erythromycin. No sex, even with condoms, until the person and partners have completed treatment (or 7 days after azithromycin). Test of cure in pregnancy, poor adherence or persisting symptoms. Repeat test 3 to 6 months after treatment for under 25s.", source: "nice-cks-chlamydia-uncomplicated-genital", locator: "CKS Chlamydia - uncomplicated genital: Summary", review: "unreviewed" },
    { id: "GYP-VDS-003", text: "Gonorrhoea infects the urethra, endocervix, rectum, pharynx and conjunctiva; it is symptomatic in over 90% of men (discharge, dysuria 2 to 8 days after exposure) and about 50% of women; rectal and pharyngeal infection is usually asymptomatic. Diagnose by NAAT or culture. Refer all suspected cases to a sexual health service. Admit suspected disseminated gonorrhoea and severe or complicated PID; refer conjunctival infection, other complications, treatment failure or allergy, and suspected ascending infection. Take a culture before antibiotics where possible; screen for other STIs and HIV; patient-led partner notification; follow up at 1 week. Test of cure for everyone, prioritising persistent symptoms, pharyngeal infection, non-first-line treatment or acquisition in the Asia-Pacific region.", source: "nice-cks-gonorrhoea", locator: "CKS Gonorrhoea: Summary", review: "unreviewed" },
    { id: "GYP-VDS-020", text: "Sexual history and speculum examination; vaginal pH; microscopy or high vaginal swab; NAAT for chlamydia, gonorrhoea and trichomonas with gonorrhoea culture; pregnancy test; colposcopy or biopsy for a suspicious cervix; full STI screen; removal of foreign body; empirical PID treatment; metronidazole or clindamycin for BV; topical or oral azoles for candida (topical in pregnancy); metronidazole for trichomonas with partner treatment; doxycycline for chlamydia; ceftriaxone for gonorrhoea with test of cure; partner notification; management of recurrence; sexual health, urgent cancer and safeguarding referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
