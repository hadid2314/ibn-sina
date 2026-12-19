import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Meningitis, centred on acute bacterial meningitis with viral meningitis as the main contrast.
 * Teaching draft, not clinically reviewed. Antibiotic choices and timings not yet checked against UK guidance.
 */
export const meningitis: TopicPage = {
  slug: "meningitis",
  vignette: {
    text:
      "A 19-year-old student in her first term at university is brought in by flatmates. She went to bed yesterday with what she thought was flu and this morning has a severe headache, cannot bear the light and has vomited twice. Her temperature is 39.2 °C, heart rate 124 beats per minute and she is slow to answer questions. Flexing her neck is resisted, and there are a few small purple spots on her shins that do not fade under a glass.",
    question: "Which finding makes this an emergency measured in minutes, and what should not be allowed to delay treatment?",
    reveal:
      "Bacterial meningitis with meningococcal sepsis. The non-blanching rash means bacteria are in the bloodstream and she can deteriorate very quickly. She needs blood cultures and intravenous ceftriaxone at once, with fluid resuscitation and senior help; a lumbar puncture is done only if it is safe and must never hold up the antibiotic. The case is notified so that close contacts can be given prophylaxis.",
  },
  summary: {
    beginner:
      "The brain and spinal cord are wrapped in thin layers called the meninges. Meningitis is an infection of these layers. Viruses cause a milder illness that usually gets better on its own. Bacteria cause a dangerous illness that can kill within hours, so antibiotics are given straight away. Warning signs are fever, bad headache, a stiff neck, dislike of light and a rash that does not fade when pressed.",
    student:
      "Meningitis is inflammation of the leptomeninges and cerebrospinal fluid (CSF). Bacterial causes: Neisseria meningitidis and Streptococcus pneumoniae in children and adults; group B streptococcus, Escherichia coli and Listeria in neonates; Listeria also in older and immunocompromised people. Viral causes: enteroviruses, herpes simplex and varicella zoster. Features: fever, headache, neck stiffness, photophobia, altered mental state; a non-blanching rash signals meningococcal septicaemia. Take blood cultures and give intravenous (IV) ceftriaxone without delay, with amoxicillin if Listeria is possible and dexamethasone when bacterial meningitis is strongly suspected. Lumbar puncture (LP) confirms the diagnosis: bacterial CSF has neutrophils, high protein and low glucose. Notify public health.",
    advanced:
      "Much of the damage is done by the host response: bacterial cell wall products released in the subarachnoid space, particularly after antibiotic lysis, drive cytokine release, breakdown of the blood-brain barrier, vasogenic and cytotoxic oedema, vasculitis of vessels crossing the subarachnoid space and impaired CSF absorption. This is the rationale for dexamethasone given with or just before the first antibiotic dose, with the clearest benefit in pneumococcal disease. The classic triad of fever, neck stiffness and altered mental state is present in only a minority; partially treated cases can show a lymphocytic CSF.",
  },
  normal: {
    beginner: "The brain is protected by a barrier that keeps germs in the blood from reaching it, and it floats in clear, sterile fluid.",
    student:
      "CSF occupies the subarachnoid space between arachnoid and pia. It is normally clear and acellular, with low protein and a glucose concentration around two-thirds of blood glucose. The blood-brain and blood-CSF barriers restrict entry of organisms and of immune cells.",
    advanced: "CSF contains little complement or immunoglobulin, so once organisms cross the barrier they multiply with little early opposition.",
  },
  keyPoints: [
    "Fever, headache, neck stiffness, photophobia or altered mental state: suspect meningitis.",
    "A non-blanching rash means meningococcal septicaemia until proven otherwise.",
    "Antibiotics are never delayed for lumbar puncture or imaging.",
    "Bacterial CSF: turbid, neutrophils, high protein, low glucose.",
    "Notifiable disease: close contacts of meningococcal cases need prophylaxis.",
  ],
  mechanism: [
    {
      id: "carriage",
      kind: "trigger",
      label: "Nasopharyngeal carriage or nearby infection, with a susceptible host",
      why: {
        beginner: "The germs often live harmlessly in the nose and throat. Close living, a recent virus or weak immunity lets them invade.",
        student: "Risk factors: extremes of age, crowded living (students, military recruits), asplenia, complement deficiency, immunosuppression, cochlear implants, skull fracture or CSF leak, otitis media or sinusitis.",
      },
      claims: ["NEU-MEN-010"],
    },
    {
      id: "invade",
      kind: "process",
      label: "Bacteraemia and crossing of the blood-brain barrier",
      from: [{ id: "carriage", verb: "allows mucosal invasion, then", type: "causes" }],
      why: {
        beginner: "The bacteria get into the blood and then through the barrier into the fluid around the brain.",
        student: "Encapsulated organisms evade complement and phagocytosis in blood, then cross at the choroid plexus or cerebral capillaries. Direct spread from the ear, sinuses or a skull defect is the other route.",
      },
      claims: ["NEU-MEN-010"],
    },
    {
      id: "inflame",
      kind: "process",
      label: "Inflammation in the subarachnoid space",
      from: [{ id: "invade", verb: "triggers", type: "causes" }],
      predict: "Neutrophils pour into the CSF and bacteria use up nutrients. What will happen to CSF protein and glucose?",
      why: {
        beginner: "The body floods the fluid with white cells. The battle makes the linings swell and leak.",
        student: "Cell wall components provoke cytokine release; neutrophils enter, the barrier becomes leaky and protein rises. Glucose falls through consumption and impaired transport.",
      },
      claims: ["NEU-MEN-010"],
    },
    {
      id: "meningism",
      kind: "symptom",
      label: "Headache, neck stiffness, photophobia, fever",
      from: [{ id: "inflame", verb: "irritates the meninges, causing", type: "causes" }],
      why: {
        beginner: "The inflamed linings hurt when stretched, so the neck is held stiff and light is painful.",
        student: "Inflamed meninges are pain-sensitive; flexing the neck or straightening the knee with the hip flexed stretches them (Kernig and Brudzinski signs, which are specific but insensitive).",
      },
      claims: ["NEU-MEN-010"],
    },
    {
      id: "csf",
      kind: "lab",
      label: "CSF: neutrophils, high protein, low glucose",
      from: [{ id: "inflame", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A sample of the fluid looks cloudy and is full of white cells.",
        student: "Bacterial: turbid, neutrophil predominance, raised protein, CSF glucose less than about half the paired blood value. Viral: clear, lymphocytes, normal or mildly raised protein, normal glucose. Tuberculous: lymphocytes, very high protein, low glucose.",
      },
      claims: ["NEU-MEN-010"],
    },
    {
      id: "rash",
      kind: "sign",
      label: "Non-blanching petechial or purpuric rash",
      from: [{ id: "invade", verb: "in meningococcal septicaemia causes", type: "causes" }],
      why: {
        beginner: "Meningococcal bacteria in the blood damage small vessels, which leak blood into the skin.",
        student: "Endotoxin causes endothelial injury, capillary leak and disseminated intravascular coagulation; skin haemorrhages do not blanch. It marks septicaemia and may occur without meningitis.",
      },
      claims: ["NEU-MEN-010"],
    },
    {
      id: "oedema",
      kind: "process",
      label: "Cerebral oedema and raised intracranial pressure",
      from: [{ id: "inflame", verb: "causes barrier breakdown and", type: "causes" }],
      why: "Vasogenic oedema from the leaky barrier, cytotoxic oedema from ischaemia and impaired CSF absorption all raise pressure, causing drowsiness, seizures and focal signs.",
      claims: ["NEU-MEN-010"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Septic shock and multi-organ failure",
      from: [{ id: "rash", verb: "signals risk of", type: "risk" }],
      why: "Capillary leak and myocardial depression cause shock; adrenal haemorrhage and limb ischaemia are recognised in fulminant meningococcal disease.",
      claims: ["NEU-MEN-010"],
    },
    {
      id: "sequelae",
      kind: "complication",
      label: "Hearing loss, seizures, hydrocephalus, cognitive impairment",
      from: [{ id: "oedema", verb: "and spread of inflammation lead to", type: "risk" }],
      why: {
        beginner: "Inflammation can damage the inner ear and the brain, leaving deafness or learning problems.",
        student: "Infection reaches the cochlea causing sensorineural hearing loss; vasculitis causes infarcts; exudate blocks CSF pathways causing hydrocephalus.",
      },
      claims: ["NEU-MEN-010"],
    },
  ],
  mindMap: [
    { label: "Bacterial causes", items: ["Neisseria meningitidis", "Streptococcus pneumoniae", "Haemophilus influenzae type b (rare since vaccination)", "Group B streptococcus (neonates)", "Escherichia coli (neonates)", "Listeria monocytogenes"] },
    { label: "Other causes", items: ["Enteroviruses", "Herpes simplex virus", "Varicella zoster virus", "Tuberculosis", "Cryptococcus in HIV", "Malignant and drug-induced"] },
    { label: "In infants", items: ["Poor feeding", "Irritability or lethargy", "High-pitched cry", "Bulging fontanelle", "Fever or low temperature"] },
    { label: "Treatment", items: ["Ceftriaxone", "Amoxicillin for Listeria cover", "Dexamethasone", "Fluid resuscitation", "Aciclovir if encephalitis possible"] },
    { label: "Public health", items: ["Notify the health protection team", "Antibiotic prophylaxis for close contacts", "Vaccination"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fever", node: "meningism", presents: ["fever"] },
      { text: "Severe headache", node: "meningism", presents: ["headache"] },
      { text: "Neck stiffness and photophobia", node: "meningism", presents: ["neck-pain-stiffness"] },
      { text: "Vomiting", node: "oedema", presents: ["vomiting"] },
      { text: "Drowsiness or confusion", node: "oedema", presents: ["confusion-acute-and-chronic", "decreased-loss-of-consciousness"] },
      { text: "Seizures", node: "oedema", presents: ["fits-seizures"] },
    ],
    signs: [
      { text: "Non-blanching rash", node: "rash", presents: ["purpuric-petechial-rash"] },
      { text: "Kernig and Brudzinski signs", node: "meningism" },
      { text: "Tachycardia, cold peripheries, prolonged capillary refill, hypotension (late)", node: "shock" },
      { text: "Infants: bulging fontanelle, irritability, poor feeding", node: "oedema" },
    ],
    labs: [
      { text: "Raised white cell count and C-reactive protein; lactate raised in sepsis", node: "invade" },
      { text: "Bacterial CSF: turbid, neutrophils, high protein, low glucose", node: "csf" },
      { text: "Abnormal clotting and low platelets in meningococcal sepsis", node: "rash" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Blood cultures, full blood count, C-reactive protein, urea and electrolytes, glucose, clotting, lactate",
        shows: {
          beginner: "Looks for the germ in the blood and for signs that organs are under strain. Blood sugar is needed to interpret the spinal fluid.",
          student: "Cultures before antibiotics if this causes no delay. Paired blood glucose is needed to interpret CSF glucose; clotting and platelets determine whether LP is safe.",
        },
        node: "invade",
        claims: ["NEU-MEN-001", "NEU-MEN-020"],
      },
      { test: "Whole-blood PCR for meningococcus and pneumococcus, a bacterial throat swab for meningococcal culture, and an HIV test", shows: "PCR remains positive after antibiotics have been started. A normal CRP, procalcitonin or white cell count does not rule out bacterial meningitis.", node: "invade", claims: ["NEU-MEN-001"] },
    ],
    confirmatory: [
      {
        test: "Lumbar puncture: microscopy and Gram stain, culture, protein, glucose, bacterial and viral PCR",
        shows: "Confirms meningitis and identifies the organism. Do it before antibiotics if safe and it will not significantly delay them, otherwise as soon as possible afterwards. Not with extensive or spreading purpura, infection at the site, or signs of raised pressure; stabilise airway, breathing, shock, seizures and bleeding risk first. Measure blood glucose just before, and have cell counts, protein and glucose back within 4 hours.",
        node: "csf",
        claims: ["NEU-MEN-001"],
      },
    ],
    definitive: [
      { test: "CT head not routinely before LP; image when there are risk factors for a space-occupying lesion or signs of raised pressure", shows: "New focal features (including seizures or posturing), abnormal pupils, GCS 9 or less, or a sustained or rapid fall in consciousness. Take bloods, give antibiotics and stabilise before imaging. A normal CT does not exclude raised pressure, and imaging must not delay antibiotics.", node: "oedema", claims: ["NEU-MEN-001", "NEU-MEN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE, senior help and IV ceftriaxone (highest BNF dose) within 1 hour of arrival, after blood tests and, if it causes no significant delay, lumbar puncture; get infection specialist advice in every case", claims: ["NEU-MEN-001"] },
      { action: "In the community: emergency transfer; for strongly suspected meningococcal disease give IV or IM ceftriaxone or benzylpenicillin unless it would delay transfer (for meningitis without a rash, only if transfer will be significantly delayed); not if severely allergic", claims: ["NEU-MEN-001"] },
      { action: "Treat shock with fluid resuscitation and early critical care involvement", claims: ["NEU-MEN-020"] },
    ],
    firstLine: [
      { action: "Add IV amoxicillin when there are risk factors for Listeria (for example older adults, immunocompromise, pregnancy, young infants)", claims: ["NEU-MEN-001"] },
      { action: "IV dexamethasone (over 3 months of age) with or before the first antibiotic dose when bacterial meningitis is strongly suspected, never delaying antibiotics; continue if pneumococcus or Haemophilus influenzae type b is found, stop for other organisms; not routinely in meningococcal disease", claims: ["NEU-MEN-001"] },
      { action: "IV aciclovir is not routine: add it only when herpes simplex encephalitis is strongly suspected", claims: ["NEU-MEN-001"] },
    ],
    definitive: [
      { action: "Tailor to the organism with infection specialist advice: meningococcus 5 days, Haemophilus 7 to 10 days, pneumococcus 10 days, group B streptococcus 14 days, Listeria (amoxicillin) and coliforms 21 days; culture-negative bacterial meningitis 10 days; viral meningitis needs supportive care only", claims: ["NEU-MEN-001"] },
      { action: "Notify the local health protection team urgently on clinical suspicion; close contacts of meningococcal disease are offered antibiotic prophylaxis (ciprofloxacin is usual)", claims: ["NEU-MEN-020"] },
    ],
    escalation: [
      { action: "Falling conscious level, seizures or shock: critical care, airway protection and management of raised intracranial pressure", claims: ["NEU-MEN-020"] },
      { action: "After bacterial meningitis: hearing test within weeks of discharge and follow-up for neurological and psychological sequelae", claims: ["NEU-MEN-020"] },
    ],
  },
  reasoning: [
    { answer: "The CSF is sterile and protected by the blood-brain barrier, but has few immune defences of its own." },
    { answer: "Organisms from the nasopharynx or a nearby focus reach the CSF and multiply." },
    { answer: "The inflammatory response causes meningeal irritation, cerebral oedema, vasculitis and, with meningococcus, septic shock." },
    { answer: "Fever, headache, neck stiffness, photophobia and altered mental state; a non-blanching rash; non-specific illness in infants." },
    { answer: "Encephalitis, subarachnoid haemorrhage, migraine, brain abscess, sepsis from another source, other causes of a purpuric rash." },
    { answer: "Non-blanching rash, shock, reduced conscious level, seizures or focal signs." },
    { answer: "Antibiotics first and fast, steroids for likely bacterial disease, confirm with LP when safe, protect contacts." },
    { answer: "Age and immune status change the antibiotic; signs of raised pressure or sepsis defer the LP; clear lymphocytic CSF in a well patient points to a viral cause." },
  ],
  twist: {
    change: "The patient is afebrile and well in herself; the headache reached its worst within seconds while she was lifting weights, and the neck stiffness came on some hours later. There is no rash.",
    consequence: "A thunderclap onset points to subarachnoid haemorrhage, where blood irritates the meninges. The first test is an urgent CT head rather than antibiotics and LP.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why CSF glucose is low and protein is high in bacterial meningitis but glucose is normal in viral meningitis.",
      prompt: "Think about what is consuming glucose and what the barrier is doing.",
      keyPoints: ["Bacteria and neutrophils consume glucose", "Inflammation impairs glucose transport into CSF", "Leaky barrier lets plasma protein in", "Viral infection provokes a milder, lymphocytic response"],
      model: "In bacterial meningitis large numbers of bacteria and neutrophils metabolise glucose while inflammation impairs its transport across the barrier, so CSF glucose falls below about half the blood level. The same inflammation makes the barrier leaky, so protein rises. Viral meningitis causes a milder lymphocytic response with little glucose consumption and less barrier damage.",
      rule: "Low glucose means something is eating it: bacteria, tuberculosis or fungi.",
    },
    q2: {
      kind: "recognition",
      stem: "CSF from a febrile adult is clear. White cells are raised and mostly lymphocytes, protein is slightly raised and the CSF to blood glucose ratio is normal. Gram stain shows no organisms.",
      prompt: "What is the most likely type of meningitis?",
      keyPoints: ["Clear fluid", "Lymphocytes", "Normal glucose ratio", "Negative Gram stain"],
      model: "Viral meningitis, most often an enterovirus. Tuberculous meningitis is also lymphocytic but has a low glucose and very high protein.",
      answerLabel: "Viral meningitis",
      rule: "Lymphocytes with normal glucose: viral.",
    },
    q3: {
      kind: "management",
      stem: "A 20-year-old arrives with fever, neck stiffness, a spreading purpuric rash and a blood pressure of 84/50 mmHg.",
      lead: "What is the most appropriate immediate action?",
      options: [
        { text: "Blood cultures, IV ceftriaxone and fluid resuscitation now", why: "Correct. Meningococcal sepsis with shock: treat at once and defer LP." },
        { text: "Lumbar puncture before antibiotics", why: "Shock and spreading purpura are contraindications, and LP must never delay antibiotics.", errorType: "sequencing" },
        { text: "CT head, then decide", why: "Imaging delays life-saving treatment.", errorType: "sequencing" },
        { text: "Oral amoxicillin and review in the morning", why: "Fails to recognise a life-threatening illness.", errorType: "threshold" },
        { text: "IV aciclovir alone", why: "Treats herpes encephalitis, not meningococcal sepsis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Antibiotics and resuscitation take priority; the diagnosis can be confirmed by blood culture and PCR.",
      rule: "Rash plus shock: treat, do not tap.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 72-year-old on prednisolone for polymyalgia has suspected bacterial meningitis. Ceftriaxone has been prescribed.",
      lead: "Which antibiotic should be added?",
      options: [
        { text: "Amoxicillin", why: "Correct. Cephalosporins do not cover Listeria, which is a risk in older and immunosuppressed people." },
        { text: "Metronidazole", why: "Covers anaerobes, not Listeria.", errorType: "knowledge" },
        { text: "Gentamicin alone", why: "Poor CSF penetration and not the standard addition.", errorType: "knowledge" },
        { text: "Clarithromycin", why: "Not used for meningitis.", errorType: "guessing" },
        { text: "No addition is needed", why: "Misses the gap in cephalosporin cover.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Listeria monocytogenes is intrinsically resistant to cephalosporins.",
      rule: "Old, young or immunosuppressed: add amoxicillin for Listeria.",
    },
    q5: {
      kind: "management",
      stem: "A student is confirmed to have meningococcal meningitis. Her boyfriend, who stayed with her all week, is well.",
      lead: "What should he be offered?",
      options: [
        { text: "Antibiotic prophylaxis arranged through the health protection team", why: "Correct. Prolonged close contacts are offered prophylaxis, usually ciprofloxacin, to clear carriage." },
        { text: "Reassurance only", why: "Close contacts have a raised risk in the days after a case.", errorType: "knowledge" },
        { text: "Admission for IV ceftriaxone", why: "He is well; treatment doses are not needed.", errorType: "threshold" },
        { text: "Lumbar puncture", why: "Not indicated in a well contact.", errorType: "application" },
        { text: "A throat swab, with treatment only if positive", why: "Prophylaxis is not delayed for swabs.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Prophylaxis eradicates nasopharyngeal carriage in household-type contacts; vaccination may also be offered depending on the serogroup.",
      rule: "Notify, then protect the household.",
    },
  },
  levels: {
    "Nasopharyngeal carriage or nearby infection, with a susceptible host": { beginner: "Germs in the nose and throat get a chance to invade" },
    "Bacteraemia and crossing of the blood-brain barrier": { beginner: "Bacteria enter the blood, then the brain's fluid" },
    "Inflammation in the subarachnoid space": { beginner: "The linings of the brain become inflamed" },
    "Headache, neck stiffness, photophobia, fever": { beginner: "Headache, stiff neck, light hurts, fever" },
    "CSF: neutrophils, high protein, low glucose": { beginner: "Spinal fluid is cloudy with white cells" },
    "Non-blanching petechial or purpuric rash": { beginner: "Spots that do not fade under a glass" },
    "Cerebral oedema and raised intracranial pressure": { beginner: "The brain swells" },
    "Septic shock and multi-organ failure": { beginner: "Blood pressure collapses" },
    "Hearing loss, seizures, hydrocephalus, cognitive impairment": { beginner: "Deafness, fits or lasting brain injury" },
  },
  enquiry: {
    opening: "Killing the bacteria quickly is essential, yet killing them releases the very fragments that inflame the brain.",
    questions: [
      {
        question: "Why would a steroid, which damps immunity, help in a bacterial infection?",
        status: "established",
        answer: {
          beginner: "Much of the harm comes from the body's own over-strong reaction. A steroid given at the start calms that reaction while the antibiotic deals with the germs.",
          student: "Antibiotic lysis releases cell wall components that amplify cytokine release in the CSF. Dexamethasone given with or just before the first dose blunts this, and in adults with pneumococcal meningitis in high-income settings it reduces death and hearing loss.",
          advanced: "Benefit is organism- and setting-dependent: it is least clear for meningococcal disease and in settings with late presentation or high HIV prevalence. Timing matters because steroids given long after the first antibiotic dose miss the inflammatory surge.",
        },
        discriminate: "Outcomes compared by organism and by the timing of the steroid relative to the first antibiotic dose.",
        limits: "The time window after which steroids no longer help is defined by convention rather than by precise trial evidence, so no cut-off is given here.",
        claims: ["NEU-MEN-010", "NEU-MEN-020"],
      },
    ],
  },
  sources: [S.ng240, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-MEN-010", text: "Causative organisms by age, routes of CNS invasion, the inflammatory basis of meningism, cerebral oedema and sequelae, CSF patterns in bacterial, viral and tuberculous meningitis, the mechanism of the meningococcal rash and shock, and the rationale for adjunctive dexamethasone. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-MEN-001", text: "Emergency transfer; pre-hospital IV or IM ceftriaxone or benzylpenicillin for strongly suspected meningococcal disease unless it delays transfer, and for meningitis only if transfer is significantly delayed; senior assessment; antibiotics within 1 hour of arrival after bloods and, if safe and not delaying, LP; blood tests including whole-blood PCR and HIV test; throat swab; no routine imaging before LP, imaging criteria and LP contraindications; CSF tests within 4 hours; ceftriaxone (cefotaxime if contraindicated), amoxicillin for Listeria risk, no routine aciclovir; organism-specific durations; IV ceftriaxone 5 days for meningococcal disease; dexamethasone over 3 months, continued only for pneumococcus or Hib; no routine steroids in meningococcal disease.", source: "nice-ng240", locator: "Recommendations 1.2.1 to 1.8.7", review: "unreviewed" },
    { id: "NEU-MEN-020", text: "Clotting and lactate before LP; shock resuscitation and critical care; public health notification and contact prophylaxis (ciprofloxacin); raised intracranial pressure management; hearing test and follow-up after discharge (NG240 sections 1.9 to 1.14 not read). Not yet checked.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
