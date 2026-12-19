import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Polymyositis and dermatomyositis (idiopathic inflammatory myopathies). Teaching draft, not clinically reviewed.
 * No UK guideline was read for this page: investigation and management are general UK teaching and flagged unchecked.
 */
export const polymyositisAndDermatomyositis: TopicPage = {
  slug: "polymyositis-and-dermatomyositis",
  vignette: {
    text:
      "A 58-year-old woman has found it harder and harder over two months to climb stairs, get up from a low chair and lift shopping into a high cupboard. Her muscles are not particularly painful. She has a purplish rash on her upper eyelids with some puffiness, and raised red scaly patches over the knuckles. Her sensation and reflexes are normal. Her creatine kinase is many times the upper limit of normal.",
    question: "Why are the shoulder and hip muscles weak while sensation is normal, and why does the rash matter beyond the skin?",
    reveal:
      "Dermatomyositis. Immune attack on small vessels in muscle and skin causes symmetrical proximal muscle weakness with a raised creatine kinase, a heliotrope rash and Gottron papules. In adults it is associated with an underlying cancer, so she needs screening for malignancy as well as tests for lung and swallowing involvement before starting corticosteroids and a steroid-sparing agent.",
  },
  summary: {
    beginner:
      "Polymyositis and dermatomyositis are conditions in which the immune system inflames the muscles, making the big muscles around the shoulders and hips weak. Getting up from a chair or brushing hair becomes hard. In dermatomyositis there is also a rash on the eyelids and knuckles. In adults dermatomyositis can be a sign of a hidden cancer. Steroids and other medicines calm the inflammation.",
    student:
      "Idiopathic inflammatory myopathies cause subacute symmetrical proximal muscle weakness with raised creatine kinase (CK). Dermatomyositis adds a heliotrope rash (violaceous eyelids with oedema), Gottron papules over the knuckles, a shawl or V-sign rash, and ragged nailfold capillaries; it is associated with malignancy (for example lung, ovarian, breast, gastrointestinal) in adults, especially older adults. Polymyositis lacks the rash and is now a diagnosis of exclusion. Extramuscular features: interstitial lung disease (ILD), dysphagia from pharyngeal muscle weakness, myocarditis, arthralgia, Raynaud. Antibodies: anti-Jo-1 (antisynthetase syndrome: ILD, arthritis, mechanic's hands), anti-Mi-2 (classic dermatomyositis), anti-TIF1-gamma (cancer-associated), anti-MDA5 (rapidly progressive ILD). Investigations: CK, myositis antibodies, electromyography (EMG), MRI of muscle, muscle biopsy, and screening for cancer and lung disease. Treatment: corticosteroids plus a steroid-sparing agent (methotrexate, azathioprine, mycophenolate), intravenous immunoglobulin or rituximab for refractory disease, with physiotherapy.",
    advanced:
      "Pathology differs: in dermatomyositis complement attacks endomysial capillaries, producing perifascicular atrophy and a type I interferon signature; in polymyositis cytotoxic CD8 T cells invade non-necrotic fibres expressing MHC class I. Many cases once called polymyositis are now reclassified as inclusion body myositis (asymmetric, finger flexor and quadriceps weakness, steroid-resistant) or immune-mediated necrotising myopathy (very high CK, anti-HMGCR after statins or anti-SRP), which is why the label is used sparingly.",
  },
  normal: {
    beginner: "Muscles around the shoulders and hips do the heavy lifting of standing, climbing and reaching up. They are fed by tiny blood vessels and kept safe from the immune system.",
    student:
      "Skeletal muscle fibres express little MHC class I and are supplied by a dense capillary network. Creatine kinase stays inside intact fibres; serum levels rise when the membrane is damaged.",
    advanced: "Proximal muscles are large, with many fibres per motor unit; diffuse fibre loss shows first as difficulty with tasks needing them, such as rising from a squat.",
  },
  keyPoints: [
    "Symmetrical proximal weakness with raised CK, normal sensation and reflexes: think inflammatory myositis.",
    "Heliotrope rash and Gottron papules: dermatomyositis.",
    "Adult dermatomyositis: screen for cancer.",
    "Anti-Jo-1: antisynthetase syndrome with interstitial lung disease.",
    "Dysphagia and breathlessness are red flags.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Genetic risk, malignancy, drugs or infection",
      why: {
        beginner: "Genes and triggers such as a hidden cancer may start the immune attack.",
        student: "HLA associations; tumour antigens shared with regenerating muscle may break tolerance in cancer-associated myositis; statins can trigger necrotising myopathy.",
      },
      claims: ["MSK-MYO-010"],
    },
    {
      id: "immune",
      kind: "process",
      label: "Immune attack on muscle and its vessels",
      from: [{ id: "risk", verb: "starts", type: "causes" }],
      why: {
        beginner: "The immune system turns on the muscles.",
        student: "Dermatomyositis: complement-mediated capillary injury with perifascicular atrophy. Polymyositis: CD8 T cells invading fibres that express MHC class I.",
      },
      claims: ["MSK-MYO-010"],
    },
    {
      id: "fibre",
      kind: "process",
      label: "Muscle fibre inflammation and necrosis",
      from: [{ id: "immune", verb: "causes", type: "causes" }],
      predict: "If muscle cell membranes break down, which enzyme would you expect to rise in the blood?",
      why: {
        beginner: "Muscle cells are damaged and some die.",
        student: "Fibre necrosis and regeneration; MRI shows oedema, EMG shows a myopathic pattern.",
      },
      claims: ["MSK-MYO-010"],
    },
    {
      id: "weakness",
      kind: "symptom",
      label: "Symmetrical proximal muscle weakness",
      from: [{ id: "fibre", verb: "presents as", type: "causes" }],
      why: {
        beginner: "Hard to climb stairs, get up from a chair or lift arms above the head.",
        student: "Subacute, symmetrical, proximal; neck flexors often weak; sensation and reflexes preserved; myalgia mild or absent.",
      },
      claims: ["MSK-MYO-010"],
    },
    {
      id: "ck",
      kind: "lab",
      label: "Raised creatine kinase and myositis antibodies",
      from: [{ id: "fibre", verb: "is shown by", type: "reveals" }],
      why: "CK, aldolase, ALT and AST leak from damaged fibres; myositis-specific antibodies define clinical subgroups.",
      claims: ["MSK-MYO-010", "MSK-MYO-020"],
    },
    {
      id: "skin",
      kind: "sign",
      label: "Heliotrope rash, Gottron papules, shawl sign",
      from: [{ id: "immune", verb: "in skin vessels causes", type: "causes" }],
      why: {
        beginner: "A purplish rash on the eyelids and red scaly bumps over the knuckles.",
        student: "Photosensitive; also V-sign and shawl rash, mechanic's hands, dilated nailfold capillaries; skin disease can occur without weakness (amyopathic dermatomyositis).",
      },
      claims: ["MSK-MYO-010"],
    },
    {
      id: "lungswallow",
      kind: "complication",
      label: "Interstitial lung disease, dysphagia, myocarditis",
      from: [{ id: "immune", verb: "beyond limb muscle causes", type: "risk" }],
      why: "ILD (especially anti-Jo-1 and anti-MDA5), pharyngeal weakness causing aspiration, respiratory muscle weakness, and myocarditis with arrhythmia.",
      claims: ["MSK-MYO-010"],
    },
    {
      id: "cancer",
      kind: "complication",
      label: "Associated malignancy",
      from: [{ id: "risk", verb: "may present as", type: "risk" }],
      why: {
        beginner: "In adults the rash and weakness can be the first sign of a cancer elsewhere.",
        student: "Strongest in adult dermatomyositis, especially with anti-TIF1-gamma; risk is highest around the time of diagnosis.",
      },
      claims: ["MSK-MYO-010", "MSK-MYO-020"],
    },
  ],
  mindMap: [
    { label: "Muscle", items: ["Proximal weakness", "Neck flexor weakness", "Raised CK", "Myopathic EMG", "Muscle oedema on MRI"] },
    { label: "Skin (dermatomyositis)", items: ["Heliotrope rash", "Gottron papules", "Shawl and V-sign", "Mechanic's hands", "Nailfold changes"] },
    { label: "Beyond muscle", items: ["Interstitial lung disease", "Dysphagia", "Myocarditis", "Arthritis", "Raynaud"] },
    { label: "Antibodies", items: ["Anti-Jo-1", "Anti-Mi-2", "Anti-TIF1-gamma", "Anti-MDA5", "Anti-HMGCR, anti-SRP"] },
    { label: "Treatment", items: ["Corticosteroids", "Methotrexate", "Azathioprine", "Mycophenolate", "IVIG", "Rituximab", "Physiotherapy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Difficulty climbing stairs, rising from a chair or reaching up", node: "weakness", presents: ["neuromuscular-weakness", "limb-weakness"], claims: ["MSK-MYO-010"] },
      { text: "Mild aching muscles", node: "fibre", presents: ["muscle-pain-myalgia"] },
      { text: "Rash on eyelids, face, upper chest or knuckles", node: "skin", presents: ["skin-rash-acute-and-chronic", "facial-periorbital-swelling"] },
      { text: "Choking or difficulty swallowing", node: "lungswallow", presents: ["swallowing-problems"] },
      { text: "Breathlessness and dry cough", node: "lungswallow", presents: ["breathlessness", "cough"] },
      { text: "Weight loss or other features of an underlying cancer", node: "cancer", presents: ["weight-loss"] },
    ],
    signs: [
      { text: "Symmetrical proximal weakness with normal sensation and reflexes", node: "weakness" },
      { text: "Heliotrope rash, Gottron papules, dilated nailfold capillaries", node: "skin" },
      { text: "Fine basal crackles", node: "lungswallow" },
    ],
    labs: [
      { text: "Raised CK (often markedly), raised ALT and AST", node: "ck" },
      { text: "Myositis-specific antibodies such as anti-Jo-1", node: "ck" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "CK, renal and liver function, thyroid function, ESR and CRP, ANA and myositis antibodies, ECG",
        shows: {
          beginner: "Blood tests show muscle damage and look for the antibodies and other causes of weakness.",
          student: "Raised CK supports myositis; thyroid function excludes hypothyroid myopathy; ECG and troponin look for cardiac involvement. Raised ALT may be muscle, not liver.",
        },
        node: "ck",
        claims: ["MSK-MYO-002", "MSK-MYO-020"],
      },
    ],
    confirmatory: [
      { test: "MRI of muscles and EMG", shows: "MRI shows muscle oedema and guides biopsy; EMG shows a myopathic pattern with spontaneous activity.", node: "fibre", claims: ["MSK-MYO-020"] },
      { test: "Muscle (or skin) biopsy", shows: "Perifascicular atrophy and perivascular inflammation in dermatomyositis; endomysial CD8 T cells in polymyositis; excludes mimics such as inclusion body myositis.", node: "immune", claims: ["MSK-MYO-020"] },
    ],
    definitive: [
      { test: "Malignancy screen (examination, CT of chest, abdomen and pelvis, and age and sex-appropriate tests) and lung assessment (pulmonary function, HRCT), swallowing assessment", shows: "Detects associated cancer, ILD and aspiration risk, which change prognosis and treatment.", node: "cancer", claims: ["MSK-MYO-002", "MSK-MYO-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Dysphagia, respiratory muscle weakness, rapidly progressive ILD or myocarditis: admit; swallow assessment, monitor respiratory function, high-dose (often intravenous) corticosteroids and specialist immunosuppression", claims: ["MSK-MYO-001", "MSK-MYO-020"] },
    ],
    firstLine: [
      { action: "Corticosteroids to induce remission, with bone protection and monitoring for steroid side effects", claims: ["MSK-MYO-002"] },
      { action: "Physiotherapy to maintain strength and function; sun protection for skin disease", claims: ["MSK-MYO-002", "MSK-MYO-020"] },
    ],
    definitive: [
      { action: "Early steroid-sparing agent: methotrexate, azathioprine or mycophenolate (mycophenolate often favoured with ILD); hydroxychloroquine for skin disease", claims: ["MSK-MYO-002", "MSK-MYO-020"] },
      { action: "Treat any associated cancer, which may improve the myositis", claims: ["MSK-MYO-020"] },
    ],
    escalation: [
      { action: "Refractory disease: intravenous immunoglobulin, rituximab or cyclophosphamide under specialist care; reconsider the diagnosis (inclusion body myositis, necrotising myopathy, steroid myopathy)", claims: ["MSK-MYO-002", "MSK-MYO-020"] },
    ],
  },
  reasoning: [
    { answer: "Proximal muscles power standing and reaching; intact fibres keep CK inside the cell." },
    { answer: "Autoimmune attack on muscle capillaries (dermatomyositis) or fibres (polymyositis) causes inflammation and necrosis." },
    { answer: "Fibre loss weakens proximal muscles and releases CK; the same process can affect skin, lung, pharynx and heart." },
    { answer: "Subacute symmetrical proximal weakness, raised CK, with a heliotrope rash and Gottron papules in dermatomyositis." },
    { answer: "Polymyalgia rheumatica, hypothyroidism, statin myopathy, steroid myopathy, inclusion body myositis, muscular dystrophy, myasthenia gravis, Lambert-Eaton syndrome." },
    { answer: "Dysphagia, breathlessness, rapidly progressive ILD, chest pain or arrhythmia, and features of an underlying cancer." },
    { answer: "Steroids to switch off inflammation quickly, a steroid-sparing agent early, rehabilitation, and screening for cancer and lung disease." },
    { answer: "Malignancy, ILD subtype, poor response (wrong diagnosis or steroid myopathy) and swallowing failure change the plan." },
  ],
  twist: {
    change: "Eight weeks into high-dose prednisolone her CK has normalised, but she says her thighs are weaker than ever.",
    consequence: "A normal CK with worsening proximal weakness on long-term steroids suggests steroid myopathy rather than active myositis. The steroid dose is reduced with a steroid-sparing agent in place, and MRI can help distinguish ongoing inflammation from steroid-related weakness.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why inflammatory myositis causes proximal weakness with a raised creatine kinase but normal sensation.",
      prompt: "Where is the damage?",
      keyPoints: ["Damage is in muscle fibres, not nerves", "Proximal muscles most affected", "Damaged membranes leak CK", "Sensory pathways and reflex arcs are intact"],
      model: "Immune attack damages the muscle fibres themselves, so the large proximal muscles weaken and their damaged membranes leak CK into the blood. Nerves are spared, so sensation is normal and reflexes are preserved until weakness is severe.",
      rule: "Muscle disease: proximal weakness, high CK, normal sensation.",
    },
    q2: {
      kind: "recognition",
      stem: "A 62-year-old man has a violet rash on his upper eyelids, scaly papules over his knuckles and difficulty rising from a chair.",
      prompt: "What is the diagnosis and what must you look for?",
      keyPoints: ["Heliotrope rash", "Gottron papules", "Proximal weakness", "Dermatomyositis: screen for malignancy"],
      model: "Dermatomyositis. In an older adult it is associated with an underlying cancer, so he needs a malignancy screen alongside CK, antibodies and lung assessment.",
      answerLabel: "Dermatomyositis",
      rule: "Adult dermatomyositis: look for cancer.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman with proximal weakness and a raised CK also has arthritis, cracked skin on the sides of her fingers and a dry cough.",
      lead: "Which antibody is most likely?",
      options: [
        { text: "Anti-Jo-1", why: "Correct. Antisynthetase syndrome: myositis, ILD, arthritis, mechanic's hands, Raynaud." },
        { text: "Anti-Mi-2", why: "Classic dermatomyositis with prominent skin disease and lower ILD risk.", errorType: "discrimination" },
        { text: "Anti-TIF1-gamma", why: "Linked to cancer-associated dermatomyositis.", errorType: "discrimination" },
        { text: "Anti-acetylcholine receptor", why: "Myasthenia gravis; CK is normal.", errorType: "knowledge" },
        { text: "Anti-centromere", why: "Limited systemic sclerosis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Anti-Jo-1 is the commonest antisynthetase antibody and predicts interstitial lung disease.",
      rule: "Jo-1: lungs, joints, mechanic's hands.",
    },
    q4: {
      kind: "management",
      stem: "A man with newly confirmed polymyositis has no dysphagia or lung disease.",
      lead: "What is the most appropriate initial treatment?",
      options: [
        { text: "Corticosteroids with an early steroid-sparing agent such as methotrexate or azathioprine", why: "Correct. Standard induction with planned steroid reduction." },
        { text: "NSAIDs alone", why: "Do not control immune-mediated muscle inflammation.", errorType: "knowledge" },
        { text: "Intravenous immunoglobulin first line for all", why: "Usually reserved for refractory or severe disease.", errorType: "sequencing" },
        { text: "Observation and repeat CK in three months", why: "Delays treatment and risks permanent weakness.", errorType: "application" },
        { text: "High-dose statin", why: "Statins can cause myopathy.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Steroids control inflammation quickly; a steroid-sparing agent allows tapering and limits steroid harm.",
      rule: "Steroids now, sparing agent early.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 70-year-old man has slowly progressive weakness of finger flexors and quadriceps, worse on the left, over several years. CK is mildly raised. Steroids did not help.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Inclusion body myositis", why: "Correct. Older men, asymmetric finger flexor and quadriceps weakness, slow course, steroid-resistant." },
        { text: "Polymyositis", why: "Symmetrical proximal weakness that usually responds to steroids.", errorType: "discrimination" },
        { text: "Polymyalgia rheumatica", why: "Pain and stiffness, not weakness; CK normal.", errorType: "discrimination" },
        { text: "Myasthenia gravis", why: "Fatigable weakness, often ocular; CK normal.", errorType: "knowledge" },
        { text: "Hypothyroid myopathy", why: "Symmetrical and responds to thyroxine.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Inclusion body myositis is a common mimic labelled polymyositis; biopsy shows rimmed vacuoles.",
      rule: "Finger flexors and quads, older man, no steroid response: IBM.",
    },
  },
  levels: {
    "Genetic risk, malignancy, drugs or infection": { beginner: "Genes, hidden cancer, some medicines" },
    "Immune attack on muscle and its vessels": { beginner: "Immune system attacks muscle" },
    "Muscle fibre inflammation and necrosis": { beginner: "Muscle cells are damaged" },
    "Symmetrical proximal muscle weakness": { beginner: "Weak shoulders and hips" },
    "Raised creatine kinase and myositis antibodies": { beginner: "Blood tests show muscle damage" },
    "Heliotrope rash, Gottron papules, shawl sign": { beginner: "Eyelid and knuckle rash" },
    "Interstitial lung disease, dysphagia, myocarditis": { beginner: "Lungs, swallowing and heart affected" },
    "Associated malignancy": { beginner: "A hidden cancer" },
  },
  enquiry: {
    opening: "In adults, dermatomyositis is sometimes the first clue to a cancer that has not yet caused any other symptoms.",
    questions: [
      {
        question: "Why is dermatomyositis linked to cancer?",
        status: "emerging",
        answer: {
          beginner: "The immune system may first attack the tumour and then, by mistake, attack muscle and skin that carry similar markers.",
          student: "Autoantigens such as TIF1-gamma are expressed in some tumours and in regenerating muscle; an anti-tumour immune response may cross-react, which fits the clustering of cancer around diagnosis and improvement after tumour removal.",
          advanced: "Mutations or loss of heterozygosity in TIF1-gamma genes in some patients' tumours support antigen-driven cross-reactivity, but the mechanism has been shown only for a subset of antibodies and cancers.",
        },
        discriminate: "Finding tumour mutations in the target antigen in most antibody-positive cancer cases, and none in cancer-free cases, would strengthen the model.",
        limits: "Studies are small, and cancer screening itself finds more tumours, which can inflate apparent associations.",
        claims: ["MSK-MYO-010"],
      },
    ],
  },
  sources: [S.bsrIim2022, S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-MYO-010", text: "Pathology of dermatomyositis (complement-mediated capillary injury, perifascicular atrophy, interferon signature) and polymyositis (CD8 T cells, MHC class I); clinical features including proximal weakness, heliotrope rash, Gottron papules, mechanic's hands; extramuscular features (ILD, dysphagia, myocarditis); antibody associations (anti-Jo-1, anti-Mi-2, anti-TIF1-gamma, anti-MDA5, anti-HMGCR, anti-SRP); cancer association; inclusion body myositis and necrotising myopathy as mimics; steroid myopathy. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-MYO-001", text: "NICE NG127: for adults with slowly progressive limb or neck weakness, or progressive slurred speech, refer for neuromuscular assessment; refer urgently if there is any swallowing impairment and immediately if there is breathlessness at rest or when lying flat.", source: "nice-ng127", locator: "Recommendations 1.7.5, 1.13.2", review: "unreviewed" },
    { id: "MSK-MYO-002", text: "BSR idiopathic inflammatory myopathy (adults and children): test for myositis autoantibodies; use high-dose glucocorticoids to induce remission, tapering by response (usually from about 6 weeks), with DMARDs to control inflammation and reduce steroid burden (in children, high-dose glucocorticoid with methotrexate first line). Consider IVIG for severe or refractory muscle or skin disease, and rituximab or cyclophosphamide for refractory disease (in England under NHS England rules with a specialist centre). Screen high-risk adults for ILD and assess lung function routinely in children; manage ILD with respiratory specialists. Assess bone health in adults regardless of steroid use. Consider cancer risk in all adults, screening especially with older age, male sex, dysphagia, skin necrosis, rapid onset, resistance to treatment, anti-TIF1-gamma or anti-NXP2, or no myositis-specific antibody. Exercise is safe and helps; specialist physiotherapy and occupational therapy. Juvenile disease is managed by paediatric specialists.", source: "bsr-iim-2022", locator: "Recommendations (treatment, ILD, bone health, children, autoantibodies, cancer)", review: "unreviewed" },
    { id: "MSK-MYO-020", text: "CK, thyroid function, inflammatory markers, ANA and myositis antibodies, ECG; MRI and EMG; muscle biopsy; malignancy screening with cross-sectional imaging; lung function, HRCT and swallow assessment; corticosteroids with bone protection plus early methotrexate, azathioprine or mycophenolate; physiotherapy; IVIG, rituximab or cyclophosphamide for refractory or severe disease; admission for dysphagia, respiratory weakness, rapidly progressive ILD or myocarditis. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
