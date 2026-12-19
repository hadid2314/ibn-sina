import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Infectious mononucleosis (glandular fever), chiefly Epstein-Barr virus, with cytomegalovirus as the main
 * heterophile-negative cause. Teaching draft, not clinically reviewed. Fast pass: investigation and
 * management are general UK teaching and are not yet checked against UK guidance.
 */
export const infectiousMononucleosis: TopicPage = {
  slug: "infectious-mononucleosis",
  vignette: {
    text:
      "A 17-year-old sixth-form student has had ten days of fever, a very sore throat and overwhelming tiredness. Her GP gave amoxicillin four days ago for presumed tonsillitis, and yesterday she came out in an itchy, blotchy rash all over. Her tonsils are large with a whitish coating, there are tender glands down the back of both sides of her neck, and the tip of her spleen can just be felt. She plays county hockey and has a match on Saturday.",
    question: "What explains the sore throat, the glands, the spleen and the rash together, and what should she be told about Saturday?",
    reveal:
      "Infectious mononucleosis from Epstein-Barr virus. The virus infects B lymphocytes, and a huge T cell response against them swells the tonsils, lymph nodes and spleen. Amoxicillin commonly triggers a widespread rash in this illness and is not a true penicillin allergy in most. Check a full blood count and heterophile antibody test, stop the antibiotic, treat symptoms, and advise no contact sport for 3 weeks from symptom onset because the enlarged spleen can rupture.",
  },
  summary: {
    beginner:
      "Glandular fever is an infection, usually of teenagers and young adults, caused by the Epstein-Barr virus and passed on in saliva. It causes a bad sore throat, fever, swollen glands and tiredness that can last weeks. It gets better without specific treatment. The spleen can swell, so contact sports are avoided for a while. A similar illness can be caused by another virus called cytomegalovirus.",
    student:
      "Infectious mononucleosis is the triad of fever, pharyngitis and lymphadenopathy, with atypical lymphocytes in the blood, caused in most cases by Epstein-Barr virus (EBV). Splenomegaly, mild hepatitis, palatal petechiae and prolonged fatigue are common, and ampicillin or amoxicillin provokes a maculopapular rash. Diagnosis: lymphocytosis with atypical lymphocytes and a positive heterophile antibody (Monospot) test from the second week; EBV serology in young children, the immunocompromised or when the Monospot is negative. Management is supportive, with advice to avoid contact sport and heavy lifting for 3 weeks from symptom onset. Complications include splenic rupture, upper airway obstruction, haemolytic anaemia and thrombocytopenia. Cytomegalovirus (CMV) causes a heterophile-negative illness with less pharyngitis, and matters most in pregnancy and the immunocompromised.",
    advanced:
      "The illness is immunopathology: symptoms follow the cytotoxic T cell response, not viral cytolysis, which is why primary infection in early childhood is usually silent and delayed infection in adolescence is symptomatic. EBV persists for life in memory B cells and is linked to Burkitt lymphoma, Hodgkin lymphoma, nasopharyngeal carcinoma and post-transplant lymphoproliferative disease. The heterophile-negative differential is important: CMV, primary HIV infection and toxoplasmosis present alike, and HIV must not be missed.",
  },
  normal: {
    beginner: "Tonsils, lymph glands and the spleen are meeting places for white blood cells, where infections are recognised and fought.",
    student:
      "B lymphocytes circulate through lymphoid tissue of the pharynx, nodes and spleen. Virus-infected cells are recognised and killed by CD8 cytotoxic T cells and natural killer cells.",
    advanced: "The spleen's red pulp filters blood and its capsule is thin; rapid lymphoid expansion stretches the capsule and makes it fragile.",
  },
  keyPoints: [
    "Teenager with sore throat, fever, posterior cervical nodes and marked fatigue: think glandular fever.",
    "Atypical lymphocytes plus a positive heterophile test (from the second week) confirm EBV.",
    "Treatment is supportive; avoid amoxicillin, which causes a rash.",
    "No contact sport or heavy lifting for 3 weeks from symptom onset: risk of splenic rupture.",
    "Monospot negative: consider CMV, toxoplasmosis and primary HIV infection.",
  ],
  mechanism: [
    {
      id: "saliva",
      kind: "trigger",
      label: "EBV passed in saliva to a non-immune adolescent",
      why: {
        beginner: "The virus spreads by kissing or sharing drinks. People who first meet it as teenagers tend to become ill; small children usually do not.",
        student: "EBV is shed intermittently in saliva for life by carriers. The incubation period is long, about 4 to 7 weeks. CMV spreads in saliva, urine, sexual contact, blood and across the placenta.",
      },
      claims: ["INF-IM-010"],
    },
    {
      id: "bcells",
      kind: "process",
      label: "Virus infects oropharyngeal epithelium and B lymphocytes",
      from: [{ id: "saliva", verb: "delivers virus, which", type: "causes" }],
      why: {
        beginner: "The virus settles in the throat and gets inside a type of white cell called a B cell, which carries it around the body.",
        student: "EBV binds CD21 on B cells, drives them to proliferate and spreads through lymphoid tissue. The activated B cells secrete assorted antibodies, including heterophile antibodies.",
      },
      claims: ["INF-IM-010"],
    },
    {
      id: "tcells",
      kind: "process",
      label: "Vigorous cytotoxic T cell response against infected B cells",
      from: [{ id: "bcells", verb: "provoke a", type: "causes" }],
      predict: "The blood film shows many large 'atypical' lymphocytes. Are these the infected B cells or something else?",
      why: {
        beginner: "The body sends large numbers of killer cells to destroy the infected B cells. This battle, more than the virus, causes the illness.",
        student: "Expanded CD8 T cells are the atypical lymphocytes on the film. Their cytokines cause fever and malaise, and their numbers enlarge lymphoid organs.",
      },
      claims: ["INF-IM-010"],
    },
    {
      id: "throat",
      kind: "symptom",
      label: "Fever, severe sore throat and prolonged fatigue",
      from: [{ id: "tcells", verb: "in the pharynx and bloodstream causes", type: "causes" }],
      why: {
        beginner: "The tonsils swell and hurt, the temperature rises and the person feels exhausted, often for weeks.",
        student: "Exudative tonsillitis with palatal petechiae; fever for one to two weeks; fatigue that outlasts the other symptoms.",
      },
      claims: ["INF-IM-010"],
    },
    {
      id: "nodes",
      kind: "sign",
      label: "Lymphadenopathy, splenomegaly and mild hepatitis",
      from: [{ id: "tcells", verb: "expanding in lymphoid organs causes", type: "causes" }],
      why: {
        beginner: "Glands in the neck and elsewhere swell, and the spleen and liver can enlarge.",
        student: "Symmetrical cervical nodes, typically including the posterior chain; splenomegaly in about half; raised transaminases are common but jaundice is uncommon.",
      },
      claims: ["INF-IM-010"],
    },
    {
      id: "blood",
      kind: "lab",
      label: "Lymphocytosis with atypical lymphocytes; heterophile antibody positive",
      from: [
        { id: "tcells", verb: "is seen on the film as", type: "reveals" },
        { id: "bcells", verb: "produce the", type: "reveals" },
      ],
      why: {
        beginner: "A blood test shows many unusual-looking white cells and a particular antibody that appears in glandular fever.",
        student: "Heterophile antibodies agglutinate animal red cells (the basis of the Monospot test). They may be absent in the first week and in young children, when EBV-specific serology is used.",
      },
      claims: ["INF-IM-020"],
    },
    {
      id: "rupture",
      kind: "complication",
      label: "Splenic rupture and airway obstruction",
      from: [
        { id: "nodes", verb: "with a stretched capsule risks", type: "risk" },
        { id: "throat", verb: "with massive tonsils risks", type: "risk" },
      ],
      why: {
        beginner: "Rarely the swollen spleen tears, causing internal bleeding, or the tonsils swell enough to block breathing.",
        student: "Rupture is rare, may follow minor trauma or be spontaneous, and presents with left upper abdominal or shoulder tip pain and shock. Stridor, drooling or inability to swallow need admission.",
      },
      claims: ["INF-IM-010"],
    },
    {
      id: "latency",
      kind: "complication",
      label: "Lifelong latency in B cells; lymphoma and carcinoma associations",
      from: [{ id: "bcells", verb: "that escape killing carry", type: "risk" }],
      why: {
        beginner: "The virus stays in the body for life, kept quiet by the immune system. Very rarely, especially if immunity is weak, it contributes to certain cancers.",
        student: "Latent virus in memory B cells is linked to Burkitt lymphoma, Hodgkin lymphoma, nasopharyngeal carcinoma, post-transplant lymphoproliferative disease and oral hairy leukoplakia in HIV.",
      },
      claims: ["INF-IM-010"],
    },
    {
      id: "cmv",
      kind: "complication",
      label: "CMV: congenital infection and disease in the immunocompromised",
      from: [{ id: "saliva", verb: "when the virus is CMV in pregnancy or immunosuppression leads to", type: "risk" }],
      why: {
        beginner: "The related virus CMV is usually harmless, but it can damage an unborn baby's hearing and brain and cause serious illness in people with weak immunity.",
        student: "Congenital CMV is a leading infective cause of sensorineural hearing loss and neurodevelopmental impairment. In transplant recipients and advanced HIV it causes retinitis, colitis and pneumonitis, treated with ganciclovir or valganciclovir.",
      },
      claims: ["INF-IM-010"],
    },
  ],
  mindMap: [
    { label: "Classic features", items: ["Fever", "Exudative pharyngitis", "Posterior cervical lymphadenopathy", "Fatigue", "Splenomegaly", "Palatal petechiae", "Rash with amoxicillin"] },
    { label: "Tests", items: ["Full blood count and film", "Heterophile antibody (Monospot)", "EBV viral capsid antigen IgM", "Liver function tests", "HIV test if negative"] },
    { label: "Complications", items: ["Splenic rupture", "Airway obstruction", "Haemolytic anaemia", "Thrombocytopenia", "Hepatitis", "Neurological (rare)", "Prolonged fatigue"] },
    { label: "Mononucleosis-like illness", items: ["Cytomegalovirus", "Primary HIV infection", "Toxoplasmosis", "Streptococcal tonsillitis", "Acute leukaemia or lymphoma"] },
    { label: "EBV-associated cancers", items: ["Burkitt lymphoma", "Hodgkin lymphoma", "Nasopharyngeal carcinoma", "Post-transplant lymphoproliferative disease"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sore throat and painful swallowing for more than a week", node: "throat", presents: ["sore-throat", "swallowing-problems"], claims: ["INF-IM-010"] },
      { text: "Fever, headache and malaise", node: "throat", presents: ["fever"] },
      { text: "Profound tiredness, sometimes lasting weeks to months", node: "throat", presents: ["fatigue"] },
      { text: "Sudden left upper abdominal or left shoulder tip pain", node: "rupture", presents: ["abdominal-pain"], claims: ["INF-IM-010"] },
    ],
    signs: [
      { text: "Enlarged tonsils with white exudate and palatal petechiae", node: "throat" },
      { text: "Symmetrical tender cervical nodes including the posterior triangle; sometimes generalised", node: "nodes", presents: ["lymphadenopathy", "neck-lump"] },
      { text: "Splenomegaly, sometimes hepatomegaly and mild jaundice", node: "nodes", presents: ["organomegaly", "jaundice"] },
      { text: "Widespread maculopapular rash after amoxicillin or ampicillin", node: "bcells", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Stridor, drooling or muffled voice", node: "rupture", presents: ["stridor"] },
    ],
    labs: [
      { text: "Lymphocytosis with atypical lymphocytes on the blood film", node: "blood", claims: ["INF-IM-001", "INF-IM-020"] },
      { text: "Positive heterophile antibody test", node: "blood", claims: ["INF-IM-020"] },
      { text: "Mildly raised transaminases; occasionally low platelets or haemolysis", node: "nodes" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full blood count with film, and heterophile antibody (Monospot) test, taken in the second week of illness in people over 12",
        shows: {
          beginner: "Unusual white cells and the glandular fever antibody.",
          student: "A lymphocytosis in which atypical lymphocytes form a substantial fraction, and a positive heterophile test. A negative test in the first week should be repeated.",
        },
        node: "blood",
        claims: ["INF-IM-001", "INF-IM-020"],
      },
      { test: "Liver function tests if symptoms are severe or a liver complication is suspected", shows: "Mild transaminase rise is expected and supports the diagnosis.", node: "nodes", claims: ["INF-IM-001"] },
    ],
    confirmatory: [
      { test: "EBV-specific serology (viral capsid antigen IgM and IgG, nuclear antigen IgG) in children under 12, the immunocompromised, or when the Monospot is negative", shows: "Acute infection: capsid IgM positive with nuclear antigen antibody absent. Past infection: capsid IgG and nuclear antigen IgG.", node: "blood", claims: ["INF-IM-001", "INF-IM-020"] },
    ],
    definitive: [
      { test: "For heterophile-negative illness: CMV and toxoplasma serology and an HIV test", shows: "The alternative causes of a mononucleosis-like illness.", node: "cmv", claims: ["INF-IM-001"] },
      { test: "Urgent abdominal imaging if splenic rupture is suspected in a stable patient", shows: "Splenic laceration and free blood.", node: "rupture", claims: ["INF-IM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Admit urgently if there is stridor, drooling, inability to swallow fluids, dehydration or abdominal pain suggesting splenic rupture", claims: ["INF-IM-001", "INF-IM-020"] },
      { action: "Threatened airway: senior ENT and anaesthetic help; corticosteroids are used for this indication", claims: ["INF-IM-020"] },
    ],
    firstLine: [
      { action: "Supportive care: fluids, paracetamol or ibuprofen, rest as needed and a gradual return to normal activity; explain that fatigue may last weeks", claims: ["INF-IM-001", "INF-IM-020"] },
      { action: "Avoid contact or collision sport and heavy lifting for 3 weeks after symptom onset; avoid alcohol while unwell", claims: ["INF-IM-001", "INF-IM-020"] },
    ],
    definitive: [
      { action: "No antiviral and no routine corticosteroid. Avoid amoxicillin and ampicillin; if streptococcal infection also needs treating, use phenoxymethylpenicillin", claims: ["INF-IM-020"] },
      { action: "Limit spread: avoid kissing and sharing cups or cutlery while unwell. Exclusion from school or work is not required", claims: ["INF-IM-001", "INF-IM-020"] },
    ],
    escalation: [
      { action: "Haematology advice for significant haemolysis, thrombocytopenia or a blood film that raises the possibility of leukaemia; review if lymphadenopathy or fatigue persists", claims: ["INF-IM-020"] },
      { action: "CMV in pregnancy, a newborn or an immunocompromised patient: specialist referral; antiviral treatment with ganciclovir or valganciclovir is a specialist decision", claims: ["INF-IM-020"] },
    ],
  },
  reasoning: [
    { answer: "B cells circulate through tonsils, nodes and spleen; cytotoxic T cells remove virus-infected cells." },
    { answer: "EBV infects B cells and makes them proliferate; a massive CD8 T cell response follows." },
    { answer: "Lymphoid tissue swells everywhere, cytokines cause fever and fatigue, and the virus then stays latent for life." },
    { answer: "Fever, exudative sore throat, posterior cervical nodes, fatigue and sometimes splenomegaly in a teenager or young adult." },
    { answer: "Streptococcal tonsillitis, CMV, primary HIV infection, toxoplasmosis, viral hepatitis, acute leukaemia and lymphoma." },
    { answer: "Stridor or inability to swallow, left upper abdominal or shoulder tip pain, shock, marked jaundice, bruising or pallor." },
    { answer: "The illness is the immune response and resolves, so care is supportive while protecting the spleen and watching the airway." },
    { answer: "Age under 12, immunocompromise, pregnancy or a negative Monospot changes the tests; airway or splenic signs change the setting to hospital." },
  ],
  twist: {
    change: "Her Monospot is negative on two occasions and EBV serology shows past infection only. On direct questioning she had a new sexual partner six weeks ago.",
    consequence: "A heterophile-negative mononucleosis-like illness needs tests for CMV, toxoplasmosis and, above all, HIV, because primary HIV infection looks the same and early diagnosis matters to her and to her partners.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the tonsils, lymph nodes and spleen all enlarge in infectious mononucleosis.",
      prompt: "Which cells are infected, and which cells are the 'atypical lymphocytes'?",
      keyPoints: ["EBV infects B cells via CD21", "Infected B cells proliferate in lymphoid tissue", "Large CD8 T cell response", "T cells are the atypical lymphocytes and cause the swelling"],
      model: "EBV infects B lymphocytes and makes them proliferate throughout lymphoid tissue. The immune system answers with a very large expansion of cytotoxic CD8 T cells, seen on the film as atypical lymphocytes. Their numbers and cytokines enlarge the tonsils, nodes and spleen and cause the fever and fatigue.",
      rule: "B cells infected; T cells cause the illness.",
    },
    q2: {
      kind: "recognition",
      stem: "A 19-year-old rugby player, two weeks into a sore throat illness with swollen neck glands, collapses after a tackle with left shoulder tip pain. He is pale with a heart rate of 130 beats per minute.",
      prompt: "What has happened and what is the priority?",
      keyPoints: ["Glandular fever-like illness", "Trauma to the left side", "Referred shoulder tip pain", "Shock: resuscitate and call surgeons"],
      model: "Splenic rupture complicating infectious mononucleosis. Resuscitate using an ABCDE approach, activate the major haemorrhage pathway if needed and get urgent surgical review.",
      answerLabel: "Splenic rupture",
      rule: "Glandular fever plus left shoulder tip pain: spleen.",
    },
    q3: {
      kind: "investigation",
      stem: "A 16-year-old has had fever, exudative tonsillitis and posterior cervical lymphadenopathy for nine days.",
      lead: "Which is the most appropriate initial investigation?",
      options: [
        { text: "Full blood count with film and heterophile antibody test", why: "Correct. First-line in a person over 12 in the second week of illness." },
        { text: "EBV viral capsid antigen serology", why: "Reserved for children under 12, the immunocompromised or a negative heterophile test.", errorType: "sequencing" },
        { text: "Lymph node biopsy", why: "Not needed for a typical acute illness.", errorType: "application" },
        { text: "Ultrasound of the spleen", why: "Imaging does not make the diagnosis and is not routine.", errorType: "application" },
        { text: "Antistreptolysin O titre", why: "Tests for past streptococcal infection, not glandular fever.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Atypical lymphocytosis with a positive heterophile test confirms the diagnosis; the test can be falsely negative in the first week.",
      rule: "Over 12, week two: film and Monospot.",
    },
    q4: {
      kind: "management",
      stem: "A 20-year-old student has confirmed glandular fever. She is drinking well, her airway is not compromised and her spleen is just palpable.",
      lead: "Which advice is most appropriate?",
      options: [
        { text: "Rest as needed, simple analgesia and no contact sport for 3 weeks", why: "Correct. Supportive care with protection of the spleen." },
        { text: "A course of oral aciclovir", why: "Antivirals do not improve the illness.", errorType: "mechanism" },
        { text: "A course of amoxicillin for the exudative tonsillitis", why: "Ineffective and likely to cause a rash.", errorType: "knowledge" },
        { text: "A course of oral prednisolone to speed recovery", why: "Steroids are kept for airway compromise and severe complications.", errorType: "threshold" },
        { text: "Stay away from university until the heterophile test is negative", why: "Exclusion is not required, and the test stays positive for weeks.", errorType: "application" },
      ],
      correct: 0,
      explanation: "The illness is self-limiting. Advice centres on symptom relief, the expected course of fatigue and avoiding activities that risk splenic injury.",
      rule: "Support, and protect the spleen.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 35-year-old nursery worker has three weeks of fever and fatigue with mildly raised transaminases and atypical lymphocytes. Her throat is normal, she has no enlarged nodes and the heterophile test is negative.",
      lead: "Which cause is most likely?",
      options: [
        { text: "Cytomegalovirus", why: "Correct. Prolonged fever with hepatitis, little pharyngitis or lymphadenopathy, and a negative heterophile test." },
        { text: "Epstein-Barr virus", why: "Would usually give pharyngitis, nodes and a positive heterophile test in an adult.", errorType: "discrimination" },
        { text: "Group A streptococcus", why: "Causes an acute sore throat without atypical lymphocytes.", errorType: "knowledge" },
        { text: "Hepatitis A virus", why: "Gives marked transaminase rise and jaundice rather than atypical lymphocytosis.", errorType: "reading" },
        { text: "Mumps virus", why: "Causes parotid swelling.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "CMV mononucleosis is typically heterophile-negative and dominated by fever and hepatitis; exposure to young children's saliva and urine is a risk. HIV and toxoplasmosis are tested for as well.",
      rule: "Mono without the throat, Monospot negative: CMV.",
    },
  },
  levels: {
    "EBV passed in saliva to a non-immune adolescent": { beginner: "Virus caught from saliva" },
    "Virus infects oropharyngeal epithelium and B lymphocytes": { beginner: "Virus infects the throat and B cells" },
    "Vigorous cytotoxic T cell response against infected B cells": { beginner: "Killer cells attack the infected cells" },
    "Fever, severe sore throat and prolonged fatigue": { beginner: "Fever, sore throat, exhaustion" },
    "Lymphadenopathy, splenomegaly and mild hepatitis": { beginner: "Swollen glands, spleen and liver" },
    "Lymphocytosis with atypical lymphocytes; heterophile antibody positive": { beginner: "Blood test shows unusual white cells" },
    "Splenic rupture and airway obstruction": { beginner: "Rarely the spleen tears or the throat blocks" },
    "Lifelong latency in B cells; lymphoma and carcinoma associations": { beginner: "Virus stays for life; rare cancer links" },
    "CMV: congenital infection and disease in the immunocompromised": { beginner: "CMV can harm unborn babies and weak immune systems" },
  },
  enquiry: {
    opening: "Nearly every adult carries Epstein-Barr virus. A small number of them develop multiple sclerosis, and almost none of those who never caught the virus do.",
    questions: [
      {
        question: "Does Epstein-Barr virus cause multiple sclerosis?",
        status: "emerging",
        answer: {
          beginner: "People who get multiple sclerosis have almost always had this virus first, and having glandular fever raises the risk a little. But nearly everyone has the virus and very few get the disease, so it cannot be the whole story.",
          student: "Large population studies show that EBV infection precedes multiple sclerosis and that a history of infectious mononucleosis increases risk. This supports EBV as a necessary factor, but not a sufficient one: genes and other exposures such as low vitamin D and smoking also contribute.",
          advanced: "Proposed mechanisms include molecular mimicry between viral and central nervous system antigens, and persistence of infected B cells within the nervous system. None is proven. Whether preventing or treating EBV would prevent the disease is untested.",
        },
        discriminate: "An effective EBV vaccine followed by a fall in new cases of multiple sclerosis would be the decisive test.",
        limits: "The evidence is observational; because infection is almost universal, the uninfected comparison group is very small.",
        claims: ["INF-IM-010"],
      },
    ],
  },
  sources: [S.cksIM, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-IM-010", text: "EBV transmission and incubation (about 4 to 7 weeks), infection of B cells through CD21, the CD8 T cell response as atypical lymphocytes and the source of symptoms, clinical features including splenomegaly in about half and the aminopenicillin rash, complications (splenic rupture, airway obstruction, haematological), latency and associated malignancies, CMV mononucleosis, congenital CMV and CMV in the immunocompromised, the heterophile-negative differential, and the epidemiological association with multiple sclerosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-IM-001", text: "Infectious mononucleosis is caused by Epstein-Barr virus in 80 to 90% of cases, spread by saliva, with an incubation of about 4 to 7 weeks; it is most common at 15 to 24 years and usually self-limiting over 2 to 4 weeks. Complications include hepatitis, airway obstruction, splenic rupture, sepsis, prolonged fatigue and lymphoproliferative cancers. Test with EBV serology in children under 12, the immunocompromised or when rapid diagnosis is needed; otherwise full blood count with differential and a heterophile antibody (monospot) test in the second week. Consider CMV, HIV and toxoplasma testing, and liver function tests if severe or a liver complication is suspected. Emergency admission for serious complications; analgesia, antipyretics, hydration, rest and hygiene; avoid heavy lifting and contact or collision sport for 3 weeks after symptom onset.", source: "nice-cks-infectious-mononucleosis-glandular-fever", locator: "CKS Infectious mononucleosis: Summary", review: "unreviewed" },
    { id: "INF-IM-020", text: "Blood film appearance and heterophile antibody positivity as diagnostic findings; urgent abdominal imaging for suspected splenic rupture; corticosteroids for a threatened airway; avoiding alcohol; no antiviral or routine corticosteroid; avoiding amoxicillin and ampicillin; school or work exclusion; haematology advice; CMV antivirals in special groups. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
