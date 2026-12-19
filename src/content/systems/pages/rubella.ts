import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Rubella: a mild rash illness whose importance is infection in early pregnancy (congenital rubella syndrome).
 * Teaching draft, not clinically reviewed. Testing, exclusion and pregnancy pathways not yet checked against UK guidance.
 */
export const rubella: TopicPage = {
  slug: "rubella",
  vignette: {
    text:
      "A 26-year-old woman who moved to the UK last year is 9 weeks pregnant. Two and a half weeks ago she looked after her nephew, who had a rash. For two days she has had a mild fever, aching wrists and knees and a fine pink rash that began on her face and has spread to her trunk. There are tender lumps behind her ears and at the back of her head. She feels only slightly unwell. She has no record of childhood vaccination.",
    question: "She is hardly ill. Why does this rash need urgent investigation?",
    reveal:
      "Rubella in early pregnancy. The illness is mild for her, but the virus crosses the placenta, and infection in the first 8 to 10 weeks damages most fetuses, causing deafness, cataracts and heart defects. A rash in pregnancy cannot be diagnosed by appearance, so blood is sent urgently for rubella and parvovirus B19 serology, the health protection team is notified, and she is referred promptly to fetal medicine for counselling.",
  },
  summary: {
    beginner:
      "Rubella, also called German measles, is a mild viral illness with a pink rash, swollen glands behind the ears and sometimes sore joints. Many people hardly notice it. Its danger is in early pregnancy, when the virus can reach the developing baby and cause deafness, eye problems and heart defects. The MMR vaccine has made it very rare in the UK.",
    student:
      "Rubella is caused by an RNA virus spread by respiratory droplets. After an incubation period of 2 to 3 weeks there is a mild prodrome, a pink maculopapular rash that starts on the face and spreads to the trunk and limbs over about 3 days, and suboccipital and postauricular lymphadenopathy; arthralgia is common in adult women. Up to half of infections are subclinical. People are infectious from about a week before to about 5 days after the rash. Maternal infection in early pregnancy causes miscarriage or congenital rubella syndrome (CRS): sensorineural deafness, cataracts and other eye defects, and congenital heart disease, classically patent ductus arteriosus. Diagnosis needs laboratory confirmation (IgM and IgG, or viral RNA). It is notifiable. There is no antiviral; prevention is the measles, mumps and rubella (MMR) vaccine, which is live and not given in pregnancy.",
    advanced:
      "Fetal damage depends on gestation because the virus causes a non-cytolytic, persistent infection that slows cell division and damages small vessels while organs are forming: risk of defects is very high before about 10 weeks, falls through the early second trimester, when isolated deafness predominates, and is small after about 20 weeks. Infants with CRS shed virus for months and are an infection risk to susceptible pregnant contacts. Reinfection in a previously immune woman can occur but carries a much lower fetal risk. Because rubella is now rare, a positive IgM in pregnancy has a low predictive value and needs confirmation with avidity testing and paired samples.",
  },
  normal: {
    beginner: "The placenta lets food and oxygen through to the baby and keeps most germs out. The baby's organs are built in the first three months.",
    student:
      "Organogenesis takes place mainly in the first trimester: the heart, lens and inner ear form early. Maternal IgG crosses the placenta and protects the fetus if the mother is immune; the fetus's own immune response is immature.",
    advanced: "The cochlea continues to develop into the second trimester, which is why deafness can follow infection later than the window for cardiac and eye defects.",
  },
  keyPoints: [
    "Mild illness: pink rash from the face downwards, nodes behind the ears and at the occiput, arthralgia.",
    "Cannot be diagnosed clinically: confirm with serology or oral fluid testing.",
    "Infection in early pregnancy: deafness, cataracts, congenital heart disease.",
    "Any rash illness or rash contact in pregnancy: test for rubella and parvovirus B19.",
    "MMR is live: not in pregnancy; give after delivery to women without two documented doses.",
    "Notifiable; stay away from others, especially pregnant women, for 5 days after the rash appears.",
  ],
  mechanism: [
    {
      id: "exposure",
      kind: "trigger",
      label: "Droplet exposure in a non-immune person",
      why: {
        beginner: "The virus is breathed in from someone who has it. People who missed the vaccine, often because they grew up where it was not offered, can catch it.",
        student: "Spread is by respiratory droplets. In the UK, susceptibility is concentrated in people who were never vaccinated, including some who grew up in countries without a rubella programme.",
      },
      claims: ["INF-RUB-010"],
    },
    {
      id: "viraemia",
      kind: "process",
      label: "Nasopharyngeal replication, then viraemia",
      from: [{ id: "exposure", verb: "leads over 2 to 3 weeks to", type: "causes" }],
      why: {
        beginner: "The virus multiplies in the nose, throat and glands, then spreads through the blood. The person is catching before any rash shows.",
        student: "Replication in the nasopharynx and regional lymph nodes is followed by viraemia about a week before the rash, which is also when virus is shed from the throat.",
      },
      claims: ["INF-RUB-010"],
    },
    {
      id: "rash",
      kind: "sign",
      label: "Pink maculopapular rash, face then trunk",
      from: [{ id: "viraemia", verb: "provokes an immune response seen as", type: "causes" }],
      why: {
        beginner: "A fine pink rash starts on the face and spreads down, lasting about three days.",
        student: "The rash coincides with the appearance of antibody and is thought to be immune mediated. It is discrete, fainter than measles, rarely confluent and fades in about 3 days without staining.",
      },
      claims: ["INF-RUB-010"],
    },
    {
      id: "nodes",
      kind: "sign",
      label: "Suboccipital and postauricular lymphadenopathy",
      from: [{ id: "viraemia", verb: "enlarges lymph nodes:", type: "causes" }],
      why: {
        beginner: "Small tender lumps appear behind the ears and at the back of the head.",
        student: "Nodes enlarge before the rash and may persist after it. Characteristic but not specific.",
      },
      claims: ["INF-RUB-010"],
    },
    {
      id: "joints",
      kind: "symptom",
      label: "Mild fever, malaise and arthralgia",
      from: [{ id: "viraemia", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "A slight temperature and aching fingers, wrists or knees, especially in women.",
        student: "Constitutional symptoms are slight. A symmetrical small-joint arthralgia or arthritis affects many adult women and settles over weeks.",
      },
      claims: ["INF-RUB-010"],
    },
    {
      id: "serology",
      kind: "lab",
      label: "Rubella IgM, rising IgG or viral RNA",
      from: [{ id: "viraemia", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "Blood or a gum swab shows new antibodies or the virus itself.",
        student: "IgM appears around the time of the rash; IgG seroconversion or a rise between paired samples, low IgG avidity, or RNA detection supports recent infection. Thrombocytopenia occasionally occurs.",
      },
      claims: ["INF-RUB-001", "INF-RUB-020"],
    },
    {
      id: "placenta",
      kind: "process",
      label: "Virus crosses the placenta in pregnancy",
      from: [{ id: "viraemia", verb: "in a pregnant woman allows", type: "risk" }],
      predict: "The heart, lens and inner ear form in the first trimester. What decides how badly a fetus is affected?",
      why: {
        beginner: "If the mother is pregnant, the virus can pass through the placenta and settle in the baby's growing organs.",
        student: "Maternal viraemia infects the placenta and then the fetus. The virus persists, slows cell division and damages vessels. The earlier in gestation, the greater the risk and the wider the damage.",
      },
      claims: ["INF-RUB-010"],
    },
    {
      id: "crs",
      kind: "complication",
      label: "Congenital rubella syndrome: deafness, cataracts, heart defects",
      from: [{ id: "placenta", verb: "during organ formation causes", type: "causes" }],
      why: {
        beginner: "The baby may be born deaf, with cloudy lenses in the eyes or a heart defect, and may have learning difficulties.",
        student: "Sensorineural deafness (the commonest feature), cataract, retinopathy and glaucoma, patent ductus arteriosus and pulmonary artery stenosis, microcephaly, growth restriction, and at birth hepatosplenomegaly, thrombocytopenia and a purpuric rash. Miscarriage and stillbirth also occur.",
      },
      claims: ["INF-RUB-010"],
    },
  ],
  mindMap: [
    { label: "Acquired rubella", items: ["Often subclinical", "Pink rash for about 3 days", "Occipital and postauricular nodes", "Arthralgia in women", "Rare: thrombocytopenia, encephalitis"] },
    { label: "Congenital rubella syndrome", items: ["Sensorineural deafness", "Cataract and retinopathy", "Patent ductus arteriosus", "Pulmonary artery stenosis", "Microcephaly", "Growth restriction", "Purpuric rash at birth"] },
    { label: "Rash in pregnancy", items: ["Rubella", "Parvovirus B19", "Measles", "Chickenpox", "Syphilis", "Drug rash"] },
    { label: "Prevention", items: ["Two doses of MMR", "Check vaccine history before pregnancy", "Postnatal MMR", "Avoid pregnancy for a month after MMR"] },
    { label: "Public health", items: ["Notify", "Laboratory confirmation", "5 days away after rash", "Trace pregnant contacts"] },
  ],
  presentation: {
    symptoms: [
      { text: "Mild fever, sore throat and feeling slightly unwell", node: "joints", presents: ["fever"] },
      { text: "Pink rash starting on the face and spreading down, gone in about 3 days", node: "rash", presents: ["skin-rash-acute-and-chronic"], claims: ["INF-RUB-010"] },
      { text: "Aching, stiff small joints", node: "joints", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "A pregnant woman reporting a rash or contact with a rash illness", node: "placenta", claims: ["INF-RUB-001"] },
    ],
    signs: [
      { text: "Discrete pink maculopapular rash", node: "rash" },
      { text: "Tender suboccipital, postauricular and posterior cervical nodes", node: "nodes", presents: ["lymphadenopathy"] },
      { text: "Newborn with absent red reflex, a heart murmur, failed hearing screen, small head or purpuric rash", node: "crs", presents: ["congenital-abnormalities", "loss-of-red-reflex", "heart-murmurs", "hearing-loss"], claims: ["INF-RUB-010"] },
    ],
    labs: [
      { text: "Rubella-specific IgM, IgG seroconversion or viral RNA", node: "serology", claims: ["INF-RUB-001", "INF-RUB-020"] },
      { text: "Occasional thrombocytopenia", node: "serology" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of vaccination, travel, contacts and pregnancy; date of contact and of rash onset",
        shows: {
          beginner: "Finds out whether the person could be unprotected and whether a pregnancy is at risk.",
          student: "Two documented MMR doses make rubella very unlikely. Dates matter because the interpretation of serology and the fetal risk both depend on timing.",
        },
        node: "exposure",
        claims: ["INF-RUB-001"],
      },
    ],
    confirmatory: [
      { test: "Rubella IgM and IgG on serum, or oral fluid testing through the health protection team", shows: "Laboratory confirmation is required because the clinical picture is shared with parvovirus B19, measles, enteroviruses and drug rashes.", node: "serology", claims: ["INF-RUB-020"] },
      { test: "In pregnancy: urgent rubella and parvovirus B19 serology, with the booking blood retrieved for comparison", shows: "Seroconversion between the stored and current samples proves recent infection; results are interpreted with a virologist.", node: "placenta", claims: ["INF-RUB-020"] },
    ],
    definitive: [
      { test: "Repeat serology, IgG avidity and viral RNA at a reference laboratory", shows: "Confirms or refutes primary infection when IgM is positive, since false positives are common now that rubella is rare.", node: "serology", claims: ["INF-RUB-020"] },
      { test: "Fetal medicine assessment; in the newborn, rubella IgM or RNA with hearing, eye and cardiac evaluation", shows: "Establishes fetal or neonatal infection and its effects.", node: "crs", claims: ["INF-RUB-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Rash or rash contact in pregnancy: same-day discussion with virology or the health protection team and urgent serology; do not rely on a past history of rubella or on the look of the rash", claims: ["INF-RUB-001", "INF-RUB-020"] },
      { action: "Notify the health protection team of any suspected case", claims: ["INF-RUB-001"] },
    ],
    firstLine: [
      { action: "Supportive care: rest, fluids and paracetamol; non-steroidal anti-inflammatory drugs for arthralgia in people who are not pregnant", claims: ["INF-RUB-001"] },
      { action: "Stay away from work or school for at least 5 days after the rash appears and avoid contact with pregnant women", claims: ["INF-RUB-001"] },
    ],
    definitive: [
      { action: "Confirmed infection in pregnancy: prompt referral to fetal medicine for counselling on gestation-specific risk and the options, including continuing with surveillance or termination", claims: ["INF-RUB-001", "INF-RUB-020"] },
      { action: "Prevention: MMR for anyone without two documented doses; for women found susceptible in pregnancy, give after delivery; avoid pregnancy for one month after vaccination", claims: ["INF-RUB-020"] },
    ],
    escalation: [
      { action: "Infant with congenital rubella: multidisciplinary follow-up (audiology, ophthalmology, cardiology, development) and infection control precautions, as the infant may shed virus for many months", claims: ["INF-RUB-020"] },
    ],
  },
  reasoning: [
    { answer: "Fetal organs form in the first trimester behind a placenta that excludes most infections; maternal immunity protects the fetus." },
    { answer: "A non-immune person inhales the virus, which replicates and causes viraemia; in pregnancy it crosses the placenta." },
    { answer: "A trivial illness in the mother but persistent infection of forming fetal organs, with deafness, eye and heart defects or pregnancy loss." },
    { answer: "A short-lived pink rash spreading from the face, nodes behind the ears and at the occiput, mild fever and arthralgia; often no symptoms at all." },
    { answer: "Parvovirus B19, measles, enterovirus and other viral rashes, scarlet fever, infectious mononucleosis, secondary syphilis and drug eruptions." },
    { answer: "Pregnancy in the patient or a contact, particularly in the first 20 weeks, is the emergency; in the adult illness itself serious complications are rare." },
    { answer: "The illness needs only symptomatic care; effort goes into confirming the diagnosis, protecting pregnant contacts, and vaccinating." },
    { answer: "Gestation at infection sets the fetal risk and the counselling; documented vaccination or prior immunity makes another diagnosis more likely." },
  ],
  twist: {
    change: "The same rash, lymph nodes and joint pains occur in a woman who is 30 weeks pregnant rather than 9.",
    consequence: "The diagnosis is still confirmed and notified, and parvovirus B19 is still tested for, but the risk of fetal damage from rubella at this gestation is very low and counselling is reassuring.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why rubella at 8 weeks of pregnancy causes far more fetal damage than rubella at 24 weeks.",
      prompt: "What is the fetus doing at each stage?",
      keyPoints: ["Maternal viraemia infects placenta and fetus", "Virus persists, slows cell division and damages vessels", "First trimester is organogenesis: heart, lens, inner ear", "Later infection meets formed organs", "Deafness can still follow early second-trimester infection"],
      model: "During maternal viraemia the virus infects the placenta and reaches the fetus, where it establishes a persistent infection that slows mitosis and injures small vessels. At 8 weeks the heart, lens and inner ear are forming, so fewer cells and poor blood supply produce structural defects. By 24 weeks the organs are formed and the fetus has some immune response, so damage is uncommon. The cochlea matures later, which is why deafness alone can follow infection in the early second trimester.",
      rule: "Timing of infection sets the damage.",
    },
    q2: {
      kind: "recognition",
      stem: "A newborn whose mother arrived in the UK in late pregnancy has a continuous murmur below the left clavicle, a white pupillary reflex in one eye and fails the newborn hearing screen.",
      prompt: "What single cause links these findings?",
      keyPoints: ["Patent ductus arteriosus", "Cataract", "Sensorineural deafness", "Mother possibly unvaccinated", "Infant may be infectious"],
      model: "Congenital rubella syndrome: the triad of congenital heart disease (classically a patent ductus arteriosus), cataract and sensorineural deafness. The diagnosis is confirmed with rubella IgM or RNA in the infant, who may shed virus for months.",
      answerLabel: "Congenital rubella syndrome",
      rule: "Ears, eyes, heart: think rubella.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman who is 11 weeks pregnant spent an afternoon with a child who developed a non-vesicular rash the next day. She is well and has no vaccine record.",
      lead: "What is the most appropriate investigation?",
      options: [
        { text: "Serology for rubella and parvovirus B19, with the booking sample retrieved", why: "Correct. Both infections matter in pregnancy and neither can be excluded clinically; stored serum allows seroconversion to be shown." },
        { text: "No tests unless she develops a rash", why: "Both infections are often subclinical in adults.", errorType: "application" },
        { text: "Rubella serology only", why: "Parvovirus B19 is more common and can cause fetal anaemia and hydrops.", errorType: "knowledge" },
        { text: "Amniocentesis", why: "Invasive testing is considered only after maternal infection is confirmed.", errorType: "sequencing" },
        { text: "Throat swab for bacterial culture", why: "Does not address the viral causes that threaten the fetus.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Contact with a non-vesicular rash illness in pregnancy is investigated for rubella and parvovirus B19 whether or not the woman has symptoms.",
      rule: "Rash contact in pregnancy: test for both.",
    },
    q4: {
      kind: "management",
      stem: "A woman who is 10 weeks pregnant is well. She tells the midwife she has never had an MMR vaccine and asks to have it now.",
      lead: "What is the correct advice?",
      options: [
        { text: "Give MMR after delivery; avoid contact with rash illness and report any rash or contact", why: "Correct. MMR is a live vaccine and is not given in pregnancy." },
        { text: "Give MMR today", why: "Live vaccines are contraindicated in pregnancy as a precaution.", errorType: "knowledge" },
        { text: "Give rubella immunoglobulin now as routine prevention", why: "Not routine prophylaxis and not reliably protective.", errorType: "application" },
        { text: "Recommend termination because she is susceptible", why: "Susceptibility is not infection.", errorType: "reading" },
        { text: "Give MMR in the third trimester", why: "It is deferred until after birth at any gestation.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Susceptible women are vaccinated postnatally (breastfeeding is not a contraindication) and advised to avoid pregnancy for a month after each dose.",
      rule: "Live vaccine: after the baby, not before.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 7-year-old is well apart from bright red cheeks for two days, followed by a lacy pink rash on the arms and thighs. There are no enlarged nodes.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Parvovirus B19 infection", why: "Correct. Slapped cheeks followed by a reticular rash on the limbs." },
        { text: "Rubella", why: "Rubella gives a discrete rash spreading from the face with occipital and postauricular nodes, not slapped cheeks.", errorType: "discrimination" },
        { text: "Measles", why: "There is no cough, coryza, conjunctivitis or high fever.", errorType: "discrimination" },
        { text: "Scarlet fever", why: "Causes a fine sandpaper rash, sore throat and strawberry tongue.", errorType: "reading" },
        { text: "Roseola", why: "Affects infants, with high fever before the rash.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Parvovirus B19 is the commoner look-alike and matters in pregnancy for a different reason: fetal anaemia.",
      rule: "Slapped cheeks: parvovirus, not rubella.",
    },
  },
  levels: {
    "Droplet exposure in a non-immune person": { beginner: "Catching the virus without protection" },
    "Nasopharyngeal replication, then viraemia": { beginner: "Virus multiplies and enters the blood" },
    "Pink maculopapular rash, face then trunk": { beginner: "Pink rash from the face down" },
    "Suboccipital and postauricular lymphadenopathy": { beginner: "Lumps behind the ears and head" },
    "Mild fever, malaise and arthralgia": { beginner: "Slight fever and aching joints" },
    "Rubella IgM, rising IgG or viral RNA": { beginner: "A blood test confirms it" },
    "Virus crosses the placenta in pregnancy": { beginner: "Virus reaches the unborn baby" },
    "Congenital rubella syndrome: deafness, cataracts, heart defects": { beginner: "Baby's ears, eyes and heart are harmed" },
  },
  enquiry: {
    opening: "A virus that barely troubles an adult can leave a fetus deaf and blind, and remain in the infant for months after birth.",
    questions: [
      {
        question: "Why can the fetus not clear rubella virus when the mother clears it in days?",
        status: "emerging",
        answer: {
          beginner: "The unborn baby's defences are not yet working properly, and the virus does not kill the cells it infects, so it quietly stays inside them.",
          student: "The fetal immune system is immature in early gestation, and the virus establishes a persistent, non-cytolytic infection. Infected cells divide more slowly, so organs end up with fewer cells, and damage to small vessels adds ischaemic injury. Maternal IgG arrives too late and cannot reach virus inside cells.",
          advanced: "Explanations proposed include a form of immune tolerance when infection precedes maturation of T-cell responses, weak interferon responses in fetal cells, and viral interference with the cell cycle and mitochondria. Which of these matters most in human fetal tissue is not established, since the virus has no good animal model of congenital infection.",
        },
        discriminate: "If tolerance were the main cause, infants with congenital infection should show specifically weak T-cell responses to rubella antigens while responding normally to other antigens.",
        limits: "Congenital rubella is now rare where it can best be studied, and most mechanistic data come from cell culture.",
        claims: ["INF-RUB-010"],
      },
    ],
  },
  sources: [S.cksRubella, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-RUB-010", text: "Rubella virology and droplet spread, incubation of 2 to 3 weeks, period of infectivity, mild rash illness with occipital and postauricular lymphadenopathy and arthralgia, frequent subclinical infection, transplacental infection and gestation-dependent fetal risk, features of congenital rubella syndrome, prolonged shedding by affected infants, and differential diagnosis of rash illness. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-RUB-001", text: "Rubella spreads by contact or droplets and is usually mild, resolving within a week, but infection in non-immune pregnant women can cause miscarriage, stillbirth and congenital rubella syndrome, with a high likelihood of multiple defects before 8 to 10 weeks; after 20 weeks there is no documented risk of congenital rubella syndrome. No clinical feature is specific, so laboratory confirmation is needed. Features: face-first pink maculopapular rash for 3 to 4 days, suboccipital, postauricular and cervical lymphadenopathy, arthralgia (more in adult women), mild fever. Always exclude rubella in a pregnant woman with a rubella-like rash, whatever her vaccination history. Notifiable: tell the health protection team immediately. Rest, fluids, paracetamol or ibuprofen; stay away from school or work for at least 5 days after the rash and avoid pregnant women. Refer confirmed rubella at 20 weeks or less urgently to obstetrics; arrange serology for exposed pregnant women who do not meet immunity criteria.", source: "nice-cks-rubella", locator: "CKS Rubella: Summary", review: "unreviewed" },
    { id: "INF-RUB-020", text: "Specific laboratory tests (IgM, IgG, avidity, RNA) and parvovirus B19 testing with the booking blood; fetal medicine and neonatal assessment; MMR timing and avoiding pregnancy after vaccination; congenital rubella follow-up. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
