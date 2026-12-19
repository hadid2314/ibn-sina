import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Varicella zoster virus: chickenpox and shingles. Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const varicellaZosterVirus: TopicPage = {
  slug: "varicella-zoster-virus",
  vignette: {
    text:
      "A 71-year-old woman has had two days of burning pain in a band around the right side of her chest. This morning a rash appeared in the same band: clusters of small blisters on red skin, stopping sharply at the midline front and back. She is otherwise well. Her four-month-old grandson, whose mother has never had the childhood illness, is due to visit tomorrow.",
    question: "Where has the virus been since she was a child, why does the rash stop at the midline, and is the baby at risk?",
    reveal:
      "A reactivation of the virus that caused her childhood blistering rash, which has lain dormant in a sensory nerve ganglion. It travels down one sensory nerve, so pain and rash follow that nerve's strip of skin on one side. Starting an oral antiviral within 72 hours of the rash shortens the illness. The blisters are infectious to people who are not immune, who would develop the primary childhood illness, so the rash is kept covered and contact with the baby and his mother is avoided until the lesions have crusted.",
  },
  summary: {
    beginner:
      "Varicella zoster virus causes two illnesses. The first infection is chickenpox: fever and an itchy rash of blisters all over, usually in childhood. The virus then hides in nerve roots for life. Decades later it can wake and travel down one nerve, giving shingles: a painful band of blisters on one side of the body. Chickenpox is usually mild in children but can be serious in adults, pregnant women, newborn babies and people with weak immunity.",
    student:
      "Varicella zoster virus (VZV) is a herpesvirus. Primary infection (chickenpox): spread by respiratory droplets and vesicle fluid, incubation about 10 to 21 days, infectious from about 2 days before the rash until all lesions have crusted. Itchy lesions appear in crops (macule, papule, vesicle, crust) at different stages, centred on the trunk. Complications: bacterial skin infection (group A streptococcus), pneumonitis, cerebellar ataxia, encephalitis; in pregnancy maternal pneumonitis, fetal varicella syndrome and neonatal varicella. Treat healthy children symptomatically; give aciclovir to adults presenting within 24 hours of the rash and to immunocompromised, pregnant or severely ill patients. Reactivation (shingles): dermatomal pain then unilateral vesicles; oral antiviral within 72 hours; complications include post-herpetic neuralgia, herpes zoster ophthalmicus and Ramsay Hunt syndrome. Vaccines exist for both varicella and shingles.",
    advanced:
      "Control of latent VZV depends on cell-mediated immunity, not antibody, which is why zoster rises with age and T-cell immunosuppression although IgG persists. Zoster in a young adult, or multidermatomal or disseminated zoster, should prompt an HIV test. Pain may precede the rash by days and mimic cardiac, pleural or abdominal disease. Antivirals shorten acute zoster; their effect on preventing post-herpetic neuralgia is uncertain, whereas vaccination prevents both.",
  },
  normal: {
    beginner: "Each sensory nerve carries feeling from one strip of skin on one side of the body. The nerve cell bodies sit in small clusters beside the spine. The immune system's T cells patrol to keep dormant viruses asleep.",
    student:
      "A dermatome is the area of skin supplied by one spinal nerve; cell bodies lie in the dorsal root ganglion (or a cranial nerve sensory ganglion). Cell-mediated immunity keeps latent herpesviruses suppressed.",
    advanced: "VZV-specific T-cell responses decline with age and are periodically boosted by subclinical reactivation and, possibly, by re-exposure.",
  },
  keyPoints: [
    "Chickenpox: lesions at different stages in crops; infectious until all have crusted.",
    "Shingles: unilateral dermatomal pain and vesicles that do not cross the midline.",
    "Antivirals work only if started early: within 24 hours of the rash in chickenpox, within 72 hours in shingles.",
    "Exposure in pregnancy, the newborn or immunosuppression: check immunity urgently and seek advice on prophylaxis.",
    "Vesicles on the tip of the nose (Hutchinson sign) or a red eye: same-day ophthalmology.",
  ],
  mechanism: [
    {
      id: "exposure",
      kind: "trigger",
      label: "Non-immune person inhales virus from chickenpox or shingles lesions",
      why: {
        beginner: "The virus spreads very easily through the air and from blister fluid to anyone who has not had it or been vaccinated.",
        student: "Highly contagious by droplets and vesicle fluid; household attack rates in susceptible contacts are very high. Contact with shingles causes chickenpox, never shingles.",
      },
      claims: ["INF-VZV-010"],
    },
    {
      id: "viraemia",
      kind: "process",
      label: "Replication in lymphoid tissue, then viraemia to the skin",
      from: [{ id: "exposure", verb: "is followed over 10 to 21 days by", type: "causes" }],
      why: {
        beginner: "For two to three weeks the virus multiplies silently, then spreads in the blood to the skin.",
        student: "Infected T cells carry virus to skin; successive waves explain crops of lesions. The person is infectious from about 2 days before the rash.",
      },
      claims: ["INF-VZV-010"],
    },
    {
      id: "chickenpox",
      kind: "symptom",
      label: "Fever and itchy vesicular rash in crops (chickenpox)",
      from: [{ id: "viraemia", verb: "infects epidermal cells, causing", type: "causes" }],
      why: {
        beginner: "Spots turn into itchy blisters and then scabs. New spots keep coming for a few days, so spots, blisters and scabs are seen together.",
        student: "Centripetal distribution (trunk, face, scalp, mucosae); lesions at all stages together. Diagnosis is clinical.",
      },
      claims: ["INF-VZV-010"],
    },
    {
      id: "severe",
      kind: "complication",
      label: "Bacterial superinfection, pneumonitis, encephalitis, fetal and neonatal disease",
      from: [{ id: "viraemia", verb: "in adults, pregnancy, neonates and immunosuppression risks", type: "risk" }],
      why: {
        beginner: "Scratched blisters can become infected with bacteria. In adults and people with weak immunity the virus can attack the lungs or brain, and in pregnancy it can harm the baby.",
        student: "Group A streptococcal cellulitis and necrotising fasciitis (non-steroidal anti-inflammatory drugs are avoided); pneumonitis especially in adults, smokers and pregnancy; fetal varicella syndrome after infection in the first half of pregnancy; severe neonatal varicella if the mother's rash appears around delivery.",
      },
      claims: ["INF-VZV-010"],
    },
    {
      id: "latency",
      kind: "process",
      label: "Latent virus in dorsal root and cranial nerve ganglia",
      from: [{ id: "chickenpox", verb: "resolves, but virus ascends sensory nerves to become", type: "causes" }],
      why: {
        beginner: "The rash clears but the virus stays asleep for life in nerve roots near the spine and in the head.",
        student: "Lifelong latency in sensory ganglia, held in check by VZV-specific T cells.",
      },
      claims: ["INF-VZV-010"],
    },
    {
      id: "igg",
      kind: "lab",
      label: "VZV IgG positive; PCR of vesicle fluid detects virus",
      from: [{ id: "latency", verb: "leaves lasting antibody, shown by", type: "reveals" }],
      why: "IgG shows past infection or vaccination and is the test used after exposure in pregnancy or immunosuppression when the history is uncertain. Vesicle swab PCR confirms atypical rashes.",
      claims: ["INF-VZV-020"],
    },
    {
      id: "reactivation",
      kind: "process",
      label: "Cell-mediated immunity wanes: virus reactivates in one ganglion",
      from: [{ id: "latency", verb: "years later, with age or immunosuppression, leads to", type: "causes" }],
      predict: "The virus travels down the axons of a single sensory ganglion. What shape will the rash take, and what will the patient feel before it appears?",
      why: {
        beginner: "As immunity weakens with age or illness, the virus wakes in one nerve root and travels down that nerve to the skin.",
        student: "Risk rises with age, HIV, haematological malignancy, transplantation and immunosuppressive drugs. Ganglionitis and neuritis cause pain before the rash.",
      },
      claims: ["INF-VZV-010"],
    },
    {
      id: "shingles",
      kind: "sign",
      label: "Dermatomal pain, then unilateral vesicles that stop at the midline (shingles)",
      from: [{ id: "reactivation", verb: "spreads along one sensory nerve, producing", type: "causes" }],
      why: {
        beginner: "Burning pain in a band on one side, then blisters in the same band.",
        student: "Thoracic dermatomes and the ophthalmic division of the trigeminal nerve are most often affected. A few scattered lesions outside the dermatome can occur; many suggest dissemination.",
      },
      claims: ["INF-VZV-010"],
    },
    {
      id: "phn",
      kind: "complication",
      label: "Post-herpetic neuralgia, eye involvement, Ramsay Hunt syndrome",
      from: [{ id: "reactivation", verb: "damages nerve and nearby structures, risking", type: "risk" }],
      why: "Neuropathic pain persisting for months after the rash heals, commoner with age; keratitis and uveitis in ophthalmic zoster; facial palsy with ear vesicles when the geniculate ganglion is involved.",
      claims: ["INF-VZV-010"],
    },
  ],
  mindMap: [
    { label: "Chickenpox", items: ["Fever", "Itchy crops", "All stages together", "Trunk and face", "Infectious until crusted"] },
    { label: "Higher risk", items: ["Adults", "Pregnancy", "Neonates", "Immunosuppression", "Systemic corticosteroids", "Smokers (pneumonitis)"] },
    { label: "Shingles", items: ["Prodromal pain", "One dermatome", "Does not cross midline", "Thoracic commonest", "Ophthalmic: Hutchinson sign", "Ear vesicles with facial palsy"] },
    { label: "Complications", items: ["Bacterial skin infection", "Pneumonitis", "Cerebellar ataxia", "Encephalitis", "Fetal varicella syndrome", "Post-herpetic neuralgia"] },
    { label: "Management", items: ["Symptomatic care", "Aciclovir", "Avoid NSAIDs in chickenpox", "Post-exposure prophylaxis", "Varicella vaccine", "Shingles vaccine"] },
  ],
  presentation: {
    symptoms: [
      { text: "Child with fever and an intensely itchy blistering rash", node: "chickenpox", presents: ["skin-rash-acute-and-chronic", "fever", "pruritus"], claims: ["INF-VZV-010"] },
      { text: "Burning or stabbing pain in a band on one side, before any rash", node: "shingles", presents: ["chest-pain", "pain-management-acute-and-chronic"] },
      { text: "Painful eye, forehead rash or blurred vision", node: "phn", presents: ["eye-pain-discomfort", "red-eye"] },
      { text: "Ear pain with facial weakness", node: "phn", presents: ["painful-ear", "facial-weakness"] },
      { text: "Breathlessness and cough in an adult with chickenpox", node: "severe", presents: ["breathlessness"] },
      { text: "Pain continuing long after the rash has healed", node: "phn" },
    ],
    signs: [
      { text: "Macules, papules, vesicles and crusts present together, densest on the trunk", node: "chickenpox" },
      { text: "Grouped vesicles on an erythematous base in one dermatome", node: "shingles" },
      { text: "Vesicles on the tip or side of the nose (Hutchinson sign)", node: "phn" },
      { text: "Spreading redness, severe pain or systemic toxicity around lesions: bacterial infection", node: "severe" },
    ],
    labs: [
      { text: "Usually none needed; PCR of vesicle fluid if the rash is atypical", node: "igg", claims: ["INF-VZV-020"] },
      { text: "VZV IgG to establish immunity after exposure", node: "igg", claims: ["INF-VZV-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis from the history and the rash",
        shows: {
          beginner: "The look of the rash is usually enough.",
          student: "Crops at different stages (chickenpox) or a unilateral dermatomal eruption (shingles). Ask about immunosuppression, pregnancy and vulnerable contacts.",
        },
        node: "chickenpox",
        claims: ["INF-VZV-001", "INF-VZV-002"],
      },
    ],
    confirmatory: [
      {
        test: "Viral PCR on a swab of vesicle fluid",
        shows: "Confirms VZV and separates it from herpes simplex when the appearance is atypical or the patient is immunocompromised.",
        node: "igg",
        claims: ["INF-VZV-020"],
      },
      {
        test: "VZV IgG in an exposed pregnant woman or immunocompromised person without a clear history of chickenpox or vaccination",
        shows: "Positive IgG means immune and no prophylaxis is needed; negative means susceptible.",
        node: "igg",
        claims: ["INF-VZV-020"],
      },
    ],
    definitive: [
      {
        test: "Chest X-ray and oxygen saturation if respiratory symptoms; lumbar puncture with CSF PCR if encephalitis is suspected",
        shows: "Diffuse nodular shadowing in pneumonitis; VZV DNA in CSF.",
        node: "severe",
        claims: ["INF-VZV-020"],
      },
      {
        test: "HIV test in zoster that is recurrent, multidermatomal, disseminated or in a young adult without another explanation",
        shows: "Zoster can be the first sign of impaired cell-mediated immunity.",
        node: "reactivation",
        claims: ["INF-VZV-020"],
      },
    ],
  },
  management: {
    immediate: [
      { action: "Admit and give intravenous aciclovir for severe or complicated disease: pneumonitis, encephalitis, disseminated infection, or chickenpox or widespread zoster in an immunocompromised patient", claims: ["INF-VZV-001", "INF-VZV-002", "INF-VZV-020"] },
      { action: "Ophthalmic zoster with eye symptoms or Hutchinson sign: same-day ophthalmology assessment", claims: ["INF-VZV-002", "INF-VZV-020"] },
    ],
    firstLine: [
      { action: "Chickenpox in a healthy child: fluids, paracetamol, calamine lotion or chlorphenamine for itch (avoid chlorphenamine under 1 year), short nails; avoid non-steroidal anti-inflammatory drugs and aspirin; keep away from school and from vulnerable people until all lesions have crusted", claims: ["INF-VZV-001", "INF-VZV-020"] },
      { action: "Chickenpox in an immunocompetent adult or adolescent (14 years or older) presenting within 24 hours of the rash: consider oral aciclovir, particularly if severe or at risk of complications", claims: ["INF-VZV-001"] },
      { action: "Shingles: oral aciclovir, valaciclovir or famciclovir started within 72 hours of the rash, particularly if over 50, immunocompromised, non-truncal or with moderate to severe pain or rash; analgesia; cover the rash and avoid contact with non-immune pregnant women, neonates and immunocompromised people until crusted", claims: ["INF-VZV-002", "INF-VZV-020"] },
    ],
    definitive: [
      { action: "Post-herpetic neuralgia: neuropathic analgesia such as amitriptyline, duloxetine, gabapentin or pregabalin, with topical options for localised pain", claims: ["INF-VZV-020"] },
      { action: "Prevention: varicella vaccine (a live vaccine, in the UK childhood programme since January 2026 and also offered to non-immune healthcare workers and close contacts of immunocompromised people) and shingles vaccine from age 60 until the 80th birthday, and for immunocompromised people over 50 with no upper age limit", claims: ["INF-VZV-001", "INF-VZV-002", "INF-VZV-020"] },
    ],
    escalation: [
      { action: "Significant exposure in a non-immune pregnant woman, a neonate or an immunocompromised person: urgent advice on post-exposure prophylaxis (oral antiviral, or varicella zoster immunoglobulin where that is unsuitable)", claims: ["INF-VZV-001", "INF-VZV-020"] },
      { action: "Chickenpox in pregnancy: oral aciclovir if presenting within 24 hours of the rash, specialist obstetric and fetal medicine advice, and urgent hospital assessment for chest or neurological symptoms", claims: ["INF-VZV-001", "INF-VZV-020"] },
      { action: "Maternal rash around the time of delivery: neonatal team involvement for prophylaxis and treatment of the baby", claims: ["INF-VZV-001", "INF-VZV-020"] },
    ],
  },
  reasoning: [
    { answer: "Each sensory ganglion supplies one dermatome on one side; T-cell immunity keeps latent herpesviruses suppressed." },
    { answer: "Primary infection spreads by blood to the skin as chickenpox, then the virus becomes latent in sensory ganglia and reactivates in one of them when cell-mediated immunity falls." },
    { answer: "Primary infection can cause bacterial skin sepsis, pneumonitis, encephalitis and fetal or neonatal disease; reactivation damages the nerve, the eye or the facial nerve and can leave chronic pain." },
    { answer: "Chickenpox: fever and itchy crops of vesicles at mixed stages. Shingles: one-sided dermatomal pain followed by grouped vesicles that stop at the midline." },
    { answer: "Chickenpox: hand, foot and mouth disease, impetigo, insect bites, scabies, eczema herpeticum, mpox. Shingles: herpes simplex, contact dermatitis, cellulitis; before the rash, cardiac, pleural, biliary or renal pain." },
    { answer: "Breathlessness, confusion or ataxia, bleeding lesions, spreading painful redness, eye involvement, and any chickenpox in pregnancy, a neonate or immunosuppression." },
    { answer: "Most children need comfort only. Antivirals are given early to those at risk of severe disease or prolonged pain; exposed susceptible high-risk contacts are identified and protected." },
    { answer: "Time since rash onset, age, pregnancy, immune status, site of zoster (eye, ear) and who the patient lives or works with." },
  ],
  twist: {
    change: "Her daughter-in-law, who is 14 weeks pregnant and cannot recall having the childhood illness, hugged her before the rash was covered.",
    consequence: "Exposed thoracic shingles that was not covered can count as a significant exposure. The pregnant woman needs an urgent VZV IgG test (often possible on her stored booking blood); if she is not immune she is offered post-exposure prophylaxis and told to report any rash at once.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why shingles produces a unilateral band of vesicles, whereas chickenpox produces a generalised rash.",
      prompt: "How does the virus reach the skin in each?",
      keyPoints: ["Chickenpox: viraemia seeds skin everywhere", "Virus becomes latent in sensory ganglia", "Reactivation in one ganglion when T-cell immunity falls", "Spread along that ganglion's sensory axons to one dermatome"],
      model: "In primary infection the virus reaches the skin through the bloodstream, so lesions are scattered over the whole body in crops. It then lies latent in sensory ganglia. When cell-mediated immunity falls, it reactivates in a single ganglion and travels down the axons of that ganglion's sensory nerve, so the pain and rash are confined to one dermatome on one side and stop at the midline.",
      rule: "Blood spread is everywhere; nerve spread is one strip.",
    },
    q2: {
      kind: "recognition",
      stem: "A 68-year-old man has a painful vesicular rash on the left forehead and upper eyelid with vesicles on the tip of his nose. His left eye is red.",
      prompt: "What is the diagnosis and what is needed today?",
      keyPoints: ["Ophthalmic division of the trigeminal nerve", "Hutchinson sign: nasociliary branch", "Risk of keratitis and uveitis", "Oral antiviral and same-day ophthalmology"],
      model: "Herpes zoster ophthalmicus. Nasal tip vesicles mean the nasociliary branch, which also supplies the cornea, is involved. Start an oral antiviral and arrange same-day ophthalmology review.",
      answerLabel: "Herpes zoster ophthalmicus",
      rule: "Nose-tip vesicles: the eye is at risk.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman who is 16 weeks pregnant spent an afternoon indoors yesterday with her nephew, who developed chickenpox this morning. She does not know whether she has had chickenpox. She is well.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent blood test for VZV IgG", why: "Correct. Most adults raised in the UK are immune; the result decides whether prophylaxis is needed." },
        { text: "Reassure; no action unless a rash appears", why: "If she is susceptible the chance to prevent or lessen infection would be missed.", errorType: "sequencing" },
        { text: "Give varicella vaccine now", why: "A live vaccine, contraindicated in pregnancy.", errorType: "knowledge" },
        { text: "Viral PCR of a throat swab", why: "She has no lesions and the question is immunity, not current infection.", errorType: "application" },
        { text: "Arrange a detailed fetal ultrasound this week", why: "Fetal assessment is relevant only if she develops infection, and not this early after exposure.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Uncertain history plus significant exposure in pregnancy: check immunity urgently, then prophylaxis if non-immune.",
      rule: "Exposed and pregnant: check IgG first.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A healthy 5-year-old has had chickenpox for two days. He is drinking well, has a low-grade fever and is very itchy.",
      lead: "Which advice is most appropriate?",
      options: [
        { text: "Paracetamol, fluids and measures for itch; stay off school until all lesions have crusted", why: "Correct. Uncomplicated chickenpox in a healthy child is managed symptomatically." },
        { text: "Oral aciclovir for 7 days", why: "Not routinely given to healthy children; benefit is small and it must be started very early.", errorType: "application" },
        { text: "Ibuprofen for fever and discomfort", why: "Non-steroidal anti-inflammatory drugs are avoided in chickenpox because of an association with severe skin and soft tissue infection.", errorType: "knowledge" },
        { text: "Oral flucloxacillin to prevent skin infection", why: "Antibiotics are given for bacterial superinfection, not to prevent it.", errorType: "sequencing" },
        { text: "Return to school once the fever has settled", why: "He is infectious until every lesion has crusted.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Supportive care, avoidance of NSAIDs and aspirin, exclusion until crusted, and safety-netting for complications.",
      rule: "Healthy child: comfort, no NSAIDs, home until crusted.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 30-year-old woman has a cluster of painful vesicles on the right buttock. This is the fourth episode at the same site in two years; each heals within a week.",
      lead: "Which diagnosis is most likely?",
      options: [
        { text: "Recurrent herpes simplex", why: "Correct. Repeated short-lived episodes at the same site in a young adult are typical of herpes simplex; a swab for PCR confirms." },
        { text: "Shingles", why: "Recurrence is uncommon in an immunocompetent person and each attack tends to last longer and fill a dermatome.", errorType: "discrimination" },
        { text: "Chickenpox", why: "A generalised rash with fever, not a localised recurrent cluster.", errorType: "discrimination" },
        { text: "Impetigo", why: "Golden crusts, not recurrent grouped painful vesicles.", errorType: "reading" },
        { text: "Contact dermatitis", why: "Itchy and follows the shape of the contact, without stereotyped recurrences.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Zosteriform herpes simplex mimics shingles; frequent recurrence is the clue.",
      rule: "Shingles that keeps coming back is probably herpes simplex.",
    },
  },
  levels: {
    "Non-immune person inhales virus from chickenpox or shingles lesions": { beginner: "Catching the virus for the first time" },
    "Replication in lymphoid tissue, then viraemia to the skin": { beginner: "The virus multiplies, then spreads in the blood" },
    "Fever and itchy vesicular rash in crops (chickenpox)": { beginner: "Chickenpox: fever and itchy blisters" },
    "Bacterial superinfection, pneumonitis, encephalitis, fetal and neonatal disease": { beginner: "Skin infection, lung or brain illness, harm to a baby" },
    "Latent virus in dorsal root and cranial nerve ganglia": { beginner: "The virus sleeps in nerve roots" },
    "VZV IgG positive; PCR of vesicle fluid detects virus": { beginner: "A blood test shows immunity; a swab finds the virus" },
    "Cell-mediated immunity wanes: virus reactivates in one ganglion": { beginner: "Immunity weakens and the virus wakes" },
    "Dermatomal pain, then unilateral vesicles that stop at the midline (shingles)": { beginner: "Shingles: a painful band of blisters on one side" },
    "Post-herpetic neuralgia, eye involvement, Ramsay Hunt syndrome": { beginner: "Lasting nerve pain, eye damage or facial weakness" },
  },
  enquiry: {
    opening: "For years one argument against vaccinating all children against chickenpox was that it might cause more shingles in adults.",
    questions: [
      {
        question: "Does meeting children with chickenpox boost an adult's immunity and protect against shingles?",
        status: "debated",
        answer: {
          beginner: "The idea is that each time an adult meets the virus again, their defences get a top-up that keeps the sleeping virus quiet. There is some evidence for this, but the effect seems smaller and shorter than first thought.",
          student: "The exogenous boosting hypothesis proposes that re-exposure to circulating varicella boosts VZV-specific T-cell immunity, so removing chickenpox by childhood vaccination could temporarily raise shingles rates. Observational data suggest some boosting, but countries with long-standing childhood programmes have not seen the large rise that early models predicted.",
          advanced: "Zoster incidence was already rising before vaccination in several countries, which complicates before-and-after comparisons. Later estimates suggest boosting is partial and wanes within a few years, and adult zoster vaccination offsets any effect. Vaccinated children themselves appear to have lower rates of zoster than those who had natural infection.",
        },
        discriminate: "Do adults with frequent exposure to children with chickenpox have measurably lower shingles rates than matched adults without, and for how long after exposure?",
        limits: "Evidence is observational and model based; surveillance methods and background trends differ between countries.",
        claims: ["INF-VZV-010"],
      },
    ],
  },
  sources: [S.cksShingles, S.cksChickenpox, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-VZV-010", text: "VZV as a herpesvirus spread by droplets and vesicle fluid; incubation of about 10 to 21 days and infectivity from about 2 days before the rash until crusting; viraemic spread producing crops of lesions; latency in sensory ganglia controlled by cell-mediated immunity; reactivation along one dermatome; complications of chickenpox (bacterial superinfection, pneumonitis, encephalitis, cerebellar ataxia, fetal varicella syndrome, neonatal varicella) and of zoster (post-herpetic neuralgia, ophthalmic zoster, Ramsay Hunt syndrome); the exogenous boosting hypothesis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-VZV-001", text: "Chickenpox spreads by personal contact or droplets with an incubation of 1 to 3 weeks and is infectious from 24 hours before the rash until the vesicles have crusted, usually about 5 days after onset. Complications include bacterial skin infection, pneumonitis (more common in adults), severe maternal disease and fetal varicella syndrome, neonatal chickenpox, and disseminated disease in immunocompromise. UK childhood immunisation began in January 2026; chickenpox has been notifiable since April 2025. Laboratory tests are rarely needed. Admit with serious complications; seek immediate specialist advice for infection in pregnancy, neonates or immunocompromise. Consider antivirals for immunocompetent people aged 14 or over presenting within 24 hours of rash onset. Symptom care: paracetamol, calamine, chlorphenamine (avoid in pregnancy, breastfeeding and under 1 year).", source: "nice-cks-chickenpox", locator: "CKS Chickenpox: Summary", review: "unreviewed" },
    { id: "INF-VZV-002", text: "Post-herpetic neuralgia is pain persisting or appearing more than 90 days after rash onset. Shingles is diagnosed clinically: prodromal pain then a unilateral dermatomal vesicular rash, usually T1 to L2 in immunocompetent people. Admit or seek immediate specialist advice for severe immunocompromise, ophthalmic involvement, systemic illness, severe, widespread or multidermatomal rash, or an immunocompromised child. Offer oral antivirals where appropriate and manage pain; avoid contact with non-immune pregnant women, immunocompromised people and babies under 1 month; cover weeping lesions. Seek advice in pregnancy or breastfeeding, new vesicles after 7 days of antivirals, delayed healing, recurrence or poor pain control. UK shingles vaccination: aged 60 until the 80th birthday, and immunocompromised people over 50 with no upper age limit.", source: "nice-cks-shingles", locator: "CKS Shingles: Summary", review: "unreviewed" },
    { id: "INF-VZV-020", text: "Vesicle PCR for atypical rashes; VZV IgG after exposure in pregnancy or immunosuppression; chest X-ray, oximetry and CSF PCR in complications; HIV testing in unusual zoster; intravenous aciclovir; avoiding NSAIDs and aspirin; antiviral choice and 72-hour window with higher-risk groups; neuropathic analgesia for post-herpetic neuralgia; post-exposure prophylaxis; aciclovir in pregnancy and neonatal management. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
