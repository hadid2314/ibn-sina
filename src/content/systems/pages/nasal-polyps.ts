import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Nasal polyps (chronic rhinosinusitis with nasal polyps). Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const nasalPolyps: TopicPage = {
  slug: "nasal-polyps",
  vignette: {
    text:
      "A 49-year-old man with asthma has had a blocked nose on both sides for over a year. He breathes through his mouth, snores, and has gradually lost his sense of smell so that food tastes bland. He has a constant clear drip down the back of his throat. Two years ago ibuprofen for a back strain made him very wheezy. Looking into each nostril with a light shows smooth, pale grey, glistening swellings high in the nasal cavity. They do not hurt when touched with a probe and they move.",
    question: "What are the swellings, what do they have to do with his asthma and his reaction to ibuprofen, and what would be worrying if only one side were affected?",
    reveal:
      "Bilateral nasal polyps as part of chronic rhinosinusitis. They are bags of swollen, inflamed lining from the sinuses, driven by the same type of eosinophilic inflammation as his asthma; polyps, asthma and sensitivity to aspirin-like medicines often occur together. Treatment is a corticosteroid delivered into the nose with saline rinsing, a short oral course for severe blockage, and surgery if this fails, with ear, nose and throat (ENT) assessment to confirm. He should avoid non-steroidal anti-inflammatory drugs. A polyp on one side only, or one that bleeds, must be seen urgently to exclude a tumour.",
  },
  summary: {
    beginner:
      "Nasal polyps are soft, painless, grape-like swellings of the lining of the nose and sinuses. They come from long-lasting inflammation, are not cancer, and usually affect both sides. They block the nose, dull the sense of smell and cause a runny nose and snoring. Steroid drops or sprays shrink them. Surgery can remove them but they often grow back. A swelling on one side only needs prompt specialist checking.",
    student:
      "Nasal polyps are benign oedematous outgrowths of sinonasal mucosa, most arising around the middle meatus, and are a form of chronic rhinosinusitis (symptoms for more than 12 weeks). They mainly affect adults and are usually bilateral. Features: nasal obstruction, hyposmia or anosmia, rhinorrhoea, postnasal drip and snoring. Associations: asthma, aspirin or non-steroidal anti-inflammatory drug (NSAID) sensitivity (Samter's triad), cystic fibrosis, eosinophilic granulomatosis with polyangiitis and primary ciliary dyskinesia. On examination they are pale grey, mobile and insensate, unlike a pink, sensitive inferior turbinate. Treat with intranasal corticosteroids and saline irrigation, a short course of oral corticosteroid for severe symptoms, and endoscopic sinus surgery if medical treatment fails; recurrence is common, so topical treatment continues. Unilateral polyps, bleeding, or orbital or neurological features need urgent ENT referral. Polyps in a child should prompt testing for cystic fibrosis.",
    advanced:
      "In most European patients the inflammation is type 2: epithelial alarmins drive interleukin-4, interleukin-5 and interleukin-13, with tissue eosinophilia, local IgE and fibrin deposition that traps plasma proteins in the stroma. This is the rationale for specialist biologic treatment in severe recurrent disease. Not all polyp disease is eosinophilic: cystic fibrosis polyps are typically neutrophilic. In NSAID-exacerbated respiratory disease, cyclo-oxygenase-1 inhibition shunts arachidonic acid towards cysteinyl leukotrienes and removes the brake of prostaglandin E2.",
  },
  normal: {
    beginner: "The nose and the air-filled sinuses around it are lined with a thin moist skin. It warms and cleans the air, and tiny hairs sweep mucus out of the sinuses through small openings. Smell is detected by a patch of nerve endings in the roof of the nose.",
    student:
      "Respiratory epithelium lines the nose and paranasal sinuses. Mucociliary clearance moves mucus through the ostia; the frontal, maxillary and anterior ethmoid sinuses drain into the middle meatus (the ostiomeatal complex). The olfactory epithelium lies in the olfactory cleft at the roof of the nasal cavity.",
    advanced: "The epithelium is an immune barrier whose alarmin signalling sets the type of mucosal inflammation.",
  },
  keyPoints: [
    "Bilateral, pale grey, insensate, mobile swellings from the middle meatus.",
    "Blocked nose and loss of smell in an adult, often with asthma.",
    "Samter's triad: polyps, asthma, aspirin or NSAID sensitivity.",
    "Intranasal corticosteroid and saline first; surgery if it fails; recurrence is common.",
    "Unilateral or bleeding polyp: urgent ENT referral.",
    "Polyps in a child: test for cystic fibrosis.",
  ],
  mechanism: [
    {
      id: "predis",
      kind: "trigger",
      label: "Predisposition: asthma, aspirin sensitivity, cystic fibrosis, eosinophilic disease",
      why: {
        beginner: "Polyps are more likely in people with asthma, in people who react to aspirin, and in children with cystic fibrosis. Why one person gets them and another does not is not fully known.",
        student: "Allergy itself is not a strong association. Epithelial barrier dysfunction and an abnormal response to microbes such as Staphylococcus aureus are proposed.",
      },
      uncertain: true,
      claims: ["ENT-NP-010"],
    },
    {
      id: "inflam",
      kind: "process",
      label: "Chronic eosinophilic (type 2) inflammation of the sinonasal mucosa",
      from: [{ id: "predis", verb: "sustains", type: "causes" }],
      why: {
        beginner: "The lining stays inflamed for months, filled with the same kind of immune cells seen in asthma.",
        student: "Interleukin-5 recruits eosinophils; interleukin-4 and interleukin-13 drive mucus and local IgE. Corticosteroids suppress this.",
      },
      claims: ["ENT-NP-010"],
    },
    {
      id: "oedema",
      kind: "process",
      label: "Stromal oedema: mucosa balloons out as polyps around the middle meatus",
      from: [{ id: "inflam", verb: "leaks fluid into the lining, so", type: "causes" }],
      predict: "Loose, waterlogged mucosa hangs from the narrowest part of the nose, where the sinuses drain. What two things will it block?",
      why: {
        beginner: "Fluid collects in the loose lining, which sags down into the nose like small grapes.",
        student: "Leaked plasma proteins are held in a fibrin mesh in the stroma. Polyps arise mostly from the ethmoid region and prolapse into the nasal cavity; they have few sensory nerves.",
      },
      claims: ["ENT-NP-010"],
    },
    {
      id: "block",
      kind: "symptom",
      label: "Bilateral nasal obstruction, rhinorrhoea, postnasal drip and snoring",
      from: [{ id: "oedema", verb: "fills the airway, causing", type: "causes" }],
      why: {
        beginner: "The swellings fill the air passage, so the nose is blocked and runs, and breathing at night is noisy.",
        student: "Obstruction is persistent rather than alternating. Facial pain is not prominent; marked pain suggests another diagnosis or infection.",
      },
      claims: ["ENT-NP-010"],
    },
    {
      id: "smell",
      kind: "symptom",
      label: "Reduced or lost sense of smell",
      from: [{ id: "oedema", verb: "blocks the olfactory cleft, causing", type: "causes" }],
      why: {
        beginner: "Scent cannot reach the smell nerves in the roof of the nose, and flavour is lost with it.",
        student: "Mainly conductive olfactory loss, with a contribution from inflammation of the olfactory epithelium. Return of smell after oral corticosteroid supports this.",
      },
      claims: ["ENT-NP-010"],
    },
    {
      id: "seen",
      kind: "sign",
      label: "Pale grey, mobile, insensate masses on rhinoscopy",
      from: [{ id: "oedema", verb: "is seen as", type: "reveals" }],
      why: {
        beginner: "Polyps look pale and shiny and do not hurt when touched. The normal ridges inside the nose are pink and sensitive.",
        student: "The inferior turbinate is pink, attached to the lateral wall and tender to probing. Large polyps may widen the nasal bridge.",
      },
      claims: ["ENT-NP-010"],
    },
    {
      id: "ct",
      kind: "lab",
      label: "Endoscopy and CT: polyps and opacified sinuses; eosinophils on histology",
      from: [{ id: "inflam", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A thin camera shows where the polyps come from, a scan shows the sinuses filled in, and tissue under the microscope shows the inflammation and that it is benign.",
        student: "Computed tomography (CT) maps disease and anatomy before surgery. Histology excludes inverted papilloma and malignancy, which is why removed tissue is always sent.",
      },
      claims: ["ENT-NP-010"],
    },
    {
      id: "comp",
      kind: "complication",
      label: "Blocked sinus drainage and infection, sleep disturbance, recurrence after surgery",
      from: [
        { id: "oedema", verb: "obstructs the ostia, leading to", type: "risk" },
        { id: "inflam", verb: "persists, so there is", type: "risk" },
      ],
      why: {
        beginner: "Blocked sinuses can become infected, sleep is poor, and because the inflammation continues the polyps often return after removal.",
        student: "Surgery removes tissue and opens drainage but does not treat the underlying mucosal disease. Recurrence is more likely with asthma and NSAID sensitivity. Poorly controlled upper airway disease also worsens asthma control.",
      },
      claims: ["ENT-NP-010"],
    },
  ],
  mindMap: [
    { label: "Symptoms", items: ["Nasal obstruction", "Loss of smell", "Rhinorrhoea", "Postnasal drip", "Snoring", "Altered taste"] },
    { label: "Associations", items: ["Asthma", "Aspirin or NSAID sensitivity", "Cystic fibrosis", "Eosinophilic granulomatosis with polyangiitis", "Primary ciliary dyskinesia", "Allergic fungal rhinosinusitis"] },
    { label: "Polyp or turbinate", items: ["Polyp: pale grey, mobile, painless to probing", "Turbinate: pink, fixed to lateral wall, sensitive"] },
    { label: "Red flags", items: ["Unilateral mass", "Bleeding or blood-stained discharge", "Facial swelling or numbness", "Double vision or proptosis", "Polyps in a child"] },
    { label: "Treatment", items: ["Intranasal corticosteroid drops then spray", "Saline irrigation", "Short oral corticosteroid course", "Endoscopic sinus surgery", "Continued topical treatment", "Specialist biologics", "Avoid NSAIDs if sensitive"] },
  ],
  presentation: {
    symptoms: [
      { text: "Persistent blocked nose on both sides", node: "block", presents: ["nasal-obstruction"] },
      { text: "Reduced or absent sense of smell, with dulled taste", node: "smell", presents: ["anosmia"] },
      { text: "Watery nasal discharge and postnasal drip", node: "block", presents: ["ear-and-nasal-discharge"] },
      { text: "Snoring and poor sleep", node: "block", presents: ["snoring"] },
      { text: "Wheeze, especially after aspirin or an NSAID", node: "predis", presents: ["wheeze"] },
      { text: "One-sided blockage with bleeding, or facial or eye symptoms: suspect a tumour", node: "seen", presents: ["epistaxis-presentation"] },
    ],
    signs: [
      { text: "Pale grey, glistening, mobile masses that are not tender to probing, usually bilateral", node: "seen" },
      { text: "Mouth breathing and a nasal quality to the voice", node: "block" },
      { text: "Broadened nasal bridge with very large polyps", node: "oedema" },
    ],
    labs: [
      { text: "CT of the sinuses: polypoid opacification, used for surgical planning", node: "ct" },
      { text: "Histology: oedematous stroma with eosinophils; excludes papilloma and malignancy", node: "ct" },
      { text: "Blood eosinophil count may be raised", node: "inflam" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and anterior rhinoscopy with a light and speculum (or otoscope)",
        shows: {
          beginner: "Looking into the nose often shows the polyps. The doctor also asks about asthma and reactions to painkillers.",
          student: "Establishes whether disease is bilateral, distinguishes polyp from turbinate, and identifies red flags. Ask about asthma control and NSAID reactions.",
        },
        node: "seen",
        claims: ["ENT-NP-020"],
      },
    ],
    confirmatory: [
      { test: "Nasal endoscopy in ENT", shows: "Confirms polyps, their origin in the middle meatus and their extent; small polyps cannot be seen from the front of the nose.", node: "ct", claims: ["ENT-NP-020"] },
    ],
    definitive: [
      { test: "CT of the paranasal sinuses", shows: "Not needed for diagnosis; shows the extent of disease and the anatomy before surgery, or when a complication or tumour is suspected.", node: "ct", claims: ["ENT-NP-020"] },
      { test: "Histology of removed or biopsied tissue", shows: "Confirms an inflammatory polyp; essential for any unilateral mass.", node: "ct", claims: ["ENT-NP-020"] },
      { test: "Tests for an underlying condition where suggested: sweat test or genetic testing for cystic fibrosis in a child, assessment for vasculitis or ciliary disease", shows: "Identifies a systemic cause that changes management.", node: "predis", claims: ["ENT-NP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Unilateral polyp, bleeding, crusting, facial swelling or numbness, visual or neurological symptoms: urgent ENT referral for suspected cancer", claims: ["ENT-NP-020"] },
    ],
    firstLine: [
      { action: "Intranasal corticosteroid, as drops for a limited period to shrink polyps and then as a spray long term, with correct technique", claims: ["ENT-NP-020"] },
      { action: "Regular saline nasal irrigation", claims: ["ENT-NP-020"] },
      { action: "Refer to ENT to confirm the diagnosis by endoscopy; optimise asthma treatment; advise avoiding aspirin and NSAIDs where there is sensitivity; support stopping smoking", claims: ["ENT-NP-020"] },
    ],
    definitive: [
      { action: "A short course of oral corticosteroid for severe obstruction or anosmia, followed by continued topical treatment", detail: "The benefit is temporary, and repeated courses carry cumulative harm.", claims: ["ENT-NP-020"] },
      { action: "Endoscopic sinus surgery with polypectomy when medical treatment fails, followed by long-term intranasal corticosteroid and irrigation because recurrence is common", claims: ["ENT-NP-020"] },
    ],
    escalation: [
      { action: "Severe, recurrent disease despite surgery and corticosteroids: specialist assessment for biologic treatment directed at type 2 inflammation", claims: ["ENT-NP-020"] },
      { action: "Periorbital swelling, visual change, severe headache or signs of meningitis with sinus disease: emergency assessment for a complication", claims: ["ENT-NP-020"] },
    ],
  },
  reasoning: [
    { answer: "Sinonasal mucosa clears mucus through narrow openings into the middle meatus, and odours reach the olfactory cleft in the roof of the nose." },
    { answer: "Chronic, usually eosinophilic, inflammation makes the lining oedematous so that it prolapses as polyps." },
    { answer: "Polyps block airflow, the olfactory cleft and sinus drainage, and the continuing inflammation makes them recur." },
    { answer: "An adult with bilateral nasal blockage, loss of smell and rhinorrhoea, often with asthma, and pale insensate masses in the nose." },
    { answer: "Enlarged inferior turbinates in rhinitis, deviated septum, inverted papilloma, sinonasal malignancy, antrochoanal polyp, and in a child an encephalocele or foreign body." },
    { answer: "A one-sided mass, bleeding, facial swelling or numbness, eye signs, or polyps in a child." },
    { answer: "Suppress the inflammation where it is with intranasal corticosteroid, use a short oral course or surgery to debulk, then keep the topical treatment going." },
    { answer: "Unilateral disease changes this to urgent tissue diagnosis; a child needs testing for cystic fibrosis; NSAID sensitivity changes analgesic choice." },
  ],
  twist: {
    change: "The same man's blockage is on the right side only, with blood-stained discharge for two months, and a fleshy mass that bleeds on contact fills the right nostril.",
    consequence: "Inflammatory polyps are bilateral. A unilateral bleeding mass may be an inverted papilloma or a sinonasal cancer, so he needs urgent ENT referral for endoscopy, imaging and biopsy, not a trial of steroid spray.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why nasal polyps cause loss of smell and why smell may return briefly after a course of oral corticosteroid.",
      prompt: "Where is the olfactory epithelium, and what do corticosteroids do to the polyp?",
      keyPoints: ["Olfactory epithelium lies in the roof of the nasal cavity", "Polyps block airflow to the olfactory cleft", "Corticosteroids reduce eosinophilic inflammation and oedema", "Polyps shrink and airflow returns, but inflammation recurs"],
      model: "Smell needs odour-carrying air to reach the olfactory cleft in the roof of the nose. Polyps arising around the middle meatus block that airflow and the mucosa there is inflamed. Corticosteroids suppress the eosinophilic inflammation and oedema, so the polyps shrink and air reaches the cleft again; when the systemic course ends the underlying inflammation continues, and without topical treatment they regrow.",
      rule: "Blocked cleft, lost smell; steroids shrink, disease stays.",
    },
    q2: {
      kind: "recognition",
      stem: "A 40-year-old woman with asthma has bilateral nasal blockage and anosmia. She becomes wheezy after taking aspirin. Pale grey masses are seen in both nasal cavities.",
      prompt: "What is this combination called?",
      keyPoints: ["Nasal polyps", "Asthma", "Aspirin or NSAID sensitivity", "Avoid NSAIDs"],
      model: "Samter's triad (aspirin or NSAID-exacerbated respiratory disease): nasal polyps, asthma and sensitivity to aspirin and other NSAIDs.",
      answerLabel: "Samter's triad",
      rule: "Polyps plus asthma: ask about aspirin.",
    },
    q3: {
      kind: "management",
      stem: "A 62-year-old man has six weeks of left-sided nasal blockage with blood-stained discharge. A fleshy mass is visible in the left nasal cavity only.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Urgent ENT referral on a suspected cancer pathway", why: "Correct. A unilateral bleeding nasal mass may be a tumour and needs endoscopy and biopsy." },
        { text: "Intranasal corticosteroid spray and review in three months", why: "Appropriate for bilateral inflammatory polyps, not a unilateral mass.", errorType: "application" },
        { text: "A course of oral antibiotics", why: "Does not address a possible tumour.", errorType: "discrimination" },
        { text: "Oral antihistamine", why: "Treats allergic rhinitis.", errorType: "discrimination" },
        { text: "Routine CT of the sinuses requested from primary care", why: "Delays specialist assessment and tissue diagnosis.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Inflammatory polyps are almost always bilateral. One-sided disease, especially with bleeding, is treated as possible malignancy.",
      rule: "One-sided polyp: urgent referral.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A 7-year-old boy with a chronic wet cough and poor weight gain is found to have bilateral nasal polyps.",
      lead: "Which investigation is most important?",
      options: [
        { text: "Sweat test", why: "Correct. Nasal polyps are rare in children and suggest cystic fibrosis." },
        { text: "Skin prick tests for aeroallergens", why: "Allergy is not the usual cause of polyps, least of all in a child.", errorType: "knowledge" },
        { text: "Aspirin challenge", why: "NSAID-exacerbated disease is an adult condition.", errorType: "application" },
        { text: "Serum IgE alone", why: "Does not explain polyps with cough and poor growth.", errorType: "discrimination" },
        { text: "No investigation; polyps are common in childhood", why: "They are uncommon in children and need explaining.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Polyps in a child, particularly with chest and growth problems, should prompt testing for cystic fibrosis and consideration of primary ciliary dyskinesia.",
      rule: "Child with polyps: think cystic fibrosis.",
    },
    q5: {
      kind: "discrimination",
      stem: "On anterior rhinoscopy a swelling is seen on the lateral wall of each nasal cavity.",
      lead: "Which finding indicates a nasal polyp rather than an enlarged inferior turbinate?",
      options: [
        { text: "It is pale grey, mobile and not sensitive when probed", why: "Correct. Polyps are oedematous mucosa with few sensory nerves." },
        { text: "It is pink and tender when probed", why: "Describes a turbinate.", errorType: "discrimination" },
        { text: "It shrinks within minutes of a decongestant spray", why: "Vascular turbinate tissue does this; polyps do not.", errorType: "mechanism" },
        { text: "It is firmly attached along the lateral wall", why: "Turbinates are fixed bony structures.", errorType: "discrimination" },
        { text: "The blockage alternates from side to side", why: "The normal nasal cycle of the turbinates, more noticeable in rhinitis.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Colour, mobility and sensation separate a polyp from a turbinate at the bedside.",
      rule: "Grey, mobile, numb: polyp.",
    },
  },
  levels: {
    "Predisposition: asthma, aspirin sensitivity, cystic fibrosis, eosinophilic disease": { beginner: "Asthma, aspirin reactions or cystic fibrosis make polyps likelier" },
    "Chronic eosinophilic (type 2) inflammation of the sinonasal mucosa": { beginner: "The lining of the nose and sinuses stays inflamed" },
    "Stromal oedema: mucosa balloons out as polyps around the middle meatus": { beginner: "The waterlogged lining sags into grape-like swellings" },
    "Bilateral nasal obstruction, rhinorrhoea, postnasal drip and snoring": { beginner: "Blocked, runny nose and snoring" },
    "Reduced or lost sense of smell": { beginner: "Smell fades" },
    "Pale grey, mobile, insensate masses on rhinoscopy": { beginner: "Pale, painless swellings seen inside the nose" },
    "Endoscopy and CT: polyps and opacified sinuses; eosinophils on histology": { beginner: "Camera, scan and microscope confirm it" },
    "Blocked sinus drainage and infection, sleep disturbance, recurrence after surgery": { beginner: "Sinus infections, poor sleep, and polyps that come back" },
  },
  enquiry: {
    opening: "The same inflamed lining covers the whole nose, yet polyps form almost only around the middle meatus and only in some people.",
    questions: [
      {
        question: "Why does chronic inflammation produce polyps in some noses and only a swollen lining in others?",
        status: "emerging",
        answer: {
          beginner: "People with polyps tend to have a particular kind of inflammation, the same kind seen in asthma, which makes the lining leak and hold fluid. Why their noses react that way in the first place is still being worked out.",
          student: "Polyp disease in European patients is usually type 2, eosinophilic inflammation, whereas chronic rhinosinusitis without polyps is more often non-eosinophilic. Type 2 inflammation promotes plasma leak and fibrin deposition and impairs its breakdown, so fluid is retained in the stroma. The upstream trigger (barrier defect, microbial products, or both) is not established.",
          advanced: "Classifying disease by inflammatory endotype is replacing the simple split by presence or absence of polyps, because endotype predicts recurrence, asthma comorbidity and response to biologics better than appearance does. Endotypes differ between populations: polyps in East Asian series have more often been non-eosinophilic, which argues against a single mechanism. The localisation to the middle meatus is attributed to narrow mucosal contact areas and local airflow, without firm proof.",
        },
        discriminate: "If type 2 cytokines are the cause of polyp formation and not a bystander, blocking them should shrink polyps in type 2 disease and do little in non-type 2 disease.",
        limits: "Most mechanistic data come from tissue removed at surgery, which represents established severe disease and says little about how polyps begin.",
        claims: ["ENT-NP-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "ENT-NP-010", text: "Sinonasal anatomy and mucociliary clearance; nasal polyps as chronic rhinosinusitis with type 2 eosinophilic inflammation and stromal oedema; associations with asthma, NSAID-exacerbated respiratory disease, cystic fibrosis, eosinophilic granulomatosis with polyangiitis and primary ciliary dyskinesia; clinical features including conductive olfactory loss; distinction from the inferior turbinate; unilateral masses and tumour; recurrence; inflammatory endotypes and their variation between populations. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENT-NP-020", text: "Diagnosis by rhinoscopy and nasal endoscopy; CT of the sinuses for surgical planning or suspected complication; histology; testing children for cystic fibrosis; intranasal corticosteroid drops then spray with saline irrigation; ENT referral; short course of oral corticosteroid for severe symptoms; endoscopic sinus surgery with continued topical treatment; specialist biologic treatment for severe recurrent disease; avoidance of NSAIDs in sensitive people; urgent referral for unilateral polyps, bleeding or orbital or neurological features. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
