import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Human papilloma virus infection: skin and anogenital warts, high-risk types and cancer, vaccination.
 * Cervical screening has its own page. Teaching draft, not clinically reviewed. Fast pass: investigation
 * and management are general UK teaching and are not yet checked against UK guidance.
 */
export const humanPapillomaVirusInfection: TopicPage = {
  slug: "human-papilloma-virus-infection",
  vignette: {
    text:
      "A 23-year-old woman has noticed several small, painless, flesh-coloured lumps at the entrance to her vagina over the past month. They are slightly itchy and have a rough, cauliflower-like surface. She has been with her current partner for a year and is upset, asking whether he has been unfaithful. She did not have the school vaccination because her family was abroad at the time.",
    question: "What are these lumps, and can their appearance now tell you when or from whom she caught the infection?",
    reveal:
      "Anogenital warts caused by low-risk human papilloma virus, usually types 6 or 11. The virus can sit in the skin for weeks to many months, sometimes longer, before warts appear, and most carriers never have visible warts, so the timing says nothing reliable about fidelity. The diagnosis is clinical. Offer treatment by wart type, a sexual health screen, and reassurance that these types do not cause cancer; cervical screening continues as normal.",
  },
  summary: {
    beginner:
      "Human papilloma virus (HPV) is a very common family of viruses that live in skin and moist linings. Some types cause warts on the hands and feet, some cause genital warts, and a few 'high-risk' types can, over many years, cause cancer of the cervix and some cancers of the throat, anus and genitals. Most infections cause no symptoms and are cleared by the body within a couple of years. A vaccine offered at school protects against the main types.",
    student:
      "HPV is a double-stranded DNA virus that infects the basal cells of squamous epithelium through tiny breaks. Cutaneous types cause common and plantar warts. Low-risk mucosal types 6 and 11 cause anogenital warts and, rarely, recurrent respiratory papillomatosis. High-risk types, chiefly 16 and 18, cause almost all cervical cancer and a share of anal, vulval, vaginal, penile and oropharyngeal cancers through persistent infection and the viral oncoproteins E6 and E7. Genital warts are diagnosed clinically and treated with topical podophyllotoxin or imiquimod, or ablation such as cryotherapy. Prevention is by vaccination of girls and boys at 12 to 13 years, and cervical screening by primary high-risk HPV testing detects pre-cancer.",
    advanced:
      "Most sexually active people acquire HPV and clear it through cell-mediated immunity; persistence, not acquisition, is the risk state. The virus completes its life cycle in differentiating keratinocytes without lysis or viraemia, so it provokes little inflammation and natural infection gives weak, type-specific antibody, whereas vaccine-induced antibody titres are much higher. Carcinogenesis follows integration of viral DNA with unregulated E6 and E7 expression. Immunosuppression (HIV, transplantation) and smoking favour persistence and progression.",
  },
  normal: {
    beginner: "Skin and the lining of the cervix renew themselves constantly: new cells form in the deepest layer, move up, flatten and are shed.",
    student:
      "Stratified squamous epithelium is renewed from dividing basal cells; daughter cells stop dividing and differentiate as they rise. The tumour suppressors p53 and retinoblastoma protein (Rb) halt the cell cycle or trigger apoptosis when DNA is damaged.",
    advanced: "The cervical transformation zone, where columnar epithelium undergoes squamous metaplasia, has exposed reserve cells and is the site most susceptible to HPV-driven neoplasia.",
  },
  keyPoints: [
    "HPV is very common, usually silent and usually cleared within about two years.",
    "Types 6 and 11: genital warts. Types 16 and 18: cancer. Different types, different consequences.",
    "Genital warts are a clinical diagnosis; offer a sexual health screen.",
    "Persistent high-risk infection, not the warts, is what leads to cervical cancer.",
    "Vaccination at 12 to 13 years prevents infection; it does not treat existing infection, so screening continues.",
  ],
  mechanism: [
    {
      id: "contact",
      kind: "trigger",
      label: "Skin-to-skin or sexual contact with HPV",
      why: {
        beginner: "The virus passes by direct touch, including sexual contact. Condoms lower the risk but do not cover all the skin involved.",
        student: "Transmission is by direct contact with infected epithelium, sexual for mucosal types; rarely from mother to baby at birth. Carriers are usually asymptomatic.",
      },
      claims: ["INF-HPV-010"],
    },
    {
      id: "basal",
      kind: "process",
      label: "Virus infects basal epithelial cells through microabrasions",
      from: [{ id: "contact", verb: "allows the virus to reach and", type: "causes" }],
      why: {
        beginner: "The virus slips through tiny breaks to the deepest layer of the skin, where new cells are made.",
        student: "Viral DNA persists as an episome in basal cells and replicates fully only as cells differentiate, shedding virions from the surface without cell death or viraemia.",
      },
      claims: ["INF-HPV-010"],
    },
    {
      id: "clearance",
      kind: "compensation",
      label: "Cell-mediated immunity clears most infections",
      from: [{ id: "basal", verb: "is usually followed by", type: "compensates" }],
      why: {
        beginner: "In most people the immune system finds and removes the virus over months, without the person ever knowing.",
        student: "T cell responses clear the majority of infections within one to two years. Clearance is slower with immunosuppression and smoking.",
      },
      claims: ["INF-HPV-010"],
    },
    {
      id: "warts",
      kind: "sign",
      label: "Low-risk types thicken the epithelium into warts",
      from: [{ id: "basal", verb: "with types 6 and 11 or skin types causes", type: "causes" }],
      why: {
        beginner: "Some types make the skin cells overgrow into a rough lump: a wart.",
        student: "Benign proliferation with hyperkeratosis and koilocytes. Anogenital warts are soft and fleshy on moist skin, firmer and keratinised on dry skin; cutaneous warts show pinpoint thrombosed capillaries.",
      },
      claims: ["INF-HPV-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Painless lumps, sometimes itch or bleeding; often no symptoms",
      from: [{ id: "warts", verb: "are noticed as", type: "causes" }],
      why: {
        beginner: "Warts are usually painless. They may itch or bleed if rubbed, and often cause more worry than discomfort.",
        student: "Itch, bleeding, distorted urine stream or dyspareunia may occur; psychological distress is common. High-risk infection of the cervix itself produces no symptoms.",
      },
      claims: ["INF-HPV-010"],
    },
    {
      id: "persistence",
      kind: "process",
      label: "Persistent high-risk infection: E6 and E7 disable p53 and Rb",
      from: [{ id: "basal", verb: "with types 16 and 18, if not cleared, becomes", type: "causes" }],
      predict: "A virus switches off the cell's two main brakes on division. What will the epithelium look like under the microscope after some years?",
      why: {
        beginner: "A few types, if they stay for years, switch off the cell's safety checks so that damaged cells keep dividing.",
        student: "E6 promotes degradation of p53 and E7 inactivates Rb, removing cell-cycle arrest and apoptosis. Integration of viral DNA increases their expression and genetic damage accumulates.",
      },
      claims: ["INF-HPV-010"],
    },
    {
      id: "screen",
      kind: "lab",
      label: "High-risk HPV detected on cervical sample; dyskaryosis on cytology",
      from: [{ id: "persistence", verb: "is detected by", type: "reveals" }],
      why: {
        beginner: "The screening test looks for the high-risk virus on the cervix, and then for abnormal-looking cells.",
        student: "Primary high-risk HPV testing is followed by cytology only when the virus is found; abnormal cytology leads to colposcopy and biopsy.",
      },
      claims: ["INF-HPV-020"],
    },
    {
      id: "cin",
      kind: "complication",
      label: "Intraepithelial neoplasia progressing to invasive cancer",
      from: [{ id: "persistence", verb: "over years leads to", type: "risk" }],
      why: {
        beginner: "Abnormal cells build up within the lining and, if untreated for years, can become cancer.",
        student: "Cervical intraepithelial neoplasia (CIN) may regress or progress to squamous carcinoma or adenocarcinoma over a decade or more. The same pathway causes anal, vulval, vaginal, penile and oropharyngeal cancers.",
      },
      claims: ["INF-HPV-010"],
    },
    {
      id: "papillomatosis",
      kind: "complication",
      label: "Recurrent respiratory papillomatosis",
      from: [{ id: "warts", verb: "rarely, after exposure at birth, appear in the larynx as", type: "risk" }],
      why: {
        beginner: "Very rarely a baby picks up the wart virus at birth and later grows warts on the voice box, causing a hoarse voice or noisy breathing.",
        student: "Types 6 and 11 cause laryngeal papillomas with hoarseness and stridor, needing repeated surgical debulking. It is rare and is not an indication for caesarean birth.",
      },
      claims: ["INF-HPV-010"],
    },
  ],
  mindMap: [
    { label: "Types and disease", items: ["Skin types: common and plantar warts", "6 and 11: anogenital warts", "6 and 11: laryngeal papillomas", "16 and 18: cervical cancer", "16: oropharyngeal and anal cancer"] },
    { label: "Favour persistence", items: ["Smoking", "HIV", "Transplant immunosuppression", "Not vaccinated", "Not attending screening"] },
    { label: "Wart treatments", items: ["No treatment (many resolve)", "Podophyllotoxin", "Imiquimod", "Cryotherapy", "Excision or electrosurgery", "Salicylic acid for skin warts"] },
    { label: "Prevention", items: ["School vaccination at 12 to 13 years", "Vaccination for eligible men who have sex with men", "Condoms (partial)", "Cervical screening", "Stopping smoking"] },
    { label: "Genital lump differentials", items: ["Molluscum contagiosum", "Condylomata lata of syphilis", "Vestibular papillae", "Pearly penile papules", "Skin tags", "Vulval or penile intraepithelial neoplasia"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painless genital or perianal lumps, sometimes itchy or bleeding", node: "symptoms", presents: ["urethral-discharge-and-genital-ulcers-warts", "vulval-vaginal-lump", "vulval-itching-lesion", "perianal-symptoms"], claims: ["INF-HPV-010"] },
      { text: "Rough lumps on the hands or painful lumps on the soles", node: "warts", presents: ["skin-lesion"] },
      { text: "No symptoms: high-risk HPV found at cervical screening", node: "screen", presents: ["abnormal-cervical-smear-result"], claims: ["INF-HPV-001", "INF-HPV-020"] },
      { text: "Bleeding after sex or between periods (possible cervical cancer)", node: "cin", presents: ["abnormal-vaginal-bleeding"] },
      { text: "Hoarse voice or noisy breathing in a young child", node: "papillomatosis", presents: ["hoarseness-and-voice-change"] },
    ],
    signs: [
      { text: "Soft, fleshy, cauliflower-like papules on moist skin; firm keratinised papules on dry skin", node: "warts" },
      { text: "Skin warts: rough surface, black dots of thrombosed capillaries, loss of skin lines", node: "warts" },
      { text: "Pigmented, ulcerated, indurated or fixed lesion: not a simple wart", node: "cin" },
    ],
    labs: [
      { text: "High-risk HPV positive on a cervical screening sample", node: "screen", claims: ["INF-HPV-020"] },
      { text: "Koilocytes and dyskaryosis on cytology; CIN on biopsy", node: "screen" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination of the genital and perianal skin in good light",
        shows: {
          beginner: "Warts are recognised by how they look; no swab or blood test is needed.",
          student: "The diagnosis of anogenital warts is clinical. Speculum examination or proctoscopy is added when internal warts are suspected. HPV typing of warts is not done.",
        },
        node: "warts",
        claims: ["INF-HPV-020"],
      },
      { test: "Sexual health screen: chlamydia, gonorrhoea, syphilis and HIV", shows: "Coexisting infection; syphilis serology also covers condylomata lata, which mimic warts.", node: "contact", claims: ["INF-HPV-020"] },
    ],
    confirmatory: [
      { test: "Biopsy of an atypical lesion (pigmented, ulcerated, indurated, bleeding or not responding to treatment)", shows: "Excludes intraepithelial neoplasia or cancer.", node: "cin", claims: ["INF-HPV-020"] },
    ],
    definitive: [
      { test: "Cervical screening by high-risk HPV testing at the routine intervals, with cytology and colposcopy when indicated", shows: "Persistent high-risk infection and CIN. Genital warts alone do not change the screening schedule.", node: "screen", claims: ["INF-HPV-001", "INF-HPV-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Explain the diagnosis: common, caused by low-risk types, not linked to cancer, long and variable latency so no inference about partners; offer written information", claims: ["INF-HPV-020"] },
      { action: "Anogenital warts in a child: consider sexual abuse and follow safeguarding procedures, while recognising other routes of spread", claims: ["INF-HPV-020"] },
    ],
    firstLine: [
      { action: "Anogenital warts: no treatment is an option, as many resolve. Self-applied podophyllotoxin (best for soft, non-keratinised warts) or imiquimod; cryotherapy for keratinised or few warts", claims: ["INF-HPV-020"] },
      { action: "Cutaneous warts: reassure that most resolve; topical salicylic acid or cryotherapy if painful or troublesome", claims: ["INF-HPV-020"] },
    ],
    definitive: [
      { action: "Resistant or bulky warts: specialist ablation or excision. Condoms with new partners; advise that imiquimod weakens latex", claims: ["INF-HPV-020"] },
      { action: "Prevention: HPV vaccination in the school programme at 12 to 13 years for girls and boys, catch-up for those who missed it and for eligible men who have sex with men; attend cervical screening whether vaccinated or not; stop smoking", claims: ["INF-HPV-001", "INF-HPV-020"] },
    ],
    escalation: [
      { action: "Pregnancy: avoid podophyllotoxin and imiquimod; use cryotherapy or wait, as warts often regress after birth", claims: ["INF-HPV-020"] },
      { action: "Refer atypical lesions, intra-anal or cervical warts, immunosuppressed patients and suspected cancer (urgent suspected cancer pathway) to the relevant specialist", claims: ["INF-HPV-020"] },
    ],
  },
  reasoning: [
    { answer: "Squamous epithelium renews from basal cells, with p53 and Rb policing cell division." },
    { answer: "HPV infects basal cells; low-risk types drive benign overgrowth, high-risk types that persist disable p53 and Rb." },
    { answer: "Most infections clear; some give warts; persistent high-risk infection gives intraepithelial neoplasia and, over years, cancer." },
    { answer: "Painless warty lumps, or no symptoms at all with a positive screening test." },
    { answer: "Molluscum contagiosum, condylomata lata, normal variants (vestibular papillae, pearly penile papules), skin tags, seborrhoeic keratoses, neoplasia." },
    { answer: "An ulcerated, pigmented or indurated lesion, post-coital bleeding, warts in a child, or extensive warts suggesting immunodeficiency." },
    { answer: "Warts are treated for symptoms and appearance by destroying the lesion or stimulating local immunity; cancer is prevented by vaccination and screening." },
    { answer: "Wart type and site choose the treatment; pregnancy excludes the topical agents; atypia or immunosuppression calls for biopsy and specialist care." },
  ],
  twist: {
    change: "She is treated and the warts clear. Two years later her routine cervical screening sample is positive for high-risk HPV with normal cytology.",
    consequence: "This is a separate infection with a different type and is not a consequence of the warts. Most such infections clear, so she is retested sooner than usual rather than treated, and referred for colposcopy only if the virus persists or cytology becomes abnormal.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how persistent infection with HPV type 16 can lead to cervical cancer.",
      prompt: "Which viral proteins matter, and what do they do to the cell's controls?",
      keyPoints: ["Infection of basal cells at the transformation zone", "Persistence rather than clearance", "E6 degrades p53, E7 inactivates Rb", "Accumulating mutations: CIN then invasion"],
      model: "HPV 16 infects basal cells of the transformation zone. If immunity fails to clear it, viral DNA may integrate and E6 and E7 are over-expressed. E6 causes degradation of p53 and E7 inactivates Rb, so cells with damaged DNA divide unchecked. Mutations accumulate, giving intraepithelial neoplasia and, over years, invasive carcinoma.",
      rule: "E6 hits p53, E7 hits Rb.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old man has several soft, moist, cauliflower-like papules on the foreskin for six weeks. They are painless.",
      prompt: "What is the diagnosis and how is it confirmed?",
      keyPoints: ["Painless fleshy papules", "Cauliflower surface", "Clinical diagnosis", "Sexual health screen offered"],
      model: "Anogenital warts caused by low-risk HPV. The diagnosis is made on examination, with no test for the virus; offer a sexual health screen and discuss treatment options.",
      answerLabel: "Anogenital warts",
      rule: "Warts are diagnosed by looking.",
    },
    q3: {
      kind: "management",
      stem: "A woman who is 20 weeks pregnant has a few small keratinised vulval warts that catch on her underwear. She would like them treated.",
      lead: "Which treatment is most appropriate?",
      options: [
        { text: "Cryotherapy", why: "Correct. A physical ablative method that is safe in pregnancy." },
        { text: "Podophyllotoxin cream", why: "Avoided in pregnancy because of possible fetal toxicity.", errorType: "knowledge" },
        { text: "Imiquimod cream", why: "Not recommended in pregnancy.", errorType: "knowledge" },
        { text: "Oral aciclovir", why: "Acts on herpes viruses, not HPV.", errorType: "mechanism" },
        { text: "Planned caesarean birth", why: "Warts are not an indication for caesarean unless they obstruct the birth canal.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Topical agents are avoided in pregnancy. Cryotherapy can be used, or treatment deferred, since warts commonly regress after delivery.",
      rule: "Pregnant with warts: freeze or wait.",
    },
    q4: {
      kind: "management",
      stem: "The parents of a 12-year-old boy ask why he is being offered the HPV vaccine when he cannot get cervical cancer.",
      lead: "Which is the best explanation?",
      options: [
        { text: "It protects him against genital warts and HPV-related cancers of the throat, anus and penis, and reduces spread to others", why: "Correct. HPV causes disease in both sexes." },
        { text: "It treats HPV infection he may already carry", why: "The vaccine is preventive and does not clear existing infection.", errorType: "mechanism" },
        { text: "It is only to protect future female partners", why: "He benefits directly as well.", errorType: "reading" },
        { text: "It prevents all sexually transmitted infections", why: "It protects only against the HPV types it contains.", errorType: "knowledge" },
        { text: "It works best if given after he becomes sexually active", why: "It is most effective before any exposure.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "The school programme vaccinates girls and boys at 12 to 13 years, before exposure, against the types responsible for most warts and HPV-related cancers.",
      rule: "Vaccinate before exposure, both sexes.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 26-year-old has a dozen small, smooth, dome-shaped, pearly papules on the lower abdomen and pubic area, each with a central dimple.",
      lead: "Which diagnosis is most likely?",
      options: [
        { text: "Molluscum contagiosum", why: "Correct. Smooth umbilicated papules are characteristic of this poxvirus infection." },
        { text: "Anogenital warts", why: "Warts have a rough, irregular surface without a central dimple.", errorType: "discrimination" },
        { text: "Genital herpes", why: "Causes painful grouped vesicles and ulcers.", errorType: "discrimination" },
        { text: "Condylomata lata", why: "These are flat, moist plaques of secondary syphilis.", errorType: "knowledge" },
        { text: "Pearly penile papules", why: "A normal variant in rows around the corona of the glans.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "The central umbilication separates molluscum from warts. In adults, genital molluscum is usually sexually acquired, so a screen is still offered.",
      rule: "Smooth with a dimple: molluscum.",
    },
  },
  levels: {
    "Skin-to-skin or sexual contact with HPV": { beginner: "Virus caught by skin or sexual contact" },
    "Virus infects basal epithelial cells through microabrasions": { beginner: "Virus enters the deepest skin layer" },
    "Cell-mediated immunity clears most infections": { beginner: "The body usually clears it" },
    "Low-risk types thicken the epithelium into warts": { beginner: "Some types make warts" },
    "Painless lumps, sometimes itch or bleeding; often no symptoms": { beginner: "Painless lumps, or nothing at all" },
    "Persistent high-risk infection: E6 and E7 disable p53 and Rb": { beginner: "Some types stay and switch off cell safety checks" },
    "High-risk HPV detected on cervical sample; dyskaryosis on cytology": { beginner: "Screening finds the virus and abnormal cells" },
    "Intraepithelial neoplasia progressing to invasive cancer": { beginner: "Abnormal cells can turn into cancer" },
    "Recurrent respiratory papillomatosis": { beginner: "Rarely, warts on a child's voice box" },
  },
  enquiry: {
    opening: "Most adults have had a high-risk HPV infection at some point. Very few of them develop cancer.",
    questions: [
      {
        question: "Why does high-risk HPV persist and progress in a minority of people when most clear it?",
        status: "emerging",
        answer: {
          beginner: "It depends on the type of virus, how well the person's immune system notices it, and things like smoking. We cannot yet tell in advance who will clear it.",
          student: "Known factors are the viral type (16 carries the highest risk), impaired cell-mediated immunity, smoking and the duration of infection. These explain populations better than individuals, which is why screening follows people over time rather than predicting outcome from one test.",
          advanced: "Candidate explanations include differences in host immune genes, the virus's ability to evade innate sensing, integration events, and the local vaginal microbiome. Whether an HPV test that turns negative reflects true eradication or control below the level of detection, with possible later reactivation, is not settled.",
        },
        discriminate: "If infection were controlled rather than cleared, HPV would be expected to reappear with immunosuppression or ageing in people with no new exposure.",
        limits: "Studies cannot observe untreated progression to cancer, so risk is inferred from precancer as a surrogate.",
        claims: ["INF-HPV-010"],
      },
    ],
  },
  sources: [S.cksCervicalCancer, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-HPV-010", text: "HPV virology and transmission, infection of basal epithelial cells, immune clearance within one to two years in most people, low-risk types 6 and 11 (warts, respiratory papillomatosis) and high-risk types 16 and 18, E6 and E7 actions on p53 and Rb, progression through intraepithelial neoplasia to cervical and other cancers, factors favouring persistence, clinical features and differential diagnosis of anogenital warts. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-HPV-001", text: "Cervical cancer arises in the transformation zone; CIN1 usually regresses but can progress to CIN2 or 3; cancer is high-grade dysplasia breaching the basement membrane, mostly squamous cell carcinoma or adenocarcinoma. Persistent infection with one of about 15 high-risk HPV types is the main cause (HPV in 99%; types 16 and 18 at least two-thirds); only about 10% of infections persist, with 1 to 10 years to precancer. Risks: greater HPV exposure (early first intercourse) and impaired immunity (transplant, HIV). UK peak incidence 30 to 34 years. Suspect with abnormal bleeding or discharge not due to infection, pelvic pain or dyspareunia, postmenopausal bleeding not due to HRT, or an abnormal-looking cervix: urgent suspected cancer referral to colposcopy or gynaecological oncology. After diagnosis consider HIV testing and advise stopping smoking. Prevention: cervical screening, HPV vaccination, condoms and safer sex.", source: "nice-cks-cervical-cancer-hpv", locator: "CKS Cervical cancer and HPV: Summary", review: "unreviewed" },
    { id: "INF-HPV-020", text: "Clinical diagnosis of anogenital warts with a sexual health screen and biopsy of atypical lesions; treatment options of no treatment, podophyllotoxin, imiquimod, cryotherapy and excision; salicylic acid or cryotherapy for cutaneous warts; avoiding podophyllotoxin and imiquimod in pregnancy; safeguarding in children; school HPV vaccination at 12 to 13 years for girls and boys and for eligible men who have sex with men; cervical screening by primary high-risk HPV testing unchanged by warts or vaccination. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
