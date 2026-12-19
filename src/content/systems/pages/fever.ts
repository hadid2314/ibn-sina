import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Fever: how pyrogens reset the hypothalamic set point, and how to approach a febrile adult or child so that
 * sepsis, meningococcal disease, neutropenic sepsis and imported infection such as malaria are not missed.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching and
 * have not yet been checked against UK guidance.
 */
export const fever: TopicPage = {
  slug: "fever",
  vignette: {
    text:
      "A 34-year-old man comes to the emergency department with 3 days of fever, shivering, headache and aching muscles. He returned 10 days ago from visiting family in West Africa and did not take antimalarial tablets. Temperature 39.4°C, heart rate 112 per minute, blood pressure 112/70 mmHg, respiratory rate 20 per minute. He is alert. There is no rash and no neck stiffness.",
    question: "What diagnosis must be excluded first, and what is the first test?",
    reveal:
      "Falciparum malaria must be excluded in any fever after travel to a malaria area, because it can become severe within hours. Parasites multiplying in red cells release pyrogens that raise the hypothalamic set point, causing rigors and fever. The first test is urgent malaria blood films (thick and thin) with a rapid antigen test, alongside a full blood count, renal and liver function, glucose and blood cultures, and an assessment for sepsis. A negative single film does not exclude malaria; films are repeated.",
  },
  summary: {
    beginner:
      "A fever is a raised body temperature set deliberately by the brain, usually because the immune system is fighting an infection. Most fevers come from simple viral illnesses that get better on their own. The doctor's job is to find the few fevers that are dangerous, such as blood poisoning (sepsis), meningitis, malaria after travel, or infection when the immune system is weak, and treat them quickly.",
    student:
      "Fever is a regulated rise in core temperature (commonly defined as 38°C or above) driven by cytokines (interleukin-1, interleukin-6, tumour necrosis factor) that raise prostaglandin E2 in the hypothalamus. Causes: infection (viral, bacterial, parasitic), inflammatory disease (vasculitis, inflammatory arthritis), malignancy (lymphoma, leukaemia, renal cell carcinoma), drugs and thrombosis. Use an early warning score to recognise sepsis; screen for a source with history (travel, contacts, sex, drugs, immunosuppression, devices) and examination. Prioritise: sepsis, meningococcal disease (non-blanching rash), neutropenic sepsis after chemotherapy, malaria after travel, endocarditis (new murmur), and febrile infants.",
    advanced:
      "Hyperthermia (heat stroke, neuroleptic malignant syndrome, serotonin toxicity, malignant hyperthermia, thyroid storm) is different: the set point is normal and heat production or retention overwhelms it, so antipyretics do not work and active cooling is needed. Fever may be absent in older people, neonates, and people on steroids or immunosuppressants, who may present with confusion, falls or hypothermia instead. Pyrexia of unknown origin is investigated systematically, and the commonest causes are infection, inflammatory disease and malignancy, with a substantial proportion never diagnosed.",
  },
  normal: {
    beginner: "A thermostat in the brain keeps body temperature at about 37°C by sweating or shivering.",
    student:
      "The preoptic hypothalamus compares core temperature with a set point and drives heat loss (vasodilatation, sweating) or heat gain and conservation (vasoconstriction, shivering, behaviour). Normal temperature varies through the day and between sites of measurement.",
    advanced: "Moderate fever may help host defence by slowing some microbial growth and enhancing immune cell function, which is one reason routine suppression of fever alone is not a treatment goal.",
  },
  keyPoints: [
    "Fever is a raised set point; hyperthermia is not, and needs cooling rather than antipyretics.",
    "Look for sepsis first: early warning score, lactate, cultures, antibiotics without delay if high risk.",
    "Fever after travel to a malaria area is malaria until proven otherwise: urgent films.",
    "Fever with a non-blanching rash: think meningococcal disease and treat immediately.",
    "Fever after chemotherapy: treat as neutropenic sepsis before the count is back.",
  ],
  mechanism: [
    {
      id: "set",
      kind: "trigger",
      label: "Hypothalamus holds core temperature at a set point",
      why: {
        beginner: "The brain's thermostat keeps temperature steady.",
        student: "Preoptic hypothalamic neurones balance heat production and loss around a set point; fever occurs when the set point is raised.",
      },
      claims: ["INP-FEV-010"],
    },
    {
      id: "pyrogen",
      kind: "process",
      label: "Cytokines raise prostaglandin E2 and reset the set point",
      from: [{ id: "set", verb: "is raised when", type: "causes" }],
      predict: "Why does a person with a rising fever shiver and feel cold even though their temperature is high?",
      why: {
        beginner: "Chemicals released while fighting infection tell the thermostat to turn up the heat.",
        student: "Microbial products trigger interleukin-1, interleukin-6 and tumour necrosis factor release; these induce cyclo-oxygenase-2 and prostaglandin E2 in the hypothalamus, raising the set point. Paracetamol and NSAIDs act here.",
      },
      claims: ["INP-FEV-010"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Infection drives the cytokine response (viral, bacterial, parasitic)",
      from: [{ id: "pyrogen", verb: "is driven most often by", type: "causes" }],
      why: {
        beginner: "Germs are the commonest reason for fever.",
        student: "Respiratory, urinary, skin, intra-abdominal, central nervous system and bloodstream infections; endocarditis; tuberculosis; imported infections such as malaria, enteric fever and dengue.",
      },
      claims: ["INP-FEV-010"],
    },
    {
      id: "noninf",
      kind: "process",
      label: "Inflammation, malignancy, drugs or thrombosis release pyrogens",
      from: [{ id: "pyrogen", verb: "is also driven by", type: "causes" }],
      why: {
        beginner: "Some fevers are not from germs but from inflammation, cancer or medicines.",
        student: "Vasculitis, adult-onset Still disease, inflammatory bowel disease, lymphoma and leukaemia, drug fever, venous thromboembolism, transfusion reactions.",
      },
      claims: ["INP-FEV-010"],
    },
    {
      id: "hyper",
      kind: "process",
      label: "Heat production or retention overwhelms a normal set point (hyperthermia)",
      from: [{ id: "set", verb: "is overwhelmed in", type: "causes" }],
      why: {
        beginner: "Sometimes the body overheats without the thermostat being turned up, for example in heat stroke.",
        student: "Heat stroke, neuroleptic malignant syndrome, serotonin toxicity, malignant hyperthermia, stimulant toxicity and thyroid storm. Antipyretics are ineffective; active cooling and specific treatment are needed.",
      },
      claims: ["INP-FEV-010"],
    },
    {
      id: "rigors",
      kind: "symptom",
      label: "Rigors, sweats, aches and a focal source",
      from: [{ id: "infect", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Shaking chills, sweating and aches, plus clues such as cough, burning urine or a red skin patch.",
        student: "Rigors suggest bacteraemia or malaria; focal symptoms locate the source. Absence of a source with travel, new murmur or immunosuppression raises particular concerns.",
      },
      claims: ["INP-FEV-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Raised CRP and white cells, positive cultures or films, raised lactate",
      from: [{ id: "infect", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Blood tests show inflammation, germs in the blood and whether organs are under strain.",
        student: "Full blood count (neutrophilia, neutropenia, thrombocytopenia), C-reactive protein, blood cultures before antibiotics, lactate, renal and liver function, urine and other cultures; malaria films after travel.",
      },
      claims: ["INP-FEV-020"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Sepsis and septic shock",
      from: [{ id: "infect", verb: "can progress to", type: "risk" }],
      why: "A dysregulated host response causes vasodilatation, capillary leak and organ dysfunction: hypotension, raised lactate, reduced urine output, confusion. Mortality rises with delay to treatment.",
      claims: ["INP-FEV-010"],
    },
    {
      id: "fits",
      kind: "complication",
      label: "Febrile seizures, dehydration and organ damage from hyperthermia",
      from: [
        { id: "pyrogen", verb: "can cause", type: "risk" },
        { id: "hyper", verb: "can cause", type: "risk" },
      ],
      why: "Young children can have febrile seizures; fever raises fluid losses and metabolic demand; very high temperatures in hyperthermia cause rhabdomyolysis, kidney injury, coagulopathy and brain injury.",
      claims: ["INP-FEV-010"],
    },
  ],
  mindMap: [
    { label: "Infection: common", items: ["Viral upper respiratory infection", "Pneumonia", "Urinary tract infection", "Cellulitis", "Gastroenteritis"] },
    { label: "Infection: dangerous", items: ["Sepsis", "Meningococcal disease", "Meningitis or encephalitis", "Endocarditis", "Neutropenic sepsis", "Malaria"] },
    { label: "Non-infective", items: ["Vasculitis", "Inflammatory bowel or joint disease", "Lymphoma and leukaemia", "Drug fever", "Venous thromboembolism"] },
    { label: "Hyperthermia", items: ["Heat stroke", "Neuroleptic malignant syndrome", "Serotonin toxicity", "Thyroid storm", "Stimulant toxicity"] },
    { label: "Red flags", items: ["High early warning score", "Non-blanching rash", "Recent travel", "Chemotherapy or immunosuppression", "Neck stiffness or confusion", "Infant under 3 months"] },
    { label: "Key tests", items: ["Observations and early warning score", "Blood cultures, FBC, CRP", "Lactate and venous gas", "Urine dip and culture", "Chest radiograph", "Malaria films", "Echocardiogram if endocarditis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Shivering, sweats, aches and feeling hot", node: "rigors", presents: ["muscle-pain-myalgia", "night-sweats"] },
      { text: "Cough, burning urine, red painful skin, diarrhoea or headache pointing to a source", node: "infect", presents: ["cough", "urinary-symptoms", "diarrhoea", "headache"] },
      { text: "Recent travel, contacts, sexual history, drug use, chemotherapy or immunosuppression", node: "infect" },
      { text: "Joint pain, rash, weight loss or night sweats over weeks", node: "noninf", presents: ["weight-loss", "joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "New antipsychotic or serotonergic drug, exertion in heat, or stimulant use", node: "hyper" },
      { text: "Fit in a feverish young child", node: "fits", presents: ["fits-seizures", "the-sick-child"] },
    ],
    signs: [
      { text: "Tachycardia, tachypnoea, hypotension, confusion, mottled skin, reduced urine output", node: "sepsis", presents: ["shock-presentation", "deteriorating-patient"], claims: ["INP-FEV-020"] },
      { text: "Non-blanching petechial or purpuric rash", node: "sepsis", presents: ["purpuric-petechial-rash"] },
      { text: "Neck stiffness, photophobia, reduced consciousness", node: "infect", presents: ["neck-pain-stiffness"] },
      { text: "New murmur, splinter haemorrhages", node: "infect", presents: ["heart-murmurs"] },
      { text: "Rigidity, clonus or very high temperature with a dry hot skin", node: "hyper" },
    ],
    labs: [
      { text: "Raised or very low white cell count, raised CRP, raised lactate", node: "labs", claims: ["INP-FEV-020"] },
      { text: "Positive blood cultures or malaria films", node: "labs", claims: ["INP-FEV-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full observations with an early warning score; sepsis risk assessment",
        shows: {
          beginner: "Shows quickly how unwell the person is.",
          student: "A high score or signs of organ dysfunction trigger the sepsis pathway with senior review.",
        },
        node: "sepsis",
        claims: ["INP-FEV-001", "INP-FEV-020"],
      },
      { test: "Blood cultures before antibiotics (without delaying them), full blood count, CRP, renal and liver function, glucose, lactate", shows: "Bacteraemia, neutropenia, organ dysfunction and severity.", node: "labs", claims: ["INP-FEV-001", "INP-FEV-020"] },
      { test: "Urine dipstick and culture; chest radiograph; cultures from any focus", shows: "Common sources of infection.", node: "infect", claims: ["INP-FEV-020"] },
    ],
    confirmatory: [
      { test: "Urgent malaria films and rapid antigen test in anyone with fever after travel to a malaria area, repeated if negative", shows: "Parasites and the percentage of infected red cells.", node: "infect", claims: ["INP-FEV-003", "INP-FEV-020"] },
      { test: "Lumbar puncture when meningitis or encephalitis is suspected and it is safe; echocardiography for suspected endocarditis", shows: "CSF infection; valve vegetations.", node: "infect", claims: ["INP-FEV-020"] },
    ],
    definitive: [
      { test: "Structured work-up for pyrexia of unknown origin: repeated cultures, autoimmune serology, CT imaging, and biopsy where indicated", shows: "Hidden infection, inflammatory disease or malignancy.", node: "noninf", claims: ["INP-FEV-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected sepsis: ABCDE, senior review, cultures, IV antibiotics without delay (within the first hour for high-risk features), IV fluids and lactate, according to local sepsis pathway", claims: ["INP-FEV-001", "INP-FEV-020"] },
      { action: "Suspected meningococcal disease with a non-blanching rash: give parenteral antibiotics immediately; in the community, give before transfer if this does not delay it", claims: ["INP-FEV-020"] },
      { action: "Fever after chemotherapy: treat as neutropenic sepsis with empirical IV antibiotics without waiting for the count", claims: ["INP-FEV-002"] },
    ],
    firstLine: [
      { action: "Treat the source with antibiotics chosen by likely organism and local guidelines; stop or narrow when culture results return", claims: ["INP-FEV-020"] },
      { action: "Paracetamol or ibuprofen for comfort rather than to lower the number; fluids", claims: ["INP-FEV-020"] },
    ],
    definitive: [
      { action: "Malaria: treat according to species and severity with specialist advice; severe falciparum malaria needs IV artesunate and high-dependency care", claims: ["INP-FEV-003", "INP-FEV-020"] },
      { action: "Hyperthermia: stop the cause, active cooling and specific treatment; antipyretics do not help", claims: ["INP-FEV-020"] },
    ],
    escalation: [
      { action: "Critical care for septic shock or organ failure; infectious diseases for returning travellers and pyrexia of unknown origin; haematology or oncology for neutropenic sepsis; paediatrics for febrile infants", claims: ["INP-FEV-020"] },
    ],
  },
  reasoning: [
    { answer: "The hypothalamus holds core temperature at a set point by balancing heat production and loss." },
    { answer: "Cytokines from infection, inflammation or malignancy raise hypothalamic prostaglandin E2 and the set point; in hyperthermia heat overwhelms a normal set point." },
    { answer: "Sepsis and shock, febrile seizures in children, dehydration and, in hyperthermia, organ damage." },
    { answer: "Feeling hot, rigors, sweats and aches, with symptoms that point to a source." },
    { answer: "Common: viral infection, urinary tract infection, pneumonia, cellulitis. Dangerous: sepsis, meningococcal disease, meningitis, neutropenic sepsis, malaria, endocarditis. Also inflammatory disease, malignancy, drugs and hyperthermia." },
    { answer: "High early warning score, non-blanching rash, travel, chemotherapy or immunosuppression, neck stiffness or confusion, and an infant under 3 months." },
    { answer: "Recognise sepsis and treat it immediately, then find and treat the source, using cultures to narrow treatment." },
    { answer: "Travel triggers malaria films; chemotherapy triggers neutropenic sepsis treatment; a non-blanching rash triggers immediate antibiotics; a normal set point means cooling, not antipyretics." },
  ],
  twist: {
    change: "The same man has not travelled. He started haloperidol a week ago and is now rigid and confused, with a temperature of 40.1°C and a very high creatine kinase.",
    consequence: "Neuroleptic malignant syndrome (hyperthermia) becomes likely. Stop the antipsychotic, start active cooling and supportive care, and involve critical care; paracetamol will not lower this temperature.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person shivers and feels cold as a fever is rising.",
      prompt: "What has happened to the hypothalamic set point?",
      keyPoints: ["Cytokines raise prostaglandin E2 in the hypothalamus", "The set point rises", "The body is now below the new set point", "Vasoconstriction and shivering generate and conserve heat", "Sweating follows when the set point falls"],
      model: "Pyrogenic cytokines induce prostaglandin E2 in the hypothalamus, raising the temperature set point. The body is then colder than the new target, so it vasoconstricts, shivers and the person feels cold until core temperature reaches the set point. When the stimulus fades the set point falls and the person sweats and vasodilates.",
      rule: "Set point up, shiver; set point down, sweat.",
    },
    q2: {
      kind: "recognition",
      stem: "A 19-year-old student has fever, vomiting and leg pain for 12 hours. She has cold hands and a few non-blanching spots on her legs.",
      prompt: "What is the most dangerous likely diagnosis and the immediate action?",
      keyPoints: ["Fever with non-blanching rash", "Cold peripheries and limb pain are early warning signs", "Meningococcal septicaemia", "Immediate parenteral antibiotics", "Urgent hospital and critical care"],
      model: "Meningococcal septicaemia. Give parenteral antibiotics immediately (before transfer in the community if it does not cause delay), start resuscitation and arrange critical care.",
      answerLabel: "Meningococcal septicaemia",
      rule: "Fever with a non-blanching rash: antibiotics now.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 28-year-old man has a temperature of 41°C, agitation, sweating, tremor and lower-limb clonus 6 hours after taking a new antidepressant with tramadol.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Serotonin toxicity", why: "Correct. Rapid onset after serotonergic drugs with clonus and hyperthermia." },
        { text: "Neuroleptic malignant syndrome", why: "Slower onset after dopamine antagonists, with lead-pipe rigidity rather than clonus.", errorType: "discrimination" },
        { text: "Bacterial meningitis", why: "No meningism, and the drug history explains the picture.", errorType: "discrimination" },
        { text: "Viral infection", why: "Does not explain clonus and the timing.", errorType: "application" },
        { text: "Malaria", why: "No travel history.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Clonus, agitation and hyperthermia within hours of combining serotonergic drugs point to serotonin toxicity, a hyperthermia rather than a fever.",
      rule: "Clonus after serotonergic drugs: serotonin toxicity.",
    },
    q4: {
      kind: "investigation",
      stem: "A 45-year-old woman returned from Kenya 2 weeks ago and now has fever and headache. A single malaria film is negative.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Repeat malaria films over the following days", why: "Correct. One negative film does not exclude malaria." },
        { text: "Discharge with safety-netting", why: "Malaria is not yet excluded.", errorType: "threshold" },
        { text: "CT head", why: "Not the priority without neurological signs.", errorType: "sequencing" },
        { text: "Start empirical antimalarials without further testing", why: "Testing confirms species and severity; seek specialist advice if unwell.", errorType: "sequencing" },
        { text: "HIV test only", why: "Worth offering, but does not answer the urgent question.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Parasitaemia can be low early in illness; films are repeated before malaria is excluded.",
      rule: "Travel fever: one negative film is not enough.",
    },
    q5: {
      kind: "management",
      stem: "A 60-year-old man on chemotherapy for lymphoma has a temperature of 38.6°C and feels unwell. His blood count result is not yet available.",
      lead: "What is the most appropriate immediate management?",
      options: [
        { text: "Empirical IV broad-spectrum antibiotics without waiting for the count", why: "Correct. Treat as neutropenic sepsis until proven otherwise." },
        { text: "Wait for the neutrophil count before deciding", why: "Delay increases mortality.", errorType: "sequencing" },
        { text: "Oral antibiotics and discharge", why: "Not appropriate for an unwell patient after chemotherapy.", errorType: "threshold" },
        { text: "Paracetamol and observe", why: "Masks fever and delays treatment.", errorType: "application" },
        { text: "Granulocyte colony-stimulating factor alone", why: "Not a substitute for antibiotics.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Neutropenic sepsis can progress quickly; empirical IV antibiotics are given promptly after cultures, guided by local protocols.",
      rule: "Fever after chemo: antibiotics first.",
      safetyCritical: true,
    },
  },
  levels: {
    "Hypothalamus holds core temperature at a set point": { beginner: "The brain's thermostat" },
    "Cytokines raise prostaglandin E2 and reset the set point": { beginner: "Immune signals turn the thermostat up" },
    "Infection drives the cytokine response (viral, bacterial, parasitic)": { beginner: "Germs cause most fevers" },
    "Inflammation, malignancy, drugs or thrombosis release pyrogens": { beginner: "Other causes of fever" },
    "Heat production or retention overwhelms a normal set point (hyperthermia)": { beginner: "Overheating without a fever" },
    "Rigors, sweats, aches and a focal source": { beginner: "Shivers, sweats and clues" },
    "Raised CRP and white cells, positive cultures or films, raised lactate": { beginner: "Blood tests show infection" },
    "Sepsis and septic shock": { beginner: "Life-threatening infection" },
    "Febrile seizures, dehydration and organ damage from hyperthermia": { beginner: "Fits, dehydration, organ harm" },
  },
  enquiry: {
    opening: "Fever is costly: each degree of rise increases the body's energy use, yet the response has been kept across many species.",
    questions: [
      {
        question: "Does lowering a fever help or harm recovery from infection?",
        status: "debated",
        answer: {
          beginner: "Fever may help fight germs, so bringing it down is mainly for comfort; whether it changes how quickly people recover is not clear.",
          student: "Raised temperature can impair some microbes and enhance immune function, but fever also raises heart rate and oxygen demand. Trials in critically ill adults have not shown consistent benefit or harm from routinely lowering temperature.",
          advanced: "Effects may differ by pathogen, severity and patient group (for example people with limited cardiac reserve, or brain injury). Studies vary in method and endpoints, so the question is not settled.",
        },
        discriminate: "Do outcomes differ between fever control and permissive fever in specific infections and patient groups?",
        limits: "Trials are heterogeneous and usually underpowered for mortality.",
        claims: ["INP-FEV-010"],
      },
    ],
  },
  sources: [S.cksMalaria, S.cg151, S.ng253, S.ukGuidance, S.textbook],
  claims: [
    { id: "INP-FEV-010", text: "Hypothalamic temperature regulation; cytokine and prostaglandin E2 mechanism of fever and action of antipyretics; infective and non-infective causes; hyperthermia syndromes and why antipyretics fail; rigors and focal symptoms; sepsis pathophysiology; febrile seizures and organ damage; possible benefits of fever; atypical presentation in older and immunosuppressed people; pyrexia of unknown origin. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INP-FEV-001", text: "Adults 16 and over (not pregnant or recently pregnant), hospital settings: grade risk with history, examination and NEWS2 using clinical judgement (7 or more high, 5 to 6 medium, 1 to 4 low, 0 very low); a single parameter scoring 3 needs high-priority review by FY2 or above; mottled or ashen skin, non-blanching rash or cyanosis, or deterioration, raise risk above the score. Recalculate every 30 minutes (high), hourly (medium), 4 to 6 hours (low). Take microbiological and blood samples before antimicrobials. High risk: urgent FY2+ assessment; venous gas with glucose and lactate, blood culture, FBC, CRP, U&E, creatinine, LFTs, clotting, consider procalcitonin; broad-spectrum IV antibiotics within 1 hour of the NEWS2 score; IV fluid bolus within 1 hour unless contraindicated, isotonic crystalloid (balanced such as Hartmann's, or 0.9% saline), 250 mL ideally over 10 to 15 minutes, repeat to 1,000 mL total with reassessment, then senior advice. Vasopressors after discussion with critical care, possibly peripherally. No response within 1 hour: senior decision maker attends, critical care involved. Medium risk with lactate over 2 mmol/L or AKI: treat as high risk; otherwise review within 1 hour and consider deferring antibiotics up to 3 hours (low risk up to 6 hours).", source: "nice-ng253", locator: "Recommendations 1.6.1 to 1.6.5, 1.8.1 to 1.8.9, 1.8.11, 1.8.15 to 1.8.23", review: "unreviewed" },
    { id: "INP-FEV-002", text: "NICE CG151: suspect neutropenic sepsis in anyone having anticancer treatment who becomes unwell and refer immediately. Treat it as an acute medical emergency and offer empirical antibiotics immediately: piperacillin with tazobactam monotherapy, with no aminoglycoside and no empirical glycopeptide (even with a central line) unless there are specific indications, and do not remove the central line as part of initial management. Initial assessment: history, examination, full blood count, kidney and liver function with albumin, CRP, lactate and blood culture (plus a peripheral culture if there is a central line, and urinalysis in children under 5); no chest X-ray unless clinically indicated. Confirm the diagnosis when neutrophils are 0.5 x 10^9/L or lower with a temperature above 38 °C or other signs of sepsis. Assess risk within 24 hours with a validated score and consider outpatient antibiotics for low-risk patients. Offer adults expected to become significantly neutropenic on chemotherapy fluoroquinolone prophylaxis (ciprofloxacin is the licensed option; see MHRA fluoroquinolone warnings); do not routinely offer G-CSF for prevention. Give everyone on anticancer treatment written and oral information and 24-hour contact details.", source: "nice-cg151", locator: "Recommendations 1.1 to 1.5", review: "unreviewed" },
    { id: "INP-FEV-003", text: "Malaria is Plasmodium infection of red cells spread by female Anopheles mosquitoes: falciparum causes most deaths; vivax and ovale have dormant liver stages causing relapse months or years later; malariae can persist; knowlesi can be severe. Suspect malaria in anyone unwell or febrile who has visited an endemic area, whatever their chemoprophylaxis; it is often misdiagnosed as a viral illness, influenza, gastroenteritis or hepatitis, and absence of fever does not exclude it. Severe features: impaired consciousness, seizures, prostration, renal impairment, acidosis, hypoglycaemia, respiratory distress, severe anaemia, bleeding, shock and haemoglobinuria. Admit immediately for suspected severe or complicated malaria, suspected falciparum, pregnancy, children and people over 65; discuss all others urgently with infectious diseases. All cases are notifiable.", source: "nice-cks-malaria", locator: "CKS Malaria: Summary", review: "unreviewed" },
    { id: "INP-FEV-020", text: "Fever commonly defined as 38°C or above; early warning score and sepsis risk assessment; blood cultures, FBC, CRP, renal and liver function, glucose and lactate; urine, chest radiograph and focal cultures; repeated malaria films after travel; lumbar puncture and echocardiography as indicated; pyrexia of unknown origin work-up; antibiotics within the first hour for high-risk sepsis; immediate parenteral antibiotics for suspected meningococcal disease; empirical IV antibiotics for neutropenic sepsis; source-directed antibiotics; antipyretics for comfort; IV artesunate for severe falciparum malaria; cooling for hyperthermia; infant under 3 months as a red flag; escalation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
