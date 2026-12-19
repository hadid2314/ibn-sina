import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Viral exanthema: measles, rubella and varicella (chickenpox), with the other childhood rashes as
 * differentials. Teaching draft, not clinically reviewed. Investigation and management are from general
 * UK teaching and have not been checked against NICE, UKHSA or the Green Book.
 */
export const viralExanthema: TopicPage = {
  slug: "viral-exanthema",
  vignette: {
    text:
      "A three-year-old boy who has had no vaccinations has had a high fever, a harsh cough, a runny nose and red, watery eyes for four days. Yesterday small white spots were seen inside his cheeks. Today a blotchy red rash has appeared behind his ears and on his face and is spreading down his trunk. He is miserable and off his food.",
    question: "Why did the rash appear days after he became ill, and for how long has he been infectious?",
    reveal:
      "Measles. The virus spends about ten days multiplying and spreading in the blood before any symptoms. The rash marks the arrival of the immune response in the skin, so it comes after the cough, coryza and conjunctivitis, and after Koplik spots in the mouth. He has been infectious since about four days before the rash and remains so until four days after it appears. The case is notified urgently on suspicion, confirmed with an oral fluid or blood test, and his contacts are assessed, especially babies, pregnant women and people with weak immunity.",
  },
  summary: {
    beginner:
      "Several childhood virus infections cause a fever and a rash. Measles gives a very unwell child with cough, runny nose, sore red eyes and a blotchy rash that starts on the face. Rubella is mild in children but can seriously harm an unborn baby. Chickenpox gives crops of itchy blisters. Vaccination prevents them. Most children recover with rest and fluids, but each can be dangerous for pregnant women, newborn babies and people with weak immune systems.",
    student:
      "Measles: prodrome of fever, cough, coryza and conjunctivitis with Koplik spots, then a maculopapular rash from behind the ears and face downwards; infectious from 4 days before to 4 days after rash onset; complications are otitis media, pneumonia, diarrhoea, encephalitis and, years later, subacute sclerosing panencephalitis (SSPE). Rubella: mild illness, fine pink rash from the face, suboccipital and postauricular lymphadenopathy, arthralgia in adults; the danger is congenital rubella syndrome. Varicella (chickenpox, varicella zoster virus, VZV): fever then itchy vesicles in crops at different stages, centripetal; infectious until all lesions have crusted; complications are bacterial superinfection (including invasive group A streptococcus), pneumonia, cerebellitis and later shingles. Measles and rubella are notifiable and confirmed by oral fluid or serum testing. Management is supportive, with exclusion, protection of vulnerable contacts and vaccination (measles, mumps and rubella vaccine, MMR).",
    advanced:
      "In all three the rash is largely the immune response: T cells reaching infected endothelium and skin. That is why people with impaired cellular immunity can have severe measles (giant cell pneumonia, inclusion body encephalitis) with little or no rash, and why the rash coincides with falling infectivity. Measles also infects memory lymphocytes through the SLAM receptor, leaving a period of reduced immunity to other infections.",
  },
  normal: {
    beginner: "The lining of the nose and throat and the body's defences stop most viruses. After an infection or a vaccine, memory cells give long-lasting protection.",
    student:
      "Respiratory mucosa and innate immunity limit viral entry; adaptive immunity then clears infected cells and leaves memory B and T cells. Two doses of a live attenuated vaccine reproduce this memory without the disease.",
    advanced: "Maternal IgG crosses the placenta and protects infants for the first months, which is why live vaccines are scheduled after it has waned and why infants are vulnerable in between.",
  },
  keyPoints: [
    "Measles: cough, coryza, conjunctivitis, Koplik spots, then rash from the face down; infectious 4 days either side of rash onset.",
    "Rubella: mild rash with suboccipital nodes; matters because of congenital rubella syndrome.",
    "Chickenpox: itchy vesicles in crops at different stages; infectious until all have crusted.",
    "Measles and rubella are notifiable on clinical suspicion; isolate the child on arrival.",
    "Ask about contact with pregnant women, newborns and immunocompromised people.",
    "MMR is a live vaccine: not given in pregnancy or severe immunosuppression.",
  ],
  mechanism: [
    {
      id: "virus",
      kind: "trigger",
      label: "A non-immune child inhales the virus",
      why: {
        beginner: "Tiny droplets from an infected person's cough are breathed in by a child who has not been vaccinated or infected before.",
        student: "Measles, rubella and varicella spread by the respiratory route (varicella also from vesicle fluid). Measles is among the most contagious infections known; falling vaccine coverage allows outbreaks.",
      },
      claims: ["PAED-VEX-010"],
    },
    {
      id: "viraemia",
      kind: "process",
      label: "Silent replication and viraemia",
      from: [{ id: "virus", verb: "multiplies in lymphoid tissue, then spreads by", type: "causes" }],
      why: {
        beginner: "For one to three weeks the virus multiplies and travels in the blood without the child feeling ill.",
        student: "Replication in respiratory epithelium and regional lymph nodes is followed by viraemia that seeds skin, mucosa and other organs. The incubation period is roughly 10 to 14 days for measles and up to three weeks for rubella and varicella.",
      },
      claims: ["PAED-VEX-010"],
    },
    {
      id: "prodrome",
      kind: "symptom",
      label: "Fever, cough, coryza and conjunctivitis",
      from: [{ id: "viraemia", verb: "reaches the airways and causes", type: "causes" }],
      why: {
        beginner: "The child gets a high temperature with a cough, runny nose and sore eyes. This is when they are most catching.",
        student: "Marked in measles, with Koplik spots (white spots on the buccal mucosa) before the rash; mild or absent in rubella and in young children with varicella.",
      },
      claims: ["PAED-VEX-010"],
    },
    {
      id: "rash",
      kind: "sign",
      label: "Rash as the immune response reaches the skin",
      from: [{ id: "viraemia", verb: "meets T cells in the skin, seen as", type: "causes" }],
      predict: "If the rash is caused by the immune response, what would you expect in a child whose T cells do not work?",
      why: {
        beginner: "Each virus has its own pattern: blotchy and spreading down from the face in measles, fine and pink in rubella, itchy blisters in chickenpox.",
        student: "Measles: confluent maculopapular rash from the hairline downwards, fading to brown staining. Rubella: discrete pink macules that clear within days, with suboccipital and postauricular nodes. Varicella: macule to papule to vesicle to crust, in crops, mainly on the trunk and face, also on the scalp and in the mouth.",
      },
      claims: ["PAED-VEX-010"],
    },
    {
      id: "test",
      kind: "lab",
      label: "Virus-specific IgM or viral RNA in oral fluid or blood",
      from: [{ id: "viraemia", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A mouth swab or blood test shows which virus it is. Chickenpox is usually recognised by its look alone.",
        student: "Measles and rubella are confirmed by PCR or IgM on oral fluid or serum arranged with the health protection team; varicella is clinical, with PCR of vesicle fluid when atypical. IgG shows immunity in exposed contacts.",
      },
      claims: ["PAED-VEX-020"],
    },
    {
      id: "comp",
      kind: "complication",
      label: "Pneumonia, encephalitis and bacterial superinfection",
      from: [
        { id: "viraemia", verb: "can invade lung and brain, causing", type: "risk" },
        { id: "rash", verb: "when broken by scratching admits bacteria, causing", type: "risk" },
      ],
      why: {
        beginner: "The virus can affect the lungs or brain, and scratched spots can become infected with bacteria.",
        student: "Measles: otitis media, pneumonia (the main cause of death), febrile seizures, encephalitis, and SSPE years later. Varicella: staphylococcal and group A streptococcal skin infection, pneumonitis, cerebellar ataxia, encephalitis.",
      },
      claims: ["PAED-VEX-010"],
    },
    {
      id: "fetus",
      kind: "complication",
      label: "Fetal and neonatal infection",
      from: [{ id: "viraemia", verb: "in a non-immune pregnant woman crosses the placenta, risking", type: "risk" }],
      why: {
        beginner: "If a pregnant woman who is not immune catches rubella or chickenpox, her baby can be harmed.",
        student: "Congenital rubella syndrome (sensorineural deafness, cataracts, congenital heart disease such as patent ductus arteriosus) is most likely with infection in early pregnancy. Varicella causes fetal varicella syndrome early in pregnancy and severe neonatal varicella when the mother's rash appears around delivery. Measles in pregnancy increases miscarriage and preterm birth.",
      },
      claims: ["PAED-VEX-010"],
    },
    {
      id: "latent",
      kind: "complication",
      label: "Latent varicella zoster reactivates as shingles",
      from: [{ id: "rash", verb: "in chickenpox seeds sensory ganglia, later causing", type: "risk" }],
      why: {
        beginner: "The chickenpox virus hides in nerves for life and can return years later as a painful band of blisters.",
        student: "VZV becomes latent in dorsal root and cranial nerve ganglia and reactivates in a dermatomal distribution when cell-mediated immunity wanes.",
      },
      claims: ["PAED-VEX-010"],
    },
  ],
  mindMap: [
    { label: "Measles", items: ["Cough, coryza, conjunctivitis", "Koplik spots", "Rash from face downwards", "Pneumonia and otitis media", "Encephalitis and SSPE", "Notifiable"] },
    { label: "Rubella", items: ["Mild illness", "Fine pink rash", "Suboccipital lymphadenopathy", "Arthralgia", "Congenital rubella syndrome", "Notifiable"] },
    { label: "Varicella", items: ["Itchy vesicles in crops", "Infectious until crusted", "Bacterial superinfection", "Pneumonitis", "Cerebellitis", "Shingles later"] },
    { label: "Other childhood rashes", items: ["Parvovirus B19 (slapped cheek)", "Roseola (human herpesvirus 6)", "Hand, foot and mouth disease", "Scarlet fever", "Kawasaki disease", "Meningococcal sepsis"] },
    { label: "Vulnerable contacts", items: ["Pregnant women", "Infants too young for vaccine", "Immunocompromised people", "Unvaccinated children"] },
  ],
  presentation: {
    symptoms: [
      { text: "High fever with cough, runny nose and sore red eyes before the rash", node: "prodrome", presents: ["fever", "cough", "red-eye"], claims: ["PAED-VEX-010"] },
      { text: "Rash: where it started, how it spread, whether it blisters or itches", node: "rash", presents: ["skin-rash-acute-and-chronic", "pruritus"], claims: ["PAED-VEX-010"] },
      { text: "Vaccination history, contact with a case, recent travel", node: "virus", presents: ["vaccination"] },
      { text: "Ear pain, breathlessness, drowsiness, unsteadiness or a seizure", node: "comp", presents: ["painful-ear", "fits-seizures"] },
    ],
    signs: [
      { text: "Koplik spots on the buccal mucosa", node: "prodrome" },
      { text: "Blotchy maculopapular rash, pink macular rash, or vesicles at different stages", node: "rash" },
      { text: "Suboccipital and postauricular lymph nodes in rubella", node: "rash", presents: ["lymphadenopathy"] },
      { text: "A hot, red, painful area around a chickenpox lesion or a child who is more unwell than expected", node: "comp", presents: ["the-sick-child"] },
    ],
    labs: [
      { text: "Measles or rubella IgM or RNA in oral fluid or serum", node: "test", claims: ["PAED-VEX-020"] },
      { text: "Varicella zoster IgG to check immunity in an exposed pregnant woman", node: "fetus", claims: ["PAED-VEX-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment: prodrome, rash pattern, mouth, nodes, vaccination and contact history, and whether the rash blanches",
        shows: {
          beginner: "The pattern of illness usually tells the viruses apart. A rash that does not fade under a glass needs emergency help.",
          student: "Distinguishes the exanthems from each other and from scarlet fever, Kawasaki disease and meningococcal sepsis (non-blanching rash in an unwell child).",
        },
        node: "rash",
        claims: ["PAED-VEX-020"],
      },
    ],
    confirmatory: [
      { test: "Oral fluid or serum for measles and rubella IgM and PCR, arranged through the health protection team", shows: "Confirms the diagnosis for public health action; clinical diagnosis alone is unreliable when the diseases are uncommon.", node: "test", claims: ["PAED-VEX-003", "PAED-VEX-020"] },
      { test: "PCR of vesicle fluid when chickenpox is atypical or the patient is immunocompromised", shows: "Varicella zoster virus.", node: "test", claims: ["PAED-VEX-020"] },
    ],
    definitive: [
      { test: "Chest radiograph, blood cultures or lumbar puncture when complications are suspected", shows: "Pneumonia, invasive bacterial infection or encephalitis.", node: "comp", claims: ["PAED-VEX-020"] },
      { test: "Immunity testing (IgG) in exposed pregnant or immunocompromised contacts", shows: "Who needs post-exposure protection.", node: "fetus", claims: ["PAED-VEX-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected measles: isolate on arrival (not in the waiting room), notify the health protection team by telephone without waiting for confirmation, and identify vulnerable contacts", claims: ["PAED-VEX-001", "PAED-VEX-020"] },
      { action: "Any unwell child with a non-blanching rash is managed as meningococcal sepsis until proven otherwise", claims: ["PAED-VEX-020"] },
    ],
    firstLine: [
      { action: "Supportive care at home for an otherwise well child: fluids, rest and paracetamol for distress, with clear safety-net advice", claims: ["PAED-VEX-001", "PAED-VEX-002"] },
      { action: "Chickenpox: keep nails short, calamine lotion or chlorphenamine for itch (avoid chlorphenamine under 1 year), and avoid ibuprofen and other non-steroidal anti-inflammatory drugs because of their association with severe skin infection", claims: ["PAED-VEX-002", "PAED-VEX-020"] },
      { action: "Exclusion: measles until 4 days after the rash appeared; chickenpox until every lesion has crusted; rubella for at least 5 days after the rash appeared; avoid pregnant, newborn and immunocompromised people", claims: ["PAED-VEX-001", "PAED-VEX-002", "PAED-VEX-003"] },
    ],
    definitive: [
      { action: "Prevention: two doses of MMR in the routine childhood schedule, with catch-up at any age for those who missed it; varicella vaccination joined the UK childhood programme in January 2026", claims: ["PAED-VEX-002", "PAED-VEX-020"] },
      { action: "Aciclovir for chickenpox in immunocompromised people, neonates, and adults and adolescents who present early; intravenous for severe disease", claims: ["PAED-VEX-002", "PAED-VEX-020"] },
    ],
    escalation: [
      { action: "Admit for pneumonia, encephalitis, dehydration, bacterial sepsis or severe disease in a vulnerable patient, with isolation in hospital", claims: ["PAED-VEX-001", "PAED-VEX-002", "PAED-VEX-020"] },
      { action: "Exposed vulnerable contacts: urgent specialist or health protection advice on post-exposure prophylaxis (vaccine, antiviral or immunoglobulin according to the virus and the person); pregnant women with a rash illness or exposure are tested and referred to obstetric and fetal medicine services", claims: ["PAED-VEX-001", "PAED-VEX-002", "PAED-VEX-020"] },
    ],
  },
  reasoning: [
    { answer: "Mucosal barriers and immune memory, from infection or two doses of live vaccine, normally prevent these infections; maternal antibody protects young infants for a few months." },
    { answer: "A non-immune child inhales the virus, which replicates in lymphoid tissue and spreads through the blood to skin, mucosa and other organs." },
    { answer: "The immune response in the skin produces the rash. The virus or secondary bacteria can cause pneumonia, encephalitis and skin sepsis; infection in pregnancy can damage the fetus; varicella stays latent." },
    { answer: "A febrile child with a rash whose pattern, prodrome and timing identify the virus: measles from the face down after a coryzal prodrome, rubella mild with occipital nodes, chickenpox as itchy vesicles in crops." },
    { answer: "Scarlet fever, Kawasaki disease, parvovirus B19, roseola, hand, foot and mouth disease, drug eruption, and meningococcal sepsis if the rash does not blanch." },
    { answer: "Non-blanching rash, breathing difficulty, drowsiness, seizures or ataxia, a hot painful area of skin in chickenpox, dehydration, and any case in a pregnant, newborn or immunocompromised person." },
    { answer: "Most children need only supportive care; the real work is stopping spread and protecting vulnerable contacts through isolation, notification, post-exposure measures and vaccination." },
    { answer: "Immune status and pregnancy change everything: an immunocompromised child with chickenpox needs aciclovir, and an exposed non-immune pregnant woman needs urgent advice. MMR itself is live and is not given in pregnancy." },
  ],
  twist: {
    change: "The child with the rash is well, but his mother is 10 weeks pregnant, was born abroad and does not know whether she has ever had MMR.",
    consequence:
      "The priority shifts to her. A rash illness in the household in early pregnancy needs urgent testing of the child and of her immunity to rubella and measles, with advice from the health protection team and her maternity service. MMR cannot be given to her until after the pregnancy.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the measles rash appears several days after the child becomes ill, and why an immunocompromised child may have severe measles without a rash.",
      prompt: "What is the rash made of?",
      keyPoints: ["Incubation with replication in lymphoid tissue and viraemia", "Prodrome reflects infection of respiratory epithelium", "Rash is the T-cell response to infected cells in skin vessels", "Without cellular immunity there is no rash and no viral clearance"],
      model:
        "After inhalation the virus replicates in lymphoid tissue and spreads through the blood. Infection of the respiratory and conjunctival epithelium gives the prodrome. The rash appears when T cells arrive at infected cells in the small vessels of the skin, so it marks the immune response and the beginning of viral clearance. A child without effective T cells mounts no rash and cannot clear the virus, so develops progressive pneumonia or encephalitis.",
      rule: "The rash is the immune system arriving.",
    },
    q2: {
      kind: "recognition",
      stem: "A four-year-old has a mild fever and an intensely itchy rash. There are red spots, clear fluid-filled blisters and crusted lesions together on her trunk, face and scalp. She is otherwise well.",
      prompt: "What is the diagnosis and when can she return to nursery?",
      keyPoints: ["Lesions at different stages together", "Vesicles on trunk, face and scalp", "Clinical diagnosis of chickenpox", "Infectious until all lesions have crusted"],
      model: "Chickenpox (varicella). She can return once every lesion has crusted over, and should keep away from pregnant women, newborn babies and immunocompromised people until then.",
      answerLabel: "Chickenpox",
      rule: "Crops at different stages: chickenpox; back when all crusted.",
    },
    q3: {
      kind: "management",
      stem: "An unvaccinated two-year-old arrives at a GP surgery with four days of fever, cough, conjunctivitis and a blotchy rash that began on his face yesterday. The receptionist asks what to do with him.",
      lead: "What is the most appropriate first action?",
      options: [
        { text: "Isolate him in a side room away from the waiting area", why: "Correct. Measles is highly infectious by the airborne route; then notify on suspicion." },
        { text: "Ask him to wait his turn in the waiting room", why: "This exposes babies, pregnant women and immunocompromised people.", errorType: "application" },
        { text: "Give MMR vaccine now", why: "Vaccine does not treat established measles.", errorType: "sequencing" },
        { text: "Start oral aciclovir", why: "Aciclovir acts on herpesviruses, not measles.", errorType: "mechanism" },
        { text: "Await the oral fluid result before telling public health", why: "Notification is on clinical suspicion.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Infection control comes first, then telephone notification and arranging confirmatory testing.",
      rule: "Suspected measles: isolate, then notify.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A five-year-old with chickenpox for four days develops a high fever again. One lesion on her thigh is surrounded by a spreading, hot, very painful red area and she is reluctant to walk.",
      lead: "What is the most likely complication?",
      options: [
        { text: "Secondary bacterial infection with group A streptococcus", why: "Correct. New fever with disproportionate pain suggests invasive skin and soft tissue infection." },
        { text: "Varicella pneumonitis", why: "Would cause cough and breathlessness, not a painful limb.", errorType: "discrimination" },
        { text: "Cerebellitis", why: "Causes ataxia without local skin signs or new high fever.", errorType: "discrimination" },
        { text: "Normal progression of the rash", why: "Lesions crust without spreading painful erythema.", errorType: "reading" },
        { text: "Shingles", why: "Reactivation occurs later in life in a dermatome.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Chickenpox lesions are a portal for staphylococci and streptococci. This child needs urgent hospital assessment.",
      rule: "Chickenpox with new fever and severe local pain: think invasive strep.",
      safetyCritical: true,
    },
    q5: {
      kind: "investigation",
      stem: "A woman who is 12 weeks pregnant spent the afternoon with her nephew, who came out in chickenpox the next day. She cannot remember having chickenpox herself and feels well.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Check her varicella zoster IgG urgently", why: "Correct. If she is immune no action is needed; if not, she is offered post-exposure prophylaxis." },
        { text: "Reassure her that chickenpox is harmless in pregnancy", why: "Maternal pneumonitis and fetal varicella syndrome are real risks.", errorType: "knowledge" },
        { text: "Give varicella vaccine today", why: "A live vaccine, not given in pregnancy.", errorType: "application" },
        { text: "Wait to see whether a rash develops", why: "The opportunity for post-exposure protection would be lost.", errorType: "sequencing" },
        { text: "Arrange termination counselling", why: "Premature; she may be immune, and the fetal risk after exposure alone is low.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Most adults with an uncertain history are immune. Testing immunity decides whether prophylaxis is needed.",
      rule: "Pregnant and exposed to chickenpox: check IgG first.",
    },
  },
  levels: {
    "A non-immune child inhales the virus": { beginner: "An unprotected child breathes in the virus" },
    "Silent replication and viraemia": { beginner: "The virus spreads quietly in the blood" },
    "Fever, cough, coryza and conjunctivitis": { beginner: "Fever, cough, runny nose, sore eyes" },
    "Rash as the immune response reaches the skin": { beginner: "The rash appears as the body fights back" },
    "Virus-specific IgM or viral RNA in oral fluid or blood": { beginner: "A swab or blood test names the virus" },
    "Pneumonia, encephalitis and bacterial superinfection": { beginner: "Chest, brain or skin infection" },
    "Fetal and neonatal infection": { beginner: "Harm to an unborn or newborn baby" },
    "Latent varicella zoster reactivates as shingles": { beginner: "Chickenpox virus returns later as shingles" },
  },
  enquiry: {
    opening: "Children who recover from measles seem to catch more of other infections for a long time afterwards.",
    questions: [
      {
        question: "Does measles make the immune system forget infections it had already learned to fight?",
        status: "emerging",
        answer: {
          beginner: "It looks that way. The measles virus infects the very cells that hold the memory of past infections, so a child may lose some of the protection they had built up.",
          student: "Measles virus enters immune cells through the SLAM receptor found on memory lymphocytes and depletes them. Studies of antibody repertoires before and after measles show loss of pre-existing antibodies to other pathogens, and population data link measles to higher childhood mortality from other infections for some years. This is called immune amnesia.",
          advanced: "The laboratory evidence for loss of antibody diversity is strong, but how much of the population-level mortality signal it explains, and for how long, is still being worked out; the short-term immunosuppression of acute measles and confounding by deprivation are competing explanations. Vaccine virus does not appear to have this effect.",
        },
        discriminate: "If immune amnesia is the cause, excess infections after measles should involve pathogens the child had previously met, and immunity should need to be relearned through re-exposure or revaccination.",
        limits: "The key human antibody studies were small and came from particular unvaccinated communities.",
        claims: ["PAED-VEX-010"],
      },
    ],
  },
  sources: [S.cksChickenpox, S.cksMeasles, S.cksRubella, S.ukGuidance, S.textbook],
  claims: [
    { id: "PAED-VEX-010", text: "Transmission, incubation, pathogenesis, clinical features and complications of measles, rubella and varicella; the immune basis of the rash; congenital rubella syndrome, fetal and neonatal varicella; varicella zoster latency; differential diagnosis of childhood rashes; and measles-associated immune amnesia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PAED-VEX-001", text: "Measles and rubella are notifiable on clinical suspicion. Measles: rest, fluids and paracetamol or ibuprofen; stay away from nursery, school or work for 4 days after the rash first appears; seek urgent health protection advice for exposed infants, pregnant women and immunocompromised people; admit for pneumonia, convulsions or encephalitis.", source: "nice-cks-measles", locator: "CKS Measles: Summary", review: "unreviewed" },
    { id: "PAED-VEX-003", text: "Rubella: no feature is specific, so laboratory confirmation is needed; always exclude it in a pregnant woman with a rash; notify on suspicion; stay away from school or work for at least 5 days after the rash appears and avoid pregnant women.", source: "nice-cks-rubella", locator: "CKS Rubella: Summary", review: "unreviewed" },
    { id: "PAED-VEX-002", text: "Chickenpox is infectious from 24 hours before the rash until all vesicles have crusted (usually about 5 days); UK childhood varicella immunisation began in January 2026 and chickenpox has been notifiable since April 2025. Symptom care with paracetamol, calamine or chlorphenamine (not under 1 year). Consider aciclovir for immunocompetent people aged 14 or over within 24 hours of the rash; seek immediate specialist advice in pregnancy, neonates and immunocompromise; admit for serious complications.", source: "nice-cks-chickenpox", locator: "CKS Chickenpox: Summary", review: "unreviewed" },
    { id: "PAED-VEX-020", text: "Measles and rubella oral fluid testing; vesicle PCR; tests for complications; immunity testing in exposed contacts; isolation on arrival; non-blanching rash managed as meningococcal sepsis; avoiding NSAIDs in chickenpox; intravenous aciclovir; post-exposure prophylaxis choices. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
