import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Neck lump: how lumps arise from lymph nodes, the thyroid, salivary glands and embryological remnants, and how to
 * separate reactive and benign causes from head and neck cancer, lymphoma and thyroid cancer. Teaching draft, not
 * clinically reviewed. Investigation and management points come from general UK teaching and have not yet been checked
 * against UK guidance.
 */
export const neckLump: TopicPage = {
  slug: "neck-lump",
  vignette: {
    text:
      "A 62-year-old man who has smoked for 40 years and drinks heavily notices a painless lump on the right side of his neck while shaving. It has been there for six weeks and has not gone down. He has had a sore right ear and some discomfort swallowing. On examination there is a hard, 3 cm lump below the angle of the jaw, deep to the sternocleidomastoid, that does not move with swallowing and is fixed to the deeper tissues. Otoscopy of the right ear is normal.",
    question: "What is the most likely cause, and what is the first step?",
    reveal:
      "A metastatic squamous cell carcinoma in a cervical lymph node, most likely from the pharynx or larynx: an older smoker and drinker, a hard fixed painless node persisting beyond three weeks, referred ear pain with a normal ear and discomfort swallowing. He needs a suspected head and neck cancer pathway referral for examination of the upper airway with a flexible nasendoscope and an ultrasound-guided fine-needle aspiration or core biopsy of the node. Open excision of the node should be avoided until a primary tumour has been looked for, because it can seed tumour and complicate later treatment.",
  },
  summary: {
    beginner:
      "A lump in the neck is usually a gland (lymph node) that has swollen while fighting an infection, and it settles in a couple of weeks. Less often it is a lump in the thyroid gland, a swollen spit gland, a cyst left over from development before birth, or a cancer. A lump that is hard, painless, growing or still there after a few weeks needs checking by a specialist.",
    student:
      "Sort a neck lump by site (midline or lateral; anterior or posterior triangle), age and duration. In children and young adults most lumps are reactive lymph nodes; in adults over about 40 a persistent lateral lump is metastatic squamous cell carcinoma (SCC) from the upper aerodigestive tract until proved otherwise. Midline lumps are usually thyroid (moves on swallowing) or a thyroglossal duct cyst (moves on tongue protrusion). Other causes: lymphoma (rubbery nodes with B symptoms), branchial cyst, salivary gland swelling, tuberculosis. Key tests: ultrasound with fine-needle aspiration cytology (FNAC) or core biopsy, flexible nasendoscopy (FNE), thyroid function tests (TFTs), and CT or MRI for staging.",
    advanced:
      "Human papillomavirus (HPV)-associated oropharyngeal cancer often presents as a cystic neck node in a younger non-smoker, and a cystic lateral lump in an adult must not be assumed to be a branchial cyst. The level of the node predicts the primary: upper deep cervical nodes drain the oropharynx and larynx, supraclavicular nodes (especially on the left) can come from below the clavicles. Excision biopsy is avoided for suspected SCC but is often needed to classify lymphoma, where architecture matters.",
  },
  normal: {
    beginner: "The neck holds many small glands that filter fluid from the head and throat, plus the thyroid gland at the front and spit glands under the jaw.",
    student:
      "Around half of the body's lymph nodes lie in the head and neck, draining in an orderly way from superficial to deep cervical chains. The thyroid is invested in pretracheal fascia, so it rises with swallowing. The thyroglossal duct tracks from the tongue base to the thyroid, and the branchial apparatus forms structures of the lateral neck.",
    advanced: "Drainage patterns are predictable enough that neck node levels guide the search for a primary tumour, but lymphatic drainage can cross the midline, so a node can sit on the opposite side to its source.",
  },
  keyPoints: [
    "Persistent lateral neck lump in an adult over 40, especially a smoker or drinker: cancer until proved otherwise.",
    "Moves on swallowing: thyroid. Moves on tongue protrusion: thyroglossal duct cyst.",
    "Ultrasound-guided FNAC or core biopsy and flexible nasendoscopy come before any open biopsy.",
    "Rubbery nodes with fevers, night sweats or weight loss: think lymphoma.",
    "Rapid growth, stridor or hoarseness with a thyroid mass: urgent same-day assessment.",
  ],
  mechanism: [
    {
      id: "anatomy",
      kind: "trigger",
      label: "Neck nodes, thyroid, salivary glands and developmental remnants",
      why: {
        beginner: "Several different structures sit in the neck, and any of them can swell into a lump.",
        student: "Cervical lymph nodes drain the scalp, face, mouth, pharynx and larynx; the thyroid sits in the midline; salivary glands lie at the jaw angle and under the mandible; thyroglossal and branchial remnants can persist as cysts.",
      },
      claims: ["ENP-ONL-010"],
    },
    {
      id: "reactive",
      kind: "process",
      label: "Infection draining to nodes makes them swell (reactive)",
      from: [{ id: "anatomy", verb: "enlarge when", type: "causes" }],
      why: {
        beginner: "Germs from a sore throat or skin infection reach the glands, which swell while they fight back.",
        student: "Antigen drained from tonsillitis, dental infection or scalp lesions drives lymphocyte proliferation in the draining node. Infectious mononucleosis, tuberculosis and HIV cause more persistent or generalised enlargement.",
      },
      claims: ["ENP-ONL-010"],
    },
    {
      id: "malignant",
      kind: "process",
      label: "Cancer cells spread to or arise in nodes (SCC, lymphoma)",
      from: [{ id: "anatomy", verb: "enlarge when", type: "causes" }],
      predict: "Why does a node containing metastatic cancer become hard and fixed, unlike a reactive node?",
      why: {
        beginner: "Cancer from the mouth, throat or voice box can travel to a gland in the neck, or a cancer of the glands themselves (lymphoma) can start there.",
        student: "Metastatic SCC from the upper aerodigestive tract (risk factors smoking, alcohol, HPV) replaces nodal tissue and can breach the capsule into surrounding tissue. Lymphoma expands nodes diffusely, giving rubbery, often multiple nodes.",
      },
      claims: ["ENP-ONL-010"],
    },
    {
      id: "thyroid",
      kind: "process",
      label: "Thyroid nodule or goitre enlarges the gland",
      from: [{ id: "anatomy", verb: "enlarge when", type: "causes" }],
      why: {
        beginner: "The thyroid gland at the front of the neck can grow a lump or swell all over.",
        student: "Multinodular goitre, colloid nodules, cysts and adenomas are common and mostly benign; thyroid cancer (usually papillary) presents as a solitary nodule, sometimes with nodes. A lump in the thyroid rises on swallowing.",
      },
      claims: ["ENP-ONL-010"],
    },
    {
      id: "cyst",
      kind: "process",
      label: "Developmental cyst or salivary gland swells",
      from: [{ id: "anatomy", verb: "enlarge when", type: "causes" }],
      why: {
        beginner: "Some lumps are fluid-filled pockets left over from how the neck formed before birth, or a spit gland blocked by a stone.",
        student: "Thyroglossal duct cyst: midline, moves on tongue protrusion, often presents in childhood. Branchial cyst: anterior to the upper sternocleidomastoid in young adults. Submandibular swelling with meals suggests a salivary stone; a slow parotid mass is usually a pleomorphic adenoma.",
      },
      claims: ["ENP-ONL-010"],
    },
    {
      id: "tender",
      kind: "sign",
      label: "Soft, tender, mobile node after an infection",
      from: [{ id: "reactive", verb: "is felt as", type: "reveals" }],
      why: {
        beginner: "A sore, soft, movable lump after a cold or sore throat that goes down within a few weeks.",
        student: "Reactive nodes are usually small, tender, mobile and settle over two to three weeks; persistence beyond about three weeks, or growth, needs assessment.",
      },
      claims: ["ENP-ONL-010"],
    },
    {
      id: "hard",
      kind: "sign",
      label: "Hard, fixed, painless lump that persists or grows",
      from: [{ id: "malignant", verb: "is felt as", type: "reveals" }],
      why: {
        beginner: "A hard lump that does not hurt, does not move easily and is still there after a few weeks.",
        student: "Look for associated hoarseness, difficulty or pain on swallowing, referred ear pain with a normal ear, a non-healing mouth ulcer, nasal obstruction or bleeding, and B symptoms (fever, night sweats, weight loss) for lymphoma.",
      },
      claims: ["ENP-ONL-010", "ENP-ONL-020"],
    },
    {
      id: "biopsy",
      kind: "lab",
      label: "Ultrasound with FNAC or core biopsy defines the tissue",
      from: [
        { id: "malignant", verb: "is confirmed by", type: "reveals" },
        { id: "thyroid", verb: "is characterised by", type: "reveals" },
      ],
      why: {
        beginner: "A scan and a small needle sample show what the lump is made of.",
        student: "Ultrasound shows whether a lump is solid or cystic, nodal, thyroid or salivary, and its suspicious features; FNAC or core biopsy gives cytology or histology. Thyroid nodules are graded on ultrasound and cytology; lymphoma usually needs core or excision biopsy.",
      },
      claims: ["ENP-ONL-020"],
    },
    {
      id: "airway",
      kind: "complication",
      label: "Airway or swallowing compression and spread of cancer",
      from: [
        { id: "malignant", verb: "can cause", type: "risk" },
        { id: "thyroid", verb: "can cause", type: "risk" },
      ],
      why: "A large goitre, anaplastic thyroid cancer or bulky nodal disease can compress the trachea or oesophagus (stridor, dysphagia) or involve the recurrent laryngeal nerve (hoarseness). Delay in diagnosing cancer allows local and distant spread.",
      claims: ["ENP-ONL-010"],
    },
  ],
  mindMap: [
    { label: "Lymph nodes", items: ["Reactive (tonsillitis, dental, skin)", "Infectious mononucleosis", "Tuberculosis", "HIV", "Metastatic squamous cell carcinoma", "Lymphoma"] },
    { label: "Thyroid", items: ["Multinodular goitre", "Colloid nodule or cyst", "Thyroid cancer", "Thyroiditis"] },
    { label: "Developmental", items: ["Thyroglossal duct cyst", "Branchial cyst", "Dermoid cyst", "Cystic hygroma (infants)"] },
    { label: "Salivary and other", items: ["Submandibular stone", "Pleomorphic adenoma", "Lipoma or sebaceous cyst", "Carotid body tumour", "Neck abscess"] },
    { label: "Red flags", items: ["Persistent beyond about three weeks", "Hard, fixed or growing", "Hoarseness or stridor", "Dysphagia or referred ear pain", "Night sweats, fever, weight loss", "Smoking and alcohol"] },
    { label: "Key tests", items: ["Ultrasound with FNAC or core biopsy", "Flexible nasendoscopy", "Thyroid function tests", "Full blood count and film", "CT or MRI for staging"] },
  ],
  presentation: {
    symptoms: [
      { text: "Lump appearing during or after a sore throat, tender, settling over two to three weeks", node: "reactive", presents: ["sore-throat"] },
      { text: "Painless lump persisting or growing, with hoarseness, difficulty swallowing or ear pain", node: "hard", presents: ["hoarseness-and-voice-change", "swallowing-problems", "painful-ear"], claims: ["ENP-ONL-001"] },
      { text: "Fevers, drenching night sweats, weight loss or itch", node: "malignant", presents: ["night-sweats", "weight-loss", "fever"] },
      { text: "Swelling under the jaw that grows with meals and goes down afterwards", node: "cyst" },
      { text: "Noisy breathing or breathlessness with a large neck mass", node: "airway", presents: ["stridor", "breathlessness"] },
    ],
    signs: [
      { text: "Midline lump that rises on swallowing", node: "thyroid" },
      { text: "Midline lump that rises on tongue protrusion", node: "cyst" },
      { text: "Hard, fixed node deep to sternocleidomastoid; or supraclavicular node", node: "hard", presents: ["lymphadenopathy"] },
      { text: "Rubbery nodes in several sites, with an enlarged spleen or liver", node: "malignant", presents: ["lymphadenopathy", "organomegaly"] },
      { text: "Small, tender, mobile nodes with inflamed tonsils or a dental source", node: "tender" },
    ],
    labs: [
      { text: "Ultrasound features and cytology or histology of the lump", node: "biopsy", claims: ["ENP-ONL-020"] },
      { text: "Abnormal thyroid function with a goitre or nodule", node: "thyroid" },
      { text: "Atypical lymphocytes and a positive heterophile antibody test in infectious mononucleosis", node: "reactive" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full history and examination of the whole head and neck, including the mouth, ears and skin",
        shows: {
          beginner: "Looks for where the lump came from, such as an infection or a sore patch in the mouth.",
          student: "Site, size, consistency, fixity, movement with swallowing or tongue protrusion, other nodes, spleen and liver, and a source in the mouth, tonsils, scalp or skin.",
        },
        node: "anatomy",
        claims: ["ENP-ONL-001"],
      },
      { test: "Full blood count and film, inflammatory markers, thyroid function tests; heterophile antibody test in young people with sore throat", shows: "Infection, haematological malignancy, thyroid dysfunction, glandular fever.", node: "reactive", claims: ["ENP-ONL-020"] },
    ],
    confirmatory: [
      { test: "Neck ultrasound with fine-needle aspiration cytology or core biopsy", shows: "Nature of the lump and its cytology or histology; the first tissue test for a suspicious node or thyroid nodule.", node: "biopsy", claims: ["ENP-ONL-020"] },
      { test: "Flexible nasendoscopy in the ENT clinic", shows: "A primary tumour in the nasopharynx, oropharynx, hypopharynx or larynx; vocal cord movement.", node: "hard", claims: ["ENP-ONL-020"] },
    ],
    definitive: [
      { test: "CT or MRI of the neck and chest (and PET-CT when no primary is found); examination under anaesthesia with biopsy", shows: "Staging and the site of the primary tumour; excision biopsy when lymphoma is suspected.", node: "malignant", claims: ["ENP-ONL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stridor, rapidly enlarging mass or difficulty breathing: treat as an airway emergency with senior anaesthetic and ENT help", claims: ["ENP-ONL-001", "ENP-ONL-020"] },
      { action: "Neck abscess or a septic child with a swollen neck: urgent ENT assessment, IV antibiotics, imaging and drainage", claims: ["ENP-ONL-020"] },
    ],
    firstLine: [
      { action: "Likely reactive node in a well person: treat the source, safety-net and review; refer if it persists beyond about three weeks, grows or red flags appear", claims: ["ENP-ONL-001", "ENP-ONL-020"] },
      { action: "Unexplained persistent neck lump, especially in an older adult or smoker: suspected head and neck cancer pathway referral", claims: ["ENP-ONL-001"] },
    ],
    definitive: [
      { action: "Head and neck cancer: multidisciplinary team plan with surgery, radiotherapy or chemoradiotherapy depending on site and stage", claims: ["ENP-ONL-020"] },
      { action: "Lymphoma: haematology referral; thyroid cancer: thyroid surgery and endocrinology; benign cysts: excision (Sistrunk procedure for a thyroglossal duct cyst)", claims: ["ENP-ONL-020"] },
    ],
    escalation: [
      { action: "Airway compromise: emergency airway team. Suspected cancer: urgent ENT, haematology or thyroid team review. Avoid open excision of a suspected SCC node before specialist assessment", claims: ["ENP-ONL-001", "ENP-ONL-020"] },
    ],
  },
  reasoning: [
    { answer: "The neck holds lymph nodes that drain the head and throat, the thyroid, salivary glands and remnants of embryological development." },
    { answer: "Nodes enlarge with infection or cancer; the thyroid enlarges with nodules or goitre; cysts and salivary glands swell from developmental remnants or blockage." },
    { answer: "Most lumps settle, but cancer spreads if missed, and large masses can compress the airway, oesophagus or recurrent laryngeal nerve." },
    { answer: "Duration, pain, growth, site, consistency, fixity, movement on swallowing or tongue protrusion, and symptoms in the mouth, throat, voice and ears, plus B symptoms." },
    { answer: "Most likely: reactive nodes, then thyroid nodules and benign cysts. Most dangerous: metastatic SCC, lymphoma, thyroid cancer, tuberculosis, deep neck abscess." },
    { answer: "Persistence beyond about three weeks, hard or fixed lump, hoarseness, dysphagia, referred ear pain, stridor, B symptoms, smoking and heavy alcohol use." },
    { answer: "Clinical assessment, then ultrasound with FNAC or core biopsy and nasendoscopy before any open surgery, so the diagnosis and staging guide treatment." },
    { answer: "Age and risk factors decide urgency; cytology, histology and imaging decide whether the plan is reassurance, antibiotics, haematology, thyroid surgery or head and neck cancer treatment." },
  ],
  twist: {
    change: "The patient is instead a 22-year-old woman with a two-week history of fever, very sore throat, tiredness and tender lumps on both sides of the neck.",
    consequence: "Infectious mononucleosis or reactive nodes become most likely. Check a full blood count and heterophile antibody test, avoid amoxicillin, advise against contact sport while the spleen may be enlarged, and review if the nodes persist.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a thyroid lump moves upward when the patient swallows but a lateral cervical lymph node does not.",
      prompt: "What fascia encloses the thyroid, and what is it attached to?",
      keyPoints: ["Thyroid is enclosed by pretracheal fascia", "Fascia attaches to the larynx and hyoid", "Larynx rises during swallowing", "Thyroid rises with it", "Lymph nodes lie outside this compartment"],
      model: "The thyroid is invested in pretracheal fascia, which is attached to the thyroid and cricoid cartilages above. When the larynx elevates during swallowing the gland and any lump within it are carried upward. Cervical lymph nodes lie in the lateral neck outside this fascial compartment, so they stay put.",
      rule: "Up on swallowing, think thyroid.",
    },
    q2: {
      kind: "recognition",
      stem: "A 67-year-old woman who smokes has a painless, hard 2 cm lump in the left supraclavicular fossa that has been present for two months, with 6 kg of weight loss.",
      prompt: "What is the most dangerous likely cause, and what is the first step?",
      keyPoints: ["Older smoker", "Hard, persistent, painless node", "Supraclavicular site", "Weight loss", "Metastatic malignancy; urgent cancer pathway referral"],
      model: "Metastatic malignancy: a left supraclavicular node can come from the head and neck, lung, or abdominal organs such as the stomach, or be lymphoma. She needs an urgent suspected cancer referral, ultrasound-guided tissue sampling and staging imaging.",
      answerLabel: "Metastatic cancer in a supraclavicular node",
      rule: "Hard, fixed and persistent: get tissue, fast.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 9-year-old boy has a painless 1.5 cm lump in the midline of the neck just below the hyoid bone. It rises when he sticks his tongue out.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Thyroglossal duct cyst", why: "Correct. Midline, near the hyoid, moves on tongue protrusion because the duct remnant is tethered to the tongue base." },
        { text: "Branchial cyst", why: "Lateral, anterior to sternocleidomastoid, usually in young adults.", errorType: "discrimination" },
        { text: "Reactive lymph node", why: "Not typically midline at the hyoid and does not move with the tongue.", errorType: "discrimination" },
        { text: "Multinodular goitre", why: "Moves on swallowing, not tongue protrusion, and is rare at this age.", errorType: "knowledge" },
        { text: "Cystic hygroma", why: "A soft, transilluminating lateral swelling, usually from infancy.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Movement on tongue protrusion is the discriminating sign of a thyroglossal duct cyst.",
      rule: "Moves with the tongue: thyroglossal.",
    },
    q4: {
      kind: "investigation",
      stem: "A 58-year-old man who smokes has a hard, painless lump at the right jaw angle for six weeks. The mouth looks normal.",
      lead: "Which is the most appropriate first tissue test?",
      options: [
        { text: "Ultrasound-guided fine-needle aspiration or core biopsy", why: "Correct. Gives cytology or histology without disturbing the neck, alongside nasendoscopy to look for a primary." },
        { text: "Open excision biopsy of the node", why: "Can seed tumour and compromise later treatment if it is metastatic SCC.", errorType: "sequencing" },
        { text: "Repeat examination in three months", why: "Delays diagnosis of probable cancer.", errorType: "threshold" },
        { text: "Course of antibiotics and review", why: "No sign of infection; red flags need specialist assessment now.", errorType: "application" },
        { text: "Thyroid function tests only", why: "The lump is lateral and nodal, not thyroid.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "A suspicious node is sampled with a needle under ultrasound guidance and the upper airway examined before any open surgery.",
      rule: "Needle before knife.",
    },
    q5: {
      kind: "management",
      stem: "A 45-year-old woman has a known goitre that has grown quickly over two weeks. She now has a hoarse voice and noisy breathing when lying flat.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Same-day assessment by ENT or the airway team", why: "Correct. Rapid growth with stridor and hoarseness suggests airway compression and possibly anaplastic cancer or lymphoma." },
        { text: "Routine thyroid clinic referral", why: "Too slow with an airway threat.", errorType: "threshold" },
        { text: "Start levothyroxine to shrink the gland", why: "Does not treat compression or a possible malignancy.", errorType: "knowledge" },
        { text: "Thyroid function tests and review in a week", why: "Delay risks airway obstruction.", errorType: "sequencing" },
        { text: "Radioactive iodine", why: "Not an emergency treatment and can cause swelling.", errorType: "application" },
      ],
      correct: 0,
      explanation: "A fast-growing neck mass with stridor is an airway emergency and a possible aggressive cancer.",
      rule: "Neck mass plus stridor: same day.",
      safetyCritical: true,
    },
  },
  levels: {
    "Neck nodes, thyroid, salivary glands and developmental remnants": { beginner: "Many things in the neck can swell" },
    "Infection draining to nodes makes them swell (reactive)": { beginner: "Glands swell with infection" },
    "Cancer cells spread to or arise in nodes (SCC, lymphoma)": { beginner: "Cancer in a neck gland" },
    "Thyroid nodule or goitre enlarges the gland": { beginner: "A lump in the thyroid" },
    "Developmental cyst or salivary gland swells": { beginner: "A cyst or a blocked spit gland" },
    "Soft, tender, mobile node after an infection": { beginner: "Sore soft lump after an infection" },
    "Hard, fixed, painless lump that persists or grows": { beginner: "Hard lump that stays" },
    "Ultrasound with FNAC or core biopsy defines the tissue": { beginner: "Scan and needle sample" },
    "Airway or swallowing compression and spread of cancer": { beginner: "Pressing on the airway or spreading" },
  },
  enquiry: {
    opening: "Neck cancers linked to human papillomavirus often appear in people who never smoked, and the first sign can be a soft, fluid-filled lump that looks harmless.",
    questions: [
      {
        question: "Why do HPV-related throat cancers so often show up first as a cystic neck node?",
        status: "debated",
        answer: {
          beginner: "These cancers often start deep in the tonsil or tongue base, where they are hard to see, and spread early to a neck gland that fills with fluid.",
          student: "HPV-positive oropharyngeal SCC arises in tonsillar crypts, so the primary can be small and hidden while nodal metastases are large and frequently cystic, partly from central necrosis or keratin-filled spaces.",
          advanced: "Why these tumours metastasise early yet carry a better prognosis than HPV-negative disease is not fully explained; proposed contributions include crypt lymphatics, tumour biology and immune response. The practical point is that a new cystic lateral lump in an adult needs tissue diagnosis.",
        },
        discriminate: "Do nodal features on ultrasound or cytology reliably separate HPV-related metastases from benign branchial cysts in adults?",
        limits: "Evidence comes largely from case series in specialist centres, and HPV testing methods vary.",
        claims: ["ENP-ONL-010"],
      },
    ],
  },
  sources: [S.cksNeckLump, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENP-ONL-010", text: "Anatomy of cervical lymph nodes, thyroid, salivary glands and embryological remnants; mechanisms and features of reactive lymphadenopathy, metastatic squamous cell carcinoma, lymphoma, thyroid nodules and goitre, thyroglossal and branchial cysts, salivary swellings; compressive complications; HPV-associated cystic nodal metastases. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENP-ONL-001", text: "Neck lumps (below the mandible, above the clavicle, deep to the skin) arise from skin infection, lymph nodes, benign or malignant tumours, thyroid, salivary glands, congenital lumps, carotid lesions and trauma. Children usually have a benign cause such as reactive nodes; malignancy (lymphoma, thyroid cancer, sarcoma) is rare and more likely over 40. Ask about growth and red flags for local cancer (dysphagia, odynophagia, persistent cough, sore throat or hoarseness, haemoptysis) and haematological cancer (fatigue, night sweats, fever, weight loss) and risk factors (smoking, alcohol, previous head and neck cancer or irradiation). Stridor, superior vena cava compression or dysphagia with aspiration need emergency admission. Examine the lump, all nodes and the whole head and neck. Arranging tests in primary care may delay referral. Treat infection with safety-netting; urgent referral for suspected head and neck, oral or laryngeal cancer; urgent FBC or referral for haematological cancer; urgent chest X-ray for suspected lung cancer; urgent ultrasound for an unexplained enlarging lump (sarcoma).", source: "nice-cks-neck-lump", locator: "Summary", review: "unreviewed" },
    { id: "ENP-ONL-020", text: "Timing of review for a reactive node (about three weeks); ultrasound with FNAC or core biopsy; nasendoscopy; CT, MRI or PET-CT; MDT treatment; avoid open excision of a suspected SCC node; neck abscess management. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
