import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Bacterial vaginosis. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const bacterialVaginosis: TopicPage = {
  slug: "bacterial-vaginosis",
  vignette: {
    text:
      "A 27-year-old woman has had a thin, greyish vaginal discharge for two weeks with a fishy smell that is worse after sex and around her period. She has no itching, soreness or pain. She recently started using a scented vaginal wash. On examination the vulva and vaginal walls are not red, and a thin grey-white discharge coats the walls. Vaginal pH is 5.5.",
    question: "Why is there a strong smell and a raised pH but no soreness or redness?",
    reveal:
      "Bacterial vaginosis. The acid-producing lactobacilli have been displaced by an overgrowth of anaerobic bacteria. These make amines that smell fishy, more so when alkaline semen or blood releases them, but they do not inflame the vaginal wall, so there is no itch or soreness. Advise stopping vaginal washes and offer oral metronidazole.",
  },
  summary: {
    beginner:
      "The vagina is normally kept slightly acidic by friendly bacteria. In bacterial vaginosis these are replaced by other bacteria that make a thin grey discharge with a fishy smell. It is not sore or itchy. It is common, it is not classed as a sexually transmitted infection, and it is treated with a short course of antibiotic.",
    student:
      "Bacterial vaginosis (BV) is the commonest cause of abnormal vaginal discharge in women of reproductive age: loss of lactobacilli, a rise in vaginal pH above 4.5 and overgrowth of mixed anaerobes (Gardnerella vaginalis, Prevotella, Mobiluncus and others). Thin, grey-white, homogeneous, fishy-smelling discharge without itch or soreness. Amsel criteria (three of four): characteristic discharge, pH above 4.5, positive whiff test with potassium hydroxide (KOH), clue cells on microscopy. Treat symptomatic women with oral metronidazole for 5 to 7 days; topical metronidazole or clindamycin are alternatives. Recurrence is common. In pregnancy it is associated with late miscarriage and preterm birth.",
    advanced:
      "BV is a polymicrobial dysbiosis rather than an infection with one organism: Gardnerella can be found in women without BV, and the syndrome is better explained by an adherent mixed biofilm on the epithelium that survives antibiotic courses and reseeds, which is one explanation for frequent recurrence. The absence of a neutrophil response (hence 'vaginosis', not 'vaginitis') is characteristic but not fully explained. Whether BV is sexually transmitted, rather than only sexually associated, is under active debate.",
  },
  normal: {
    beginner: "Friendly bacteria called lactobacilli live in the vagina and make acid, which keeps other bacteria in check.",
    student:
      "Oestrogen makes the vaginal epithelium store glycogen. Lactobacilli ferment it to lactic acid, holding vaginal pH at about 3.5 to 4.5 in reproductive years, and so suppress anaerobes.",
    advanced: "Protection depends on the dominant Lactobacillus species: some communities are more stable than others, so 'normal flora' is a range rather than a single state.",
  },
  keyPoints: [
    "Thin grey-white fishy discharge with no itch or soreness.",
    "Vaginal pH above 4.5 (candida keeps a normal acidic pH).",
    "Clue cells on microscopy; Amsel criteria need three of four.",
    "Oral metronidazole for symptomatic women; asymptomatic non-pregnant women usually need no treatment.",
    "Advise against douching and scented washes; recurrence is common.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Douching, new partner, semen, menses, smoking",
      why: {
        beginner: "Washing inside the vagina, a new sexual partner, semen, period blood and smoking can all upset the friendly bacteria.",
        student: "Risk factors: vaginal douching and scented products, a new or multiple sexual partners, receptive oral sex, smoking, a copper intrauterine device and recent antibiotics. Semen and menstrual blood are alkaline.",
      },
      claims: ["GYN-BV-010"],
    },
    {
      id: "lacto",
      kind: "process",
      label: "Lactobacilli are lost",
      from: [{ id: "trigger", verb: "disturb the flora, so", type: "causes" }],
      why: {
        beginner: "The acid-making bacteria fall in number.",
        student: "Fewer lactobacilli means less lactic acid and less hydrogen peroxide and bacteriocin production.",
      },
      claims: ["GYN-BV-010"],
    },
    {
      id: "ph",
      kind: "process",
      label: "Vaginal pH rises above 4.5",
      from: [{ id: "lacto", verb: "means less lactic acid, so", type: "causes" }],
      predict: "If the acid falls, which kind of bacteria will take the opportunity to multiply?",
      why: {
        beginner: "With less acid the vagina becomes less sour, which suits other bacteria.",
        student: "A less acidic environment removes the main brake on anaerobic growth; the anaerobes in turn raise pH further.",
      },
      claims: ["GYN-BV-010"],
    },
    {
      id: "anaerobes",
      kind: "process",
      label: "Mixed anaerobes overgrow as a biofilm",
      from: [
        { id: "ph", verb: "allows", type: "causes" },
      ],
      why: {
        beginner: "Bacteria that are normally present in tiny numbers multiply many times over and stick to the vaginal lining.",
        student: "Gardnerella vaginalis, Prevotella, Mobiluncus, Atopobium and Mycoplasma hominis increase greatly and form an adherent polymicrobial biofilm on epithelial cells.",
      },
      claims: ["GYN-BV-010"],
    },
    {
      id: "amines",
      kind: "process",
      label: "Anaerobes produce volatile amines",
      from: [{ id: "anaerobes", verb: "break down proteins to", type: "causes" }],
      why: {
        beginner: "These bacteria make chemicals that smell of fish, especially when something alkaline such as semen is added.",
        student: "Amines such as trimethylamine, putrescine and cadaverine become volatile at alkaline pH, which is why the smell is worse after intercourse and during menstruation, and why adding KOH releases it (whiff test).",
      },
      claims: ["GYN-BV-010"],
    },
    {
      id: "discharge",
      kind: "symptom",
      label: "Thin grey-white fishy discharge, no itch or soreness",
      from: [
        { id: "amines", verb: "give the smell of", type: "causes" },
        { id: "anaerobes", verb: "shed epithelial cells into", type: "causes" },
      ],
      why: {
        beginner: "The discharge is thin and smelly, but the vaginal wall is not inflamed, so it is not sore or itchy.",
        student: "There is little neutrophil response, so the vaginal wall is not red and there is no itch, soreness or dyspareunia. Many women have no symptoms at all.",
      },
      claims: ["GYN-BV-010"],
    },
    {
      id: "clue",
      kind: "lab",
      label: "Clue cells, pH above 4.5, positive whiff test",
      from: [{ id: "anaerobes", verb: "coat epithelial cells, seen as", type: "reveals" }],
      why: {
        beginner: "Under the microscope, vaginal cells look speckled because bacteria are stuck all over them.",
        student: "Clue cells are squamous cells whose borders are obscured by adherent bacteria. A Gram-stained smear shows few lactobacilli and many mixed organisms (Hay-Ison grading). Few pus cells are seen.",
      },
      claims: ["GYN-BV-010"],
    },
    {
      id: "pregnancy",
      kind: "complication",
      label: "Late miscarriage, preterm birth, postpartum endometritis",
      from: [{ id: "anaerobes", verb: "in pregnancy can ascend, raising the risk of", type: "risk" }],
      why: {
        beginner: "In pregnancy the bacteria are linked with the baby coming too early and with womb infection after birth.",
        student: "BV is associated with late miscarriage, preterm prelabour rupture of membranes, preterm birth, chorioamnionitis and postpartum endometritis. Treating symptomatic pregnant women is standard; the benefit of screening and treating asymptomatic women is not established.",
      },
      claims: ["GYN-BV-010"],
    },
    {
      id: "sti",
      kind: "complication",
      label: "Easier acquisition of STIs and infection after procedures",
      from: [{ id: "lacto", verb: "removes a barrier, raising the risk of", type: "risk" }],
      why: {
        beginner: "Without the protective acid, other infections take hold more easily.",
        student: "BV is associated with increased acquisition of sexually transmitted infections (STIs) including HIV, and with pelvic infection after termination of pregnancy and gynaecological surgery.",
      },
      claims: ["GYN-BV-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Douching and scented washes", "New or multiple partners", "Smoking", "Copper intrauterine device", "Recent antibiotics"] },
    { label: "Amsel criteria", items: ["Thin grey-white homogeneous discharge", "pH above 4.5", "Positive whiff test", "Clue cells"] },
    { label: "Differentials", items: ["Vulvovaginal candidiasis", "Trichomonas vaginalis", "Chlamydia or gonorrhoea", "Retained tampon", "Physiological discharge"] },
    { label: "Treatment", items: ["Oral metronidazole", "Vaginal metronidazole gel", "Vaginal clindamycin cream", "Stop douching"] },
    { label: "Complications", items: ["Recurrence", "Preterm birth", "Late miscarriage", "Post-procedure infection", "STI acquisition"] },
  ],
  presentation: {
    symptoms: [
      { text: "Thin, grey-white discharge with a fishy smell", node: "discharge", presents: ["vaginal-discharge"], claims: ["GYN-BV-010"] },
      { text: "Smell worse after intercourse and around menstruation", node: "amines" },
      { text: "No itch, soreness or pain (their presence suggests another or an additional cause)", node: "discharge" },
      { text: "About half of women with BV have no symptoms", node: "discharge" },
    ],
    signs: [
      { text: "Homogeneous discharge coating the vaginal walls and vestibule", node: "discharge" },
      { text: "No vulval or vaginal inflammation", node: "discharge" },
      { text: "Normal-looking cervix", node: "anaerobes" },
    ],
    labs: [
      { text: "Vaginal pH above 4.5", node: "ph" },
      { text: "Clue cells and few lactobacilli on microscopy", node: "clue" },
      { text: "Fishy odour on adding potassium hydroxide (whiff test)", node: "clue" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, examination and vaginal pH with narrow-range paper",
        shows: {
          beginner: "A swab of discharge is touched on test paper. A less acidic result fits this condition or trichomonas; thrush keeps the normal acid.",
          student: "pH above 4.5 with a typical discharge and no inflammation supports BV. Candida usually has pH 4.5 or below. Trichomonas also raises pH but tends to cause soreness and a frothy yellow-green discharge. In a low-risk woman with typical features, empirical treatment without swabs is reasonable.",
        },
        node: "ph",
        claims: ["GYN-BV-020"],
      },
    ],
    confirmatory: [
      {
        test: "High vaginal swab for Gram stain or microscopy",
        shows: "Clue cells and a shift from lactobacilli to mixed organisms (Hay-Ison criteria in sexual health clinics; Amsel criteria at the bedside). Culture of Gardnerella alone is not diagnostic because it is found in women without BV.",
        node: "clue",
        claims: ["GYN-BV-020"],
      },
    ],
    definitive: [
      {
        test: "STI testing when at risk: nucleic acid amplification tests for chlamydia and gonorrhoea, trichomonas testing, and blood tests for HIV and syphilis",
        shows: "BV often coexists with other infections. Test when there is a new partner, pelvic pain, bleeding, pregnancy, a planned procedure or failed treatment.",
        node: "sti",
        claims: ["GYN-BV-020"],
      },
    ],
  },
  management: {
    immediate: [
      { action: "Explain the condition, that it is not classed as a sexually transmitted infection, and advise stopping douching, scented washes and antiseptics in the bath", claims: ["GYN-BV-020"] },
    ],
    firstLine: [
      { action: "Symptomatic women: oral metronidazole for 5 to 7 days", detail: "A single larger oral dose is an alternative when adherence is a concern, with a higher relapse rate; it is avoided in pregnancy and breastfeeding.", claims: ["GYN-BV-020"] },
      { action: "Alternatives: intravaginal metronidazole gel or intravaginal clindamycin cream", detail: "Clindamycin cream can weaken latex condoms.", claims: ["GYN-BV-020"] },
    ],
    definitive: [
      { action: "Asymptomatic non-pregnant women usually need no treatment; male partners are not routinely treated in standard UK teaching", claims: ["GYN-BV-020"] },
      { action: "Pregnant women with symptoms are treated with a standard course of oral metronidazole or a topical agent", claims: ["GYN-BV-001", "GYN-BV-020"] },
    ],
    escalation: [
      { action: "Recurrent or persistent BV: confirm the diagnosis with microscopy, test for other infections, review triggers (douching, copper intrauterine device) and seek sexual health advice about suppressive regimens", claims: ["GYN-BV-020"] },
    ],
  },
  reasoning: [
    { answer: "Oestrogen-driven glycogen feeds lactobacilli, whose lactic acid keeps vaginal pH at about 4.5 or below and suppresses anaerobes." },
    { answer: "Lactobacilli are lost, pH rises and mixed anaerobes overgrow as an adherent biofilm." },
    { answer: "Amines cause the fishy smell; there is no inflammation. In pregnancy there is a link with preterm birth, and the risk of acquiring STIs rises." },
    { answer: "Thin grey-white fishy discharge, worse after sex and menses, with no itch or soreness; often no symptoms." },
    { answer: "Candidiasis (itch, thick white discharge, normal pH), trichomoniasis (sore, frothy yellow-green, raised pH), cervicitis from chlamydia or gonorrhoea, retained tampon or foreign body, physiological discharge." },
    { answer: "Pelvic pain, fever, bleeding after sex or between periods, pregnancy, or blood-stained discharge after the menopause point away from simple BV and need assessment for pelvic infection or cervical and endometrial disease." },
    { answer: "Remove triggers and give an antibiotic active against anaerobes (metronidazole) that largely spares lactobacilli; treat those with symptoms." },
    { answer: "Pregnancy, a planned uterine procedure, STI risk and repeated recurrence each change who is tested and treated." },
  ],
  twist: {
    change: "The same woman also has vulval soreness, pain on passing urine and a frothy yellow-green discharge, and the cervix looks red and speckled.",
    consequence: "Inflammation does not fit BV alone. Trichomonas vaginalis is now likely: it needs specific testing, treatment of sexual partners and a full STI screen.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the discharge of bacterial vaginosis smells fishy and why the smell is worse after intercourse.",
      prompt: "Follow the chain from lactobacilli to amines.",
      keyPoints: ["Loss of lactobacilli and lactic acid", "pH rises above 4.5", "Anaerobes overgrow", "Anaerobes make amines", "Alkaline semen makes amines volatile"],
      model: "Lactobacilli normally keep the vagina acidic. When they are lost, pH rises and anaerobes overgrow. Their metabolism produces amines such as trimethylamine, which become volatile in alkaline conditions, so alkaline semen or menstrual blood releases the smell. The same chemistry underlies the whiff test with potassium hydroxide.",
      rule: "Less acid, more anaerobes, more amines.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old has an offensive thin grey discharge, no itch, a vaginal pH of 5 and epithelial cells studded with bacteria on microscopy.",
      prompt: "What is the diagnosis and what are the cells called?",
      keyPoints: ["Thin grey discharge", "No inflammation", "pH above 4.5", "Clue cells"],
      model: "Bacterial vaginosis. The bacteria-coated squamous cells are clue cells. Three Amsel criteria are met.",
      answerLabel: "Bacterial vaginosis",
      rule: "Fishy, grey, pH high, no itch.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 24-year-old has vulval itching and a thick white non-offensive discharge. The vulva is red with small fissures. Vaginal pH is 4.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Vulvovaginal candidiasis", why: "Correct. Itch, inflammation, curdy discharge and a normal acidic pH." },
        { text: "Bacterial vaginosis", why: "BV does not itch or inflame, and the pH is above 4.5.", errorType: "discrimination" },
        { text: "Trichomoniasis", why: "Raises pH and gives a frothy yellow-green offensive discharge.", errorType: "discrimination" },
        { text: "Chlamydial cervicitis", why: "Often silent or causes bleeding and mucopurulent cervical discharge, not vulval itch.", errorType: "knowledge" },
        { text: "Physiological discharge", why: "Would not cause erythema and fissures.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "pH separates the common causes: normal in candidiasis, raised in BV and trichomoniasis. Inflammation separates trichomoniasis and candidiasis from BV.",
      rule: "Itch with normal pH: candida.",
    },
    q4: {
      kind: "management",
      stem: "A 29-year-old, not pregnant, has symptomatic bacterial vaginosis confirmed on microscopy. She has no allergies.",
      lead: "Which is the most appropriate treatment?",
      options: [
        { text: "Oral metronidazole for 5 to 7 days", why: "Correct. Standard first-line treatment." },
        { text: "Oral fluconazole as a single dose", why: "Treats candidiasis, not anaerobes.", errorType: "knowledge" },
        { text: "Oral doxycycline for 7 days", why: "Used for chlamydia; not a BV treatment.", errorType: "discrimination" },
        { text: "Clotrimazole pessary", why: "An antifungal; no effect on BV.", errorType: "knowledge" },
        { text: "Treat her male partner at the same time as routine", why: "Not routine in standard UK teaching; BV is not managed as an STI.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Metronidazole covers the anaerobes. Topical metronidazole or clindamycin are alternatives.",
      rule: "BV with symptoms: metronidazole.",
    },
    q5: {
      kind: "investigation",
      stem: "A clinician adds a drop of potassium hydroxide to a sample of vaginal discharge on a slide and notes a fishy odour.",
      lead: "What does this test detect?",
      options: [
        { text: "Amines released at alkaline pH", why: "Correct. A positive whiff test is one of the Amsel criteria." },
        { text: "Fungal hyphae", why: "KOH clears cells to show hyphae on microscopy, but that is not the odour test.", errorType: "discrimination" },
        { text: "Motile flagellated protozoa", why: "Seen on a saline wet mount in trichomoniasis.", errorType: "knowledge" },
        { text: "Lactic acid from lactobacilli", why: "Lactobacilli are reduced in BV and lactic acid has no fishy odour.", errorType: "mechanism" },
        { text: "Intracellular Gram-negative diplococci", why: "A Gram stain finding in gonorrhoea.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Alkali makes the amines produced by anaerobes volatile, releasing the characteristic smell.",
      rule: "Whiff test: amines.",
    },
  },
  levels: {
    "Douching, new partner, semen, menses, smoking": { beginner: "Things that upset the vagina's balance" },
    "Lactobacilli are lost": { beginner: "Friendly bacteria are lost" },
    "Vaginal pH rises above 4.5": { beginner: "The vagina becomes less acidic" },
    "Mixed anaerobes overgrow as a biofilm": { beginner: "Other bacteria multiply" },
    "Anaerobes produce volatile amines": { beginner: "They make fishy-smelling chemicals" },
    "Thin grey-white fishy discharge, no itch or soreness": { beginner: "Thin, smelly discharge that is not sore" },
    "Clue cells, pH above 4.5, positive whiff test": { beginner: "Tests show bacteria-coated cells and less acid" },
    "Late miscarriage, preterm birth, postpartum endometritis": { beginner: "Problems in pregnancy" },
    "Easier acquisition of STIs and infection after procedures": { beginner: "Other infections catch more easily" },
  },
  enquiry: {
    opening: "BV is linked to sex, yet it has long been taught as not sexually transmitted. Those two statements sit uneasily together.",
    questions: [
      {
        question: "Is bacterial vaginosis sexually transmitted, or only sexually associated?",
        status: "debated",
        answer: {
          beginner: "It is more common after a new partner, but it can also happen in people who have never had sex. Doctors are still working out how much partners pass it back and forth.",
          student: "BV is associated with new and multiple partners and is concordant between female partners, and BV-associated organisms can be found on the penis and in the male urethra. Against simple transmission, it also occurs in women who have never been sexually active and can be triggered by douching. Standard UK teaching has not treated male partners.",
          advanced: "Earlier partner-treatment studies showed no benefit, which shaped the 'not an STI' teaching; more recent trial work combining oral and topical treatment of male partners has reported fewer recurrences, and practice may change. A biofilm that persists on the vaginal epithelium after treatment is a competing explanation for recurrence that does not need reinfection.",
        },
        discriminate: "If recurrence is reinfection, treating partners should lower it and the recurring strains should match the partner's; if it is biofilm persistence, the same strains should recur whatever is done for the partner.",
        limits: "Recurrence is hard to define, the microbiome differs between populations, and guidance on partner treatment has not been checked for this page.",
        claims: ["GYN-BV-010", "GYN-BV-020"],
      },
    ],
  },
  sources: [S.ng201, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYN-BV-010", text: "Normal vaginal flora and pH; loss of lactobacilli, anaerobic overgrowth and biofilm; amine production and the whiff test; absence of inflammation; clue cells; risk factors; associations with preterm birth, late miscarriage, postpartum endometritis, STI acquisition and post-procedure infection; features that separate BV from candidiasis and trichomoniasis; the debate about sexual transmission. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYN-BV-001", text: "NICE NG201: vaginal discharge is common in pregnancy, but itching, soreness, an unpleasant smell or dysuria suggest infection needing investigation; consider a vaginal swab if the cause is unclear and STI tests if one is suspected; offer a vaginal imidazole (such as clotrimazole or econazole) for candidiasis, and consider oral or vaginal antibiotics for bacterial vaginosis in pregnancy.", source: "nice-ng201", locator: "Recommendations 1.4.10 to 1.4.14", review: "unreviewed" },
    { id: "GYN-BV-020", text: "Diagnosis by Amsel or Hay-Ison criteria and vaginal pH; empirical treatment in typical low-risk cases; STI testing when at risk; oral metronidazole for 5 to 7 days first line with topical metronidazole or clindamycin as alternatives; no routine treatment for asymptomatic non-pregnant women or male partners; treatment of symptomatic pregnant women; advice against douching; approach to recurrence. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
