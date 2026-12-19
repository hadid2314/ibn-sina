import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Upper respiratory tract infection (common cold, sore throat, sinusitis, laryngitis). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; not yet checked against NICE or other UK guidance.
 */
export const upperRespiratoryTractInfection: TopicPage = {
  slug: "upper-respiratory-tract-infection",
  vignette: {
    text:
      "A 29-year-old primary school teacher has had a sore throat, blocked and runny nose, sneezing and a dry cough for three days. Her voice is croaky. She feels tired but is eating and drinking. Her temperature is 37.6 °C, pulse 78 per minute and chest clear. Her throat is mildly red with no pus on the tonsils, and there are no tender glands in her neck. She asks for antibiotics so that she can get back to work.",
    question: "What is producing her symptoms, and why would an antibiotic not help?",
    reveal:
      "A viral upper respiratory tract infection (a common cold with pharyngitis and laryngitis). Her symptoms come mainly from her own inflammatory response to a virus in the lining of the nose and throat, not from tissue destruction, and antibiotics act only on bacteria. Cough and runny nose with no tonsillar pus or tender glands make streptococcal infection unlikely. She needs an explanation of the expected course, self-care with fluids and simple analgesia, and advice on what should prompt a return.",
  },
  summary: {
    beginner:
      "Colds, sore throats, sinus infections and a croaky voice are all infections of the nose and throat, almost always caused by viruses. The blocked nose, sore throat, cough and tiredness come from the body's own defences fighting the virus. They get better by themselves, usually within one to two weeks, though a cough can last about three. Antibiotics do not help most of them. Rest, fluids and paracetamol or ibuprofen ease the symptoms. A few people need more: those with a very severe sore throat and pus on the tonsils, trouble breathing or swallowing, or illness that keeps getting worse.",
    student:
      "Upper respiratory tract infection (URTI) covers the common cold, pharyngitis and tonsillitis, acute sinusitis, laryngitis and (in children) acute otitis media. Most are viral (rhinovirus, coronaviruses, adenovirus, respiratory syncytial virus, influenza and parainfluenza) and self-limiting: a cold lasts about a week to ten days, sore throat about a week, acute sinusitis two to three weeks and cough up to three weeks. Group A streptococcus (GAS) causes a minority of sore throats; the FeverPAIN or Centor score estimates its likelihood and guides a no antibiotic, back-up or immediate antibiotic strategy, with phenoxymethylpenicillin first choice. Management is otherwise explanation, self-care and safety-netting. Recognise the dangerous mimics and complications: epiglottitis, peritonsillar abscess (quinsy), deep neck space infection, sepsis, and neutropenic sore throat in people on medicines such as carbimazole or clozapine.",
    advanced:
      "Symptom severity tracks the host inflammatory response (bradykinin, cytokines, neutrophil influx) more than viral load or epithelial damage, which is why rhinovirus produces marked symptoms with minimal histological injury. Clinical scores have modest discrimination and cannot separate GAS carriage from infection. The main benefit of antibiotics in sore throat is a small reduction in symptom duration; suppurative complications and rheumatic fever are now rare in the UK, so the number needed to treat to prevent them is very large. Purulent nasal discharge reflects neutrophils, not bacteria.",
  },
  normal: {
    beginner:
      "The nose and throat warm, moisten and filter the air we breathe. A layer of sticky mucus traps dust and germs, and tiny hairs sweep it to the back of the throat to be swallowed. Tonsils and adenoids are patches of immune tissue that sample what comes in.",
    student:
      "Respiratory epithelium with goblet cells and cilia clears particles by mucociliary transport. Secretory IgA, antimicrobial peptides and interferons provide mucosal defence, and Waldeyer's ring of lymphoid tissue initiates adaptive responses. The sinuses drain through narrow ostia and the middle ear through the Eustachian tube.",
    advanced:
      "Rhinovirus replicates best at the cooler temperature of the nasal mucosa. Immunity is serotype-specific and there are well over a hundred rhinovirus serotypes, which is why colds recur throughout life.",
  },
  keyPoints: [
    "Almost all upper respiratory tract infections are viral and settle within one to two weeks.",
    "Symptoms come from the host inflammatory response.",
    "Cough and runny nose point away from streptococcal sore throat; pus, fever, tender nodes and no cough point towards it.",
    "Use FeverPAIN or Centor to guide antibiotics for sore throat; phenoxymethylpenicillin is first choice.",
    "Drooling, stridor, a muffled voice or trismus are red flags: do not examine the throat of a child with suspected epiglottitis.",
    "Sore throat on carbimazole, clozapine or chemotherapy: urgent full blood count.",
  ],
  mechanism: [
    {
      id: "virus",
      kind: "trigger",
      label: "Respiratory virus reaches the nasal or pharyngeal lining",
      why: {
        beginner: "Viruses spread in droplets from coughs and sneezes and on hands that then touch the nose or eyes.",
        student: "Droplet, aerosol and hand-to-mucosa transmission. Rhinovirus is the commonest; exposure is highest with young children, crowding and winter indoor contact.",
      },
      claims: ["ENT-URTI-010"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Virus replicates in epithelial cells",
      from: [{ id: "virus", verb: "binds to and enters cells, then", type: "causes" }],
      why: {
        beginner: "The virus gets inside the lining cells and makes copies of itself.",
        student: "Rhinovirus binds ICAM-1 on nasal epithelium. Infected cells release interferons and chemokines; ciliary function is impaired.",
      },
      claims: ["ENT-URTI-010"],
    },
    {
      id: "response",
      kind: "process",
      label: "Inflammatory mediators: vasodilatation, oedema and mucus",
      from: [{ id: "infect", verb: "triggers release of", type: "causes" }],
      predict: "Under the microscope the nasal lining looks almost undamaged in a cold. So what is causing the blocked nose and sore throat?",
      why: {
        beginner: "The body's alarm chemicals widen blood vessels and make the lining swell and pour out mucus. This is what makes you feel ill.",
        student: "Bradykinin, prostaglandins and cytokines dilate venous sinusoids, increase vascular permeability, stimulate glands and sensitise sensory nerve endings. Neutrophils colour the mucus yellow-green.",
      },
      claims: ["ENT-URTI-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Blocked runny nose, sore throat, cough and hoarseness",
      from: [{ id: "response", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Swelling blocks the nose, fluid runs from it, sore nerve endings make the throat hurt and set off sneezing and coughing, and swollen vocal cords make the voice croaky.",
        student: "Congestion from engorged turbinates, rhinorrhoea from transudate and gland secretion, pain from sensitised pharyngeal nerves, cough from post-nasal drip and airway nerve sensitisation, hoarseness from cord oedema.",
      },
      claims: ["ENT-URTI-010"],
    },
    {
      id: "systemic",
      kind: "sign",
      label: "Low-grade fever, red throat, tender neck nodes",
      from: [{ id: "response", verb: "spills over to cause", type: "causes" }],
      why: {
        beginner: "The same chemicals reset the body's thermostat and make you tired and achy. Nearby glands swell as they join the fight.",
        student: "Circulating cytokines cause fever, malaise and myalgia; reactive cervical lymphadenopathy. High fever, tonsillar exudate and tender anterior nodes without cough raise the probability of GAS.",
      },
      claims: ["ENT-URTI-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Tests usually unnecessary; viral PCR positive, CRP low",
      from: [{ id: "infect", verb: "if tested is shown by", type: "reveals" }],
      why: {
        beginner: "Tests are rarely needed because the illness is recognised from the story and gets better by itself.",
        student: "Diagnosis is clinical. Throat swabs are not routine because they cannot separate carriage from infection. Blood tests are for specific questions: neutropenia, glandular fever, or sepsis.",
      },
      claims: ["ENT-URTI-020"],
    },
    {
      id: "blocked",
      kind: "complication",
      label: "Blocked drainage: sinusitis and otitis media",
      from: [{ id: "response", verb: "swells narrow openings, leading to", type: "risk" }],
      why: {
        beginner: "Swelling blocks the small openings of the sinuses and ear tubes, so fluid is trapped and can become infected.",
        student: "Obstruction of sinus ostia and the Eustachian tube with impaired ciliary clearance. Acute sinusitis is usually still viral; a bacterial cause is more likely when symptoms last beyond about ten days or worsen after initial improvement.",
      },
      claims: ["ENT-URTI-010"],
    },
    {
      id: "bacterial",
      kind: "complication",
      label: "Streptococcal tonsillitis, quinsy and deep neck infection",
      from: [{ id: "virus", verb: "or a primary bacterial infection may lead to", type: "risk" }],
      why: {
        beginner: "Sometimes a bacterium is the cause, and occasionally it forms an abscess beside the tonsil that makes swallowing and opening the mouth very hard.",
        student: "GAS pharyngitis; peritonsillar abscess (severe unilateral pain, trismus, muffled voice, uvular deviation); parapharyngeal or retropharyngeal abscess; rarely scarlet fever, rheumatic fever or post-streptococcal glomerulonephritis.",
      },
      claims: ["ENT-URTI-010"],
    },
    {
      id: "lower",
      kind: "complication",
      label: "Asthma or COPD exacerbation and chest infection",
      from: [{ id: "infect", verb: "spreading down the airway can cause", type: "risk" }],
      why: {
        beginner: "In people with asthma or weak lungs, a cold can set off wheeze or move down onto the chest.",
        student: "Respiratory viruses are the leading trigger of asthma and chronic obstructive pulmonary disease (COPD) exacerbations, and predispose to secondary bacterial pneumonia, particularly after influenza and in frail or immunocompromised people.",
      },
      claims: ["ENT-URTI-010"],
    },
  ],
  mindMap: [
    { label: "Syndromes", items: ["Common cold", "Pharyngitis and tonsillitis", "Acute sinusitis", "Laryngitis", "Acute otitis media", "Influenza-like illness"] },
    { label: "Organisms", items: ["Rhinovirus", "Coronaviruses", "Adenovirus", "Influenza and parainfluenza", "Respiratory syncytial virus", "Epstein-Barr virus", "Group A streptococcus"] },
    { label: "FeverPAIN", items: ["Fever in the last 24 hours", "Purulence on tonsils", "Attend rapidly (within 3 days)", "Inflamed tonsils (severely)", "No cough or coryza"] },
    { label: "Red flags", items: ["Stridor", "Drooling", "Muffled voice", "Trismus", "Unable to swallow fluids", "Sepsis", "Immunosuppression"] },
    { label: "Self-care", items: ["Fluids and rest", "Paracetamol or ibuprofen", "Expected duration", "When to return"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sore throat", node: "symptoms", presents: ["sore-throat"] },
      { text: "Blocked nose, runny nose and sneezing", node: "symptoms", presents: ["nasal-obstruction", "ear-and-nasal-discharge"] },
      { text: "Cough, often lasting up to three weeks", node: "symptoms", presents: ["cough"] },
      { text: "Hoarse voice", node: "symptoms", presents: ["hoarseness-and-voice-change"] },
      { text: "Facial pain or pressure, worse on bending forwards", node: "blocked", presents: ["facial-pain"] },
      { text: "Earache or muffled hearing", node: "blocked", presents: ["painful-ear"] },
      { text: "Reduced sense of smell", node: "response", presents: ["anosmia"] },
    ],
    signs: [
      { text: "Low-grade fever and mildly red throat", node: "systemic", presents: ["fever"] },
      { text: "Tonsillar exudate with tender anterior cervical nodes and no cough (streptococcal pattern)", node: "bacterial", presents: ["lymphadenopathy"] },
      { text: "Unilateral tonsillar bulge, uvula pushed across, trismus and muffled voice (quinsy)", node: "bacterial", presents: ["swallowing-problems"] },
      { text: "Stridor, drooling or respiratory distress (airway threat)", node: "bacterial", presents: ["stridor"] },
      { text: "Wheeze in someone with asthma or COPD", node: "lower", presents: ["wheeze"] },
    ],
    labs: [
      { text: "No tests in a typical illness", node: "tests" },
      { text: "Atypical lymphocytes and a positive heterophile antibody test in glandular fever", node: "tests" },
      { text: "Neutropenia in a person on carbimazole, clozapine or cytotoxic medicines", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, observations and examination of throat, ears, neck and chest",
        shows: {
          beginner: "The story and a look at the throat, ears and chest are enough to recognise a cold and to check nothing more serious is going on.",
          student: "The syndrome, its duration against the expected course, severity, risk factors (immunosuppression, frailty, chronic lung disease) and red flags. Do not examine the throat if epiglottitis is suspected.",
        },
        node: "systemic",
        claims: ["ENT-URTI-020"],
      },
      { test: "FeverPAIN or Centor score for sore throat", shows: "The likelihood of streptococcal infection. A low score supports no antibiotic; a high score supports considering one.", node: "bacterial", claims: ["ENT-URTI-001"] },
    ],
    confirmatory: [
      { test: "Urgent full blood count for sore throat in a person on a medicine that can cause agranulocytosis", shows: "Neutropenia, which changes management to urgent hospital care.", node: "tests", claims: ["ENT-URTI-020"] },
      { test: "Full blood count and glandular fever test when sore throat persists with marked lymphadenopathy and fatigue", shows: "Infectious mononucleosis; avoid amoxicillin, which commonly causes a rash in this setting.", node: "tests", claims: ["ENT-URTI-020"] },
    ],
    definitive: [
      { test: "Hospital assessment for suspected abscess or airway compromise: ENT examination, bloods, and imaging of the neck where a deep space infection is suspected", shows: "Peritonsillar or deep neck space collection needing drainage.", node: "bacterial", claims: ["ENT-URTI-020"] },
      { test: "Chest X-ray when focal chest signs, hypoxia or persistent fever suggest pneumonia", shows: "Consolidation from secondary lower respiratory tract infection.", node: "lower", claims: ["ENT-URTI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stridor, drooling, respiratory distress or suspected epiglottitis: keep the patient calm and upright, do not examine the throat, give oxygen as tolerated and call for senior anaesthetic and ENT help immediately", claims: ["ENT-URTI-020"] },
      { action: "Signs of sepsis, inability to swallow fluids, suspected quinsy or deep neck infection, or suspected neutropenia: same-day hospital assessment", claims: ["ENT-URTI-001", "ENT-URTI-020"] },
    ],
    firstLine: [
      { action: "Explain the viral cause and usual course (cold up to about ten days, sore throat about a week, sinusitis two to three weeks, cough up to three weeks) and that antibiotics will not help", claims: ["ENT-URTI-020"] },
      { action: "Self-care: fluids, rest, paracetamol or ibuprofen; saline nasal rinses or a short course of a decongestant in adults if wished. Safety-net: return if worse, breathless, unable to drink, or not improving by the expected time", claims: ["ENT-URTI-020"] },
    ],
    definitive: [
      { action: "Sore throat with a high FeverPAIN (4 or 5) or Centor (3 or 4) score: consider an immediate or back-up antibiotic; phenoxymethylpenicillin first choice, a macrolide in penicillin allergy", claims: ["ENT-URTI-001", "ENT-URTI-020"] },
      { action: "Acute sinusitis lasting beyond about ten days without improvement: consider a high-dose nasal corticosteroid, or a back-up antibiotic if symptoms worsen", claims: ["ENT-URTI-002", "ENT-URTI-020"] },
      { action: "Prevention: hand hygiene, covering coughs, and influenza and other seasonal vaccination for eligible groups", claims: ["ENT-URTI-020"] },
    ],
    escalation: [
      { action: "Quinsy: needle aspiration or incision and drainage with intravenous antibiotics under ENT", claims: ["ENT-URTI-020"] },
      { action: "Hoarseness lasting more than three weeks, unilateral persistent symptoms, or frequent recurrent tonsillitis: ENT referral", claims: ["ENT-URTI-020"] },
    ],
  },
  reasoning: [
    { answer: "The upper airway mucosa filters and conditions air, clearing particles by mucociliary transport and local immune defences." },
    { answer: "A respiratory virus infects the epithelium and provokes an inflammatory response; less often group A streptococcus infects the tonsils." },
    { answer: "Vasodilatation, oedema and mucus cause the symptoms; swollen ostia and tubes trap secretions; in susceptible people infection extends to the lower airway." },
    { answer: "Sore throat, blocked or runny nose, sneezing, cough and hoarseness with low-grade fever, improving within one to two weeks." },
    { answer: "Streptococcal tonsillitis, glandular fever, influenza, COVID-19, allergic rhinitis, epiglottitis, quinsy, and in children croup or a foreign body." },
    { answer: "Stridor, drooling, muffled voice, trismus, inability to swallow, signs of sepsis or meningitis, and sore throat in an immunosuppressed person." },
    { answer: "Because the illness is viral and self-limiting, explain, relieve symptoms and safety-net; target antibiotics at those whose clinical score suggests streptococcal infection or who are at high risk." },
    { answer: "Red flags, immunosuppression or significant comorbidity, a high clinical score, symptoms lasting well beyond the expected course, or deterioration after initial improvement." },
  ],
  twist: {
    change: "The same teacher takes carbimazole for an overactive thyroid, started six weeks ago.",
    consequence: "Sore throat or fever on carbimazole may signal agranulocytosis. She needs an urgent full blood count the same day and the medicine withheld until the result is known; if she is neutropenic she needs urgent hospital treatment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with a rhinovirus cold feels so unwell when the nasal lining shows very little damage.",
      prompt: "What is generating the symptoms?",
      keyPoints: ["Infected epithelial cells release mediators", "Bradykinin, prostaglandins and cytokines cause vasodilatation, oedema and gland secretion", "Sensory nerves are sensitised, giving pain, sneezing and cough", "Circulating cytokines cause fever and malaise"],
      model: "Infected epithelial cells signal to the immune system, releasing bradykinin, prostaglandins and cytokines. These engorge nasal vessels, make them leaky, stimulate mucus glands and sensitise sensory nerves, producing congestion, discharge, sore throat, sneezing and cough, while circulating cytokines cause fever and malaise. The symptoms are the host response, not direct viral destruction.",
      rule: "The cold you feel is your own inflammation.",
    },
    q2: {
      kind: "recognition",
      stem: "A 22-year-old man has had a sore throat for five days that is now much worse on the left. He can barely open his mouth, his voice sounds muffled and he is dribbling saliva. The left tonsil is pushed towards the midline and the uvula deviates to the right.",
      prompt: "What is the diagnosis and what does he need?",
      keyPoints: ["Severe unilateral throat pain", "Trismus and muffled voice", "Uvula deviated away from the affected side", "Same-day ENT review for drainage and antibiotics"],
      model: "A peritonsillar abscess (quinsy). He needs same-day ENT assessment for needle aspiration or incision and drainage, with antibiotics, fluids and analgesia.",
      answerLabel: "Peritonsillar abscess (quinsy)",
      rule: "One-sided sore throat with trismus: quinsy.",
    },
    q3: {
      kind: "management",
      stem: "A 34-year-old woman has had a sore throat, runny nose and cough for two days. Temperature is 37.4 °C. Her tonsils are slightly red with no exudate and there is no lymphadenopathy. She is otherwise well and takes no medicines.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Explain the likely viral cause, advise self-care and safety-net", why: "Correct. Cough and coryza with no pus or nodes give a low score for streptococcal infection." },
        { text: "Immediate phenoxymethylpenicillin", why: "For high clinical scores or systemically unwell patients.", errorType: "threshold" },
        { text: "Amoxicillin", why: "Not indicated, and a rash is likely if this were glandular fever.", errorType: "application" },
        { text: "Throat swab and await the result", why: "Not routine; it cannot separate carriage from infection.", errorType: "knowledge" },
        { text: "Oral prednisolone for five days", why: "Not a standard treatment for a mild viral sore throat.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Most sore throats resolve in about a week whatever the cause. Antibiotics are targeted using a clinical score and overall clinical picture.",
      rule: "Cough and coryza: think virus.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 4-year-old unvaccinated child becomes unwell over a few hours with high fever and a very sore throat. He is sitting forwards, drooling, with quiet stridor and no cough.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Acute epiglottitis", why: "Correct. Rapid onset, toxic, drooling, tripod posture and soft stridor without cough." },
        { text: "Croup", why: "Follows a cold over days, with a barking cough and harsh stridor in a child who is less toxic.", errorType: "discrimination" },
        { text: "Viral tonsillitis", why: "Does not cause stridor or drooling.", errorType: "discrimination" },
        { text: "Inhaled foreign body", why: "Sudden choking without fever.", errorType: "reading" },
        { text: "Bronchiolitis", why: "Affects infants, with wheeze and crackles, not stridor.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "This is an airway emergency. Do not examine the throat or upset the child; call senior anaesthetic and ENT help so the airway can be secured in a controlled setting, then give intravenous antibiotics.",
      rule: "Drooling, quiet stridor, no cough: epiglottitis.",
      safetyCritical: true,
    },
    q5: {
      kind: "investigation",
      stem: "A 45-year-old man started clozapine three months ago. He has had a sore throat and fever for one day. His throat is red and his temperature is 38.5 °C.",
      lead: "Which investigation is most urgent?",
      options: [
        { text: "Full blood count", why: "Correct. Clozapine can cause agranulocytosis; neutropenic sepsis must be excluded today." },
        { text: "Throat swab for culture", why: "Slow and does not address the dangerous possibility.", errorType: "sequencing" },
        { text: "Glandular fever screen", why: "Less likely and less urgent than neutropenia.", errorType: "discrimination" },
        { text: "Anti-streptolysin O titre", why: "Shows past streptococcal infection; no role in acute management.", errorType: "knowledge" },
        { text: "No investigation; calculate a FeverPAIN score", why: "Scores assume a normal immune system and miss the drug history.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Sore throat or fever on clozapine, carbimazole, some disease-modifying drugs or chemotherapy needs a same-day neutrophil count.",
      rule: "Sore throat plus a marrow-suppressing drug: check neutrophils.",
      safetyCritical: true,
    },
  },
  levels: {
    "Respiratory virus reaches the nasal or pharyngeal lining": { beginner: "A cold virus lands in the nose or throat" },
    "Virus replicates in epithelial cells": { beginner: "The virus multiplies in the lining" },
    "Inflammatory mediators: vasodilatation, oedema and mucus": { beginner: "The body's defences cause swelling and mucus" },
    "Blocked runny nose, sore throat, cough and hoarseness": { beginner: "Blocked nose, sore throat, cough, croaky voice" },
    "Low-grade fever, red throat, tender neck nodes": { beginner: "Mild fever and swollen neck glands" },
    "Tests usually unnecessary; viral PCR positive, CRP low": { beginner: "Tests are rarely needed" },
    "Blocked drainage: sinusitis and otitis media": { beginner: "Sinuses and ears get blocked" },
    "Streptococcal tonsillitis, quinsy and deep neck infection": { beginner: "A bacterial throat infection or abscess" },
    "Asthma or COPD exacerbation and chest infection": { beginner: "Wheeze or a chest infection" },
  },
  enquiry: {
    opening: "The common cold is among the most frequent human illnesses, yet there is still no vaccine or cure for it.",
    questions: [
      {
        question: "Why has it proved so hard to make a vaccine or antiviral for the common cold?",
        status: "established",
        answer: {
          beginner: "A cold is not one germ. Hundreds of different viruses cause the same illness, and immunity to one does not protect against the others. By the time you feel ill, the virus has already done most of its multiplying, so a medicine has little left to stop.",
          student: "Rhinovirus alone has well over a hundred serotypes with little cross-protective immunity, and several other virus families cause the same syndrome. Viral replication peaks around symptom onset, so antivirals given afterwards have little effect on an illness driven by the host response. A mild, self-limiting disease also sets a very high safety bar for any treatment.",
          advanced: "Approaches targeting conserved viral regions or host factors have been explored, but none is in routine use. The strongest argument for continued work is not the healthy adult's cold but virus-triggered exacerbations of asthma and COPD, where a preventive or early treatment could matter more.",
        },
        discriminate: "If symptoms were driven by viral load, antivirals started at onset should shorten illness substantially; if driven by the host response, they should not, and anti-inflammatory approaches should help more.",
        limits: "Much of what is known comes from experimental infection of healthy volunteers, which may not reflect infection in children, older people or those with lung disease.",
        claims: ["ENT-URTI-010"],
      },
    ],
  },
  sources: [S.ng79, S.ng84, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENT-URTI-010", text: "Upper airway mucosal defence; causative viruses and transmission; the host inflammatory response as the source of symptoms; clinical features and natural course of the common cold, pharyngitis, sinusitis and laryngitis; features suggesting group A streptococcus; complications including sinusitis, otitis media, quinsy, deep neck infection and lower airway exacerbations; features of epiglottitis, glandular fever and drug-induced agranulocytosis; and reasons for the lack of a vaccine or antiviral. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENT-URTI-001", text: "NG84: acute sore throat is self-limiting (about 1 week); use FeverPAIN or Centor. FeverPAIN 0 to 1 or Centor 0 to 2: no antibiotic. FeverPAIN 2 to 3: no antibiotic or back-up prescription (use if no improvement in 3 to 5 days). FeverPAIN 4 to 5 or Centor 3 to 4: immediate or back-up antibiotic. Systemically very unwell or high risk: immediate antibiotic. Refer to hospital for severe systemic infection or suppurative complications (quinsy, parapharyngeal or retropharyngeal abscess, Lemierre syndrome). Rapid strep A tests are not for routine use. Adults: phenoxymethylpenicillin 5 to 10 days; clarithromycin 5 days if allergic (erythromycin in pregnancy). Paracetamol or ibuprofen, fluids, medicated lozenges for some adults.", source: "nice-ng84", locator: "Recommendations 1.1.3 to 1.1.13, 1.2.1 to 1.2.3, 1.3.1 (table 1)", review: "unreviewed" },
    { id: "ENT-URTI-002", text: "NG79 (acute sinusitis): usual course 2 to 3 weeks; no antibiotic for symptoms of 10 days or less. Around 10 days or more without improvement: consider a high-dose nasal corticosteroid for 14 days (12 and over) and no antibiotic or a back-up antibiotic (use if no improvement within 7 days or worse). Systemically very unwell or high risk: immediate antibiotic; refer to hospital for severe systemic infection or intraorbital, periorbital or intracranial complications. Adults: phenoxymethylpenicillin 5 days first choice; co-amoxiclav if very unwell or high risk; doxycycline or clarithromycin if allergic (erythromycin in pregnancy). Paracetamol or ibuprofen; little evidence for saline or decongestants.", source: "nice-ng79", locator: "Recommendations 1.1.1 to 1.1.9, 1.2.1 (table 1), 1.3.1 to 1.3.3", review: "unreviewed" },
    { id: "ENT-URTI-020", text: "Clinical diagnosis without routine tests; expected symptom durations; self-care and safety-netting; FeverPAIN and Centor scores with thresholds (FeverPAIN 4 or 5, Centor 3 or 4) for considering antibiotics; phenoxymethylpenicillin first choice; sinusitis lasting beyond about ten days managed with a high-dose nasal corticosteroid or back-up antibiotic; urgent full blood count for sore throat on medicines causing agranulocytosis; emergency management of suspected epiglottitis; hospital assessment and drainage for quinsy and deep neck infection; ENT referral criteria. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
