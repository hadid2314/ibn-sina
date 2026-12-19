import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Trichomonas vaginalis. Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const trichomonasVaginalis: TopicPage = {
  slug: "trichomonas-vaginalis",
  vignette: {
    text:
      "A 24-year-old woman has had a week of thin, yellow-green vaginal discharge with an unpleasant smell, vulval itching and stinging when she passes urine. She has a new partner and they do not use condoms. On speculum examination the discharge is frothy and the cervix has tiny red spots. Vaginal pH is 6.",
    question: "Which organism fits a frothy discharge with a raised pH and an inflamed cervix, and who else needs treatment?",
    reveal:
      "A sexually transmitted protozoan infection of the vagina and urethra. A raised pH is shared with bacterial vaginosis, but itching, soreness, a frothy yellow-green discharge and a spotted cervix point to this organism. Confirm with a vaginal swab, treat with oral metronidazole, treat her partner at the same time and offer tests for other sexually transmitted infections.",
  },
  summary: {
    beginner:
      "Trichomonas vaginalis is a tiny single-celled parasite passed on during sex. In women it inflames the vagina, causing a smelly, frothy discharge, itching and soreness. Men usually have no symptoms but can pass it on. A course of antibiotic tablets cures it, and partners must be treated too.",
    student:
      "Trichomonas vaginalis (TV) is a flagellated protozoan and a sexually transmitted infection (STI) of the vagina, urethra and paraurethral glands. Women: offensive, frothy yellow-green discharge, vulval itch and soreness, dysuria, vaginal pH above 4.5, occasionally a 'strawberry' cervix; many have no symptoms. Men: usually asymptomatic, sometimes urethritis. Diagnose with a nucleic acid amplification test (NAAT) or wet-mount microscopy showing motile trichomonads. Treat with oral metronidazole, treat current partners simultaneously, advise no sex until both have finished treatment, and screen for other STIs.",
    advanced:
      "Discharge alone discriminates poorly: the classic frothy discharge and strawberry cervix are seen in a minority, and wet-mount microscopy misses a substantial proportion of infections that a NAAT detects. TV and bacterial vaginosis often coexist because both displace lactobacilli and raise pH. Infection is associated with preterm birth and low birth weight and with increased acquisition and transmission of HIV; treating asymptomatic infection in pregnancy has not been shown to improve pregnancy outcome.",
  },
  normal: {
    beginner: "A healthy vagina is kept slightly acidic by friendly bacteria called lactobacilli. The acid stops many other organisms from settling.",
    student:
      "Oestrogen loads vaginal squamous cells with glycogen; lactobacilli ferment it to lactic acid, holding pH at about 3.8 to 4.5. Normal discharge is white or clear and not offensive.",
    advanced: "Protection is by acidity, lactobacillus-derived products and competitive exclusion; the squamous epithelium is not normally inflamed, so polymorphs are sparse in normal discharge.",
  },
  keyPoints: [
    "Sexually transmitted flagellated protozoan; humans are the only host.",
    "Frothy yellow-green offensive discharge with itch and soreness; pH above 4.5.",
    "Raised pH is shared with bacterial vaginosis; inflammation and itch are not typical of bacterial vaginosis.",
    "Oral metronidazole, and treat sexual partners at the same time.",
    "Offer a full STI screen including HIV.",
  ],
  mechanism: [
    {
      id: "exposure",
      kind: "trigger",
      label: "Unprotected sex with an infected partner",
      why: {
        beginner: "The parasite lives in the genital tract and passes from person to person during sex.",
        student: "Transmission is almost exclusively sexual; the organism has no cyst form and survives poorly outside the body. Male partners are commonly asymptomatic carriers.",
      },
      claims: ["INF-TV-010"],
    },
    {
      id: "adhere",
      kind: "process",
      label: "Trichomonads adhere to squamous epithelium",
      from: [{ id: "exposure", verb: "delivers organisms that", type: "causes" }],
      why: {
        beginner: "The parasites stick to the lining of the vagina and the urine tube.",
        student: "Motile flagellated trophozoites bind vaginal and urethral squamous epithelium and damage cells by contact and secreted proteases.",
      },
      claims: ["INF-TV-010"],
    },
    {
      id: "flora",
      kind: "process",
      label: "Lactobacilli fall and pH rises above 4.5",
      from: [{ id: "adhere", verb: "displaces normal flora, so", type: "causes" }],
      predict: "Both this infection and bacterial vaginosis raise vaginal pH. Which extra feature would you expect only when the epithelium is inflamed?",
      why: {
        beginner: "The friendly acid-making bacteria are crowded out, so the vagina becomes less acidic.",
        student: "Loss of lactobacilli raises pH, which favours trichomonads and anaerobes; coexistent bacterial vaginosis is common.",
      },
      claims: ["INF-TV-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Neutrophil-rich vaginitis and urethritis",
      from: [{ id: "adhere", verb: "injures cells and provokes", type: "causes" }],
      why: {
        beginner: "The body sends white cells to fight the parasite, which makes the lining red and sore.",
        student: "Epithelial damage draws in polymorphs, producing a purulent discharge and mucosal erythema. Candida also inflames; bacterial vaginosis does not.",
      },
      claims: ["INF-TV-010"],
    },
    {
      id: "discharge",
      kind: "symptom",
      label: "Frothy yellow-green offensive discharge, itch, dysuria",
      from: [
        { id: "inflammation", verb: "produces", type: "causes" },
        { id: "flora", verb: "adds the odour to", type: "worsens" },
      ],
      why: {
        beginner: "Pus and fluid leak from the sore lining, and the changed bacteria make it smell.",
        student: "Up to half of infected women have no symptoms. Soreness may cause superficial dyspareunia; urethral infection causes dysuria.",
      },
      claims: ["INF-TV-010"],
    },
    {
      id: "cervix",
      kind: "sign",
      label: "Vulvovaginitis and 'strawberry' cervix",
      from: [{ id: "inflammation", verb: "is seen as", type: "reveals" }],
      why: "Punctate haemorrhages on the cervix (colpitis macularis) are specific but seen with the naked eye in only a small minority.",
      claims: ["INF-TV-010"],
    },
    {
      id: "test",
      kind: "lab",
      label: "Motile trichomonads on wet mount; NAAT positive",
      from: [{ id: "adhere", verb: "is detected by", type: "reveals" }],
      why: {
        beginner: "Under the microscope the parasites can be seen swimming. A swab test for their genetic material is more reliable.",
        student: "Wet-mount microscopy must be read promptly and misses many cases; a NAAT on a vaginal swab is the most sensitive test.",
      },
      claims: ["INF-TV-020"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Onward transmission and easier HIV acquisition",
      from: [{ id: "inflammation", verb: "breaches the mucosa, raising the risk of", type: "risk" }],
      why: "Inflamed mucosa and recruited target cells make HIV acquisition and transmission more likely; untreated partners cause reinfection.",
      claims: ["INF-TV-010"],
    },
    {
      id: "pregnancy",
      kind: "complication",
      label: "Preterm birth and low birth weight",
      from: [{ id: "inflammation", verb: "in pregnancy is associated with", type: "risk" }],
      uncertain: true,
      why: "The association is consistent, but treating infection has not been shown to prevent these outcomes, so causation is not established.",
      claims: ["INF-TV-010"],
    },
  ],
  mindMap: [
    { label: "Organism", items: ["Flagellated protozoan", "No cyst stage", "Humans only", "Sexually transmitted"] },
    { label: "Women", items: ["Frothy yellow-green discharge", "Offensive odour", "Vulval itch and soreness", "Dysuria", "Strawberry cervix", "Often asymptomatic"] },
    { label: "Men", items: ["Usually asymptomatic", "Urethral discharge", "Dysuria", "Balanitis (rare)"] },
    { label: "Tell apart", items: ["Bacterial vaginosis: fishy, no itch", "Candida: thick white, pH normal", "Chlamydia and gonorrhoea: cervicitis"] },
    { label: "Management", items: ["Oral metronidazole", "Treat partners together", "No sex until treated", "Full STI screen"] },
  ],
  presentation: {
    symptoms: [
      { text: "Offensive, frothy, yellow-green vaginal discharge", node: "discharge", presents: ["vaginal-discharge"], claims: ["INF-TV-010"] },
      { text: "Vulval itching and soreness", node: "discharge", presents: ["vulval-itching-lesion"] },
      { text: "Dysuria; superficial pain during sex", node: "discharge", presents: ["urinary-symptoms", "painful-sexual-intercourse"] },
      { text: "Men: usually none; sometimes urethral discharge or dysuria", node: "adhere", presents: ["urethral-discharge-and-genital-ulcers-warts"] },
      { text: "No symptoms in many women and most men", node: "spread" },
    ],
    signs: [
      { text: "Vulval and vaginal erythema with frothy discharge", node: "cervix" },
      { text: "Punctate red spots on the cervix (uncommon but characteristic)", node: "cervix" },
      { text: "Vaginal pH above 4.5", node: "flora" },
    ],
    labs: [
      { text: "Motile flagellated organisms and many polymorphs on wet-mount microscopy", node: "test", claims: ["INF-TV-020"] },
      { text: "Positive NAAT on a vaginal swab", node: "test", claims: ["INF-TV-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Sexual history, speculum examination and vaginal pH",
        shows: {
          beginner: "The story and the look of the discharge suggest the cause; a paper strip shows the vagina is less acidic than normal.",
          student: "pH above 4.5 fits TV or bacterial vaginosis and argues against candida; inflammation and itch favour TV over bacterial vaginosis.",
        },
        node: "flora",
        claims: ["INF-TV-020"],
      },
    ],
    confirmatory: [
      {
        test: "High vaginal swab for wet-mount microscopy",
        shows: "Motile trichomonads if read promptly; quick but insensitive, so a negative result does not exclude infection.",
        node: "test",
        claims: ["INF-TV-001", "INF-TV-020"],
      },
    ],
    definitive: [
      {
        test: "NAAT for Trichomonas vaginalis on a vaginal swab (urine or urethral sample in men)",
        shows: "The most sensitive test and the preferred one where available.",
        node: "test",
        claims: ["INF-TV-001", "INF-TV-020"],
      },
      {
        test: "Tests for chlamydia, gonorrhoea, HIV and syphilis",
        shows: "Coexisting STIs are common and are looked for in everyone with TV.",
        node: "spread",
        claims: ["INF-TV-001"],
      },
    ],
  },
  management: {
    immediate: [
      { action: "Refer to or manage with sexual health services; advise no sexual contact for at least 1 week and until the patient and partners have completed treatment and follow-up", claims: ["INF-TV-001"] },
    ],
    firstLine: [
      { action: "Oral metronidazole 400 to 500 mg twice daily for 7 days (500 mg twice daily in HIV); topical treatment is unreliable because the urethra and glands are also infected", claims: ["INF-TV-001", "INF-TV-020"] },
      { action: "Treat current sexual partners at the same time, whatever their test result, including partners from the 4 weeks before presentation, and screen them for other STIs", claims: ["INF-TV-001"] },
    ],
    definitive: [
      { action: "Full STI screen and discussion of condom use", claims: ["INF-TV-020"] },
      { action: "Pregnancy and breastfeeding: oral metronidazole 400 mg twice daily for 7 days when breastfeeding or symptomatic in pregnancy; seek specialist advice if asymptomatic in pregnancy", claims: ["INF-TV-001"] },
    ],
    escalation: [
      { action: "Persistent or recurrent symptoms: check adherence, vomiting and partner treatment (reinfection is the usual cause) before considering resistance; then retest and seek specialist genitourinary advice", claims: ["INF-TV-001"] },
    ],
  },
  reasoning: [
    { answer: "Lactobacilli keep the vagina acidic, which keeps other organisms in check; the lining is not normally inflamed." },
    { answer: "A sexually acquired protozoan sticks to the epithelium of the vagina and urethra, damages it and displaces lactobacilli." },
    { answer: "pH rises and neutrophils pour in, giving a purulent, offensive discharge and a sore, red mucosa; the breached mucosa eases HIV transmission." },
    { answer: "Frothy yellow-green discharge, itch, soreness and dysuria in a woman; often nothing in a man. Many infections are silent." },
    { answer: "Bacterial vaginosis (fishy, thin, no inflammation), candida (thick white, pH normal), chlamydia or gonorrhoea cervicitis, retained foreign body, atrophic vaginitis." },
    { answer: "Pelvic pain, fever or cervical excitation suggest pelvic inflammatory disease from a coexisting STI; in a child, an STI raises safeguarding concern." },
    { answer: "Give systemic metronidazole because the urethra and glands are infected, treat partners together to stop reinfection, and screen for other STIs." },
    { answer: "Recurrence (think untreated partner first), pregnancy, or a positive test for another STI." },
  ],
  twist: {
    change: "She completes treatment and her symptoms settle, but three weeks later the same discharge returns. Her partner did not attend for treatment.",
    consequence: "Reinfection from an untreated partner is far more likely than drug resistance. Both are treated together and avoid sex until finished; resistance is considered only if symptoms persist after that.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why this infection produces an itchy, purulent discharge whereas bacterial vaginosis produces a thin discharge without soreness, although both raise vaginal pH.",
      prompt: "What does each do to the epithelium?",
      keyPoints: ["Both displace lactobacilli, so pH rises", "Trichomonads adhere to and damage squamous cells", "Neutrophils are recruited: vaginitis", "Bacterial vaginosis is an overgrowth without mucosal inflammation"],
      model: "Both conditions replace lactobacilli, so lactic acid falls and pH rises above 4.5. Trichomonads also attach to and injure the squamous epithelium, which recruits neutrophils and causes a true vaginitis with pus, redness, itch and soreness. Bacterial vaginosis is an overgrowth of anaerobes on the surface without inflammation, so the discharge is thin and the mucosa looks normal.",
      rule: "Raised pH plus inflammation: think Trichomonas.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman has an offensive frothy yellow-green discharge, vulval soreness, a vaginal pH of 6 and red spots on the cervix.",
      prompt: "What is the likely organism?",
      keyPoints: ["Frothy yellow-green discharge", "Itch and soreness", "pH above 4.5", "Strawberry cervix"],
      model: "Trichomonas vaginalis. The combination of a raised pH with an inflamed vagina and cervix is characteristic; confirm with a NAAT or wet mount.",
      answerLabel: "Trichomonas vaginalis",
      rule: "Frothy, green, sore, pH high.",
    },
    q3: {
      kind: "investigation",
      stem: "A 22-year-old woman has an offensive discharge with vulval itching. Vaginal pH is 5.5. Wet-mount microscopy in clinic shows no motile organisms.",
      lead: "Which test is most likely to detect the infection suspected?",
      options: [
        { text: "NAAT for Trichomonas vaginalis on a vaginal swab", why: "Correct. Microscopy misses many infections; a NAAT is the most sensitive test." },
        { text: "Midstream urine culture", why: "Looks for bacterial urinary infection, not a vaginal protozoan.", errorType: "application" },
        { text: "Cervical cytology", why: "A screening test for cervical precancer; it is not a test for infection.", errorType: "knowledge" },
        { text: "Repeat vaginal pH", why: "A raised pH is already known and does not identify the organism.", errorType: "reading" },
        { text: "Blood serology for Trichomonas", why: "Not used in practice; the infection is diagnosed from genital samples.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "A negative wet mount does not exclude TV. Where there is clinical suspicion a NAAT is sent.",
      rule: "Negative microscopy does not exclude TV.",
    },
    q4: {
      kind: "management",
      stem: "A woman has confirmed Trichomonas vaginalis. Her regular male partner has no symptoms.",
      lead: "What is the most appropriate plan?",
      options: [
        { text: "Oral metronidazole for her and treatment of her partner at the same time", why: "Correct. Partners are treated simultaneously whatever their symptoms, to prevent reinfection." },
        { text: "Oral metronidazole for her; treat the partner only if he develops symptoms", why: "Most infected men have no symptoms and will reinfect her.", errorType: "application" },
        { text: "Clotrimazole pessary", why: "This treats candida, not a protozoan.", errorType: "discrimination" },
        { text: "Intravaginal metronidazole gel alone", why: "Topical treatment does not reach the urethra and glands and has a high failure rate.", errorType: "mechanism" },
        { text: "Oral doxycycline", why: "This treats chlamydia; it has no reliable activity against trichomonads.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Systemic nitroimidazole for the patient and concurrent partner treatment, with abstinence until both are treated.",
      rule: "Treat the couple, not the person.",
    },
    q5: {
      kind: "discrimination",
      stem: "Three women have vaginal discharge. Which finding best separates Trichomonas vaginalis from bacterial vaginosis?",
      lead: "Choose one.",
      options: [
        { text: "Vulvovaginal inflammation with itching and soreness", why: "Correct. Bacterial vaginosis does not inflame the mucosa." },
        { text: "Vaginal pH above 4.5", why: "Both raise pH.", errorType: "discrimination" },
        { text: "An offensive odour", why: "Both can smell offensive.", errorType: "discrimination" },
        { text: "Absence of fever", why: "Neither usually causes fever.", errorType: "reading" },
        { text: "Thick white curd-like discharge", why: "This describes candida, in which pH is normal.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "pH separates candida (normal) from the other two; inflammation separates TV from bacterial vaginosis.",
      rule: "pH splits candida off; inflammation splits TV from BV.",
    },
  },
  levels: {
    "Unprotected sex with an infected partner": { beginner: "Sex with someone who carries it" },
    "Trichomonads adhere to squamous epithelium": { beginner: "The parasite sticks to the lining" },
    "Lactobacilli fall and pH rises above 4.5": { beginner: "Friendly bacteria and acid are lost" },
    "Neutrophil-rich vaginitis and urethritis": { beginner: "The lining becomes red and sore" },
    "Frothy yellow-green offensive discharge, itch, dysuria": { beginner: "Smelly frothy discharge, itching, stinging" },
    "Vulvovaginitis and 'strawberry' cervix": { beginner: "Red lining and a spotted neck of the womb" },
    "Motile trichomonads on wet mount; NAAT positive": { beginner: "Swab tests find the parasite" },
    "Onward transmission and easier HIV acquisition": { beginner: "It spreads, and HIV passes more easily" },
    "Preterm birth and low birth weight": { beginner: "Linked with early and small babies" },
  },
  enquiry: {
    opening: "Infection in pregnancy is linked with babies born early. You would expect that curing the infection would remove the risk.",
    questions: [
      {
        question: "If Trichomonas in pregnancy is associated with preterm birth, why is screening and treating every pregnant woman not standard practice?",
        status: "debated",
        answer: {
          beginner: "Being linked with a problem is not the same as causing it. Treating women who have no symptoms has not been shown to stop early births, so only women with symptoms are routinely treated.",
          student: "Observational studies associate TV with preterm birth and low birth weight, but treatment of asymptomatic infection in pregnancy has not been shown to reduce these outcomes. Symptomatic women are treated to relieve symptoms and prevent transmission.",
          advanced: "Possible explanations include confounding by other infections and social factors, inflammation that is already established by the time of treatment, and effects of treatment itself. The association may mark a disturbed vaginal microbiome rather than a single causal organism.",
        },
        discriminate: "Would treatment before conception or very early in pregnancy change outcomes when later treatment does not?",
        limits: "Trial evidence is limited and differs in timing, dose and population; the question is not settled.",
        claims: ["INF-TV-010"],
      },
    ],
  },
  sources: [S.cksTrich, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-TV-010", text: "Trichomonas vaginalis as a sexually transmitted flagellated protozoan without a cyst stage; adherence to squamous epithelium, loss of lactobacilli with raised pH, neutrophilic vaginitis and urethritis; clinical features in women and men including the frequency of asymptomatic infection and the strawberry cervix; associations with HIV transmission, preterm birth and low birth weight, and the lack of proven benefit from treating asymptomatic infection in pregnancy. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-TV-001", text: "Trichomoniasis is the most common non-viral STI worldwide; up to 50% of women and 15 to 50% of men are asymptomatic. Complications include preterm birth, low birthweight, infertility and increased HIV transmission. Test women with a high vaginal swab from the posterior fornix (urine or self-taken swab if microscopy is unavailable) and men with a urethral swab and/or urine; offer tests for chlamydia, gonorrhoea, HIV and syphilis. Treat with oral metronidazole 400 to 500 mg twice daily for 7 days (400 mg in breastfeeding and symptomatic pregnancy; 500 mg in HIV; specialist advice if asymptomatic in pregnancy). Treat current partners and those from the previous 4 weeks. Abstain for at least 1 week and until partners are treated and followed up. No routine test of cure. For persistent symptoms: check adherence and reinfection, reconsider the diagnosis, consider a repeat 7-day course, and seek GUM advice.", source: "nice-cks-trichomoniasis", locator: "CKS Trichomoniasis: Summary", review: "unreviewed" },
    { id: "INF-TV-020", text: "Wet-mount appearance and NAAT sensitivity; vaginal pH; why topical treatment is unreliable; condom discussion; resistance testing. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
