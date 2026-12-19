import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Head and neck cancer (including oral, laryngeal and salivary gland). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; not yet checked against NICE or other UK guidance.
 */
export const headAndNeckCancer: TopicPage = {
  slug: "head-and-neck-cancer",
  vignette: {
    text:
      "A 62-year-old man who has smoked since his teens and drinks most evenings has had a hoarse voice for six weeks. It has not improved after a cold cleared. Over the last fortnight he has noticed an ache in his left ear, although his ear looks normal on otoscopy. There is a firm, non-tender 2 cm lump in the left side of his neck.",
    question: "How can a problem in the throat cause earache with a normal ear, and why does the neck lump matter?",
    reveal:
      "Laryngeal squamous cell carcinoma until proven otherwise. A tumour on the vocal cord stops it vibrating cleanly, so the voice changes early. The throat and the ear share sensory nerves, so pain from the tumour is felt in the ear. The firm node suggests spread to neck lymph nodes. He needs an urgent suspected cancer referral for endoscopy of the larynx, imaging and biopsy.",
  },
  summary: {
    beginner:
      "Head and neck cancers start in the lining of the mouth, throat or voice box, or less often in the saliva glands. Smoking and alcohol are the main causes, and a virus called HPV causes many cancers of the tonsil and back of the tongue. Warning signs are a hoarse voice, a mouth ulcer or a neck lump that does not go away after about three weeks, or trouble swallowing. Treatment is surgery, radiotherapy or both, and it works best when the cancer is found early.",
    student:
      "Most head and neck cancers are squamous cell carcinomas (SCC) of the oral cavity, pharynx and larynx. Tobacco and alcohol act synergistically; human papillomavirus (HPV) type 16 drives a growing share of oropharyngeal cancers, often in younger non-smokers and with a better prognosis; betel quid causes oral cancer and Epstein-Barr virus (EBV) is linked to nasopharyngeal carcinoma. Red flags: persistent unexplained hoarseness, an oral ulcer or red or white patch lasting more than three weeks, an unexplained neck lump, dysphagia or odynophagia, referred otalgia, and unilateral nasal obstruction or middle ear effusion in an adult. Most salivary tumours arise in the parotid and are benign (pleomorphic adenoma); facial nerve palsy, pain or fixation suggest malignancy. Assessment is by flexible nasendoscopy, imaging and biopsy, with plans made by a multidisciplinary team (MDT). Early disease is treated with a single modality (surgery or radiotherapy), advanced disease with combined treatment.",
    advanced:
      "Field cancerisation means the whole exposed mucosa carries genetic damage, explaining synchronous and second primary tumours in the upper aerodigestive tract, oesophagus and lung, and why stopping smoking still matters after diagnosis. HPV-positive oropharyngeal cancer is biologically distinct (viral oncoproteins inactivate p53 and Rb; p16 is a surrogate marker), presents with small primaries and large cystic nodes, and is staged separately. Whether its treatment can be safely reduced is under study. The smaller the salivary gland, the higher the chance a tumour in it is malignant.",
  },
  normal: {
    beginner:
      "The mouth, throat and voice box are lined by a tough, moist skin that renews itself constantly. The vocal cords vibrate to make the voice and close to protect the lungs during swallowing. Fluid from the lining drains to the lymph glands in the neck.",
    student:
      "The upper aerodigestive tract is lined largely by stratified squamous epithelium. The larynx (supraglottis, glottis, subglottis) phonates and protects the airway. Lymph drains in a predictable pattern to the cervical nodes; the vocal cords themselves have very sparse lymphatics. Sensation is carried by the trigeminal, glossopharyngeal and vagus nerves, which also supply parts of the ear.",
    advanced:
      "Because glottic lymphatics are sparse and hoarseness is early, glottic tumours present small and node-negative, whereas supraglottic, oropharyngeal and hypopharyngeal tumours are clinically silent and richly drained, so present late with nodal disease.",
  },
  keyPoints: [
    "Hoarseness, a mouth ulcer or a neck lump persisting beyond about three weeks needs urgent assessment for cancer.",
    "Tobacco and alcohol multiply each other's risk; HPV causes oropharyngeal cancer in younger non-smokers.",
    "Earache with a normal ear: look in the throat.",
    "Unilateral glue ear in an adult: examine the nasopharynx.",
    "A parotid lump with facial weakness is malignant until proven otherwise.",
    "Stridor in a patient with a head and neck tumour is an airway emergency.",
  ],
  mechanism: [
    {
      id: "carcinogen",
      kind: "trigger",
      label: "Tobacco, alcohol, betel quid or HPV-16",
      why: {
        beginner: "Smoke, alcohol and chewing betel damage the lining over years. HPV is a virus that can switch off a cell's safety brakes.",
        student: "Tobacco and alcohol are synergistic. HPV-16 infects tonsillar crypt epithelium; EBV is linked to nasopharyngeal carcinoma. Poor oral health and immunosuppression add risk.",
      },
      claims: ["ENT-HNC-010"],
    },
    {
      id: "dysplasia",
      kind: "process",
      label: "Mucosal field change and dysplasia",
      from: [{ id: "carcinogen", verb: "over years cause", type: "causes" }],
      why: {
        beginner: "Cells across the whole lining pick up damage and start to grow abnormally. Sometimes this shows as a white or red patch.",
        student: "Accumulated mutations (for example in TP53) across the exposed mucosa. Leukoplakia and especially erythroplakia are visible potentially malignant lesions.",
      },
      claims: ["ENT-HNC-010"],
    },
    {
      id: "scc",
      kind: "process",
      label: "Invasive squamous cell carcinoma",
      from: [{ id: "dysplasia", verb: "progresses to", type: "causes" }],
      why: {
        beginner: "The abnormal cells break through into deeper tissue and form a growing, ulcerating lump.",
        student: "Invasion through the basement membrane into muscle, cartilage, bone and nerves. Depth of invasion and perineural spread predict nodal disease and recurrence.",
      },
      claims: ["ENT-HNC-010"],
    },
    {
      id: "local",
      kind: "symptom",
      label: "Persistent hoarseness, ulcer or painful swallowing",
      from: [{ id: "scc", verb: "at its site causes", type: "causes" }],
      predict: "A 5 mm tumour on a vocal cord and a 3 cm tumour at the tongue base: which patient notices symptoms first?",
      why: {
        beginner: "A lump on a vocal cord changes the voice. A lump in the mouth forms an ulcer that will not heal. A lump in the throat makes swallowing sore or difficult.",
        student: "Glottic tumours impair cord vibration early. Oral tumours ulcerate or form an indurated lump. Pharyngeal tumours cause dysphagia, odynophagia or a feeling of a lump late, once bulky.",
      },
      claims: ["ENT-HNC-010"],
    },
    {
      id: "otalgia",
      kind: "symptom",
      label: "Referred earache with a normal ear",
      from: [{ id: "scc", verb: "irritates shared sensory nerves, giving", type: "causes" }],
      why: {
        beginner: "The throat and the ear share nerves, so the brain mistakes throat pain for ear pain.",
        student: "Referred via the glossopharyngeal nerve (tympanic branch) from the oropharynx and the vagus (auricular branch) from the larynx and hypopharynx.",
      },
      claims: ["ENT-HNC-010"],
    },
    {
      id: "node",
      kind: "sign",
      label: "Firm, painless neck lump",
      from: [{ id: "scc", verb: "spreads by lymphatics to give", type: "causes" }],
      why: {
        beginner: "Cancer cells travel to the neck glands and grow there. The lump may be the first thing noticed.",
        student: "Cervical nodal metastasis, often level II. HPV-positive oropharyngeal cancer classically presents as a cystic node with a small or hidden primary.",
      },
      claims: ["ENT-HNC-010"],
    },
    {
      id: "biopsy",
      kind: "lab",
      label: "Biopsy shows squamous cell carcinoma; p16 status",
      from: [{ id: "scc", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A small sample under the microscope proves the diagnosis.",
        student: "Histology from the primary, or cytology or core biopsy of a node. p16 immunohistochemistry is a surrogate for HPV in oropharyngeal tumours and changes staging and prognosis.",
      },
      claims: ["ENT-HNC-001", "ENT-HNC-020"],
    },
    {
      id: "airway",
      kind: "complication",
      label: "Airway obstruction, aspiration and malnutrition",
      from: [{ id: "scc", verb: "as it enlarges causes", type: "risk" }],
      why: {
        beginner: "A big tumour can narrow the breathing passage or stop food and drink going down safely.",
        student: "Stridor from laryngeal or hypopharyngeal bulk or cord fixation; unsafe swallow with aspiration pneumonia; weight loss. Erosion of large vessels can cause catastrophic bleeding.",
      },
      claims: ["ENT-HNC-010"],
    },
    {
      id: "second",
      kind: "complication",
      label: "Second primary tumours and distant spread",
      from: [
        { id: "dysplasia", verb: "elsewhere in the field gives rise to", type: "risk" },
        { id: "node", verb: "precedes", type: "risk" },
      ],
      why: {
        beginner: "The same damage affects the whole lining, so a second cancer can appear. Late on, cancer can reach the lungs.",
        student: "Synchronous or metachronous primaries of the upper aerodigestive tract, oesophagus and lung; distant metastases most often to lung.",
      },
      claims: ["ENT-HNC-010"],
    },
  ],
  mindMap: [
    { label: "Sites", items: ["Oral cavity", "Oropharynx (tonsil, tongue base)", "Larynx", "Hypopharynx", "Nasopharynx", "Salivary glands"] },
    { label: "Risk factors", items: ["Tobacco", "Alcohol", "HPV-16", "Betel quid", "EBV (nasopharynx)", "Previous head and neck cancer"] },
    { label: "Red flags", items: ["Hoarseness over 3 weeks", "Non-healing ulcer", "Red or white patch", "Neck lump", "Dysphagia", "Referred otalgia", "Stridor"] },
    { label: "Salivary tumours", items: ["Pleomorphic adenoma (benign, commonest)", "Warthin tumour (smokers)", "Mucoepidermoid carcinoma", "Adenoid cystic carcinoma", "Facial palsy suggests malignancy"] },
    { label: "Treatment team", items: ["Surgeon", "Oncologist", "Speech and language therapist", "Dietitian", "Restorative dentist", "Clinical nurse specialist"] },
  ],
  presentation: {
    symptoms: [
      { text: "Hoarse voice persisting for more than three weeks", node: "local", presents: ["hoarseness-and-voice-change"] },
      { text: "Mouth ulcer or sore patch that does not heal", node: "local" },
      { text: "Difficulty or pain on swallowing; persistent one-sided sore throat", node: "local", presents: ["swallowing-problems", "sore-throat"] },
      { text: "Earache with a normal ear examination", node: "otalgia", presents: ["painful-ear"] },
      { text: "Weight loss", node: "airway", presents: ["weight-loss"] },
      { text: "Adult with one-sided blocked nose, nosebleeds or one-sided hearing loss (nasopharynx)", node: "scc", presents: ["nasal-obstruction", "hearing-loss"] },
    ],
    signs: [
      { text: "Firm, non-tender neck lump", node: "node", presents: ["neck-lump", "lymphadenopathy"] },
      { text: "Indurated ulcer, or red or white patch in the mouth", node: "dysplasia" },
      { text: "Stridor", node: "airway", presents: ["stridor"] },
      { text: "Parotid lump with facial weakness", node: "scc", presents: ["facial-weakness"] },
    ],
    labs: [
      { text: "Biopsy: squamous cell carcinoma, with p16 status for oropharyngeal tumours", node: "biopsy" },
      { text: "Imaging shows the extent of the primary and involved nodes", node: "node" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full examination of mouth, oropharynx and neck, with flexible nasendoscopy in the ENT clinic",
        shows: {
          beginner: "A thin camera passed through the nose lets the specialist see the back of the nose, the throat and the vocal cords.",
          student: "Site and extent of a mucosal lesion and vocal cord mobility. Palpate the tongue base and tonsils, and examine the scalp and skin when a node has no obvious primary.",
        },
        node: "local",
        claims: ["ENT-HNC-020"],
      },
      { test: "Ultrasound of the neck with fine-needle aspiration or core biopsy of a lump", shows: "Whether a node or salivary mass is malignant, without an open biopsy that could seed tumour.", node: "node", claims: ["ENT-HNC-001"] },
    ],
    confirmatory: [
      { test: "Biopsy of the primary, often by examination under anaesthesia with panendoscopy", shows: "Histological diagnosis, tumour mapping and a search for a synchronous primary.", node: "biopsy", claims: ["ENT-HNC-001", "ENT-HNC-020"] },
      { test: "CT or MRI of the head and neck, and CT of the chest", shows: "Local invasion (cartilage, bone, deep spaces), nodal stage, and lung metastases or a second primary.", node: "second", claims: ["ENT-HNC-001", "ENT-HNC-020"] },
    ],
    definitive: [
      { test: "PET-CT when a malignant node has no identifiable primary, or for advanced disease", shows: "An occult primary (often tonsil or tongue base) and distant disease.", node: "node", claims: ["ENT-HNC-001"] },
      { test: "TNM staging and treatment planning at the head and neck MDT", shows: "Stage, fitness and functional priorities, which together determine the treatment offered.", node: "scc", claims: ["ENT-HNC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stridor or airway compromise: sit up, oxygen, urgent senior ENT and anaesthetic help; nebulised adrenaline and corticosteroids buy time; secure the airway (which may need tracheostomy)", claims: ["ENT-HNC-020"] },
      { action: "Urgent suspected cancer referral for persistent unexplained hoarseness or an unexplained neck lump (standard teaching uses age 45 and over), or unexplained oral ulceration lasting more than three weeks", claims: ["ENT-HNC-020"] },
    ],
    firstLine: [
      { action: "Early-stage disease: single-modality treatment, either surgery (including transoral laser or robotic resection) or radiotherapy, chosen for cure with the best function", claims: ["ENT-HNC-001"] },
      { action: "Before treatment: stop smoking and reduce alcohol, dental assessment before radiotherapy, and baseline speech, swallowing and nutritional assessment", claims: ["ENT-HNC-001", "ENT-HNC-020"] },
    ],
    definitive: [
      { action: "Advanced disease: combined treatment, either surgery with neck dissection and reconstruction followed by radiotherapy with or without chemotherapy, or primary chemoradiotherapy to preserve the organ", claims: ["ENT-HNC-001"] },
      { action: "Salivary tumours: surgical excision with preservation of the facial nerve where possible (for example superficial parotidectomy); adjuvant radiotherapy for high-risk malignant tumours", claims: ["ENT-HNC-020"] },
      { action: "Rehabilitation: after laryngectomy, care of the permanent neck stoma and voice restoration with a speech valve; swallowing therapy and enteral feeding when needed", claims: ["ENT-HNC-020"] },
    ],
    escalation: [
      { action: "Recurrent or metastatic disease: salvage surgery or re-irradiation in selected cases, systemic therapy including immunotherapy, and early palliative care involvement", claims: ["ENT-HNC-020"] },
      { action: "Follow-up for recurrence, second primaries and late effects (dry mouth, osteoradionecrosis, hypothyroidism after neck radiotherapy)", claims: ["ENT-HNC-020"] },
    ],
  },
  reasoning: [
    { answer: "Squamous mucosa lines the mouth, pharynx and larynx; the larynx makes the voice and guards the airway; lymph drains to the neck nodes." },
    { answer: "Carcinogens or HPV damage the mucosa across a field, leading through dysplasia to invasive squamous cell carcinoma." },
    { answer: "Local invasion disturbs voice, swallowing and airway; lymphatic spread enlarges neck nodes; the damaged field produces second primaries." },
    { answer: "A hoarse voice, mouth ulcer or neck lump that persists, dysphagia, or earache with a normal ear, usually in a smoker who drinks, or a younger person with an HPV-related tonsil tumour." },
    { answer: "Laryngitis, vocal cord nodules or palsy, reflux; aphthous or traumatic ulcer, lichen planus; reactive or tuberculous nodes, lymphoma, branchial cyst, thyroid lump; benign salivary tumour or stone." },
    { answer: "Stridor, bleeding from a tumour, inability to swallow, and facial palsy with a parotid mass need same-day senior assessment." },
    { answer: "Confirm with endoscopy, imaging and biopsy, stage, then choose single-modality treatment for early disease and combined treatment for advanced disease, planning for speech, swallowing and nutrition from the start." },
    { answer: "Stage, site and HPV status, involvement of the cord or cartilage, the patient's fitness and wishes about function, and a second primary found on staging." },
  ],
  twist: {
    change: "The patient is instead a 48-year-old non-smoker with a painless cystic lump in the upper neck and no voice change; the mouth looks normal at first glance.",
    consequence: "Think HPV-related oropharyngeal cancer with a small hidden primary in the tonsil or tongue base. A cystic neck lump in an adult should not be assumed to be a branchial cyst: it needs needle sampling, careful endoscopy and imaging, and p16 testing.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why glottic cancer tends to present early and with no neck nodes, while supraglottic and oropharyngeal cancers present late with a neck lump.",
      prompt: "Think about what each site does and how it drains.",
      keyPoints: ["A small lesion on the cord disturbs vibration, causing early hoarseness", "The vocal cords have sparse lymphatics", "Supraglottis and oropharynx tolerate bulk before symptoms", "Those sites have rich lymphatic drainage to cervical nodes"],
      model: "Even a small tumour on the vocal cord disturbs its vibration, so hoarseness appears early, and the cords have few lymphatics, so nodal spread is late. The supraglottis and oropharynx have room for a tumour to grow silently and a rich lymphatic supply, so the first sign is often a metastatic neck node.",
      rule: "Function gives early symptoms; lymphatics give early nodes.",
    },
    q2: {
      kind: "recognition",
      stem: "A 55-year-old woman has a firm, slowly enlarging lump in front of her right ear for a year. Over the last month it has become painful and the right side of her face has started to droop.",
      prompt: "What does the new facial weakness tell you?",
      keyPoints: ["Parotid mass", "Benign tumours displace but do not invade the facial nerve", "Facial palsy, pain or fixation suggest malignancy", "Urgent referral for imaging and needle biopsy"],
      model: "A malignant parotid tumour. Benign tumours such as pleomorphic adenoma push the facial nerve aside without paralysing it; facial weakness, pain, rapid growth or fixation indicate invasion and need urgent specialist assessment.",
      answerLabel: "Malignant parotid tumour",
      rule: "Parotid lump plus facial palsy is cancer until proven otherwise.",
    },
    q3: {
      kind: "management",
      stem: "A 58-year-old smoker has had a hoarse voice for five weeks. He is otherwise well, with no stridor. His chest is clear and there is no neck lump.",
      lead: "What is the most appropriate action?",
      options: [
        { text: "Urgent suspected cancer referral to ENT for laryngoscopy", why: "Correct. Persistent unexplained hoarseness needs the larynx to be seen." },
        { text: "A trial of a proton pump inhibitor and review in two months", why: "Reflux can cause hoarseness, but treating it first delays the diagnosis.", errorType: "sequencing" },
        { text: "A course of antibiotics", why: "Infective laryngitis is viral and settles within about two weeks.", errorType: "application" },
        { text: "Routine referral for speech and language therapy", why: "Voice therapy follows, not precedes, visualising the cords.", errorType: "sequencing" },
        { text: "Reassure and advise voice rest", why: "Appropriate only for short-lived hoarseness.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Hoarseness lasting more than about three weeks, especially in a smoker, needs urgent laryngoscopy. Standard teaching is also to arrange a chest X-ray, since lung cancer can paralyse the recurrent laryngeal nerve.",
      rule: "Hoarse for over three weeks: look at the cords.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A 60-year-old man has a 3 cm firm node in the left upper neck. Examination of the mouth, flexible nasendoscopy and skin are normal. Ultrasound-guided core biopsy shows squamous cell carcinoma.",
      lead: "Which investigation is most useful next to find the primary?",
      options: [
        { text: "PET-CT", why: "Correct. It can identify an occult primary, often in the tonsil or tongue base, and guide targeted biopsies." },
        { text: "Excision biopsy of the node", why: "The diagnosis is already made; open excision can compromise later treatment.", errorType: "sequencing" },
        { text: "Thyroid function tests", why: "Squamous carcinoma does not arise from the thyroid.", errorType: "knowledge" },
        { text: "Barium swallow", why: "Poor at detecting small mucosal primaries.", errorType: "application" },
        { text: "Repeat ultrasound in six weeks", why: "Cancer is confirmed; waiting has no role.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A squamous carcinoma node with no visible primary is investigated with cross-sectional and functional imaging, then examination under anaesthesia with directed biopsies.",
      rule: "Malignant node, no primary: image before you cut.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 45-year-old teacher who has never smoked and drinks little has a painless cystic neck lump and a slightly enlarged, firm left tonsil.",
      lead: "Which causative factor is most likely?",
      options: [
        { text: "Human papillomavirus type 16", why: "Correct. HPV-related oropharyngeal cancer affects younger non-smokers and often presents with a cystic node." },
        { text: "Epstein-Barr virus", why: "Linked to nasopharyngeal carcinoma, not tonsillar.", errorType: "discrimination" },
        { text: "Betel quid chewing", why: "Causes oral cavity cancer, with visible mucosal change.", errorType: "discrimination" },
        { text: "Occupational voice overuse", why: "Causes vocal cord nodules, not cancer.", errorType: "mechanism" },
        { text: "Wood dust exposure", why: "Associated with sinonasal adenocarcinoma.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The tonsil and tongue base are the sites of HPV-driven cancer; p16 staining of the biopsy supports the diagnosis, and the prognosis is better than for smoking-related disease.",
      rule: "Non-smoker, tonsil, cystic node: HPV.",
    },
  },
  levels: {
    "Tobacco, alcohol, betel quid or HPV-16": { beginner: "Smoking, alcohol, betel or the HPV virus" },
    "Mucosal field change and dysplasia": { beginner: "The lining is damaged and grows abnormally" },
    "Invasive squamous cell carcinoma": { beginner: "A cancer forms and grows inwards" },
    "Persistent hoarseness, ulcer or painful swallowing": { beginner: "Hoarse voice, mouth ulcer or sore swallowing" },
    "Referred earache with a normal ear": { beginner: "Earache although the ear is healthy" },
    "Firm, painless neck lump": { beginner: "A hard lump in the neck" },
    "Biopsy shows squamous cell carcinoma; p16 status": { beginner: "A sample proves the cancer" },
    "Airway obstruction, aspiration and malnutrition": { beginner: "Trouble breathing, swallowing and eating" },
    "Second primary tumours and distant spread": { beginner: "A second cancer, or spread to the lungs" },
  },
  enquiry: {
    opening: "Two tonsil cancers can look identical under the microscope yet behave very differently depending on what caused them.",
    questions: [
      {
        question: "Why do HPV-related oropharyngeal cancers respond better to treatment, and can they safely be given less of it?",
        status: "emerging",
        answer: {
          beginner: "Cancers caused by the virus are more sensitive to radiotherapy and chemotherapy than cancers caused by smoking, so more people are cured. Doctors are testing whether gentler treatment would cure just as many with fewer long-term side effects, but that is not yet settled.",
          student: "HPV-positive tumours carry fewer smoking-type mutations and usually retain wild-type p53, disabled by a viral protein instead of mutated, which is thought to make them more sensitive to radiotherapy and chemotherapy. Patients are also younger and fitter. Better survival is established; treatment de-escalation remains a research question and standard treatment is not reduced outside trials.",
          advanced: "Survival benefit is attenuated in HPV-positive patients with a heavy smoking history, suggesting the two pathways interact. p16 is an imperfect surrogate for HPV, and discordant cases behave differently, which matters when selecting patients for reduced-intensity treatment.",
        },
        discriminate: "Outcomes of matched patients randomised to standard versus reduced-intensity treatment, stratified by smoking history and by direct HPV testing as well as p16.",
        limits: "Long-term function and late recurrence take years to measure, and results from one de-escalation strategy do not transfer to another.",
        claims: ["ENT-HNC-010"],
      },
    ],
  },
  sources: [S.ng36, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENT-HNC-010", text: "Epidemiology and risk factors (tobacco, alcohol, HPV-16, betel quid, EBV); field cancerisation and potentially malignant lesions; behaviour of squamous cell carcinoma by subsite and the lymphatic basis of nodal spread; referred otalgia pathways; salivary gland tumour types and features of malignancy; complications; and the biology and prognosis of HPV-related oropharyngeal cancer. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENT-HNC-001", text: "NICE NG36 (people aged 16 and over): offer smoking cessation support; ultrasound-guided fine-needle aspiration or core biopsy for a neck lump; PET-CT first for a malignant node with no obvious primary, then biopsy, and diagnostic surgery if PET-CT finds none; systemic staging except for T1-T2 N0 disease, with PET-CT for T4 hypopharyngeal or nasopharyngeal cancer and N3 disease and chest CT otherwise; transoral laser microsurgery for T1a glottic cancer, and laser or radiotherapy for T1b-T2; sentinel node biopsy for early N0 oral cavity cancer; transoral resection or radiotherapy for T1-T2 N0 oropharyngeal cancer; PET-CT 3 to 6 months after chemoradiotherapy, with no neck dissection if negative; T3 larynx: chemoradiotherapy or surgery with adjuvant radiotherapy; T4a larynx: surgery with adjuvant radiotherapy; p16 testing on all oropharyngeal squamous cell carcinomas (positive if more than 70% of cells stain strongly); no treatment de-intensification for HPV-related cancer outside trials.", source: "nice-ng36", locator: "Recommendations 1.1.2-1.1.3, 1.2.1-1.2.11, 1.3.1-1.3.6, 1.4.1-1.4.4, 1.5.1-1.5.3, 1.6.1-1.6.3", review: "unreviewed" },
    { id: "ENT-HNC-020", text: "Urgent suspected cancer referral criteria (in NG12, not checked here), flexible nasendoscopy, panendoscopy, dental and swallowing assessment before radiotherapy, MDT planning, salivary tumour surgery, airway emergency management, rehabilitation after laryngectomy, recurrent disease, follow-up and palliative care. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
