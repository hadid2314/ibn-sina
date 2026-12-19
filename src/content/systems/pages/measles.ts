import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Measles: the acute illness, its complications, and public health action.
 * Teaching draft, not clinically reviewed. Testing, exclusion and contact management not yet checked against UK guidance.
 */
export const measles: TopicPage = {
  slug: "measles",
  vignette: {
    text:
      "A 4-year-old boy who has had no childhood vaccines has been miserable for four days with a high fever, a barking cough, a streaming nose and red, watery eyes. Yesterday his mother noticed tiny white specks inside his cheeks. Today a blotchy red rash has appeared behind his ears and on his face and is starting to spread onto his chest. His temperature is 39.6 °C. A baby sister aged 7 months is at home.",
    question: "What should happen before he sits in the waiting room, and who else in the family needs attention?",
    reveal:
      "Measles. Fever with cough, coryza and conjunctivitis, Koplik spots and a rash spreading downwards from the head is the classic sequence. He is highly infectious through the air, so he is isolated on arrival. The health protection team is notified on clinical suspicion and arranges an oral fluid test. His sister is too young to have been vaccinated and is a vulnerable contact who needs urgent advice about post-exposure protection.",
  },
  summary: {
    beginner:
      "Measles is a very catching virus spread by coughs and sneezes. It starts like a bad cold with a high fever, cough, runny nose and sore red eyes, then a blotchy rash spreads from the face down the body. Most children recover in a week or so, but it can cause ear infections, pneumonia and, rarely, brain inflammation. Two doses of a vaccine in childhood prevent it.",
    student:
      "Measles is caused by a morbillivirus (a paramyxovirus) spread by airborne droplets; it is among the most infectious human diseases. After an incubation period of about 10 to 14 days there is a prodrome of fever, cough, coryza and conjunctivitis with Koplik spots on the buccal mucosa, followed by a maculopapular rash that starts behind the ears and on the face and spreads down, becoming confluent. People are infectious from about 4 days before to 4 days after the rash appears. Complications: otitis media, pneumonia, diarrhoea, febrile convulsions, encephalitis and, years later, subacute sclerosing panencephalitis (SSPE). It is notifiable on suspicion; confirmation is by oral fluid testing. Treatment is supportive. Prevention is the measles, mumps and rubella (MMR) vaccine; susceptible contacts may be offered MMR or human normal immunoglobulin.",
    advanced:
      "The virus enters through respiratory dendritic cells and macrophages using the lymphocyte receptor CD150 (SLAM), replicates in lymphoid tissue and then spreads by viraemia to epithelia, where it uses nectin-4 to exit through the airway. The rash is largely T-cell mediated, so a severely immunocompromised patient may have no rash and instead develop giant cell pneumonitis or inclusion body encephalitis. Because the virus infects and depletes memory lymphocytes, measles erases part of the pre-existing antibody repertoire, which is why deaths from other infections rise for a period after measles.",
  },
  normal: {
    beginner: "The lining of the nose and airways traps germs, and the immune system remembers infections it has met before so that it can fight them faster next time.",
    student:
      "Airway epithelium and mucociliary clearance are the first barrier. Memory B and T cells in lymphoid tissue hold a record of past infections and vaccines, and cell-mediated immunity clears virus-infected cells.",
    advanced: "Herd immunity for a highly transmissible infection needs very high coverage with two vaccine doses, because each case infects many susceptible contacts.",
  },
  keyPoints: [
    "Prodrome of fever with cough, coryza and conjunctivitis; Koplik spots appear before the rash.",
    "Rash starts behind the ears and on the face, then spreads downwards.",
    "Infectious from about 4 days before to 4 days after rash onset: isolate on arrival.",
    "Notify on clinical suspicion; oral fluid test confirms.",
    "Pneumonia is the usual cause of death; otitis media is the commonest complication.",
    "Pregnant, immunocompromised and infant contacts need urgent advice.",
  ],
  mechanism: [
    {
      id: "exposure",
      kind: "trigger",
      label: "Airborne exposure in a non-immune person",
      why: {
        beginner: "The virus hangs in the air after an infected person coughs. Anyone who has not had the vaccine or the illness is likely to catch it.",
        student: "Transmission is by respiratory droplets and aerosols, which can remain in a room after the case has left. Unvaccinated children, under-vaccinated young adults and infants below vaccination age are at risk.",
      },
      claims: ["INF-MEA-010"],
    },
    {
      id: "lymphoid",
      kind: "process",
      label: "Replication in lymphoid tissue, then viraemia",
      from: [{ id: "exposure", verb: "leads over 10 to 14 days to", type: "causes" }],
      why: {
        beginner: "The virus first multiplies quietly in the glands, then spreads through the blood. This takes about one to two weeks.",
        student: "Infected immune cells carry virus to regional lymph nodes; replication is followed by viraemia that seeds skin, conjunctiva, respiratory tract and gut.",
      },
      claims: ["INF-MEA-010"],
    },
    {
      id: "prodrome",
      kind: "symptom",
      label: "Fever, cough, coryza and conjunctivitis",
      from: [{ id: "lymphoid", verb: "seeds epithelia, causing", type: "causes" }],
      why: {
        beginner: "The child gets a high temperature, a cough, a runny nose and sore red eyes, and is at their most catching.",
        student: "Epithelial infection and the inflammatory response produce the prodrome over 2 to 4 days. The child is miserable and already infectious.",
      },
      claims: ["INF-MEA-010"],
    },
    {
      id: "koplik",
      kind: "sign",
      label: "Koplik spots on the buccal mucosa",
      from: [{ id: "lymphoid", verb: "produces mucosal lesions:", type: "causes" }],
      why: {
        beginner: "Small white dots like grains of salt appear inside the cheeks a day or two before the rash.",
        student: "White spots on an erythematous base opposite the molars, appearing shortly before the rash and fading soon after it starts. Pathognomonic but brief, so often missed.",
      },
      claims: ["INF-MEA-010"],
    },
    {
      id: "rash",
      kind: "sign",
      label: "Maculopapular rash spreading from head to trunk",
      from: [{ id: "lymphoid", verb: "provokes a T-cell response in skin, seen as", type: "causes" }],
      predict: "The rash is caused by T cells attacking infected cells in the skin. What would you expect in a child with no T-cell function?",
      why: {
        beginner: "A blotchy red rash starts behind the ears and on the face and moves down the body over a few days. It marks the immune system fighting back.",
        student: "Begins at the hairline and behind the ears, spreads to the trunk and limbs over about 3 days and becomes confluent, then fades with brownish staining and fine peeling. It is immune mediated, so it may be absent in severe cellular immunodeficiency.",
      },
      claims: ["INF-MEA-010"],
    },
    {
      id: "igm",
      kind: "lab",
      label: "Measles IgM or RNA in oral fluid",
      from: [{ id: "lymphoid", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A swab rubbed along the gum can show the virus or the body's early antibodies to it.",
        student: "Oral fluid is tested for measles-specific IgM and viral RNA; the kit is supplied through the health protection team. Lymphopenia is common on the blood count.",
      },
      claims: ["INF-MEA-020"],
    },
    {
      id: "immune",
      kind: "process",
      label: "Temporary immune suppression",
      from: [{ id: "lymphoid", verb: "depletes lymphocytes, causing", type: "causes" }],
      why: {
        beginner: "The virus damages the immune system's memory, so other germs get a chance for weeks or months afterwards.",
        student: "Infection of lymphocytes causes lymphopenia and impaired cell-mediated immunity; epithelial damage in the airway and gut adds to the risk of secondary infection.",
      },
      claims: ["INF-MEA-010"],
    },
    {
      id: "secondary",
      kind: "complication",
      label: "Otitis media, pneumonia and diarrhoea",
      from: [{ id: "immune", verb: "allows", type: "risk" }],
      why: {
        beginner: "Ear infections are common. Chest infections are the main reason children with measles die.",
        student: "Otitis media is the commonest complication. Pneumonia (viral or secondary bacterial) causes most deaths. Diarrhoea, croup, keratoconjunctivitis and febrile convulsions also occur. Risk is highest in infants, adults, pregnancy, malnutrition, vitamin A deficiency and immunosuppression.",
      },
      claims: ["INF-MEA-010"],
    },
    {
      id: "cns",
      kind: "complication",
      label: "Encephalitis and, years later, SSPE",
      from: [{ id: "lymphoid", verb: "rarely involves the brain, causing", type: "risk" }],
      why: {
        beginner: "Rarely the brain becomes inflamed during the illness. Very rarely a slow, fatal brain disease appears years later.",
        student: "Acute encephalitis occurs in roughly 1 in 1000 cases, around a week after the rash. SSPE is a progressive, fatal degeneration from persistent virus that presents years later, with the highest risk after measles in infancy.",
      },
      claims: ["INF-MEA-010"],
    },
  ],
  mindMap: [
    { label: "Sequence", items: ["Incubation 10 to 14 days", "Prodrome: fever, cough, coryza, conjunctivitis", "Koplik spots", "Rash from head downwards", "Recovery with staining and peeling"] },
    { label: "Complications", items: ["Otitis media", "Pneumonia", "Diarrhoea", "Febrile convulsion", "Encephalitis", "SSPE", "Keratitis"] },
    { label: "Higher risk", items: ["Infants", "Pregnancy", "Immunocompromise", "Malnutrition", "Adults"] },
    { label: "Look-alikes", items: ["Rubella", "Parvovirus B19", "Roseola", "Scarlet fever", "Kawasaki disease", "Drug rash"] },
    { label: "Public health", items: ["Isolate", "Notify on suspicion", "Oral fluid test", "Exclude from school", "Contact tracing", "MMR catch-up"] },
  ],
  presentation: {
    symptoms: [
      { text: "High fever with cough, runny nose and sore red eyes for several days", node: "prodrome", presents: ["fever", "cough", "red-eye"], claims: ["INF-MEA-010"] },
      { text: "Blotchy rash starting on the face and spreading down", node: "rash", presents: ["skin-rash-acute-and-chronic"], claims: ["INF-MEA-010"] },
      { text: "A miserable, unwell child, off food and drink", node: "prodrome", presents: ["the-sick-child"] },
      { text: "Earache, breathlessness or diarrhoea suggesting a complication", node: "secondary", presents: ["painful-ear", "diarrhoea"] },
    ],
    signs: [
      { text: "Koplik spots inside the cheeks", node: "koplik", claims: ["INF-MEA-010"] },
      { text: "Confluent maculopapular rash, conjunctivitis, generalised lymphadenopathy", node: "rash" },
      { text: "Tachypnoea, chest signs or low oxygen saturation", node: "secondary" },
      { text: "Drowsiness, seizures or focal neurology", node: "cns", presents: ["fits-seizures"] },
    ],
    labs: [
      { text: "Measles IgM or RNA detected in oral fluid", node: "igm", claims: ["INF-MEA-020"] },
      { text: "Lymphopenia", node: "immune" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis with vaccination, travel and contact history",
        shows: {
          beginner: "The pattern of the illness and no record of vaccine make the diagnosis likely.",
          student: "The prodrome followed by a descending rash in an unvaccinated person is enough to act on. Ask about contact with pregnant women, infants and immunocompromised people.",
        },
        node: "rash",
        claims: ["INF-MEA-001"],
      },
    ],
    confirmatory: [
      { test: "Oral fluid sample for measles IgM and RNA, arranged through the health protection team", shows: "Confirms the case for clinical and public health purposes; all suspected cases are tested.", node: "igm", claims: ["INF-MEA-020"] },
    ],
    definitive: [
      { test: "Chest radiograph, blood tests and, if encephalitis is suspected, brain imaging and lumbar puncture in hospital", shows: "Used only for complications: pneumonia, dehydration or neurological involvement.", node: "secondary", claims: ["INF-MEA-020"] },
      { test: "Serum measles IgG in exposed pregnant or immunocompromised contacts", shows: "Shows whether the contact is already immune, when this will change the decision about immunoglobulin.", node: "exposure", claims: ["INF-MEA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Isolate on arrival, away from waiting areas, and tell staff who are not known to be immune to keep away", claims: ["INF-MEA-020"] },
      { action: "Notify the local health protection team on clinical suspicion, without waiting for the test result", claims: ["INF-MEA-001"] },
    ],
    firstLine: [
      { action: "Supportive care at home: fluids, paracetamol or ibuprofen for distress, rest, and clear advice on when to return", claims: ["INF-MEA-001"] },
      { action: "Stay away from nursery, school or work for 4 days after the rash first appears, and avoid vulnerable people", claims: ["INF-MEA-001"] },
    ],
    definitive: [
      { action: "Contacts: MMR for susceptible contacts if it can be given soon after exposure; human normal immunoglobulin considered for infants, pregnant women and immunocompromised people, on health protection advice", claims: ["INF-MEA-001", "INF-MEA-020"] },
      { action: "Offer MMR catch-up to anyone without two recorded doses once recovered; MMR is a live vaccine and is not given in pregnancy or severe immunosuppression", claims: ["INF-MEA-020"] },
    ],
    escalation: [
      { action: "Admit (to a side room) for breathing difficulty, dehydration, reduced consciousness or seizures, and for unwell infants, pregnant women and immunocompromised people; treat bacterial pneumonia or otitis media with antibiotics", claims: ["INF-MEA-001", "INF-MEA-020"] },
      { action: "Vitamin A may be given to children admitted with severe measles, on specialist advice", claims: ["INF-MEA-020"] },
    ],
  },
  reasoning: [
    { answer: "Airway epithelium blocks entry and immune memory, built by infection or vaccination, prevents repeat disease." },
    { answer: "An airborne virus infects immune cells in a non-immune person, multiplies in lymphoid tissue and spreads by viraemia." },
    { answer: "Epithelial inflammation gives the prodrome, the T-cell response gives the rash, and lymphocyte depletion opens the door to secondary infection; rarely the brain is involved." },
    { answer: "Several days of fever with cough, coryza and conjunctivitis, Koplik spots, then a rash that starts on the head and spreads down in a miserable child." },
    { answer: "Rubella, parvovirus B19, roseola, scarlet fever, Kawasaki disease, infectious mononucleosis with amoxicillin, and drug eruptions." },
    { answer: "Respiratory distress, dehydration, drowsiness or seizures, and any case or contact who is pregnant, immunocompromised or under one year old." },
    { answer: "There is no antiviral: isolate, notify, support, treat bacterial complications, and protect contacts with vaccine or immunoglobulin." },
    { answer: "A complication or a high-risk patient means hospital; a vulnerable contact means urgent post-exposure advice; an absent rash in an immunocompromised patient does not exclude measles." },
  ],
  twist: {
    change: "The child's mother is 14 weeks pregnant and is unsure whether she ever had the MMR vaccine.",
    consequence: "She is now a vulnerable contact. Measles in pregnancy risks pneumonitis, miscarriage and preterm birth. She cannot have MMR because it is a live vaccine, so her immunity is checked urgently and immunoglobulin is considered on health protection advice.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why children are at increased risk of other infections during and after measles.",
      prompt: "Which cells does the virus infect first?",
      keyPoints: ["Virus infects lymphocytes and other immune cells", "Lymphopenia and impaired cell-mediated immunity", "Loss of part of existing immune memory", "Damaged airway and gut epithelium", "Secondary otitis media, pneumonia and diarrhoea"],
      model: "Measles virus uses a receptor on lymphocytes and replicates in lymphoid tissue. This depletes lymphocytes, including memory cells, so cell-mediated immunity falls and some previously acquired immunity is lost. Together with epithelial damage in the airway and gut, this allows bacterial otitis media and pneumonia and prolonged diarrhoea.",
      rule: "Measles attacks immune memory itself.",
    },
    q2: {
      kind: "recognition",
      stem: "A 19-year-old student has had fever, cough and red eyes for three days. Small white spots are seen on the buccal mucosa opposite the molars. A rash has just appeared on the forehead.",
      prompt: "What is the diagnosis, and what two actions follow at once?",
      keyPoints: ["Fever with cough, coryza, conjunctivitis", "Koplik spots", "Rash starting on the face", "Isolate", "Notify the health protection team"],
      model: "Measles. Isolate the patient and notify the health protection team on suspicion; they will arrange oral fluid testing and contact tracing.",
      answerLabel: "Measles: isolate and notify",
      rule: "Koplik spots plus the three Cs: measles.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 3-year-old has had five days of high fever, a rash, red eyes without discharge, cracked red lips and swollen hands. There is no cough or runny nose.",
      lead: "Which diagnosis must be considered ahead of measles?",
      options: [
        { text: "Kawasaki disease", why: "Correct. Prolonged fever with non-purulent conjunctivitis, lip and extremity changes and no coryzal prodrome points to Kawasaki disease, which needs urgent treatment." },
        { text: "Rubella", why: "A mild illness with low-grade fever and occipital nodes; it does not cause lip and hand changes.", errorType: "discrimination" },
        { text: "Roseola", why: "The rash appears as the fever falls, in a child who then looks well.", errorType: "discrimination" },
        { text: "Chickenpox", why: "The rash is vesicular and comes in crops.", errorType: "reading" },
        { text: "Parvovirus B19 infection", why: "Slapped cheeks with a lacy rash in a mostly well child.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Measles nearly always has cough and coryza. Their absence, with mucosal and extremity changes, should prompt assessment for Kawasaki disease.",
      rule: "No cough, no coryza: question measles.",
    },
    q4: {
      kind: "management",
      stem: "A GP sees a 6-year-old unvaccinated girl with a clinical picture typical of measles. She is drinking and breathing comfortably.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Notify the health protection team now and arrange oral fluid testing", why: "Correct. Notification is on clinical suspicion so that contacts can be protected in time." },
        { text: "Wait for a positive test before notifying", why: "Post-exposure measures for contacts are time limited.", errorType: "sequencing" },
        { text: "Give the MMR vaccine today to treat the illness", why: "Vaccine does not treat established measles; catch-up is offered after recovery.", errorType: "mechanism" },
        { text: "Prescribe oral amoxicillin", why: "Antibiotics are for bacterial complications only.", errorType: "application" },
        { text: "Advise return to school once the fever settles", why: "She remains infectious until about 4 days after the rash appears.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Measles is notifiable on suspicion; early notification allows contact tracing and post-exposure protection.",
      rule: "Suspect, isolate, notify, then test.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 9-year-old boy has had a year of declining school performance, then jerking movements and personality change. He had measles at 8 months of age.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Subacute sclerosing panencephalitis", why: "Correct. Progressive cognitive decline and myoclonus years after measles in infancy." },
        { text: "Acute measles encephalitis", why: "Occurs within days to weeks of the rash, not years later.", errorType: "sequencing" },
        { text: "Febrile convulsions", why: "Brief seizures with fever in young children, without regression.", errorType: "discrimination" },
        { text: "Juvenile myoclonic epilepsy", why: "Causes morning myoclonus without cognitive decline.", errorType: "discrimination" },
        { text: "Vaccine-related encephalopathy", why: "SSPE follows wild measles infection; vaccination prevents it.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "SSPE is a rare, fatal late complication caused by persistent measles virus in the brain.",
      rule: "Regression and myoclonus years after measles: SSPE.",
    },
  },
  levels: {
    "Airborne exposure in a non-immune person": { beginner: "Breathing in the virus without protection" },
    "Replication in lymphoid tissue, then viraemia": { beginner: "Virus multiplies in the glands and spreads in blood" },
    "Fever, cough, coryza and conjunctivitis": { beginner: "Fever, cough, runny nose, red eyes" },
    "Koplik spots on the buccal mucosa": { beginner: "White dots inside the cheeks" },
    "Maculopapular rash spreading from head to trunk": { beginner: "Blotchy rash from face downwards" },
    "Measles IgM or RNA in oral fluid": { beginner: "A gum swab confirms it" },
    "Temporary immune suppression": { beginner: "Defences are weakened for a while" },
    "Otitis media, pneumonia and diarrhoea": { beginner: "Ear and chest infections, diarrhoea" },
    "Encephalitis and, years later, SSPE": { beginner: "Rare brain inflammation, early or late" },
  },
  enquiry: {
    opening: "After a measles outbreak, children in the community die more often from other infections for a long time afterwards.",
    questions: [
      {
        question: "Why does measles leave people vulnerable to infections they were already immune to?",
        status: "emerging",
        answer: {
          beginner: "The measles virus attacks the cells that hold the immune system's memory. After it, the body has forgotten some of the germs it once knew.",
          student: "The virus infects memory lymphocytes through its receptor and they are destroyed as the infection is cleared. Studies of antibody repertoires before and after measles show loss of a proportion of pre-existing antibodies, a phenomenon called immune amnesia. Vaccination does not cause this.",
          advanced: "Population data linking measles incidence to later non-measles infectious mortality, and repertoire studies in unvaccinated children, both support the idea, but the size and duration of the effect in individuals, and how far it explains mortality as opposed to shared risk factors such as malnutrition, are still being worked out.",
        },
        discriminate: "If immune amnesia is causal, the excess of other infections should track measles cases with a lag and disappear in vaccinated children from the same communities.",
        limits: "Much of the evidence is observational, and immune memory is hard to measure completely in people.",
        claims: ["INF-MEA-010"],
      },
    ],
  },
  sources: [S.cksMeasles, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-MEA-010", text: "Measles virology and airborne spread, incubation of about 10 to 14 days, prodrome with Koplik spots, immune-mediated descending rash, infectivity around rash onset, lymphocyte infection and immune suppression, complications (otitis media, pneumonia, encephalitis at roughly 1 in 1000, SSPE), risk groups and differential diagnosis of childhood rashes. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-MEA-001", text: "Measles is a highly contagious airborne morbillivirus infection. Complications include otitis media, pneumonia, convulsions, encephalitis, blindness and subacute sclerosing panencephalitis (about 1 in 25,000). It is more severe in adults, infants, immunocompromised people and pregnancy. Prodrome of fever, cough, coryza and conjunctivitis, then a maculopapular rash with or without Koplik spots; usually resolves over about a week. Notify the health protection team on suspicion (notifiable). Rest, fluids, paracetamol or ibuprofen. Stay away from nursery, school or work for 4 days after the rash first appears and avoid susceptible people. Seek early specialist advice for unwell susceptible people; urgent health protection advice for immunocompromised, pregnant or infant contacts. Admit for serious complications such as pneumonia, febrile convulsions or encephalitis.", source: "nice-cks-measles", locator: "CKS Measles: Summary", review: "unreviewed" },
    { id: "INF-MEA-020", text: "Oral fluid IgM and RNA testing; hospital investigations; IgG in exposed pregnant or immunocompromised contacts; isolation on arrival; MMR and immunoglobulin for contacts; MMR catch-up; vitamin A in severe measles. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
