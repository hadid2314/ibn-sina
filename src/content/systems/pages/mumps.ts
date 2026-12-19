import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Mumps: parotitis and its complications in adolescents and young adults.
 * Teaching draft, not clinically reviewed. Testing, exclusion and notification not yet checked against UK guidance.
 */
export const mumps: TopicPage = {
  slug: "mumps",
  vignette: {
    text:
      "A 20-year-old university student has had two days of fever, headache and earache, and it hurts to chew. This morning he woke with a swelling in front of and below his left ear that hides the angle of his jaw; the right side is now starting to swell too. Several people in his hall of residence have been unwell. He is not sure he had all his childhood vaccines. He asks whether it is true that this illness can affect fertility.",
    question: "Which gland is swollen, and what complication should he be told to look out for over the next week?",
    reveal:
      "Mumps. The parotid glands are inflamed, which lifts the ear lobe and obscures the angle of the jaw. About a week after the swelling, post-pubertal males may develop painful swelling of a testis (orchitis). It is usually one-sided, which only transiently lowers the sperm count. Treatment is rest, fluids and simple analgesia; he should stay away from others for 5 days after the swelling began, and the case is notified.",
  },
  summary: {
    beginner:
      "Mumps is a virus spread by coughs, sneezes and saliva. It makes the glands that produce saliva, just in front of the ears, swell and hurt, giving a hamster-like face. Most people get better in a week or two with rest and painkillers. In teenagers and adults it can inflame the testicles, and occasionally the lining of the brain or the pancreas. The MMR vaccine prevents most cases.",
    student:
      "Mumps is caused by a paramyxovirus spread by respiratory droplets and saliva. After an incubation period of about 2 to 3 weeks there is fever, malaise and painful parotid swelling, unilateral at first and bilateral in most. Up to a third of infections are asymptomatic. People are infectious from a few days before to about 5 days after the swelling appears. Complications: orchitis in post-pubertal males, aseptic meningitis, pancreatitis, oophoritis, sensorineural deafness (usually unilateral) and, rarely, encephalitis. Diagnosis is clinical with confirmation by oral fluid testing; it is a notifiable disease. Treatment is supportive. Prevention is two doses of the measles, mumps and rubella (MMR) vaccine.",
    advanced:
      "The mumps component of MMR is the least effective of the three, and vaccine-derived immunity wanes, so outbreaks occur among fully vaccinated young adults living in close contact, typically with milder disease and fewer complications. Serum amylase rises with parotitis alone (salivary isoenzyme), so it cannot be used to diagnose mumps pancreatitis; lipase is more specific. Orchitis causes some testicular atrophy in a substantial minority, but sterility is rare because involvement is usually unilateral and patchy.",
  },
  normal: {
    beginner: "The parotid glands sit in front of each ear and make saliva, which reaches the mouth through a small tube opening inside the cheek.",
    student:
      "The parotid is a serous salivary gland enclosed in a tight fascial capsule and drained by the parotid (Stensen) duct, which opens opposite the upper second molar. The facial nerve runs through it. The testis is likewise enclosed by an unyielding capsule, the tunica albuginea.",
    advanced: "Glands with tight capsules are painful when inflamed and vulnerable to pressure injury: swelling inside the tunica albuginea compresses seminiferous tubules and their blood supply.",
  },
  keyPoints: [
    "Painful parotid swelling that obscures the angle of the jaw, usually becoming bilateral.",
    "Incubation about 2 to 3 weeks; infectious from a few days before to 5 days after swelling.",
    "Orchitis in post-pubertal males about a week later; sterility is rare.",
    "Other complications: viral meningitis, pancreatitis, oophoritis, unilateral deafness.",
    "Clinical diagnosis, notifiable, confirmed by oral fluid test; supportive treatment.",
    "Vaccinated people can still get mumps, usually more mildly.",
  ],
  mechanism: [
    {
      id: "exposure",
      kind: "trigger",
      label: "Droplet or saliva exposure with absent or waned immunity",
      why: {
        beginner: "The virus passes between people who live or socialise closely. Vaccine protection is good but not perfect and fades a little with time.",
        student: "Spread is by respiratory droplets, saliva and contaminated objects. Outbreaks cluster in schools, universities and other close-contact settings, in unvaccinated people and in vaccinated people whose immunity has waned.",
      },
      claims: ["INF-MUM-010"],
    },
    {
      id: "viraemia",
      kind: "process",
      label: "Upper airway replication, then viraemia",
      from: [{ id: "exposure", verb: "leads over 2 to 3 weeks to", type: "causes" }],
      why: {
        beginner: "The virus multiplies in the nose and throat, then travels in the blood to glands and other organs.",
        student: "Replication in nasopharyngeal epithelium and regional nodes is followed by viraemia. The virus has a tropism for glandular tissue and the central nervous system.",
      },
      claims: ["INF-MUM-010"],
    },
    {
      id: "parotitis",
      kind: "sign",
      label: "Painful parotid swelling",
      from: [{ id: "viraemia", verb: "inflames the salivary glands, causing", type: "causes" }],
      why: {
        beginner: "The saliva glands swell inside a tight covering, so the face puffs out in front of the ears and it hurts to chew or eat sour food.",
        student: "Oedema and lymphocytic infiltration within the parotid capsule cause tender swelling that lifts the ear lobe and obscures the angle of the mandible. One side often swells before the other; submandibular glands may be involved.",
      },
      claims: ["INF-MUM-010"],
    },
    {
      id: "systemic",
      kind: "symptom",
      label: "Fever, headache, earache and malaise",
      from: [{ id: "viraemia", verb: "produces", type: "causes" }],
      why: {
        beginner: "The person feels feverish, tired and achy for a day or two before and during the swelling.",
        student: "A non-specific prodrome of low-grade fever, myalgia, headache and anorexia; earache and trismus reflect the parotid swelling.",
      },
      claims: ["INF-MUM-010"],
    },
    {
      id: "test",
      kind: "lab",
      label: "Mumps IgM or RNA in oral fluid; raised amylase",
      from: [{ id: "parotitis", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A gum swab confirms the virus. A blood enzyme made by the saliva glands is often raised.",
        student: "Oral fluid IgM or polymerase chain reaction confirms the diagnosis. Serum amylase is raised from the salivary gland, so on its own it does not indicate pancreatitis.",
      },
      claims: ["INF-MUM-010", "INF-MUM-020"],
    },
    {
      id: "orchitis",
      kind: "complication",
      label: "Orchitis in post-pubertal males",
      from: [{ id: "viraemia", verb: "seeds the testis, about a week later causing", type: "risk" }],
      predict: "The testis, like the parotid, sits inside a tight capsule. What will inflammation do to the tissue inside?",
      why: {
        beginner: "A testicle becomes swollen and very sore, usually on one side. It may shrink a little afterwards, but being unable to father children is rare.",
        student: "Affects roughly a quarter of post-pubertal males, typically 4 to 8 days after parotitis, with fever and a tender swollen testis; unilateral in most. Pressure within the tunica albuginea causes patchy atrophy; subfertility is uncommon and sterility rare.",
      },
      claims: ["INF-MUM-010"],
    },
    {
      id: "meningitis",
      kind: "complication",
      label: "Aseptic meningitis, rarely encephalitis",
      from: [{ id: "viraemia", verb: "crosses into the nervous system, causing", type: "risk" }],
      why: {
        beginner: "The virus can irritate the lining of the brain, giving headache and a stiff neck. This usually settles on its own.",
        student: "Viral meningitis with a lymphocytic cerebrospinal fluid is the commonest neurological complication and is usually benign. Encephalitis is rare but serious.",
      },
      claims: ["INF-MUM-010"],
    },
    {
      id: "other",
      kind: "complication",
      label: "Pancreatitis, oophoritis and sensorineural deafness",
      from: [{ id: "viraemia", verb: "can also involve other organs:", type: "risk" }],
      why: {
        beginner: "Less often it causes tummy pain from the pancreas, pelvic pain from an ovary, or hearing loss in one ear.",
        student: "Pancreatitis is usually mild. Oophoritis causes lower abdominal pain and does not usually affect fertility. Deafness is typically unilateral and may be permanent. Infection in early pregnancy has been linked to miscarriage but not to a malformation syndrome.",
      },
      claims: ["INF-MUM-010"],
    },
  ],
  mindMap: [
    { label: "Features", items: ["Prodrome of fever and malaise", "Parotid swelling, one side then both", "Pain on chewing", "Earache", "Asymptomatic in many"] },
    { label: "Complications", items: ["Orchitis", "Aseptic meningitis", "Pancreatitis", "Oophoritis", "Unilateral deafness", "Encephalitis"] },
    { label: "Other parotid swelling", items: ["Bacterial parotitis", "Salivary stone", "Other viruses", "Sjögren syndrome", "Sarcoidosis", "Parotid tumour", "Cervical lymphadenopathy"] },
    { label: "Management", items: ["Rest and fluids", "Paracetamol or ibuprofen", "Scrotal support for orchitis", "Stay away for 5 days", "Notify", "MMR catch-up"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painful swelling in front of and below the ear, worse on chewing", node: "parotitis", presents: ["facial-periorbital-swelling", "neck-lump"], claims: ["INF-MUM-010"] },
      { text: "Fever, headache, earache and tiredness", node: "systemic", presents: ["fever", "painful-ear"] },
      { text: "Testicular pain and swelling about a week later", node: "orchitis", presents: ["scrotal-testicular-pain-and-or-lump-swelling"], claims: ["INF-MUM-010"] },
      { text: "Severe headache with neck stiffness and photophobia", node: "meningitis", presents: ["headache", "neck-pain-stiffness"] },
      { text: "Upper abdominal pain and vomiting, or new hearing loss", node: "other", presents: ["abdominal-pain", "hearing-loss"] },
    ],
    signs: [
      { text: "Tender parotid swelling obscuring the angle of the jaw and lifting the ear lobe, often bilateral", node: "parotitis" },
      { text: "Red, swollen opening of the parotid duct inside the cheek, without pus", node: "parotitis" },
      { text: "Warm, tender, swollen testis", node: "orchitis" },
    ],
    labs: [
      { text: "Mumps IgM or RNA in oral fluid", node: "test", claims: ["INF-MUM-020"] },
      { text: "Raised serum amylase; lipase raised only if the pancreas is involved", node: "test" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis with vaccination and contact history",
        shows: {
          beginner: "The look of the swelling, and knowing others nearby have it, usually make the diagnosis.",
          student: "Bilateral tender parotid swelling in a young adult during an outbreak is typical. Examine the testes, abdomen and neck, and check hearing if there are symptoms.",
        },
        node: "parotitis",
        claims: ["INF-MUM-001"],
      },
    ],
    confirmatory: [
      { test: "Oral fluid sample for mumps IgM or RNA, arranged after notification", shows: "Confirms the case for surveillance; IgM may be absent in previously vaccinated people, in whom RNA detection is more reliable.", node: "test", claims: ["INF-MUM-020"] },
    ],
    definitive: [
      { test: "Scrotal ultrasound with Doppler if the diagnosis of orchitis is in doubt", shows: "Increased blood flow in orchitis; reduced or absent flow would indicate torsion, which must not be missed.", node: "orchitis", claims: ["INF-MUM-020"] },
      { test: "Lumbar puncture, lipase or audiometry as directed by symptoms", shows: "Lymphocytic cerebrospinal fluid in meningitis; raised lipase in pancreatitis; sensorineural loss on audiometry.", node: "other", claims: ["INF-MUM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Look for complications that need same-day assessment: acute scrotal pain where torsion cannot be excluded, signs of meningitis or encephalitis, severe abdominal pain", claims: ["INF-MUM-020"] },
    ],
    firstLine: [
      { action: "Rest, fluids, paracetamol or ibuprofen (no aspirin under 16), soft food and avoidance of acidic drinks; warm or cool packs to the parotid", claims: ["INF-MUM-001"] },
      { action: "Stay away from school, university or work for 5 days after the onset of parotid swelling; good hand and respiratory hygiene", claims: ["INF-MUM-001"] },
      { action: "Notify the health protection team; mumps is a notifiable disease", claims: ["INF-MUM-001"] },
    ],
    definitive: [
      { action: "Orchitis: analgesia, scrotal support and rest; unilateral orchitis only transiently affects sperm, but bilateral orchitis can cause infertility; refer if semen analysis is abnormal or there is infertility afterwards", claims: ["INF-MUM-001"] },
      { action: "Offer MMR to complete two doses once recovered, and to under-vaccinated contacts (it does not reliably prevent mumps after exposure but protects in future)", claims: ["INF-MUM-001", "INF-MUM-020"] },
    ],
    escalation: [
      { action: "Refer to hospital for suspected meningitis or encephalitis, pancreatitis, severe orchitis or possible torsion; refer to audiology and ENT for hearing loss", claims: ["INF-MUM-001", "INF-MUM-020"] },
    ],
  },
  reasoning: [
    { answer: "The parotid glands make saliva inside a tight capsule; the testes make sperm inside another." },
    { answer: "A droplet-spread virus multiplies in the upper airway and spreads in the blood to glands and the nervous system." },
    { answer: "Inflamed glands swell painfully within their capsules; seeding of testis, meninges, pancreas, ovary and inner ear causes the complications." },
    { answer: "A young person with fever and tender swelling in front of the ears that hides the jaw angle, often during a local outbreak." },
    { answer: "Bacterial parotitis, a salivary duct stone, cervical lymphadenopathy, other viral parotitis, Sjögren syndrome, sarcoidosis and parotid tumour." },
    { answer: "Acute testicular pain (exclude torsion), neck stiffness or drowsiness, severe abdominal pain and sudden hearing loss." },
    { answer: "No antiviral exists, so treatment is symptomatic, with isolation to limit spread, notification, and vaccination for the future." },
    { answer: "A complication moves care to hospital; unilateral swelling with pus from the duct or a toxic patient suggests bacterial parotitis and antibiotics." },
  ],
  twist: {
    change: "The swelling is on one side only in a dehydrated 82-year-old woman on a surgical ward, the overlying skin is red, and pus can be milked from the duct opening inside her cheek.",
    consequence: "This is acute bacterial (suppurative) parotitis, usually staphylococcal, not mumps. She needs rehydration, mouth care and antibiotics, and imaging if an abscess is suspected.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why mumps orchitis is so painful and why it can lead to testicular atrophy.",
      prompt: "Consider what surrounds the testis.",
      keyPoints: ["Viraemic spread to the testis", "Inflammation and oedema of the parenchyma", "Tunica albuginea does not stretch", "Raised pressure compresses tubules and blood supply", "Patchy atrophy, usually unilateral, so sterility is rare"],
      model: "The virus reaches the testis in the blood and causes inflammation and oedema. The testis is enclosed by the inelastic tunica albuginea, so swelling raises the pressure inside, which is painful and compresses the seminiferous tubules and their microcirculation. Some tubules are lost and the testis may shrink. Because the process is patchy and usually one-sided, sterility is rare.",
      rule: "Swelling in a tight capsule damages what is inside.",
    },
    q2: {
      kind: "recognition",
      stem: "A 17-year-old has fever and bilateral tender swelling in front of the ears. The angle of the jaw cannot be felt and the ear lobes are pushed outwards.",
      prompt: "What is the diagnosis, and how long should they stay away from college?",
      keyPoints: ["Parotid, not lymph node, swelling", "Bilateral and tender", "Young person", "Clinical diagnosis", "5 days from onset of swelling"],
      model: "Mumps parotitis. They should stay away for 5 days after the swelling began, and the case is notified.",
      answerLabel: "Mumps: 5 days away",
      rule: "Jaw angle lost, ear lobe lifted: parotid.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 15-year-old boy with no recent illness wakes with sudden, severe pain in his left testis and vomiting. The testis is high-riding and exquisitely tender. A classmate has mumps.",
      lead: "What is the most appropriate action?",
      options: [
        { text: "Urgent surgical referral for possible torsion", why: "Correct. Sudden onset, a high-riding testis and no parotitis mean torsion until proven otherwise." },
        { text: "Analgesia and scrotal support for mumps orchitis", why: "Mumps orchitis follows parotitis by about a week and comes on more gradually.", errorType: "discrimination" },
        { text: "Oral fluid test and review in a week", why: "Delay risks loss of the testis.", errorType: "sequencing" },
        { text: "Oral antibiotics for epididymo-orchitis", why: "Unlikely with this history, and the same delay applies.", errorType: "application" },
        { text: "Outpatient ultrasound within two weeks", why: "Imaging must not delay exploration when torsion is suspected.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "An outbreak does not make every painful testis mumps. Torsion is a time-critical surgical emergency.",
      rule: "Sudden testicular pain: torsion first.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A 22-year-old with mumps parotitis has a raised serum amylase. She has no abdominal pain or vomiting and her abdomen is soft.",
      lead: "What is the best interpretation?",
      options: [
        { text: "Amylase from the inflamed salivary glands; no further action", why: "Correct. Salivary amylase rises with parotitis alone." },
        { text: "Mumps pancreatitis requiring admission", why: "There are no clinical features of pancreatitis; lipase would be more specific if there were.", errorType: "reading" },
        { text: "Gallstone pancreatitis requiring ultrasound", why: "No pain and an obvious salivary source.", errorType: "application" },
        { text: "Laboratory error; repeat the test", why: "The result is expected.", errorType: "guessing" },
        { text: "Evidence of oophoritis", why: "The ovary does not produce amylase in this setting.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Amylase has salivary and pancreatic isoenzymes. In mumps, pancreatitis is diagnosed on symptoms and lipase.",
      rule: "Amylase is not only pancreatic.",
    },
    q5: {
      kind: "management",
      stem: "A 19-year-old student has uncomplicated mumps. He had two doses of MMR as a child and asks what treatment he needs.",
      lead: "Which is the most appropriate management?",
      options: [
        { text: "Rest, fluids, simple analgesia and staying away from others for 5 days after swelling began", why: "Correct. Treatment is supportive." },
        { text: "Oral aciclovir", why: "Aciclovir has no activity against mumps virus.", errorType: "knowledge" },
        { text: "Oral co-amoxiclav", why: "Antibiotics are for bacterial parotitis.", errorType: "discrimination" },
        { text: "An immediate third dose of MMR as treatment", why: "Vaccine does not treat the acute illness.", errorType: "mechanism" },
        { text: "Oral prednisolone to prevent orchitis", why: "Steroids are not shown to prevent orchitis or atrophy.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Mumps in vaccinated young adults reflects waning immunity; it is usually mild and managed symptomatically.",
      rule: "Mumps: support, isolate, notify.",
    },
  },
  levels: {
    "Droplet or saliva exposure with absent or waned immunity": { beginner: "Catching the virus from close contact" },
    "Upper airway replication, then viraemia": { beginner: "Virus multiplies and spreads in the blood" },
    "Painful parotid swelling": { beginner: "Sore, swollen saliva glands" },
    "Fever, headache, earache and malaise": { beginner: "Fever, headache and earache" },
    "Mumps IgM or RNA in oral fluid; raised amylase": { beginner: "A gum swab confirms it" },
    "Orchitis in post-pubertal males": { beginner: "A sore, swollen testicle" },
    "Aseptic meningitis, rarely encephalitis": { beginner: "Irritation of the brain lining" },
    "Pancreatitis, oophoritis and sensorineural deafness": { beginner: "Pancreas, ovary or hearing affected" },
  },
  enquiry: {
    opening: "Mumps outbreaks in universities often involve students who had both doses of vaccine as children.",
    questions: [
      {
        question: "Why do fully vaccinated young adults still catch mumps?",
        status: "emerging",
        answer: {
          beginner: "The mumps part of the vaccine works well but not perfectly, and its protection fades over the years. Living very close together gives the virus many chances.",
          student: "Two explanations are offered: waning of vaccine-induced antibody over time since the second dose, and antigenic differences between the vaccine strain and circulating strains. Intense exposure in shared accommodation adds to both. Vaccinated cases tend to be milder with fewer complications.",
          advanced: "Epidemiological studies find risk rising with years since the last dose, which favours waning, and some outbreak responses have used an additional dose with apparent short-term benefit. How much strain mismatch contributes, and whether a routine extra dose is worthwhile, are not settled.",
        },
        discriminate: "If waning dominates, attack rates should rise with time since the last dose regardless of the circulating genotype; if mismatch dominates, recently vaccinated people should be affected equally.",
        limits: "There is no agreed antibody level that defines protection against mumps, which makes immunity hard to measure.",
        claims: ["INF-MUM-010"],
      },
    ],
  },
  sources: [S.cksMumps, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-MUM-010", text: "Mumps virology and spread, incubation of about 2 to 3 weeks, parotid anatomy and the features of parotitis, salivary amylase, complications (orchitis in roughly a quarter of post-pubertal males, with infertility a risk mainly when bilateral, aseptic meningitis, pancreatitis, oophoritis, unilateral deafness), differential diagnosis of parotid swelling, and waning vaccine immunity. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-MUM-001", text: "Mumps (paramyxovirus) spreads by droplets, fomites or saliva; incubation 14 to 18 days (12 to 25); most infectious from 1 to 2 days before to about 9 days after symptom onset. Parotitis in 95% of symptomatic cases. Epididymo-orchitis affects about 25% of post-pubertal males; unilateral disease transiently lowers sperm quality, while bilateral disease (15 to 30% of affected men) causes infertility in 30 to 87% of them. Oophoritis in about 5% of post-pubertal women rarely affects fertility. Other complications: aseptic meningitis, transient hearing loss, pancreatitis. Notifiable. Usually resolves over 1 to 2 weeks; rest, fluids, paracetamol or ibuprofen (no aspirin under 16), warm or cold packs; stay off school or work for 5 days after parotitis starts. Admit or refer for encephalitis, meningitis, or infertility or abnormal semen analysis after orchitis. Offer MMR to contacts not fully immunised unless pregnant or severely immunocompromised.", source: "nice-cks-mumps", locator: "CKS Mumps: Summary", review: "unreviewed" },
    { id: "INF-MUM-020", text: "Oral fluid IgM or RNA testing; scrotal ultrasound, lumbar puncture, lipase and audiometry; same-day assessment for possible torsion; MMR not reliably preventing infection after exposure. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
