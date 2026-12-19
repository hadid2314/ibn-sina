import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Sore throat: how pharyngeal inflammation produces pain, the common viral and streptococcal causes, glandular fever,
 * and the dangerous ones (quinsy, deep neck infection, epiglottitis, agranulocytosis, cancer). Teaching draft, not
 * clinically reviewed. Investigation and management points come from general UK teaching and have not yet been checked
 * against UK guidance.
 */
export const soreThroat: TopicPage = {
  slug: "sore-throat",
  vignette: {
    text:
      "A 24-year-old woman has had a sore throat for five days that has become much worse on the left. She can barely open her mouth, cannot swallow her saliva, and her voice sounds muffled, as if she has a hot potato in her mouth. Temperature 38.7 °C, heart rate 108 per minute, oxygen saturation 98% on air, no stridor. The left tonsil is pushed towards the midline and the uvula is deviated to the right.",
    question: "What is causing her symptoms, and what should happen first?",
    reveal:
      "A peritonsillar abscess (quinsy): tonsillitis has spread outside the tonsil capsule and pus has collected between the tonsil and the pharyngeal muscles. Trismus, a muffled voice, drooling and a deviated uvula point to it. She needs same-day ENT assessment for needle aspiration or incision and drainage, IV antibiotics, analgesia and IV fluids because she cannot swallow. Her airway is not compromised now, but any stridor or breathing difficulty would need immediate senior airway help.",
  },
  summary: {
    beginner:
      "Most sore throats are caused by viruses and get better on their own in about a week. Some are caused by bacteria, especially a germ called strep, and a few need antibiotics. Rarely, a sore throat signals something serious: a collection of pus beside the tonsil, swelling that can block the airway, or a blood problem that has stopped the body fighting infection.",
    student:
      "Acute sore throat is mostly viral pharyngitis. Group A beta-haemolytic Streptococcus (GAS) causes a minority; clinical scores (FeverPAIN or Centor) estimate the likelihood and guide no, delayed or immediate antibiotics, phenoxymethylpenicillin being first line. Infectious mononucleosis (Epstein–Barr virus, EBV) gives exudative tonsillitis with posterior cervical nodes, fatigue and splenomegaly; amoxicillin causes a rash. Red flags: unable to swallow saliva, stridor, drooling, trismus (quinsy, parapharyngeal or retropharyngeal abscess, epiglottitis), immunosuppression or drugs causing neutropenia (carbimazole, clozapine, chemotherapy), and a persistent unilateral sore throat in a smoker (cancer).",
    advanced:
      "Clinical scores only modestly predict GAS, and antibiotics shorten symptoms by a small amount; their main justifications are severe illness and reducing suppurative complications. Non-suppurative complications such as rheumatic fever are now rare in the UK but remain important globally. Adult supraglottitis is often more insidious than classic childhood epiglottitis, which has become rare since Haemophilus influenzae type b vaccination.",
  },
  normal: {
    beginner: "The back of the throat and the tonsils are lined with sensitive tissue and contain immune tissue that catches germs coming in through the mouth and nose.",
    student:
      "The tonsils and adenoids form part of Waldeyer's ring of lymphoid tissue. The oropharynx is supplied mainly by the glossopharyngeal nerve (IX), and the hypopharynx and larynx by the vagus (X). Swallowing stretches inflamed mucosa, so pain peaks on swallowing.",
    advanced: "The peritonsillar space lies between the tonsillar capsule and the superior constrictor, and the parapharyngeal and retropharyngeal spaces communicate with the mediastinum, which is why deep neck infections can descend.",
  },
  keyPoints: [
    "Most sore throats are viral and self-limiting; use FeverPAIN or Centor to guide antibiotics.",
    "Phenoxymethylpenicillin is first line when an antibiotic is needed; avoid amoxicillin if glandular fever is possible.",
    "Drooling, trismus, muffled voice and a deviated uvula: quinsy, same-day ENT.",
    "Stridor, drooling or inability to swallow saliva: think epiglottitis, do not examine the throat, call senior airway help.",
    "Sore throat on carbimazole or clozapine: urgent full blood count for agranulocytosis.",
  ],
  mechanism: [
    {
      id: "mucosa",
      kind: "trigger",
      label: "Inflamed pharyngeal mucosa and tonsils hurt on swallowing",
      why: {
        beginner: "When the lining of the throat is inflamed, its nerves send pain, especially when swallowing stretches it.",
        student: "Inflammatory mediators sensitise glossopharyngeal and vagal afferents; swallowing moves the inflamed mucosa, and pain can be referred to the ear.",
      },
      claims: ["ENP-STH-010"],
    },
    {
      id: "viral",
      kind: "process",
      label: "Viral pharyngitis inflames the throat with a cold",
      from: [{ id: "mucosa", verb: "is most often caused when", type: "causes" }],
      why: {
        beginner: "Cold viruses inflame the throat along with the nose, causing a runny nose and cough too.",
        student: "Rhinovirus, adenovirus, coronaviruses and influenza cause pharyngitis with coryza, cough and hoarseness; these features make streptococcal infection less likely.",
      },
      claims: ["ENP-STH-010"],
    },
    {
      id: "strep",
      kind: "process",
      label: "Group A streptococci infect the tonsils (bacterial tonsillitis)",
      from: [{ id: "mucosa", verb: "is caused when", type: "causes" }],
      why: {
        beginner: "Strep bacteria infect the tonsils, making them swollen with white patches and causing fever.",
        student: "GAS causes exudative tonsillitis with fever, tender anterior cervical nodes and no cough or coryza; it can cause scarlet fever, quinsy and, rarely, rheumatic fever or post-streptococcal glomerulonephritis.",
      },
      claims: ["ENP-STH-010"],
    },
    {
      id: "ebv",
      kind: "process",
      label: "Epstein–Barr virus drives lymphoid swelling (glandular fever)",
      from: [{ id: "mucosa", verb: "is caused when", type: "causes" }],
      why: {
        beginner: "A virus common in teenagers and young adults makes the tonsils, neck glands and spleen swell and causes deep tiredness.",
        student: "EBV infects B lymphocytes; the T-cell response causes tonsillar enlargement with exudate, palatal petechiae, posterior cervical lymphadenopathy, splenomegaly and fatigue.",
      },
      claims: ["ENP-STH-010"],
    },
    {
      id: "deep",
      kind: "process",
      label: "Infection spreads into deep spaces or the supraglottis",
      from: [{ id: "strep", verb: "can spread when", type: "causes" }],
      predict: "Why does a peritonsillar abscess cause trismus (difficulty opening the mouth)?",
      why: {
        beginner: "Sometimes infection spreads beyond the tonsil to form a pus pocket, or swells the flap above the voice box.",
        student: "Peritonsillar abscess (quinsy), parapharyngeal and retropharyngeal abscess, and supraglottitis (epiglottitis) cause severe pain, drooling, muffled voice, trismus and, in supraglottitis, stridor.",
      },
      claims: ["ENP-STH-010"],
    },
    {
      id: "score",
      kind: "sign",
      label: "Fever, tonsillar exudate, tender nodes and no cough (FeverPAIN or Centor)",
      from: [{ id: "strep", verb: "is suggested by", type: "reveals" }],
      why: {
        beginner: "A high temperature, pus on the tonsils, sore neck glands and no cough point to a bacterial cause.",
        student: "FeverPAIN: fever in the past 24 hours, purulence, attending rapidly, inflamed tonsils, no cough or coryza. Centor: tonsillar exudate, tender anterior cervical nodes, history of fever, absence of cough. Higher scores mean GAS is more likely.",
      },
      claims: ["ENP-STH-020"],
    },
    {
      id: "monospot",
      kind: "lab",
      label: "Atypical lymphocytes and positive heterophile antibody test",
      from: [{ id: "ebv", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A blood test shows the unusual white cells and antibodies of glandular fever.",
        student: "Lymphocytosis with atypical lymphocytes and a positive heterophile antibody (Monospot) test, which can be negative early; EBV serology if doubt remains. Liver enzymes are often mildly raised.",
      },
      claims: ["ENP-STH-020"],
    },
    {
      id: "quinsy",
      kind: "sign",
      label: "Trismus, muffled voice, drooling and a deviated uvula",
      from: [{ id: "deep", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Difficulty opening the mouth, a muffled voice, dribbling and the dangly bit at the back pushed to one side.",
        student: "Unilateral peritonsillar bulge with uvular deviation suggests quinsy; neck swelling or stiffness suggests parapharyngeal or retropharyngeal abscess; stridor and tripod posture suggest supraglottitis.",
      },
      claims: ["ENP-STH-010"],
    },
    {
      id: "airway",
      kind: "complication",
      label: "Airway obstruction, sepsis or mediastinal spread",
      from: [{ id: "deep", verb: "can cause", type: "risk" }],
      why: "Supraglottic or deep neck swelling can obstruct the airway; deep neck infection can spread to the mediastinum or cause internal jugular vein thrombophlebitis (Lemierre syndrome). Agranulocytosis lets a simple infection become overwhelming sepsis.",
      claims: ["ENP-STH-010"],
    },
  ],
  mindMap: [
    { label: "Viral", items: ["Common cold viruses", "Influenza", "COVID-19", "Glandular fever (EBV)", "Primary HIV"] },
    { label: "Bacterial", items: ["Group A streptococcus", "Scarlet fever", "Gonococcal pharyngitis", "Diphtheria (rare, unvaccinated)"] },
    { label: "Suppurative and airway", items: ["Peritonsillar abscess (quinsy)", "Parapharyngeal or retropharyngeal abscess", "Supraglottitis or epiglottitis", "Lemierre syndrome"] },
    { label: "Other", items: ["Agranulocytosis (carbimazole, clozapine, chemotherapy)", "Reflux", "Oropharyngeal or laryngeal cancer", "Candida in immunosuppression"] },
    { label: "Red flags", items: ["Stridor or breathing difficulty", "Drooling or unable to swallow saliva", "Trismus, muffled voice", "Neck swelling or stiffness", "Neutropenic drugs or immunosuppression", "Persistent unilateral pain in a smoker"] },
    { label: "Key tests", items: ["FeverPAIN or Centor score", "Full blood count and film", "Heterophile antibody test", "Throat swab (selected cases)", "CT neck for deep infection", "Nasendoscopy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sore throat with runny nose, cough and hoarse voice", node: "viral", presents: ["cough", "hoarseness-and-voice-change"] },
      { text: "Sudden sore throat with fever, no cough, painful swallowing", node: "strep", presents: ["fever"] },
      { text: "Weeks of tiredness with sore throat and swollen neck glands in a young adult", node: "ebv", presents: ["fatigue", "lymphadenopathy"] },
      { text: "Worsening one-sided pain, difficulty opening the mouth, drooling, muffled voice", node: "quinsy", presents: ["swallowing-problems"] },
      { text: "Noisy breathing, sitting forward and drooling", node: "airway", presents: ["stridor"] },
      { text: "Persistent one-sided sore throat with ear pain or a neck lump in a smoker", node: "mucosa", presents: ["painful-ear", "neck-lump"], claims: ["ENP-STH-020"] },
    ],
    signs: [
      { text: "Tonsillar exudate, tender anterior cervical nodes, fever", node: "score" },
      { text: "Sandpaper rash and strawberry tongue (scarlet fever)", node: "strep", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Palatal petechiae, posterior cervical nodes, splenomegaly", node: "ebv", presents: ["organomegaly"] },
      { text: "Peritonsillar bulge with uvular deviation and trismus", node: "quinsy" },
    ],
    labs: [
      { text: "Atypical lymphocytes and positive heterophile antibody test", node: "monospot", claims: ["ENP-STH-020"] },
      { text: "Very low neutrophil count in a patient on carbimazole, clozapine or chemotherapy", node: "airway", claims: ["ENP-STH-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Assess airway, ability to swallow and observations; calculate FeverPAIN or Centor score",
        shows: {
          beginner: "Checks breathing and swallowing first, then estimates how likely a bacterial cause is.",
          student: "Stridor, drooling or inability to swallow saliva change the pathway to an airway emergency; otherwise the score guides antibiotic decisions.",
        },
        node: "score",
        claims: ["ENP-STH-001"],
      },
      { test: "Full blood count urgently in anyone taking a drug that can cause neutropenia, or who is immunosuppressed", shows: "Agranulocytosis or neutropenia needing urgent treatment.", node: "airway", claims: ["ENP-STH-020"] },
    ],
    confirmatory: [
      { test: "Full blood count, film and heterophile antibody test if glandular fever is suspected", shows: "Lymphocytosis with atypical cells and a positive test; mildly raised liver enzymes.", node: "monospot", claims: ["ENP-STH-020"] },
      { test: "Throat swab in selected cases (recurrent or severe illness, outbreaks)", shows: "Group A streptococcus or other organism.", node: "strep", claims: ["ENP-STH-020"] },
    ],
    definitive: [
      { test: "Contrast CT of the neck, and nasendoscopy by ENT when deep infection or supraglottitis is suspected", shows: "Parapharyngeal or retropharyngeal collection, supraglottic swelling, airway calibre.", node: "deep", claims: ["ENP-STH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stridor, drooling or inability to swallow saliva: keep the patient calm and upright, do not examine the throat with a spatula, give oxygen and call senior anaesthetic and ENT help", claims: ["ENP-STH-020"] },
      { action: "Suspected neutropenic sepsis: stop the causative drug, urgent full blood count and immediate IV antibiotics", claims: ["ENP-STH-020"] },
    ],
    firstLine: [
      { action: "All: paracetamol or ibuprofen, fluids, and safety-netting about red flags and expected duration of about a week", claims: ["ENP-STH-001"] },
      { action: "Low clinical score: no antibiotic. Intermediate: consider no or a delayed prescription. High: consider an immediate antibiotic, phenoxymethylpenicillin first line, clarithromycin if penicillin-allergic", claims: ["ENP-STH-001"] },
    ],
    definitive: [
      { action: "Quinsy: needle aspiration or incision and drainage, IV antibiotics, analgesia and fluids; deep neck abscess: IV antibiotics and surgical drainage", claims: ["ENP-STH-020"] },
      { action: "Glandular fever: supportive care, avoid amoxicillin, and avoid contact sport while the spleen may be enlarged; recurrent severe tonsillitis: consider tonsillectomy", claims: ["ENP-STH-020"] },
    ],
    escalation: [
      { action: "Same-day ENT for quinsy, deep neck infection, inability to swallow fluids or suspected supraglottitis; suspected cancer pathway referral for a persistent unexplained sore throat with red flags", claims: ["ENP-STH-001", "ENP-STH-020"] },
    ],
  },
  reasoning: [
    { answer: "The pharynx and tonsils are lined by sensitive mucosa supplied by IX and X, with lymphoid tissue that responds to infection." },
    { answer: "Viruses, group A streptococci or EBV inflame the mucosa and lymphoid tissue; occasionally infection spreads into deep spaces or the supraglottis." },
    { answer: "Most settle in about a week; complications include quinsy, deep neck abscess, airway obstruction, sepsis and rare post-streptococcal disease." },
    { answer: "Pain on swallowing with fever, exudate, nodes, coryza or cough, fatigue, unilateral pain, trismus, drooling, voice change or stridor." },
    { answer: "Most likely: viral pharyngitis, then streptococcal tonsillitis and glandular fever. Most dangerous: supraglottitis, quinsy and deep neck abscess, agranulocytosis, cancer." },
    { answer: "Stridor, drooling, inability to swallow saliva, trismus, neck swelling, a neutropenia-causing drug or immunosuppression, persistent unilateral symptoms in a smoker." },
    { answer: "Secure the airway when threatened; otherwise analgesia and score-guided antibiotics, drainage for collections, and urgent blood count for at-risk drugs." },
    { answer: "Airway signs, a collection, a low neutrophil count, EBV or a persistent unexplained course each switch the plan away from routine primary care management." },
  ],
  twist: {
    change: "The patient is instead a 35-year-old woman taking carbimazole for Graves' disease who has had a sore throat and fever for one day.",
    consequence: "Agranulocytosis must be excluded: stop carbimazole, check an urgent full blood count, and if neutrophils are very low treat as neutropenic sepsis with immediate IV antibiotics and specialist advice.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with tonsillitis often complains of ear pain on swallowing.",
      prompt: "Which nerve supplies the tonsil and also the middle ear?",
      keyPoints: ["Glossopharyngeal nerve supplies the tonsillar fossa", "It also supplies the middle ear via the tympanic branch", "Swallowing stretches inflamed tissue", "Signals converge centrally", "Pain referred to the ear"],
      model: "The tonsillar fossa is supplied by the glossopharyngeal nerve, which also supplies the middle ear through its tympanic branch. Swallowing stretches the inflamed tonsil, and because the afferents share a central pathway, the brain attributes part of the pain to the ear.",
      rule: "Throat and ear share IX.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old man has had a sore throat for 12 hours that is now severe. He is sitting forward, drooling, with a muffled voice and soft inspiratory stridor. The oropharynx looks only mildly red.",
      prompt: "What is the most dangerous likely diagnosis, and what should be done?",
      keyPoints: ["Severe pain out of proportion to oropharyngeal findings", "Drooling and muffled voice", "Stridor", "Acute supraglottitis", "Do not examine with a spatula; senior airway and ENT help now"],
      model: "Acute supraglottitis (epiglottitis): swelling above the vocal cords threatens the airway. Keep him upright and calm, give oxygen, avoid instrumenting the throat, and call senior anaesthetic and ENT help immediately for airway assessment and protection, then IV antibiotics and steroids.",
      answerLabel: "Acute supraglottitis",
      rule: "Pain worse than it looks plus drooling: look below the tonsils.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 19-year-old student has a sore throat, fever and extreme tiredness for ten days. There is exudate on both tonsils, palatal petechiae, enlarged posterior cervical nodes and a palpable spleen tip.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Infectious mononucleosis", why: "Correct. Young adult, prolonged fatigue, posterior nodes, palatal petechiae and splenomegaly." },
        { text: "Group A streptococcal tonsillitis", why: "Exudate fits, but posterior nodes, splenomegaly and long fatigue point to EBV.", errorType: "discrimination" },
        { text: "Peritonsillar abscess", why: "Would be unilateral with trismus and uvular deviation.", errorType: "discrimination" },
        { text: "Viral pharyngitis from a cold virus", why: "Usually with coryza and cough, shorter, without splenomegaly.", errorType: "discrimination" },
        { text: "Acute lymphoblastic leukaemia", why: "Possible in principle but much less likely with this classic picture; the blood film would help.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Posterior cervical nodes and splenomegaly with prolonged fatigue in a young adult point to glandular fever.",
      rule: "Tired teen, big spleen: think EBV.",
    },
    q4: {
      kind: "investigation",
      stem: "A 30-year-old man with schizophrenia taking clozapine has a sore throat and a temperature of 38.4 °C.",
      lead: "What is the most important first investigation?",
      options: [
        { text: "Urgent full blood count", why: "Correct. Clozapine can cause agranulocytosis; a low neutrophil count changes management at once." },
        { text: "Throat swab", why: "Does not identify the life-threatening problem.", errorType: "application" },
        { text: "Heterophile antibody test", why: "Glandular fever is less important than excluding agranulocytosis.", errorType: "sequencing" },
        { text: "Calculate FeverPAIN and decide on antibiotics", why: "Scores do not apply when a drug may have caused neutropenia.", errorType: "application" },
        { text: "Lateral neck radiograph", why: "No airway features.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Sore throat or fever on clozapine, carbimazole or chemotherapy needs an urgent neutrophil count.",
      rule: "Sore throat on clozapine: count the neutrophils.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A 28-year-old woman has a two-day sore throat with fever, purulent tonsils and no cough. FeverPAIN score is 4. She has no drug allergies and no red flags.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Analgesia and consider an immediate course of phenoxymethylpenicillin", why: "Correct. A high score makes streptococcal infection more likely; phenoxymethylpenicillin is first line." },
        { text: "Amoxicillin", why: "Not first line, and causes a rash if this is glandular fever.", errorType: "knowledge" },
        { text: "Same-day ENT referral", why: "No red flags or complications.", errorType: "threshold" },
        { text: "Oral corticosteroids alone", why: "Not routine treatment for tonsillitis.", errorType: "application" },
        { text: "Urgent tonsillectomy", why: "Only considered for recurrent severe episodes, never acutely.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "With a high clinical score and no red flags, analgesia plus phenoxymethylpenicillin is reasonable.",
      rule: "High score, no flags: penicillin V.",
    },
  },
  levels: {
    "Inflamed pharyngeal mucosa and tonsils hurt on swallowing": { beginner: "Inflamed throat hurts" },
    "Viral pharyngitis inflames the throat with a cold": { beginner: "A cold virus" },
    "Group A streptococci infect the tonsils (bacterial tonsillitis)": { beginner: "Strep infects the tonsils" },
    "Epstein–Barr virus drives lymphoid swelling (glandular fever)": { beginner: "Glandular fever" },
    "Infection spreads into deep spaces or the supraglottis": { beginner: "Infection spreads deeper" },
    "Fever, tonsillar exudate, tender nodes and no cough (FeverPAIN or Centor)": { beginner: "Signs of a bacterial cause" },
    "Atypical lymphocytes and positive heterophile antibody test": { beginner: "Blood test for glandular fever" },
    "Trismus, muffled voice, drooling and a deviated uvula": { beginner: "Can't open mouth, muffled voice" },
    "Airway obstruction, sepsis or mediastinal spread": { beginner: "Blocked airway or severe infection" },
  },
  enquiry: {
    opening: "For a generation, sore throats were treated with antibiotics partly to prevent rheumatic fever; in the UK that reason has largely faded.",
    questions: [
      {
        question: "How much do antibiotics help an ordinary sore throat?",
        status: "established",
        answer: {
          beginner: "Antibiotics shorten a sore throat by only a little, usually less than a day, and bring side effects, so most people do better without them.",
          student: "Pooled trials show antibiotics modestly reduce symptom duration and reduce suppurative complications such as quinsy, but the absolute benefit for most people is small; clinical scores help target those with more to gain.",
          advanced: "The benefit is greater when GAS is confirmed, and the case for treatment differs where rheumatic fever remains common. Population-level effects on resistance are harder to quantify per prescription.",
        },
        discriminate: "Would rapid point-of-care testing for GAS in UK primary care reduce prescribing without increasing complications?",
        limits: "Older trials were done when complications were commoner, and diagnostic criteria varied.",
        claims: ["ENP-STH-010"],
      },
    ],
  },
  sources: [S.ng84, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENP-STH-010", text: "Innervation of the pharynx and referred otalgia; deep neck spaces; mechanisms and features of viral pharyngitis, group A streptococcal tonsillitis and scarlet fever, infectious mononucleosis, peritonsillar and deep neck abscess, supraglottitis, Lemierre syndrome and drug-induced agranulocytosis; post-streptococcal complications; evidence on antibiotic benefit. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENP-STH-001", text: "NG84: acute sore throat is self-limiting (about 1 week); use FeverPAIN or Centor. FeverPAIN 0 to 1 or Centor 0 to 2: no antibiotic. FeverPAIN 2 to 3: no antibiotic or back-up prescription (use if no improvement in 3 to 5 days). FeverPAIN 4 to 5 or Centor 3 to 4: immediate or back-up antibiotic. Systemically very unwell or high risk: immediate antibiotic. Refer to hospital for severe systemic infection or suppurative complications (quinsy, parapharyngeal or retropharyngeal abscess, Lemierre syndrome). Rapid strep A tests are not for routine use. Adults: phenoxymethylpenicillin 5 to 10 days; clarithromycin 5 days if allergic (erythromycin in pregnancy). Paracetamol or ibuprofen, fluids, medicated lozenges for some adults.", source: "nice-ng84", locator: "Recommendations 1.1.3 to 1.1.13, 1.2.1 to 1.2.3, 1.3.1 (table 1)", review: "unreviewed" },
    { id: "ENP-STH-020", text: "Airway assessment first; FeverPAIN and Centor scores and their elements; urgent full blood count for patients on neutropenia-causing drugs; full blood count, film and heterophile antibody test for glandular fever; throat swab in selected cases; CT neck and nasendoscopy for deep infection; airway emergency management without throat examination; neutropenic sepsis treatment; analgesia and safety-netting; no, delayed or immediate antibiotics with phenoxymethylpenicillin first line and clarithromycin in penicillin allergy; drainage of quinsy; avoiding amoxicillin and contact sport in glandular fever; tonsillectomy for recurrent tonsillitis; ENT and suspected cancer referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
