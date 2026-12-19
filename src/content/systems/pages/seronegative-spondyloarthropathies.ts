import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Seronegative spondyloarthropathies: ankylosing spondylitis (axial spondyloarthritis), reactive arthritis,
 * enteropathic arthritis and psoriatic arthritis. Fast-pass teaching draft, not clinically reviewed.
 * Investigation and management come from general UK teaching and are flagged as not checked.
 */
export const seronegativeSpondyloarthropathies: TopicPage = {
  slug: "seronegative-spondyloarthropathies",
  vignette: {
    text:
      "A 26-year-old man has had low back pain for eight months. It wakes him in the second half of the night, he is stiff for over an hour each morning, and it improves when he goes for a run but not with rest. Last year he had a painful red eye that needed eye drops. Bending forward, his lower back barely changes shape.",
    question: "Why does this back pain improve with exercise rather than rest, and what links it to the eye?",
    reveal:
      "Axial spondyloarthritis (ankylosing spondylitis), one of the seronegative spondyloarthropathies. Inflammation at the sacroiliac joints and where ligaments attach to the spine (entheses) causes inflammatory back pain that loosens with movement. The same HLA-B27-linked immune process causes anterior uveitis. MRI of the sacroiliac joints and rheumatology referral are next; exercise and NSAIDs are first-line treatment.",
  },
  summary: {
    beginner:
      "The spondyloarthropathies are a family of related joint conditions. They often affect the spine and pelvis, the places where tendons attach to bone, and a few large joints in a lopsided way. They can come with eye inflammation, skin psoriasis or bowel inflammation. Blood tests for rheumatoid arthritis are negative, which is where the name 'seronegative' comes from.",
    student:
      "Seronegative spondyloarthropathies (SpA): rheumatoid factor negative, HLA-B27 associated inflammatory diseases sharing sacroiliitis and spinal inflammation, enthesitis (Achilles, plantar fascia), dactylitis, asymmetrical oligoarthritis of large lower-limb joints, and extra-articular features (anterior uveitis, psoriasis, inflammatory bowel disease (IBD)). Members: ankylosing spondylitis (AS) or axial SpA (young adult with inflammatory back pain: onset under 40, insidious, improves with exercise not rest, night pain, morning stiffness); reactive arthritis (after gastrointestinal or genitourinary infection, with urethritis and conjunctivitis); enteropathic arthritis (with Crohn disease or ulcerative colitis); psoriatic arthritis (DIP involvement, nail changes, dactylitis, arthritis mutilans). MRI of the sacroiliac joints detects early sacroiliitis. Treatment: exercise and physiotherapy, NSAIDs, conventional DMARDs for peripheral arthritis, biologics (anti-TNF, anti-IL-17) for persistent disease.",
    advanced:
      "HLA-B27 is present in most people with AS but in a much larger number of healthy people, so it supports rather than proves the diagnosis. Proposed mechanisms include HLA-B27 misfolding and an unfolded protein response, and the IL-23/IL-17 axis at mechanically stressed entheses; the gut-joint link is supported by subclinical bowel inflammation in many patients. Anti-IL-23 agents help psoriatic skin and peripheral joints but not axial disease, which suggests the pathways differ.",
  },
  normal: {
    beginner: "Tendons and ligaments attach to bone at small anchor points that take a lot of strain every day.",
    student:
      "The enthesis is the site where tendon, ligament or capsule inserts into bone, a fibrocartilaginous organ under high mechanical stress. The sacroiliac joints transmit load from the spine to the pelvis. Immune tolerance at the gut, skin and eye limits inflammation to real threats.",
    advanced: "Entheses contain resident IL-23 responsive lymphocytes; repeated micro-damage is normally repaired without inflammation.",
  },
  keyPoints: [
    "Inflammatory back pain: onset under 40, insidious, night pain, morning stiffness, better with exercise not rest.",
    "Enthesitis, dactylitis and asymmetrical large-joint oligoarthritis suggest SpA.",
    "Extra-articular: anterior uveitis, psoriasis, IBD, urethritis.",
    "MRI of the sacroiliac joints detects early sacroiliitis; X-ray changes come late.",
    "Exercise and NSAIDs first; anti-TNF or anti-IL-17 if active despite NSAIDs.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "HLA-B27 with infection, gut or skin inflammation",
      why: {
        beginner: "An inherited gene (HLA-B27) and triggers such as gut or genital infections, bowel inflammation or psoriasis set it off.",
        student: "Reactive arthritis follows Campylobacter, Salmonella, Shigella, Yersinia or Chlamydia trachomatis; enteropathic with IBD; psoriatic with psoriasis; AS with HLA-B27 and family history.",
      },
      claims: ["MSK-SPA-010"],
    },
    {
      id: "il17",
      kind: "process",
      label: "IL-23/IL-17 driven inflammation at entheses",
      from: [{ id: "risk", verb: "activates", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Immune signals target the anchor points where tendons and ligaments meet bone.",
        student: "Mechanical stress at entheses plus IL-23/IL-17 and TNF signalling; the exact trigger in HLA-B27 carriers is debated.",
      },
      claims: ["MSK-SPA-010"],
    },
    {
      id: "sacroiliitis",
      kind: "process",
      label: "Sacroiliitis and spinal enthesitis",
      from: [{ id: "il17", verb: "inflames", type: "causes" }],
      why: {
        beginner: "The joints at the base of the spine and the spine's own attachments become inflamed.",
        student: "Bone marrow oedema on MRI, then erosions and sclerosis; vertebral corner inflammation.",
      },
      claims: ["MSK-SPA-010"],
    },
    {
      id: "backpain",
      kind: "symptom",
      label: "Inflammatory back pain and buttock pain",
      from: [{ id: "sacroiliitis", verb: "is felt as", type: "causes" }],
      predict: "If inflammation builds when the joint is still, how would rest and exercise change the pain?",
      why: {
        beginner: "Back and buttock pain that is worse after rest and at night and eases with movement.",
        student: "Onset under 40, insidious, more than 3 months, night pain (second half), morning stiffness, improves with exercise not rest; alternating buttock pain.",
      },
      claims: ["MSK-SPA-005"],
    },
    {
      id: "peripheral",
      kind: "sign",
      label: "Enthesitis, dactylitis, asymmetrical oligoarthritis",
      from: [{ id: "il17", verb: "also causes", type: "causes" }],
      why: {
        beginner: "Painful heels, a whole swollen 'sausage' finger or toe, and a few swollen large joints on one side.",
        student: "Achilles and plantar fascia enthesitis; dactylitis typical of psoriatic arthritis; knee and ankle oligoarthritis in reactive and enteropathic arthritis; DIP disease and nail pitting or onycholysis in psoriatic arthritis.",
      },
      claims: ["MSK-SPA-005"],
    },
    {
      id: "extra",
      kind: "sign",
      label: "Uveitis, psoriasis, bowel inflammation, urethritis",
      from: [{ id: "risk", verb: "shares a pathway with", type: "causes" }],
      why: {
        beginner: "The same process can cause a red painful eye, skin plaques, bowel symptoms or pain passing urine.",
        student: "Acute anterior uveitis (painful red eye, photophobia); reactive arthritis with urethritis and conjunctivitis and keratoderma blennorrhagicum; IBD; psoriasis.",
      },
      claims: ["MSK-SPA-005"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "RF negative, HLA-B27 often positive, MRI bone oedema",
      from: [{ id: "sacroiliitis", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Rheumatoid blood tests are negative; scans show inflammation at the base of the spine.",
        student: "CRP may be raised or normal; HLA-B27 supports but does not prove; X-ray sacroiliitis is late; MRI shows early bone marrow oedema.",
      },
      claims: ["MSK-SPA-020"],
    },
    {
      id: "ankylosis",
      kind: "complication",
      label: "Spinal fusion, fractures and systemic complications",
      from: [{ id: "sacroiliitis", verb: "with repair causes", type: "risk" }],
      why: {
        beginner: "Over years the spine can stiffen and fuse, and becomes easy to break.",
        student: "Syndesmophytes and 'bamboo spine', loss of lumbar lordosis, kyphosis, reduced chest expansion, osteoporosis and spinal fractures after minor trauma, aortic regurgitation, apical lung fibrosis, cardiovascular risk; arthritis mutilans in psoriatic arthritis.",
      },
      claims: ["MSK-SPA-010"],
    },
  ],
  mindMap: [
    { label: "Ankylosing spondylitis", items: ["Young adult", "Inflammatory back pain", "Sacroiliitis", "Reduced spinal flexion", "Uveitis", "Bamboo spine"] },
    { label: "Reactive arthritis", items: ["After gut or genital infection", "Asymmetrical lower-limb arthritis", "Urethritis", "Conjunctivitis", "Keratoderma blennorrhagicum"] },
    { label: "Enteropathic arthritis", items: ["Crohn disease", "Ulcerative colitis", "Peripheral arthritis follows bowel activity", "Axial disease independent"] },
    { label: "Psoriatic arthritis", items: ["DIP joints", "Nail pitting and onycholysis", "Dactylitis", "Pencil-in-cup", "Arthritis mutilans"] },
    { label: "Treatment", items: ["Exercise and physiotherapy", "NSAIDs", "Sulfasalazine or methotrexate (peripheral)", "Anti-TNF", "Anti-IL-17"] },
  ],
  presentation: {
    symptoms: [
      { text: "Chronic low back and buttock pain, worse at night and after rest, better with exercise", node: "backpain", presents: ["back-pain"], claims: ["MSK-SPA-001"] },
      { text: "Swollen knee or ankle and painful heel weeks after diarrhoea or urethritis", node: "peripheral", presents: ["joint-pain-swelling-stiffness-acute-and-chronic", "diarrhoea"] },
      { text: "Painful red eye with blurred vision and light sensitivity", node: "extra", presents: ["red-eye", "eye-pain-discomfort"] },
      { text: "Dysuria or urethral discharge with arthritis", node: "extra", presents: ["urethral-discharge-and-genital-ulcers-warts"] },
    ],
    signs: [
      { text: "Reduced lumbar flexion (modified Schober test), reduced chest expansion, sacroiliac tenderness", node: "sacroiliitis" },
      { text: "Psoriatic plaques, nail pitting and onycholysis, dactylitis", node: "peripheral", presents: ["skin-rash-acute-and-chronic", "nail-abnormalities"] },
      { text: "Kyphosis with a 'question mark' posture in late AS", node: "ankylosis", presents: ["musculoskeletal-deformities"] },
    ],
    labs: [
      { text: "Rheumatoid factor and anti-CCP negative; CRP raised in some", node: "tests" },
      { text: "HLA-B27 positive in most with AS", node: "tests" },
      { text: "MRI: sacroiliac bone marrow oedema; late X-ray: sacroiliitis, syndesmophytes", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History for inflammatory back pain and extra-articular features; CRP and ESR",
        shows: {
          beginner: "The pattern of the back pain is the strongest clue.",
          student: "Normal CRP does not exclude axial SpA; ask about psoriasis, IBD, uveitis, recent infection and family history.",
        },
        node: "backpain",
        claims: ["MSK-SPA-005", "MSK-SPA-020"],
      },
      { test: "HLA-B27 and rheumatoid factor", shows: "HLA-B27 supports the diagnosis; RF negative separates from RA.", node: "tests", claims: ["MSK-SPA-005"] },
    ],
    confirmatory: [
      { test: "MRI of the sacroiliac joints and spine", shows: "Bone marrow oedema of active sacroiliitis before X-ray changes appear.", node: "sacroiliitis", claims: ["MSK-SPA-005"] },
      { test: "Reactive arthritis: stool culture, urine NAAT for chlamydia and gonorrhoea, joint aspiration to exclude sepsis and crystals", shows: "The triggering infection; sterile synovial fluid.", node: "extra", claims: ["MSK-SPA-020"] },
    ],
    definitive: [
      { test: "Rheumatology diagnosis; X-ray of hands and feet in psoriatic arthritis; colonoscopy if IBD suspected", shows: "Pencil-in-cup erosions with new bone in psoriatic arthritis; bowel inflammation in enteropathic disease.", node: "peripheral", claims: ["MSK-SPA-005", "MSK-SPA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Same-day ophthalmology review for a painful red eye with photophobia or reduced vision (anterior uveitis)", claims: ["MSK-SPA-005"] },
      { action: "Hot swollen joint: aspirate to exclude septic arthritis before attributing it to reactive arthritis", claims: ["MSK-SPA-020"] },
    ],
    firstLine: [
      { action: "Refer suspected axial SpA or psoriatic arthritis to rheumatology", claims: ["MSK-SPA-005"] },
      { action: "Regular exercise and specialist physiotherapy; an NSAID at the lowest effective dose for axial pain, switching to another NSAID if the maximum tolerated dose for 2 to 4 weeks is not enough", claims: ["MSK-SPA-005"] },
      { action: "Reactive arthritis: NSAIDs and intra-articular steroid; treat chlamydia and contacts; most settle within months", claims: ["MSK-SPA-020"] },
    ],
    definitive: [
      { action: "Peripheral arthritis: conventional DMARDs (methotrexate, sulfasalazine, leflunomide); these do not help axial disease", claims: ["MSK-SPA-005"] },
      { action: "Enteropathic arthritis: control bowel disease with the gastroenterology team; avoid prolonged NSAIDs in active IBD", claims: ["MSK-SPA-020"] },
    ],
    escalation: [
      { action: "Persistently active disease: anti-TNF or anti-IL-17 biologic, or JAK inhibitor, after infection screening", claims: ["MSK-SPA-005"] },
      { action: "New neck or back pain after minor trauma in fused spine: image for fracture urgently", claims: ["MSK-SPA-005", "MSK-SPA-020"] },
    ],
  },
  reasoning: [
    { answer: "Entheses and sacroiliac joints bear high mechanical load; gut, skin and eye immune responses normally stay local." },
    { answer: "HLA-B27 and triggers drive IL-23/IL-17 and TNF inflammation at entheses and sacroiliac joints." },
    { answer: "Sacroiliitis and enthesitis cause pain, then new bone formation fuses the spine; uveitis, psoriasis and IBD accompany." },
    { answer: "Young adult with inflammatory back pain, heel pain, dactylitis, asymmetrical large-joint arthritis, red eye." },
    { answer: "Mechanical back pain, RA, gout, septic arthritis, disseminated gonococcal infection, diffuse idiopathic skeletal hyperostosis." },
    { answer: "Painful red eye with reduced vision, a hot joint with fever, and spinal pain after minor trauma in AS." },
    { answer: "Exercise and NSAIDs for axial disease, DMARDs for peripheral arthritis, biologics when activity persists." },
    { answer: "Axial versus peripheral disease, active IBD, psoriasis severity and pregnancy change drug choice." },
  ],
  twist: {
    change: "A 24-year-old man develops a swollen knee, sore eyes and stinging on passing urine three weeks after unprotected sex.",
    consequence: "This is reactive arthritis rather than AS: test for chlamydia and gonorrhoea, aspirate the knee to exclude sepsis, treat the infection and contacts, and use NSAIDs or intra-articular steroid for the joint. Most cases resolve within months.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why inflammatory back pain improves with exercise and is worst in the early morning.",
      prompt: "What happens to inflammatory fluid and stiffness when the spine is still?",
      keyPoints: ["Inflammation at sacroiliac joints and entheses", "Oedema and inflammatory mediators accumulate with immobility", "Movement disperses fluid and reduces stiffness", "Mechanical pain behaves the opposite way"],
      model: "Inflammation at the sacroiliac joints and spinal entheses leads to oedema and mediators that accumulate when the spine is still overnight, causing pain in the second half of the night and prolonged morning stiffness. Movement improves circulation and disperses the fluid, so exercise helps, unlike mechanical back pain which worsens with activity.",
      rule: "Inflammatory pain eases with use; mechanical pain eases with rest.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old woman with plaque psoriasis has a swollen whole fourth toe, painful DIP joints and pitted nails.",
      prompt: "What is the likely diagnosis?",
      keyPoints: ["Psoriasis", "Dactylitis", "DIP involvement", "Nail pitting"],
      model: "Psoriatic arthritis. Refer to rheumatology; X-rays may later show pencil-in-cup erosions.",
      answerLabel: "Psoriatic arthritis",
      rule: "Psoriasis plus sausage digit: psoriatic arthritis.",
    },
    q3: {
      kind: "investigation",
      stem: "A 28-year-old with 6 months of inflammatory back pain has a normal pelvic X-ray.",
      lead: "Which investigation is most useful next?",
      options: [
        { text: "MRI of the sacroiliac joints", why: "Correct. Detects early inflammation before X-ray changes." },
        { text: "Rheumatoid factor", why: "Negative in SpA; does not confirm it.", errorType: "discrimination" },
        { text: "Repeat X-ray in 1 week", why: "X-ray changes take years.", errorType: "threshold" },
        { text: "Bone scan", why: "Not the standard test for sacroiliitis.", errorType: "knowledge" },
        { text: "No tests: normal X-ray excludes it", why: "Non-radiographic axial SpA exists.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A normal X-ray does not exclude axial SpA; MRI shows bone marrow oedema early.",
      rule: "Normal X-ray: get an MRI.",
    },
    q4: {
      kind: "management",
      stem: "A man with ankylosing spondylitis has active back pain and stiffness. He has had no treatment.",
      lead: "What is first-line treatment alongside exercise?",
      options: [
        { text: "An NSAID", why: "Correct. First line for axial symptoms." },
        { text: "Methotrexate", why: "Does not help axial disease.", errorType: "mechanism" },
        { text: "Anti-TNF biologic", why: "Used if active despite NSAIDs.", errorType: "sequencing" },
        { text: "Long-term oral prednisolone", why: "Not effective for axial disease and harmful long term.", errorType: "application" },
        { text: "Bed rest", why: "Worsens inflammatory back pain.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Exercise and NSAIDs first; biologics if disease stays active.",
      rule: "Axial SpA: move and NSAID.",
    },
    q5: {
      kind: "discrimination",
      stem: "A man with ankylosing spondylitis has a painful red left eye, photophobia and blurred vision.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Acute anterior uveitis", why: "Correct. The commonest extra-articular feature; needs same-day ophthalmology." },
        { text: "Bacterial conjunctivitis", why: "Sticky discharge, little pain or photophobia.", errorType: "discrimination" },
        { text: "Episcleritis", why: "Mild, not usually photophobic or vision-reducing.", errorType: "discrimination" },
        { text: "Dry eye from Sjogren syndrome", why: "Linked to RA, gritty not acutely painful.", errorType: "knowledge" },
        { text: "Subconjunctival haemorrhage", why: "Painless with normal vision.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Anterior uveitis is strongly linked with HLA-B27 SpA; untreated it can damage vision.",
      rule: "SpA plus painful red eye: uveitis.",
      safetyCritical: true,
    },
  },
  levels: {
    "HLA-B27 with infection, gut or skin inflammation": { beginner: "A gene plus a trigger" },
    "IL-23/IL-17 driven inflammation at entheses": { beginner: "Immune signals attack tendon anchors" },
    "Sacroiliitis and spinal enthesitis": { beginner: "Base of the spine becomes inflamed" },
    "Inflammatory back pain and buttock pain": { beginner: "Back pain better with exercise" },
    "Enthesitis, dactylitis, asymmetrical oligoarthritis": { beginner: "Sore heels, sausage toes, a few swollen joints" },
    "Uveitis, psoriasis, bowel inflammation, urethritis": { beginner: "Eye, skin, bowel and bladder problems" },
    "RF negative, HLA-B27 often positive, MRI bone oedema": { beginner: "Tests and scans show inflammation" },
    "Spinal fusion, fractures and systemic complications": { beginner: "The spine stiffens and can break" },
  },
  enquiry: {
    opening: "Most people with ankylosing spondylitis carry HLA-B27, yet only a small fraction of people who carry HLA-B27 ever develop it.",
    questions: [
      {
        question: "How does a single immune gene lead to inflammation at tendon attachments, the eye and the gut?",
        status: "debated",
        answer: {
          beginner: "Scientists have several ideas, but nobody knows for sure how the gene causes the disease.",
          student: "Theories: HLA-B27 presents bacterial or self peptides that cross-react; HLA-B27 misfolds and stresses cells, driving IL-23; abnormal HLA-B27 forms activate immune cells directly. Gut bacteria and mechanical stress at entheses probably contribute.",
          advanced: "Each theory has animal or cellular support but none explains everything. Other genes in the IL-23 pathway (such as IL23R) and ERAP1 interact with HLA-B27, implying peptide handling matters; subclinical gut inflammation in many patients supports a gut-joint axis. The failure of IL-23 blockade in axial disease complicates a simple IL-23 model.",
        },
        discriminate: "Comparing HLA-B27 carriers with and without disease for peptide repertoires, misfolding markers and gut microbiota would help separate the theories.",
        limits: "Animal models do not fully reproduce human disease, and studies mostly involve established, not early, disease.",
        claims: ["MSK-SPA-010"],
      },
    ],
  },
  sources: [S.ng65, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-SPA-001", text: "SpA features: inflammatory back pain (onset under 40, insidious, night pain, morning stiffness, better with exercise not rest), enthesitis, dactylitis, asymmetrical lower-limb oligoarthritis, anterior uveitis, psoriasis and nail changes, IBD, and urethritis and conjunctivitis in reactive arthritis.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-SPA-010", text: "HLA-B27 association and theories, triggering organisms for reactive arthritis, IL-23/IL-17 and TNF at entheses, sacroiliitis, new bone formation and syndesmophytes, osteoporosis and fracture risk, aortic regurgitation and apical fibrosis, arthritis mutilans, pencil-in-cup erosions, differing response of axial disease to IL-23 blockade. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-SPA-005", text: "NICE NG65: axial spondyloarthritis affects women as often as men, can be HLA-B27 negative and can be present with a normal sacroiliac X-ray; do not rule it out on a negative HLA-B27 or normal CRP and ESR. Refer back pain starting before 45 and lasting over 3 months to rheumatology if 4 or more further criteria are present; urgently refer new inflammatory arthritis (unless RA, gout or pseudogout suspected), dactylitis and persistent or multiple enthesitis; same-day ophthalmology for acute anterior uveitis. X-ray of sacroiliac joints, then MRI (STIR and T1 of whole spine and sacroiliac joints) if X-ray does not show sacroiliitis. NSAID at the lowest effective dose, switching after 2 to 4 weeks at maximum tolerated dose; specialist physiotherapy exercise programme; standard DMARDs for peripheral arthritis (switch or add after 3 months); biologic or targeted DMARDs per technology appraisals when BASDAI 4 or more and spinal VAS 4 cm or more, continued only with clear response; specialist stability assessment for suspected spinal fracture.", source: "nice-ng65", locator: "Recommendations 1.1.2 to 1.1.5, 1.1.8 to 1.1.12, 1.2.2, 1.2.3, 1.2.6, 1.2.7, 1.4.2, 1.4.3, 1.4.5 to 1.4.7, 1.4.9 to 1.4.13, 1.4.18, 1.5.1, 1.6.2", review: "unreviewed" },
    { id: "MSK-SPA-020", text: "Reactive arthritis tests and treatment (stool culture, chlamydia and gonorrhoea NAAT, joint aspiration, contact treatment); enteropathic arthritis and avoiding prolonged NSAIDs in active IBD; psoriatic arthritis X-ray features. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
