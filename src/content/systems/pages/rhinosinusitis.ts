import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Rhinosinusitis, acute and chronic. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are not yet checked against NICE.
 * The common cold and other upper respiratory tract infections have their own page.
 */
export const rhinosinusitis: TopicPage = {
  slug: "rhinosinusitis",
  vignette: {
    text:
      "A 38-year-old woman had a cold eight days ago. The runny nose has become thick and yellow, her nose is blocked on both sides and she has a dull ache across her cheeks that is worse when she bends forward. Her sense of smell is reduced. Her temperature is 37.5 °C. Both cheeks are mildly tender. Her eyes look normal and move fully, her vision is normal and she has no severe headache.",
    question: "Why does a cold lead to pain and pressure in the face, and does she need an antibiotic?",
    reveal:
      "Acute rhinosinusitis. Swelling of the nasal lining after a viral infection blocks the narrow drainage openings of the sinuses, so mucus is trapped and pressure builds. At eight days this is still most likely viral and will usually settle within two to three weeks without antibiotics. Paracetamol or ibuprofen and nasal saline are reasonable. Swelling or redness around an eye, double vision, a severe frontal headache or drowsiness would suggest spread beyond the sinus and need emergency assessment.",
  },
  summary: {
    beginner:
      "The sinuses are air spaces in the bones of the face that drain into the nose through small openings. When the lining of the nose swells, usually after a cold, the openings block, mucus builds up and the face aches. Most attacks clear within two to three weeks without antibiotics. If symptoms last for months it is called chronic, and is treated with salt-water rinses and steroid nasal sprays. Swelling around the eye or a severe headache needs urgent attention.",
    student:
      "Rhinosinusitis is inflammation of the nose and paranasal sinuses: nasal blockage or discharge (anterior or postnasal) with facial pain or pressure or reduced smell. Acute rhinosinusitis lasts less than 12 weeks and is usually viral; bacterial infection (Streptococcus pneumoniae, Haemophilus influenzae, Moraxella catarrhalis) complicates a small minority and is suggested by symptoms beyond about 10 days, purulent discharge, severe local pain, fever and a 'double sickening' pattern. Management is symptomatic for the first 10 days; after that consider a high-dose intranasal corticosteroid or a back-up antibiotic (phenoxymethylpenicillin first choice). Chronic rhinosinusitis (CRS) lasts 12 weeks or more, with or without nasal polyps; treat with saline irrigation and intranasal corticosteroids, and refer if this fails. Red flags: unilateral symptoms, bloodstained discharge, periorbital swelling, visual symptoms, severe frontal headache, neurological signs.",
    advanced:
      "Chronic rhinosinusitis is better understood as a chronic inflammatory disease of the mucosa than as persistent infection. Disease with polyps is commonly driven by type 2 inflammation (eosinophils, interleukin-4, -5 and -13) and associates with asthma and aspirin-exacerbated respiratory disease, which is why biologics that target these pathways are used in severe polyp disease. The simple model of an obstructed ostium explains acute disease well but explains chronic disease poorly: surgery that opens the ostia improves access for topical treatment rather than curing the inflammation.",
  },
  normal: {
    beginner: "The sinuses are hollow spaces in the cheeks, forehead and between the eyes. Their lining makes a thin layer of mucus, and tiny hairs sweep it out through small openings into the nose.",
    student:
      "The maxillary, frontal, ethmoid and sphenoid sinuses are lined by ciliated respiratory epithelium. Mucociliary clearance carries mucus towards the natural ostia. The frontal, maxillary and anterior ethmoid sinuses drain through the ostiomeatal complex in the middle meatus; the posterior ethmoid and sphenoid drain to the sphenoethmoidal recess. The orbit and anterior cranial fossa are separated from the sinuses by thin bone.",
    advanced: "The maxillary ostium is high on the medial wall, so drainage depends on cilia rather than gravity. Valveless veins and thin bony walls allow infection to reach the orbit and cranial cavity.",
  },
  keyPoints: [
    "Acute rhinosinusitis is usually viral and settles in two to three weeks; antibiotics make little difference for most.",
    "Symptoms for 10 days or less: no antibiotic. Longer: consider an intranasal corticosteroid or a back-up antibiotic.",
    "Chronic rhinosinusitis is 12 weeks or more: saline irrigation and intranasal corticosteroid.",
    "Unilateral polyp, blockage or bloodstained discharge: urgent referral to exclude tumour.",
    "Periorbital swelling, visual change, severe frontal headache or neurological signs: emergency admission.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Viral upper respiratory infection, allergy or other mucosal irritant",
      why: {
        beginner: "A cold is the usual start. Hay fever, smoking and dental infection can also set it off.",
        student: "Viral rhinitis is the usual trigger. Allergic rhinitis, smoking, anatomical narrowing, dental infection, impaired cilia (cystic fibrosis, primary ciliary dyskinesia) and immunodeficiency predispose.",
      },
      claims: ["ENT-RS-010"],
    },
    {
      id: "oedema",
      kind: "process",
      label: "Mucosal inflammation and oedema of the nose and sinus lining",
      from: [{ id: "trigger", verb: "inflames the lining, causing", type: "causes" }],
      why: {
        beginner: "The lining swells and makes more mucus.",
        student: "Vasodilatation, oedema and goblet cell hypersecretion; viral injury slows ciliary beating.",
      },
      claims: ["ENT-RS-010"],
    },
    {
      id: "ostium",
      kind: "process",
      label: "Sinus ostia block and mucociliary clearance fails",
      from: [{ id: "oedema", verb: "narrows the drainage pathway, so", type: "causes" }],
      predict: "The sinus keeps making mucus but its only exit is shut. What happens inside the sinus?",
      why: {
        beginner: "The swollen lining closes the small openings, so mucus cannot drain out.",
        student: "Obstruction of the ostiomeatal complex traps secretions; oxygen is absorbed, pressure changes, and stagnant mucus favours bacterial growth.",
      },
      claims: ["ENT-RS-010"],
    },
    {
      id: "blockage",
      kind: "symptom",
      label: "Nasal blockage, discharge and reduced smell",
      from: [{ id: "oedema", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "The swollen lining blocks the nose and stops smells reaching the top of the nose. Mucus runs out of the front or down the back of the throat.",
        student: "Congestion and secretions obstruct airflow; conductive hyposmia arises because odorants cannot reach the olfactory cleft; postnasal drip causes cough.",
      },
      claims: ["ENT-RS-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Facial pain or pressure, worse on bending forward",
      from: [{ id: "ostium", verb: "traps secretions under pressure, felt as", type: "causes" }],
      why: {
        beginner: "Trapped mucus presses on the walls of the sinus. Bending forward increases the pressure.",
        student: "Pressure and inflammation stimulate trigeminal afferents; maxillary sinusitis may be felt in the upper teeth because the superior alveolar nerves run in the sinus wall.",
      },
      claims: ["ENT-RS-010"],
    },
    {
      id: "bacterial",
      kind: "process",
      label: "Secondary bacterial infection in a minority",
      from: [{ id: "ostium", verb: "allows", type: "risk" }],
      why: {
        beginner: "Sometimes bacteria grow in the trapped mucus. The person starts to improve and then gets worse again.",
        student: "Pneumococcus, Haemophilus influenzae and Moraxella catarrhalis. Suggested by symptoms beyond 10 days, purulent discharge, severe unilateral pain, fever and worsening after initial improvement.",
      },
      claims: ["ENT-RS-010"],
    },
    {
      id: "endoscopy",
      kind: "lab",
      label: "Mucopus or polyps on nasal endoscopy; sinus opacification on CT",
      from: [{ id: "ostium", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A thin camera in the nose can see pus or polyps. A scan shows sinuses filled with fluid or thick lining.",
        student: "Endoscopy shows oedema, mucopurulent discharge from the middle meatus or polyps. CT shows mucosal thickening, fluid levels and blocked ostiomeatal complexes; it is used for surgical planning and complications, not for routine diagnosis.",
      },
      claims: ["ENT-RS-020"],
    },
    {
      id: "chronic",
      kind: "complication",
      label: "Chronic rhinosinusitis with or without nasal polyps",
      from: [{ id: "oedema", verb: "if inflammation persists beyond 12 weeks becomes", type: "risk" }],
      uncertain: true,
      why: {
        beginner: "In some people the lining stays swollen for months and may form soft grape-like swellings called polyps.",
        student: "Persistent mucosal inflammation, often type 2 with eosinophils when polyps are present; associated with asthma and aspirin sensitivity. Why some people develop it is not fully understood.",
      },
      claims: ["ENT-RS-010"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Orbital and intracranial spread",
      from: [{ id: "bacterial", verb: "can cross thin bone and veins, causing", type: "risk" }],
      why: {
        beginner: "Rarely infection spreads to the eye socket or the brain. This is an emergency.",
        student: "Periorbital and orbital cellulitis, subperiosteal and orbital abscess (mainly from the ethmoids); frontal osteomyelitis (Pott's puffy tumour), meningitis, subdural empyema, brain abscess and cavernous sinus thrombosis.",
      },
      claims: ["ENT-RS-010"],
    },
  ],
  mindMap: [
    { label: "Definitions", items: ["Acute: under 12 weeks", "Chronic: 12 weeks or more", "With or without nasal polyps"] },
    { label: "Predisposing factors", items: ["Viral cold", "Allergic rhinitis", "Asthma", "Smoking", "Septal deviation", "Dental infection", "Cystic fibrosis and ciliary disorders", "Immunodeficiency"] },
    { label: "Symptoms", items: ["Nasal blockage", "Discharge or postnasal drip", "Facial pain or pressure", "Reduced smell", "Cough"] },
    { label: "Treatment", items: ["Analgesia", "Saline irrigation", "Intranasal corticosteroid", "Back-up antibiotic if prolonged", "Endoscopic sinus surgery", "Biologics for severe polyp disease"] },
    { label: "Red flags", items: ["Unilateral symptoms or polyp", "Bloodstained discharge", "Periorbital swelling", "Double or reduced vision", "Severe frontal headache", "Neurological signs"] },
  ],
  presentation: {
    symptoms: [
      { text: "Blocked nose on both sides", node: "blockage", presents: ["nasal-obstruction"] },
      { text: "Discoloured nasal discharge or postnasal drip", node: "blockage", presents: ["ear-and-nasal-discharge"] },
      { text: "Facial pain or pressure, worse on bending; sometimes upper toothache", node: "pain", presents: ["facial-pain", "headache"] },
      { text: "Reduced or lost sense of smell", node: "blockage", presents: ["anosmia"] },
      { text: "Cough, worse at night, from postnasal drip", node: "blockage", presents: ["cough"] },
      { text: "Improvement then worsening after the first week, with fever", node: "bacterial", presents: ["fever"] },
    ],
    signs: [
      { text: "Swollen red nasal mucosa with mucopurulent discharge", node: "oedema" },
      { text: "Tenderness over the affected sinus (a weak sign)", node: "pain" },
      { text: "Pale grey insensate swellings in the nose: polyps", node: "chronic" },
      { text: "Periorbital redness and swelling, proptosis, painful or limited eye movements", node: "spread", presents: ["facial-periorbital-swelling", "diplopia"] },
    ],
    labs: [
      { text: "No tests needed in uncomplicated acute disease", node: "endoscopy", claims: ["ENT-RS-001"] },
      { text: "Raised inflammatory markers when complicated", node: "spread" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and examination, including anterior rhinoscopy, eyes and neurological check",
        shows: {
          beginner: "The diagnosis comes from the story and a look in the nose. No scan or blood test is needed for a straightforward attack.",
          student: "Diagnose clinically from nasal blockage or discharge with facial pain or pressure or reduced smell. Record duration, whether symptoms are unilateral, and any eye or neurological features.",
        },
        node: "blockage",
        claims: ["ENT-RS-020"],
      },
    ],
    confirmatory: [
      { test: "Nasal endoscopy in ENT for chronic or recurrent disease", shows: "Mucosal oedema, mucopus from the middle meatus, polyps or a mass.", node: "endoscopy", claims: ["ENT-RS-020"] },
      { test: "Allergy testing when allergic rhinitis is likely", shows: "A treatable driver of mucosal inflammation.", node: "trigger", claims: ["ENT-RS-020"] },
    ],
    definitive: [
      { test: "CT of the sinuses", shows: "Extent of disease and bony anatomy before surgery; requested by specialists. Urgent contrast CT of sinuses, orbits and brain when a complication is suspected.", node: "endoscopy", claims: ["ENT-RS-020"] },
      { test: "Biopsy of a unilateral polyp or mass", shows: "Excludes inverted papilloma and sinonasal malignancy.", node: "chronic", claims: ["ENT-RS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Periorbital swelling, displaced globe, double or reduced vision, severe frontal headache, frontal swelling or neurological signs: emergency admission under ENT (with ophthalmology), intravenous antibiotics and urgent imaging", claims: ["ENT-RS-001","ENT-RS-020"] },
    ],
    firstLine: [
      { action: "Acute, symptoms for 10 days or less: no antibiotic; explain the usual two to three week course; paracetamol or ibuprofen; some people try nasal saline or a nasal decongestant, though evidence of benefit is lacking", claims: ["ENT-RS-001"] },
      { action: "Acute, symptoms beyond about 10 days without improvement: consider a high-dose intranasal corticosteroid for two weeks (adults and children aged 12 and over), and no antibiotic or a back-up antibiotic to use if symptoms do not improve within 7 days or worsen", claims: ["ENT-RS-001"] },
      { action: "Antibiotic choice when indicated: phenoxymethylpenicillin for 5 days; co-amoxiclav if systemically very unwell or at high risk of complications; doxycycline or clarithromycin in penicillin allergy", claims: ["ENT-RS-001"] },
      { action: "Chronic: regular saline irrigation and an intranasal corticosteroid; treat allergic rhinitis and asthma; stop smoking", claims: ["ENT-RS-020"] },
    ],
    definitive: [
      { action: "Chronic disease not controlled after about three months of treatment, or nasal polyps causing marked symptoms: refer to ENT; options include a short course of oral corticosteroid for polyps and functional endoscopic sinus surgery", claims: ["ENT-RS-020"] },
    ],
    escalation: [
      { action: "Unilateral polyp or mass, persistent unilateral blockage, bloodstained discharge, crusting or facial swelling: urgent suspected cancer referral", claims: ["ENT-RS-020"] },
      { action: "Severe polyp disease that recurs after surgery: specialist assessment for biologic treatment", claims: ["ENT-RS-020"] },
    ],
  },
  reasoning: [
    { answer: "Sinus lining makes mucus that cilia sweep through narrow ostia into the nose." },
    { answer: "Mucosal swelling, usually after a viral cold, blocks the ostia and slows the cilia." },
    { answer: "Trapped secretions cause pressure and pain; a minority become bacterially infected; rarely infection spreads to the orbit or cranial cavity; in some the inflammation becomes chronic." },
    { answer: "Nasal blockage and discharge with facial pressure or reduced smell, for under 12 weeks (acute) or longer (chronic)." },
    { answer: "Common cold, allergic rhinitis, migraine and tension headache, dental abscess, trigeminal neuralgia, temporomandibular disorder, sinonasal tumour, granulomatosis with polyangiitis." },
    { answer: "Eye swelling or visual change, severe frontal headache, neurological signs, sepsis; unilateral symptoms or bloodstained discharge raise suspicion of tumour." },
    { answer: "Relieve symptoms and wait in early acute disease; add a topical steroid or back-up antibiotic if prolonged; in chronic disease control mucosal inflammation with saline and topical steroid, with surgery to improve drainage and access." },
    { answer: "Duration beyond 10 days, systemic illness, complications, unilateral features and failure of three months of medical treatment each change the plan." },
  ],
  twist: {
    change: "Two days later the same woman's left upper eyelid becomes red and swollen, the eye looks pushed forward and it hurts to look sideways.",
    consequence: "This suggests orbital cellulitis or a subperiosteal abscess from the ethmoid sinus. Vision is at risk. She needs emergency admission, intravenous antibiotics, urgent contrast CT of the sinuses and orbits, and joint ENT and ophthalmology review with repeated checks of acuity and colour vision.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a viral cold produces facial pain and pressure a few days later.",
      prompt: "Follow the mucus from the sinus lining to the nose.",
      keyPoints: ["Viral inflammation causes mucosal oedema and more mucus", "Ciliary function is impaired", "The narrow ostiomeatal complex blocks", "Secretions are trapped and pressure changes stimulate trigeminal pain fibres"],
      model: "The virus inflames the nasal and sinus mucosa, which swells and secretes more mucus while ciliary beating slows. The sinus ostia are narrow, so a little swelling closes them. Secretions accumulate, pressure in the sinus changes and the inflamed walls stimulate trigeminal afferents, felt as facial pressure that worsens on bending forward.",
      rule: "Blocked ostium, trapped mucus, facial pressure.",
    },
    q2: {
      kind: "recognition",
      stem: "A 62-year-old retired carpenter has had a blocked right nostril for three months with bloodstained discharge and numbness of the right cheek. The left side is clear.",
      prompt: "Why is this not simple chronic rhinosinusitis, and what should be done?",
      keyPoints: ["Unilateral symptoms", "Bloodstained discharge", "Cheek numbness suggests infraorbital nerve involvement", "Hardwood dust exposure is a risk factor for sinonasal adenocarcinoma", "Urgent suspected cancer referral"],
      model: "Inflammatory rhinosinusitis is usually bilateral. One-sided blockage with bleeding and altered facial sensation suggests a sinonasal tumour, and wood dust exposure is a recognised risk factor. He needs an urgent suspected cancer referral for endoscopy, imaging and biopsy.",
      answerLabel: "Suspected sinonasal cancer",
      rule: "One-sided and bloody is a tumour until proven otherwise.",
    },
    q3: {
      kind: "management",
      stem: "A 29-year-old has had a blocked nose, yellow discharge and cheek pressure for six days after a cold. She is afebrile and has no eye or neurological symptoms.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Explain the likely course and advise analgesia, with no antibiotic", why: "Correct. Within 10 days the illness is usually viral and self-limiting." },
        { text: "Immediate co-amoxiclav", why: "Reserved for people who are systemically very unwell or at high risk of complications.", errorType: "threshold" },
        { text: "CT of the sinuses", why: "Imaging is not used to diagnose uncomplicated acute disease.", errorType: "knowledge" },
        { text: "Oral prednisolone", why: "Oral corticosteroids are not used for acute rhinosinusitis.", errorType: "knowledge" },
        { text: "Routine referral to ENT", why: "Referral is for chronic, recurrent or complicated disease.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Coloured discharge alone does not indicate bacterial infection. For 10 days or less, give self-care advice and safety-net.",
      rule: "Ten days or less: no antibiotic.",
    },
    q4: {
      kind: "management",
      stem: "A 45-year-old with asthma has had nasal blockage on both sides, postnasal drip and reduced smell for five months. Examination shows swollen mucosa on both sides with no polyps and no red flags.",
      lead: "What is the most appropriate first-line treatment?",
      options: [
        { text: "Saline nasal irrigation and an intranasal corticosteroid", why: "Correct. First-line treatment of chronic rhinosinusitis." },
        { text: "A two-week course of oral antibiotic", why: "Chronic disease is inflammatory; short antibiotic courses do not help.", errorType: "mechanism" },
        { text: "Long-term topical decongestant", why: "Causes rebound congestion (rhinitis medicamentosa).", errorType: "application" },
        { text: "Immediate referral for sinus surgery", why: "Surgery follows failure of adequate medical treatment.", errorType: "sequencing" },
        { text: "Oral antihistamine alone", why: "Helps allergic symptoms but does not treat chronic sinus inflammation by itself.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Chronic rhinosinusitis is treated as chronic mucosal inflammation: irrigation and topical steroid, with good control of asthma and allergy.",
      rule: "Chronic sinus disease: rinse and spray.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 14-year-old boy with a week of sinus symptoms develops a severe frontal headache, fever, vomiting and a soft, tender swelling of the forehead. He is drowsy.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Frontal sinusitis with osteomyelitis and intracranial extension", why: "Correct. A doughy forehead swelling (Pott's puffy tumour) with drowsiness suggests spread through the frontal bone." },
        { text: "Uncomplicated acute rhinosinusitis", why: "Does not cause forehead swelling or reduced consciousness.", errorType: "discrimination" },
        { text: "Migraine", why: "Does not cause fever or a scalp swelling.", errorType: "discrimination" },
        { text: "Periorbital cellulitis", why: "Affects the eyelids, not the forehead, and does not explain drowsiness.", errorType: "reading" },
        { text: "Tension-type headache", why: "A mild bilateral band-like headache without systemic illness.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Adolescent boys are the classic group for intracranial complications of frontal sinusitis. He needs emergency admission, imaging, intravenous antibiotics and neurosurgical and ENT review.",
      rule: "Sinusitis plus drowsiness or forehead swelling: emergency.",
      safetyCritical: true,
    },
  },
  levels: {
    "Viral upper respiratory infection, allergy or other mucosal irritant": { beginner: "A cold, allergy or irritant" },
    "Mucosal inflammation and oedema of the nose and sinus lining": { beginner: "The lining of the nose and sinuses swells" },
    "Sinus ostia block and mucociliary clearance fails": { beginner: "The drainage openings block" },
    "Nasal blockage, discharge and reduced smell": { beginner: "Blocked, runny nose and poor smell" },
    "Facial pain or pressure, worse on bending forward": { beginner: "Aching, heavy face" },
    "Secondary bacterial infection in a minority": { beginner: "Sometimes bacteria grow in the trapped mucus" },
    "Mucopus or polyps on nasal endoscopy; sinus opacification on CT": { beginner: "A camera or scan shows pus, polyps or filled sinuses" },
    "Chronic rhinosinusitis with or without nasal polyps": { beginner: "Swelling that lasts for months, sometimes with polyps" },
    "Orbital and intracranial spread": { beginner: "Infection can spread to the eye or brain" },
  },
  enquiry: {
    opening: "Chronic sinus disease was long treated as an infection that would not go away. Courses of antibiotics rarely cured it.",
    questions: [
      {
        question: "Is chronic rhinosinusitis an infection or an inflammatory disease of the lining?",
        status: "emerging",
        answer: {
          beginner: "It now looks more like asthma of the nose than a lingering infection. The lining stays inflamed, and treatment that calms inflammation works better than antibiotics.",
          student: "Chronic rhinosinusitis is increasingly classified by the type of inflammation rather than by the presence of polyps. Disease with polyps is often eosinophilic and type 2, linked to asthma and aspirin sensitivity, and responds to corticosteroids. Bacteria, biofilms and fungi are found in the sinuses but their causal role is unclear.",
          advanced: "Endotyping by type 2 markers predicts response to corticosteroids and to biologics against interleukin-4 and -13 signalling, interleukin-5 or IgE better than the polyp phenotype does. Proposed initiators include epithelial barrier dysfunction, altered microbial communities and superantigens from Staphylococcus aureus; none has been shown to be the primary cause.",
        },
        discriminate: "Does the pattern of inflammatory markers in nasal tissue or blood predict who responds to steroid, surgery or a biologic better than the appearance of the nose does?",
        limits: "Endotypes vary between populations and markers are not yet routine in clinical practice.",
        claims: ["ENT-RS-010"],
      },
    ],
  },
  sources: [S.ng79, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENT-RS-010", text: "Sinus anatomy and drainage through the ostiomeatal complex, mucociliary clearance, ostial obstruction after viral rhinitis, usual bacterial organisms, mechanisms of facial pain and hyposmia, chronic rhinosinusitis as type 2 mucosal inflammation with links to asthma and aspirin sensitivity, routes of orbital and intracranial spread, and risk factors for sinonasal tumour. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENT-RS-001", text: "NG79 (acute sinusitis): usual course 2 to 3 weeks; no antibiotic for symptoms of 10 days or less. Around 10 days or more without improvement: consider a high-dose nasal corticosteroid for 14 days (12 and over) and no antibiotic or a back-up antibiotic (use if no improvement within 7 days or worse). Systemically very unwell or high risk: immediate antibiotic; refer to hospital for severe systemic infection or intraorbital, periorbital or intracranial complications. Adults: phenoxymethylpenicillin 5 days first choice; co-amoxiclav if very unwell or high risk; doxycycline or clarithromycin if allergic (erythromycin in pregnancy). Paracetamol or ibuprofen; little evidence for saline or decongestants.", source: "nice-ng79", locator: "Recommendations 1.1.1 to 1.1.9, 1.2.1 (table 1), 1.3.1 to 1.3.3", review: "unreviewed" },
    { id: "ENT-RS-020", text: "Chronic rhinosinusitis and nasal polyps (outside NG79): endoscopy, CT, saline irrigation, intranasal steroids, surgery, biologics; urgent cancer referral features. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
