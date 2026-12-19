import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Sjogren syndrome. Teaching draft, not clinically reviewed.
 * No UK guideline was read for this page: investigation and management are general UK teaching and flagged unchecked.
 */
export const sjogrenSyndrome: TopicPage = {
  slug: "sjogren-syndrome",
  vignette: {
    text:
      "A 52-year-old woman says her eyes feel gritty and sandy all day, and she needs a glass of water beside her to swallow dry food such as crackers. She has had more dental decay in the past two years than in the rest of her life. Her joints ache and she is very tired. On examination both parotid glands are firm and enlarged, and her tongue is dry and red.",
    question: "Why would one process dry both the eyes and the mouth, and why are her teeth suffering?",
    reveal:
      "Sjogren syndrome. Lymphocytes infiltrate and damage the tear and salivary glands, so they make less fluid. Without saliva to wash and buffer the teeth, decay and oral thrush follow. Confirm with anti-Ro and anti-La antibodies, a Schirmer test and, where needed, a lip biopsy; manage with tear and saliva replacement, dental care and watchfulness for lymphoma.",
  },
  summary: {
    beginner:
      "Sjogren syndrome is a long-term condition in which the immune system attacks the glands that make tears and saliva. The eyes feel dry and gritty and the mouth is dry, which leads to tooth decay. Many people are also tired and have aching joints. It can occur alone or alongside other conditions such as rheumatoid arthritis or lupus. Treatment replaces moisture and protects the eyes and teeth.",
    student:
      "Sjogren syndrome is a chronic autoimmune exocrinopathy, commonest in middle-aged women. Primary disease occurs alone; secondary disease accompanies rheumatoid arthritis, systemic lupus erythematosus (SLE) or systemic sclerosis. Sicca symptoms: keratoconjunctivitis sicca (dry, gritty eyes) and xerostomia (dry mouth, dental caries, oral candidiasis, difficulty swallowing dry food); parotid enlargement; vaginal dryness. Systemic features: fatigue, arthralgia, Raynaud phenomenon, cutaneous vasculitis, interstitial lung disease, renal tubular acidosis, peripheral neuropathy. Tests: anti-Ro (SSA) and anti-La (SSB) antibodies, often rheumatoid factor and hypergammaglobulinaemia, reduced Schirmer test, and focal lymphocytic sialadenitis on minor salivary gland biopsy. Management is largely symptomatic: artificial tears, saliva substitutes, sugar-free stimulation, pilocarpine for residual gland function, and hydroxychloroquine for joint and fatigue symptoms. Risk of non-Hodgkin (MALT) lymphoma is substantially increased.",
    advanced:
      "Gland dysfunction is out of proportion to the degree of acinar destruction: cytokines and anti-muscarinic M3 receptor antibodies may impair secretion from surviving acini, which is why pilocarpine can help. Chronic B-cell stimulation within the glands, marked by persistent parotid swelling, cryoglobulins, low C4 and monoclonal bands, is the setting in which MALT lymphoma emerges, so these features define a higher-risk subgroup.",
  },
  normal: {
    beginner: "Tear glands keep the front of the eye wet and smooth; salivary glands keep the mouth moist, help swallowing and protect the teeth.",
    student:
      "Lacrimal and salivary acini secrete water under parasympathetic (muscarinic M3) control through aquaporin channels. Saliva lubricates food, buffers acid, contains antimicrobial proteins and remineralises enamel; the tear film protects the cornea.",
    advanced: "Secretion depends on acinar cell calcium signalling after M3 activation; the gland's lymphoid tissue is normally sparse.",
  },
  keyPoints: [
    "Dry gritty eyes plus dry mouth in a middle-aged woman: think Sjogren syndrome.",
    "Anti-Ro and anti-La antibodies; reduced Schirmer test; lip biopsy shows focal lymphocytic sialadenitis.",
    "Primary alone, or secondary to rheumatoid arthritis, SLE or systemic sclerosis.",
    "Persistent parotid swelling or lymphadenopathy: think lymphoma.",
    "Anti-Ro in pregnancy: risk of congenital heart block and neonatal lupus.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Genetic risk, female sex, possible viral trigger",
      why: {
        beginner: "Some people inherit a tendency, and something such as an infection may set it off.",
        student: "HLA associations and female predominance; a viral trigger of the glandular epithelium is suspected but unproven.",
      },
      claims: ["MSK-SJO-010"],
    },
    {
      id: "infiltrate",
      kind: "process",
      label: "Lymphocytes infiltrate tear and salivary glands",
      from: [{ id: "risk", verb: "leads to", type: "causes" }],
      why: {
        beginner: "Immune cells crowd into the glands that make tears and spit.",
        student: "Focal periductal lymphocytic infiltrates (mainly CD4 T cells and B cells); epithelial cells present antigen and produce interferon-driven signals.",
      },
      claims: ["MSK-SJO-010"],
    },
    {
      id: "secretion",
      kind: "process",
      label: "Acinar damage and reduced secretion",
      from: [{ id: "infiltrate", verb: "causes", type: "causes" }],
      predict: "If some acinar cells survive but are not secreting, what class of drug might bring back some saliva?",
      why: {
        beginner: "The glands are damaged and make much less fluid.",
        student: "Destruction plus functional inhibition by cytokines and possibly anti-M3 receptor antibodies.",
      },
      claims: ["MSK-SJO-010"],
    },
    {
      id: "sicca",
      kind: "symptom",
      label: "Dry gritty eyes and dry mouth",
      from: [{ id: "secretion", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Eyes feel sandy and sore; the mouth is dry and dry food is hard to swallow.",
        student: "Keratoconjunctivitis sicca and xerostomia; also dry skin, nasal and vaginal dryness.",
      },
      claims: ["MSK-SJO-010"],
    },
    {
      id: "caries",
      kind: "complication",
      label: "Dental caries, oral candidiasis, corneal damage",
      from: [{ id: "sicca", verb: "without protective fluid leads to", type: "risk" }],
      why: "Saliva buffers acid and resists infection; tears protect the cornea from abrasion and ulceration.",
      claims: ["MSK-SJO-010"],
    },
    {
      id: "bcell",
      kind: "process",
      label: "B-cell hyperactivity and autoantibodies",
      from: [{ id: "infiltrate", verb: "drives", type: "causes" }],
      why: {
        beginner: "The immune system makes a lot of antibodies, some against the body itself.",
        student: "Anti-Ro and anti-La, rheumatoid factor, polyclonal hypergammaglobulinaemia, sometimes cryoglobulins.",
      },
      claims: ["MSK-SJO-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Anti-Ro and anti-La positive, reduced Schirmer test",
      from: [{ id: "bcell", verb: "is shown by", type: "reveals" }],
      why: "Antibodies and a raised ESR with high immunoglobulins; a Schirmer strip wets less than normal; biopsy shows focal lymphocytic sialadenitis.",
      claims: ["MSK-SJO-010", "MSK-SJO-020"],
    },
    {
      id: "systemic",
      kind: "complication",
      label: "Extraglandular disease: lung, kidney, nerve, vasculitis",
      from: [{ id: "bcell", verb: "beyond the glands causes", type: "risk" }],
      why: "Interstitial lung disease, distal renal tubular acidosis, sensory neuropathy, cutaneous vasculitis and arthralgia; anti-Ro crosses the placenta and can cause congenital heart block.",
      claims: ["MSK-SJO-010"],
    },
    {
      id: "lymphoma",
      kind: "complication",
      label: "Non-Hodgkin lymphoma",
      from: [{ id: "bcell", verb: "if chronic can transform into", type: "risk" }],
      why: {
        beginner: "Long-term overactive immune cells can turn into a lymph gland cancer.",
        student: "Usually MALT lymphoma of the parotid; warning signs are persistent gland swelling, lymphadenopathy, purpura, low C4 and cryoglobulins.",
      },
      claims: ["MSK-SJO-010"],
    },
  ],
  mindMap: [
    { label: "Glandular", items: ["Dry eyes", "Dry mouth", "Parotid swelling", "Vaginal dryness", "Dental caries"] },
    { label: "Systemic", items: ["Fatigue", "Arthralgia", "Raynaud phenomenon", "Interstitial lung disease", "Renal tubular acidosis", "Neuropathy"] },
    { label: "Tests", items: ["Anti-Ro", "Anti-La", "Rheumatoid factor", "Schirmer test", "Lip biopsy"] },
    { label: "Associations", items: ["Rheumatoid arthritis", "SLE", "Systemic sclerosis", "Congenital heart block"] },
    { label: "Treatment", items: ["Artificial tears", "Saliva substitutes", "Pilocarpine", "Hydroxychloroquine", "Dental care"] },
  ],
  presentation: {
    symptoms: [
      { text: "Gritty, burning, dry eyes", node: "sicca", presents: ["eye-pain-discomfort", "red-eye"], claims: ["MSK-SJO-010"] },
      { text: "Dry mouth, difficulty swallowing dry food, altered taste", node: "sicca", presents: ["swallowing-problems"] },
      { text: "Fatigue and joint aches", node: "bcell", presents: ["fatigue", "joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "Painful intercourse from vaginal dryness", node: "sicca", presents: ["painful-sexual-intercourse"] },
      { text: "Persistent gland swelling or lumps in the neck", node: "lymphoma", presents: ["neck-lump", "lymphadenopathy"] },
    ],
    signs: [
      { text: "Bilateral parotid enlargement", node: "infiltrate" },
      { text: "Dry, red tongue; dental caries; oral thrush", node: "caries" },
      { text: "Palpable purpura on the legs", node: "systemic", presents: ["purpuric-petechial-rash"] },
    ],
    labs: [
      { text: "Anti-Ro and anti-La antibodies, rheumatoid factor, high immunoglobulins, raised ESR", node: "labs" },
      { text: "Reduced Schirmer test", node: "labs" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "FBC, ESR, CRP, immunoglobulins, ANA, anti-Ro and anti-La, rheumatoid factor",
        shows: {
          beginner: "Blood tests look for the typical antibodies and signs of an overactive immune system.",
          student: "Anti-Ro and anti-La support the diagnosis but are absent in a proportion; mild cytopenias and high IgG are common.",
        },
        node: "labs",
        claims: ["MSK-SJO-002", "MSK-SJO-020"],
      },
      { test: "Schirmer test and ocular surface staining", shows: "Reduced tear production and damaged corneal and conjunctival epithelium.", node: "sicca", claims: ["MSK-SJO-020"] },
    ],
    confirmatory: [
      { test: "Minor salivary gland (lip) biopsy", shows: "Focal lymphocytic sialadenitis; useful when antibodies are negative.", node: "infiltrate", claims: ["MSK-SJO-002", "MSK-SJO-020"] },
      { test: "Salivary gland ultrasound", shows: "Characteristic inhomogeneous gland structure; also assesses swelling.", node: "infiltrate", claims: ["MSK-SJO-002"] },
    ],
    definitive: [
      { test: "Biopsy of a persistent gland swelling or lymph node, with protein electrophoresis, complement and cryoglobulins", shows: "Excludes lymphoma when warning features are present.", node: "lymphoma", claims: ["MSK-SJO-002", "MSK-SJO-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "New persistent parotid swelling, lymphadenopathy or B symptoms: urgent assessment for lymphoma", claims: ["MSK-SJO-002"] },
    ],
    firstLine: [
      { action: "Artificial tears and lubricating ointments; saliva substitutes, sugar-free gum or lozenges, frequent sips of water", claims: ["MSK-SJO-001", "MSK-SJO-002"] },
      { action: "Regular dental review with fluoride; treat oral candidiasis; avoid drugs with anticholinergic effects where possible", claims: ["MSK-SJO-002", "MSK-SJO-020"] },
    ],
    definitive: [
      { action: "Pilocarpine for dryness if some gland function remains (watch for sweating and flushing); hydroxychloroquine for arthralgia and fatigue", claims: ["MSK-SJO-002", "MSK-SJO-020"] },
      { action: "Ophthalmology for persistent eye disease (for example punctal plugs or topical ciclosporin)", claims: ["MSK-SJO-001", "MSK-SJO-002", "MSK-SJO-020"] },
    ],
    escalation: [
      { action: "Major organ involvement (lung, kidney, nerve, vasculitis): corticosteroids and immunosuppression, including rituximab, under specialist care; pregnancy with anti-Ro needs fetal heart monitoring", claims: ["MSK-SJO-002", "MSK-SJO-020"] },
    ],
  },
  reasoning: [
    { answer: "Tear and salivary glands secrete fluid under muscarinic control to protect the eye, mouth and teeth." },
    { answer: "Lymphocytes infiltrate the glands and destroy or switch off the secreting cells; B cells become overactive." },
    { answer: "Dry eyes and mouth, dental caries, thrush and corneal damage; systemic disease and lymphoma in some." },
    { answer: "Gritty dry eyes, dry mouth, parotid swelling, fatigue and arthralgia in a middle-aged woman." },
    { answer: "Anticholinergic drugs, dehydration, age-related dryness, diabetes, sarcoidosis, IgG4-related disease, HIV, hepatitis C, previous head and neck radiotherapy." },
    { answer: "Persistent gland swelling, lymphadenopathy, purpura, low C4 or cryoglobulins (lymphoma risk); anti-Ro in pregnancy." },
    { answer: "Replace moisture, stimulate residual glands, protect teeth and cornea, and treat systemic disease when present." },
    { answer: "Organ involvement, lymphoma or pregnancy turns symptomatic care into specialist immunosuppression or monitoring." },
  ],
  twist: {
    change: "Five years later the left parotid has stayed hard and swollen for three months and she has lost weight. Her C4 is low.",
    consequence: "Persistent unilateral parotid enlargement with low C4 and weight loss is a warning of MALT lymphoma. She needs imaging and biopsy and referral to haematology.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why patients with Sjogren syndrome develop dental caries.",
      prompt: "What does saliva normally do for teeth?",
      keyPoints: ["Lymphocytic destruction of salivary glands", "Less saliva", "Loss of acid buffering, washing and antimicrobial action", "Loss of enamel remineralisation"],
      model: "Lymphocytic infiltration reduces saliva. Saliva normally washes away food, buffers acid, contains antimicrobial proteins and helps remineralise enamel, so without it acid and bacteria cause rapid decay.",
      rule: "No saliva, no tooth protection.",
    },
    q2: {
      kind: "recognition",
      stem: "A 48-year-old woman with rheumatoid arthritis reports gritty eyes and needing water to swallow bread.",
      prompt: "What is the likely additional diagnosis?",
      keyPoints: ["Dry eyes", "Dry mouth", "Coexisting connective tissue disease", "Secondary Sjogren syndrome"],
      model: "Secondary Sjogren syndrome: sicca symptoms in a person with an established connective tissue disease.",
      answerLabel: "Secondary Sjogren syndrome",
      rule: "Sicca plus RA, SLE or scleroderma: secondary Sjogren.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman has dry eyes and mouth. ANA, anti-Ro and anti-La are negative.",
      lead: "Which test is most useful to establish the diagnosis?",
      options: [
        { text: "Minor salivary gland (lip) biopsy", why: "Correct. Focal lymphocytic sialadenitis supports the diagnosis when antibodies are negative." },
        { text: "Anti-dsDNA", why: "Specific for SLE, not Sjogren.", errorType: "discrimination" },
        { text: "Anti-centromere antibody", why: "Associated with limited cutaneous systemic sclerosis.", errorType: "knowledge" },
        { text: "Parotid sialography alone", why: "Less specific and less used than biopsy or ultrasound.", errorType: "application" },
        { text: "Repeat the same antibodies in a week", why: "Unlikely to change and delays diagnosis.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Lip biopsy demonstrates the characteristic lymphocytic foci and is key in antibody-negative cases.",
      rule: "Antibody negative sicca: lip biopsy.",
    },
    q4: {
      kind: "management",
      stem: "A woman with Sjogren syndrome has a troublesome dry mouth despite saliva substitutes. Her glands still produce some saliva.",
      lead: "Which medicine may increase saliva production?",
      options: [
        { text: "Pilocarpine", why: "Correct. A muscarinic agonist that stimulates residual gland function." },
        { text: "Amitriptyline", why: "Anticholinergic; worsens dryness.", errorType: "mechanism" },
        { text: "Oxybutynin", why: "Antimuscarinic; worsens dryness.", errorType: "mechanism" },
        { text: "Prednisolone", why: "Does not restore secretion in uncomplicated disease.", errorType: "application" },
        { text: "Atropine", why: "Antimuscarinic; blocks secretion.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Muscarinic agonists stimulate surviving acini; side effects include sweating and flushing.",
      rule: "Stimulate M3 to make saliva.",
    },
    q5: {
      kind: "discrimination",
      stem: "A pregnant woman is found to have anti-Ro antibodies.",
      lead: "Which fetal complication is she at particular risk of?",
      options: [
        { text: "Congenital heart block", why: "Correct. Anti-Ro crosses the placenta and can damage the fetal conduction system." },
        { text: "Neural tube defect", why: "Linked to folate deficiency and some antiepileptics.", errorType: "knowledge" },
        { text: "Congenital hypothyroidism", why: "Not caused by anti-Ro.", errorType: "knowledge" },
        { text: "Macrosomia", why: "Linked to maternal diabetes.", errorType: "discrimination" },
        { text: "Transposition of the great arteries", why: "Structural, not antibody mediated.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Neonatal lupus with heart block is a recognised risk; the fetal heart is monitored by the specialist team.",
      rule: "Anti-Ro in pregnancy: watch the fetal heart.",
    },
  },
  levels: {
    "Genetic risk, female sex, possible viral trigger": { beginner: "Genes, being female, maybe an infection" },
    "Lymphocytes infiltrate tear and salivary glands": { beginner: "Immune cells invade tear and spit glands" },
    "Acinar damage and reduced secretion": { beginner: "Glands make less fluid" },
    "Dry gritty eyes and dry mouth": { beginner: "Dry eyes and mouth" },
    "Dental caries, oral candidiasis, corneal damage": { beginner: "Tooth decay, thrush, sore eyes" },
    "B-cell hyperactivity and autoantibodies": { beginner: "Overactive antibody cells" },
    "Anti-Ro and anti-La positive, reduced Schirmer test": { beginner: "Tests show the antibodies and dry eyes" },
    "Extraglandular disease: lung, kidney, nerve, vasculitis": { beginner: "Other organs can be affected" },
    "Non-Hodgkin lymphoma": { beginner: "A lymph gland cancer" },
  },
  enquiry: {
    opening: "Some people with Sjogren syndrome have very dry mouths even though biopsies show many acinar cells still present.",
    questions: [
      {
        question: "Why is gland dryness often worse than the amount of gland destruction would predict?",
        status: "debated",
        answer: {
          beginner: "The surviving gland cells seem to be switched off by the inflammation rather than all being destroyed.",
          student: "Inflammatory cytokines and possibly antibodies against the muscarinic M3 receptor may block secretion from surviving cells; this is one reason pilocarpine can help.",
          advanced: "Anti-M3 antibodies have been reported in some patients, but detection methods vary and their role in humans is not settled; altered aquaporin distribution has also been described.",
        },
        discriminate: "Measuring secretory responses before and after removing or blocking candidate antibodies would test whether they cause the dryness.",
        limits: "Antibody assays are inconsistent and much of the data comes from animal or cell models.",
        claims: ["MSK-SJO-010"],
      },
    ],
  },
  sources: [S.bsrSjogren2024, S.cksDryEye, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-SJO-010", text: "Lymphocytic infiltration of exocrine glands in Sjogren syndrome; primary and secondary forms; sicca features and their consequences (caries, candidiasis, corneal damage); B-cell hyperactivity with anti-Ro, anti-La, rheumatoid factor and hypergammaglobulinaemia; extraglandular features (interstitial lung disease, renal tubular acidosis, neuropathy, vasculitis); MALT lymphoma risk and warning features; anti-Ro and congenital heart block; proposed role of anti-M3 antibodies. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-SJO-001", text: "Dry eye disease (CKS): causes include Meibomian gland dysfunction, blepharitis, ageing, primary or secondary Sjögren syndrome, rosacea, contact lenses, long-term eye drops and systemic medicines. Manage with lid hygiene and warm compresses where relevant, environmental changes, reducing contributory drugs, treating associated conditions and tear substitutes. Refer same day to ophthalmology for red flags, urgently for a suspected serious cause or complication, and routinely for an uncertain diagnosis, a suspected systemic condition such as Sjögren syndrome, abnormal lid anatomy, or symptoms not responding after 4 to 12 weeks.", source: "nice-cks-dry-eye-disease", locator: "Summary", review: "unreviewed" },
    { id: "MSK-SJO-002", text: "BSR Sjögren disease: do not measure ANA without clinical indicators; salivary gland ultrasound supports the diagnosis, and a minor labial salivary gland biopsy is considered when clinical and serological features are not enough. Investigate early any new salivary gland swelling or symptoms suggesting lymphoma. For dry eyes: preservative-free lubricating drops (2 to 3 hourly) and a heated lid compress for 10 minutes daily; serum, steroid or ciclosporin drops and punctal plugs under ophthalmic supervision. For dry mouth: saliva substitutes, fluoride toothpaste, proactive dental care and xylitol products. Consider pilocarpine (5 mg once daily rising to 3 or 4 times daily) if some gland function remains. Consider hydroxychloroquine for 6 to 12 months for significant fatigue and systemic symptoms or hypergammaglobulinaemia; routine steroids, immunosuppressants, biologics and IVIG are kept for specific systemic complications. Low-dose aspirin in high-risk pregnancy; refer urgently if congenital heart block is detected.", source: "bsr-sjogren-2024", locator: "Recommendation statements, questions 1 to 18", review: "unreviewed" },
    { id: "MSK-SJO-020", text: "Antibody testing (ANA, anti-Ro, anti-La, rheumatoid factor), immunoglobulins and inflammatory markers; Schirmer test; lip biopsy when antibodies are negative; salivary ultrasound; assessment for lymphoma when glands stay swollen; artificial tears, saliva substitutes and dental care; pilocarpine for residual function; hydroxychloroquine for arthralgia and fatigue; specialist immunosuppression for organ disease; fetal heart monitoring with anti-Ro in pregnancy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
