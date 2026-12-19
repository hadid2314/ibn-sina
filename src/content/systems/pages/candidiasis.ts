import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Candidiasis (vulvovaginal, oral, oesophageal, skin and invasive). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const candidiasis: TopicPage = {
  slug: "candidiasis",
  vignette: {
    text:
      "A 29-year-old woman has had intense vulval itching and soreness for three days, with a thick white discharge that does not smell. Sex has become painful and passing urine stings on the outside. She finished a course of amoxicillin for a chest infection last week. On examination the vulva is red and swollen with small fissures, and white curd-like discharge clings to the vaginal walls. Vaginal pH is 4.0.",
    question: "Why did this start after an antibiotic, and why is the pH normal?",
    reveal:
      "Vulvovaginal thrush. The antibiotic thinned out the vaginal bacteria that normally hold a resident yeast in check, and the yeast overgrew and inflamed the surface. Because the acid-producing lactobacilli are not replaced by other bacteria, the pH stays normal, which separates it from bacterial vaginosis and trichomoniasis. A single oral dose of fluconazole or an intravaginal clotrimazole pessary treats it.",
  },
  summary: {
    beginner:
      "Candida is a yeast that lives harmlessly in the mouth, gut and vagina of many people. When the balance shifts, for example after antibiotics, in pregnancy, with diabetes or with a weak immune system, it overgrows. In the vagina this causes itching, soreness and a thick white discharge (thrush). In the mouth it causes white patches. Antifungal medicine clears it. In very ill hospital patients it can enter the blood, which is serious.",
    student:
      "Candidiasis is infection with Candida species, most often Candida albicans, a commensal that becomes an opportunistic pathogen. Vulvovaginal candidiasis: itch, soreness, superficial dyspareunia, thick white non-offensive discharge, vulval erythema and fissuring, vaginal pH 4.5 or below; treat with oral fluconazole or an intravaginal azole (clotrimazole); avoid oral azoles in pregnancy. Oral candidiasis: white plaques that wipe off to leave a red base, linked to inhaled corticosteroids, dentures, antibiotics, diabetes and immunodeficiency; treat with miconazole oral gel or nystatin, or fluconazole if extensive. Oesophageal candidiasis causes odynophagia and dysphagia and should prompt a human immunodeficiency virus (HIV) test. Invasive candidiasis (candidaemia) affects intensive care, neutropenic and line-dependent patients and needs intravenous antifungals (an echinocandin), line removal and a search for spread to the eye and heart.",
    advanced:
      "Which arm of immunity fails predicts which disease appears: impaired T-cell (particularly Th17) immunity gives mucosal disease, as in HIV, while neutropenia and breached barriers give invasive disease. Vulvovaginal candidiasis does not fit neatly, since it is not a feature of HIV-related immunodeficiency and symptoms relate more to an exuberant neutrophil response than to fungal load. Non-albicans species (Candida glabrata, Candida krusei) and the emerging healthcare-associated Candida auris are less susceptible to azoles.",
  },
  normal: {
    beginner: "Small numbers of yeast live on moist surfaces of the body. Friendly bacteria and the immune system keep their numbers low.",
    student:
      "Candida colonises the mouth, gut and vagina in a substantial minority of healthy people. Bacterial flora compete for space and nutrients, intact epithelium is a barrier, T cells (Th17) control mucosal growth and neutrophils prevent invasion.",
    advanced: "Colonisation and disease differ by the yeast-to-hypha switch, adhesion and the host response rather than by presence of the organism, so finding Candida on a swab is not in itself a diagnosis.",
  },
  keyPoints: [
    "Itch, soreness and thick white odourless discharge with normal pH: vulvovaginal candidiasis.",
    "Oral fluconazole or an intravaginal azole; in pregnancy use intravaginal treatment only.",
    "White plaques that wipe off: oral thrush. Check inhaler technique, dentures, diabetes and immune status.",
    "Oesophageal candidiasis: test for HIV.",
    "Four or more episodes in a year is recurrent: confirm by culture and look for diabetes.",
  ],
  mechanism: [
    {
      id: "shift",
      kind: "trigger",
      label: "Antibiotics, diabetes, pregnancy, steroids, immunosuppression, lines",
      why: {
        beginner: "Anything that removes friendly bacteria, feeds the yeast or weakens defences tips the balance.",
        student: "Broad-spectrum antibiotics remove bacterial competition; hyperglycaemia and high oestrogen favour growth; inhaled or systemic corticosteroids, HIV, chemotherapy and dentures impair local or systemic defence; SGLT2 inhibitors raise genital risk through glycosuria.",
      },
      claims: ["INF-CAN-010"],
    },
    {
      id: "overgrow",
      kind: "process",
      label: "Commensal Candida overgrows",
      from: [{ id: "shift", verb: "allows", type: "causes" }],
      why: {
        beginner: "The yeast that was already there multiplies.",
        student: "Most disease is endogenous: the patient's own colonising strain expands. It is not classed as a sexually transmitted infection.",
      },
      claims: ["INF-CAN-010"],
    },
    {
      id: "hyphae",
      kind: "process",
      label: "Yeast switches to hyphae, adheres and invades the surface layer",
      from: [{ id: "overgrow", verb: "leads to", type: "causes" }],
      why: {
        beginner: "The yeast grows thread-like branches that grip and push into the top layer of the lining.",
        student: "Hyphae express adhesins and secrete proteases and the toxin candidalysin, damaging superficial epithelium. Invasion stays superficial while neutrophils and T cells are intact.",
      },
      claims: ["INF-CAN-010"],
    },
    {
      id: "inflame",
      kind: "process",
      label: "Mucosal inflammation",
      from: [{ id: "hyphae", verb: "provokes", type: "causes" }],
      predict: "Lactobacilli are still present and still making acid. What will the vaginal pH be?",
      why: {
        beginner: "The damaged lining becomes red, swollen and sore.",
        student: "Epithelial damage recruits neutrophils; in the vagina symptoms track this response more than the number of organisms. Lactobacilli persist, so pH stays at 4.5 or below.",
      },
      claims: ["INF-CAN-010"],
    },
    {
      id: "itch",
      kind: "symptom",
      label: "Vulval itch, soreness, thick white odourless discharge",
      from: [{ id: "inflame", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Itching is the main complaint. The discharge is thick and white like cottage cheese and does not smell.",
        student: "Also superficial dyspareunia and external dysuria. A fishy smell or frothy discharge suggests another diagnosis.",
      },
      claims: ["INF-CAN-010"],
    },
    {
      id: "plaques",
      kind: "sign",
      label: "White plaques that wipe off leaving a red base",
      from: [{ id: "hyphae", verb: "with debris forms", type: "causes" }],
      why: {
        beginner: "In the mouth the yeast and dead cells form creamy white patches. They can be wiped away, leaving a red, sometimes bleeding, surface.",
        student: "Pseudomembranous oral candidiasis. Erythematous forms (denture stomatitis, angular cheilitis) have no plaques. Leukoplakia does not wipe off.",
      },
      claims: ["INF-CAN-010"],
    },
    {
      id: "micro",
      kind: "lab",
      label: "Normal vaginal pH; yeasts and pseudohyphae on microscopy; culture",
      from: [{ id: "overgrow", verb: "is confirmed by", type: "reveals" }],
      why: "A high vaginal swab shows budding yeasts and pseudohyphae; culture identifies the species and sensitivities in recurrent or resistant cases. pH above 4.5 points to bacterial vaginosis or trichomoniasis.",
      claims: ["INF-CAN-010"],
    },
    {
      id: "oesoph",
      kind: "complication",
      label: "Oesophageal candidiasis when T-cell immunity fails",
      from: [{ id: "hyphae", verb: "extends down the gullet as", type: "risk" }],
      why: {
        beginner: "With a weak immune system the yeast spreads down the food pipe and makes swallowing painful.",
        student: "Odynophagia and dysphagia, often with oral thrush. An AIDS-defining illness; also seen with chemotherapy and corticosteroids, including inhaled.",
      },
      claims: ["INF-CAN-010"],
    },
    {
      id: "invasive",
      kind: "complication",
      label: "Candidaemia and invasive candidiasis",
      from: [{ id: "overgrow", verb: "crosses breached barriers to cause", type: "risk" }],
      why: {
        beginner: "In very sick hospital patients yeast can get into the blood through drips or a damaged gut and spread to organs.",
        student: "Central venous catheters, parenteral nutrition, abdominal surgery, broad-spectrum antibiotics and neutropenia. Seeds the retina (endophthalmitis), heart valves, kidneys, liver and spleen; mortality is high.",
      },
      claims: ["INF-CAN-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Antibiotics", "Diabetes", "Pregnancy", "Corticosteroids (inhaled, systemic)", "HIV and other immunodeficiency", "Dentures", "Central lines and intensive care"] },
    { label: "Sites", items: ["Vulvovaginal", "Oral", "Oesophageal", "Skin folds (intertrigo), napkin area", "Balanitis", "Nails (paronychia)", "Bloodstream"] },
    { label: "Vaginal discharge differentials", items: ["Bacterial vaginosis (fishy, pH raised)", "Trichomoniasis (frothy, pH raised)", "Chlamydia and gonorrhoea", "Dermatitis, lichen sclerosus"] },
    { label: "Antifungals", items: ["Fluconazole (oral)", "Clotrimazole (intravaginal, topical)", "Miconazole oral gel", "Nystatin", "Echinocandins (invasive)"] },
    { label: "Species", items: ["Candida albicans", "Candida glabrata", "Candida krusei", "Candida auris"] },
  ],
  presentation: {
    symptoms: [
      { text: "Vulval itching and soreness", node: "itch", presents: ["vulval-itching-lesion", "pruritus"] },
      { text: "Thick white discharge without smell", node: "itch", presents: ["vaginal-discharge"] },
      { text: "Pain at the entrance during sex, stinging on passing urine", node: "inflame", presents: ["painful-sexual-intercourse", "urinary-symptoms"] },
      { text: "Sore mouth, altered taste; pain on swallowing if the oesophagus is involved", node: "oesoph", presents: ["swallowing-problems", "sore-throat"] },
    ],
    signs: [
      { text: "Vulval erythema, oedema, fissures and satellite lesions", node: "inflame" },
      { text: "Curd-like white discharge adherent to the vaginal walls", node: "itch" },
      { text: "Creamy white oral plaques that wipe off to a red base", node: "plaques" },
      { text: "Red, moist rash in skin folds with satellite pustules", node: "inflame", presents: ["skin-rash-acute-and-chronic"] },
    ],
    labs: [
      { text: "Vaginal pH 4.5 or below", node: "micro" },
      { text: "Yeasts and pseudohyphae on microscopy; Candida on culture", node: "micro" },
      { text: "Raised glucose or HbA1c in recurrent disease", node: "shift" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and examination; vaginal pH if available",
        shows: {
          beginner: "A typical story and appearance are usually enough to treat.",
          student: "Uncomplicated typical cases are treated without a swab. A pH of 4.5 or below supports candidiasis; a raised pH suggests bacterial vaginosis or trichomoniasis.",
        },
        node: "itch",
        claims: ["INF-CAN-020"],
      },
    ],
    confirmatory: [
      { test: "High vaginal swab (or oral swab) for microscopy and culture", shows: "Confirms Candida and gives species and sensitivities. Indicated for recurrent, severe, treatment-resistant or uncertain cases, not routinely.", node: "micro", claims: ["INF-CAN-020"] },
      { test: "HbA1c; HIV test where recurrent, severe, oral without a local cause, or oesophageal", shows: "An underlying reason for overgrowth.", node: "shift", claims: ["INF-CAN-020"] },
      { test: "Sexually transmitted infection screen if at risk", shows: "Coexisting or alternative causes of discharge.", node: "micro", claims: ["INF-CAN-020"] },
    ],
    definitive: [
      { test: "Upper gastrointestinal endoscopy with brushings or biopsy for suspected oesophageal disease not responding to treatment", shows: "Adherent white plaques and hyphae invading the mucosa; excludes herpes simplex and cytomegalovirus oesophagitis.", node: "oesoph", claims: ["INF-CAN-020"] },
      { test: "Blood cultures (and beta-D-glucan where available) in suspected invasive disease", shows: "Candida in a blood culture is never treated as a contaminant.", node: "invasive", claims: ["INF-CAN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected candidaemia: blood cultures, start an intravenous antifungal (an echinocandin first line), remove or change central lines and involve microbiology", claims: ["INF-CAN-020"] },
    ],
    firstLine: [
      { action: "Vulvovaginal: a single oral dose of fluconazole, or an intravaginal clotrimazole pessary if oral treatment is unsuitable; add topical clotrimazole cream for vulval symptoms", detail: { beginner: "One tablet or one pessary usually works within a few days.", student: "Pregnancy: intravaginal clotrimazole only, usually for a longer course; avoid oral fluconazole. Partners are treated only if symptomatic." }, claims: ["INF-CAN-001", "INF-CAN-020"] },
      { action: "Oral: miconazole oral gel or nystatin suspension; oral fluconazole for extensive or severe disease or immunocompromise; rinse the mouth after inhaled corticosteroids and use a spacer; clean and remove dentures at night", claims: ["INF-CAN-020"] },
      { action: "General advice: avoid soaps and perfumed products on the vulva, use an emollient as a soap substitute, wear loose clothing", claims: ["INF-CAN-020"] },
    ],
    definitive: [
      { action: "Oesophageal candidiasis: oral fluconazole for a course of weeks, and treat the underlying immunodeficiency", claims: ["INF-CAN-020"] },
      { action: "Recurrent vulvovaginal candidiasis (four or more episodes in a year): confirm by culture, check for diabetes, then an induction course followed by a maintenance azole regimen for about six months", claims: ["INF-CAN-020"] },
    ],
    escalation: [
      { action: "Failure to respond: review the diagnosis (dermatoses, other infections), adherence and interacting medicines, and culture for non-albicans or azole-resistant species; seek specialist advice", claims: ["INF-CAN-020"] },
      { action: "Candidaemia: treat for at least two weeks after cultures clear, with ophthalmic examination and echocardiography to look for seeding", claims: ["INF-CAN-020"] },
    ],
  },
  reasoning: [
    { answer: "Candida is a commensal held in check by bacterial flora, intact epithelium, T cells at mucosal surfaces and neutrophils in the blood." },
    { answer: "Loss of competition, more substrate or weaker immunity lets the yeast overgrow, form hyphae and damage the surface layer." },
    { answer: "Superficial inflammation where barriers and neutrophils are intact; extension down the oesophagus with T-cell failure; bloodstream spread with neutropenia or lines." },
    { answer: "Vaginal: itch, soreness, thick white odourless discharge, pH normal. Oral: white plaques that wipe off. Oesophageal: painful swallowing." },
    { answer: "Bacterial vaginosis, trichomoniasis, cervicitis from chlamydia or gonorrhoea, contact dermatitis and lichen sclerosus; in the mouth leukoplakia and lichen planus." },
    { answer: "Painful swallowing, oral thrush with no local cause, fever in a patient with a central line, and any Candida in a blood culture." },
    { answer: "Treat the surface with an azole, remove the trigger where possible, and match the route to the depth: topical or single dose for mucosa, systemic for oesophagus, intravenous for blood." },
    { answer: "Pregnancy (no oral azoles), recurrence (culture, check glucose, maintenance regimen), immunocompromise (longer systemic treatment, HIV test) and non-albicans species (azole resistance)." },
  ],
  twist: {
    change: "The same symptoms occur in a woman who is 14 weeks pregnant.",
    consequence: "Oral fluconazole is avoided in pregnancy. Use intravaginal clotrimazole, typically for a longer course than in non-pregnant women, with topical cream for the vulva.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a course of broad-spectrum antibiotics can be followed by vaginal thrush, and why the vaginal pH stays normal.",
      prompt: "What do the antibiotics remove, and what is left making acid?",
      keyPoints: ["Candida is a commensal", "Antibiotics reduce competing bacterial flora", "Yeast overgrows, forms hyphae and inflames the epithelium", "Lactobacilli are not replaced by anaerobes, so pH stays 4.5 or below"],
      model: "Candida already colonises the vagina in many women. Antibiotics deplete bacteria that compete with it, so the yeast multiplies, switches to its hyphal form and damages the superficial epithelium, producing an inflammatory vulvovaginitis. Unlike bacterial vaginosis, there is no anaerobic overgrowth displacing lactobacilli, so lactic acid production continues and the pH remains acidic.",
      rule: "Thrush: itchy, white, pH normal.",
    },
    q2: {
      kind: "recognition",
      stem: "A 61-year-old man using a high-dose corticosteroid inhaler for COPD has a sore mouth. There are creamy white patches on his palate and inner cheeks that scrape off with a tongue depressor, leaving red, slightly bleeding mucosa.",
      prompt: "What is the diagnosis and what two things do you do?",
      keyPoints: ["Pseudomembranous oral candidiasis", "Plaques wipe off, unlike leukoplakia", "Topical antifungal (miconazole gel or nystatin)", "Spacer and mouth rinsing after the inhaler"],
      model: "Oral candidiasis from local immunosuppression by inhaled corticosteroid. Treat with a topical antifungal and reduce steroid deposition: check technique, add a spacer and rinse the mouth after each dose.",
      answerLabel: "Oral candidiasis",
      rule: "White patches that wipe off are thrush.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 24-year-old woman has vulval itching and a thick white discharge with no odour. The vulva is red with fissures. Vaginal pH is 4.0.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Vulvovaginal candidiasis", why: "Correct. Itch, curd-like odourless discharge, inflammation and a normal pH." },
        { text: "Bacterial vaginosis", why: "Thin grey fishy discharge, no itch or inflammation, pH above 4.5.", errorType: "discrimination" },
        { text: "Trichomoniasis", why: "Frothy yellow-green offensive discharge with a raised pH.", errorType: "discrimination" },
        { text: "Chlamydial cervicitis", why: "Usually silent or with bleeding and mucopurulent discharge, not intense vulval itch.", errorType: "discrimination" },
        { text: "Atrophic vaginitis", why: "A postmenopausal condition with dryness and a raised pH.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "pH separates the common causes of discharge: normal in candidiasis, raised in bacterial vaginosis and trichomoniasis.",
      rule: "Normal pH plus itch: Candida.",
    },
    q4: {
      kind: "management",
      stem: "A woman who is 20 weeks pregnant has typical vulvovaginal candidiasis.",
      lead: "Which treatment is most appropriate?",
      options: [
        { text: "Intravaginal clotrimazole", why: "Correct. Topical azoles are used in pregnancy." },
        { text: "Single-dose oral fluconazole", why: "Oral azoles are avoided in pregnancy.", errorType: "application" },
        { text: "Oral metronidazole", why: "Treats bacterial vaginosis and trichomoniasis, not yeast.", errorType: "knowledge" },
        { text: "Oral itraconazole", why: "Also an oral azole, avoided in pregnancy.", errorType: "application" },
        { text: "No treatment until after delivery", why: "Symptomatic thrush is treated; a safe topical option exists.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Pregnancy raises the risk of thrush through high oestrogen. Treat with an intravaginal azole, generally for longer than a single dose.",
      rule: "Pregnant with thrush: pessary, not tablet.",
    },
    q5: {
      kind: "investigation",
      stem: "A 38-year-old man has three weeks of pain on swallowing and weight loss. He has white plaques in his mouth. He takes no medicines, has no dentures and does not have diabetes.",
      lead: "Which test is most important?",
      options: [
        { text: "HIV test", why: "Correct. Oral and oesophageal candidiasis with no local cause signals impaired T-cell immunity." },
        { text: "Helicobacter pylori stool antigen", why: "H. pylori does not cause painful swallowing or oral plaques.", errorType: "discrimination" },
        { text: "Barium swallow", why: "May show mucosal irregularity but does not find the cause.", errorType: "sequencing" },
        { text: "Throat swab for streptococcus", why: "Does not explain three weeks of odynophagia with oral thrush.", errorType: "reading" },
        { text: "Serum IgE", why: "Not relevant to opportunistic infection.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Oesophageal candidiasis is an AIDS-defining illness. Treat with oral fluconazole and test for HIV.",
      rule: "Unexplained thrush: test for HIV.",
    },
  },
  levels: {
    "Antibiotics, diabetes, pregnancy, steroids, immunosuppression, lines": { beginner: "Something upsets the balance" },
    "Commensal Candida overgrows": { beginner: "The resident yeast multiplies" },
    "Yeast switches to hyphae, adheres and invades the surface layer": { beginner: "Yeast threads dig into the lining" },
    "Mucosal inflammation": { beginner: "The lining gets red and sore" },
    "Vulval itch, soreness, thick white odourless discharge": { beginner: "Itching and thick white discharge" },
    "White plaques that wipe off leaving a red base": { beginner: "White patches in the mouth" },
    "Normal vaginal pH; yeasts and pseudohyphae on microscopy; culture": { beginner: "A swab shows yeast; acidity is normal" },
    "Oesophageal candidiasis when T-cell immunity fails": { beginner: "It can spread down the food pipe" },
    "Candidaemia and invasive candidiasis": { beginner: "In very ill patients it can enter the blood" },
  },
  enquiry: {
    opening: "Most women have thrush once or twice. A few have it again and again with no diabetes, no antibiotics and a normal immune system.",
    questions: [
      {
        question: "Why do some otherwise healthy women get recurrent vulvovaginal candidiasis?",
        status: "emerging",
        answer: {
          beginner: "It does not seem to be a weak immune system. The current thinking is that in some women the lining over-reacts to small amounts of yeast, so the soreness comes from the body's own response.",
          student: "Recurrent disease is usually relapse of the same colonising strain rather than reinfection. Fungal load correlates poorly with symptoms; an exaggerated neutrophil response to hyphae that fails to clear the organism is the leading explanation, with inherited differences in innate recognition contributing in some women.",
          advanced: "Experimental challenge work suggests a threshold of epithelial sensitivity to Candida that varies between women, and variants in genes for fungal pattern recognition and inflammasome signalling have been associated with recurrence. This reframes the condition as immunopathology rather than immunodeficiency, which is why HIV does not markedly increase it and why suppression, not eradication, is the practical goal.",
        },
        discriminate: "If immunodeficiency were the cause, recurrence should track CD4 count and invasive disease; if hyper-reactivity is the cause, symptoms should track neutrophil markers at low fungal loads.",
        limits: "Much of the mechanistic evidence comes from small human studies and mouse models; no test identifies susceptible women in clinic.",
        claims: ["INF-CAN-010"],
      },
    ],
  },
  sources: [S.ng201, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-CAN-010", text: "Candida as a commensal; risk factors for overgrowth; the yeast-to-hypha switch and epithelial damage; why vaginal pH stays normal; clinical features of vulvovaginal, oral, cutaneous, oesophageal and invasive candidiasis; the link between T-cell failure and mucosal disease and between neutropenia or lines and invasive disease; non-albicans species and azole resistance; features separating candidiasis from bacterial vaginosis and trichomoniasis; hypotheses for recurrent vulvovaginal disease. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-CAN-001", text: "NICE NG201: vaginal discharge is common in pregnancy, but itching, soreness, an unpleasant smell or dysuria suggest infection needing investigation; consider a vaginal swab if the cause is unclear; offer a vaginal imidazole (such as clotrimazole or econazole) to treat vaginal candidiasis in pregnancy.", source: "nice-ng201", locator: "Recommendations 1.4.10 to 1.4.13", review: "unreviewed" },
    { id: "INF-CAN-020", text: "Clinical diagnosis of uncomplicated cases with pH; swabs for recurrent, severe or uncertain cases; HbA1c and HIV testing where indicated; single-dose oral fluconazole or intravaginal clotrimazole for vulvovaginal disease; intravaginal treatment only in pregnancy; miconazole gel or nystatin for oral disease with inhaler and denture advice; fluconazole for oesophageal disease; definition of recurrence as four or more episodes a year with induction and about six months of maintenance; echinocandin, line removal, eye and heart assessment and duration of treatment in candidaemia. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
