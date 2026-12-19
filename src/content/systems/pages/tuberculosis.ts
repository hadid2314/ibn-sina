import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Tuberculosis. Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const tuberculosis: TopicPage = {
  slug: "tuberculosis",
  vignette: {
    text:
      "A 34-year-old man who moved to the UK from South Asia four years ago has had a cough for two months, now with streaks of blood. He has drenching night sweats, has lost 7 kg and feels feverish in the evenings. He shares a flat with five others. His chest X-ray shows patchy shadowing with a cavity in the right upper zone.",
    question: "Why does this disease favour the top of the lung and hollow it out, and what must happen before the result of culture is known?",
    reveal:
      "Reactivated pulmonary infection with a slow-growing, acid-fast bacillus. The immune response that contains the organism also destroys lung; liquefied tissue drains into an airway, leaving a cavity full of bacilli that are coughed out. He is isolated, three sputum samples are sent for microscopy, culture and rapid molecular testing, he is offered an HIV test, the case is notified and four-drug treatment is started by the specialist team, with contact tracing.",
  },
  summary: {
    beginner:
      "Tuberculosis (TB) is an infection caused by a slow-growing germ that is breathed in. Most people's immune systems wall it off and they never fall ill, but the germ can stay asleep for years and wake when immunity dips. Active TB usually affects the lungs, causing a long cough, fever, night sweats and weight loss. It is cured with several antibiotics taken together for at least six months.",
    student:
      "Mycobacterium tuberculosis is an aerobic, acid-fast bacillus spread by airborne droplet nuclei. Primary infection is usually contained as latent TB; a minority progress or reactivate (HIV, immunosuppression including anti-TNF therapy, diabetes, malnutrition, alcohol). Pulmonary TB: chronic cough, haemoptysis, fever, night sweats, weight loss; upper-zone consolidation and cavitation. Extrapulmonary: lymph node, pleural, miliary, meningeal, spinal, genitourinary. Diagnose with three sputum samples (one early morning) for acid-fast bacilli microscopy, culture and nucleic acid amplification test (NAAT), plus chest X-ray and HIV test. Standard treatment is rifampicin, isoniazid, pyrazinamide and ethambutol for 2 months, then rifampicin and isoniazid for 4 more months (longer for central nervous system disease). Notifiable disease; isolate infectious cases and trace contacts.",
    advanced:
      "The granuloma both contains bacilli and gives them a niche; caseation and cavitation are immunopathology and are what make a patient infectious. With advanced HIV, granulomas form poorly, so disease is more often disseminated, non-cavitating and smear negative with an atypical chest X-ray. Tuberculin and interferon-gamma release tests detect immune memory, not viable organisms, and cannot separate latent from active disease or exclude either. Drug resistance arises by selection of spontaneous mutants, which is the reason for combination therapy.",
  },
  normal: {
    beginner: "The lungs filter the air we breathe. Scavenger cells called macrophages swallow germs that reach the air sacs and usually kill them.",
    student:
      "Alveolar macrophages phagocytose inhaled particles and present antigen; T helper 1 cells release interferon-gamma, which activates macrophages to kill intracellular organisms. Tumour necrosis factor (TNF) helps form and maintain granulomas.",
    advanced: "Ventilation-perfusion ratio and oxygen tension are highest at the apices when upright and lymphatic clearance is slower there, a setting that suits an obligate aerobe.",
  },
  keyPoints: [
    "Cough for more than three weeks with fever, night sweats and weight loss: send sputum for acid-fast bacilli.",
    "Upper-zone cavitation suggests reactivation; with advanced HIV the X-ray may be atypical.",
    "Four drugs for 2 months, then two drugs for 4 months; never a single drug for active disease.",
    "Isoniazid: neuropathy (give pyridoxine). Ethambutol: optic neuritis. Pyrazinamide: gout. Rifampicin: orange secretions and enzyme induction. Three of the four can cause hepatitis.",
    "Notify, offer an HIV test and trace contacts.",
  ],
  mechanism: [
    {
      id: "inhale",
      kind: "trigger",
      label: "Inhaled droplet nuclei from an infectious case",
      why: {
        beginner: "Someone with TB in their lungs coughs the germs into the air, and people who share the same air for long periods breathe them in.",
        student: "Transmission needs prolonged close contact with smear-positive pulmonary or laryngeal disease; risk follows household exposure, birth in a high-incidence country, homelessness and prison.",
      },
      claims: ["INF-TB-010"],
    },
    {
      id: "macrophage",
      kind: "process",
      label: "Bacilli survive inside alveolar macrophages",
      from: [{ id: "inhale", verb: "delivers bacilli that", type: "causes" }],
      why: {
        beginner: "The scavenger cells swallow the germs but cannot kill them, so the germs multiply inside.",
        student: "The waxy mycolic-acid wall and inhibition of phagosome-lysosome fusion allow intracellular survival; bacilli travel to hilar nodes (primary complex).",
      },
      claims: ["INF-TB-010"],
    },
    {
      id: "granuloma",
      kind: "compensation",
      label: "Caseating granulomas wall off infection: latent TB",
      from: [{ id: "macrophage", verb: "triggers T-cell immunity, forming", type: "compensates" }],
      why: {
        beginner: "After a few weeks the immune system builds a wall of cells around the germs. They stay alive but asleep, and the person is well and not infectious.",
        student: "Th1 cells and interferon-gamma activate macrophages into epithelioid and Langhans giant cells around central caseous necrosis. Most infections stop here for life.",
      },
      claims: ["INF-TB-010"],
    },
    {
      id: "immune",
      kind: "lab",
      label: "Positive Mantoux or interferon-gamma release assay",
      from: [{ id: "granuloma", verb: "leaves T-cell memory, shown by", type: "reveals" }],
      why: "These tests show sensitisation to mycobacterial antigens. They do not distinguish latent from active disease and may be falsely negative in immunosuppression.",
      claims: ["INF-TB-020"],
    },
    {
      id: "reactivate",
      kind: "process",
      label: "Containment fails: active disease",
      from: [{ id: "granuloma", verb: "breaks down when immunity falls, giving", type: "causes" }],
      predict: "If the granuloma depends on T cells and TNF, which patients and which medicines would you expect to unmask latent infection?",
      why: {
        beginner: "If the immune system weakens, the wall fails and the germs wake up and multiply.",
        student: "HIV, anti-TNF and other immunosuppressants, diabetes, chronic kidney disease, malnutrition, alcohol and old age. Screen for latent TB before anti-TNF therapy.",
      },
      claims: ["INF-TB-010"],
    },
    {
      id: "cavity",
      kind: "process",
      label: "Caseous necrosis liquefies and cavitates into an airway",
      from: [{ id: "reactivate", verb: "destroys lung, so", type: "causes" }],
      why: {
        beginner: "The fight between the immune system and the germs destroys lung tissue and leaves a hole that opens into the breathing tubes.",
        student: "Tissue destruction is mostly host mediated. An oxygen-rich cavity holds huge numbers of bacilli and communicates with a bronchus, so the patient becomes infectious.",
      },
      claims: ["INF-TB-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Chronic cough, haemoptysis, fever, night sweats, weight loss",
      from: [
        { id: "cavity", verb: "irritates and erodes airways and vessels, causing", type: "causes" },
        { id: "reactivate", verb: "releases cytokines that cause", type: "causes" },
      ],
      why: {
        beginner: "The damaged lung causes the cough and blood; chemicals from the immune battle cause fever, sweats and wasting.",
        student: "Constitutional symptoms reflect TNF and other cytokines. Haemoptysis comes from eroded bronchial vessels and can rarely be massive.",
      },
      claims: ["INF-TB-010"],
    },
    {
      id: "sputum",
      kind: "lab",
      label: "Acid-fast bacilli in sputum; upper-zone cavity on X-ray",
      from: [{ id: "cavity", verb: "sheds bacilli, shown by", type: "reveals" }],
      why: "Smear positivity reflects bacillary load and infectiousness. Culture is slow but gives drug sensitivities; NAAT gives a rapid result and detects rifampicin resistance.",
      claims: ["INF-TB-020"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Miliary, meningeal, spinal and other extrapulmonary disease",
      from: [{ id: "reactivate", verb: "spreads by blood and lymph to cause", type: "risk" }],
      why: "Haematogenous seeding gives miliary TB, meningitis, vertebral osteomyelitis (Pott disease), adrenal, renal and pericardial disease; lymph node TB is the commonest extrapulmonary form.",
      claims: ["INF-TB-010"],
    },
  ],
  mindMap: [
    { label: "Risk of exposure", items: ["Close contact", "Born in a high-incidence country", "Homelessness", "Prison", "Healthcare work"] },
    { label: "Risk of reactivation", items: ["HIV", "Anti-TNF therapy", "Corticosteroids", "Diabetes", "Malnutrition", "Alcohol", "Silicosis"] },
    { label: "Sites", items: ["Lung", "Lymph node", "Pleura", "Meninges", "Spine", "Kidney and genital tract", "Pericardium", "Adrenal", "Miliary"] },
    { label: "Drugs", items: ["Rifampicin", "Isoniazid", "Pyrazinamide", "Ethambutol", "Pyridoxine with isoniazid"] },
    { label: "Public health", items: ["Notification", "Isolation", "Contact tracing", "BCG for those at risk", "Directly observed therapy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Cough for more than three weeks, often productive", node: "symptoms", presents: ["cough"], claims: ["INF-TB-010"] },
      { text: "Haemoptysis", node: "symptoms", presents: ["haemoptysis"] },
      { text: "Fever and drenching night sweats", node: "symptoms", presents: ["fever", "night-sweats"] },
      { text: "Weight loss, poor appetite and fatigue", node: "symptoms", presents: ["weight-loss", "fatigue"] },
      { text: "Painless neck lump, back pain, headache or pleuritic pain in extrapulmonary disease", node: "spread", presents: ["neck-lump", "back-pain"] },
    ],
    signs: [
      { text: "Often few chest signs; upper-zone crackles or bronchial breathing", node: "cavity" },
      { text: "Cervical lymphadenopathy, sometimes with a discharging sinus", node: "spread", presents: ["lymphadenopathy"] },
      { text: "Pleural effusion", node: "spread", presents: ["pleural-effusion-presentation"] },
      { text: "Erythema nodosum in primary infection", node: "granuloma" },
    ],
    labs: [
      { text: "Chest X-ray: upper-zone consolidation, cavitation, hilar nodes or miliary shadowing", node: "sputum", claims: ["INF-TB-020"] },
      { text: "Sputum smear positive for acid-fast bacilli; culture and NAAT positive", node: "sputum", claims: ["INF-TB-020"] },
      { text: "Raised inflammatory markers, normocytic anaemia; hyponatraemia may occur", node: "symptoms" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Chest X-ray",
        shows: {
          beginner: "Shadows and holes near the top of the lung suggest active TB.",
          student: "Upper-lobe infiltrates and cavities in reactivation; hilar lymphadenopathy, effusion or miliary nodules in other forms. May be near normal in advanced HIV.",
        },
        node: "sputum",
        claims: ["INF-TB-001"],
      },
      {
        test: "Three deep-cough sputum samples, at least one early morning, for acid-fast bacilli microscopy",
        shows: "A positive smear (Ziehl-Neelsen or auramine stain) means a high bacillary load and an infectious patient. Induced sputum or bronchoscopy if sputum cannot be produced.",
        node: "sputum",
        claims: ["INF-TB-001"],
      },
    ],
    confirmatory: [
      {
        test: "Mycobacterial culture with drug sensitivity testing",
        shows: "The reference test; takes weeks because the organism divides slowly. Treatment starts before the result when suspicion is high.",
        node: "sputum",
        claims: ["INF-TB-001"],
      },
      {
        test: "NAAT on sputum or other sample",
        shows: "Rapid confirmation of M. tuberculosis complex and detection of rifampicin resistance.",
        node: "sputum",
        claims: ["INF-TB-001"],
      },
    ],
    definitive: [
      {
        test: "HIV, hepatitis B and C tests; baseline liver function, renal function and visual acuity",
        shows: "HIV changes presentation and management; baseline tests allow monitoring for hepatotoxicity and ethambutol eye toxicity.",
        node: "reactivate",
        claims: ["INF-TB-020"],
      },
      {
        test: "Site-specific sampling for extrapulmonary disease (node biopsy, pleural fluid or biopsy, CSF, early morning urine) and imaging",
        shows: "Caseating granulomas on histology; send tissue for culture in saline, not only in formalin.",
        node: "spread",
        claims: ["INF-TB-001"],
      },
      {
        test: "Mantoux test or interferon-gamma release assay",
        shows: "Used to detect latent infection in contacts, new entrants and before immunosuppression; not a test for active disease.",
        node: "immune",
        claims: ["INF-TB-001"],
      },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected infectious pulmonary TB in hospital: single room (negative pressure if drug resistance is suspected), and keep away from immunocompromised patients", claims: ["INF-TB-001", "INF-TB-020"] },
      { action: "Refer to the TB service and notify the health protection team; treatment is started on clinical suspicion without waiting for culture", claims: ["INF-TB-001", "INF-TB-020"] },
    ],
    firstLine: [
      { action: "Rifampicin, isoniazid, pyrazinamide and ethambutol for 2 months, then rifampicin and isoniazid for a further 4 months, with pyridoxine to prevent isoniazid neuropathy", claims: ["INF-TB-001"] },
      { action: "Explain adverse effects: orange urine and tears and failure of hormonal contraception (rifampicin), tingling feet (isoniazid), visual change (ethambutol), joint pain (pyrazinamide); stop and seek advice for jaundice, vomiting or visual symptoms", claims: ["INF-TB-020"] },
    ],
    definitive: [
      { action: "Support adherence with a named case manager; directly observed therapy for those at risk of not completing treatment", claims: ["INF-TB-001"] },
      { action: "Contact tracing: assess close contacts for active and latent TB; offer treatment for latent infection (isoniazid with rifampicin for 3 months, or isoniazid alone for 6 months) to those eligible", claims: ["INF-TB-001"] },
      { action: "BCG vaccination for infants and others at increased risk of exposure", claims: ["INF-TB-020"] },
    ],
    escalation: [
      { action: "Central nervous system TB: prolonged treatment (12 months) with adjunctive corticosteroids; corticosteroids also in pericardial TB", claims: ["INF-TB-001"] },
      { action: "Suspected or confirmed drug resistance, HIV co-infection, pregnancy or liver disease: specialist-led regimen", claims: ["INF-TB-001", "INF-TB-020"] },
      { action: "Drug-induced hepatitis: stop the hepatotoxic drugs and seek specialist advice on reintroduction", claims: ["INF-TB-020"] },
    ],
  },
  reasoning: [
    { answer: "Alveolar macrophages, activated by T cells through interferon-gamma, kill inhaled organisms; TNF maintains granulomas." },
    { answer: "The bacillus survives inside macrophages. Immunity walls it off as latent infection, which reactivates when T-cell or TNF function falls." },
    { answer: "The host response causes caseation and cavitation, which makes the patient infectious; cytokines cause fever, sweats and wasting; blood spread reaches meninges, spine and other organs." },
    { answer: "Weeks of cough, haemoptysis, fever, night sweats and weight loss in someone with exposure or reactivation risk; or a node, effusion, back pain or meningitis." },
    { answer: "Lung cancer, pneumonia and lung abscess, lymphoma, sarcoidosis, non-tuberculous mycobacteria, bronchiectasis, vasculitis, HIV-related infection." },
    { answer: "Massive haemoptysis, meningitis (headache, confusion, cranial nerve signs), spinal cord compression, miliary disease, and suspected drug resistance." },
    { answer: "Several drugs together prevent selection of resistant mutants; a long course is needed to clear slowly dividing bacilli; isolation, notification and contact tracing protect others." },
    { answer: "Site (central nervous system needs longer treatment and steroids), drug resistance, HIV status, liver disease, pregnancy and adherence." },
  ],
  twist: {
    change: "Six weeks into treatment he reports nausea and his eyes look yellow. His alanine aminotransferase is many times the upper limit of normal.",
    consequence: "Drug-induced hepatitis from rifampicin, isoniazid or pyrazinamide. The hepatotoxic drugs are stopped and the TB team advises on bridging treatment and stepwise reintroduction once liver tests recover; he is not left on a single active drug.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with cavitating pulmonary tuberculosis is far more infectious than one with latent infection.",
      prompt: "Where are the bacilli, and how many?",
      keyPoints: ["Latent: few dormant bacilli sealed in granulomas", "Reactivation: caseous necrosis liquefies", "Cavity opens into a bronchus", "High bacillary load in an oxygen-rich space is coughed out"],
      model: "In latent infection a small number of dormant bacilli are sealed inside granulomas with no route to the airway. When containment fails, caseous material liquefies and drains into a bronchus, leaving a well-oxygenated cavity where the aerobic organism multiplies to very large numbers. Coughing aerosolises these as droplet nuclei, so the sputum is smear positive and the patient is infectious.",
      rule: "A cavity is a bacillus factory with a chimney.",
    },
    q2: {
      kind: "recognition",
      stem: "A man on treatment for pulmonary disease notices that colours look washed out and his reading vision has blurred.",
      prompt: "Which drug is responsible and what should he do?",
      keyPoints: ["Reduced acuity and colour vision", "Optic neuritis", "Ethambutol", "Stop the drug and seek urgent review"],
      model: "Ethambutol optic neuritis. He should stop ethambutol and be reviewed urgently; visual acuity and colour vision are checked before and during treatment.",
      answerLabel: "Ethambutol optic neuritis",
      rule: "Ethambutol: eyes.",
    },
    q3: {
      kind: "investigation",
      stem: "A 40-year-old woman has a 2-month cough, night sweats and weight loss. Chest X-ray shows right upper-zone cavitation.",
      lead: "Which is the most appropriate next investigation?",
      options: [
        { text: "Three sputum samples for acid-fast bacilli microscopy, culture and NAAT", why: "Correct. Active pulmonary disease is diagnosed by finding the organism in respiratory samples." },
        { text: "Interferon-gamma release assay", why: "Shows immune sensitisation; cannot confirm or exclude active disease.", errorType: "application" },
        { text: "Mantoux test", why: "A test for latent infection, affected by BCG and immunosuppression.", errorType: "application" },
        { text: "Sputum for routine bacterial culture only", why: "Mycobacteria do not grow on routine media and are not seen on Gram stain.", errorType: "knowledge" },
        { text: "Serum ACE", why: "Sometimes raised in sarcoidosis; it does not diagnose this presentation.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Microbiological confirmation with sensitivities guides treatment and public health action.",
      rule: "Active TB: find the bug, not the immune memory.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A previously well adult has smear-positive pulmonary tuberculosis that is fully drug sensitive.",
      lead: "Which regimen is standard?",
      options: [
        { text: "Rifampicin, isoniazid, pyrazinamide and ethambutol for 2 months, then rifampicin and isoniazid for 4 months", why: "Correct. Six months in total for drug-sensitive disease outside the central nervous system." },
        { text: "Rifampicin and isoniazid for 3 months", why: "This is a regimen for latent infection, not active disease.", errorType: "discrimination" },
        { text: "Isoniazid alone for 6 months", why: "A latent TB regimen; single-drug treatment of active disease selects resistance.", errorType: "mechanism" },
        { text: "All four drugs for 2 months, then stop", why: "The continuation phase is needed to clear slowly dividing bacilli.", errorType: "sequencing" },
        { text: "All four drugs for 2 months, then two drugs for 10 months", why: "Twelve months is used for central nervous system disease.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Four drugs in the initial phase, two in the continuation phase; pyridoxine accompanies isoniazid.",
      rule: "Four for two, two for four.",
    },
    q5: {
      kind: "discrimination",
      stem: "A woman on treatment for tuberculosis has numbness and tingling in both feet. She drinks alcohol heavily.",
      lead: "Which drug is most likely responsible?",
      options: [
        { text: "Isoniazid", why: "Correct. It interferes with pyridoxine metabolism, causing peripheral neuropathy; risk is higher with alcohol, malnutrition, diabetes and pregnancy." },
        { text: "Rifampicin", why: "Causes orange secretions, enzyme induction and hepatitis.", errorType: "knowledge" },
        { text: "Pyrazinamide", why: "Causes hyperuricaemia, gout and hepatitis.", errorType: "knowledge" },
        { text: "Ethambutol", why: "Causes optic neuritis rather than a glove-and-stocking neuropathy.", errorType: "discrimination" },
        { text: "Pyridoxine", why: "This is the vitamin given to prevent the neuropathy.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Isoniazid neuropathy is prevented by pyridoxine (vitamin B6).",
      rule: "Isoniazid: nerves; give pyridoxine.",
    },
  },
  levels: {
    "Inhaled droplet nuclei from an infectious case": { beginner: "TB germs are breathed in" },
    "Bacilli survive inside alveolar macrophages": { beginner: "Germs survive inside scavenger cells" },
    "Caseating granulomas wall off infection: latent TB": { beginner: "The body walls the germs off (sleeping TB)" },
    "Positive Mantoux or interferon-gamma release assay": { beginner: "A skin or blood test shows past exposure" },
    "Containment fails: active disease": { beginner: "Immunity dips and the germs wake" },
    "Caseous necrosis liquefies and cavitates into an airway": { beginner: "A hole forms in the lung" },
    "Chronic cough, haemoptysis, fever, night sweats, weight loss": { beginner: "Long cough, blood, sweats, weight loss" },
    "Acid-fast bacilli in sputum; upper-zone cavity on X-ray": { beginner: "Germs seen in phlegm; hole on X-ray" },
    "Miliary, meningeal, spinal and other extrapulmonary disease": { beginner: "Spread to brain lining, spine and elsewhere" },
  },
  enquiry: {
    opening: "Most people who breathe in this organism never become ill, yet they may carry it for life.",
    questions: [
      {
        question: "Why do only a minority of infected people ever develop active tuberculosis, and can we tell who will?",
        status: "emerging",
        answer: {
          beginner: "A healthy immune system usually keeps the germ locked away. Illness is more likely soon after catching it or when immunity is weakened, but we cannot yet predict accurately which individual will fall ill.",
          student: "Lifetime progression is commonly quoted as roughly one in ten, highest in the first two years after infection and much higher with HIV, anti-TNF therapy, young age, diabetes and malnutrition. Current tests show sensitisation but predict progression poorly.",
          advanced: "Latency is probably a spectrum from cleared infection through contained to subclinical disease rather than a single state. Host genetics, bacterial lineage, infecting dose and local granuloma dynamics all contribute; blood transcriptional signatures of impending disease are being studied but are not in routine use.",
        },
        discriminate: "Would a test that separates cleared infection from persisting viable bacilli change who is offered preventive treatment?",
        limits: "The quoted lifetime risk comes from older cohort data in particular populations and varies with age and setting.",
        claims: ["INF-TB-010"],
      },
    ],
  },
  sources: [S.ng33, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-TB-010", text: "Airborne transmission of Mycobacterium tuberculosis, intracellular survival in macrophages, Th1 and TNF-dependent caseating granulomas, latent infection and reactivation with its risk factors, host-mediated caseation and cavitation, upper-zone predilection, clinical features of pulmonary and extrapulmonary disease, atypical presentation in advanced HIV, and the approximate lifetime risk of progression. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-TB-001", text: "NICE NG33: chest X-ray, then 3 deep cough sputum samples (preferably 1 early morning) for microscopy and culture, ideally before treatment; rapid nucleic acid amplification tests if the person has HIV, if rapid results would change care, or for large contact tracing; think of extrapulmonary TB even if rapid tests are negative, and do not put culture samples in formalin. Active TB without central nervous system involvement: isoniazid (with pyridoxine), rifampicin, pyrazinamide and ethambutol for 2 months, then isoniazid and rifampicin for 4 months, as daily fixed-dose combinations; central nervous system TB: the same for 2 months then 10 further months, with dexamethasone or prednisolone withdrawn over 4 to 8 weeks; pericardial TB: prednisolone 60 mg daily withdrawn after 2 to 3 weeks. Single room in hospital, negative pressure if multidrug resistance risk is high, surgical mask outside the room for the first 2 weeks of treatment. Named TB case manager within 5 days; directly observed therapy for people at risk of not completing treatment. Screen close contacts; latent TB on Mantoux (5 mm or more) or interferon-gamma release assay, treated under 65 with 3 months of isoniazid and rifampicin or 6 months of isoniazid, with pyridoxine.", source: "nice-ng33", locator: "Recommendations 1.2.1.1, 1.2.1.3, 1.2.4.2, 1.2.4.3, 1.3.2.1, 1.3.2.2, 1.3.3.1, 1.3.5.2, 1.3.5.3, 1.3.7.1 to 1.3.7.3, 1.3.7.9, 1.3.7.18, 1.3.7.20, 1.5.1.2, 1.5.1.4, 1.5.1.8, 1.5.1.12, 1.6.1.2, 1.7.1.1, 1.7.1.3", review: "unreviewed" },
    { id: "INF-TB-020", text: "HIV, hepatitis and baseline liver, renal and visual tests; notification to the health protection team; adverse effects of the four drugs; BCG eligibility; management of drug-induced hepatitis and of drug resistance, HIV, pregnancy and liver disease by specialists; avoiding immunocompromised contacts. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
