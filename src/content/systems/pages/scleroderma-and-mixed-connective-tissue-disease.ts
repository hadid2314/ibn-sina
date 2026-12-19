import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Scleroderma (systemic sclerosis) and mixed connective tissue disease. Teaching draft, not clinically reviewed.
 * No UK guideline was read for this page: investigation and management are general UK teaching and flagged unchecked.
 */
export const sclerodermaAndMixedConnectiveTissueDisease: TopicPage = {
  slug: "scleroderma-and-mixed-connective-tissue-disease",
  vignette: {
    text:
      "A 45-year-old woman has had fingers that turn white, then blue, then red in the cold for many years. Over the past year the skin of her fingers has become tight and shiny, she cannot fully make a fist, and she has small painful sores on two fingertips. Food sticks behind her breastbone and she has heartburn most nights. Her face looks tight around the mouth and there are small red spots on her cheeks and lips that blanch on pressure.",
    question: "What links tight skin, painful fingertips and food sticking in the gullet?",
    reveal:
      "Systemic sclerosis (scleroderma), here limited cutaneous disease. Small blood vessels are damaged and fibroblasts lay down excess collagen, so the skin and the wall of the oesophagus stiffen and blood supply to the fingertips fails. She needs antibody tests, baseline lung function, echocardiography and blood pressure and renal monitoring, because lung fibrosis, pulmonary hypertension and scleroderma renal crisis are the life-threatening complications.",
  },
  summary: {
    beginner:
      "Scleroderma means hard skin. In systemic sclerosis the immune system and small blood vessels are damaged and the body lays down too much scar-like tissue. The skin of the fingers and face tightens, the fingers go white in the cold, and the gullet, lungs, heart and kidneys can stiffen or scar. Mixed connective tissue disease is an overlap condition with features of lupus, scleroderma and muscle inflammation.",
    student:
      "Systemic sclerosis (SSc) is an autoimmune disease of vasculopathy and fibrosis. Limited cutaneous SSc: skin thickening distal to elbows and knees plus face, long-standing Raynaud phenomenon, anti-centromere antibody, and later pulmonary arterial hypertension; the CREST features are calcinosis, Raynaud, oesophageal dysmotility, sclerodactyly and telangiectasia. Diffuse cutaneous SSc: rapid proximal and truncal skin thickening, anti-Scl-70 (topoisomerase I) linked to interstitial lung disease (ILD), anti-RNA polymerase III linked to scleroderma renal crisis. Morphoea is localised skin disease without internal involvement. Mixed connective tissue disease (MCTD) combines features of SLE, SSc and polymyositis with high-titre anti-U1 ribonucleoprotein (anti-U1 RNP) antibody; Raynaud and puffy hands are typical. There is no cure for fibrosis: treat organ by organ (calcium-channel blocker for Raynaud, proton pump inhibitor for reflux, ACE inhibitor for renal crisis, immunosuppression such as mycophenolate for skin and lung, pulmonary vasodilators for pulmonary hypertension).",
    advanced:
      "Endothelial injury, autoimmunity and fibroblast activation feed one another; transforming growth factor beta drives myofibroblasts that persist and resist apoptosis. Renal crisis is an obliterative vasculopathy of the interlobular arteries in which renin release closes a vicious circle, which is why ACE inhibition is life-saving; high-dose corticosteroids are a recognised precipitant. Whether MCTD is a distinct disease or an early stage that evolves into SLE or SSc remains debated.",
  },
  normal: {
    beginner: "Skin and internal organs contain a framework of collagen that is constantly renewed in balance. Small blood vessels widen and narrow to control blood flow.",
    student:
      "Fibroblasts make and remodel extracellular matrix in balance with breakdown. Small arteries regulate flow through endothelial signals such as nitric oxide and prostacyclin; oesophageal smooth muscle drives peristalsis and maintains lower sphincter tone.",
    advanced: "After injury, myofibroblasts normally disappear by apoptosis once repair is complete; failure of this switch-off underlies fibrotic disease.",
  },
  keyPoints: [
    "Raynaud plus tight skin of the fingers: think systemic sclerosis.",
    "Limited: anti-centromere, CREST, later pulmonary hypertension. Diffuse: anti-Scl-70 (lung fibrosis) and anti-RNA polymerase III (renal crisis).",
    "Scleroderma renal crisis: abrupt severe hypertension and AKI; treat with an ACE inhibitor.",
    "Screen regularly with lung function and echocardiography.",
    "MCTD: overlap features with high-titre anti-U1 RNP.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Genetic susceptibility, female sex, environmental exposures",
      why: {
        beginner: "Genes and possibly some chemical exposures set the scene.",
        student: "Female predominance; silica and some solvent exposures are associated; specific autoantibodies define subtypes.",
      },
      claims: ["MSK-SSC-010"],
    },
    {
      id: "vessel",
      kind: "process",
      label: "Endothelial injury and small-vessel vasculopathy",
      from: [{ id: "risk", verb: "leads to", type: "causes" }],
      why: {
        beginner: "The smallest blood vessels are damaged and narrow.",
        student: "Endothelial apoptosis, intimal proliferation and loss of capillaries; nailfold capillaroscopy shows dilated loops and dropout.",
      },
      claims: ["MSK-SSC-010"],
    },
    {
      id: "fibrosis",
      kind: "process",
      label: "Fibroblast activation and excess collagen",
      from: [{ id: "vessel", verb: "with autoimmunity drives", type: "causes" }],
      predict: "If the oesophageal wall is replaced by collagen, what happens to peristalsis and the lower sphincter?",
      why: {
        beginner: "Scar-like tissue builds up in the skin and organs.",
        student: "TGF-beta and other signals activate myofibroblasts that deposit collagen and resist switching off.",
      },
      claims: ["MSK-SSC-010"],
    },
    {
      id: "raynaud",
      kind: "symptom",
      label: "Raynaud phenomenon and digital ulcers",
      from: [{ id: "vessel", verb: "in the fingers causes", type: "causes" }],
      why: {
        beginner: "Fingers turn white and blue in the cold and can develop painful sores.",
        student: "Usually the first feature; structural vessel damage leads to fingertip ulcers, pitting scars and digital ischaemia.",
      },
      claims: ["MSK-SSC-010"],
    },
    {
      id: "skin",
      kind: "sign",
      label: "Sclerodactyly, tight facial skin, calcinosis, telangiectasia",
      from: [{ id: "fibrosis", verb: "in the skin causes", type: "causes" }],
      why: "Thick, tight, shiny skin; reduced mouth opening; beaked nose; calcium deposits under the skin; flat red telangiectases.",
      claims: ["MSK-SSC-010"],
    },
    {
      id: "gut",
      kind: "symptom",
      label: "Oesophageal dysmotility and reflux",
      from: [{ id: "fibrosis", verb: "in the gut wall causes", type: "causes" }],
      why: "Smooth muscle atrophy and fibrosis weaken peristalsis and the lower oesophageal sphincter; small bowel dysmotility causes bacterial overgrowth and malabsorption.",
      claims: ["MSK-SSC-010"],
    },
    {
      id: "antibody",
      kind: "lab",
      label: "ANA with anti-centromere, anti-Scl-70, anti-RNA polymerase III or anti-U1 RNP",
      from: [{ id: "risk", verb: "is shown by", type: "reveals" }],
      why: "The antibody pattern predicts the subtype and which organ is at risk; high-titre anti-U1 RNP suggests MCTD.",
      claims: ["MSK-SSC-010", "MSK-SSC-020"],
    },
    {
      id: "lung",
      kind: "complication",
      label: "Interstitial lung disease and pulmonary arterial hypertension",
      from: [
        { id: "fibrosis", verb: "in the lung causes", type: "risk" },
        { id: "vessel", verb: "in pulmonary arteries causes", type: "risk" },
      ],
      why: {
        beginner: "The lungs can scar, and the lung blood vessels can narrow and strain the heart.",
        student: "ILD more with diffuse disease and anti-Scl-70; pulmonary arterial hypertension more with long-standing limited disease. They are leading causes of death.",
      },
      claims: ["MSK-SSC-010"],
    },
    {
      id: "renal",
      kind: "complication",
      label: "Scleroderma renal crisis",
      from: [{ id: "vessel", verb: "in renal arteries causes", type: "risk" }],
      why: {
        beginner: "Kidney blood vessels suddenly narrow, the blood pressure shoots up and the kidneys fail.",
        student: "Abrupt accelerated hypertension, AKI and sometimes microangiopathic haemolysis; more in early diffuse disease, anti-RNA polymerase III and after high-dose steroids. Treat with an ACE inhibitor.",
      },
      claims: ["MSK-SSC-010", "MSK-SSC-020"],
    },
  ],
  mindMap: [
    { label: "Limited cutaneous", items: ["Calcinosis", "Raynaud", "Oesophageal dysmotility", "Sclerodactyly", "Telangiectasia", "Anti-centromere"] },
    { label: "Diffuse cutaneous", items: ["Proximal and truncal skin", "Anti-Scl-70", "Anti-RNA polymerase III", "Early organ disease"] },
    { label: "Organs", items: ["Interstitial lung disease", "Pulmonary arterial hypertension", "Renal crisis", "Myocardial fibrosis", "Gut dysmotility"] },
    { label: "Overlap and localised", items: ["MCTD (anti-U1 RNP)", "Morphoea"] },
    { label: "Treatment", items: ["Calcium-channel blocker", "Proton pump inhibitor", "ACE inhibitor in renal crisis", "Mycophenolate", "Pulmonary vasodilators"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fingers turning white, blue then red in the cold; painful fingertip sores", node: "raynaud", presents: ["cold-red-painful-digits", "skin-ulcer-s"], claims: ["MSK-SSC-010"] },
      { text: "Food sticking, heartburn", node: "gut", presents: ["swallowing-problems"] },
      { text: "Progressive breathlessness and dry cough", node: "lung", presents: ["breathlessness", "cough"] },
      { text: "Diarrhoea, bloating and weight loss from small bowel involvement", node: "gut", presents: ["diarrhoea", "weight-loss"] },
      { text: "Swollen, stiff hands and aching joints", node: "skin", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
    ],
    signs: [
      { text: "Sclerodactyly, reduced mouth opening, telangiectasia, calcinosis", node: "skin", presents: ["skin-lesion"] },
      { text: "Fine inspiratory crackles at the lung bases", node: "lung" },
      { text: "Sudden severe hypertension with headache or visual disturbance", node: "renal", presents: ["high-blood-pressure", "headache"] },
    ],
    labs: [
      { text: "Positive ANA with a subtype-specific antibody", node: "antibody" },
      { text: "Rising creatinine, haemolysis and low platelets in renal crisis", node: "renal", presents: ["acute-kidney-injury-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ANA and specific antibodies (anti-centromere, anti-Scl-70, anti-RNA polymerase III, anti-U1 RNP); FBC, renal function, urinalysis, CK, blood pressure",
        shows: {
          beginner: "Blood tests find the antibodies that point to the type and check the kidneys.",
          student: "Antibodies stratify organ risk; baseline renal function, urine and blood pressure are essential because renal crisis can be abrupt.",
        },
        node: "antibody",
        claims: ["MSK-SSC-020"],
      },
      { test: "Nailfold capillaroscopy", shows: "Dilated, distorted capillaries and dropout distinguish secondary from primary Raynaud.", node: "vessel", claims: ["MSK-SSC-002"] },
    ],
    confirmatory: [
      { test: "Pulmonary function tests with gas transfer and high-resolution CT chest", shows: "Restrictive pattern and reduced gas transfer in ILD; HRCT shows fibrosis. An isolated fall in gas transfer suggests pulmonary hypertension.", node: "lung", claims: ["MSK-SSC-002", "MSK-SSC-020"] },
      { test: "Echocardiography and NT-proBNP", shows: "Screens for pulmonary hypertension; right heart catheterisation confirms it.", node: "lung", claims: ["MSK-SSC-002"] },
    ],
    definitive: [
      { test: "Upper gastrointestinal endoscopy or oesophageal studies when indicated", shows: "Reflux oesophagitis, strictures, Barrett oesophagus or dysmotility.", node: "gut", claims: ["MSK-SSC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Scleroderma renal crisis: admit, start an ACE inhibitor and titrate up even if creatinine rises; dialysis if needed", claims: ["MSK-SSC-002", "MSK-SSC-020"] },
      { action: "Critical digital ischaemia: urgent specialist review for intravenous prostanoid therapy", claims: ["MSK-SSC-002", "MSK-SSC-020"] },
    ],
    firstLine: [
      { action: "Raynaud: keep warm, stop smoking, a dihydropyridine calcium-channel blocker such as nifedipine", claims: ["MSK-SSC-001", "MSK-SSC-002"] },
      { action: "Reflux: proton pump inhibitor and lifestyle measures; prokinetics for dysmotility", claims: ["MSK-SSC-002"] },
    ],
    definitive: [
      { action: "Skin and lung disease: immunosuppression such as mycophenolate (or cyclophosphamide); antifibrotic therapy for progressive lung fibrosis under specialist care", claims: ["MSK-SSC-002", "MSK-SSC-020"] },
      { action: "Avoid high-dose corticosteroids where possible because they can precipitate renal crisis; regular screening with lung function, echocardiography, blood pressure and urine", claims: ["MSK-SSC-002", "MSK-SSC-020"] },
    ],
    escalation: [
      { action: "Pulmonary arterial hypertension: specialist centre treatment with endothelin receptor antagonists, phosphodiesterase-5 inhibitors or prostanoids; autologous stem cell transplantation for selected rapidly progressive diffuse disease; lung transplant in end-stage disease", claims: ["MSK-SSC-002", "MSK-SSC-020"] },
    ],
  },
  reasoning: [
    { answer: "Fibroblasts remodel connective tissue in balance and small arteries regulate flow to skin and organs." },
    { answer: "Endothelial injury, autoimmunity and persistently activated fibroblasts cause vessel narrowing and fibrosis." },
    { answer: "Ischaemic fingers, tight skin, a stiff oesophagus, scarred lungs, narrowed pulmonary and renal arteries." },
    { answer: "Raynaud first, then sclerodactyly, reflux and dysphagia, telangiectasia and calcinosis; breathlessness when the lungs are involved." },
    { answer: "Primary Raynaud, MCTD, SLE, dermatomyositis, morphoea, eosinophilic fasciitis, diabetic cheiroarthropathy, scleromyxoedema." },
    { answer: "Sudden severe hypertension or AKI (renal crisis), digital gangrene, progressive breathlessness or syncope (pulmonary hypertension)." },
    { answer: "No single cure: treat vessels, skin, gut, lungs and kidneys organ by organ and screen for silent complications." },
    { answer: "Antibody subtype, early diffuse disease, falling gas transfer or a rise in blood pressure change monitoring and treatment intensity." },
  ],
  twist: {
    change: "A man with diffuse cutaneous disease and anti-RNA polymerase III antibodies, recently given high-dose prednisolone, develops a severe headache, blood pressure of 210/120 mmHg and a doubling of his creatinine.",
    consequence: "This is scleroderma renal crisis. He needs admission and an ACE inhibitor titrated up to control blood pressure, even though creatinine may rise further; steroids should be reduced where possible.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why people with systemic sclerosis develop reflux and dysphagia.",
      prompt: "What happens to oesophageal smooth muscle?",
      keyPoints: ["Smooth muscle atrophy and fibrosis", "Weak peristalsis", "Incompetent lower oesophageal sphincter", "Acid reflux, oesophagitis and strictures"],
      model: "Fibrosis and atrophy of oesophageal smooth muscle weaken peristalsis so food is not cleared, and the lower sphincter loses tone so acid refluxes freely; chronic reflux causes oesophagitis and strictures that worsen dysphagia.",
      rule: "Stiff oesophagus, open sphincter.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman with long-standing Raynaud, sclerodactyly and telangiectasia becomes breathless on exertion. Her lung fields are clear on CT but gas transfer has fallen sharply.",
      prompt: "What complication should you suspect?",
      keyPoints: ["Limited cutaneous systemic sclerosis", "Isolated fall in gas transfer", "Normal lung parenchyma", "Pulmonary arterial hypertension"],
      model: "Pulmonary arterial hypertension. Arrange echocardiography and refer to a specialist centre for right heart catheterisation.",
      answerLabel: "Pulmonary arterial hypertension",
      rule: "Limited SSc, low gas transfer, clear lungs: think PAH.",
    },
    q3: {
      kind: "investigation",
      stem: "A 50-year-old woman has rapidly spreading skin thickening over her upper arms and chest and a new dry cough.",
      lead: "Which antibody is most associated with her lung complication?",
      options: [
        { text: "Anti-Scl-70 (anti-topoisomerase I)", why: "Correct. Linked to diffuse disease and interstitial lung disease." },
        { text: "Anti-centromere", why: "Linked to limited disease and pulmonary arterial hypertension.", errorType: "discrimination" },
        { text: "Anti-Jo-1", why: "Linked to antisynthetase syndrome in myositis.", errorType: "knowledge" },
        { text: "Anti-dsDNA", why: "Specific for SLE.", errorType: "knowledge" },
        { text: "Anti-U1 RNP", why: "Defines MCTD.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Anti-Scl-70 marks diffuse disease with high risk of lung fibrosis; anti-RNA polymerase III marks renal crisis risk.",
      rule: "Scl-70: skin spreads, lungs scar.",
    },
    q4: {
      kind: "management",
      stem: "A man with diffuse systemic sclerosis has a blood pressure of 200/115 mmHg and rising creatinine.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "An ACE inhibitor, titrated up", why: "Correct. ACE inhibition is the key treatment for scleroderma renal crisis." },
        { text: "High-dose prednisolone", why: "Steroids can precipitate renal crisis.", errorType: "knowledge" },
        { text: "Stop all antihypertensives because of AKI", why: "Uncontrolled hypertension drives renal damage.", errorType: "application" },
        { text: "A thiazide diuretic alone", why: "Does not address the renin-driven mechanism.", errorType: "mechanism" },
        { text: "Plasma exchange", why: "Not the standard first treatment.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Renal crisis is renin-driven; ACE inhibitors transformed survival and are continued even if creatinine rises.",
      rule: "Renal crisis: ACE inhibitor.",
    },
    q5: {
      kind: "discrimination",
      stem: "A woman has Raynaud, puffy swollen fingers, inflammatory arthritis and proximal muscle weakness. ANA is strongly positive in a speckled pattern.",
      lead: "Which antibody would best support the most likely diagnosis?",
      options: [
        { text: "High-titre anti-U1 RNP", why: "Correct. Defines mixed connective tissue disease." },
        { text: "Anti-centromere", why: "Limited cutaneous systemic sclerosis.", errorType: "discrimination" },
        { text: "Anti-Smith", why: "Specific for SLE.", errorType: "discrimination" },
        { text: "Anti-CCP", why: "Rheumatoid arthritis.", errorType: "knowledge" },
        { text: "Anti-mitochondrial", why: "Primary biliary cholangitis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "MCTD overlaps SLE, systemic sclerosis and myositis and is defined by high-titre anti-U1 RNP.",
      rule: "Overlap plus U1 RNP: MCTD.",
    },
  },
  levels: {
    "Genetic susceptibility, female sex, environmental exposures": { beginner: "Genes and exposures" },
    "Endothelial injury and small-vessel vasculopathy": { beginner: "Tiny blood vessels are damaged" },
    "Fibroblast activation and excess collagen": { beginner: "Too much scar tissue is made" },
    "Raynaud phenomenon and digital ulcers": { beginner: "White cold fingers and sores" },
    "Sclerodactyly, tight facial skin, calcinosis, telangiectasia": { beginner: "Tight shiny skin" },
    "Oesophageal dysmotility and reflux": { beginner: "Food sticks and heartburn" },
    "ANA with anti-centromere, anti-Scl-70, anti-RNA polymerase III or anti-U1 RNP": { beginner: "Antibody tests show the type" },
    "Interstitial lung disease and pulmonary arterial hypertension": { beginner: "Scarred lungs and strained heart" },
    "Scleroderma renal crisis": { beginner: "Sudden kidney failure with high blood pressure" },
  },
  enquiry: {
    opening: "Before ACE inhibitors, scleroderma renal crisis was usually fatal within months. Now most patients survive.",
    questions: [
      {
        question: "Can fibrosis in systemic sclerosis be reversed, or only slowed?",
        status: "emerging",
        answer: {
          beginner: "Some skin softening happens over time, but once organs are badly scarred they rarely recover. New treatments aim to stop the scarring early.",
          student: "Skin thickening in diffuse disease often peaks and then partly regresses; immunosuppression and antifibrotic agents can slow lung decline, and stem cell transplantation can improve skin in selected patients.",
          advanced: "Whether established myofibroblast-driven fibrosis can be reversed in internal organs is uncertain; evidence of regression is strongest for skin and weakest for lung and heart.",
        },
        discriminate: "Serial biopsy or imaging that tracks collagen content, not just function, would show true reversal rather than slowed progression.",
        limits: "Skin naturally improves in late diffuse disease, which confounds trials; lung function changes are small and variable.",
        claims: ["MSK-SSC-010"],
      },
    ],
  },
  sources: [S.bsrSsc2024, S.cksRaynaud, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-SSC-010", text: "Pathogenesis of systemic sclerosis (vasculopathy, autoimmunity, fibroblast activation, TGF-beta); limited and diffuse subsets and CREST features; antibody associations (anti-centromere with limited disease and pulmonary arterial hypertension, anti-Scl-70 with diffuse disease and ILD, anti-RNA polymerase III with renal crisis, anti-U1 RNP with MCTD); oesophageal and small bowel dysmotility; renal crisis mechanism and steroid precipitation; morphoea; natural history of skin thickening. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-SSC-001", text: "Raynaud phenomenon is cold- or stress-induced episodic vasospasm of the digits with clearly demarcated blanching (needed for the diagnosis), then cyanosis and/or erythema. Primary in 80 to 90%; secondary (10 to 20%) to connective tissue disease (particularly systemic sclerosis), obstructive vascular disease, drugs or vibration, more likely with onset over 30 or painful, asymmetrical episodes, and can cause ulceration, necrosis and gangrene. Examine digits, skin, nails (including nailfold capillaries), pulses and blood pressure in both arms; bloods: full blood count, inflammatory markers, thyroid function and ANA. Admit or refer urgently for critical ischaemia, severe ulceration or infection, or suspected occlusive vascular disease; refer to rheumatology for suspected secondary disease or frequent severe episodes; paediatric referral at 12 years or under. Lifestyle: avoid cold and triggers, keep warm, stop smoking, manage stress; oral nifedipine first line if bothersome symptoms persist.", source: "nice-cks-raynauds-phenomenon", locator: "CKS Raynaud's phenomenon: Summary", review: "unreviewed" },
    { id: "MSK-SSC-002", text: "BSR 2024 systemic sclerosis (executive summary): use classification criteria, skin and autoantibody subsets to stratify risk, and nailfold capillaroscopy at first assessment. Consider mycophenolate (or methotrexate) for early diffuse skin disease, with specialist-centre assessment. Screen everyone for ILD with baseline HRCT and lung function (repeat lung function every 3 to 6 months in the first years); mycophenolate first line for SSc-ILD, nintedanib for progressive fibrosis. Screen annually for pulmonary arterial hypertension (lung function, echocardiography, NT-proBNP, DETECT tool) and for primary heart involvement (ECG, echo, troponin, NT-proBNP); PAH is confirmed by right heart catheterisation and treated through a designated pulmonary hypertension centre (PDE5 inhibitors, endothelin receptor antagonists, prostanoids, selexipag, riociguat; never riociguat with a PDE5 inhibitor; no warfarin). New digital necrosis or critical ischaemia is an emergency (assess within 48 hours); sildenafil or tadalafil first line for digital ulcers, IV prostanoids considered. For Raynaud consider calcium channel blockers, then PDE5 inhibitors or IV prostanoids. Reflux: PPI or H2 blocker, prokinetics. Renal crisis: start or continue an ACE inhibitor and titrate to maximum, add other antihypertensives as needed; minimise glucocorticoids in adults because of renal crisis risk.", source: "bsr-ssc-2024", locator: "Executive summary, sections I to III", review: "unreviewed" },
    { id: "MSK-SSC-020", text: "ANA and specific antibodies, renal function, urine and blood pressure; nailfold capillaroscopy; lung function with gas transfer, HRCT and echocardiography for screening; right heart catheterisation to confirm pulmonary hypertension; ACE inhibitor for renal crisis; calcium-channel blocker for Raynaud and prostanoids for critical ischaemia; proton pump inhibitor for reflux; mycophenolate or cyclophosphamide for skin and lung, antifibrotics for progressive fibrosis; avoid high-dose steroids; specialist pulmonary hypertension therapy; stem cell transplantation in selected cases. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
