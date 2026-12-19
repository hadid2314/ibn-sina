import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cold, red or painful digits: Raynaud phenomenon (primary and secondary), acute digital ischaemia, chilblains and
 * related causes. Teaching draft, not clinically reviewed. Investigation and management points come from general UK
 * teaching and have not yet been checked against UK guidance.
 */
export const coldRedPainfulDigits: TopicPage = {
  slug: "cold-red-painful-digits",
  vignette: {
    text:
      "A 42-year-old woman says that for the past year her fingers go white, then blue, when she takes food from the freezer, and throb red and painful as they warm up. Recently she has had a small painful sore on the tip of her right index finger, her fingers feel tight and puffy, and food sometimes sticks when she swallows. Her radial pulses are normal.",
    question: "Is this the harmless form of the problem, and what would you test first?",
    reveal:
      "This is Raynaud phenomenon, but with features of a secondary cause: onset in adult life rather than adolescence, a digital ulcer, skin tightening and swallowing difficulty point to systemic sclerosis. Small digital arteries are both spasming and structurally narrowed. Check antinuclear antibodies (with the specific systemic sclerosis antibodies), inflammatory markers and a full blood count, look at the nailfold capillaries, and refer to rheumatology. Keep her hands and body warm, advise stopping smoking if relevant, and start a calcium-channel blocker such as nifedipine.",
  },
  summary: {
    beginner:
      "In the cold, the small arteries in the fingers and toes tighten to save heat. In Raynaud phenomenon they overreact: the fingers turn white, then blue, then red and painful as blood rushes back. Most people have a harmless form. In some it is a sign of another illness, such as a disease of the immune system, and sores or blackened fingertips mean the blood supply is seriously short.",
    student:
      "Episodic digital vasospasm triggered by cold or emotion gives the triphasic colour change: white (ischaemia), blue (deoxygenation), red (reactive hyperaemia). Primary Raynaud: younger onset, symmetrical, no ulcers or gangrene, normal nailfold capillaries, negative antinuclear antibodies (ANA). Secondary Raynaud: later onset, asymmetry, digital ulcers or pitting, abnormal nailfold capillaries, positive ANA, systemic features; causes include systemic sclerosis, systemic lupus erythematosus (SLE), vibration injury, medicines (beta-blockers) and cryoglobulinaemia. Other causes of cold or painful digits: embolism (atrial fibrillation, proximal atheroma), vasculitis, chilblains, frostbite and, for hot red burning digits, erythromelalgia. Treat with warmth and smoking cessation, then a calcium-channel blocker (nifedipine); refer secondary disease to rheumatology and acute digital ischaemia urgently.",
    advanced:
      "Primary Raynaud is a functional disorder of alpha-2 adrenergic and cold-sensitive signalling in otherwise normal vessels. In systemic sclerosis, vasospasm is superimposed on intimal proliferation and capillary loss (dropout and giant capillaries on capillaroscopy), so attacks become prolonged and digits ulcerate even when warm. Raynaud can precede other features of systemic sclerosis by years, which is why capillaroscopy and autoantibodies identify people at risk early.",
  },
  normal: {
    beginner: "Fingers and toes help control body heat. In the cold their blood vessels narrow to keep warmth in the body; in warmth they open up.",
    student:
      "Digital skin has dense sympathetic innervation and arteriovenous anastomoses. Cold increases alpha-2 adrenoceptor mediated vasoconstriction, reducing skin blood flow to conserve core heat; warming reverses it.",
    advanced: "Cold enhances alpha-2C receptor translocation to the smooth muscle membrane, explaining why digital vessels respond to cold more than other beds. Endothelial nitric oxide and prostacyclin oppose the constriction.",
  },
  keyPoints: [
    "White, then blue, then red on rewarming: Raynaud phenomenon.",
    "Young, symmetrical, no ulcers, normal capillaries, negative ANA: primary Raynaud.",
    "Digital ulcers, skin tightening, later onset or positive ANA: secondary Raynaud; refer to rheumatology.",
    "A single persistently white, painful or blackening digit: acute digital ischaemia, refer urgently.",
    "Treatment: keep warm, stop smoking, avoid beta-blockers; nifedipine if needed.",
  ],
  mechanism: [
    {
      id: "cold",
      kind: "trigger",
      label: "Digital arteries constrict in the cold to save heat",
      why: {
        beginner: "Cold makes the small arteries in fingers and toes tighten to keep the body warm.",
        student: "Sympathetic and alpha-2 adrenoceptor mediated vasoconstriction reduces digital flow; emotion triggers the same pathway.",
      },
      claims: ["CVP-CRD-010"],
    },
    {
      id: "spasm",
      kind: "process",
      label: "Exaggerated vasospasm (Raynaud phenomenon)",
      from: [{ id: "cold", verb: "is exaggerated into", type: "causes" }],
      predict: "Why does the finger turn red and painful after it goes white?",
      why: {
        beginner: "The arteries clamp down far too hard and shut the blood off completely for a while.",
        student: "An exaggerated response closes the digital arteries; in primary Raynaud the vessels are otherwise normal.",
      },
      claims: ["CVP-CRD-010"],
    },
    {
      id: "colour",
      kind: "symptom",
      label: "White, then blue, then red and painful digits",
      from: [{ id: "spasm", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "White when the blood stops, blue as the trapped blood uses its oxygen, red and throbbing when blood rushes back.",
        student: "Pallor (ischaemia), cyanosis (deoxygenation of stagnant blood), then rubor with pain and tingling from reactive hyperaemia. Sharply demarcated, often starting in one finger.",
      },
      claims: ["CVP-CRD-010"],
    },
    {
      id: "structural",
      kind: "process",
      label: "Damaged small vessels (systemic sclerosis, lupus, vibration)",
      from: [{ id: "cold", verb: "is worsened when", type: "worsens" }],
      why: {
        beginner: "In some illnesses the small vessel walls thicken, so even normal tightening shuts them off.",
        student: "Secondary Raynaud: intimal proliferation and capillary loss in systemic sclerosis; immune-complex vasculitis in SLE; endothelial and nerve damage from vibrating tools; cryoglobulins or high viscosity; beta-blockers and some chemotherapy.",
      },
      claims: ["CVP-CRD-010"],
    },
    {
      id: "autoab",
      kind: "lab",
      label: "Positive ANA and abnormal nailfold capillaries",
      from: [{ id: "structural", verb: "is revealed by", type: "reveals" }],
      why: {
        beginner: "Blood tests for immune-system disease and a magnified look at the nail-fold vessels show whether another illness lies behind it.",
        student: "ANA, with anti-centromere and anti-topoisomerase (Scl-70) antibodies for systemic sclerosis; capillaroscopy shows dilated or giant loops, haemorrhages and dropout. Both are normal in primary Raynaud.",
      },
      claims: ["CVP-CRD-010", "CVP-CRD-020"],
    },
    {
      id: "embolus",
      kind: "process",
      label: "Emboli or thrombus block a digital artery",
      from: [{ id: "cold", verb: "is bypassed when", type: "causes" }],
      why: {
        beginner: "A clot from the heart or a damaged artery lodges in a finger or toe artery.",
        student: "Embolism from atrial fibrillation, a proximal aneurysm or ulcerated plaque (including cholesterol emboli after angiography), thoracic outlet compression, vasculitis or a hypercoagulable state. Usually one or a few digits, persistent rather than episodic.",
      },
      claims: ["CVP-CRD-010"],
    },
    {
      id: "chilblain",
      kind: "process",
      label: "Cold-induced inflammation of skin vessels (chilblains)",
      from: [{ id: "cold", verb: "can inflame", type: "causes" }],
      why: {
        beginner: "Damp cold makes itchy, purple-red swollen patches on toes or fingers that settle over two to three weeks if you keep warm.",
        student: "Perniosis: an inflammatory response to non-freezing cold giving tender, itchy violaceous papules hours after exposure. Persistent or atypical lesions suggest lupus (chilblain lupus).",
      },
      claims: ["CVP-CRD-010", "CVP-CRD-002"],
    },
    {
      id: "ulcer",
      kind: "complication",
      label: "Digital ulcers, pitting scars or gangrene",
      from: [
        { id: "structural", verb: "can cause", type: "risk" },
        { id: "embolus", verb: "can cause", type: "risk" },
      ],
      why: "Prolonged or fixed ischaemia causes painful fingertip ulcers, pitting scars, infection and gangrene. A digit that stays white or dark is critical ischaemia.",
      claims: ["CVP-CRD-010", "CVP-CRD-020"],
    },
  ],
  mindMap: [
    { label: "Vasospastic", items: ["Primary Raynaud", "Secondary Raynaud: systemic sclerosis", "SLE and other connective tissue disease", "Vibration injury", "Beta-blockers and other drugs"] },
    { label: "Occlusive", items: ["Embolism (atrial fibrillation, aneurysm)", "Atherosclerosis", "Vasculitis", "Thoracic outlet syndrome", "Cryoglobulinaemia", "Hyperviscosity"] },
    { label: "Inflammatory or thermal", items: ["Chilblains", "Frostbite", "Erythromelalgia (hot, red, burning)"] },
    { label: "Red flags", items: ["Digital ulcer or gangrene", "Single persistently white digit", "Asymmetry", "Skin thickening, swallowing difficulty, rash or joint pain", "Absent pulse"] },
    { label: "Key tests", items: ["Full blood count", "ESR and CRP", "ANA and specific antibodies", "Nailfold capillaroscopy", "Arterial duplex", "ECG for atrial fibrillation"] },
  ],
  presentation: {
    symptoms: [
      { text: "Episodes of white then blue then red fingers in the cold or with stress", node: "colour" },
      { text: "Tight skin, swallowing difficulty, heartburn, joint pain, rash or dry eyes", node: "structural", presents: ["swallowing-problems", "joint-pain-swelling-stiffness-acute-and-chronic", "skin-rash-acute-and-chronic"] },
      { text: "Sudden, persistent pain and pallor in one or a few digits", node: "embolus", claims: ["CVP-CRD-020"] },
      { text: "Itchy purple-red swellings on toes after damp cold", node: "chilblain", presents: ["pruritus"], claims: ["CVP-CRD-002"] },
      { text: "Use of vibrating tools; beta-blocker use", node: "structural" },
    ],
    signs: [
      { text: "Sharply demarcated pallor or cyanosis of digits", node: "colour", presents: ["cyanosis"] },
      { text: "Fingertip ulcers or pitting scars, dark or gangrenous tips", node: "ulcer", presents: ["skin-ulcer-s"], claims: ["CVP-CRD-020"] },
      { text: "Sclerodactyly, telangiectasia, calcinosis, dilated nailfold capillaries", node: "structural", presents: ["nail-abnormalities"] },
      { text: "Irregular pulse or absent distal pulse", node: "embolus", presents: ["palpitations", "pulseless-limb"] },
    ],
    labs: [
      { text: "Positive ANA, anti-centromere or anti-Scl-70 antibodies", node: "autoab", claims: ["CVP-CRD-020"] },
      { text: "Raised inflammatory markers, low complement or cryoglobulins", node: "structural" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and examination: age at onset, symmetry, ulcers, systemic symptoms, medicines, occupation, pulses and blood pressure in both arms",
        shows: {
          beginner: "Separates the common harmless form from one caused by another illness or a blocked artery.",
          student: "Primary features versus secondary features; a single persistent digit or an absent pulse suggests occlusion.",
        },
        node: "colour",
        claims: ["CVP-CRD-001", "CVP-CRD-020"],
      },
      { test: "Full blood count, ESR and CRP, renal function, urinalysis, thyroid function", shows: "Inflammation, haematological causes, renal involvement in connective tissue disease.", node: "structural", claims: ["CVP-CRD-020"] },
      { test: "ANA (with specific antibodies if positive) and nailfold capillaroscopy", shows: "Positive antibodies or abnormal capillaries point to secondary Raynaud.", node: "autoab", claims: ["CVP-CRD-001", "CVP-CRD-020"] },
    ],
    confirmatory: [
      { test: "Complement, cryoglobulins, antiphospholipid antibodies and other targeted tests", shows: "Lupus, cryoglobulinaemia, thrombophilia.", node: "structural", claims: ["CVP-CRD-020"] },
      { test: "ECG, arterial duplex ultrasound and echocardiography for occlusive causes", shows: "Atrial fibrillation, proximal stenosis or aneurysm, cardiac source of emboli.", node: "embolus", claims: ["CVP-CRD-020"] },
    ],
    definitive: [
      { test: "Specialist vascular imaging (CT or MR angiography, angiography) and rheumatology assessment", shows: "Site and nature of fixed occlusion; confirmation of a connective tissue disease.", node: "embolus", claims: ["CVP-CRD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute digital ischaemia (persistent pallor, severe pain, ulcer with infection or gangrene): same-day referral to vascular surgery or rheumatology, analgesia, keep warm, treat infection", claims: ["CVP-CRD-020"] },
    ],
    firstLine: [
      { action: "Keep hands, feet and the whole body warm (gloves, layers), stop smoking, avoid triggers and stop beta-blockers if possible", claims: ["CVP-CRD-001"] },
      { action: "If symptoms still interfere with life: a dihydropyridine calcium-channel blocker such as modified-release nifedipine", claims: ["CVP-CRD-001"] },
    ],
    definitive: [
      { action: "Secondary Raynaud: refer to rheumatology to diagnose and treat the underlying disease; specialist options include other vasodilators and intravenous prostanoids for ulcers", claims: ["CVP-CRD-001", "CVP-CRD-020"] },
      { action: "Embolic cause: treat the source (for example anticoagulation for atrial fibrillation) under specialist advice", claims: ["CVP-CRD-020"] },
    ],
    escalation: [
      { action: "Critical ischaemia or gangrene: inpatient vascular or rheumatology care; surgical options (digital sympathectomy, debridement, amputation) are specialist decisions", claims: ["CVP-CRD-020"] },
    ],
  },
  reasoning: [
    { answer: "Digital arteries constrict in the cold through sympathetic and alpha-2 signalling to conserve heat." },
    { answer: "The response is exaggerated (primary Raynaud), the vessels are structurally damaged (secondary), or an artery is blocked or inflamed." },
    { answer: "Episodic colour change and pain; with structural or occlusive disease, ulcers, infection and gangrene." },
    { answer: "Triphasic colour change with cold; secondary clues are later onset, asymmetry, ulcers, skin thickening and systemic symptoms." },
    { answer: "Most likely: primary Raynaud. Then: secondary Raynaud from systemic sclerosis or SLE, drugs, vibration, chilblains. Most dangerous: acute digital ischaemia from embolism or vasculitis." },
    { answer: "Digital ulcer or gangrene, a single persistently white digit, an absent pulse, and features of connective tissue disease." },
    { answer: "Warmth and smoking cessation first, a calcium-channel blocker if needed, and treat the underlying disease in secondary forms." },
    { answer: "Ulcers, positive autoantibodies or abnormal capillaries move care to rheumatology; persistent ischaemia makes it urgent." },
  ],
  twist: {
    change: "Instead, a 17-year-old girl has symmetrical colour changes in all fingers in winter, no ulcers, no other symptoms, normal nailfold capillaries and a negative ANA.",
    consequence: "This is primary Raynaud. Explain and reassure, advise warmth and avoiding triggers, and use nifedipine only if symptoms are troublesome; no rheumatology referral is needed.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain the white, blue and red phases of a Raynaud attack.",
      prompt: "What happens to blood flow in each phase?",
      keyPoints: ["Vasospasm stops arterial inflow: white", "Stagnant blood is deoxygenated: blue", "Spasm relaxes", "Reactive hyperaemia: red", "Pain and tingling as flow returns"],
      model: "Cold or emotion triggers excessive vasoconstriction, closing the digital arteries so the digit blanches. The small amount of blood left in the skin gives up its oxygen and the digit turns blue. When the spasm relaxes, accumulated metabolites cause maximal dilatation and a rush of blood, so the digit becomes red, warm, throbbing and painful.",
      rule: "White, blue, red: stop, stagnate, surge.",
    },
    q2: {
      kind: "recognition",
      stem: "A 74-year-old man with an irregularly irregular pulse has 6 hours of a cold, white, very painful left middle finger that has not recovered on warming.",
      prompt: "What is the most dangerous likely cause and what do you do?",
      keyPoints: ["Single digit", "Persistent, not episodic", "Atrial fibrillation", "Embolic digital ischaemia", "Urgent vascular referral"],
      model: "Embolic acute digital ischaemia from atrial fibrillation. Refer the same day to vascular surgery, give analgesia, keep warm, and plan anticoagulation and a search for the source.",
      answerLabel: "Embolic digital ischaemia",
      rule: "One persistently white digit is not Raynaud.",
    },
    q3: {
      kind: "discrimination",
      stem: "A woman has episodes of white fingers in the cold.",
      lead: "Which feature most strongly suggests secondary rather than primary Raynaud?",
      options: [
        { text: "Fingertip ulcers", why: "Correct. Tissue loss implies structural vessel disease." },
        { text: "Onset in her teens", why: "Young onset favours primary Raynaud.", errorType: "discrimination" },
        { text: "Symmetrical involvement of both hands", why: "Typical of primary Raynaud.", errorType: "discrimination" },
        { text: "A family history of Raynaud", why: "Common in primary Raynaud.", errorType: "knowledge" },
        { text: "Attacks triggered by emotional stress", why: "Occurs in both forms.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Ulcers, pitting scars, gangrene, later onset, asymmetry, abnormal capillaries and positive antibodies suggest secondary disease.",
      rule: "Tissue loss means secondary.",
    },
    q4: {
      kind: "investigation",
      stem: "A 45-year-old woman has new Raynaud symptoms, puffy fingers and heartburn.",
      lead: "Which first blood test best screens for an underlying connective tissue disease?",
      options: [
        { text: "Antinuclear antibodies", why: "Correct. A sensitive screen; positive results are followed by specific antibodies." },
        { text: "Rheumatoid factor", why: "Not the screen for systemic sclerosis or lupus.", errorType: "knowledge" },
        { text: "Creatine kinase", why: "For myositis, not a general screen.", errorType: "application" },
        { text: "D-dimer", why: "Not useful here.", errorType: "knowledge" },
        { text: "Anti-CCP antibodies", why: "Specific for rheumatoid arthritis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "ANA with nailfold capillaroscopy are the key screening tests for secondary Raynaud.",
      rule: "Raynaud with clues: check ANA.",
    },
    q5: {
      kind: "management",
      stem: "A 25-year-old with primary Raynaud keeps warm and does not smoke, but attacks still stop her working outdoors.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Modified-release nifedipine", why: "Correct. A dihydropyridine calcium-channel blocker is first-line drug treatment." },
        { text: "Propranolol", why: "Beta-blockers can worsen vasospasm.", errorType: "mechanism" },
        { text: "Verapamil", why: "A rate-limiting calcium-channel blocker with little peripheral vasodilator effect.", errorType: "discrimination" },
        { text: "Intravenous prostanoid", why: "A specialist treatment for severe secondary disease.", errorType: "sequencing" },
        { text: "Digital sympathectomy", why: "Surgery is for refractory severe ischaemia.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Lifestyle measures first, then a dihydropyridine calcium-channel blocker.",
      rule: "Warmth first, then nifedipine.",
    },
  },
  levels: {
    "Digital arteries constrict in the cold to save heat": { beginner: "Cold makes finger arteries tighten" },
    "Exaggerated vasospasm (Raynaud phenomenon)": { beginner: "The arteries clamp shut" },
    "White, then blue, then red and painful digits": { beginner: "White, blue, then red fingers" },
    "Damaged small vessels (systemic sclerosis, lupus, vibration)": { beginner: "Another illness damages the vessels" },
    "Positive ANA and abnormal nailfold capillaries": { beginner: "Blood tests and nail-fold vessels show the cause" },
    "Emboli or thrombus block a digital artery": { beginner: "A clot blocks a finger artery" },
    "Cold-induced inflammation of skin vessels (chilblains)": { beginner: "Chilblains" },
    "Digital ulcers, pitting scars or gangrene": { beginner: "Sores or dead fingertips" },
  },
  enquiry: {
    opening: "Most people with Raynaud never develop another illness, yet for a few it is the first sign of systemic sclerosis, sometimes years early.",
    questions: [
      {
        question: "Why does Raynaud often come years before the other features of systemic sclerosis?",
        status: "emerging",
        answer: {
          beginner: "The small blood vessels seem to be the first part of the body damaged in this illness, so the fingers show trouble before the skin or organs do.",
          student: "Endothelial injury and microvascular change appear to be early events in systemic sclerosis, preceding fibrosis. Capillaroscopy changes and specific antibodies can be present when Raynaud is the only symptom.",
          advanced: "Whether endothelial injury drives the immune activation and fibrosis, or all three arise from a shared upstream process, is not settled; cohorts with abnormal capillaries and specific antibodies show a high rate of progression, but the trigger remains unknown.",
        },
        discriminate: "In people with Raynaud and specific antibodies, does endothelial damage on imaging or blood markers precede the first signs of fibrosis?",
        limits: "Cohorts are drawn from specialist clinics and may overstate the risk of progression.",
        claims: ["CVP-CRD-010"],
      },
    ],
  },
  sources: [S.cksChilblains, S.cksRaynaud, S.ukGuidance, S.textbook],
  claims: [
    { id: "CVP-CRD-010", text: "Thermoregulatory digital vasoconstriction and alpha-2 adrenoceptor signalling; mechanism of the triphasic colour change; primary versus secondary Raynaud and causes of secondary disease; autoantibodies and capillaroscopy findings in systemic sclerosis; embolic and occlusive digital ischaemia; chilblains; erythromelalgia; digital ulcers and gangrene; and Raynaud as an early sign of systemic sclerosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CVP-CRD-001", text: "Raynaud phenomenon is cold- or stress-induced episodic vasospasm of the digits with clearly demarcated blanching (needed for the diagnosis), then cyanosis and/or erythema. Primary in 80 to 90%; secondary (10 to 20%) to connective tissue disease (particularly systemic sclerosis), obstructive vascular disease, drugs or vibration, more likely with onset over 30 or painful, asymmetrical episodes, and can cause ulceration, necrosis and gangrene. Examine digits, skin, nails (including nailfold capillaries), pulses and blood pressure in both arms; bloods: full blood count, inflammatory markers, thyroid function and ANA. Admit or refer urgently for critical ischaemia, severe ulceration or infection, or suspected occlusive vascular disease; refer to rheumatology for suspected secondary disease or frequent severe episodes; paediatric referral at 12 years or under. Lifestyle: avoid cold and triggers, keep warm, stop smoking, manage stress; oral nifedipine first line if bothersome symptoms persist.", source: "nice-cks-raynauds-phenomenon", locator: "CKS Raynaud's phenomenon: Summary", review: "unreviewed" },
    { id: "CVP-CRD-002", text: "Chilblains (perniosis): cold-induced inflammatory red-purple acral lesions (fingers, toes, nose, ears) appearing 12 to 24 hours after cold, itchy or burning; acute ones resolve in 2 to 3 weeks if cold is avoided, chronic ones recur with repeated exposure and can scar. Primary or secondary to connective tissue or haematological disease; risks include family history, peripheral vascular disease and low body weight. Arterial circulation and sensation should be normal; investigate or refer if an underlying cause is suspected or the diagnosis is uncertain. Reassure; dry and warm the skin gradually without direct heat, avoid smoking, cold and damp, wear warm gloves and socks. Drugs not routinely; modified-release nifedipine (off label) may be considered for severe chronic or recurrent chilblains not responding to self-care.", source: "nice-cks-chilblains", locator: "CKS Chilblains: Summary", review: "unreviewed" },
    { id: "CVP-CRD-020", text: "History and examination separating primary and secondary Raynaud; full blood count, inflammatory markers, renal function, urinalysis, thyroid function, ANA and specific antibodies, nailfold capillaroscopy; further immunology; ECG, duplex and echocardiography for occlusive causes; specialist imaging; same-day referral for acute digital ischaemia; warmth, smoking cessation and avoiding beta-blockers; nifedipine as first-line drug; rheumatology referral for secondary Raynaud with specialist vasodilators and prostanoids; treating embolic sources; surgical options for critical ischaemia. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
