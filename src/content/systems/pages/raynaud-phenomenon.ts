import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Raynaud phenomenon, primary and secondary. Teaching draft, not clinically reviewed.
 * No UK guideline was read for this page: investigation and management are general UK teaching and flagged unchecked.
 */
export const raynaudPhenomenon: TopicPage = {
  slug: "raynaud-phenomenon",
  vignette: {
    text:
      "A 22-year-old woman says that when she takes food from the freezer or waits at a cold bus stop, several fingers on both hands go stark white with a sharp line across them, then blue and numb. As they warm they turn bright red and throb. This has happened every winter since her early teens. Between attacks her fingers look normal, she has no sores or skin tightening, and she feels well. Her mother has the same problem.",
    question: "Why do the fingers change colour in three stages, and what features would make you worry about an underlying disease?",
    reveal:
      "Primary Raynaud phenomenon. Exaggerated constriction of the small digital arteries in response to cold or stress stops blood flow (white), the stagnant blood loses oxygen (blue), and rewarming brings a rush of blood (red). Young onset, symmetry, a family history, normal examination and no ulcers point to the primary form. Late onset, asymmetry, ulcers, skin changes or systemic symptoms suggest secondary Raynaud, most often due to a connective tissue disease such as systemic sclerosis.",
  },
  summary: {
    beginner:
      "Raynaud phenomenon is when the fingers or toes go white, then blue, then red in the cold or with stress, because the small blood vessels clamp down too hard. It is common and usually harmless, especially in young women. Sometimes it is a sign of another condition, such as scleroderma. Keeping warm is the main treatment, with tablets that open the vessels if needed.",
    student:
      "Raynaud phenomenon is episodic digital ischaemia from vasospasm triggered by cold or emotion, with colour change (white, blue, red). Primary Raynaud (formerly Raynaud disease) is common, typically begins in teenagers or young women, is symmetrical, has no tissue damage, a negative antinuclear antibody (ANA) and normal nailfold capillaries. Secondary Raynaud is associated with systemic sclerosis (in most cases), systemic lupus erythematosus, Sjogren syndrome, dermatomyositis, mixed connective tissue disease, vibration injury (hand-arm vibration syndrome), drugs (beta-blockers, ergotamine, some chemotherapy), cervical rib or thoracic outlet obstruction, hypothyroidism and cryoglobulinaemia. Red flags for secondary disease: onset after about 30, asymmetry, digital ulcers or pitting, abnormal nailfold capillaries, positive ANA and systemic features. Management: keep the whole body warm, gloves, stop smoking, avoid triggering drugs; a dihydropyridine calcium-channel blocker such as nifedipine first line; specialist vasodilators and intravenous prostanoid for severe or ulcerating disease.",
    advanced:
      "Primary Raynaud is a functional disorder of exaggerated alpha-2 adrenoceptor-mediated vasoconstriction in otherwise normal vessels. Secondary Raynaud, particularly in systemic sclerosis, is superimposed on structural vasculopathy with intimal proliferation and capillary loss, so spasm can cause infarction and ulcers. Nailfold capillaroscopy and autoantibodies together are strong predictors of which patients with apparently primary Raynaud later develop a connective tissue disease.",
  },
  normal: {
    beginner: "In the cold, blood vessels in the fingers narrow a little to keep heat in the body, then open again when warm.",
    student:
      "Digital skin blood flow is controlled mainly by sympathetic vasoconstriction via alpha-adrenoceptors, balanced by endothelial vasodilators such as nitric oxide and prostacyclin. Cooling enhances alpha-2 mediated constriction to conserve core heat.",
    advanced: "Arteriovenous anastomoses in the fingertips allow large swings in flow for thermoregulation without causing tissue ischaemia in health.",
  },
  keyPoints: [
    "White, blue, red fingers in the cold: Raynaud phenomenon.",
    "Primary: young, symmetrical, no ulcers, negative ANA, normal nailfold capillaries.",
    "Secondary: late onset, asymmetry, ulcers, abnormal capillaries, positive ANA; think systemic sclerosis.",
    "Keep warm, stop smoking, avoid beta-blockers; nifedipine first line.",
    "Digital ulcer or persistent ischaemia: urgent specialist referral.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Cold or emotional stress",
      why: {
        beginner: "Cold weather, cold objects or stress set off an attack.",
        student: "Cooling and sympathetic activation; vibration and some drugs can also provoke attacks.",
      },
      claims: ["MSK-RAY-010"],
    },
    {
      id: "spasm",
      kind: "process",
      label: "Exaggerated digital artery vasospasm",
      from: [{ id: "trigger", verb: "provokes", type: "causes" }],
      why: {
        beginner: "The small finger arteries clamp down much harder than normal.",
        student: "Increased alpha-2 adrenoceptor sensitivity and reduced endothelial vasodilators; in secondary disease, structural narrowing adds to the spasm.",
      },
      claims: ["MSK-RAY-010"],
    },
    {
      id: "white",
      kind: "sign",
      label: "Pallor: white fingers",
      from: [{ id: "spasm", verb: "stops flow, causing", type: "causes" }],
      why: "No blood enters the digit, so it turns white with a clear line of demarcation; numbness and clumsiness follow.",
      claims: ["MSK-RAY-010"],
    },
    {
      id: "blue",
      kind: "sign",
      label: "Cyanosis: blue fingers",
      from: [{ id: "white", verb: "as oxygen is used up becomes", type: "causes" }],
      predict: "Why should the fingers turn blue during an attack if no new blood is entering them?",
      why: {
        beginner: "The little blood left in the finger runs out of oxygen and looks blue.",
        student: "Stagnant blood in venules and capillaries is deoxygenated by the tissue.",
      },
      claims: ["MSK-RAY-010"],
    },
    {
      id: "red",
      kind: "symptom",
      label: "Rubor and throbbing pain on rewarming",
      from: [{ id: "blue", verb: "on rewarming gives way to", type: "causes" }],
      why: {
        beginner: "When the vessels open again blood rushes in, the fingers go red and throb or tingle.",
        student: "Reactive hyperaemia as vasospasm relaxes; not every patient has all three phases.",
      },
      claims: ["MSK-RAY-010"],
    },
    {
      id: "secondary",
      kind: "process",
      label: "Underlying structural vasculopathy in secondary Raynaud",
      from: [{ id: "spasm", verb: "is worsened by", type: "worsens" }],
      why: {
        beginner: "In some people the vessels are already damaged by another disease, so attacks are more severe.",
        student: "Systemic sclerosis and other connective tissue diseases cause intimal thickening and capillary loss; vibration injury and arterial obstruction act similarly.",
      },
      claims: ["MSK-RAY-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Abnormal nailfold capillaries and positive ANA",
      from: [{ id: "secondary", verb: "is shown by", type: "reveals" }],
      why: "Dilated or missing capillary loops and positive autoantibodies point to secondary Raynaud and predict later connective tissue disease.",
      claims: ["MSK-RAY-010", "MSK-RAY-020"],
    },
    {
      id: "ulcer",
      kind: "complication",
      label: "Digital ulcers, infection and gangrene",
      from: [{ id: "secondary", verb: "with prolonged ischaemia causes", type: "risk" }],
      why: {
        beginner: "If blood supply stays poor, painful sores and even tissue death can occur.",
        student: "Fingertip pitting scars, ulcers, osteomyelitis and critical digital ischaemia; almost exclusive to secondary Raynaud.",
      },
      claims: ["MSK-RAY-010"],
    },
  ],
  mindMap: [
    { label: "Colour phases", items: ["White (ischaemia)", "Blue (deoxygenation)", "Red (reperfusion)"] },
    { label: "Primary features", items: ["Young onset", "Symmetrical", "No ulcers", "Negative ANA", "Normal capillaries", "Family history"] },
    { label: "Secondary causes", items: ["Systemic sclerosis", "SLE", "Sjogren syndrome", "Dermatomyositis", "Vibration injury", "Beta-blockers", "Cervical rib", "Cryoglobulinaemia", "Hypothyroidism"] },
    { label: "Treatment", items: ["Keep warm", "Stop smoking", "Avoid triggers", "Nifedipine", "Specialist vasodilators", "Intravenous prostanoid"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fingers or toes turning white then blue then red in the cold", node: "white", presents: ["cold-red-painful-digits"], claims: ["MSK-RAY-010"] },
      { text: "Numbness and tingling during attacks; throbbing on rewarming", node: "red", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Painful fingertip sores", node: "ulcer", presents: ["skin-ulcer-s"] },
      { text: "Joint pain, rash, dry eyes, swallowing difficulty or breathlessness (secondary disease)", node: "secondary", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
    ],
    signs: [
      { text: "Normal hands between attacks in primary Raynaud", node: "spasm" },
      { text: "Pitting scars, ulcers, sclerodactyly, telangiectasia, dilated nailfold capillaries in secondary Raynaud", node: "secondary", presents: ["nail-abnormalities"] },
      { text: "Blue digits during an attack", node: "blue", presents: ["cyanosis"] },
    ],
    labs: [
      { text: "ANA positive and specific antibodies in secondary disease", node: "tests" },
      { text: "Abnormal nailfold capillaroscopy", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical history and examination including nailfold capillaries, pulses and blood pressure in both arms",
        shows: {
          beginner: "The story and a look at the hands usually tell whether it is the simple or the secondary type.",
          student: "Age of onset, symmetry, ulcers, skin changes and systemic features; unequal arm pressures or absent pulses suggest an arterial cause.",
        },
        node: "spasm",
        claims: ["MSK-RAY-001"],
      },
      { test: "FBC, ESR or CRP, renal and thyroid function, ANA", shows: "Screens for connective tissue disease, inflammation and hypothyroidism.", node: "tests", claims: ["MSK-RAY-001"] },
    ],
    confirmatory: [
      { test: "Nailfold capillaroscopy and specific autoantibodies (anti-centromere, anti-Scl-70, others)", shows: "Distinguish secondary from primary Raynaud and identify the likely disease.", node: "tests", claims: ["MSK-RAY-020"] },
    ],
    definitive: [
      { test: "Cryoglobulins, protein electrophoresis, chest or thoracic outlet imaging and arterial imaging when indicated", shows: "Investigates cryoglobulinaemia, paraproteins, cervical rib and arterial disease in atypical or unilateral cases.", node: "secondary", claims: ["MSK-RAY-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Digital ulceration, persistent ischaemia or gangrene: same-day or urgent specialist referral; treat infection; intravenous prostanoid may be needed", claims: ["MSK-RAY-001", "MSK-RAY-020"] },
    ],
    firstLine: [
      { action: "Keep the whole body warm (gloves, layers, hand warmers), stop smoking, manage stress, and avoid vibrating tools", claims: ["MSK-RAY-001"] },
      { action: "Review and stop drugs that can worsen it, such as non-selective beta-blockers where possible", claims: ["MSK-RAY-001", "MSK-RAY-020"] },
    ],
    definitive: [
      { action: "If symptoms affect daily life: a dihydropyridine calcium-channel blocker such as nifedipine (side effects include flushing, headache, ankle swelling)", claims: ["MSK-RAY-001", "MSK-RAY-020"] },
      { action: "Secondary Raynaud: refer to rheumatology and treat the underlying disease", claims: ["MSK-RAY-001"] },
    ],
    escalation: [
      { action: "Specialist options for refractory disease: phosphodiesterase-5 inhibitors, other vasodilators, intravenous prostanoid, endothelin receptor antagonists for recurrent ulcers in systemic sclerosis, and occasionally digital sympathectomy or botulinum toxin", claims: ["MSK-RAY-020"] },
    ],
  },
  reasoning: [
    { answer: "Sympathetic tone and endothelial dilators balance digital blood flow to conserve heat without causing ischaemia." },
    { answer: "Digital arteries constrict excessively in response to cold or stress; in secondary disease they are also structurally narrowed." },
    { answer: "Flow stops, the fingers turn white, then blue as oxygen is used, then red as blood returns; prolonged ischaemia causes ulcers." },
    { answer: "Episodic, well-demarcated colour change of fingers or toes, with numbness and throbbing on rewarming." },
    { answer: "Acrocyanosis, chilblains, embolic digital ischaemia, thoracic outlet obstruction, cryoglobulinaemia, vasculitis, Buerger disease." },
    { answer: "Digital ulcers or gangrene, unilateral or single-digit ischaemia, late onset, and systemic features of connective tissue disease." },
    { answer: "Prevent spasm with warmth and avoiding triggers, dilate vessels with a calcium-channel blocker, and treat any underlying disease." },
    { answer: "Features of secondary disease, ulcers, or failure of first-line treatment escalate to specialist care." },
  ],
  twist: {
    change: "A 48-year-old woman develops Raynaud for the first time. Her fingers have become puffy, she has a small ulcer on one fingertip and she has heartburn.",
    consequence: "Late onset with an ulcer and other symptoms points to secondary Raynaud, most likely early systemic sclerosis. She needs ANA, specific antibodies, nailfold capillaroscopy and rheumatology referral, and urgent care for the ulcer.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain the sequence of colour changes in a Raynaud attack.",
      prompt: "What happens to blood flow and oxygen in each phase?",
      keyPoints: ["Vasospasm stops arterial inflow: white", "Remaining blood deoxygenates: blue", "Spasm relaxes, reactive hyperaemia: red", "Not every patient has all three phases"],
      model: "Vasospasm stops inflow so the digit blanches white. The small amount of blood left is deoxygenated by the tissue, so the digit turns blue. When the spasm relaxes, a surge of reactive hyperaemia makes it red and throbbing.",
      rule: "White, blue, red: no flow, no oxygen, rush back.",
    },
    q2: {
      kind: "recognition",
      stem: "A 52-year-old man who uses a pneumatic drill at work has white, numb fingertips in the cold that began five years ago.",
      prompt: "What is the likely cause?",
      keyPoints: ["Late onset", "Occupational vibration exposure", "Secondary Raynaud", "Hand-arm vibration syndrome"],
      model: "Secondary Raynaud from hand-arm vibration syndrome. It is a reportable occupational disease, and reducing vibration exposure is part of management.",
      answerLabel: "Hand-arm vibration syndrome",
      rule: "Vibrating tools plus white fingers: occupational Raynaud.",
    },
    q3: {
      kind: "discrimination",
      stem: "Which feature most strongly suggests secondary rather than primary Raynaud?",
      lead: "Choose one.",
      options: [
        { text: "Digital pitting scars and ulcers", why: "Correct. Tissue damage indicates structural vasculopathy, typical of secondary disease." },
        { text: "Onset at age 15", why: "Typical of primary Raynaud.", errorType: "threshold" },
        { text: "Symmetrical involvement of both hands", why: "Typical of primary Raynaud.", errorType: "discrimination" },
        { text: "Family history of Raynaud", why: "Supports primary Raynaud.", errorType: "discrimination" },
        { text: "Triggering by emotional stress", why: "Occurs in both forms.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Ulcers, late onset, asymmetry, abnormal capillaries and positive ANA point to secondary Raynaud.",
      rule: "Tissue damage means secondary.",
    },
    q4: {
      kind: "management",
      stem: "A 25-year-old woman with primary Raynaud still has frequent painful attacks despite gloves, layers and stopping smoking.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Nifedipine", why: "Correct. A dihydropyridine calcium-channel blocker is first-line drug treatment." },
        { text: "Propranolol", why: "Beta-blockers can worsen vasospasm.", errorType: "mechanism" },
        { text: "Verapamil", why: "A rate-limiting calcium-channel blocker with little peripheral vasodilator effect.", errorType: "discrimination" },
        { text: "Intravenous prostanoid", why: "Reserved for severe or ulcerating disease.", errorType: "sequencing" },
        { text: "Digital sympathectomy", why: "A last resort for refractory disease.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Nifedipine relaxes vascular smooth muscle; side effects include flushing, headache and ankle swelling.",
      rule: "Raynaud drug first line: nifedipine.",
    },
    q5: {
      kind: "investigation",
      stem: "A 35-year-old woman has new Raynaud with puffy fingers. Examination is otherwise normal.",
      lead: "Which test best helps predict whether she will develop systemic sclerosis?",
      options: [
        { text: "Nailfold capillaroscopy with ANA and specific antibodies", why: "Correct. Abnormal capillaries and scleroderma-specific antibodies strongly predict progression." },
        { text: "Chest X-ray", why: "Does not stratify connective tissue disease risk.", errorType: "application" },
        { text: "Rheumatoid factor alone", why: "Non-specific.", errorType: "knowledge" },
        { text: "Cold provocation test alone", why: "Confirms vasospasm but does not predict disease.", errorType: "discrimination" },
        { text: "Arterial Doppler of the legs", why: "Not relevant to digital vasospasm.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Capillaroscopy and autoantibodies together identify early systemic sclerosis in people presenting with Raynaud.",
      rule: "Raynaud: look at the capillaries and the antibodies.",
    },
  },
  levels: {
    "Cold or emotional stress": { beginner: "Cold or stress" },
    "Exaggerated digital artery vasospasm": { beginner: "Finger arteries clamp down" },
    "Pallor: white fingers": { beginner: "Fingers go white" },
    "Cyanosis: blue fingers": { beginner: "Fingers go blue" },
    "Rubor and throbbing pain on rewarming": { beginner: "Fingers go red and throb" },
    "Underlying structural vasculopathy in secondary Raynaud": { beginner: "Vessels already damaged by another disease" },
    "Abnormal nailfold capillaries and positive ANA": { beginner: "Tests show the other disease" },
    "Digital ulcers, infection and gangrene": { beginner: "Sores and tissue death" },
  },
  enquiry: {
    opening: "Raynaud is common, yet only a minority of people with it ever develop a connective tissue disease.",
    questions: [
      {
        question: "Why do some people have exaggerated cold-induced vasospasm without any underlying disease?",
        status: "debated",
        answer: {
          beginner: "Their finger blood vessels seem to over-react to cold and stress, perhaps because of the way their nerves and vessel muscle respond, and it runs in families.",
          student: "Increased alpha-2 adrenoceptor activity in digital arteries, altered sensory nerve signalling and endothelial imbalance have been proposed; heritability and female predominance suggest genetic and hormonal factors.",
          advanced: "No single defect explains primary Raynaud; studies show heterogeneous findings across adrenergic, neural and endothelial pathways, and oestrogen effects on alpha-2 receptor expression are one hypothesis.",
        },
        discriminate: "Comparing receptor function in digital arteries from affected and unaffected relatives would test inherited adrenergic hypersensitivity.",
        limits: "Digital vessels are hard to sample, and many studies use forearm or skin models that may not reflect finger arteries.",
        claims: ["MSK-RAY-010"],
      },
    ],
  },
  sources: [S.cksRaynaud, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-RAY-010", text: "Physiology of digital vasoconstriction and the triphasic colour change; alpha-2 adrenoceptor hypersensitivity in primary Raynaud; features distinguishing primary from secondary Raynaud; secondary causes (connective tissue diseases, vibration, drugs, cervical rib, cryoglobulinaemia, hypothyroidism); structural vasculopathy and digital ulcers in systemic sclerosis; predictive value of capillaroscopy and autoantibodies. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-RAY-001", text: "Raynaud phenomenon is cold- or stress-induced episodic vasospasm of the digits with clearly demarcated blanching (needed for the diagnosis), then cyanosis and/or erythema. Primary in 80 to 90%; secondary (10 to 20%) to connective tissue disease (particularly systemic sclerosis), obstructive vascular disease, drugs or vibration, more likely with onset over 30 or painful, asymmetrical episodes, and can cause ulceration, necrosis and gangrene. Examine digits, skin, nails (including nailfold capillaries), pulses and blood pressure in both arms; bloods: full blood count, inflammatory markers, thyroid function and ANA. Admit or refer urgently for critical ischaemia, severe ulceration or infection, or suspected occlusive vascular disease; refer to rheumatology for suspected secondary disease or frequent severe episodes; paediatric referral at 12 years or under. Lifestyle: avoid cold and triggers, keep warm, stop smoking, manage stress; oral nifedipine first line if bothersome symptoms persist.", source: "nice-cks-raynauds-phenomenon", locator: "CKS Raynaud's phenomenon: Summary", review: "unreviewed" },
    { id: "MSK-RAY-020", text: "Capillaroscopy and specific autoantibodies; cryoglobulins, electrophoresis and imaging; intravenous prostanoid; avoiding vibrating tools and drugs such as beta-blockers; specialist options for refractory disease. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
