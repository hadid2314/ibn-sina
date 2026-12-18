import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Toxoplasmosis: acute infection, congenital infection, ocular disease and cerebral toxoplasmosis in HIV.
 * Fast-pass teaching draft written from general UK teaching. Not clinically reviewed; guidance not checked.
 */
export const toxoplasmosis: TopicPage = {
  slug: "toxoplasmosis",
  vignette: {
    text:
      "A 38-year-old man who has not seen a doctor for years presents with a week of headache, fever and confusion, and today his right arm has become weak. He has oral candida and has lost weight. A CT scan with contrast shows several ring-enhancing lesions, some in the basal ganglia. He keeps two cats.",
    question: "Why has a common, usually harmless parasite caused brain abscesses in this man?",
    reveal:
      "Cerebral toxoplasmosis in advanced, previously undiagnosed HIV. Toxoplasma gondii cysts lie dormant in the brain after an earlier, unnoticed infection; when CD4 T-cell immunity collapses they reactivate, forming multiple ring-enhancing lesions. Test for HIV, start pyrimethamine, sulfadiazine and folinic acid, and expect improvement within about two weeks; if not, consider brain biopsy for lymphoma.",
  },
  summary: {
    beginner:
      "Toxoplasmosis is an infection with a tiny parasite carried by cats and found in undercooked meat. Most healthy people never notice it, or have a mild flu-like illness with swollen glands. It matters in pregnancy, because it can harm the baby, and in people with a very weak immune system, in whom it can cause brain infection.",
    student:
      "Toxoplasma gondii is an intracellular protozoan; cats are the definitive host and shed oocysts in faeces. Humans are infected by ingesting tissue cysts in undercooked meat, oocysts from soil, cat litter or unwashed vegetables, or transplacentally. Immunocompetent: usually asymptomatic or a glandular-fever-like illness with cervical lymphadenopathy. Congenital: risk of transmission rises with gestation but severity falls; classic triad of chorioretinitis, hydrocephalus and intracranial calcification. Ocular: retinochoroiditis (reactivation or acquired). Immunocompromised (HIV with low CD4 count, transplant): reactivation as cerebral toxoplasmosis with multiple ring-enhancing lesions, often in the basal ganglia. Diagnosis: serology (IgM, IgG, avidity), PCR, imaging. Treatment of active disease: pyrimethamine plus sulfadiazine with folinic acid; spiramycin in early pregnancy; co-trimoxazole prophylaxis in advanced HIV.",
    advanced:
      "Latent bradyzoite cysts persist for life in brain and muscle, controlled by interferon-gamma from CD4 and CD8 T cells; reactivation reflects loss of that control rather than new infection. IgM can persist for months to years, so a positive IgM alone does not date infection; high IgG avidity excludes infection in the preceding few months, which is crucial in pregnancy.",
  },
  normal: {
    beginner: "Our immune cells usually keep this parasite asleep in the body for life after an infection.",
    student:
      "After acute infection, cell-mediated immunity (CD4 help, CD8 cytotoxicity, interferon-gamma activating macrophages) converts rapidly dividing tachyzoites into dormant bradyzoite cysts.",
    advanced: "The placenta and fetus lack this mature cell-mediated response, so primary maternal infection can cross and replicate unchecked.",
  },
  keyPoints: [
    "Transmission: undercooked meat, cat faeces, soil, unwashed produce, and transplacentally.",
    "Immunocompetent: usually silent or a mild illness with lymphadenopathy.",
    "Congenital triad: chorioretinitis, hydrocephalus, intracranial calcification.",
    "Advanced HIV: multiple ring-enhancing brain lesions; treat with pyrimethamine, sulfadiazine and folinic acid.",
    "Lack of response to treatment within about two weeks: consider primary CNS lymphoma.",
  ],
  mechanism: [
    {
      id: "ingestion",
      kind: "trigger",
      label: "Ingestion of tissue cysts or oocysts",
      why: {
        beginner: "Eating undercooked meat, or swallowing tiny eggs from cat faeces or soil.",
        student: "Cysts in undercooked pork, lamb or venison; oocysts from cat litter, gardening or unwashed vegetables; rarely via transplant or transfusion.",
      },
      claims: ["INF-TOX-010"],
    },
    {
      id: "tachyzoites",
      kind: "process",
      label: "Tachyzoites spread through blood and lymph",
      from: [{ id: "ingestion", verb: "release parasites that become", type: "causes" }],
      why: {
        beginner: "The parasite multiplies and travels around the body.",
        student: "Rapidly dividing tachyzoites invade any nucleated cell and disseminate, provoking lymph node reaction.",
      },
      claims: ["INF-TOX-010"],
    },
    {
      id: "acute",
      kind: "symptom",
      label: "Often silent, or fever, fatigue and lymphadenopathy",
      from: [{ id: "tachyzoites", verb: "in most people causes", type: "causes" }],
      why: "Most infections are asymptomatic; some have a self-limiting mononucleosis-like illness with painless cervical nodes.",
      claims: ["INF-TOX-010"],
    },
    {
      id: "latent",
      kind: "process",
      label: "Cell-mediated immunity forces cysts into latency",
      from: [{ id: "tachyzoites", verb: "T cells and interferon-gamma convert them to", type: "compensates" }],
      why: {
        beginner: "The immune system puts the parasite to sleep in the brain and muscles.",
        student: "Bradyzoite cysts persist for life in brain, retina and muscle; IgG remains positive.",
      },
      claims: ["INF-TOX-010"],
    },
    {
      id: "placenta",
      kind: "complication",
      label: "Primary infection in pregnancy crosses the placenta",
      from: [{ id: "tachyzoites", verb: "in a pregnant woman without immunity can cause", type: "risk" }],
      predict: "Infection late in pregnancy is more often transmitted. Why might the baby be less severely affected?",
      why: {
        beginner: "If a woman catches it for the first time while pregnant, it can reach the baby.",
        student: "Transmission rises with gestation as the placenta grows, but early infection, when organs are forming, causes more severe disease: chorioretinitis, hydrocephalus, intracranial calcification, seizures.",
      },
      claims: ["INF-TOX-010"],
    },
    {
      id: "reactivation",
      kind: "process",
      label: "Loss of CD4 immunity allows cysts to reactivate",
      from: [{ id: "latent", verb: "when immunity fails, leads to", type: "causes" }],
      why: "In advanced HIV, after transplantation or on heavy immunosuppression, bradyzoites revert to tachyzoites and cause necrotising encephalitis or retinochoroiditis.",
      claims: ["INF-TOX-010"],
    },
    {
      id: "focal",
      kind: "sign",
      label: "Headache, fever, confusion, focal deficits, seizures; retinochoroiditis",
      from: [{ id: "reactivation", verb: "presents as", type: "causes" }],
      why: "Space-occupying abscesses cause focal signs and raised pressure; ocular disease causes floaters and blurred vision with a 'headlight in the fog' lesion.",
      claims: ["INF-TOX-010"],
    },
    {
      id: "imaging",
      kind: "lab",
      label: "Multiple ring-enhancing lesions; positive IgG serology",
      from: [{ id: "reactivation", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Brain scans show several round lesions; blood tests show past infection.",
        student: "Multiple ring-enhancing lesions at the grey-white junction and basal ganglia with oedema; IgG positive (negative IgG makes toxoplasmosis unlikely); a single lesion raises suspicion of lymphoma.",
      },
      claims: ["INF-TOX-010", "INF-TOX-020"],
    },
  ],
  mindMap: [
    { label: "Transmission", items: ["Undercooked meat", "Cat faeces and litter", "Soil and unwashed produce", "Transplacental", "Transplant"] },
    { label: "Syndromes", items: ["Acute lymphadenopathy", "Congenital", "Ocular retinochoroiditis", "Cerebral (immunocompromised)"] },
    { label: "Congenital triad", items: ["Chorioretinitis", "Hydrocephalus", "Intracranial calcification"] },
    { label: "Tests", items: ["IgG and IgM serology", "IgG avidity", "PCR (amniotic fluid, CSF, blood)", "MRI or CT brain", "Fundoscopy"] },
    { label: "Treatment", items: ["Pyrimethamine", "Sulfadiazine", "Folinic acid", "Spiramycin in early pregnancy", "Co-trimoxazole prophylaxis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painless swollen neck glands, tiredness, mild fever", node: "acute", presents: ["lymphadenopathy", "fatigue", "fever"], claims: ["INF-TOX-010"] },
      { text: "Headache, confusion and fever in an immunocompromised person", node: "focal", presents: ["headache", "confusion-acute-and-chronic"] },
      { text: "Floaters and blurred vision", node: "focal", presents: ["flashes-and-floaters-in-visual-fields", "vision-change-loss-acute-and-gradual"] },
    ],
    signs: [
      { text: "Focal weakness or seizures", node: "focal", presents: ["limb-weakness", "fits-seizures"] },
      { text: "Focal retinochoroiditis on fundoscopy", node: "focal" },
      { text: "Newborn with hydrocephalus, chorioretinitis or seizures", node: "placenta", presents: ["congenital-abnormalities"] },
    ],
    labs: [
      { text: "Multiple ring-enhancing brain lesions with positive Toxoplasma IgG", node: "imaging" },
      { text: "Low CD4 count in HIV", node: "reactivation" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Toxoplasma serology: IgG and IgM, with IgG avidity in pregnancy",
        shows: {
          beginner: "Whether and roughly when the person was infected.",
          student: "IgM suggests recent infection but can persist; high avidity IgG excludes recent infection; negative IgG argues against reactivation disease.",
        },
        node: "imaging",
        claims: ["INF-TOX-020"],
      },
      { test: "HIV test and CD4 count in anyone with suspected cerebral toxoplasmosis", shows: "Identifies the cause of immunosuppression.", node: "reactivation", claims: ["INF-TOX-020"] },
    ],
    confirmatory: [
      { test: "MRI (or contrast CT) brain", shows: "Multiple ring-enhancing lesions with oedema.", node: "imaging", claims: ["INF-TOX-020"] },
      { test: "PCR on amniotic fluid (pregnancy), CSF or aqueous humour; fundoscopy", shows: "Fetal infection; ocular disease.", node: "placenta", claims: ["INF-TOX-020"] },
    ],
    definitive: [
      { test: "Brain biopsy if no clinical and radiological response to empirical treatment", shows: "Distinguishes toxoplasmosis from primary CNS lymphoma or other causes.", node: "imaging", claims: ["INF-TOX-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Cerebral toxoplasmosis: start empirical treatment on clinical and imaging grounds; manage raised intracranial pressure and seizures; steroids only for significant mass effect", claims: ["INF-TOX-020"] },
    ],
    firstLine: [
      { action: "Pyrimethamine plus sulfadiazine with folinic acid to protect the bone marrow (alternatives such as clindamycin or co-trimoxazole if sulfonamide allergy), with specialist advice", claims: ["INF-TOX-020"] },
      { action: "Immunocompetent with mild lymphadenopathy: usually no treatment; reassure", claims: ["INF-TOX-020"] },
    ],
    definitive: [
      { action: "Advanced HIV: start antiretroviral therapy (timing per HIV team) and continue maintenance therapy until immune recovery; co-trimoxazole prophylaxis for seropositive patients with a low CD4 count", claims: ["INF-TOX-020"] },
      { action: "Pregnancy: specialist fetal medicine care; spiramycin to reduce transmission if fetal infection not shown, pyrimethamine-sulfadiazine if it is; ophthalmology for ocular disease", claims: ["INF-TOX-020"] },
    ],
    escalation: [
      { action: "No improvement within about two weeks: reimage and consider brain biopsy for lymphoma; neurosurgical input for mass effect", claims: ["INF-TOX-020"] },
      { action: "Prevention advice in pregnancy and immunosuppression: cook meat thoroughly, wash produce, wear gloves for gardening, avoid emptying cat litter", claims: ["INF-TOX-020"] },
    ],
  },
  reasoning: [
    { answer: "Cell-mediated immunity keeps Toxoplasma latent as tissue cysts after a usually silent infection." },
    { answer: "Primary infection in a non-immune pregnant woman, or loss of CD4 immunity, lets tachyzoites multiply." },
    { answer: "Fetal brain and eye damage, or necrotising brain abscesses and retinochoroiditis." },
    { answer: "Lymphadenopathy, congenital triad, floaters and blurred vision, or fever, headache and focal signs in immunosuppression." },
    { answer: "Primary CNS lymphoma, cryptococcal or TB disease, PML, bacterial abscess; glandular fever, CMV and lymphoma for lymphadenopathy." },
    { answer: "Reduced consciousness, mass effect, seizures, threatened vision, infection in pregnancy." },
    { answer: "Treat active disease with antiparasitic combination, restore immunity, protect the fetus, prevent reactivation." },
    { answer: "Immune status, pregnancy and gestation, sulfonamide allergy, and response to empirical treatment." },
  ],
  twist: {
    change: "The man's scan shows a single, periventricular enhancing lesion, and his Toxoplasma IgG is negative.",
    consequence: "A single lesion with negative serology makes toxoplasmosis much less likely; primary CNS lymphoma (associated with Epstein-Barr virus) moves up the differential and early biopsy or CSF EBV PCR is more appropriate than empirical toxoplasmosis treatment alone.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why cerebral toxoplasmosis in advanced HIV is usually a reactivation rather than a new infection.",
      prompt: "What happens to the parasite after the first infection, and what keeps it in check?",
      keyPoints: ["Earlier infection often silent", "Bradyzoite cysts persist in brain", "Controlled by CD4-dependent interferon-gamma", "CD4 loss lets cysts revert to tachyzoites", "IgG positive reflects past infection"],
      model: "After the first, often unnoticed infection, the parasite persists for life as bradyzoite cysts in the brain, held in check by CD4-dependent cell-mediated immunity. When CD4 counts fall, this control fails and cysts revert to tachyzoites, forming necrotising lesions. Positive IgG reflects that earlier infection.",
      rule: "Latent cysts wake when CD4s fall.",
    },
    q2: {
      kind: "recognition",
      stem: "A baby is born with hydrocephalus, chorioretinitis and scattered intracranial calcifications. The mother had a flu-like illness with swollen neck glands early in pregnancy.",
      prompt: "Which congenital infection is most likely?",
      keyPoints: ["Classic triad", "Maternal lymphadenopathy illness", "Congenital toxoplasmosis", "Confirm with infant serology or PCR"],
      model: "Congenital toxoplasmosis: the triad of hydrocephalus, chorioretinitis and diffuse intracranial calcification after maternal primary infection in pregnancy.",
      answerLabel: "Congenital toxoplasmosis",
      rule: "Hydrocephalus, chorioretinitis, calcification: toxoplasma.",
    },
    q3: {
      kind: "management",
      stem: "A man with advanced HIV has multiple ring-enhancing basal ganglia lesions and positive Toxoplasma IgG.",
      lead: "What is the most appropriate initial treatment?",
      options: [
        { text: "Pyrimethamine, sulfadiazine and folinic acid", why: "Correct. Standard empirical treatment for cerebral toxoplasmosis." },
        { text: "Immediate brain biopsy before any treatment", why: "Biopsy is reserved for failure to respond or atypical features.", errorType: "sequencing" },
        { text: "Amphotericin and flucytosine", why: "Treatment for cryptococcal meningitis.", errorType: "discrimination" },
        { text: "High-dose aciclovir", why: "For herpes encephalitis.", errorType: "discrimination" },
        { text: "Pyrimethamine alone", why: "Combination therapy with folinic acid is needed.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Treat empirically and expect clinical and radiological improvement within about two weeks.",
      rule: "Ring lesions plus IgG in HIV: pyrimethamine-sulfadiazine.",
    },
    q4: {
      kind: "discrimination",
      stem: "In a person with advanced HIV and a brain lesion, which feature favours primary CNS lymphoma over toxoplasmosis?",
      lead: "Choose one.",
      options: [
        { text: "A single periventricular lesion with EBV DNA in the CSF", why: "Correct. Lymphoma is often solitary and EBV-associated." },
        { text: "Multiple lesions in the basal ganglia", why: "Typical of toxoplasmosis.", errorType: "discrimination" },
        { text: "Positive Toxoplasma IgG", why: "Supports toxoplasmosis.", errorType: "reading" },
        { text: "Improvement after two weeks of anti-toxoplasma treatment", why: "Supports toxoplasmosis.", errorType: "application" },
        { text: "Ring enhancement", why: "Seen in both.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Solitary lesion, EBV PCR positive and failure to respond suggest lymphoma.",
      rule: "One lesion plus EBV: think lymphoma.",
    },
    q5: {
      kind: "management",
      stem: "Why is folinic acid given with pyrimethamine?",
      lead: "Choose one.",
      options: [
        { text: "To prevent bone marrow suppression from folate antagonism", why: "Correct. Folinic acid bypasses dihydrofolate reductase in human cells; the parasite cannot use it." },
        { text: "To increase pyrimethamine absorption", why: "Not its role.", errorType: "mechanism" },
        { text: "To kill bradyzoite cysts", why: "No drug reliably eradicates cysts.", errorType: "knowledge" },
        { text: "To treat associated megaloblastic anaemia of HIV", why: "Given prophylactically against drug toxicity.", errorType: "reading" },
        { text: "Folic acid would work equally well", why: "Folic acid needs dihydrofolate reductase and can reduce antiparasitic effect; folinic acid is used.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Pyrimethamine inhibits dihydrofolate reductase; folinic acid rescues human cells.",
      rule: "Pyrimethamine needs folinic, not folic, acid.",
      safetyCritical: true,
    },
  },
  levels: {
    "Ingestion of tissue cysts or oocysts": { beginner: "Swallowing the parasite" },
    "Tachyzoites spread through blood and lymph": { beginner: "The parasite spreads" },
    "Often silent, or fever, fatigue and lymphadenopathy": { beginner: "Usually no symptoms, or swollen glands" },
    "Cell-mediated immunity forces cysts into latency": { beginner: "Immunity puts it to sleep" },
    "Primary infection in pregnancy crosses the placenta": { beginner: "It can reach the unborn baby" },
    "Loss of CD4 immunity allows cysts to reactivate": { beginner: "Weak immunity wakes it up" },
    "Headache, fever, confusion, focal deficits, seizures; retinochoroiditis": { beginner: "Brain and eye symptoms" },
    "Multiple ring-enhancing lesions; positive IgG serology": { beginner: "Scan shows round lesions" },
  },
  enquiry: {
    opening: "Some countries screen every pregnant woman for toxoplasmosis; the UK does not.",
    questions: [
      {
        question: "Why does the UK not offer routine antenatal screening for toxoplasmosis?",
        status: "debated",
        answer: {
          beginner: "Infection in pregnancy is uncommon in the UK, the tests can mislead, and it is not clear that treatment in pregnancy prevents harm to the baby.",
          student: "UK screening reviews have judged that low incidence, false-positive IgM results causing anxiety and invasive testing, and uncertain evidence that prenatal treatment reduces fetal damage do not justify screening. Prevention advice is given instead.",
          advanced: "Observational cohorts from screening countries suggest earlier treatment may reduce transmission and severe outcomes, but randomised evidence is limited and confounded by gestation at infection. The balance depends on local seroprevalence and incidence.",
        },
        discriminate: "A randomised or well-controlled comparison of screening with prompt treatment against prevention advice alone, measuring childhood neurological and visual outcomes.",
        limits: "Congenital infection is uncommon, outcomes take years to measure, and screening programmes differ widely.",
        claims: ["INF-TOX-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-TOX-010", text: "Life cycle and transmission of Toxoplasma gondii; tachyzoites and bradyzoite cysts; cell-mediated control and latency; acute illness with lymphadenopathy; congenital infection with transmission rising and severity falling with gestation; congenital triad; ocular retinochoroiditis; reactivation in CD4 deficiency; ring-enhancing lesions and distinction from primary CNS lymphoma; IgM persistence and IgG avidity; debate on antenatal screening. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-TOX-020", text: "IgG, IgM and avidity serology; HIV test and CD4 count; MRI or contrast CT; PCR on amniotic fluid, CSF or aqueous humour; fundoscopy; brain biopsy on failure to respond; empirical pyrimethamine, sulfadiazine and folinic acid with alternatives in sulfonamide allergy; no treatment for mild immunocompetent disease; ART and maintenance therapy; co-trimoxazole prophylaxis in seropositive patients with low CD4; spiramycin or pyrimethamine-sulfadiazine in pregnancy with fetal medicine input; reassessment at about two weeks; prevention advice. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
