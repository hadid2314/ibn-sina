import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Peripheral vascular disease, centred on lower limb peripheral arterial disease: intermittent claudication,
 * chronic limb-threatening ischaemia and acute limb ischaemia. Teaching draft, not clinically reviewed.
 * Investigation and management points are general UK teaching and have not been checked against guidance.
 * Venous disease has its own page.
 */
export const peripheralVascularDisease: TopicPage = {
  slug: "peripheral-vascular-disease",
  vignette: {
    text:
      "A 68-year-old man who has smoked since his teens gets a cramping ache in his right calf after walking about 100 metres on the flat. It always comes at the same distance, sooner on a hill, and goes within two or three minutes of standing still. His right foot pulses are hard to feel and the foot is cooler than the left.",
    question: "Why does the pain come at a fixed distance and settle so quickly with rest?",
    reveal:
      "Intermittent claudication from peripheral arterial disease. A narrowed artery in the thigh delivers enough blood for resting muscle but cannot raise flow when the calf works, so the muscle becomes ischaemic at a predictable workload and recovers when it stops. Confirm with an ankle brachial pressure index, then treat the whole arterial tree: stopping smoking, exercise, an antiplatelet and a statin.",
  },
  summary: {
    beginner:
      "The arteries to the legs can fur up with fatty patches, just like the arteries of the heart. The leg muscles then run short of blood during walking and cramp, and the cramp eases with rest. If the supply falls further the foot hurts at rest, wounds do not heal and the leg is in danger. The same disease affects the heart and brain, so treatment protects those as well.",
    student:
      "Peripheral arterial disease (PAD) is atherosclerotic narrowing of the lower limb arteries. Intermittent claudication is exertional muscle pain relieved by rest. Chronic limb-threatening ischaemia is rest pain, ulceration or gangrene. Acute limb ischaemia is a sudden fall in perfusion from embolus or thrombosis, with the six Ps (pain, pallor, pulseless, perishingly cold, paraesthesia, paralysis). Assess with pulses and the ankle brachial pressure index (ABPI); image with duplex ultrasound and CT or MR angiography before intervention. Treat with smoking cessation, supervised exercise, an antiplatelet (clopidogrel) and a statin; revascularise by angioplasty or bypass for limb-threatening disease or lifestyle-limiting claudication.",
    advanced:
      "Symptoms depend on the level of disease, the collateral circulation and the demand placed on the limb, so a sedentary person may have severe disease without claudication. ABPI is falsely high when the tibial arteries are calcified and incompressible, as in diabetes and chronic kidney disease, where toe pressures are more reliable. The main cause of death in PAD is myocardial infarction or stroke, not limb loss.",
  },
  normal: {
    beginner: "Arteries carry blood down the leg to the muscles and skin. During walking they deliver many times more blood to the working muscles.",
    student:
      "The aorta divides into the iliac arteries; the femoral artery continues as the popliteal and then the tibial and peroneal arteries. Exercising muscle dilates its arterioles so flow rises several-fold. Ankle systolic pressure is normally equal to or slightly higher than brachial pressure.",
    advanced: "A stenosis becomes flow-limiting once the pressure drop across it exceeds what distal vasodilatation can offset; collateral vessels enlarge over months and can maintain resting perfusion.",
  },
  keyPoints: [
    "Calf pain at a fixed walking distance, relieved by rest within minutes: intermittent claudication.",
    "Rest pain, ulcers or gangrene mean the limb is threatened: urgent vascular referral.",
    "Sudden painful, pale, pulseless, cold limb is an emergency; numbness and weakness mean the limb is close to being lost.",
    "ABPI below 0.9 supports PAD; a high value can be false when arteries are calcified.",
    "Cardiovascular risk reduction matters as much as the leg.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Smoking, diabetes, hypertension, lipids, age",
      why: {
        beginner: "These damage the artery lining over many years. Smoking and diabetes matter most for the legs.",
        student: "The same risk factors as coronary disease; smoking and diabetes are the strongest for PAD.",
      },
      claims: ["CV-PAD-010"],
    },
    {
      id: "plaque",
      kind: "process",
      label: "Atherosclerosis narrows the limb arteries",
      from: [{ id: "risk", verb: "over years build", type: "causes" }],
      why: {
        beginner: "Fatty patches grow in the artery wall and narrow the channel.",
        student: "Commonly the superficial femoral artery (calf claudication) or the aorto-iliac segment (buttock and thigh claudication).",
      },
      claims: ["CV-PAD-010"],
    },
    {
      id: "reserve",
      kind: "process",
      label: "Flow cannot rise during walking",
      from: [{ id: "plaque", verb: "limits flow, so", type: "causes" }],
      predict: "Resting flow is adequate. What will the calf feel after a fixed amount of work?",
      why: {
        beginner: "Enough blood gets through at rest, but the narrowing cannot pass the extra that working muscle needs.",
        student: "Distal arterioles are already dilated to compensate, so there is no reserve for exercise and the muscle below the stenosis becomes ischaemic.",
      },
      claims: ["CV-PAD-010"],
    },
    {
      id: "claud",
      kind: "symptom",
      label: "Intermittent claudication",
      from: [{ id: "reserve", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "A cramping pain in the calf, thigh or buttock that comes with walking and goes with a few minutes of rest.",
        student: "Reproducible at the same distance, sooner uphill, relieved by standing still. The muscle group affected lies one level below the stenosis.",
      },
      claims: ["CV-PAD-010"],
    },
    {
      id: "pulses",
      kind: "sign",
      label: "Weak or absent pulses, cool limb",
      from: [{ id: "plaque", verb: "reduces distal pressure, giving", type: "reveals" }],
      why: "Pulses are lost below the level of disease. Hair loss, thin shiny skin and a bruit over the artery may be found.",
      claims: ["CV-PAD-010"],
    },
    {
      id: "abpi",
      kind: "lab",
      label: "Low ankle brachial pressure index",
      from: [{ id: "plaque", verb: "is measured by", type: "reveals" }],
      why: {
        beginner: "Blood pressure at the ankle is lower than in the arm because of the narrowing in between.",
        student: "Ankle systolic pressure divided by brachial systolic pressure. Below 0.9 supports PAD; lower values go with more severe disease; a high value suggests calcified, incompressible arteries.",
      },
      claims: ["CV-PAD-020"],
    },
    {
      id: "clti",
      kind: "complication",
      label: "Chronic limb-threatening ischaemia",
      from: [{ id: "plaque", verb: "when multilevel or progressive causes", type: "risk" }],
      why: {
        beginner: "Even resting skin does not get enough blood. The foot hurts at night and sores do not heal.",
        student: "Rest pain in the forefoot, worse in bed and eased by hanging the leg down, with arterial ulcers or gangrene. Buerger's test shows pallor on elevation and dusky redness on dependency.",
      },
      claims: ["CV-PAD-010"],
    },
    {
      id: "acute",
      kind: "complication",
      label: "Acute limb ischaemia",
      from: [{ id: "plaque", verb: "can thrombose, or an embolus can lodge, causing", type: "risk" }],
      why: {
        beginner: "A clot suddenly blocks the artery. The leg becomes painful, white and cold within hours.",
        student: "Thrombosis on a plaque or embolus, often from atrial fibrillation. With no time for collaterals, nerve and muscle are damaged within hours; sensory loss and weakness mark a threatened limb.",
      },
      claims: ["CV-PAD-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Smoking", "Diabetes", "Hypertension", "Raised cholesterol", "Age", "Chronic kidney disease"] },
    { label: "Patterns", items: ["Intermittent claudication", "Chronic limb-threatening ischaemia", "Acute limb ischaemia"] },
    { label: "Six Ps", items: ["Pain", "Pallor", "Pulseless", "Perishingly cold", "Paraesthesia", "Paralysis"] },
    { label: "Tests", items: ["Pulses", "ABPI", "Duplex ultrasound", "CT or MR angiography"] },
    { label: "Treatment", items: ["Stopping smoking", "Supervised exercise", "Clopidogrel", "Statin", "Angioplasty", "Bypass", "Amputation"] },
    { label: "Mimics", items: ["Spinal stenosis", "Venous claudication", "Osteoarthritis of hip", "Peripheral neuropathy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Cramping calf, thigh or buttock pain on walking, relieved by rest", node: "claud", presents: ["limb-claudication"] },
      { text: "Burning forefoot pain at night, eased by hanging the leg out of bed", node: "clti" },
      { text: "Sudden painful, cold, numb leg", node: "acute", presents: ["pulseless-limb"] },
      { text: "Erectile dysfunction with buttock claudication in aorto-iliac disease", node: "plaque" },
    ],
    signs: [
      { text: "Weak or absent foot pulses, cool skin, slow capillary refill", node: "pulses", presents: ["pulseless-limb"] },
      { text: "Hair loss, shiny skin, thickened nails", node: "pulses" },
      { text: "Punched-out painful ulcers on toes, heel or pressure points; gangrene", node: "clti", presents: ["skin-ulcer-s", "cold-red-painful-digits"] },
      { text: "Pallor on elevation and redness on dependency (Buerger's test)", node: "clti" },
      { text: "Pale or mottled limb with sensory loss or weakness", node: "acute" },
    ],
    labs: [
      { text: "ABPI below 0.9", node: "abpi", claims: ["CV-PAD-001","CV-PAD-020"] },
      { text: "Raised glucose or HbA1c, raised lipids, impaired renal function", node: "risk" },
      { text: "Irregular pulse or atrial fibrillation on ECG in embolic acute ischaemia", node: "acute" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, pulses in both legs and ABPI with a hand-held Doppler",
        shows: {
          beginner: "The story and missing pulses suggest the problem. Comparing ankle and arm pressures confirms it.",
          student: "ABPI below 0.9 supports PAD. A normal resting value does not exclude it, and calcified arteries give falsely high readings; in diabetes a normal or raised ABPI does not exclude PAD.",
        },
        node: "abpi",
        claims: ["CV-PAD-001"],
      },
      { test: "Blood pressure, FBC, renal function, lipids, HbA1c, ECG", shows: "Modifiable cardiovascular risk, anaemia that worsens ischaemia, and atrial fibrillation.", node: "risk", claims: ["CV-PAD-020"] },
    ],
    confirmatory: [
      { test: "Duplex ultrasound of the leg arteries", shows: "Site and severity of stenosis or occlusion; the usual first imaging when revascularisation is being considered.", node: "plaque", claims: ["CV-PAD-001"] },
    ],
    definitive: [
      { test: "Contrast MR angiography (CT angiography if MRA is unsuitable); catheter angiography at the time of intervention", shows: "The anatomy needed to plan angioplasty or bypass. Contrast and renal function need thought.", node: "plaque", claims: ["CV-PAD-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute limb ischaemia: urgent vascular surgical review, analgesia, oxygen if hypoxic, intravenous heparin and keep nil by mouth", detail: "Revascularisation is by embolectomy, thrombolysis, angioplasty or bypass depending on cause and viability.", claims: ["CV-PAD-020"] },
      { action: "Rest pain, ulceration or gangrene: urgent referral to the vascular team, with pain relief and foot protection", claims: ["CV-PAD-001"] },
    ],
    firstLine: [
      { action: "Stop smoking, with support and pharmacotherapy", claims: ["CV-PAD-020"] },
      { action: "Supervised exercise programme for claudication: offered to everyone with claudication, for example 2 hours a week for 3 months, walking to maximal pain", claims: ["CV-PAD-001"] },
      { action: "Secondary prevention: an antiplatelet (clopidogrel is an option; rivaroxaban plus aspirin for symptomatic PAD at high risk), a high-intensity statin, and control of blood pressure and diabetes", claims: ["CV-PAD-001","CV-PAD-020"] },
    ],
    definitive: [
      { action: "Angioplasty when claudication remains limiting after risk factor advice and supervised exercise and imaging shows it is suitable (primary stent only for complete aorto-iliac occlusion); bypass if angioplasty fails or is unsuitable", claims: ["CV-PAD-001"] },
      { action: "Consider naftidrofuryl oxalate when supervised exercise has not helped and the person prefers not to have revascularisation; stop if no benefit at 3 to 6 months. Cilostazol and pentoxifylline are not recommended", claims: ["CV-PAD-001"] },
    ],
    escalation: [
      { action: "Limb-threatening ischaemia: revascularisation discussed by a vascular multidisciplinary team; amputation when the limb cannot be saved or pain and infection cannot be controlled", claims: ["CV-PAD-001"] },
    ],
  },
  reasoning: [
    { answer: "Leg arteries deliver resting flow easily and several times more during walking." },
    { answer: "Atherosclerosis narrows the artery so flow cannot rise with demand; later it falls short even at rest." },
    { answer: "Working muscle becomes ischaemic; with worse disease skin and nerves suffer, wounds fail to heal and tissue dies." },
    { answer: "Reproducible exertional calf pain relieved by rest, weak pulses and a low ABPI; rest pain, ulcers or gangrene when severe." },
    { answer: "Spinal stenosis (eased by sitting or bending forward, pulses present), venous claudication, hip or knee arthritis, peripheral neuropathy, deep vein thrombosis." },
    { answer: "A suddenly painful, pale, pulseless, cold limb, especially with numbness or weakness; rest pain, ulceration or gangrene; a wet, infected foot in diabetes." },
    { answer: "Reduce cardiovascular risk in everyone, train the limb with exercise, and restore flow when the limb is threatened or life is limited." },
    { answer: "Diabetes with calcified vessels makes ABPI unreliable; sudden onset means embolus or thrombosis; non-viable tissue changes the aim from salvage to amputation." },
  ],
  twist: {
    change: "The same man wakes with sudden severe pain in the right leg. The foot is white and cold, he cannot feel light touch on the toes and he cannot move them.",
    consequence: "This is acute limb ischaemia with a threatened limb. It needs heparin and emergency vascular review for revascularisation within hours, not an outpatient ABPI.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why intermittent claudication appears at a fixed walking distance and settles within minutes of rest.",
      prompt: "Think about flow reserve below a stenosis.",
      keyPoints: ["Resting flow is adequate", "Distal arterioles already dilated", "Flow cannot rise with exercise", "Muscle ischaemia at a set workload, reversed when demand falls"],
      model: "Below a fixed arterial stenosis the arterioles are already dilated to keep resting flow normal. Walking raises muscle oxygen demand, but flow cannot increase, so after a consistent amount of work the muscle becomes ischaemic and painful. Stopping lowers demand to what the artery can supply and the pain goes.",
      rule: "Fixed supply, rising demand.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman with atrial fibrillation who is not anticoagulated has two hours of severe pain in a pale, cold left leg with no palpable pulses below the femoral. The other leg has normal pulses.",
      prompt: "What is the diagnosis and the likely cause?",
      keyPoints: ["Sudden onset", "Six Ps", "Normal pulses in the other leg", "Embolic source: atrial fibrillation"],
      model: "Acute limb ischaemia, most likely from an embolus that formed in the left atrium. Normal pulses in the other leg suggest there is no long-standing arterial disease, which favours embolus over thrombosis on a plaque.",
      answerLabel: "Acute limb ischaemia from embolus",
      rule: "Sudden, pulseless, good opposite pulses: embolus.",
    },
    q3: {
      kind: "investigation",
      stem: "A 66-year-old smoker has calf pain after walking 200 metres, relieved by rest. Foot pulses are weak.",
      lead: "Which is the most appropriate first test?",
      options: [
        { text: "Ankle brachial pressure index", why: "Correct. A simple bedside test that supports the diagnosis before any imaging." },
        { text: "CT angiography", why: "Used to plan revascularisation, not as the first test.", errorType: "sequencing" },
        { text: "Lumbar spine MRI", why: "For suspected spinal stenosis, where pulses are normal and sitting relieves the pain.", errorType: "discrimination" },
        { text: "Venous duplex ultrasound", why: "Looks for venous reflux or thrombosis, not arterial narrowing.", errorType: "knowledge" },
        { text: "D-dimer", why: "Relevant to venous thromboembolism; the history is chronic and exertional.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Pulses and ABPI come first; imaging follows if intervention is being considered.",
      rule: "Suspected PAD: feel pulses, measure ABPI.",
    },
    q4: {
      kind: "management",
      stem: "A man with confirmed intermittent claudication is not limited at work and has no rest pain. He smokes 20 cigarettes a day.",
      lead: "Which is the most appropriate initial management?",
      options: [
        { text: "Smoking cessation, supervised exercise, clopidogrel and a statin", why: "Correct. Risk reduction and exercise come before intervention." },
        { text: "Femoral angioplasty", why: "Considered if symptoms remain limiting after exercise and risk factor treatment.", errorType: "sequencing" },
        { text: "Femoro-popliteal bypass", why: "Reserved for limb-threatening disease or failure of other measures.", errorType: "sequencing" },
        { text: "Advise rest and avoiding walking", why: "Walking through near-maximal pain improves distance; rest does the opposite.", errorType: "mechanism" },
        { text: "Warfarin", why: "Anticoagulation is not the standard preventive treatment for stable PAD.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The greatest risk is a heart attack or stroke, and exercise improves walking distance.",
      rule: "Claudication: fix risk and walk first.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 72-year-old has pain in both legs on walking. It eases when he sits or leans forward on a trolley, not when he simply stands still. Foot pulses are easily felt.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Lumbar spinal stenosis", why: "Correct. Neurogenic claudication is posture-dependent and pulses are normal." },
        { text: "Intermittent claudication from PAD", why: "Relieved by standing still, with reduced pulses.", errorType: "discrimination" },
        { text: "Chronic limb-threatening ischaemia", why: "Gives rest pain and tissue loss, not posture-related walking pain.", errorType: "discrimination" },
        { text: "Deep vein thrombosis", why: "Usually one swollen, tender calf, not bilateral exertional pain.", errorType: "reading" },
        { text: "Acute limb ischaemia", why: "Sudden and continuous, with a cold pulseless limb.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Flexing the spine widens the canal; simply stopping is enough for vascular claudication.",
      rule: "Needs to sit or bend: think spine.",
    },
  },
  levels: {
    "Smoking, diabetes, hypertension, lipids, age": { beginner: "Smoking, sugar, pressure, cholesterol, age" },
    "Atherosclerosis narrows the limb arteries": { beginner: "Fatty patches narrow the leg arteries" },
    "Flow cannot rise during walking": { beginner: "No extra blood gets through when walking" },
    "Intermittent claudication": { beginner: "Cramp on walking that eases with rest" },
    "Weak or absent pulses, cool limb": { beginner: "Weak foot pulses and a cool foot" },
    "Low ankle brachial pressure index": { beginner: "Ankle pressure lower than arm pressure" },
    "Chronic limb-threatening ischaemia": { beginner: "Pain at rest and sores that will not heal" },
    "Acute limb ischaemia": { beginner: "A clot suddenly blocks the artery" },
  },
  enquiry: {
    opening: "Walking is what hurts in claudication, yet walking is also the treatment.",
    questions: [
      {
        question: "Why does walking into the pain increase the distance a person with claudication can walk?",
        status: "debated",
        answer: {
          beginner: "Regular walking trains the leg muscles to use oxygen better and may help small bypass vessels to open, so the same blood supply goes further.",
          student: "Exercise training improves walking distance without much change in ABPI. Proposed mechanisms include better muscle oxidative metabolism, improved endothelial function, more efficient gait and some collateral growth.",
          advanced: "That resting pressure indices change little suggests the main benefit is peripheral adaptation in muscle and microcirculation and not restored conduit flow. The relative contribution of each mechanism is not agreed.",
        },
        discriminate: "If collateral growth were the main mechanism, ankle pressures after exercise should rise with training; if muscle adaptation dominates, they should not.",
        limits: "Mechanistic studies are small and use different training regimens; adherence outside supervised programmes is poor.",
        claims: ["CV-PAD-010"],
      },
    ],
  },
  sources: [S.cg147, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-PAD-010", text: "Atherosclerosis of the lower limb arteries, flow reserve and exertional muscle ischaemia, levels of disease and the muscle groups affected, features of chronic limb-threatening and acute limb ischaemia including the six Ps, embolus versus thrombosis, neurogenic claudication as a mimic, and proposed mechanisms of benefit from exercise. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-PAD-001", text: "CG147: assess for PAD with symptoms, diabetes, non-healing leg or foot wounds, unexplained leg pain or before compression hosiery; examine pulses and measure ABPI with a hand-held Doppler (highest ankle over highest arm pressure); in diabetes a normal or raised ABPI does not exclude PAD. Secondary prevention per NICE guidance; clopidogrel is an option, rivaroxaban plus aspirin for symptomatic PAD at high risk. Duplex ultrasound first when revascularisation is considered, then contrast MR angiography, or CT angiography if MRA is unsuitable. Offer supervised exercise to all with claudication (consider 2 hours a week for 3 months, to maximal pain). Angioplasty only after risk factor advice and failed supervised exercise; no primary stent except complete aorto-iliac occlusion; bypass if angioplasty fails or is unsuitable. Consider naftidrofuryl if exercise fails and revascularisation is declined; review at 3 to 6 months. Critical limb ischaemia: vascular MDT assessment, angioplasty or bypass, paracetamol and opioids for pain, no major amputation until revascularisation options are considered.", source: "nice-cg147", locator: "Recommendations 1.2.1 to 1.2.4, 1.3.1 to 1.3.5, 1.4.1 to 1.4.3, 1.5.1 to 1.5.10, 1.6.1 to 1.6.11", review: "unreviewed" },
    { id: "CV-PAD-020", text: "Acute limb ischaemia management (outside CG147); baseline blood tests and ECG; smoking cessation drug choice; ABPI 0.9 cut-off. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
