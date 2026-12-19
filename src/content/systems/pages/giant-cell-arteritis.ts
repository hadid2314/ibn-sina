import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Giant cell arteritis (temporal arteritis). Fast-pass teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE or other UK guidance.
 */
export const giantCellArteritis: TopicPage = {
  slug: "giant-cell-arteritis",
  vignette: {
    text:
      "A 74-year-old woman has had a new headache over her right temple for three weeks. Brushing her hair hurts, and her jaw aches after chewing for a minute or two and eases when she stops. She feels tired and has lost weight. This morning she had a few minutes of blurred vision in her right eye. Her right temporal artery is thickened and tender with a weak pulse.",
    question: "Why does chewing make her jaw ache, and why is the brief blurring of vision an emergency?",
    reveal:
      "Giant cell arteritis. Inflammation of the wall of large and medium arteries narrows branches of the external carotid artery (causing jaw claudication and scalp tenderness) and can occlude the arteries that supply the optic nerve, causing permanent blindness. Start high-dose glucocorticoids the same day, before the diagnosis is confirmed, and arrange urgent specialist assessment with temporal artery ultrasound or biopsy.",
  },
  summary: {
    beginner:
      "Giant cell arteritis is inflammation inside the walls of arteries, most often those in the head of people over 50. It causes a new headache, a tender scalp and jaw pain when chewing. It can suddenly cause blindness, so steroid treatment is started straight away.",
    student:
      "Giant cell arteritis (GCA): granulomatous vasculitis of large and medium arteries, almost always over 50 years, commoner in women, closely linked with polymyalgia rheumatica (PMR). Features: new headache, scalp tenderness, jaw claudication, visual disturbance (amaurosis fugax, diplopia, sudden loss), systemic upset, and a thickened, tender or pulseless temporal artery. Raised erythrocyte sedimentation rate (ESR) and C-reactive protein (CRP). Start high-dose oral prednisolone immediately on suspicion (intravenous methylprednisolone if vision is affected), refer urgently, and confirm with temporal artery ultrasound or biopsy. Add bone protection and gastroprotection; tapering takes many months, and tocilizumab is used for relapsing or steroid-dependent disease.",
    advanced:
      "Disease is not confined to the temporal artery: large-vessel GCA affects the aorta and its branches, may present with fever of unknown origin or limb claudication, and can be missed by temporal biopsy, which also has skip lesions. Imaging (ultrasound halo sign, PET-CT, MRI) has changed diagnosis. Late aortic aneurysm is a recognised complication. A normal ESR does not fully exclude GCA, particularly once steroids have begun.",
  },
  normal: {
    beginner: "Arteries carry blood from the heart to the head and eyes. Their walls are thin layers that let blood flow smoothly.",
    student:
      "Medium and large arteries have an intima, a muscular media and an adventitia with its own vasa vasorum; the internal elastic lamina separates intima from media. The optic nerve head is supplied by the posterior ciliary arteries, branches of the ophthalmic artery.",
    advanced: "The adventitia contains resident dendritic cells that normally keep the vessel wall immunologically quiet; their activation is thought to start GCA.",
  },
  keyPoints: [
    "Over 50 with a new headache, scalp tenderness or jaw claudication: think GCA.",
    "Visual symptoms are an emergency: blindness can be permanent and can affect the second eye.",
    "Start high-dose glucocorticoids on suspicion; do not wait for biopsy or ultrasound.",
    "ESR and CRP are usually raised; confirm with temporal artery ultrasound or biopsy.",
    "Long steroid course: protect bones and stomach; tocilizumab for relapse.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Older age, female sex, genetic susceptibility",
      why: {
        beginner: "It almost never happens before 50, and the immune system's ageing seems to play a part.",
        student: "Strong association with age over 50 and HLA-DR4; commoner in people of northern European descent. The initiating antigen is unknown.",
      },
      claims: ["MSK-GCA-010"],
    },
    {
      id: "dendritic",
      kind: "process",
      label: "Dendritic cells in the artery wall activate T cells",
      from: [{ id: "trigger", verb: "allow an unknown trigger to", type: "causes" }],
      why: {
        beginner: "Immune cells in the outer layer of the artery wrongly sound the alarm.",
        student: "Adventitial dendritic cells recruit and activate CD4 T cells, which release interferon-gamma and IL-17; IL-6 drives the acute phase response.",
      },
      claims: ["MSK-GCA-010"],
    },
    {
      id: "granuloma",
      kind: "process",
      label: "Granulomatous inflammation of the arterial wall",
      from: [{ id: "dendritic", verb: "recruit macrophages, forming", type: "causes" }],
      why: {
        beginner: "Inflamed cells, including large merged cells, pile up in the artery wall.",
        student: "Macrophages and multinucleated giant cells cluster at the internal elastic lamina, which is fragmented. Inflammation is patchy (skip lesions).",
      },
      claims: ["MSK-GCA-010"],
    },
    {
      id: "narrowing",
      kind: "process",
      label: "Intimal hyperplasia narrows the lumen",
      from: [{ id: "granuloma", verb: "releases growth factors that cause", type: "causes" }],
      predict: "If the arteries supplying the jaw muscles are narrowed, what happens when she chews a tough meal?",
      why: {
        beginner: "The inside of the artery thickens and the channel for blood becomes narrow.",
        student: "Growth factors from macrophages make the intima proliferate, causing stenosis and occlusion of cranial branches of the external and internal carotid arteries.",
      },
      claims: ["MSK-GCA-010"],
    },
    {
      id: "cranial",
      kind: "symptom",
      label: "Headache, scalp tenderness, jaw claudication",
      from: [{ id: "narrowing", verb: "in cranial arteries causes", type: "causes" }],
      why: {
        beginner: "The scalp hurts to touch and chewing makes the jaw ache because the muscles run short of blood.",
        student: "Temporal headache and scalp tenderness come from the inflamed artery; jaw claudication reflects ischaemia of the masseter, and is one of the most specific features.",
      },
      claims: ["MSK-GCA-010"],
    },
    {
      id: "acute-phase",
      kind: "lab",
      label: "Raised ESR and CRP, anaemia, raised platelets",
      from: [{ id: "dendritic", verb: "through IL-6 produces", type: "reveals" }],
      why: {
        beginner: "Blood tests show strong signs of inflammation in the body.",
        student: "IL-6 drives hepatic CRP and fibrinogen (raising ESR), anaemia of inflammation and thrombocytosis. It also explains fever, fatigue and weight loss.",
      },
      claims: ["MSK-GCA-010", "MSK-GCA-020"],
    },
    {
      id: "vision",
      kind: "complication",
      label: "Anterior ischaemic optic neuropathy: sudden visual loss",
      from: [{ id: "narrowing", verb: "of the posterior ciliary arteries causes", type: "risk" }],
      why: {
        beginner: "The nerve at the back of the eye loses its blood supply, and sight can be lost suddenly and for good.",
        student: "Arteritic anterior ischaemic optic neuropathy: pale swollen disc, often preceded by amaurosis fugax or diplopia. Loss is usually permanent; the other eye is at risk without treatment.",
      },
      claims: ["MSK-GCA-010"],
    },
    {
      id: "large-vessel",
      kind: "complication",
      label: "Aortitis: aneurysm, arm claudication, stroke",
      from: [{ id: "granuloma", verb: "in the aorta and its branches leads to", type: "risk" }],
      why: {
        beginner: "The main artery from the heart can become inflamed and later weaken and swell.",
        student: "Large-vessel involvement causes subclavian stenosis (arm claudication, unequal blood pressures), thoracic aortic aneurysm years later, and occasionally vertebrobasilar stroke.",
      },
      claims: ["MSK-GCA-010"],
    },
    {
      id: "steroid-harm",
      kind: "complication",
      label: "Glucocorticoid side effects",
      from: [{ id: "granuloma", verb: "needs long treatment, which causes", type: "risk" }],
      why: "Osteoporosis, diabetes, infection, hypertension, cataract and mood change from months of glucocorticoid treatment.",
      claims: ["MSK-GCA-020"],
    },
  ],
  mindMap: [
    { label: "Who", items: ["Over 50", "Women more than men", "Northern European descent", "Polymyalgia rheumatica"] },
    { label: "Cranial features", items: ["New headache", "Scalp tenderness", "Jaw claudication", "Visual disturbance", "Tender, thick temporal artery"] },
    { label: "Systemic", items: ["Fatigue", "Weight loss", "Fever", "Night sweats"] },
    { label: "Tests", items: ["ESR and CRP", "FBC", "Temporal artery ultrasound", "Temporal artery biopsy", "PET-CT for large vessels"] },
    { label: "Treatment", items: ["High-dose prednisolone", "IV methylprednisolone if visual loss", "Bone protection", "Gastroprotection", "Tocilizumab"] },
  ],
  presentation: {
    symptoms: [
      { text: "New headache, often temporal, in someone over 50", node: "cranial", presents: ["headache"], claims: ["MSK-GCA-010"] },
      { text: "Scalp tenderness and jaw or tongue claudication", node: "cranial", presents: ["facial-pain"] },
      { text: "Transient or sudden visual loss, or double vision", node: "vision", presents: ["vision-change-loss-acute-and-gradual", "diplopia"] },
      { text: "Fatigue, weight loss, fever, night sweats; shoulder and hip girdle stiffness", node: "acute-phase", presents: ["weight-loss", "fever", "fatigue"] },
    ],
    signs: [
      { text: "Thickened, tender, nodular or pulseless temporal artery", node: "granuloma" },
      { text: "Pale swollen optic disc; relative afferent pupillary defect", node: "vision" },
      { text: "Unequal arm blood pressures or arterial bruits", node: "large-vessel" },
    ],
    labs: [
      { text: "Raised ESR and CRP", node: "acute-phase" },
      { text: "Normocytic anaemia and raised platelet count", node: "acute-phase" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ESR, CRP, FBC, renal and liver function",
        shows: {
          beginner: "Blood tests look for inflammation. They are taken before or as treatment starts.",
          student: "Raised inflammatory markers support the diagnosis; a normal result makes GCA less likely but does not exclude it. Baseline tests before long-term steroids.",
        },
        node: "acute-phase",
        claims: ["MSK-GCA-001", "MSK-GCA-020"],
      },
      { test: "Urgent eye examination if visual symptoms", shows: "Optic disc swelling or pallor and retinal ischaemia.", node: "vision", claims: ["MSK-GCA-001"] },
    ],
    confirmatory: [
      { test: "Temporal artery ultrasound", shows: "Non-compressible halo of wall oedema; done urgently by a specialist service soon after steroids start.", node: "granuloma", claims: ["MSK-GCA-020"] },
      { test: "Temporal artery biopsy", shows: "Granulomatous inflammation with giant cells; a negative biopsy does not exclude GCA because of skip lesions. Take it soon after steroids start.", node: "granuloma", claims: ["MSK-GCA-020"] },
    ],
    definitive: [
      { test: "Large-vessel imaging (PET-CT, CT or MR angiography)", shows: "Aortic and branch involvement when symptoms suggest it or cranial tests are negative.", node: "large-vessel", claims: ["MSK-GCA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Start high-dose oral prednisolone 40 to 60 mg once daily on strong clinical suspicion, the same day, without waiting for confirmation; urgent discussion and fast-track referral to rheumatology; take FBC, ESR and CRP before or straight after the first dose without delaying referral", claims: ["MSK-GCA-001"] },
      { action: "Visual loss or diplopia: same-day ophthalmology assessment (the specialist may advise a one-off high-dose steroid dose in primary care) and intravenous methylprednisolone", claims: ["MSK-GCA-001", "MSK-GCA-020"] },
    ],
    firstLine: [
      { action: "Bone protection (calcium and vitamin D, consider a bisphosphonate) and a proton pump inhibitor while on high-dose steroids", claims: ["MSK-GCA-020"] },
      { action: "Steroid card and advice not to stop suddenly; monitor glucose, blood pressure and weight", claims: ["MSK-GCA-020"] },
    ],
    definitive: [
      { action: "Specialist taper once in remission, over many months, with monitoring for relapse; reconsider the diagnosis if there is no rapid response", claims: ["MSK-GCA-001"] },
    ],
    escalation: [
      { action: "Relapse on tapering or steroid dependence: specialist steroid-sparing treatment, typically tocilizumab (IL-6 receptor blocker), sometimes methotrexate", claims: ["MSK-GCA-020"] },
      { action: "Long-term surveillance for aortic aneurysm in large-vessel disease", claims: ["MSK-GCA-020"] },
    ],
  },
  reasoning: [
    { answer: "Arteries carry blood to the scalp, jaw muscles and optic nerve; their wall is normally free of inflammation." },
    { answer: "T cells and macrophages form granulomas in the wall of large and medium arteries, and the intima thickens." },
    { answer: "Narrowed cranial branches cause ischaemia of the jaw and optic nerve; IL-6 causes systemic upset and an acute phase response." },
    { answer: "New headache over 50, scalp tenderness, jaw claudication, visual symptoms, systemic upset, raised ESR and CRP." },
    { answer: "Migraine or tension headache, trigeminal neuralgia, dental or temporomandibular joint pain, other vasculitis, intracranial mass, infection or malignancy causing raised markers." },
    { answer: "Any visual disturbance, including transient blurring or double vision, means same-day eye assessment and intravenous steroids." },
    { answer: "Treat on suspicion to protect sight, confirm quickly, then taper slowly while protecting against steroid harm." },
    { answer: "Visual involvement changes the route and urgency of steroids; relapse brings steroid-sparing treatment; arm claudication or aortic signs bring large-vessel imaging." },
  ],
  twist: {
    change: "The same woman has no headache or visual symptoms, but has bilateral shoulder and hip girdle aching and stiffness each morning, with a raised ESR.",
    consequence: "This is polymyalgia rheumatica, treated with a lower dose of prednisolone. GCA symptoms must still be asked about at every review, because the two overlap and cranial features would need urgent high-dose treatment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why giant cell arteritis causes pain in the jaw on chewing.",
      prompt: "Think of exercising muscle and a narrowed artery.",
      keyPoints: ["Granulomatous inflammation of the arterial wall", "Intimal hyperplasia narrows the lumen", "Chewing raises masseter oxygen demand", "Supply cannot rise, causing ischaemic pain that settles with rest"],
      model: "Inflammation of branches of the external carotid artery causes intimal thickening and narrowing. When chewing increases the demand of the masseter, flow cannot rise to match, so the muscle becomes ischaemic and aches, then recovers when chewing stops. This is claudication of the jaw.",
      rule: "Jaw claudication is limb claudication in the face.",
    },
    q2: {
      kind: "recognition",
      stem: "A 70-year-old man has a two-week new headache, scalp tenderness and a raised CRP. He had 5 minutes of blackened vision in one eye yesterday.",
      prompt: "What is the most urgent step?",
      keyPoints: ["Suspected GCA with visual symptoms", "Risk of permanent blindness", "Steroids now, without waiting for tests", "Same-day ophthalmology and rheumatology"],
      model: "Start glucocorticoids immediately (intravenous methylprednisolone is used when vision is involved) and arrange same-day specialist assessment. Confirmation by ultrasound or biopsy can follow.",
      answerLabel: "Steroids now, same-day review",
      rule: "Eye symptoms in GCA: treat first, test later.",
    },
    q3: {
      kind: "management",
      stem: "A 68-year-old woman has suspected giant cell arteritis without visual symptoms. A temporal artery biopsy can be done in 5 days.",
      lead: "What is the best next step?",
      options: [
        { text: "Start high-dose oral prednisolone today", why: "Correct. Treatment is not delayed for confirmation; the biopsy remains useful soon after starting." },
        { text: "Wait for the biopsy result before any treatment", why: "Delay risks sudden permanent blindness.", errorType: "sequencing" },
        { text: "Start low-dose prednisolone as for polymyalgia rheumatica", why: "Too little to protect vision in GCA.", errorType: "threshold" },
        { text: "Start a non-steroidal anti-inflammatory drug", why: "Does not control the vasculitis.", errorType: "knowledge" },
        { text: "Start tocilizumab alone", why: "A steroid-sparing agent used with steroids for relapsing disease, not the immediate treatment.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Start high-dose steroids on suspicion, then confirm quickly by ultrasound or biopsy.",
      rule: "Suspect GCA: steroids today.",
    },
    q4: {
      kind: "investigation",
      stem: "A patient with typical cranial features of GCA, raised ESR and a good response to steroids has a temporal artery biopsy that shows no arteritis.",
      lead: "What best explains this?",
      options: [
        { text: "Skip lesions: the inflamed segment was missed", why: "Correct. Inflammation is patchy, so a negative biopsy does not exclude GCA." },
        { text: "The diagnosis must be polymyalgia rheumatica alone", why: "Cranial features and visual risk point to GCA despite the biopsy.", errorType: "reading" },
        { text: "Steroids cure the arteritis within a day", why: "Histological changes persist for some time after treatment starts.", errorType: "mechanism" },
        { text: "GCA only affects the aorta", why: "Cranial arteries are classically involved.", errorType: "knowledge" },
        { text: "The ESR was falsely raised by anaemia", why: "Does not explain the clinical picture.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "A negative biopsy with a strong clinical picture is managed as GCA; ultrasound and large-vessel imaging add evidence.",
      rule: "Negative biopsy does not exclude GCA.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which feature most strongly favours giant cell arteritis over migraine in a 72-year-old with headache?",
      lead: "Choose one.",
      options: [
        { text: "Jaw claudication", why: "Correct. One of the most specific features of GCA." },
        { text: "Photophobia", why: "Typical of migraine.", errorType: "discrimination" },
        { text: "Visual aura with zigzag lines before the headache", why: "Typical of migraine aura, not ischaemic loss.", errorType: "discrimination" },
        { text: "Nausea", why: "Non-specific.", errorType: "guessing" },
        { text: "A long history of similar headaches since youth", why: "Points away from GCA, which causes a new headache.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A new headache over 50 with jaw claudication, scalp tenderness or raised markers is GCA until proven otherwise.",
      rule: "New headache over 50: ask about the jaw.",
    },
  },
  levels: {
    "Older age, female sex, genetic susceptibility": { beginner: "Older age and genes" },
    "Dendritic cells in the artery wall activate T cells": { beginner: "Immune cells in the artery wall switch on" },
    "Granulomatous inflammation of the arterial wall": { beginner: "The artery wall becomes inflamed" },
    "Intimal hyperplasia narrows the lumen": { beginner: "The artery narrows" },
    "Headache, scalp tenderness, jaw claudication": { beginner: "Headache, sore scalp, jaw pain on chewing" },
    "Raised ESR and CRP, anaemia, raised platelets": { beginner: "Blood tests show inflammation" },
    "Anterior ischaemic optic neuropathy: sudden visual loss": { beginner: "Sudden loss of sight" },
    "Aortitis: aneurysm, arm claudication, stroke": { beginner: "The main artery can be damaged" },
    "Glucocorticoid side effects": { beginner: "Side effects of steroids" },
  },
  enquiry: {
    opening: "Biopsy was the gold standard for decades, but it misses patchy disease and delays the answer. Ultrasound in a fast-track clinic has changed practice.",
    questions: [
      {
        question: "Can ultrasound replace temporal artery biopsy for diagnosing GCA?",
        status: "emerging",
        answer: {
          beginner: "A scan can often see the swollen artery wall quickly, without an operation, but it depends on the skill of the person scanning.",
          student: "Ultrasound showing a halo sign is widely used as the first confirmatory test in fast-track pathways; biopsy is kept for uncertain cases. Both lose sensitivity once steroids have been given for a while.",
          advanced: "Accuracy depends heavily on operator experience and timing after steroids; ultrasound also examines axillary arteries for large-vessel disease. How best to combine clinical probability, ultrasound and biopsy is still being refined.",
        },
        discriminate: "Would a negative ultrasound in a patient with low clinical probability safely exclude GCA without biopsy?",
        limits: "Operator dependence and variation between centres limit how far results from expert units apply elsewhere.",
        claims: ["MSK-GCA-010", "MSK-GCA-020"],
      },
    ],
  },
  sources: [S.cksGCA, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-GCA-010", text: "Epidemiology of GCA (age over 50, female predominance, HLA-DR4, link with PMR); adventitial dendritic cell and T cell activation, IL-6 driven acute phase response, granulomatous inflammation with giant cells at the internal elastic lamina, skip lesions and intimal hyperplasia; mechanisms of jaw claudication, arteritic anterior ischaemic optic neuropathy and large-vessel complications; the role of ultrasound in diagnosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-GCA-001", text: "Giant cell arteritis is a granulomatous vasculitis of medium and large arteries, usually over 50; cranial disease involves extracranial carotid branches and large-vessel disease the aorta and its branches. Complications: vision loss, aortic aneurysm, dissection and stenosis, stroke. Suspect at 50 or over with new headache, temporal artery abnormalities, visual disturbance, scalp tenderness, jaw or tongue claudication, systemic features, PMR features or large-vessel signs. New vision loss or diplopia: same-day ophthalmology (the specialist may advise a one-off high-dose steroid in primary care). Without visual involvement: urgent specialist discussion and fast-track referral, and start oral prednisolone 40 to 60 mg daily if strongly suspected; FBC, ESR and CRP before or straight after starting, without delaying referral. Specialist follow-up, tapering once in remission, monitoring for relapse and steroid adverse effects; reconsider the diagnosis if no rapid response.", source: "nice-cks-giant-cell-arteritis", locator: "CKS Giant cell arteritis: Summary", review: "unreviewed" },
    { id: "MSK-GCA-020", text: "Intravenous methylprednisolone for visual loss; temporal artery ultrasound and biopsy; large-vessel imaging; bone protection and proton pump inhibitor; tocilizumab or methotrexate for relapse; aortic surveillance. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
