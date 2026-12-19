import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Encephalitis. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against a guideline.
 */
export const encephalitis: TopicPage = {
  slug: "encephalitis",
  vignette: {
    text:
      "A 52-year-old woman is brought in by her husband. For three days she has had a fever and headache, and since yesterday she has been saying odd things, could not remember her daughter's visit that morning and put the kettle in the fridge. In the department she has a brief seizure that starts with lip-smacking. Her temperature is 38.6 °C. She is drowsy and muddled, uses the wrong words, and has no rash and only mild neck stiffness.",
    question: "What does the combination of fever with changed behaviour, memory and speech tell you about where the problem is, and what treatment should not wait?",
    reveal:
      "Encephalitis, most likely caused by herpes simplex virus (HSV). Fever with altered behaviour, memory loss, dysphasia and a temporal lobe seizure points to inflammation of the brain itself, classically the temporal lobes, where meningitis would leave thinking intact. Intravenous aciclovir is started as soon as the diagnosis is suspected, without waiting for the results of lumbar puncture or imaging.",
  },
  summary: {
    beginner:
      "Encephalitis is inflammation of the brain itself, usually from a virus and sometimes because the immune system attacks the brain by mistake. It causes fever, headache, confusion, strange behaviour, drowsiness and fits. The commonest serious cause is the cold sore virus. It is an emergency, because early antiviral treatment through a drip saves lives and prevents brain damage.",
    student:
      "Inflammation of the brain parenchyma causing altered mental state, usually with fever, seizures or focal signs. Herpes simplex virus type 1 is the commonest identified cause of sporadic encephalitis in the UK and targets the temporal and inferior frontal lobes. Other causes: varicella zoster virus, enteroviruses, travel-related arboviruses, HIV-associated infections in the immunocompromised, and autoimmune encephalitis such as anti-NMDA (N-methyl-D-aspartate) receptor encephalitis. Investigations: lumbar puncture (lymphocytic cerebrospinal fluid (CSF), raised protein, normal glucose) with PCR for HSV, varicella zoster and enterovirus; MRI; electroencephalogram (EEG). Give intravenous aciclovir immediately on suspicion and continue for at least 14 days if HSV is confirmed.",
    advanced:
      "CSF HSV PCR can be negative in the first few days of illness, so a negative early result with a compatible picture warrants continuing aciclovir and repeating the lumbar puncture. HSV encephalitis can trigger a secondary autoimmune encephalitis weeks later, presenting as relapse with negative PCR. Autoimmune causes should be considered early when the onset is subacute with psychiatric features, movement disorder, or seizures without fever, as immunotherapy and a search for a tumour change the outcome.",
  },
  normal: {
    beginner: "The brain is protected from germs in the blood by a tight barrier, and it is normally free of infection and of immune attack.",
    student:
      "The blood-brain barrier and limited immune surveillance keep the parenchyma sterile and uninflamed. The medial temporal lobes and limbic system support memory, emotion and behaviour; the dominant temporal lobe supports language comprehension.",
    advanced: "After primary infection HSV-1 lies latent in the trigeminal ganglion. How it reaches the brain is unsettled: reactivation with spread along trigeminal or olfactory pathways, or reactivation of virus already latent in brain tissue.",
  },
  keyPoints: [
    "Fever with altered behaviour, consciousness or new seizures is encephalitis until proven otherwise.",
    "Meningitis: headache, neck stiffness, photophobia, clear thinking. Encephalitis: the brain's function is disturbed.",
    "Start intravenous aciclovir on suspicion; do not wait for tests.",
    "Typical CSF: lymphocytes, raised protein, normal glucose; send viral PCR.",
    "Subacute psychiatric symptoms, seizures and abnormal movements in a young person: think autoimmune encephalitis.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Virus reaches the brain, or autoantibodies target it",
      why: {
        beginner: "A virus gets into the brain, or the body's own defences attack brain cells by mistake.",
        student: "HSV-1 by reactivation and neural spread; enteroviruses and arboviruses by the bloodstream; rabies by retrograde axonal transport. Autoimmune encephalitis is antibody mediated, sometimes triggered by a tumour (ovarian teratoma with anti-NMDA receptor antibodies) or a preceding infection.",
      },
      claims: ["NEU-ENC-010"],
    },
    {
      id: "inflam",
      kind: "process",
      label: "Infection and inflammation of brain parenchyma",
      from: [{ id: "cause", verb: "sets up", type: "causes" }],
      why: {
        beginner: "Brain cells are infected or attacked, and the brain's immune reaction adds to the damage.",
        student: "Neuronal infection with cell lysis, perivascular lymphocytic cuffing and microglial activation. HSV causes haemorrhagic necrosis, typically asymmetric, in the medial temporal and orbitofrontal regions.",
      },
      claims: ["NEU-ENC-010"],
    },
    {
      id: "dysfunction",
      kind: "symptom",
      label: "Confusion, behaviour change, memory loss, drowsiness",
      from: [{ id: "inflam", verb: "disrupts cortical function, causing", type: "causes" }],
      predict: "HSV favours the temporal lobes. Which functions would you expect to be lost?",
      why: {
        beginner: "The inflamed parts of the brain stop working, so thinking, memory, speech and behaviour go wrong.",
        student: "Temporal and limbic involvement gives amnesia, personality change, olfactory hallucinations and receptive dysphasia. Altered mental state lasting more than 24 hours is the defining clinical feature.",
      },
      claims: ["NEU-ENC-010"],
    },
    {
      id: "fever",
      kind: "sign",
      label: "Fever and headache",
      from: [{ id: "inflam", verb: "releases cytokines, causing", type: "causes" }],
      why: "A flu-like prodrome is common. Meningeal inflammation often coexists (meningoencephalitis), adding neck stiffness. Fever may be absent in autoimmune and immunocompromised cases.",
      claims: ["NEU-ENC-010"],
    },
    {
      id: "seizure",
      kind: "symptom",
      label: "Seizures and focal neurological signs",
      from: [{ id: "inflam", verb: "irritates and destroys cortex, causing", type: "causes" }],
      why: {
        beginner: "Inflamed brain tissue fires off abnormal electrical bursts, causing fits.",
        student: "Focal seizures with impaired awareness arising from the temporal lobe, with or without spread; hemiparesis, dysphasia or cranial nerve signs depending on site.",
      },
      claims: ["NEU-ENC-010"],
    },
    {
      id: "csf",
      kind: "lab",
      label: "Lymphocytic CSF with positive viral PCR; temporal lobe change on MRI",
      from: [{ id: "inflam", verb: "is shown by", type: "reveals" }],
      why: "CSF: raised lymphocytes, raised protein, normal glucose ratio; red cells may be present in HSV. PCR identifies the virus. MRI shows oedema and high signal in one or both temporal lobes. EEG shows slowing, sometimes with periodic discharges over the temporal region.",
      claims: ["NEU-ENC-010"],
    },
    {
      id: "oedema",
      kind: "process",
      label: "Cerebral oedema and raised intracranial pressure",
      from: [{ id: "inflam", verb: "with necrosis causes", type: "causes" }],
      why: "Swelling of inflamed and necrotic tissue adds mass effect. Falling conscious level is the main warning sign.",
      claims: ["NEU-ENC-010"],
    },
    {
      id: "sequelae",
      kind: "complication",
      label: "Death, or lasting memory, behaviour and seizure disorders",
      from: [
        { id: "oedema", verb: "if severe leads to", type: "risk" },
        { id: "inflam", verb: "leaves permanent damage, causing", type: "risk" },
      ],
      why: "Untreated HSV encephalitis is usually fatal. Even with treatment, many survivors have amnesia, personality change, dysphasia or epilepsy; delay in starting aciclovir worsens outcome.",
      claims: ["NEU-ENC-010"],
    },
  ],
  mindMap: [
    { label: "Infective causes", items: ["Herpes simplex virus", "Varicella zoster virus", "Enteroviruses", "Arboviruses in travellers", "Measles and mumps", "HIV-related infections"] },
    { label: "Autoimmune causes", items: ["Anti-NMDA receptor encephalitis", "Limbic encephalitis with other antibodies", "Acute disseminated encephalomyelitis"] },
    { label: "Features", items: ["Fever", "Headache", "Altered behaviour", "Memory loss", "Dysphasia", "Seizures", "Reduced consciousness"] },
    { label: "Mimics", items: ["Bacterial meningitis", "Septic encephalopathy", "Brain abscess", "Stroke", "Non-convulsive status epilepticus", "Alcohol withdrawal", "Acute psychosis"] },
    { label: "Tests", items: ["Lumbar puncture with viral PCR", "MRI brain", "EEG", "HIV test", "Antibody testing"] },
  ],
  presentation: {
    symptoms: [
      { text: "Confusion, odd behaviour or personality change", node: "dysfunction", presents: ["confusion-acute-and-chronic", "behaviour-personality-change"] },
      { text: "Headache with fever", node: "fever", presents: ["headache", "fever"] },
      { text: "Seizures", node: "seizure", presents: ["fits-seizures"] },
      { text: "Loss of memory for recent events", node: "dysfunction", presents: ["amnesia"] },
      { text: "Difficulty speaking or understanding", node: "dysfunction", presents: ["speech-and-language-problems"] },
    ],
    signs: [
      { text: "Reduced or fluctuating conscious level", node: "dysfunction", presents: ["decreased-loss-of-consciousness"] },
      { text: "Pyrexia; neck stiffness may be mild or absent", node: "fever", presents: ["neck-pain-stiffness"] },
      { text: "Focal signs: dysphasia, hemiparesis", node: "seizure" },
      { text: "Abnormal movements, hallucinations or catatonia in autoimmune cases", node: "cause", presents: ["involuntary-movements", "hallucinations"] },
    ],
    labs: [
      { text: "CSF: raised lymphocytes and protein, normal glucose", node: "csf" },
      { text: "Hyponatraemia from inappropriate antidiuretic hormone secretion", node: "inflam", presents: ["electrolyte-abnormalities"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment, capillary glucose, blood cultures and routine bloods",
        shows: {
          beginner: "Quick checks rule out low sugar and blood infection, which can look similar.",
          student: "Excludes hypoglycaemia and identifies sepsis and metabolic causes of encephalopathy. Sodium may be low.",
        },
        node: "fever",
        claims: ["NEU-ENC-001", "NEU-ENC-020"],
      },
      { test: "CT head before lumbar puncture when there are focal signs, seizures, papilloedema or a reduced conscious level", shows: "Identifies mass effect that would make lumbar puncture unsafe; often normal early in encephalitis. Imaging must not delay aciclovir.", node: "oedema", claims: ["NEU-ENC-020"] },
    ],
    confirmatory: [
      { test: "Lumbar puncture: opening pressure, cell count, protein, paired glucose, microscopy and culture, and PCR for HSV 1 and 2, varicella zoster virus and enterovirus", shows: "Lymphocytic CSF with raised protein and a positive PCR confirms viral encephalitis. HSV PCR can be falsely negative early; repeat after a few days if suspicion remains.", node: "csf", claims: ["NEU-ENC-020"] },
    ],
    definitive: [
      { test: "MRI brain", shows: "Temporal and inferior frontal signal change in HSV; other patterns suggest alternative causes or mimics.", node: "csf", claims: ["NEU-ENC-020"] },
      { test: "EEG, HIV test, and serum and CSF neuronal antibodies when no infection is found or the picture suggests an autoimmune cause", shows: "EEG shows encephalopathy and detects non-convulsive seizures. HIV changes the differential. Antibodies confirm autoimmune encephalitis and prompt a tumour search.", node: "cause", claims: ["NEU-ENC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Start intravenous aciclovir as soon as encephalitis is suspected, without waiting for lumbar puncture or imaging results; adjust the dose for renal function and keep the patient well hydrated", detail: "Aciclovir can crystallise in the renal tubules; monitor renal function.", claims: ["NEU-ENC-020"] },
      { action: "If bacterial meningitis cannot be excluded, give empirical intravenous antibiotics as well; treat seizures; manage the airway if consciousness is reduced", claims: ["NEU-ENC-020"] },
    ],
    firstLine: [
      { action: "Confirmed HSV encephalitis: continue intravenous aciclovir for 14 to 21 days", claims: ["NEU-ENC-020"] },
      { action: "Supportive care: fluids and sodium monitoring, antipyretics, nutrition, nursing care for the confused patient, thromboprophylaxis", claims: ["NEU-ENC-020"] },
    ],
    definitive: [
      { action: "Stop aciclovir only when an alternative diagnosis is made, or when PCR is negative on a properly timed sample with normal imaging and clinical recovery", claims: ["NEU-ENC-020"] },
      { action: "Autoimmune encephalitis: immunotherapy (corticosteroids, intravenous immunoglobulin or plasma exchange) under neurology, and a search for an underlying tumour", claims: ["NEU-ENC-020"] },
      { action: "Notify the health protection team (acute encephalitis is a notifiable disease); plan neurorehabilitation, neuropsychology follow-up and driving advice", claims: ["NEU-ENC-020"] },
    ],
    escalation: [
      { action: "Falling conscious level, uncontrolled seizures or signs of raised intracranial pressure: critical care and urgent neurology or neurosurgical advice", claims: ["NEU-ENC-020"] },
    ],
  },
  reasoning: [
    { answer: "The brain parenchyma is normally sterile and uninflamed; the temporal lobes and limbic system support memory, behaviour and language." },
    { answer: "A virus (most importantly HSV) or an autoantibody causes inflammation and necrosis of brain tissue." },
    { answer: "Cortical dysfunction, seizures, oedema and raised pressure; permanent damage to memory and behaviour if treatment is late." },
    { answer: "Fever and headache followed by altered behaviour, confusion or drowsiness, seizures and focal signs such as dysphasia." },
    { answer: "Bacterial meningitis, septic or metabolic encephalopathy, brain abscess, stroke, non-convulsive status epilepticus, intoxication or withdrawal, primary psychiatric illness." },
    { answer: "Any reduction in consciousness, repeated seizures or signs of raised pressure; and any delay in aciclovir." },
    { answer: "Treat for HSV at once, support the brain and body, confirm the cause with CSF and MRI, then tailor or stop treatment." },
    { answer: "A negative early PCR does not stop aciclovir; a subacute psychiatric onset or tumour points to immunotherapy; immunocompromise or travel widens the search." },
  ],
  twist: {
    change: "The patient is instead a 23-year-old woman with two weeks of insomnia, paranoid beliefs and agitation, who was about to be admitted to a psychiatric unit when she developed facial grimacing, a seizure and a fluctuating pulse and blood pressure. She has no fever. CSF shows a mild lymphocytosis and viral PCR is negative.",
    consequence: "Anti-NMDA receptor encephalitis is likely. She needs antibody testing in serum and CSF, immunotherapy, and pelvic imaging for an ovarian teratoma, whose removal improves outcome.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how the clinical picture distinguishes encephalitis from meningitis.",
      prompt: "Which tissue is inflamed in each, and what does that tissue do?",
      keyPoints: ["Meningitis inflames the coverings: headache, neck stiffness, photophobia", "Cerebral function is initially preserved in meningitis", "Encephalitis inflames parenchyma: altered behaviour, cognition, consciousness", "Seizures and focal signs indicate parenchymal involvement; the two often overlap"],
      model: "Meningitis is inflammation of the meninges, giving headache, neck stiffness and photophobia with clear thinking unless complications occur. Encephalitis is inflammation of the brain substance, so the brain's own functions fail: behaviour, memory, language and consciousness, with seizures and focal signs. Many patients have both.",
      rule: "Coverings hurt; parenchyma malfunctions.",
    },
    q2: {
      kind: "recognition",
      stem: "A 60-year-old man has two days of fever, headache and confusion. CSF shows 120 white cells per microlitre, nearly all lymphocytes, raised protein and a normal glucose ratio. HSV PCR sent on day two of illness is negative. MRI shows high signal in the left temporal lobe.",
      prompt: "Should aciclovir be stopped?",
      keyPoints: ["Clinical picture and MRI fit HSV encephalitis", "PCR can be falsely negative early", "Continue aciclovir", "Repeat lumbar puncture after a few days"],
      model: "No. The picture and imaging are typical of HSV encephalitis and PCR can be negative in the first days. Continue aciclovir and repeat the lumbar puncture.",
      answerLabel: "Continue aciclovir",
      rule: "An early negative PCR does not exclude HSV.",
    },
    q3: {
      kind: "management",
      stem: "A 45-year-old woman has fever, new confusion and has just had a focal seizure. She is drowsy but protecting her airway. Glucose is normal. A CT head is being arranged before lumbar puncture.",
      lead: "Which is the most appropriate immediate treatment?",
      options: [
        { text: "Intravenous aciclovir now", why: "Correct. Treatment starts on suspicion; delay worsens outcome." },
        { text: "Intravenous aciclovir once HSV PCR is positive", why: "PCR results take time and can be falsely negative early.", errorType: "sequencing" },
        { text: "Oral valaciclovir", why: "Oral treatment does not reliably achieve the levels needed initially.", errorType: "application" },
        { text: "Intravenous dexamethasone alone", why: "Steroids are not the treatment for HSV encephalitis.", errorType: "knowledge" },
        { text: "Observe until the CT and lumbar puncture are complete", why: "Investigations must not delay treatment.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Antibiotics are added if bacterial meningitis cannot be excluded. Aciclovir is dosed by weight and renal function.",
      rule: "Suspect encephalitis: aciclovir first.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A previously well 30-year-old has fever, headache and confusion. CSF results: white cells 85 per microlitre (90% lymphocytes), red cells 150 per microlitre, protein 0.9 g/L, CSF glucose 3.4 mmol/L with plasma glucose 5.5 mmol/L.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Viral encephalitis", why: "Correct. Lymphocytes, raised protein and normal glucose; red cells are seen in HSV." },
        { text: "Bacterial meningitis", why: "Would give neutrophils, high protein and low glucose.", errorType: "reading" },
        { text: "Tuberculous meningitis", why: "Lymphocytic but with low glucose and very high protein, and a longer history.", errorType: "discrimination" },
        { text: "Subarachnoid haemorrhage", why: "Far more red cells and xanthochromia, without a white cell excess of this size.", errorType: "discrimination" },
        { text: "Normal CSF", why: "Normal CSF has very few white cells and lower protein.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "The glucose ratio is normal (above about half of plasma), which argues against bacterial and tuberculous infection.",
      rule: "Lymphocytes with normal glucose: viral.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 56-year-old man on day four of intravenous aciclovir for HSV encephalitis has a rising creatinine. He is passing little urine and has had limited fluid intake.",
      lead: "Which is the most likely explanation?",
      options: [
        { text: "Aciclovir crystal nephropathy", why: "Correct. Aciclovir precipitates in renal tubules, especially with dehydration." },
        { text: "Rhabdomyolysis from HSV", why: "Not a typical feature.", errorType: "knowledge" },
        { text: "Inappropriate antidiuretic hormone secretion", why: "Causes hyponatraemia, not a rising creatinine.", errorType: "mechanism" },
        { text: "Contrast nephropathy from MRI", why: "Gadolinium is not a typical cause of acute kidney injury.", errorType: "discrimination" },
        { text: "Post-infectious glomerulonephritis", why: "Follows streptococcal infection, with haematuria and oedema.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Hydrate, review the dose for renal function with pharmacy advice, and continue treating the encephalitis.",
      rule: "Aciclovir needs water.",
    },
  },
  levels: {
    "Virus reaches the brain, or autoantibodies target it": { beginner: "A virus or the immune system attacks the brain" },
    "Infection and inflammation of brain parenchyma": { beginner: "The brain itself becomes inflamed" },
    "Confusion, behaviour change, memory loss, drowsiness": { beginner: "Muddled, acting strangely, forgetful, sleepy" },
    "Fever and headache": { beginner: "Fever and headache" },
    "Seizures and focal neurological signs": { beginner: "Fits, speech trouble or weakness" },
    "Lymphocytic CSF with positive viral PCR; temporal lobe change on MRI": { beginner: "Spinal fluid and scan show the inflammation" },
    "Cerebral oedema and raised intracranial pressure": { beginner: "The brain swells" },
    "Death, or lasting memory, behaviour and seizure disorders": { beginner: "Can be fatal or leave lasting memory problems" },
  },
  enquiry: {
    opening: "Most adults carry herpes simplex virus for life, yet only a tiny number ever develop encephalitis.",
    questions: [
      {
        question: "Why does a virus that usually causes only cold sores occasionally destroy the temporal lobes?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows for sure. The virus sleeps in a nerve near the face in most people; in a very few it reaches the brain, and we cannot yet predict who.",
          student: "HSV-1 is latent in the trigeminal ganglion. Encephalitis may follow reactivation with spread along trigeminal branches to the meninges of the middle and anterior cranial fossae or along the olfactory tract, which would explain the temporal and orbitofrontal pattern. Most cases occur in people with no evident immune deficiency.",
          advanced: "Rare inherited defects of innate antiviral signalling (the Toll-like receptor 3 and interferon pathway) have been identified in some children with HSV encephalitis, which suggests that host factors within the brain matter. These account for a small fraction of cases, and the trigger in most adults remains unexplained.",
        },
        discriminate: "If host innate immunity is decisive, affected adults should carry more variants in antiviral signalling genes than matched carriers without encephalitis; if route of spread is decisive, viral strain or site of latency should differ.",
        limits: "The disease is rare, brain tissue is seldom available, and animal models do not reproduce human latency well.",
        claims: ["NEU-ENC-010"],
      },
    ],
  },
  sources: [S.cg150, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-ENC-010", text: "Infective and autoimmune causes of encephalitis; HSV latency and predilection for temporal and orbitofrontal regions; pathology of parenchymal inflammation and necrosis; clinical features and distinction from meningitis; typical CSF, MRI and EEG findings; cerebral oedema; outcome and sequelae, including high mortality when HSV encephalitis is untreated; anti-NMDA receptor encephalitis and its association with ovarian teratoma; host susceptibility. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-ENC-001", text: "NICE CG150: evaluate, and consider investigation or referral for, headache with any red flag: worsening headache with fever; sudden onset reaching maximum within 5 minutes; new neurological deficit, cognitive dysfunction or personality change; impaired consciousness; head trauma within about 3 months; headache triggered by cough, Valsalva, sneeze or exercise; orthostatic headache; features of giant cell arteritis or acute angle-closure glaucoma; or a substantial change in headache character. Also consider investigation or referral for new headache with compromised immunity, malignancy (under 20, or a cancer that spreads to the brain) or unexplained vomiting.", source: "nice-cg150", locator: "Recommendations 1.1.1, 1.1.2", review: "unreviewed" },
    { id: "NEU-ENC-020", text: "Immediate empirical intravenous aciclovir with renal dose adjustment and hydration; indications for CT before lumbar puncture; CSF analysis with PCR for HSV, varicella zoster virus and enterovirus and repeat sampling when early PCR is negative; MRI, EEG, HIV and antibody testing; 14 to 21 days of aciclovir for confirmed HSV; antibiotics when bacterial meningitis is possible; immunotherapy and tumour search for autoimmune encephalitis; notification; critical care escalation and rehabilitation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
