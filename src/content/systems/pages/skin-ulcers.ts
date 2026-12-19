import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Skin ulcers (arterial, venous and neuropathic). Teaching draft, not clinically reviewed.
 * Fast pass: management written from general UK teaching and not yet checked against NICE.
 */
export const skinUlcers: TopicPage = {
  slug: "skin-ulcers",
  vignette: {
    text:
      "A 72-year-old woman has had a sore on the inner side of her left leg, just above the ankle, for four months. It is shallow, about 5 cm across, with an irregular sloping edge and a wet, pink-yellow base. The surrounding skin is brown, hard and tight, with a patch of red scaly skin, and the ankle swells by evening. The ache eases when she puts her feet up. She had a deep vein thrombosis in that leg after a hip replacement. Her foot is warm with palpable pulses.",
    question: "Why has the skin broken down at this site, and what must be measured before it is treated?",
    reveal:
      "A venous leg ulcer. Damaged valves let blood fall back down the leg, so pressure in the veins around the ankle stays high even when she walks. Fluid, red cells and protein leak into the tissue, the skin becomes stained, inflamed and scarred, and a minor knock fails to heal. The treatment is compression, which counters the venous pressure, but compression on a leg with poor arterial supply can cause ischaemia. So the ankle-brachial pressure index is measured first.",
  },
  summary: {
    beginner:
      "An ulcer is a break in the skin that does not heal. On the legs and feet there are three main reasons. Weak leg veins let blood pool around the ankle and the swollen, stained skin breaks down. Narrowed arteries starve the toes and heel of blood, causing deep, very painful sores. In diabetes, numb feet are injured without the person noticing, giving painless sores under hard skin on the sole. Each needs different treatment, so working out which type it is comes first.",
    student:
      "Venous ulcers (the majority of leg ulcers): gaiter area, typically over the medial malleolus; shallow with sloping irregular edges and a granulating, exudative base; surrounded by haemosiderin staining, venous eczema, lipodermatosclerosis, atrophie blanche and oedema; aching that eases with elevation. Arterial ulcers: toes, heel, lateral malleolus and pressure points; punched-out, deep, with a pale or necrotic base and little exudate; severe pain worse at night and on elevation, relieved by hanging the leg down; cold, hairless, shiny skin with absent pulses and prolonged capillary refill. Neuropathic ulcers: pressure points of the sole (under the metatarsal heads, heel, toe tips) in diabetes; punched-out and surrounded by callus; painless, on a warm, dry foot with reduced sensation and often good pulses. Many are mixed. The ankle-brachial pressure index (ABPI) separates venous from arterial disease and decides whether compression is safe. Venous: compression, then treatment of superficial reflux. Arterial: vascular referral for revascularisation. Neuropathic: offloading, debridement, infection control and a multidisciplinary diabetic foot service. A non-healing or atypical ulcer is biopsied.",
    advanced:
      "Venous ulceration reflects sustained ambulatory venous hypertension from reflux, obstruction or calf pump failure; the link to tissue damage runs through leucocyte trapping, pericapillary fibrin and chronic inflammation rather than simple hypoxia. ABPI is falsely high when medial calcification makes arteries incompressible (diabetes, chronic kidney disease), so toe pressures or duplex are needed. In the diabetic foot, neuropathy, ischaemia and infection usually coexist, and the neuroischaemic ulcer behaves worse than either alone.",
  },
  normal: {
    beginner: "Arteries bring blood down to the feet, and veins carry it back up against gravity, helped by the calf muscles squeezing and one-way valves. Feeling in the feet warns us of rubbing and injury.",
    student:
      "Arterial inflow delivers oxygen for skin repair. Venous return depends on the calf muscle pump and competent valves, which drop ankle venous pressure during walking. Protective sensation, normal foot shape and sweating (autonomic) protect the skin of the sole from pressure and cracking.",
    advanced: "Wound healing needs perfusion, a controlled inflammatory phase and offloading of mechanical stress; any chronic ulcer represents a wound stalled in inflammation.",
  },
  keyPoints: [
    "Venous: gaiter area, shallow, sloping edge, wet; stained, hardened skin. Arterial: toes and heel, punched-out, painful, cold pulseless foot. Neuropathic: sole pressure points, painless, callus.",
    "Measure the ABPI before compression: below 0.8 do not apply standard compression; below 0.5 is severe arterial disease; above 1.3 suggests calcified vessels and an unreliable reading.",
    "Venous ulcers heal with compression; arterial ulcers need revascularisation; neuropathic ulcers need offloading.",
    "A diabetic foot ulcer with spreading infection, or a limb with rest pain and tissue loss, needs urgent referral.",
    "Biopsy an ulcer that does not heal or has a raised, rolled edge: it may be a cancer.",
  ],
  mechanism: [
    {
      id: "causes",
      kind: "trigger",
      label: "Venous disease, arterial disease or diabetic neuropathy",
      why: {
        beginner: "Leg ulcers start with a problem in the veins, the arteries or the nerves of the leg, and a minor injury that then cannot heal.",
        student: "Venous: previous deep vein thrombosis, varicose veins, obesity, immobility, pregnancy. Arterial: smoking, diabetes, hypertension, hyperlipidaemia. Neuropathic: diabetes above all; also alcohol, vitamin B12 deficiency and leprosy worldwide.",
      },
      claims: ["SK-ULC-010"],
    },
    {
      id: "venhtn",
      kind: "process",
      label: "Valve failure: sustained venous hypertension at the ankle",
      from: [{ id: "causes", verb: "damages valves or the calf pump, causing", type: "causes" }],
      predict: "Pressure in the ankle veins now stays high even while walking. What will leak out of the capillaries, and what will the skin look like after years of this?",
      why: {
        beginner: "Leaky valves let blood fall back down, so pressure in the ankle veins stays high. Fluid and blood cells are pushed out into the skin, which swells, stains brown and becomes inflamed and hard.",
        student: "Ambulatory venous pressure fails to fall. Capillary leak of fluid, red cells (haemosiderin) and fibrinogen, with leucocyte activation, causes oedema, pigmentation, eczema and fibrosis of skin and fat (lipodermatosclerosis).",
      },
      claims: ["SK-ULC-010"],
    },
    {
      id: "venous",
      kind: "sign",
      label: "Venous ulcer: shallow, sloping, wet, in the gaiter area",
      from: [{ id: "venhtn", verb: "breaks down fragile skin as a", type: "causes" }],
      why: {
        beginner: "A shallow, weepy sore with an uneven edge above the inner ankle, with brown, tight skin around it.",
        student: "Usually over the medial malleolus, where perforating veins transmit the highest pressure; granulating base with slough and heavy exudate.",
      },
      claims: ["SK-ULC-010"],
    },
    {
      id: "isch",
      kind: "process",
      label: "Arterial narrowing: tissue ischaemia",
      from: [{ id: "causes", verb: "through atherosclerosis causes", type: "causes" }],
      why: {
        beginner: "Narrowed arteries cannot deliver enough blood to the furthest points, so the skin there dies or cannot repair a small injury.",
        student: "Perfusion pressure is lowest distally and over bony points. Gravity aids flow, hence night and rest pain relieved by hanging the leg down; rest pain signals chronic limb-threatening ischaemia.",
      },
      claims: ["SK-ULC-010"],
    },
    {
      id: "arterial",
      kind: "sign",
      label: "Arterial ulcer: punched-out, deep, on toes, heel or pressure points",
      from: [{ id: "isch", verb: "produces an", type: "causes" }],
      why: {
        beginner: "A deep, round, dry sore with a pale or black base on a cold foot with no pulses.",
        student: "Sharply defined edge, little granulation or exudate, may expose tendon; surrounding skin shiny and hairless; absent pulses, prolonged capillary refill, pallor on elevation and dependent rubor.",
      },
      claims: ["SK-ULC-010"],
    },
    {
      id: "neuro",
      kind: "process",
      label: "Neuropathy: lost sensation, deformity and dry skin",
      from: [{ id: "causes", verb: "through nerve damage causes", type: "causes" }],
      why: {
        beginner: "Numb feet do not feel a stone in the shoe or a tight seam. Weak small muscles change the foot's shape so some spots take too much weight, and dry skin cracks.",
        student: "Sensory loss removes the warning of pressure and injury; motor neuropathy claws the toes and loads the metatarsal heads; autonomic neuropathy stops sweating and causes fissures. Callus builds and tissue beneath it breaks down.",
      },
      claims: ["SK-ULC-010"],
    },
    {
      id: "neuropathic",
      kind: "sign",
      label: "Neuropathic ulcer: painless, punched-out, under callus on the sole",
      from: [{ id: "neuro", verb: "after repeated unnoticed pressure produces a", type: "causes" }],
      why: {
        beginner: "A painless hole in thick hard skin under the ball of the foot or heel, on a warm foot.",
        student: "Over the metatarsal heads, heel or toe tips; warm, dry foot with reduced monofilament and vibration sense, often with palpable pulses.",
      },
      claims: ["SK-ULC-010"],
    },
    {
      id: "abpi",
      kind: "lab",
      label: "ABPI and sensory testing separate the causes",
      from: [
        { id: "isch", verb: "is shown by a low", type: "reveals" },
        { id: "neuro", verb: "is shown by abnormal", type: "reveals" },
      ],
      why: {
        beginner: "Comparing blood pressure at the ankle with the arm shows whether the arteries are narrowed. A nylon thread pressed on the sole shows whether feeling is lost.",
        student: "ABPI is ankle systolic pressure divided by brachial systolic pressure by Doppler. About 0.9 to 1.2 is normal; below 0.9 indicates arterial disease, below 0.5 severe disease; above 1.3 suggests incompressible calcified arteries. A 10 g monofilament tests protective sensation.",
      },
      claims: ["SK-ULC-010", "SK-ULC-020"],
    },
    {
      id: "comp",
      kind: "complication",
      label: "Infection, osteomyelitis, amputation, malignant change",
      from: [
        { id: "neuropathic", verb: "can lead to", type: "risk" },
        { id: "arterial", verb: "can lead to", type: "risk" },
        { id: "venous", verb: "can lead to", type: "risk" },
      ],
      why: {
        beginner: "An open sore lets bacteria in. Infection can reach bone, and a foot with poor blood supply may need amputation. Rarely a long-standing ulcer turns into a skin cancer.",
        student: "Cellulitis, deep abscess and osteomyelitis (suspect if bone is visible or can be probed); gangrene and amputation in ischaemic and diabetic feet; squamous cell carcinoma arising in a chronic ulcer (Marjolin ulcer).",
      },
      claims: ["SK-ULC-010"],
    },
  ],
  mindMap: [
    { label: "Venous", items: ["Gaiter area", "Shallow, sloping edge", "Heavy exudate", "Haemosiderin staining", "Lipodermatosclerosis", "Venous eczema", "Atrophie blanche"] },
    { label: "Arterial", items: ["Toes, heel, lateral malleolus", "Punched-out, deep", "Night and rest pain", "Cold, hairless, pulseless", "Low ABPI"] },
    { label: "Neuropathic", items: ["Sole pressure points", "Painless", "Callus", "Warm, dry foot", "Reduced monofilament sensation", "Charcot foot"] },
    { label: "Other causes", items: ["Pressure ulcer", "Vasculitis", "Pyoderma gangrenosum", "Squamous or basal cell carcinoma", "Sickle cell disease", "Infection (for example tropical)"] },
    { label: "Tests", items: ["ABPI", "Duplex ultrasound", "HbA1c", "Wound swab if infected", "X-ray or MRI for osteomyelitis", "Biopsy if atypical"] },
    { label: "Treatment", items: ["Compression", "Venous ablation", "Revascularisation", "Offloading", "Debridement", "Diabetic foot team"] },
  ],
  presentation: {
    symptoms: [
      { text: "A sore on the leg or foot that has not healed over weeks", node: "venous", presents: ["skin-ulcer-s"], claims: ["SK-ULC-010"] },
      { text: "Aching, heavy, swollen legs, worse on standing and eased by elevation (venous)", node: "venhtn", presents: ["peripheral-oedema-and-ankle-swelling"] },
      { text: "Calf pain on walking, then pain in the foot at night relieved by hanging it out of bed (arterial)", node: "isch", presents: ["limb-claudication"] },
      { text: "A painless ulcer found by chance, or noticed from discharge on a sock (neuropathic)", node: "neuropathic" },
    ],
    signs: [
      { text: "Medial gaiter ulcer with brown staining, eczema, hardened 'inverted champagne bottle' leg and varicose veins", node: "venous" },
      { text: "Punched-out distal ulcer on a cold, pale, hairless foot with absent pulses", node: "arterial", presents: ["cold-red-painful-digits"] },
      { text: "Plantar ulcer in callus with reduced sensation, clawed toes and dry cracked skin", node: "neuropathic" },
      { text: "Spreading redness, pus, odour, or bone visible or felt on probing", node: "comp" },
    ],
    labs: [
      { text: "ABPI below 0.9 in arterial disease; falsely high with calcified arteries", node: "abpi" },
      { text: "Raised HbA1c in diabetic neuropathy; raised inflammatory markers with deep infection", node: "abpi" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Examination of the ulcer (site, edge, base, depth, exudate), surrounding skin, pulses and sensation",
        shows: {
          beginner: "Where the sore is and what it looks like usually tells the type.",
          student: "Site, edge and pain separate the three types; pulses, capillary refill, 10 g monofilament and vibration sense test supply and sensation. Measure and photograph the ulcer.",
        },
        node: "venous",
        claims: ["SK-ULC-010", "SK-ULC-020"],
      },
      { test: "Ankle-brachial pressure index by hand-held Doppler", shows: "Arterial disease and whether compression is safe. Unreliable if arteries are calcified.", node: "abpi", claims: ["SK-ULC-001", "SK-ULC-020"] },
      { test: "HbA1c or glucose, full blood count, renal function, inflammatory markers", shows: "Diabetes, anaemia and infection, which impair healing.", node: "abpi", claims: ["SK-ULC-020"] },
    ],
    confirmatory: [
      { test: "Venous duplex ultrasound", shows: "Superficial or deep venous reflux or obstruction that can be treated.", node: "venhtn", claims: ["SK-ULC-020"] },
      { test: "Arterial duplex, toe pressures, and CT or MR angiography", shows: "The site and severity of arterial disease when ABPI is low or unreliable, to plan revascularisation.", node: "isch", claims: ["SK-ULC-004", "SK-ULC-020"] },
      { test: "Wound swab or deep tissue sample only when there are clinical signs of infection", shows: "The organism; swabbing a colonised but uninfected ulcer is unhelpful.", node: "comp", claims: ["SK-ULC-020"] },
    ],
    definitive: [
      { test: "X-ray, then MRI, of a diabetic foot ulcer that is deep or probes to bone", shows: "Osteomyelitis.", node: "comp", claims: ["SK-ULC-020"] },
      { test: "Biopsy of the ulcer edge when it is atypical or not healing despite treatment", shows: "Malignancy, vasculitis or pyoderma gangrenosum.", node: "comp", claims: ["SK-ULC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Diabetic foot ulcer with spreading infection, systemic illness, suspected deep infection or gangrene: urgent hospital referral to the diabetic foot service, with antibiotics by local policy", claims: ["SK-ULC-003", "SK-ULC-020"] },
      { action: "Rest pain, tissue loss or gangrene with absent pulses: urgent vascular referral for limb-threatening ischaemia", claims: ["SK-ULC-020"] },
    ],
    firstLine: [
      { action: "Venous ulcer with adequate arterial supply: multilayer compression bandaging, leg elevation, exercise, simple non-adherent dressings and emollients; treat venous eczema with a topical corticosteroid", claims: ["SK-ULC-001", "SK-ULC-020"] },
      { action: "Arterial ulcer: no compression; analgesia, wound care and cardiovascular risk reduction (smoking cessation, antiplatelet, statin) while vascular assessment is arranged", claims: ["SK-ULC-020"] },
      { action: "Neuropathic ulcer: offloading with a cast or specialist footwear, debridement of callus and dead tissue, glucose control and podiatry", claims: ["SK-ULC-003", "SK-ULC-020"] },
    ],
    definitive: [
      { action: "Venous: refer for assessment of superficial venous reflux and endovenous ablation, which speeds healing and reduces recurrence; lifelong compression hosiery after healing", claims: ["SK-ULC-002", "SK-ULC-020"] },
      { action: "Arterial: revascularisation by angioplasty or bypass", claims: ["SK-ULC-020"] },
      { action: "Neuropathic: care from a multidisciplinary diabetic foot service, foot care education and regular foot checks", claims: ["SK-ULC-003", "SK-ULC-020"] },
    ],
    escalation: [
      { action: "Antibiotics only for clinical infection; prolonged courses and surgical opinion for osteomyelitis", claims: ["SK-ULC-020"] },
      { action: "Mixed arterial and venous disease: specialist advice on reduced compression; no healing despite good care: review the diagnosis and biopsy", claims: ["SK-ULC-020"] },
      { action: "Amputation for unsalvageable ischaemia or uncontrolled infection", claims: ["SK-ULC-020"] },
    ],
  },
  reasoning: [
    { answer: "Arteries supply oxygen for repair, the calf pump and valves keep ankle venous pressure low while walking, and sensation protects the foot from pressure and injury." },
    { answer: "Venous hypertension damages the skin of the gaiter area; arterial narrowing starves the most distal skin; neuropathy lets repeated pressure go unnoticed." },
    { answer: "A minor injury fails to heal and becomes a chronic wound, open to infection, bone involvement and limb loss." },
    { answer: "By site, edge and pain: wet, shallow and medial with stained skin; dry, punched-out, distal and painful; or painless under plantar callus." },
    { answer: "Pressure ulcer, vasculitis, pyoderma gangrenosum, skin cancer, sickle cell disease, infection and trauma; many ulcers are mixed." },
    { answer: "Rest pain or gangrene, spreading or deep infection in a diabetic foot, bone on probing, rapid enlargement with a purple undermined edge, and a raised everted edge." },
    { answer: "Correct the cause: compress venous hypertension, restore arterial inflow, offload neuropathic pressure; then support healing and prevent recurrence." },
    { answer: "The ABPI (compression is unsafe if arterial supply is poor), diabetes with calcified vessels, infection or osteomyelitis, and failure to heal, which prompts biopsy." },
  ],
  twist: {
    change: "The same woman's ankle-brachial pressure index is 0.45, her foot is cool and she has pain in the forefoot at night.",
    consequence: "There is severe arterial disease as well. Compression could now cause skin necrosis, so it is withheld and she is referred urgently to the vascular team; healing depends on restoring inflow.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how failure of the leg vein valves leads to an ulcer over the medial malleolus.",
      prompt: "What happens to ankle venous pressure during walking, and what does that do to the skin?",
      keyPoints: ["Reflux means venous pressure does not fall on walking", "Capillary leak of fluid, red cells and protein", "Oedema, haemosiderin, inflammation and fibrosis", "Fragile skin breaks down after minor trauma and cannot heal"],
      model: "Normally the calf pump and valves lower ankle venous pressure during walking. With incompetent valves the pressure stays high, so fluid, red cells and fibrinogen leak from capillaries and leucocytes are activated. The skin becomes oedematous, pigmented, inflamed and fibrotic, and a minor injury in this poorly nourished skin fails to heal, most often where perforators transmit the highest pressure above the medial malleolus.",
      rule: "Venous ulcers come from pressure, not from lack of blood.",
    },
    q2: {
      kind: "recognition",
      stem: "A 61-year-old man with type 2 diabetes for 15 years has a round, 1.5 cm deep ulcer under the ball of his right foot, surrounded by thick callus. He feels no pain and found it when he saw blood on his sock. The foot is warm with strong pulses, and he cannot feel a monofilament.",
      prompt: "What type of ulcer is this, and what is the main principle of treatment?",
      keyPoints: ["Plantar pressure point", "Painless with callus", "Loss of protective sensation", "Offloading, debridement and diabetic foot team"],
      model: "A neuropathic ulcer. Loss of protective sensation has allowed repeated pressure over the metatarsal head. It heals only if the pressure is taken off, with debridement, infection control, glucose control and care from the diabetic foot service.",
      answerLabel: "Neuropathic ulcer",
      rule: "Painless, plantar, callused: neuropathic. Offload it.",
    },
    q3: {
      kind: "investigation",
      stem: "A 70-year-old woman has a shallow ulcer above her medial malleolus with surrounding brown pigmentation. The community nurse plans compression bandaging.",
      lead: "Which investigation should be done first?",
      options: [
        { text: "Ankle-brachial pressure index", why: "Correct. It excludes significant arterial disease, in which compression could cause ischaemia." },
        { text: "Wound swab", why: "All chronic ulcers are colonised; swab only if clinically infected.", errorType: "application" },
        { text: "Venous duplex ultrasound", why: "Useful for planning venous intervention, but does not establish that compression is safe.", errorType: "sequencing" },
        { text: "Ulcer biopsy", why: "Reserved for atypical or non-healing ulcers.", errorType: "sequencing" },
        { text: "D-dimer", why: "Does not assess arterial supply and is not a test for chronic venous disease.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Compression is the treatment for venous ulcers, but arterial supply must be adequate before it is applied.",
      rule: "ABPI before compression.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A 68-year-old smoker has a deep, punched-out ulcer on the tip of his great toe. He sleeps in a chair because his foot hurts in bed. The foot is cold and goes pale when raised.",
      lead: "What is the most likely cause of the ulcer?",
      options: [
        { text: "Arterial insufficiency", why: "Correct. Distal site, punched-out edge, rest pain relieved by dependency and a cold foot indicate ischaemia." },
        { text: "Venous hypertension", why: "Causes shallow gaiter-area ulcers that feel better with elevation.", errorType: "discrimination" },
        { text: "Peripheral neuropathy", why: "Neuropathic ulcers are painless and on a warm foot.", errorType: "discrimination" },
        { text: "Pyoderma gangrenosum", why: "Rapidly enlarging with a purple undermined edge, usually on the shin, not with an ischaemic foot.", errorType: "reading" },
        { text: "Pressure from bed rest", why: "He avoids bed because of ischaemic rest pain; a pressure ulcer would be over the heel or sacrum.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Rest pain with tissue loss is chronic limb-threatening ischaemia and needs urgent vascular referral.",
      rule: "Pain worse on elevation: arterial.",
    },
    q5: {
      kind: "management",
      stem: "A 66-year-old woman has had a venous leg ulcer for five years, treated with compression. Over three months one edge has become raised, firm and everted, and it bleeds easily.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Biopsy of the ulcer edge", why: "Correct. A raised everted edge in a long-standing ulcer suggests squamous cell carcinoma." },
        { text: "Increase the compression", why: "Does not address a change that suggests malignancy.", errorType: "application" },
        { text: "A course of oral antibiotics", why: "There are no features of infection; treating as infection delays diagnosis.", errorType: "discrimination" },
        { text: "Change to a silver dressing", why: "Dressing choice does not explain or treat a changing edge.", errorType: "knowledge" },
        { text: "Repeat the ABPI in six months", why: "Monitoring arterial supply is reasonable but does not investigate the new change.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Malignant change in a chronic wound (Marjolin ulcer) is uncommon but must not be missed.",
      rule: "An ulcer that changes or will not heal gets a biopsy.",
    },
  },
  levels: {
    "Venous disease, arterial disease or diabetic neuropathy": { beginner: "A problem with veins, arteries or nerves" },
    "Valve failure: sustained venous hypertension at the ankle": { beginner: "Leaky vein valves keep ankle pressure high" },
    "Venous ulcer: shallow, sloping, wet, in the gaiter area": { beginner: "A shallow weepy sore above the inner ankle" },
    "Arterial narrowing: tissue ischaemia": { beginner: "Narrow arteries starve the foot of blood" },
    "Arterial ulcer: punched-out, deep, on toes, heel or pressure points": { beginner: "A deep, dry, round sore on the toes or heel" },
    "Neuropathy: lost sensation, deformity and dry skin": { beginner: "Numb feet are injured without warning" },
    "Neuropathic ulcer: painless, punched-out, under callus on the sole": { beginner: "A painless hole in hard skin on the sole" },
    "ABPI and sensory testing separate the causes": { beginner: "Ankle pressure and feeling tests tell them apart" },
    "Infection, osteomyelitis, amputation, malignant change": { beginner: "Infection, bone infection, amputation or cancer" },
  },
  enquiry: {
    opening: "Venous ulcers sit in legs that are full of blood. So why does the skin behave as though it is starved?",
    questions: [
      {
        question: "How does high venous pressure, with a normal arterial supply, stop skin from healing?",
        status: "debated",
        answer: {
          beginner: "The exact link is still argued over. High pressure pushes fluid, protein and blood cells out into the skin, and white blood cells get stuck and release damaging substances. The skin stays inflamed and cannot repair itself.",
          student: "Several explanations have been proposed: a pericapillary fibrin cuff acting as a diffusion barrier, leucocytes trapped in capillaries releasing proteases and oxygen radicals, and growth factors trapped by leaked macromolecules. Current teaching favours chronic inflammation driven by venous hypertension, with these as contributing parts rather than rivals.",
          advanced: "Fibrin cuffs are discontinuous and are not a demonstrable barrier to oxygen diffusion, which weakened the original hypoxia model. Altered shear stress on venous endothelium, leucocyte activation, matrix metalloproteinase excess and iron-driven oxidative stress are all demonstrated, but none is shown to be the necessary step. That compression heals ulcers supports pressure as the upstream cause without identifying the mediator.",
        },
        discriminate: "Whether blocking a single pathway (for example leucocyte adhesion or protease activity) heals ulcers without reducing venous pressure.",
        limits: "Most evidence is from tissue biopsies and associations in established disease, which cannot show what comes first.",
        claims: ["SK-ULC-010"],
      },
    ],
  },
  sources: [S.cg147, S.ng19, S.cg168, S.cksLegUlcerVenous, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-ULC-010", text: "Calf pump and venous hypertension, lipodermatosclerosis and the skin changes of chronic venous disease; ischaemic ulceration and limb-threatening ischaemia; sensory, motor and autonomic neuropathy in the diabetic foot; distinguishing features of venous, arterial and neuropathic ulcers; meaning of ankle-brachial pressure index ranges and its unreliability with calcified arteries; complications including osteomyelitis and Marjolin ulcer; proposed mechanisms of venous ulceration. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-ULC-001", text: "CKS venous leg ulcer: a break in the skin below the knee not healed within 2 weeks; venous disease causes 60 to 80% of leg ulcers, typically in the gaiter area, from sustained venous hypertension. Assess symptoms, risk factors (immobility, previous DVT), the wound, the legs and other causes of poor healing, and measure ABPI in both legs to exclude arterial insufficiency. Primary care: clean and dress, start compression if appropriate, consider pentoxifylline, manage oedema, venous eczema, pain and infection, advise walking, elevation and emollients, and follow up. Refer if the diagnosis is uncertain, another cause is suspected, or no healing after 2 weeks of adequate treatment. After healing: long-term below-knee graduated compression hosiery.", source: "nice-cks-leg-ulcer-venous", locator: "Summary", review: "unreviewed" },
    { id: "SK-ULC-002", text: "NICE CG168: refer bleeding varicose veins to a vascular service immediately; refer symptomatic primary or recurrent varicose veins, skin changes of chronic venous insufficiency, superficial vein thrombosis with suspected incompetence, and active (not healed within 2 weeks) or healed venous leg ulcers. Duplex ultrasound to confirm varicose veins and truncal reflux and plan treatment. Truncal reflux: endothermal ablation first, ultrasound-guided foam sclerotherapy if unsuitable, then surgery; compression after intervention for no more than 7 days; no compression hosiery to treat varicose veins unless intervention is unsuitable; no intervention in pregnancy except in exceptional circumstances.", source: "nice-cg168", locator: "Recommendations 1.1.1, 1.2.1, 1.2.2, 1.3.1 to 1.3.4, 1.4.2, 1.4.3", review: "unreviewed" },
    { id: "SK-ULC-003", text: "NICE NG19: assess foot risk at diagnosis and at least annually, removing shoes and socks and checking for neuropathy with a 10 g monofilament, ischaemia, ulceration, callus, infection, deformity, gangrene and Charcot arthropathy; stratify as low, moderate or high risk (or active problem); refer moderate and high risk to the foot protection service (seen within 6 to 8 and 2 to 4 weeks); refer limb- or life-threatening problems immediately to acute services and all other active foot problems within 1 working day to the multidisciplinary foot care service; treat ulcers with offloading (non-removable casting for suitable plantar ulcers), infection and ischaemia control, debridement and dressings; do not use the Wagner classification.", source: "nice-ng19", locator: "Recommendations 1.2.1-1.2.2, 1.3.2-1.3.13, 1.4.1-1.4.4, 1.5.1-1.5.12", review: "unreviewed" },
    { id: "SK-ULC-004", text: "CG147: assess for PAD with symptoms, diabetes, non-healing leg or foot wounds, unexplained leg pain or before compression hosiery; examine pulses and measure ABPI with a hand-held Doppler (highest ankle over highest arm pressure); in diabetes a normal or raised ABPI does not exclude PAD. Secondary prevention per NICE guidance; clopidogrel is an option, rivaroxaban plus aspirin for symptomatic PAD at high risk. Duplex ultrasound first when revascularisation is considered, then contrast MR angiography, or CT angiography if MRA is unsuitable. Offer supervised exercise to all with claudication (consider 2 hours a week for 3 months, to maximal pain). Angioplasty only after risk factor advice and failed supervised exercise; no primary stent except complete aorto-iliac occlusion; bypass if angioplasty fails or is unsuitable. Consider naftidrofuryl if exercise fails and revascularisation is declined; review at 3 to 6 months. Critical limb ischaemia: vascular MDT assessment, angioplasty or bypass, paracetamol and opioids for pain, no major amputation until revascularisation options are considered.", source: "nice-cg147", locator: "Recommendations 1.2.1 to 1.2.4, 1.3.1 to 1.3.5, 1.4.1 to 1.4.3, 1.5.1 to 1.5.10, 1.6.1 to 1.6.11", review: "unreviewed" },
    { id: "SK-ULC-020", text: "ABPI before compression (standard compression not applied below 0.8); multilayer compression, venous duplex and referral for endovenous ablation in venous ulcers; no compression, risk reduction and revascularisation in arterial ulcers; offloading, debridement and multidisciplinary diabetic foot care in neuropathic ulcers; urgent referral for infected diabetic foot and limb-threatening ischaemia; swabs and antibiotics only for clinical infection; imaging for osteomyelitis; biopsy of atypical or non-healing ulcers. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
