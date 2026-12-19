import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Tetanus. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; wound prophylaxis and treatment points are not yet checked
 * against UK guidance (including the UK immunisation handbook).
 */
export const tetanus: TopicPage = {
  slug: "tetanus",
  vignette: {
    text:
      "A 74-year-old keen gardener comes to the emergency department because for two days she has been unable to open her mouth properly and her neck and back feel stiff. Nine days ago she pricked her forearm deeply on a rose thorn while digging in manure; the puncture looks almost healed. She cannot recall any vaccinations since childhood. While being examined she is startled by a dropped tray and her back arches in a painful spasm, though she stays fully alert.",
    question: "How can a small, nearly healed wound on the arm lock the jaw and cause spasms of the whole body?",
    reveal:
      "Tetanus. Spores of Clostridium tetani from soil germinated in the deep, poorly oxygenated puncture and released a toxin that travels up motor nerves to the spinal cord and brainstem. There it blocks the inhibitory nerve cells that normally quieten motor neurones, so muscles contract unopposed and any stimulus sets off a spasm. The diagnosis is clinical. She needs a quiet critical care setting with airway protection, tetanus immunoglobulin, wound debridement, metronidazole, benzodiazepines for spasms and, later, a full course of vaccine.",
  },
  summary: {
    beginner:
      "Tetanus is caused by a germ that lives in soil and manure. Its spores get into a wound, grow where there is little oxygen and make a poison that affects the nerves. The poison stops the nerves that tell muscles to relax, so muscles stiffen and go into painful spasms, starting with the jaw ('lockjaw'). Breathing can be affected, so it needs intensive care. It is rare in the UK because of vaccination, which is the best protection.",
    student:
      "Tetanus is a toxin-mediated disease caused by Clostridium tetani, an anaerobic, spore-forming Gram-positive bacillus found in soil and animal faeces. Spores enter through wounds (often trivial), burns, injecting sites or the umbilical stump and germinate in anaerobic conditions. The toxin tetanospasmin travels by retrograde axonal transport to the central nervous system and blocks release of the inhibitory transmitters glycine and gamma-aminobutyric acid (GABA), causing rigidity and reflex spasms with preserved consciousness: trismus, risus sardonicus, neck and abdominal rigidity, opisthotonus, laryngospasm and autonomic instability. Incubation is usually days to three weeks. Diagnosis is clinical. Treatment: airway and critical care, intravenous immunoglobulin, wound debridement, antibiotics against anaerobes (benzylpenicillin and metronidazole), benzodiazepines (with magnesium, and paralysis with ventilation if severe), and active immunisation because disease does not confer immunity. Prevention is the five-dose UK vaccine schedule and risk-based wound prophylaxis. It is a notifiable disease.",
    advanced:
      "Tetanospasmin is a zinc metalloprotease that cleaves synaptobrevin, a vesicle docking protein, in inhibitory interneurons; binding is effectively irreversible, so recovery requires new nerve terminals and takes weeks. Immunoglobulin neutralises only toxin that has not yet entered neurones, which is why symptoms may progress after treatment. The amount of toxin that causes disease is too small to immunise. Autonomic dysfunction (labile blood pressure, arrhythmias, sweating), from disinhibited sympathetic outflow, is a leading cause of death once ventilation is secured. Clinical forms are generalised, localised, cephalic (cranial nerve palsies after head wounds) and neonatal.",
  },
  normal: {
    beginner: "When the brain tells a muscle to tighten, other nerve cells in the spinal cord tell the opposing muscles to relax and stop the signal from running on. This braking system keeps movement smooth.",
    student:
      "Alpha motor neurones are held in check by inhibitory interneurons in the spinal cord and brainstem (including Renshaw cells) that release glycine and GABA. This provides reciprocal inhibition of antagonists and limits reflex responses to sensory input.",
    advanced: "Transmitter release needs the SNARE proteins (synaptobrevin on the vesicle; syntaxin and SNAP-25 on the membrane) to dock and fuse vesicles. The clostridial neurotoxins all cleave SNARE proteins; which cells they act in determines whether the result is spastic or flaccid.",
  },
  keyPoints: [
    "A clinical diagnosis: trismus, rigidity and stimulus-triggered spasms in an alert patient.",
    "The wound may be trivial or healed; ask about soil, injecting drug use and vaccination.",
    "Toxin blocks inhibitory interneurons (glycine and GABA): unopposed muscle contraction.",
    "Threats to life: laryngospasm, respiratory failure and autonomic instability.",
    "Treat with immunoglobulin, debridement, metronidazole, benzodiazepines and critical care.",
    "Vaccinate after recovery: infection does not give immunity.",
  ],
  mechanism: [
    {
      id: "wound",
      kind: "trigger",
      label: "Contaminated wound in an under-immunised person",
      why: {
        beginner: "Soil or manure carrying the spores gets into a cut, puncture or burn in someone without up-to-date vaccination.",
        student: "Tetanus-prone wounds include puncture injuries, wounds with soil or manure contamination, devitalised tissue, burns, compound fractures and injecting sites. Older adults who missed vaccination, people who inject drugs and newborns of unimmunised mothers are at most risk.",
      },
      claims: ["INF-TET-010"],
    },
    {
      id: "germinate",
      kind: "process",
      label: "Spores germinate in anaerobic tissue",
      from: [{ id: "wound", verb: "provides low oxygen, so", type: "causes" }],
      why: {
        beginner: "The spores wake up only where there is little oxygen, such as deep or dead tissue.",
        student: "Clostridium tetani is an obligate anaerobe. Necrotic tissue, foreign bodies and co-infection lower the redox potential and allow spores to germinate. The bacteria stay in the wound; they do not invade.",
      },
      claims: ["INF-TET-010"],
    },
    {
      id: "toxin",
      kind: "process",
      label: "Tetanospasmin travels up motor nerves to the spinal cord",
      from: [{ id: "germinate", verb: "releases toxin, and", type: "causes" }],
      why: {
        beginner: "The germ makes a poison that is taken up by nerve endings near the wound and carried inside the nerves to the spinal cord and brain.",
        student: "Toxin enters lower motor neurone terminals and moves by retrograde axonal transport to the cell body, then crosses the synapse into inhibitory interneurons. Shorter nerves deliver it sooner, which is why the jaw and face are affected first.",
      },
      claims: ["INF-TET-010"],
    },
    {
      id: "disinhibit",
      kind: "process",
      label: "Inhibitory interneurons cannot release glycine or GABA",
      from: [{ id: "toxin", verb: "cleaves synaptobrevin, so", type: "causes" }],
      predict: "If the nerves that tell muscles to relax are silenced while the ones that tell them to contract still work, what will the muscles do when the person is startled?",
      why: {
        beginner: "The poison switches off the nerve cells that act as brakes on the muscles.",
        student: "Cleavage of synaptobrevin prevents vesicle fusion in inhibitory terminals. Motor neurones fire unchecked, agonists and antagonists contract together, and sensory stimuli produce exaggerated reflex responses.",
      },
      claims: ["INF-TET-010"],
    },
    {
      id: "rigidity",
      kind: "sign",
      label: "Trismus, risus sardonicus and muscle rigidity",
      from: [{ id: "disinhibit", verb: "produces", type: "causes" }],
      why: {
        beginner: "The jaw will not open, the face is pulled into a fixed grin, and the neck, back and tummy muscles are stiff.",
        student: "Masseter spasm causes trismus (lockjaw); facial muscle contraction gives risus sardonicus; axial rigidity affects neck, back and abdominal wall. Touching the posterior pharynx with a spatula provokes a bite instead of a gag.",
      },
      claims: ["INF-TET-010"],
    },
    {
      id: "spasm",
      kind: "symptom",
      label: "Painful generalised spasms triggered by noise, light or touch",
      from: [{ id: "disinhibit", verb: "lets any stimulus set off", type: "causes" }],
      why: {
        beginner: "A noise, touch or bright light sets off violent, painful tightening of the whole body while the person stays fully awake.",
        student: "Reflex spasms with opisthotonus (arched back, flexed arms, extended legs) lasting seconds to minutes, with preserved consciousness, which separates them from seizures. Spasms can fracture vertebrae and tear muscle.",
      },
      claims: ["INF-TET-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Tests non-specific: raised creatine kinase, wound culture often negative",
      from: [{ id: "spasm", verb: "damages muscle, giving", type: "reveals" }],
      why: {
        beginner: "No quick test proves tetanus. Blood tests may show muscle damage, and the germ is often not found in the wound.",
        student: "Creatine kinase may be raised from sustained contraction, with a risk of rhabdomyolysis. Wound culture is frequently negative, and a positive culture does not prove disease. Low or absent antitoxin antibody in blood taken before immunoglobulin supports the diagnosis.",
      },
      claims: ["INF-TET-010"],
    },
    {
      id: "airway",
      kind: "complication",
      label: "Laryngospasm, respiratory failure and aspiration",
      from: [{ id: "spasm", verb: "of the larynx and chest wall causes", type: "risk" }],
      why: {
        beginner: "Spasm of the throat and breathing muscles can stop the person breathing or let food and saliva into the lungs.",
        student: "Laryngeal and respiratory muscle spasm cause asphyxia; dysphagia and pooled secretions lead to aspiration pneumonia. Early intubation or tracheostomy is often needed.",
      },
      claims: ["INF-TET-010"],
    },
    {
      id: "autonomic",
      kind: "complication",
      label: "Autonomic instability: labile blood pressure and arrhythmia",
      from: [{ id: "disinhibit", verb: "also releases sympathetic outflow, causing", type: "risk" }],
      why: {
        beginner: "The automatic nerves that control heart rate and blood pressure also lose their brakes, so both swing dangerously.",
        student: "Disinhibited sympathetic activity gives tachycardia, swings between hypertension and hypotension, sweating, fever and arrhythmias, typically in the second week.",
      },
      claims: ["INF-TET-010"],
    },
  ],
  mindMap: [
    { label: "Tetanus-prone wounds", items: ["Puncture injuries", "Soil or manure contamination", "Devitalised tissue", "Burns", "Compound fractures", "Injecting sites"] },
    { label: "Clinical forms", items: ["Generalised", "Localised", "Cephalic", "Neonatal"] },
    { label: "Features", items: ["Trismus", "Risus sardonicus", "Rigidity", "Opisthotonus", "Dysphagia", "Autonomic instability"] },
    { label: "Treatment", items: ["Airway and critical care", "Tetanus immunoglobulin", "Wound debridement", "Metronidazole", "Benzodiazepines", "Magnesium", "Vaccination"] },
    { label: "Differentials of trismus and spasm", items: ["Dental abscess or quinsy", "Acute dystonic drug reaction", "Strychnine poisoning", "Hypocalcaemic tetany", "Meningitis", "Seizure"] },
  ],
  presentation: {
    symptoms: [
      { text: "Difficulty opening the mouth and jaw stiffness", node: "rigidity", claims: ["INF-TET-010"] },
      { text: "Difficulty swallowing", node: "rigidity", presents: ["swallowing-problems"] },
      { text: "Stiff, painful neck, back and abdomen", node: "rigidity", presents: ["neck-pain-stiffness"] },
      { text: "Painful spasms set off by noise, light or touch, with full awareness", node: "spasm", presents: ["muscle-pain-myalgia"], claims: ["INF-TET-010"] },
      { text: "A recent wound, often minor or forgotten", node: "wound", presents: ["skin-laceration-injury"] },
    ],
    signs: [
      { text: "Trismus and risus sardonicus", node: "rigidity" },
      { text: "Board-like abdominal wall and neck rigidity; opisthotonus in spasm", node: "spasm" },
      { text: "Spatula test: biting down on the spatula instead of gagging", node: "rigidity" },
      { text: "Tachycardia, sweating and swinging blood pressure", node: "autonomic" },
      { text: "Stridor, cyanosis or apnoea during spasms", node: "airway", presents: ["stridor"] },
    ],
    labs: [
      { text: "Raised creatine kinase; check renal function for rhabdomyolysis", node: "tests" },
      { text: "Normal calcium, and normal cerebrospinal fluid if examined", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis from history (wound, immunisation status) and examination",
        shows: {
          beginner: "The story and the look of the patient make the diagnosis; treatment must not wait for tests.",
          student: "Trismus, rigidity and stimulus-sensitive spasms with clear consciousness. No laboratory test confirms or excludes tetanus in time to guide treatment.",
        },
        node: "rigidity",
        claims: ["INF-TET-020"],
      },
      { test: "Calcium, creatine kinase, urea and electrolytes, blood gas", shows: "Excludes hypocalcaemic tetany and detects rhabdomyolysis, acute kidney injury and ventilatory failure.", node: "tests", claims: ["INF-TET-020"] },
    ],
    confirmatory: [
      { test: "Serum for tetanus antitoxin antibody, taken before immunoglobulin is given", shows: "A low or absent level supports the diagnosis; a protective level makes it unlikely but does not exclude it.", node: "tests", claims: ["INF-TET-020"] },
    ],
    definitive: [
      { test: "Wound tissue or pus to a reference laboratory for culture and toxin gene detection", shows: "Clostridium tetani or its toxin gene, when found. A negative result does not exclude tetanus.", node: "germinate", claims: ["INF-TET-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Airway first: senior anaesthetic and critical care review, early intubation or tracheostomy if spasms threaten the airway; nurse in a quiet, dim room with minimal handling", claims: ["INF-TET-020"] },
      { action: "Control spasms with benzodiazepines", claims: ["INF-TET-002"] },
    ],
    firstLine: [
      { action: "Neutralise unbound toxin with intravenous human normal immunoglobulin (IVIG), dosed to give 5,000 IU of anti-tetanus antibody under 50 kg or 10,000 IU from 50 kg; intravenous tetanus immunoglobulin is no longer available in the UK", claims: ["INF-TET-002"] },
      { action: "Remove the source: early wound debridement and antibiotics active against anaerobes (intravenous benzylpenicillin and metronidazole, with microbiology advice)", claims: ["INF-TET-002"] },
      { action: "Notify the local health protection team (routine, but urgent if linked to injecting drug use)", claims: ["INF-TET-001"] },
    ],
    definitive: [
      { action: "Supportive care over weeks: nutrition, venous thromboembolism prophylaxis, pressure care, physiotherapy and analgesia while new nerve terminals form", claims: ["INF-TET-020"] },
      { action: "Start or complete a course of tetanus-containing vaccine during recovery, because the disease does not produce immunity", claims: ["INF-TET-002"] },
    ],
    escalation: [
      { action: "Severe spasms: magnesium sulfate infusion, then neuromuscular blockade with sedation and mechanical ventilation", claims: ["INF-TET-020"] },
      { action: "Autonomic instability: invasive monitoring, magnesium and short-acting agents titrated in critical care", claims: ["INF-TET-020"] },
      { action: "Prevention after any wound: clean and debride, check immunisation history, and give a reinforcing vaccine dose and, for high-risk tetanus-prone wounds, intramuscular tetanus immunoglobulin according to wound risk and vaccine history; five doses of vaccine at the scheduled ages is the full UK course", claims: ["INF-TET-003", "INF-TET-020"] },
    ],
  },
  reasoning: [
    { answer: "Inhibitory interneurons releasing glycine and GABA restrain motor neurones, relax antagonists and damp reflexes." },
    { answer: "Spores germinate in an anaerobic wound; tetanospasmin reaches the cord through motor nerves and stops inhibitory transmitter release." },
    { answer: "Unopposed motor firing gives rigidity and reflex spasms; the larynx, respiratory muscles and autonomic system are involved, with risk of asphyxia, aspiration, fractures, rhabdomyolysis and cardiovascular collapse." },
    { answer: "Lockjaw, dysphagia, stiff neck and trunk, then painful stimulus-triggered spasms in a fully conscious person, days to weeks after a wound." },
    { answer: "Dental or peritonsillar infection, acute dystonia from antipsychotics or metoclopramide, hypocalcaemic tetany, strychnine poisoning, meningitis, seizures, rabies and neuroleptic malignant syndrome." },
    { answer: "Laryngospasm and respiratory failure, a short interval from first symptom to first spasm, and autonomic instability." },
    { answer: "Protect the airway, neutralise free toxin with immunoglobulin, stop production by debridement and metronidazole, control spasms, support for weeks, then immunise." },
    { answer: "Severity and speed of onset decide between ward-level sedation and paralysis with ventilation; after an injury, wound type and vaccine history decide whether vaccine, immunoglobulin, both or neither is needed." },
  ],
  twist: {
    change: "A 30-year-old with a similar locked jaw and arched neck has no wound, is fully vaccinated, and was given metoclopramide yesterday for vomiting; his eyes are deviated upwards.",
    consequence: "This is an acute dystonic reaction with oculogyric crisis, not tetanus. It resolves within minutes of an antimuscarinic such as procyclidine, and the causative drug is stopped.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a toxin produced in a wound on the arm causes spasm of the jaw and back.",
      prompt: "Follow the toxin from the wound to its target, then say what the target normally does.",
      keyPoints: ["Clostridium tetani stays in the wound and releases tetanospasmin", "Retrograde axonal transport in motor neurones to the cord and brainstem", "Cleaves synaptobrevin in inhibitory interneurons: no glycine or GABA release", "Motor neurones fire unopposed: rigidity and reflex spasms, short nerves first"],
      model: "The organism does not spread; its toxin does. Tetanospasmin is taken up at motor nerve terminals and carried by retrograde axonal transport to the spinal cord and brainstem, where it enters inhibitory interneurons and cleaves synaptobrevin, preventing release of glycine and GABA. Without inhibition, motor neurones fire continuously and in response to any stimulus, so agonist and antagonist muscles contract together. Muscles supplied by short nerves, such as the masseters, are affected first.",
      rule: "Tetanus removes the brakes; it does not press the accelerator.",
    },
    q2: {
      kind: "recognition",
      stem: "A man who injects heroin into his thigh muscles attends with three days of jaw stiffness, difficulty swallowing and a rigid abdomen. He is alert. Loud noises make his whole body stiffen painfully. Serum calcium is normal.",
      prompt: "What is the diagnosis, and what confirms it?",
      keyPoints: ["Injecting site as an anaerobic wound", "Trismus, dysphagia, rigidity", "Stimulus-triggered spasms with clear consciousness", "Clinical diagnosis; do not wait for tests"],
      model: "Generalised tetanus, with intramuscular or subcutaneous injecting as the portal of entry. The diagnosis is clinical; no test confirms it in time, so treatment starts at once with airway assessment, immunoglobulin, debridement of any abscess, metronidazole and benzodiazepines.",
      answerLabel: "Tetanus",
      rule: "Lockjaw plus stimulus-triggered spasms in an alert patient is tetanus.",
    },
    q3: {
      kind: "management",
      stem: "A woman with suspected generalised tetanus has had two spasms in the emergency department, during the second of which she made a crowing noise and her oxygen saturation fell briefly.",
      lead: "What is the most important immediate step?",
      options: [
        { text: "Urgent anaesthetic and critical care review to secure the airway", why: "Correct. Laryngospasm during spasms is the immediate threat to life." },
        { text: "Send wound swabs and await culture before treating", why: "Culture is often negative and never guides immediate care.", errorType: "sequencing" },
        { text: "Give a tetanus vaccine booster and discharge with review", why: "Vaccine is needed later but does nothing for established disease.", errorType: "application" },
        { text: "Start oral metronidazole and admit to an open ward bay", why: "Antibiotic is part of care, but an open, noisy bay provokes spasms and the airway is unprotected.", errorType: "sequencing" },
        { text: "Arrange an urgent EEG", why: "She is conscious during spasms; these are not seizures.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Airway comes first. Immunoglobulin, debridement, metronidazole and spasm control follow in a quiet critical care environment.",
      rule: "In tetanus the airway kills first.",
    },
    q4: {
      kind: "management",
      stem: "A man recovering from tetanus after four weeks in hospital asks whether he is now protected for life.",
      lead: "What is the correct advice?",
      options: [
        { text: "He needs a full course of tetanus vaccine because the illness does not give immunity", why: "Correct. The amount of toxin that causes disease is too small to induce protective antibody." },
        { text: "He is immune for life and needs no vaccine", why: "Natural infection does not protect; second attacks are recorded.", errorType: "mechanism" },
        { text: "The immunoglobulin he received gives lasting protection", why: "Passive antibody is cleared over weeks.", errorType: "mechanism" },
        { text: "Vaccine must be avoided because it could cause a relapse", why: "The vaccine is an inactivated toxoid and cannot cause tetanus.", errorType: "knowledge" },
        { text: "He only needs long-term prophylactic antibiotics", why: "Antibiotics do not provide immunity against toxin.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Active immunisation with toxoid is part of treatment and is started during convalescence.",
      rule: "Surviving tetanus does not vaccinate you.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 45-year-old woman who had a total thyroidectomy two days ago has tingling around her mouth and in her fingers, and painful cramping of her hands with the wrists flexed and fingers extended. Tapping in front of her ear makes the corner of her mouth twitch. She can open her mouth fully.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Hypocalcaemia from hypoparathyroidism", why: "Correct. Perioral and distal paraesthesiae, carpal spasm and a positive Chvostek sign after thyroid surgery." },
        { text: "Tetanus from the surgical wound", why: "Tetanus gives trismus and axial rigidity without paraesthesiae; a clean surgical wound at two days is not a typical source.", errorType: "discrimination" },
        { text: "Acute dystonic drug reaction", why: "Gives sustained abnormal postures of neck, eyes or jaw, not paraesthesiae with carpal spasm.", errorType: "discrimination" },
        { text: "Focal seizure", why: "Does not explain bilateral paraesthesiae and the Chvostek sign.", errorType: "reading" },
        { text: "Hyperventilation from anxiety alone", why: "Can cause similar tetany through alkalosis, but recent thyroidectomy makes true hypocalcaemia the diagnosis to prove and treat.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Tetany (peripheral nerve hyperexcitability from low ionised calcium) is distal with sensory symptoms; tetanus (central disinhibition) starts in the jaw and trunk with no sensory change.",
      rule: "Tetany tingles and starts in the hands; tetanus locks the jaw.",
    },
  },
  levels: {
    "Contaminated wound in an under-immunised person": { beginner: "A dirty wound without up-to-date vaccination" },
    "Spores germinate in anaerobic tissue": { beginner: "Spores wake up where there is little oxygen" },
    "Tetanospasmin travels up motor nerves to the spinal cord": { beginner: "A poison travels up the nerves" },
    "Inhibitory interneurons cannot release glycine or GABA": { beginner: "The nerve brakes are switched off" },
    "Trismus, risus sardonicus and muscle rigidity": { beginner: "Locked jaw and stiff muscles" },
    "Painful generalised spasms triggered by noise, light or touch": { beginner: "Painful whole-body spasms" },
    "Tests non-specific: raised creatine kinase, wound culture often negative": { beginner: "No test proves it" },
    "Laryngospasm, respiratory failure and aspiration": { beginner: "Breathing can stop" },
    "Autonomic instability: labile blood pressure and arrhythmia": { beginner: "Heart rate and blood pressure swing" },
  },
  enquiry: {
    opening: "Tetanus toxin and botulinum toxin are close relatives that cut the same family of proteins, yet one causes rigid spasm and the other floppy paralysis.",
    questions: [
      {
        question: "Why do two toxins with almost the same action produce opposite clinical pictures?",
        status: "established",
        answer: {
          beginner: "Both stop nerve endings from releasing their chemical messengers. Botulinum toxin stays at the nerve endings on muscle, so the muscle gets no signal and goes floppy. Tetanus toxin travels up the nerve and acts on the 'brake' nerves in the spinal cord, so the muscle gets too much signal and goes stiff.",
          student: "Both are zinc proteases that cleave SNARE proteins and block vesicle fusion. Botulinum toxin acts at the neuromuscular junction, blocking acetylcholine release: descending flaccid paralysis. Tetanospasmin undergoes retrograde transport and transcytosis into inhibitory interneurons, blocking glycine and GABA release: spastic paralysis.",
          advanced: "The difference lies in trafficking. Tetanospasmin is sorted into a transport compartment that avoids acidification and carries it to the cell body, whereas botulinum toxin enters recycling vesicles and is released into the terminal's cytosol locally. At high doses each toxin can show some of the other's effects, which fits a difference of routing and not of enzymatic target.",
        },
        discriminate: "Applied directly to an isolated nerve-muscle preparation, where no transport to the cord is possible, tetanus toxin would be expected to weaken transmission as botulinum toxin does.",
        limits: "Why the two toxins are sorted into different compartments at the same nerve terminal is understood in outline only.",
        claims: ["INF-TET-010"],
      },
    ],
  },
  sources: [S.ukhsaTetanus, S.ukhsaNotifiable, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-TET-010", text: "Inhibitory interneurons, glycine and GABA, and SNARE-dependent transmitter release; Clostridium tetani as a soil anaerobe whose spores germinate in devitalised wounds; retrograde axonal transport of tetanospasmin and cleavage of synaptobrevin; incubation of days to three weeks; clinical features (trismus, risus sardonicus, rigidity, opisthotonus, stimulus-triggered spasms with preserved consciousness, spatula test); clinical forms; complications including laryngospasm, aspiration, rhabdomyolysis and autonomic instability; non-specific laboratory findings; lack of immunity after infection; comparison with botulinum toxin; differential diagnosis including dystonia and hypocalcaemic tetany. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-TET-001", text: "In England, registered medical practitioners must report any suspected notifiable disease to UKHSA without waiting for laboratory confirmation: urgent diseases by telephone to the local health protection team within 24 hours, and all cases through the online service within 3 days. Urgent examples include acute meningitis, meningococcal septicaemia, measles, acute infectious hepatitis, enteric fever, infectious bloody diarrhoea, HUS, invasive group A streptococcal disease, Legionnaires disease, diphtheria, mpox and viral haemorrhagic fever; routine examples include chickenpox, mumps, rubella, scarlet fever, COVID-19, CJD, leprosy and acute encephalitis (TB, malaria and tetanus become urgent in stated situations; whooping cough is urgent in the acute phase). Confidential patient information can be shared without consent for this purpose.", source: "ukhsa-notifiable-diseases", locator: "How to report; Diseases you must report; Why you must report", review: "unreviewed" },
    { id: "INF-TET-002", text: "Suspected tetanus: early wound debridement; antibiotics active against anaerobes such as intravenous benzylpenicillin and metronidazole, chosen with microbiology; intravenous human normal immunoglobulin (IVIG) dosed to give 5,000 IU of anti-tetanus antibody under 50 kg or 10,000 IU from 50 kg, because intravenous tetanus immunoglobulin is no longer available in the UK; tetanus vaccination; supportive care with benzodiazepines for spasms, treatment of autonomic dysfunction, ventilation and a quiet room. Localised tetanus is managed as clinical tetanus.", source: "ukhsa-tetanus-guidance", locator: "Section 6 Clinical management; 6.1 Treatment with IVIG", review: "unreviewed" },
    { id: "INF-TET-003", text: "Tetanus-prone wounds include punctures (for example a rusty nail), wounds with foreign bodies, compound fractures, wounds or burns with systemic sepsis and some animal bites; high risk if heavily contaminated (soil, manure), surgery delayed over 6 hours, or extensive devitalised tissue. Clean all wounds, debride devitalised tissue and give antibiotics for tetanus-prone wounds. Fully primed with last dose within 10 years (or up to date for age in children): nothing extra. Primed but last dose over 10 years ago: reinforcing vaccine for tetanus-prone wounds, plus one dose of intramuscular tetanus immunoglobulin at a different site if high risk. Not adequately primed or uncertain (including born before 1961): vaccine for any wound, plus immunoglobulin if tetanus-prone. A clean wound is under 6 hours old, non-penetrating, with negligible tissue damage.", source: "ukhsa-tetanus-guidance", locator: "Section 7.2 to 7.3 and table 4", review: "unreviewed" },
    { id: "INF-TET-020", text: "Clinical diagnosis without waiting for tests; calcium, creatine kinase and renal function; antitoxin antibody level before immunoglobulin and reference laboratory testing of wound material; airway protection and critical care in a quiet environment; human tetanus immunoglobulin (or normal immunoglobulin); wound debridement and metronidazole; benzodiazepines, magnesium and neuromuscular blockade with ventilation for spasms; management of autonomic instability; notification; vaccination during recovery; risk-based wound prophylaxis with vaccine and immunoglobulin, and five doses as the full UK course. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
