import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Venous insufficiency, including varicose veins and venous leg ulcers. Teaching draft, not clinically reviewed.
 * Investigation and management points are general UK teaching and have not been checked against guidance.
 */
export const venousInsufficiency: TopicPage = {
  slug: "venous-insufficiency",
  vignette: {
    text:
      "A 58-year-old hairdresser has had bulging, twisting veins down the inside of her left leg since her second pregnancy. By the end of a working day the leg aches and feels heavy and the ankle swells; it is better the next morning. Over the past year the skin above the inner ankle has become brown, itchy and hard, and a shallow, weeping sore has now appeared there. Her foot is warm with easily felt pulses.",
    question: "Why has the skin broken down at the inner ankle when the blood supply to the foot is good?",
    reveal:
      "Chronic venous insufficiency with a venous ulcer. The valves in her leg veins no longer close, so blood falls back down the leg when she stands and the calf muscle pump cannot lower the pressure in the veins. Sustained high venous pressure at the ankle damages the small vessels and skin until it breaks down. After checking the arterial supply with an ankle brachial pressure index, treatment is compression, and referral to a vascular service to treat the leaking veins.",
  },
  summary: {
    beginner:
      "Leg veins carry blood uphill to the heart, helped by one-way valves and the squeeze of the calf muscles. When the valves leak, blood pools in the lower leg. Surface veins bulge as varicose veins, the legs ache and swell, and over years the skin near the ankle becomes brown, itchy and fragile and can break down into an ulcer. Squeezing the leg with bandages or stockings helps, and the leaking veins can be sealed shut.",
    student:
      "Chronic venous insufficiency is failure of venous return from the legs due to valve incompetence (reflux), obstruction after deep vein thrombosis (DVT), or calf pump failure, causing sustained venous hypertension. Varicose veins are dilated, tortuous superficial veins from reflux, usually at the saphenofemoral or saphenopopliteal junction. Skin changes in the gaiter area: oedema, haemosiderin pigmentation, venous eczema, lipodermatosclerosis, atrophie blanche and ulceration, classically above the medial malleolus. Duplex ultrasound confirms reflux. Refer symptomatic varicose veins, skin changes, superficial vein thrombosis, bleeding and ulcers to a vascular service. Interventional treatment in order of preference is endothermal ablation, ultrasound-guided foam sclerotherapy, then surgery. Venous ulcers are treated with compression after an ankle brachial pressure index (ABPI) has excluded significant arterial disease.",
    advanced:
      "What damages the skin is ambulatory venous hypertension: pressure that fails to fall during walking. Proposed pathways from pressure to ulceration include leucocyte trapping and activation, pericapillary fibrin cuffs and chronic inflammation with matrix degradation. Deep venous reflux or post-thrombotic obstruction responds less well to superficial vein treatment than isolated superficial reflux does.",
  },
  normal: {
    beginner: "When you walk, the calf muscles squeeze the deep veins and push blood upwards. Valves stop it falling back, so pressure in the ankle veins drops with every step.",
    student:
      "Superficial veins (great and small saphenous) drain through perforators and at the saphenofemoral and saphenopopliteal junctions into the deep veins. Bicuspid valves direct flow upwards and from superficial to deep. Standing still, ankle venous pressure equals the height of the column of blood to the heart; the calf pump lowers it sharply during walking.",
    advanced: "The calf pump needs competent valves, a mobile ankle and contracting muscle; failure of any one raises ambulatory venous pressure.",
  },
  keyPoints: [
    "Leaking valves cause venous hypertension; the skin damage follows the pressure.",
    "Venous ulcers: gaiter area, shallow, irregular, with pigmentation, eczema and lipodermatosclerosis.",
    "Check ABPI before compression to exclude significant arterial disease.",
    "Compression heals venous ulcers; treating superficial reflux helps healing and reduces recurrence.",
    "Bleeding varicose veins: elevate the leg, apply firm pressure, refer urgently.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Age, pregnancy, obesity, standing, family history, previous DVT",
      why: {
        beginner: "Some people inherit weaker vein walls. Pregnancy, weight, long hours standing and old clots add strain or damage the valves.",
        student: "Primary reflux reflects vein wall and valve weakness with raised venous pressure from pregnancy, obesity or prolonged standing. Secondary insufficiency follows DVT, which destroys valves and may leave obstruction (post-thrombotic syndrome).",
      },
      claims: ["CV-VI-010"],
    },
    {
      id: "valves",
      kind: "process",
      label: "Vein valves become incompetent",
      from: [{ id: "risk", verb: "dilate the vein and damage valves, so", type: "causes" }],
      why: {
        beginner: "The vein widens and the valve flaps no longer meet.",
        student: "Dilatation separates the valve cusps; incompetence at one level exposes the next valve down to a taller column of blood, so reflux spreads distally.",
      },
      claims: ["CV-VI-010"],
    },
    {
      id: "reflux",
      kind: "process",
      label: "Blood refluxes down the leg",
      from: [{ id: "valves", verb: "allow", type: "causes" }],
      why: "Blood falls back from the deep to the superficial system and towards the ankle on standing. The calf pump then recirculates the same blood without emptying the leg.",
      claims: ["CV-VI-010"],
    },
    {
      id: "varices",
      kind: "sign",
      label: "Dilated, tortuous superficial veins",
      from: [{ id: "reflux", verb: "distends the surface veins, seen as", type: "reveals" }],
      why: {
        beginner: "The surface veins stretch and twist under the extra pressure and show through the skin.",
        student: "Varicose veins in the distribution of the great saphenous (medial thigh and calf) or small saphenous (posterior calf) vein, more prominent on standing.",
      },
      claims: ["CV-VI-010"],
    },
    {
      id: "pressure",
      kind: "process",
      label: "Sustained venous hypertension at the ankle",
      from: [{ id: "reflux", verb: "prevents pressure falling on walking, causing", type: "causes" }],
      predict: "Pressure in the ankle veins now stays high all day. What will that do to the capillaries and the tissue around them?",
      why: {
        beginner: "Pressure in the ankle veins should drop with each step. Now it stays high whenever the person is upright.",
        student: "Ambulatory venous hypertension is transmitted to the capillaries of the gaiter area, where the hydrostatic column is tallest.",
      },
      claims: ["CV-VI-010"],
    },
    {
      id: "ache",
      kind: "symptom",
      label: "Aching, heavy, swollen legs, worse by evening",
      from: [{ id: "pressure", verb: "pushes fluid out of capillaries, causing", type: "causes" }],
      why: {
        beginner: "Fluid leaks into the tissue through the day. The leg feels heavy and tight, and eases overnight or when the leg is raised.",
        student: "Oedema, aching, heaviness, itching and night cramps, worse with prolonged standing and heat and relieved by elevation.",
      },
      claims: ["CV-VI-010"],
    },
    {
      id: "skin",
      kind: "sign",
      label: "Pigmentation, eczema, lipodermatosclerosis",
      from: [{ id: "pressure", verb: "leaks red cells and drives inflammation, giving", type: "causes" }],
      why: {
        beginner: "Red blood cells leak out and leave rusty staining. The skin becomes inflamed, itchy and then hard and tight.",
        student: "Haemosiderin deposition, venous (stasis) eczema, fibrosis of skin and subcutaneous fat giving an inverted champagne bottle leg, and white scarred patches (atrophie blanche).",
      },
      claims: ["CV-VI-010"],
    },
    {
      id: "duplex",
      kind: "lab",
      label: "Reflux on duplex ultrasound",
      from: [{ id: "reflux", verb: "is demonstrated by", type: "reveals" }],
      why: "Duplex shows reversed flow after calf compression is released, maps which junctions and veins are incompetent, and checks the deep veins for reflux or old thrombosis.",
      claims: ["CV-VI-001"],
    },
    {
      id: "ulcer",
      kind: "complication",
      label: "Venous leg ulcer",
      from: [{ id: "skin", verb: "breaks down, often after minor trauma, into", type: "risk" }],
      why: {
        beginner: "The damaged skin cannot repair itself, so a small knock becomes an open sore that is slow to heal.",
        student: "Shallow, irregular, sloping-edged ulcer with a granulating or sloughy base in the gaiter area, usually above the medial malleolus. Other complications are bleeding from varices and superficial vein thrombosis.",
      },
      claims: ["CV-VI-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Age", "Female sex", "Pregnancy", "Obesity", "Prolonged standing", "Family history", "Previous DVT"] },
    { label: "Symptoms", items: ["Aching", "Heaviness", "Swelling", "Itching", "Night cramps", "Restless legs"] },
    { label: "Skin changes", items: ["Haemosiderin pigmentation", "Venous eczema", "Lipodermatosclerosis", "Atrophie blanche", "Ulcer"] },
    { label: "Complications", items: ["Venous ulcer", "Bleeding", "Superficial vein thrombosis", "Cellulitis"] },
    { label: "Tests", items: ["Duplex ultrasound", "ABPI before compression"] },
    { label: "Treatment", items: ["Endothermal ablation", "Foam sclerotherapy", "Surgery", "Compression bandaging", "Compression hosiery", "Emollients", "Leg elevation and exercise"] },
  ],
  presentation: {
    symptoms: [
      { text: "Aching, heavy legs after standing, eased by elevation", node: "ache" },
      { text: "Ankle swelling by evening", node: "ache", presents: ["peripheral-oedema-and-ankle-swelling", "swollen-limb-s"] },
      { text: "Itching and dry, scaly skin over the lower leg", node: "skin", presents: ["pruritus", "skin-rash-acute-and-chronic"] },
      { text: "A sore near the ankle that will not heal", node: "ulcer", presents: ["skin-ulcer-s"] },
      { text: "Bleeding from a vein after a minor knock", node: "varices" },
    ],
    signs: [
      { text: "Varicose veins on standing", node: "varices" },
      { text: "Pitting oedema", node: "ache" },
      { text: "Brown pigmentation, eczema and hard, tight skin in the gaiter area", node: "skin" },
      { text: "Shallow irregular ulcer above the medial malleolus, with normal foot pulses", node: "ulcer", presents: ["skin-ulcer-s"] },
      { text: "Tender, red, cord-like superficial vein (superficial vein thrombosis)", node: "varices" },
    ],
    labs: [
      { text: "Duplex ultrasound: reflux at the saphenofemoral or saphenopopliteal junction", node: "duplex", claims: ["CV-VI-001"] },
      { text: "ABPI in the normal range supports safe compression", node: "ulcer", claims: ["CV-VI-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Examination standing and lying, including foot pulses",
        shows: {
          beginner: "Which veins are affected, how much the skin has suffered, and whether the arteries are healthy.",
          student: "Distribution of varices, skin changes, ulcer site and character, and any sign of arterial disease, DVT or another cause of oedema.",
        },
        node: "varices",
        claims: ["CV-VI-020"],
      },
      { test: "Ankle brachial pressure index before compression", shows: "Excludes significant peripheral arterial disease, in which strong compression could cause ischaemia. Readings can be falsely high with calcified arteries.", node: "ulcer", claims: ["CV-VI-020"] },
    ],
    confirmatory: [
      { test: "Duplex ultrasound of the leg veins", shows: "Confirms reflux, identifies the incompetent segments and assesses the deep veins, which plans treatment.", node: "duplex", claims: ["CV-VI-001"] },
    ],
    definitive: [
      { test: "Biopsy of an ulcer that looks atypical or fails to heal", shows: "Excludes malignancy such as squamous cell carcinoma arising in a chronic ulcer, and other causes such as vasculitis or pyoderma gangrenosum.", node: "ulcer", claims: ["CV-VI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Bleeding varicose vein: lie the person down, raise the leg, apply firm direct pressure, and refer to a vascular service immediately", claims: ["CV-VI-001"] },
      { action: "Infected ulcer with spreading cellulitis: antibiotics according to local policy; routine swabbing of uninfected ulcers is not helpful", claims: ["CV-VI-020"] },
    ],
    firstLine: [
      { action: "Refer to a vascular service: symptomatic varicose veins, skin changes of venous insufficiency, superficial vein thrombosis, and active or healed venous ulcers", claims: ["CV-VI-001"] },
      { action: "Venous ulcer: multilayer compression bandaging once arterial supply is adequate, with wound cleaning, simple non-adherent dressings, emollients, leg elevation and encouragement to walk", claims: ["CV-VI-020"] },
      { action: "General advice: weight loss, regular walking, avoiding long periods of standing, raising the legs at rest", claims: ["CV-VI-020"] },
    ],
    definitive: [
      { action: "Treat confirmed truncal reflux: endothermal ablation (radiofrequency or laser) first; ultrasound-guided foam sclerotherapy if that is unsuitable; surgery (ligation and stripping) if neither is suitable", claims: ["CV-VI-001"] },
      { action: "Compression hosiery for symptoms when interventional treatment is unsuitable, and long-term after an ulcer has healed to reduce recurrence", claims: ["CV-VI-001", "CV-VI-020"] },
    ],
    escalation: [
      { action: "Ulcer not improving with good compression: reassess the diagnosis, recheck arterial supply, consider biopsy and refer to a specialist leg ulcer or vascular service", claims: ["CV-VI-020"] },
      { action: "Venous eczema not settling with emollients: a topical corticosteroid, and consider contact allergy to dressings or creams", claims: ["CV-VI-020"] },
    ],
  },
  reasoning: [
    { answer: "Valves and the calf muscle pump move blood up the leg and lower ankle venous pressure during walking." },
    { answer: "Valves fail, or the deep veins are scarred after thrombosis, so blood refluxes and pressure stays high." },
    { answer: "Surface veins dilate, fluid and red cells leak into the tissues, and the skin becomes inflamed, fibrotic and eventually ulcerated." },
    { answer: "Varicose veins, aching and swelling worse by evening, then pigmentation, eczema, hard skin and a shallow ulcer at the inner ankle." },
    { answer: "Arterial ulcer, neuropathic (diabetic) ulcer, pressure ulcer, vasculitis, pyoderma gangrenosum, malignancy; for swelling, DVT, heart failure, lymphoedema and cellulitis." },
    { answer: "Bleeding varices, an acutely swollen painful leg suggesting DVT, a cold or pulseless foot, spreading infection, and an ulcer with a raised rolled edge or one that will not heal." },
    { answer: "Counter the venous pressure with compression and elevation, and remove the reflux by closing the incompetent superficial veins." },
    { answer: "A low ABPI or absent pulses means arterial disease, where strong compression is unsafe and vascular assessment comes first; deep venous disease limits what superficial treatment can achieve." },
  ],
  twist: {
    change: "The same ulcer is found in a woman who smokes and has diabetes. Her foot is cool, the pulses cannot be felt and her ABPI is 0.5.",
    consequence: "She has significant arterial disease as well. Standard compression could make the leg ischaemic, so she needs urgent vascular assessment before any compression is applied.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how incompetent vein valves lead to an ulcer above the medial malleolus.",
      prompt: "Follow venous pressure at the ankle during walking.",
      keyPoints: ["Reflux prevents the calf pump lowering venous pressure", "Sustained venous hypertension is greatest at the ankle", "Capillary leak of fluid, red cells and inflammatory cells", "Fibrosis and poor skin nutrition; minor trauma fails to heal"],
      model: "With competent valves each calf contraction empties the deep veins and ankle venous pressure falls. When valves leak, blood refluxes and pressure stays high during walking. The pressure is transmitted to capillaries in the gaiter area, which leak fluid, red cells and proteins and trap white cells. Chronic inflammation and fibrosis follow, the skin is poorly nourished, and a minor injury becomes a non-healing ulcer.",
      rule: "It is the pressure, not the visible veins, that ulcerates.",
    },
    q2: {
      kind: "recognition",
      stem: "A 70-year-old man has a shallow, irregular, weeping ulcer above his medial malleolus with surrounding brown pigmentation and hard, tight skin. The ulcer is not very painful and his foot pulses are normal.",
      prompt: "What type of ulcer is this?",
      keyPoints: ["Gaiter area", "Shallow with irregular sloping edge", "Haemosiderin and lipodermatosclerosis", "Normal pulses"],
      model: "A venous ulcer. The site, the shallow irregular shape, the surrounding venous skin changes and normal arterial pulses are typical.",
      answerLabel: "Venous ulcer",
      rule: "Gaiter area, brown skin, warm foot: venous.",
    },
    q3: {
      kind: "investigation",
      stem: "A 66-year-old woman has a venous-looking ulcer above her medial malleolus. The nurse plans to start compression bandaging.",
      lead: "Which investigation should be done first?",
      options: [
        { text: "Ankle brachial pressure index", why: "Correct. Significant arterial disease must be excluded before compression." },
        { text: "Wound swab", why: "Ulcers are colonised; swab only when there are clinical signs of infection.", errorType: "application" },
        { text: "D-dimer", why: "There is no suggestion of acute DVT.", errorType: "reading" },
        { text: "Ulcer biopsy", why: "Reserved for atypical or non-healing ulcers.", errorType: "sequencing" },
        { text: "X-ray of the ankle", why: "Only if osteomyelitis is suspected, for example with a deep ulcer over bone.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Compression on a limb with poor arterial inflow risks ischaemia and tissue loss.",
      rule: "No compression before ABPI.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 45-year-old man has symptomatic varicose veins. Duplex ultrasound confirms great saphenous vein reflux from the saphenofemoral junction with normal deep veins. He is suitable for any treatment.",
      lead: "Which treatment is offered first?",
      options: [
        { text: "Endothermal ablation", why: "Correct. Radiofrequency or laser ablation of the refluxing vein is the first-choice intervention." },
        { text: "Surgical ligation and stripping", why: "Used when endothermal ablation and foam sclerotherapy are unsuitable.", errorType: "sequencing" },
        { text: "Ultrasound-guided foam sclerotherapy", why: "Second choice when endothermal ablation is unsuitable.", errorType: "sequencing" },
        { text: "Lifelong compression hosiery alone", why: "For people in whom interventional treatment is unsuitable.", errorType: "application" },
        { text: "Anticoagulation", why: "Treats thrombosis, not reflux.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "The order of interventions is ablation, then foam, then surgery.",
      rule: "Heat, then foam, then knife.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 74-year-old smoker has a small, deep, punched-out ulcer on the tip of his great toe. It is very painful at night and eased by hanging the leg out of bed. The foot is cold and hairless.",
      lead: "Which type of ulcer is most likely?",
      options: [
        { text: "Arterial ulcer", why: "Correct. Distal site, punched-out edge, rest pain and a cold pulseless foot indicate ischaemia." },
        { text: "Venous ulcer", why: "Shallow, in the gaiter area, with pigmentation and a warm foot.", errorType: "discrimination" },
        { text: "Neuropathic ulcer", why: "Painless, at pressure points under the foot, with surrounding callus and loss of sensation.", errorType: "discrimination" },
        { text: "Pressure ulcer", why: "Occurs over bony prominences in immobile people, such as the heel or sacrum.", errorType: "reading" },
        { text: "Pyoderma gangrenosum", why: "Rapidly enlarging ulcer with a purple undermined edge, often with inflammatory bowel disease.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Site, edge, pain and the state of the foot separate the three common leg ulcers.",
      rule: "Toes and pain: arterial. Ankle and stain: venous. Sole and numb: neuropathic.",
    },
  },
  levels: {
    "Age, pregnancy, obesity, standing, family history, previous DVT": { beginner: "Age, pregnancy, weight, standing, family, old clots" },
    "Vein valves become incompetent": { beginner: "The vein valves leak" },
    "Blood refluxes down the leg": { beginner: "Blood falls back down the leg" },
    "Dilated, tortuous superficial veins": { beginner: "Bulging, twisted veins" },
    "Sustained venous hypertension at the ankle": { beginner: "Pressure stays high in the ankle veins" },
    "Aching, heavy, swollen legs, worse by evening": { beginner: "Aching, heavy, swollen legs" },
    "Pigmentation, eczema, lipodermatosclerosis": { beginner: "Brown, itchy, hardened skin" },
    "Reflux on duplex ultrasound": { beginner: "A scan shows blood flowing the wrong way" },
    "Venous leg ulcer": { beginner: "A sore near the ankle that is slow to heal" },
  },
  enquiry: {
    opening: "High pressure in a vein is a mechanical problem. A hole in the skin is a biological one. The link between them is still argued over.",
    questions: [
      {
        question: "How does raised venous pressure lead to skin breakdown?",
        status: "debated",
        answer: {
          beginner: "High pressure makes the tiniest vessels leaky and attracts inflammatory cells. Over years the skin becomes scarred and poorly fed, so it cannot heal. Exactly which step matters most is not agreed.",
          student: "Several mechanisms have been proposed: a cuff of fibrin around capillaries acting as a barrier to oxygen; white cells trapped in the microcirculation releasing enzymes and free radicals; and growth factors trapped in the tissue so they cannot support repair. These are not mutually exclusive, and chronic inflammation is common to all.",
          advanced: "The fibrin cuff as a simple diffusion barrier has been questioned, and attention has moved to leucocyte-endothelial activation and matrix metalloproteinase activity. That compression heals ulcers without correcting reflux shows that lowering transmural pressure and oedema is enough to shift the balance towards repair.",
        },
        discriminate: "If a diffusion barrier were the main mechanism, tissue oxygen levels should predict healing better than markers of inflammation do.",
        limits: "Most evidence is from biopsies and small physiological studies; there is no single accepted model.",
        claims: ["CV-VI-010"],
      },
    ],
  },
  sources: [S.cg168, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-VI-010", text: "Anatomy of superficial and deep leg veins, the calf muscle pump, primary valve incompetence and post-thrombotic damage, ambulatory venous hypertension, symptoms, the sequence of skin changes in the gaiter area, features of venous ulcers and how they differ from arterial and neuropathic ulcers, complications, and proposed mechanisms linking venous hypertension to ulceration. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-VI-001", text: "NICE CG168: refer bleeding varicose veins to a vascular service immediately; refer symptomatic primary or recurrent varicose veins, skin changes of chronic venous insufficiency, superficial vein thrombosis with suspected incompetence, and active (not healed within 2 weeks) or healed venous leg ulcers. Duplex ultrasound to confirm varicose veins and truncal reflux and plan treatment. Truncal reflux: endothermal ablation first, ultrasound-guided foam sclerotherapy if unsuitable, then surgery; compression after intervention for no more than 7 days; no compression hosiery to treat varicose veins unless intervention is unsuitable; no intervention in pregnancy except in exceptional circumstances.", source: "nice-cg168", locator: "Recommendations 1.1.1, 1.2.1, 1.2.2, 1.3.1 to 1.3.4, 1.4.2, 1.4.3", review: "unreviewed" },
    { id: "CV-VI-020", text: "ABPI before compression; ulcer biopsy; multilayer compression bandaging and wound care for venous ulcers; antibiotics only for infection; lifestyle advice; hosiery after ulcer healing; venous eczema treatment. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
