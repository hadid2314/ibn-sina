import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Sarcoidosis. Teaching draft, not clinically reviewed.
 * Investigation and treatment points are general UK teaching and have not been checked against
 * British Thoracic Society or NICE guidance.
 */
export const sarcoidosis: TopicPage = {
  slug: "sarcoidosis",
  vignette: {
    text:
      "A 32-year-old woman has had two weeks of tender, raised, red-purple lumps on both shins, aching swollen ankles and a low fever. She has a slight dry cough but is not breathless. She has had no contact with tuberculosis and takes no medicines. Her chest is clear. A chest radiograph shows enlarged lymph nodes at both hila with clear lung fields.",
    question: "What links her shins, her ankles and her chest radiograph, and does she need treatment?",
    reveal:
      "Sarcoidosis presenting as Löfgren syndrome: erythema nodosum, bilateral hilar lymphadenopathy, ankle arthritis and fever. Clusters of immune cells called granulomas have formed in her lymph nodes, and the skin and joint features are a reaction to the same immune activation. This acute form usually settles within months without steroids. She needs baseline tests (calcium, lung function, ECG, eye assessment), simple anti-inflammatory pain relief and follow-up.",
  },
  summary: {
    beginner:
      "In sarcoidosis the immune system forms tiny clumps of cells, called granulomas, in the lungs and the glands in the chest, and sometimes in the skin, eyes, heart or nerves. Nobody knows what sets it off. Many people have no symptoms or get better without treatment. Steroids are used when an important organ is threatened.",
    student:
      "Sarcoidosis is a multisystem disease of unknown cause characterised by non-caseating granulomas. It usually presents between the ages of 20 and 40 and is commoner and often more severe in people of African or Caribbean heritage. The lungs and intrathoracic nodes are involved in most: bilateral hilar lymphadenopathy (BHL), dry cough, breathlessness. Other features: erythema nodosum, lupus pernio, anterior uveitis, hypercalcaemia, arthralgia, facial nerve palsy, heart block. Investigate with chest radiograph, high-resolution computed tomography (HRCT), lung function, calcium, ECG and eye assessment; serum angiotensin-converting enzyme (ACE) may be raised but is neither sensitive nor specific. Confirm with a biopsy showing non-caseating granulomas when the picture is not classical, and exclude tuberculosis and lymphoma. Many remit spontaneously. Oral prednisolone is used for progressive symptomatic lung disease, hypercalcaemia, and cardiac, neurological or sight-threatening eye disease.",
    advanced:
      "The diagnosis rests on three things together: a compatible clinical and radiological picture, granulomas on histology, and exclusion of other granulomatous disease; none is sufficient alone, and classical Löfgren syndrome is accepted without biopsy. The radiographic stages describe patterns and do not imply that patients move through them in order. Steroids suppress granulomas and symptoms, but it has not been shown that they change the long-term course, which is why asymptomatic disease is observed.",
  },
  normal: {
    beginner: "When the body cannot quickly clear something, immune cells wall it off in a tight cluster. Once the threat has gone, the cluster breaks up.",
    student:
      "A granuloma is an organised collection of activated macrophages (epithelioid cells and multinucleate giant cells) surrounded by lymphocytes, formed when T helper cells respond to a persistent antigen. It normally resolves when the antigen is cleared.",
    advanced: "Activated macrophages express 1-alpha-hydroxylase, so granulomas can make active vitamin D outside the kidney, free of the usual feedback control.",
  },
  keyPoints: [
    "Bilateral hilar lymphadenopathy in a well young adult: think sarcoidosis, but exclude tuberculosis and lymphoma.",
    "Löfgren syndrome (erythema nodosum, BHL, ankle arthritis, fever) has a good outlook.",
    "Histology shows non-caseating granulomas.",
    "Check calcium, ECG and eyes in everyone: hypercalcaemia, heart block and uveitis can be silent.",
    "Observe if asymptomatic; steroids for threatened organs.",
  ],
  mechanism: [
    {
      id: "antigen",
      kind: "trigger",
      label: "Unknown trigger in a susceptible person",
      uncertain: true,
      why: {
        beginner: "Something breathed in is thought to set off the immune system in people whose genes make them prone, but it has never been identified.",
        student: "No causal agent has been established. Familial clustering, HLA associations and differences between populations point to inherited susceptibility; environmental and microbial antigens have been proposed.",
      },
      claims: ["RESP-SARC-010"],
    },
    {
      id: "tcell",
      kind: "process",
      label: "T helper cells and macrophages are activated",
      from: [{ id: "antigen", verb: "provokes an exaggerated response, in which", type: "causes" }],
      why: {
        beginner: "Immune cells gather in the lungs and keep signalling to each other.",
        student: "CD4 T helper 1 cells accumulate at sites of disease and release interferon gamma and interleukin 2; macrophages release tumour necrosis factor. Bronchoalveolar lavage shows a lymphocytosis with a raised CD4 to CD8 ratio.",
      },
      claims: ["RESP-SARC-010"],
    },
    {
      id: "gran",
      kind: "process",
      label: "Non-caseating granulomas form in nodes, lungs and other organs",
      from: [{ id: "tcell", verb: "organise into", type: "causes" }],
      predict: "A granuloma in tuberculosis has a dead, cheesy centre. What would you expect at the centre of a sarcoid granuloma, and why does that matter?",
      why: {
        beginner: "The cells form tight clumps. Unlike the clumps of tuberculosis, the middle is not dead tissue.",
        student: "Epithelioid macrophages and giant cells without central necrosis, distributed along lymphatics: hilar and mediastinal nodes, peribronchovascular and subpleural lung. Any organ can be involved.",
      },
      claims: ["RESP-SARC-010"],
    },
    {
      id: "bhl",
      kind: "lab",
      label: "Bilateral hilar lymphadenopathy, with or without lung infiltrates",
      from: [{ id: "gran", verb: "is seen on the chest radiograph as", type: "reveals" }],
      why: {
        beginner: "The swollen glands show as lumps on both sides of the heart on the X-ray.",
        student: "Staged on the radiograph: 0 normal; I nodes alone; II nodes with infiltrates; III infiltrates alone; IV fibrosis. Often an incidental finding.",
      },
      claims: ["RESP-SARC-010"],
    },
    {
      id: "chest",
      kind: "symptom",
      label: "Dry cough, breathlessness, fatigue",
      from: [{ id: "gran", verb: "in the lung causes", type: "causes" }],
      why: {
        beginner: "Clumps in the lung tissue and airways cause a tickly cough and breathlessness. Tiredness is common and can be the worst symptom.",
        student: "Interstitial granulomas reduce compliance and gas transfer; airway involvement causes cough and sometimes wheeze. Fatigue, fever, sweats and weight loss reflect systemic cytokine release.",
      },
      claims: ["RESP-SARC-010"],
    },
    {
      id: "skin",
      kind: "sign",
      label: "Erythema nodosum, lupus pernio, uveitis",
      from: [{ id: "gran", verb: "outside the chest shows as", type: "causes" }],
      why: {
        beginner: "Tender red lumps on the shins, purple patches on the nose and cheeks, or a painful red eye.",
        student: "Erythema nodosum is a reactive panniculitis without granulomas and marks acute disease with a good outlook. Lupus pernio (violaceous plaques on nose, cheeks and ears) contains granulomas and marks chronic disease. Anterior uveitis gives a painful red eye with photophobia.",
      },
      claims: ["RESP-SARC-010"],
    },
    {
      id: "calcium",
      kind: "lab",
      label: "Hypercalcaemia and raised serum ACE",
      from: [{ id: "gran", verb: "produce active vitamin D and ACE, giving", type: "causes" }],
      why: {
        beginner: "The clumps make extra active vitamin D, which pulls too much calcium into the blood.",
        student: "Macrophage 1-alpha-hydroxylase converts 25-hydroxyvitamin D to calcitriol without feedback control, increasing gut calcium absorption: hypercalciuria, hypercalcaemia and renal stones, with a suppressed parathyroid hormone. Epithelioid cells secrete ACE.",
      },
      claims: ["RESP-SARC-010"],
    },
    {
      id: "fibrosis",
      kind: "complication",
      label: "Pulmonary fibrosis and respiratory failure",
      from: [{ id: "gran", verb: "if persistent heal by scarring, causing", type: "risk" }],
      why: {
        beginner: "In a minority, long-lasting inflammation leaves the upper lungs scarred and stiff.",
        student: "Upper and mid-zone fibrosis with volume loss and traction bronchiectasis; pulmonary hypertension and aspergilloma in cavities may follow.",
      },
      claims: ["RESP-SARC-010"],
    },
    {
      id: "cardiac",
      kind: "complication",
      label: "Heart block, arrhythmia, nerve palsies",
      from: [{ id: "gran", verb: "in the heart or nervous system causes", type: "risk" }],
      why: {
        beginner: "Clumps in the heart's wiring can slow or disturb the heartbeat. Clumps on nerves can weaken the face.",
        student: "Granulomas in the conducting system and myocardium cause atrioventricular block, ventricular arrhythmia, cardiomyopathy and sudden death. Neurosarcoidosis most often causes facial nerve palsy; meningeal and pituitary disease also occur.",
      },
      claims: ["RESP-SARC-010"],
    },
  ],
  mindMap: [
    { label: "Lungs and nodes", items: ["Bilateral hilar lymphadenopathy", "Interstitial infiltrates", "Upper-zone fibrosis", "Restrictive defect"] },
    { label: "Skin", items: ["Erythema nodosum", "Lupus pernio", "Papules in scars and tattoos"] },
    { label: "Eyes and glands", items: ["Anterior uveitis", "Dry eyes", "Parotid enlargement", "Lacrimal gland enlargement"] },
    { label: "Other organs", items: ["Hypercalcaemia", "Renal stones", "Heart block", "Facial nerve palsy", "Hepatosplenomegaly", "Arthralgia"] },
    { label: "Named syndromes", items: ["Löfgren syndrome", "Heerfordt syndrome"] },
    { label: "Treatment", items: ["Observation", "Oral prednisolone", "Methotrexate", "Topical steroid eye drops"] },
  ],
  presentation: {
    symptoms: [
      { text: "None: found on a chest radiograph taken for another reason", node: "bhl" },
      { text: "Dry cough and exertional breathlessness", node: "chest", presents: ["cough", "breathlessness"] },
      { text: "Fatigue, low fever, night sweats, weight loss", node: "chest", presents: ["fatigue", "fever", "night-sweats"] },
      { text: "Painful red eye with blurred vision and dislike of light", node: "skin", presents: ["red-eye", "eye-pain-discomfort"] },
      { text: "Aching, swollen ankles or other joints", node: "skin", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "Palpitations, blackouts or dizzy spells", node: "cardiac", presents: ["palpitations"] },
    ],
    signs: [
      { text: "Tender red nodules on the shins", node: "skin", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Purple plaques on the nose, cheeks and ears", node: "skin" },
      { text: "Enlarged peripheral lymph nodes, parotid glands, liver or spleen", node: "gran", presents: ["lymphadenopathy"] },
      { text: "Chest often normal on examination; fine crackles if fibrosis has developed", node: "fibrosis" },
      { text: "Lower motor neurone facial weakness, sometimes on both sides", node: "cardiac" },
    ],
    labs: [
      { text: "Chest radiograph: bilateral hilar lymphadenopathy with or without infiltrates", node: "bhl" },
      { text: "Raised calcium with low parathyroid hormone; raised urinary calcium", node: "calcium" },
      { text: "Raised serum ACE in some", node: "calcium" },
      { text: "Restrictive spirometry with reduced transfer factor", node: "fibrosis" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Chest radiograph",
        shows: {
          beginner: "Swollen glands on both sides of the chest, sometimes with speckled shadowing in the lungs.",
          student: "Symmetrical BHL with or without mid and upper zone reticulonodular shadowing. Asymmetrical or unilateral nodes make lymphoma, tuberculosis or cancer more likely.",
        },
        node: "bhl",
        claims: ["RESP-SARC-001"],
      },
      { test: "Bloods: FBC, renal function, liver tests, calcium; serum ACE as supporting evidence only", shows: "Hypercalcaemia, renal or liver involvement, lymphopenia. A normal ACE does not exclude sarcoidosis and a raised one does not prove it.", node: "calcium", claims: ["RESP-SARC-001", "RESP-SARC-020"] },
      { test: "12-lead ECG, and eye assessment including slit lamp examination if there are any eye symptoms", shows: "Conduction block or arrhythmia; uveitis.", node: "cardiac", claims: ["RESP-SARC-001", "RESP-SARC-020"] },
    ],
    confirmatory: [
      { test: "Spirometry with transfer factor", shows: "Baseline and progression: restriction and reduced gas transfer, sometimes airflow obstruction.", node: "fibrosis", claims: ["RESP-SARC-001", "RESP-SARC-020"] },
      { test: "High-resolution CT of the chest", shows: "Nodes and small nodules along the bronchovascular bundles and fissures, mainly in the upper and mid zones; fibrosis.", node: "gran", claims: ["RESP-SARC-020"] },
      { test: "Tests to exclude tuberculosis: sputum or lavage for acid-fast bacilli and culture, interferon gamma release assay", shows: "The main infective mimic, which must be excluded before steroids.", node: "gran", claims: ["RESP-SARC-020"] },
    ],
    definitive: [
      { test: "Biopsy of the most accessible site: endobronchial ultrasound-guided node sampling, bronchial or transbronchial biopsy, or skin lesion (not erythema nodosum)", shows: "Non-caseating granulomas with negative stains and cultures for mycobacteria and fungi. Not required for classical Löfgren syndrome.", node: "gran", claims: ["RESP-SARC-020"] },
      { test: "Cardiac MRI, ambulatory ECG or echocardiography when cardiac involvement is suspected", shows: "Myocardial inflammation or scar, arrhythmia, impaired ventricular function.", node: "cardiac", claims: ["RESP-SARC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Same-day ophthalmology for a painful red eye or visual loss; urgent cardiology for syncope, palpitations or heart block; treat symptomatic hypercalcaemia with intravenous fluids and steroids", claims: ["RESP-SARC-020"] },
    ],
    firstLine: [
      { action: "Asymptomatic hilar lymphadenopathy or mild disease with normal lung function: observe with clinical review, radiograph and lung function, because most remit spontaneously", claims: ["RESP-SARC-001", "RESP-SARC-020"] },
      { action: "Löfgren syndrome: rest and non-steroidal anti-inflammatory drugs for erythema nodosum and joint pain", claims: ["RESP-SARC-020"] },
      { action: "Avoid calcium and vitamin D supplements unless a specialist advises them; stop smoking", claims: ["RESP-SARC-020"] },
    ],
    definitive: [
      { action: "Oral prednisolone, tapered over months, for progressive or symptomatic parenchymal lung disease, hypercalcaemia, cardiac or neurological involvement, or eye disease not controlled by drops; give bone protection and monitor glucose and blood pressure", claims: ["RESP-SARC-001", "RESP-SARC-020"] },
      { action: "Topical steroids for anterior uveitis and limited skin disease, under specialist care", claims: ["RESP-SARC-020"] },
    ],
    escalation: [
      { action: "Steroid-dependent or refractory disease: methotrexate or another steroid-sparing agent, and biological therapy in specialist centres", claims: ["RESP-SARC-001", "RESP-SARC-020"] },
      { action: "Advanced disease: pacemaker or implantable defibrillator for cardiac sarcoidosis; oxygen and referral for lung transplantation in end-stage fibrosis", claims: ["RESP-SARC-020"] },
    ],
  },
  reasoning: [
    { answer: "Granulomas are a normal way of containing an antigen that cannot be cleared, and resolve when it has gone." },
    { answer: "An unidentified trigger provokes a persistent T helper cell and macrophage response that forms non-caseating granulomas." },
    { answer: "Granulomas enlarge nodes, infiltrate the lung and other organs, make active vitamin D, and may heal by fibrosis." },
    { answer: "Often incidental BHL; otherwise dry cough, breathlessness and fatigue, or erythema nodosum, uveitis, hypercalcaemia or a facial palsy." },
    { answer: "Tuberculosis, lymphoma, lung cancer with nodal spread, hypersensitivity pneumonitis, pneumoconiosis including berylliosis, fungal infection." },
    { answer: "Syncope or heart block, painful red eye or visual loss, symptomatic hypercalcaemia, neurological deficit, falling lung function." },
    { answer: "Confirm the diagnosis and exclude mimics, screen silent organs, observe mild disease, and reserve steroids for organs at risk." },
    { answer: "Which organs are involved, whether lung function is falling, the calcium, and whether tuberculosis has been excluded." },
  ],
  twist: {
    change: "At her follow-up visit the same woman mentions two brief blackouts. Her ECG shows complete heart block.",
    consequence: "Cardiac sarcoidosis is now likely, and it can cause sudden death. She needs admission under cardiology, monitoring, cardiac imaging, probable pacing or a defibrillator, and immunosuppression. Observation is no longer appropriate.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with sarcoidosis develops hypercalcaemia, and what the parathyroid hormone level will be.",
      prompt: "Which enzyme do activated macrophages express?",
      keyPoints: ["Granuloma macrophages express 1-alpha-hydroxylase", "They convert 25-hydroxyvitamin D to calcitriol without feedback", "Gut calcium absorption rises", "Parathyroid hormone is suppressed"],
      model: "Activated macrophages in granulomas contain 1-alpha-hydroxylase and make calcitriol outside the kidney, unregulated by parathyroid hormone or calcium. Calcitriol increases intestinal calcium absorption, raising urinary and then serum calcium. The parathyroid glands respond appropriately, so parathyroid hormone is low.",
      rule: "Granulomas make vitamin D: high calcium, low PTH.",
    },
    q2: {
      kind: "recognition",
      stem: "A 40-year-old man has fever, swelling of both parotid glands, a painful red eye and weakness of the right side of his face involving the forehead.",
      prompt: "What is the syndrome and the underlying disease?",
      keyPoints: ["Parotid enlargement", "Anterior uveitis", "Facial nerve palsy", "Fever: Heerfordt syndrome, a presentation of sarcoidosis"],
      model: "Heerfordt syndrome (uveoparotid fever): parotid enlargement, uveitis, fever and facial nerve palsy, due to sarcoidosis.",
      answerLabel: "Heerfordt syndrome (sarcoidosis)",
      rule: "Parotids, uveitis and facial palsy: sarcoidosis.",
    },
    q3: {
      kind: "investigation",
      stem: "A 38-year-old man has a dry cough and fatigue. CT shows symmetrical hilar and mediastinal lymphadenopathy with small perilymphatic nodules. Serum ACE is mildly raised. He has no skin lesions.",
      lead: "Which investigation will confirm the diagnosis?",
      options: [
        { text: "Endobronchial ultrasound-guided lymph node sampling", why: "Correct. Histology showing non-caseating granulomas, with cultures to exclude infection." },
        { text: "Repeat serum ACE in three months", why: "Neither sensitive nor specific; it cannot confirm the diagnosis.", errorType: "knowledge" },
        { text: "Tuberculin skin test", why: "Often negative in sarcoidosis, but that does not prove it.", errorType: "application" },
        { text: "Antineutrophil cytoplasmic antibodies", why: "A test for vasculitis.", errorType: "discrimination" },
        { text: "Serum calcium", why: "Part of the work-up, but hypercalcaemia has many causes.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Without classical Löfgren syndrome, tissue is needed, both to show granulomas and to exclude lymphoma and tuberculosis.",
      rule: "Not classical: get tissue.",
    },
    q4: {
      kind: "management",
      stem: "A 29-year-old woman has bilateral hilar lymphadenopathy found on a pre-employment radiograph. She has no symptoms. Lung function, calcium, ECG and eye examination are normal.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Observation with regular review", why: "Correct. Asymptomatic nodal disease usually remits without treatment." },
        { text: "Oral prednisolone for six months", why: "Steroid harms without evidence of benefit in asymptomatic disease.", errorType: "application" },
        { text: "Methotrexate", why: "A second-line steroid-sparing agent for refractory disease.", errorType: "sequencing" },
        { text: "Empirical antituberculous treatment", why: "There is no evidence of tuberculosis.", errorType: "discrimination" },
        { text: "Inhaled corticosteroid", why: "No established role in asymptomatic nodal disease.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Treatment is reserved for symptoms or threatened organs; she needs follow-up to detect progression.",
      rule: "No symptoms, no organ at risk: watch.",
    },
    q5: {
      kind: "discrimination",
      stem: "Two patients have hilar lymphadenopathy. In one, the nodes are enlarged on the right only, with weight loss, drenching night sweats and a raised lactate dehydrogenase.",
      lead: "Which diagnosis should be pursued first in that patient?",
      options: [
        { text: "Lymphoma", why: "Correct. Asymmetrical nodes with B symptoms need biopsy to exclude lymphoma." },
        { text: "Sarcoidosis", why: "Typically symmetrical, and the patient is often well.", errorType: "discrimination" },
        { text: "Löfgren syndrome", why: "Requires erythema nodosum and joint symptoms with bilateral nodes.", errorType: "reading" },
        { text: "Asthma", why: "Does not cause lymphadenopathy.", errorType: "knowledge" },
        { text: "Pulmonary embolism", why: "Does not cause lymphadenopathy or this time course.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Unilateral or asymmetrical hilar enlargement is a warning against assuming sarcoidosis; tuberculosis and lung cancer are the other main causes.",
      rule: "One-sided hilar nodes are not sarcoidosis until biopsied.",
    },
  },
  levels: {
    "Unknown trigger in a susceptible person": { beginner: "An unknown trigger" },
    "T helper cells and macrophages are activated": { beginner: "Immune cells switch on and gather" },
    "Non-caseating granulomas form in nodes, lungs and other organs": { beginner: "Clumps of immune cells form" },
    "Bilateral hilar lymphadenopathy, with or without lung infiltrates": { beginner: "Swollen glands on both sides of the chest" },
    "Dry cough, breathlessness, fatigue": { beginner: "Dry cough, breathless, tired" },
    "Erythema nodosum, lupus pernio, uveitis": { beginner: "Sore red shins, skin patches, red eye" },
    "Hypercalcaemia and raised serum ACE": { beginner: "High calcium in the blood" },
    "Pulmonary fibrosis and respiratory failure": { beginner: "Scarred lungs" },
    "Heart block, arrhythmia, nerve palsies": { beginner: "Heart rhythm and nerve problems" },
  },
  enquiry: {
    opening: "Sarcoidosis was described well over a century ago, and its granulomas look as if they are containing something. What that something is has never been found.",
    questions: [
      {
        question: "What triggers the granulomas of sarcoidosis?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows. The best guess is that something breathed in, perhaps a germ or a dust, sets off an overreaction in people whose genes make them prone.",
          student: "The pattern of disease (lungs, eyes and skin, all exposed to the environment) and clustering in families and in some occupations suggest an inhaled antigen acting on inherited susceptibility. Mycobacterial and other bacterial components have been proposed, but no organism can be cultured and the disease is not contagious.",
          advanced: "It may not be one disease with one cause: different antigens could produce the same granulomatous response in people with particular HLA types, which would explain why associations differ between populations and why acute and chronic forms behave so differently. Persistence may reflect failure to clear an antigen or failure to switch off the immune response once it has gone.",
        },
        discriminate: "Identify an antigen to which T cells from affected tissue respond specifically, and show that it is absent from the tissue of people without the disease.",
        limits: "Proposed triggers come from association studies and laboratory findings that have not been consistently reproduced.",
        claims: ["RESP-SARC-010"],
      },
      {
        question: "Do steroids change the long-term course, or only suppress it while they are taken?",
        status: "debated",
        answer: {
          beginner: "Steroids shrink the clumps and ease symptoms. Whether they prevent scarring years later is not certain, and they have many side effects, so they are kept for people who need them.",
          student: "Corticosteroids improve symptoms, radiographic appearance and lung function in the short term. Evidence that they prevent fibrosis or improve long-term outcome is limited, and relapse on stopping is common, so the decision to treat is based on symptoms and organs at risk.",
          advanced: "Because many patients remit spontaneously, uncontrolled improvement on treatment proves little. It has even been suggested that suppressing the response could delay clearance of the putative antigen, though this is unproven. The lowest effective dose and the right duration are also unsettled.",
        },
        discriminate: "Long-term randomised comparison of early treatment against observation in patients with mild progressive disease, with fibrosis as the outcome.",
        limits: "Few long trials exist, and they used differing doses and patient groups.",
        claims: ["RESP-SARC-010"],
      },
    ],
  },
  sources: [S.cksSarcoid, S.ukGuidance, S.textbook],
  claims: [
    { id: "RESP-SARC-010", text: "Granuloma formation and immunology, epidemiology, distribution of disease, radiographic stages, pulmonary and extrapulmonary features including Löfgren and Heerfordt syndromes, mechanism of hypercalcaemia, cardiac and neurological involvement, differential diagnosis of hilar lymphadenopathy, and the state of knowledge about cause and the long-term effect of steroids. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RESP-SARC-001", text: "Sarcoidosis is a multisystem disease of non-caseating granulomas, affecting the lungs in about 90%, then skin, eyes, nervous system, liver and heart. About two-thirds remit within 2 to 5 years, mostly without treatment; about 25% develop residual fibrosis and 10 to 30% have chronic disease needing prolonged treatment. It presents with breathlessness, cough, wheeze, chest pain, skin or eye changes, or as an incidental chest X-ray finding. Offer a chest X-ray (which also stages disease); lung function, bloods and a 12-lead ECG help. Refer to the relevant specialist to confirm, decide on treatment and monitor. Stage I disease is monitored for up to 2 years; stages II to IV and significant extrapulmonary disease need longer-term monitoring (at least every 6 months for extrapulmonary). First line is corticosteroids (topical or oral), then immunosuppressants, then biologics.", source: "nice-cks-sarcoidosis", locator: "CKS Sarcoidosis: Summary", review: "unreviewed" },
    { id: "RESP-SARC-020", text: "Limited value of serum ACE; high-resolution CT; tuberculosis exclusion; biopsy site choice; cardiac imaging; urgent ophthalmology, cardiology and hypercalcaemia management; Lofgren syndrome treatment; avoiding calcium and vitamin D supplements; indications for prednisolone; devices and transplantation in advanced disease. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
