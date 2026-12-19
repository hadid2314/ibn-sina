import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Rheumatoid arthritis. Fast-pass teaching draft, not clinically reviewed.
 * Investigation and management come from general UK teaching and are flagged as not checked against guidance.
 */
export const rheumatoidArthritis: TopicPage = {
  slug: "rheumatoid-arthritis",
  vignette: {
    text:
      "A 42-year-old woman has had painful, swollen knuckles and wrists in both hands for three months. Her hands are stiff for over an hour each morning and she struggles to open jars. She feels tired. On examination the metacarpophalangeal joints feel boggy and squeezing across them is painful.",
    question: "Why are the small joints of both hands swollen and stiff in the morning, and why does it matter to act early?",
    reveal:
      "Rheumatoid arthritis. An autoimmune inflammation of the joint lining (synovium) grows into a destructive tissue that erodes cartilage and bone. Inflammation builds up overnight, so stiffness is worst on waking. Joint damage starts within months, so early referral to rheumatology and early disease-modifying treatment (usually methotrexate) protect the joints.",
  },
  summary: {
    beginner:
      "Rheumatoid arthritis is a long-term condition where the immune system attacks the lining of the joints. The small joints of both hands and feet become painful, swollen and stiff, worst in the morning. Without treatment the joints are slowly damaged. Medicines that calm the immune system started early can stop the damage.",
    student:
      "Rheumatoid arthritis (RA): chronic, symmetrical, inflammatory polyarthritis of small joints (metacarpophalangeal (MCP), proximal interphalangeal (PIP), wrists, metatarsophalangeal (MTP)) with morning stiffness over 30 minutes. Rheumatoid factor (RF) and anti-cyclic citrullinated peptide antibody (anti-CCP, more specific) support diagnosis; raised C-reactive protein (CRP) and erythrocyte sedimentation rate (ESR). Refer urgently to rheumatology for persistent synovitis. Start a conventional disease-modifying antirheumatic drug (DMARD), usually methotrexate, with short-term glucocorticoid bridging, and treat to target; biologic or targeted synthetic DMARDs if disease stays active.",
    advanced:
      "Autoimmunity to citrullinated proteins can precede symptoms by years, and smoking and shared-epitope HLA-DRB1 alleles act together. The disease is heterogeneous: seronegative RA overlaps with other inflammatory arthritides, and disease activity scores built on joint counts and acute phase reactants can mislead when pain is driven by central sensitisation or coexisting fibromyalgia.",
  },
  normal: {
    beginner: "A joint is lined by a thin, smooth layer that makes slippery fluid so the joint moves freely.",
    student:
      "The synovium is a thin membrane a few cells thick that produces hyaluronan-rich synovial fluid to lubricate and nourish avascular articular cartilage. Immune tolerance normally prevents responses to self proteins.",
    advanced: "Synovial fibroblasts and macrophages maintain the lining; failure of regulatory T cell control and B cell tolerance allows autoreactive clones to expand.",
  },
  keyPoints: [
    "Symmetrical small-joint polyarthritis with morning stiffness over 30 minutes: think RA.",
    "Anti-CCP is more specific than rheumatoid factor; both can be negative.",
    "Persistent synovitis: refer urgently to rheumatology, even if blood tests are normal.",
    "Early methotrexate-based DMARD treatment, treat to target, limits erosions.",
    "RA raises cardiovascular risk; methotrexate needs blood monitoring and contraception advice.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Genetic risk, female sex and smoking",
      why: {
        beginner: "Some people inherit a tendency, and smoking adds to it. It is more common in women.",
        student: "HLA-DRB1 shared epitope alleles; smoking promotes citrullination of proteins in the lung; female predominance.",
      },
      claims: ["MSK-RA-010"],
    },
    {
      id: "autoimmune",
      kind: "process",
      label: "Loss of tolerance to citrullinated proteins",
      from: [{ id: "risk", verb: "allows", type: "causes" }],
      why: {
        beginner: "The immune system starts to treat some of the body's own proteins as foreign.",
        student: "T cells help B cells make anti-CCP and rheumatoid factor; this can be present years before joint symptoms.",
      },
      claims: ["MSK-RA-010"],
    },
    {
      id: "synovitis",
      kind: "process",
      label: "Synovitis with cytokine release",
      from: [{ id: "autoimmune", verb: "drives", type: "causes" }],
      predict: "If the joint lining is inflamed and thickened, what would you feel when you examine the joint?",
      why: {
        beginner: "The joint lining becomes swollen and inflamed and fills the joint with fluid.",
        student: "Macrophages and fibroblasts release TNF-alpha, IL-6 and IL-1; the synovium thickens and effusion forms, giving boggy swelling.",
      },
      claims: ["MSK-RA-010"],
    },
    {
      id: "stiffness",
      kind: "symptom",
      label: "Symmetrical painful swollen small joints, morning stiffness",
      from: [{ id: "synovitis", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Hands and feet on both sides hurt and swell, and are stiff for a long time after waking.",
        student: "MCP, PIP, wrist and MTP joints; inflammatory fluid builds overnight, so stiffness lasts over 30 minutes and eases with use.",
      },
      claims: ["MSK-RA-001"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Raised CRP and ESR, positive RF or anti-CCP",
      from: [{ id: "synovitis", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Blood tests show inflammation and often the antibodies.",
        student: "IL-6 drives the acute phase response; normocytic anaemia of chronic disease is common. Seronegative RA exists.",
      },
      claims: ["MSK-RA-001"],
    },
    {
      id: "pannus",
      kind: "process",
      label: "Pannus erodes cartilage and bone",
      from: [{ id: "synovitis", verb: "grows into", type: "causes" }],
      why: {
        beginner: "The inflamed lining grows over the joint surface and eats into it.",
        student: "Invasive synovial tissue and osteoclast activation (RANKL) cause marginal erosions and periarticular osteopenia, visible on X-ray or earlier on ultrasound.",
      },
      claims: ["MSK-RA-010"],
    },
    {
      id: "deformity",
      kind: "complication",
      label: "Joint deformity and disability",
      from: [{ id: "pannus", verb: "if untreated leads to", type: "causes" }],
      why: {
        beginner: "Damaged joints and loose tendons bend fingers out of shape.",
        student: "Ulnar deviation, swan-neck and boutonniere deformities, tendon rupture, and atlantoaxial subluxation in the cervical spine.",
      },
      claims: ["MSK-RA-010"],
    },
    {
      id: "systemic",
      kind: "complication",
      label: "Extra-articular and cardiovascular disease",
      from: [{ id: "synovitis", verb: "systemic inflammation causes", type: "risk" }],
      why: {
        beginner: "The inflammation affects the whole body, including the heart, lungs, eyes and skin.",
        student: "Rheumatoid nodules, interstitial lung disease, pleural effusion, scleritis, secondary Sjogren syndrome, vasculitis, Felty syndrome, accelerated atherosclerosis.",
      },
      claims: ["MSK-RA-010"],
    },
  ],
  mindMap: [
    { label: "Joints", items: ["MCP", "PIP", "Wrist", "MTP", "Cervical spine", "DIP spared"] },
    { label: "Tests", items: ["CRP and ESR", "Rheumatoid factor", "Anti-CCP", "FBC", "Hand and foot X-ray", "Ultrasound"] },
    { label: "Treatment", items: ["Methotrexate", "Sulfasalazine", "Leflunomide", "Hydroxychloroquine", "Short-term glucocorticoid", "Biologics"] },
    { label: "Extra-articular", items: ["Nodules", "Lung fibrosis", "Scleritis", "Sjogren syndrome", "Vasculitis", "Cardiovascular disease"] },
    { label: "Differentials", items: ["Psoriatic arthritis", "Viral arthritis", "Lupus", "Gout", "Osteoarthritis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painful, swollen small joints of the hands and feet on both sides", node: "stiffness", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"], claims: ["MSK-RA-001"] },
      { text: "Morning stiffness lasting more than 30 minutes, easing with use", node: "stiffness", claims: ["MSK-RA-001"] },
      { text: "Tiredness, low mood and weight loss", node: "systemic", presents: ["fatigue", "weight-loss"] },
      { text: "Neck pain with tingling in the hands: think cervical instability", node: "deformity", presents: ["neck-pain-stiffness"] },
    ],
    signs: [
      { text: "Boggy synovial swelling; tenderness on squeezing across the MCP or MTP joints", node: "synovitis" },
      { text: "Ulnar deviation, swan-neck and boutonniere deformity in established disease", node: "deformity", presents: ["musculoskeletal-deformities"] },
      { text: "Rheumatoid nodules over the elbows", node: "systemic", presents: ["subcutaneous-lump"] },
    ],
    labs: [
      { text: "Raised CRP and ESR; normocytic anaemia", node: "bloods", presents: ["anaemia-presentation"] },
      { text: "Rheumatoid factor and anti-CCP positive in most", node: "bloods" },
      { text: "X-ray: soft tissue swelling, periarticular osteopenia, marginal erosions, joint space narrowing", node: "pannus" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination of joints, CRP, ESR, FBC",
        shows: {
          beginner: "Finding swollen joints is the key step; blood tests show inflammation.",
          student: "Persistent synovitis on examination drives referral; normal inflammatory markers do not exclude RA.",
        },
        node: "synovitis",
        claims: ["MSK-RA-001", "MSK-RA-020"],
      },
      { test: "Rheumatoid factor, then anti-CCP if it is negative", shows: "Anti-CCP is more specific; anti-CCP or erosions mean a higher risk of radiological progression. Both may be negative, and tests must not delay referral.", node: "bloods", claims: ["MSK-RA-001", "MSK-RA-020"] },
    ],
    confirmatory: [
      { test: "X-ray of hands and feet in suspected RA with persistent synovitis; ultrasound of joints", shows: "Baseline erosions and joint space; ultrasound detects synovitis and early erosions not yet visible on X-ray.", node: "pannus", claims: ["MSK-RA-001", "MSK-RA-020"] },
    ],
    definitive: [
      { test: "Rheumatology assessment and disease activity score (DAS28)", shows: "Diagnosis made clinically; DAS28 combines joint counts, ESR or CRP and patient global score; CRP and DAS28 are measured monthly until the target is reached, and a functional baseline (such as the HAQ) is recorded.", node: "synovitis", claims: ["MSK-RA-001", "MSK-RA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Refer any suspected persistent synovitis; refer urgently, even with normal inflammatory markers and negative antibodies, if small joints of the hands or feet or more than one joint are affected, or symptoms have lasted 3 months or more before seeking help", claims: ["MSK-RA-001"] },
      { action: "For pain or stiffness, consider an oral NSAID at the lowest dose for the shortest time, with a PPI", claims: ["MSK-RA-001", "MSK-RA-020"] },
    ],
    firstLine: [
      { action: "Conventional DMARD monotherapy with oral methotrexate, leflunomide or sulfasalazine, ideally within 3 months of persistent symptoms, escalating the dose as tolerated; hydroxychloroquine is an alternative for mild or palindromic disease", claims: ["MSK-RA-001"] },
      { action: "Consider a short-term glucocorticoid (oral, intramuscular or intra-articular) to bridge a new DMARD, and offer short courses for flares; long-term steroids only after all other options, including biologics, have been offered", claims: ["MSK-RA-001"] },
      { action: "Methotrexate safety: weekly dosing, folic acid on another day, baseline and regular FBC, liver and renal tests, avoid in pregnancy and advise contraception", claims: ["MSK-RA-020"] },
    ],
    definitive: [
      { action: "Treat to target: remission, or low disease activity if remission is not possible (consider remission as the target with anti-CCP or erosions); step up to combination conventional DMARDs if the target is missed despite dose escalation", claims: ["MSK-RA-001"] },
      { action: "Physiotherapy, occupational therapy, cardiovascular risk assessment and vaccination advice", claims: ["MSK-RA-001", "MSK-RA-020"] },
    ],
    escalation: [
      { action: "Moderate (DAS28 3.2 to 5.1) or severe (above 5.1) disease despite combination conventional DMARDs: a biologic or JAK inhibitor under NICE technology appraisals, usually with methotrexate; rituximab with methotrexate after at least one TNF inhibitor; screen for tuberculosis and hepatitis first", claims: ["MSK-RA-001", "MSK-RA-020"] },
      { action: "Surgery for damaged joints or tendon rupture; urgent imaging and referral for neck pain with neurological signs", claims: ["MSK-RA-020"] },
    ],
  },
  reasoning: [
    { answer: "A thin synovium lubricates the joint, and immune tolerance keeps the body from attacking itself." },
    { answer: "Autoimmunity to citrullinated proteins drives cytokine-rich synovitis." },
    { answer: "Thickened synovium (pannus) erodes cartilage and bone; systemic inflammation affects lungs, eyes, vessels and heart." },
    { answer: "Symmetrical small-joint pain and swelling with prolonged morning stiffness and fatigue." },
    { answer: "Psoriatic arthritis, viral (parvovirus) arthritis, lupus, polyarticular gout, hand osteoarthritis, polymyalgia rheumatica." },
    { answer: "Neck pain with neurological signs (atlantoaxial subluxation), a single hot joint (septic arthritis), and fever or mouth ulcers on methotrexate (marrow suppression)." },
    { answer: "Suppress inflammation early with DMARDs to prevent erosions, bridge with glucocorticoid, and treat to target." },
    { answer: "Disease activity, pregnancy plans, lung or liver disease, infection risk and response to treatment change the drug chosen." },
  ],
  twist: {
    change: "The same woman, now stable on methotrexate, develops a sore throat, mouth ulcers and a temperature.",
    consequence: "This may be methotrexate-induced neutropenia: check an urgent FBC, withhold methotrexate and seek specialist advice rather than simply treating a viral sore throat.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how inflammation of the synovium leads to bone erosions in rheumatoid arthritis.",
      prompt: "Which tissue grows, and which cells remove bone?",
      keyPoints: ["Cytokines (TNF, IL-6) from synovial cells", "Synovium thickens into pannus", "Pannus invades cartilage at the joint margin", "RANKL activates osteoclasts causing erosions"],
      model: "Autoimmune activation makes synovial macrophages and fibroblasts release TNF-alpha, IL-6 and IL-1. The synovium proliferates into invasive pannus, which spreads over cartilage at the joint margins where bone is not covered by cartilage. RANKL drives osteoclasts to resorb bone, producing marginal erosions.",
      rule: "Synovitis becomes pannus; pannus makes erosions.",
    },
    q2: {
      kind: "recognition",
      stem: "A 50-year-old woman has 4 months of symmetrical swelling of her MCP and PIP joints, sparing the DIP joints, with 90 minutes of morning stiffness.",
      prompt: "What is the likely diagnosis and the next step?",
      keyPoints: ["Symmetrical small-joint polyarthritis", "DIP sparing", "Prolonged morning stiffness", "Urgent rheumatology referral"],
      model: "Rheumatoid arthritis: refer urgently to rheumatology, with CRP, ESR, RF and anti-CCP, without waiting for results to delay referral.",
      answerLabel: "Rheumatoid arthritis",
      rule: "Persistent synovitis: refer urgently.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman with suspected RA has a negative rheumatoid factor.",
      lead: "Which blood test is most specific for RA?",
      options: [
        { text: "Anti-cyclic citrullinated peptide antibody", why: "Correct. High specificity and predicts erosive disease." },
        { text: "Antinuclear antibody", why: "Sensitive for lupus, not specific for RA.", errorType: "discrimination" },
        { text: "ESR", why: "Shows inflammation of any cause.", errorType: "knowledge" },
        { text: "HLA-B27", why: "Associated with spondyloarthropathies.", errorType: "discrimination" },
        { text: "Serum urate", why: "Used for gout and not diagnostic even there.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Rheumatoid factor is found in other diseases and healthy older people; anti-CCP is more specific.",
      rule: "Anti-CCP for specificity.",
    },
    q4: {
      kind: "management",
      stem: "A newly diagnosed woman with active RA has no contraindications to any medicine and is not planning pregnancy.",
      lead: "What is the usual first-line disease-modifying treatment?",
      options: [
        { text: "Methotrexate, with short-term glucocorticoid bridging", why: "Correct. Standard UK teaching." },
        { text: "An anti-TNF biologic", why: "Used after conventional DMARDs fail.", errorType: "sequencing" },
        { text: "Long-term oral prednisolone alone", why: "Bridging only; long-term steroid harms and does not replace a DMARD.", errorType: "application" },
        { text: "Regular NSAID alone", why: "Relieves symptoms but does not stop erosions.", errorType: "mechanism" },
        { text: "Allopurinol", why: "A gout treatment.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Early conventional DMARD, usually methotrexate, with a short glucocorticoid bridge, then treat to target.",
      rule: "Methotrexate first, steroid as a bridge.",
    },
    q5: {
      kind: "discrimination",
      stem: "A woman on methotrexate for RA develops a dry cough and increasing breathlessness over 2 weeks.",
      lead: "Which is most important to consider?",
      options: [
        { text: "Methotrexate pneumonitis", why: "Correct. Stop the drug and assess urgently." },
        { text: "Hay fever", why: "Does not cause progressive breathlessness.", errorType: "reading" },
        { text: "Rheumatoid nodule in the lung only", why: "Usually asymptomatic.", errorType: "discrimination" },
        { text: "Asthma from folic acid", why: "Not a recognised effect.", errorType: "knowledge" },
        { text: "Normal side effect needing no action", why: "New breathlessness on methotrexate needs urgent review.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Pneumonitis is a recognised, potentially serious methotrexate reaction; rheumatoid interstitial lung disease and infection are other causes.",
      rule: "New cough on methotrexate: think pneumonitis.",
      safetyCritical: true,
    },
  },
  levels: {
    "Genetic risk, female sex and smoking": { beginner: "Genes, being female and smoking" },
    "Loss of tolerance to citrullinated proteins": { beginner: "The immune system attacks the body's proteins" },
    "Synovitis with cytokine release": { beginner: "The joint lining becomes inflamed" },
    "Symmetrical painful swollen small joints, morning stiffness": { beginner: "Sore swollen hands, stiff in the morning" },
    "Raised CRP and ESR, positive RF or anti-CCP": { beginner: "Blood tests show inflammation and antibodies" },
    "Pannus erodes cartilage and bone": { beginner: "The lining eats into the joint" },
    "Joint deformity and disability": { beginner: "Joints bend out of shape" },
    "Extra-articular and cardiovascular disease": { beginner: "Other organs and the heart are affected" },
  },
  enquiry: {
    opening: "Antibodies against citrullinated proteins can appear in the blood years before any joint swells.",
    questions: [
      {
        question: "If the autoimmunity starts so early, why do the joints become inflamed only years later?",
        status: "debated",
        answer: {
          beginner: "Something seems to be needed as a second hit before the joints are targeted, but no one is sure what.",
          student: "The immune response may begin at mucosal sites such as the lung or gums, then spread and mature (more antibody types, higher levels) before a trigger shifts it into the joint.",
          advanced: "Proposed second hits include epitope spreading, immune complex formation, changes in antibody glycosylation, and local factors in the synovium; whether treating at-risk antibody-positive people prevents RA is being studied with mixed results.",
        },
        discriminate: "Following antibody-positive people without arthritis and seeing which changes precede joint inflammation would show which step is necessary.",
        limits: "Seronegative RA may arise by other pathways, and most at-risk cohorts are small.",
        claims: ["MSK-RA-010"],
      },
    ],
  },
  sources: [S.ng100, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-RA-001", text: "RA typically presents as symmetrical polyarthritis of the MCP, PIP, wrist and MTP joints with morning stiffness over 30 minutes; CRP and ESR are often raised; rheumatoid factor and anti-CCP are positive in most, anti-CCP being more specific.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-RA-010", text: "Genetic (HLA-DRB1) and smoking risk, citrullination and anti-CCP formation, cytokine-driven synovitis, pannus and osteoclast-mediated erosion, joint deformities, atlantoaxial subluxation, extra-articular features and cardiovascular risk, the preclinical antibody phase. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-RA-001", text: "Referral and urgent referral criteria for persistent synovitis; rheumatoid factor then anti-CCP; X-ray of hands and feet; HAQ baseline; treat to target with monthly CRP and DAS28; first-line methotrexate, leflunomide or sulfasalazine within 3 months, hydroxychloroquine for mild or palindromic disease; glucocorticoid bridging and flares; step-up combinations; biologic and targeted synthetic DMARD thresholds by DAS28; NSAID with PPI; multidisciplinary, physiotherapy, occupational therapy and podiatry access.", source: "nice-ng100", locator: "Recommendations 1.1.1 to 1.1.6, 1.2.1 to 1.2.3, 1.4.1 to 1.4.3, 1.5.2 to 1.5.4, 1.5.9, 1.5.10, 1.6.1, 1.6.2, 1.7.1, 1.8.1, 1.8.2, 1.8.5", review: "unreviewed" },
    { id: "MSK-RA-020", text: "CRP and ESR at presentation; joint ultrasound; methotrexate safety (weekly dosing, folic acid, blood monitoring, pregnancy); cardiovascular risk and vaccination; tuberculosis and hepatitis screening before biologics; surgery and cervical spine red flags. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
