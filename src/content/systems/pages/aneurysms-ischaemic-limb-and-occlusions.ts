import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Aneurysms, ischaemic limb and occlusions, centred on peripheral arterial disease of the leg: claudication,
 * chronic limb-threatening ischaemia, acute occlusion and popliteal aneurysm. Teaching draft, not clinically
 * reviewed. No guideline was read for this page; management is flagged unchecked. Aortic aneurysm and arterial
 * thrombosis and embolism have their own pages.
 */
export const aneurysmsIschaemicLimbAndOcclusions: TopicPage = {
  slug: "aneurysms-ischaemic-limb-and-occlusions",
  vignette: {
    text:
      "A 68-year-old man who has smoked since his teens gets a cramping pain in his right calf after walking about 100 metres on the flat. It goes within a couple of minutes of standing still and returns at the same distance. Over the last month a burning pain in the forefoot has woken him at night, and he sleeps with the leg hanging out of bed. The foot is cool and hairless and the foot pulses cannot be felt.",
    question: "Why does hanging the foot over the side of the bed ease his night pain?",
    reveal:
      "Peripheral arterial disease that has progressed from intermittent claudication to rest pain. Atherosclerosis has narrowed the leg arteries so far that flow is not enough even at rest; lying flat removes the help of gravity, and hanging the leg down adds it back. Rest pain means the limb is threatened: he needs an ankle brachial pressure index, urgent vascular assessment for revascularisation, and treatment of his cardiovascular risk.",
  },
  summary: {
    beginner:
      "Fatty narrowing of the leg arteries limits the blood that muscles can get. At first the calf cramps on walking and settles with rest. If the narrowing worsens the foot hurts at rest and wounds stop healing. A sudden blockage makes the leg cold, pale and painful within hours and is an emergency. Arteries can also balloon out behind the knee and then clot.",
    student:
      "Peripheral arterial disease (PAD) is atherosclerotic narrowing of the limb arteries. Intermittent claudication: reproducible exertional muscle pain relieved by rest. Chronic limb-threatening ischaemia: rest pain, ulceration or gangrene. Acute limb ischaemia: sudden pain, pallor, pulselessness, perishing cold, paraesthesia and paralysis. Measure the ankle brachial pressure index (ABPI): below 0.9 supports PAD, below 0.5 suggests severe disease. Treat with smoking cessation, supervised exercise, an antiplatelet and a statin; revascularise (angioplasty or bypass) for limb-threatening or disabling disease. A popliteal aneurysm is the commonest peripheral aneurysm, is often bilateral and usually presents by thrombosing or embolising rather than rupturing.",
    advanced:
      "Symptoms track the balance between a fixed inflow resistance and collateral supply, so a slowly progressive occlusion can be silent while an embolus in a previously normal artery is catastrophic. ABPI is falsely high when calcified vessels cannot be compressed, typically in diabetes and chronic kidney disease, where toe pressures are more reliable. PAD marks systemic atherosclerosis: most deaths in these patients are from heart attack and stroke, not from the leg.",
  },
  normal: {
    beginner: "Leg arteries carry blood down to the muscles and skin. When you walk they widen so the muscles get much more blood.",
    student:
      "Resting limb flow is low; exercise raises muscle flow many times over through arteriolar dilatation. Ankle systolic pressure is normally equal to or slightly higher than brachial pressure, giving an ABPI of about 1.0 to 1.2.",
    advanced: "Flow across a stenosis falls steeply once the radius is substantially reduced, and the pressure drop grows as flow rises, which is why pressure falls after exercise in a diseased limb.",
  },
  keyPoints: [
    "Calf pain at a fixed walking distance, relieved by rest within minutes: intermittent claudication.",
    "Rest pain, ulcers or gangrene mean the limb is threatened: urgent vascular referral.",
    "ABPI below 0.9 supports peripheral arterial disease; calcified arteries give a falsely high reading.",
    "Every patient needs cardiovascular risk reduction: stop smoking, antiplatelet, statin.",
    "A sudden cold, pale, painful limb is acute limb ischaemia: an emergency measured in hours.",
    "A popliteal aneurysm threatens the limb by clotting or embolising; look for one on the other side and in the aorta.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Smoking, diabetes, hypertension, raised lipids, age",
      why: {
        beginner: "These damage artery walls over many years. Smoking and diabetes matter most in the legs.",
        student: "The same risk factors as coronary disease; smoking and diabetes carry the strongest association with limb disease.",
      },
      claims: ["CV-LIMB-010"],
    },
    {
      id: "plaque",
      kind: "process",
      label: "Atherosclerotic narrowing of the limb arteries",
      from: [{ id: "risk", verb: "over years build", type: "causes" }],
      why: {
        beginner: "Fatty patches grow in the artery wall and narrow the channel.",
        student: "Commonly aorto-iliac, femoro-popliteal or tibial. The level of disease predicts the muscle group that hurts: buttock and thigh, or calf.",
      },
      claims: ["CV-LIMB-010"],
    },
    {
      id: "collateral",
      kind: "compensation",
      label: "Collateral vessels enlarge",
      from: [{ id: "plaque", verb: "is partly bypassed as", type: "compensates" }],
      why: {
        beginner: "Small side branches widen and carry blood around the narrowing.",
        student: "Collaterals develop over months, which is why a gradual occlusion may cause only claudication while the same occlusion arriving suddenly threatens the limb.",
      },
      claims: ["CV-LIMB-010"],
    },
    {
      id: "claudication",
      kind: "symptom",
      label: "Intermittent claudication",
      from: [{ id: "plaque", verb: "limits exercise flow, felt as", type: "causes" }],
      predict: "Flow is enough at rest. What will the calf muscle feel when it needs several times more blood?",
      why: {
        beginner: "The muscle runs short of oxygen during walking and cramps. Standing still lets supply catch up.",
        student: "Demand exceeds a fixed supply on exertion. Pain is reproducible at the same distance and settles within minutes of rest, unlike spinal claudication, which needs sitting or bending forward.",
      },
      claims: ["CV-LIMB-010"],
    },
    {
      id: "abpi",
      kind: "lab",
      label: "Reduced ankle brachial pressure index",
      from: [{ id: "plaque", verb: "lowers ankle pressure, shown by", type: "reveals" }],
      why: {
        beginner: "The blood pressure at the ankle is lower than in the arm.",
        student: "Below 0.9 supports PAD; below 0.5 suggests severe disease. Values above about 1.3 suggest incompressible calcified vessels and do not exclude disease.",
      },
      claims: ["CV-LIMB-010"],
    },
    {
      id: "clti",
      kind: "process",
      label: "Flow inadequate at rest",
      from: [
        { id: "plaque", verb: "progresses until there is", type: "causes" },
        { id: "collateral", verb: "can no longer prevent", type: "worsens" },
      ],
      why: {
        beginner: "Now the skin and nerves of the foot are short of blood even when resting.",
        student: "Chronic limb-threatening ischaemia: rest pain in the forefoot, worse lying flat and eased by dependency, with or without tissue loss.",
      },
      claims: ["CV-LIMB-010"],
    },
    {
      id: "tissue",
      kind: "complication",
      label: "Ulceration, gangrene and amputation",
      from: [{ id: "clti", verb: "leads to", type: "causes" }],
      why: {
        beginner: "Small injuries cannot heal without blood, so skin breaks down and tissue dies.",
        student: "Arterial ulcers are punched out, painful and found on toes, heel and pressure points. Infection on ischaemic tissue speeds limb loss.",
      },
      claims: ["CV-LIMB-010"],
    },
    {
      id: "aneurysm",
      kind: "process",
      label: "Popliteal aneurysm fills with thrombus",
      from: [{ id: "risk", verb: "also weaken the wall, forming a", type: "risk" }],
      why: {
        beginner: "The artery behind the knee balloons out. Blood swirls in the bulge and clots.",
        student: "Presents as an expansile mass in the popliteal fossa. About half are bilateral and many coexist with an aortic aneurysm. The danger is thrombosis or distal embolism, not rupture.",
      },
      claims: ["CV-LIMB-010"],
    },
    {
      id: "acute",
      kind: "complication",
      label: "Acute limb ischaemia",
      from: [
        { id: "plaque", verb: "can thrombose suddenly, causing", type: "risk" },
        { id: "aneurysm", verb: "can thrombose or embolise, causing", type: "risk" },
      ],
      why: {
        beginner: "A sudden blockage leaves the leg cold, white and very painful. Without blood, nerve and muscle die within hours.",
        student: "Pain, pallor, pulselessness, perishing cold, paraesthesia, paralysis. Sensory loss and weakness mean the limb is immediately threatened.",
      },
      claims: ["CV-LIMB-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Smoking", "Diabetes", "Hypertension", "Raised cholesterol", "Age", "Chronic kidney disease"] },
    { label: "Chronic stages", items: ["Asymptomatic", "Intermittent claudication", "Rest pain", "Ulceration or gangrene"] },
    { label: "Acute limb ischaemia", items: ["Pain", "Pallor", "Pulseless", "Perishing cold", "Paraesthesia", "Paralysis"] },
    { label: "Tests", items: ["Ankle brachial pressure index", "Duplex ultrasound", "CT or MR angiography"] },
    { label: "Treatment", items: ["Stopping smoking", "Supervised exercise", "Antiplatelet", "Statin", "Angioplasty", "Bypass surgery", "Amputation"] },
    { label: "Peripheral aneurysms", items: ["Popliteal", "Femoral", "False aneurysm after arterial puncture"] },
  ],
  presentation: {
    symptoms: [
      { text: "Cramping calf, thigh or buttock pain on walking, relieved by standing still", node: "claudication", presents: ["limb-claudication"] },
      { text: "Burning forefoot pain at night, eased by hanging the leg out of bed", node: "clti" },
      { text: "Sudden cold, painful, numb limb", node: "acute", presents: ["pulseless-limb"], claims: ["CV-LIMB-010"] },
      { text: "Erectile dysfunction with buttock claudication in aorto-iliac disease", node: "plaque", presents: ["sexual-dysfunction"] },
    ],
    signs: [
      { text: "Weak or absent pulses, cool skin, hair loss, slow capillary refill", node: "plaque", presents: ["pulseless-limb"] },
      { text: "Pallor on elevation and dusky redness on dependency (Buerger's test)", node: "clti", presents: ["cold-red-painful-digits"] },
      { text: "Punched-out painful ulcers on toes or heel; dry gangrene", node: "tissue", presents: ["skin-ulcer-s"] },
      { text: "Expansile pulsatile mass behind the knee", node: "aneurysm" },
    ],
    labs: [
      { text: "ABPI below 0.9; falsely high with calcified vessels", node: "abpi", claims: ["CV-LIMB-020"] },
      { text: "HbA1c, lipids, renal function and full blood count for risk and fitness", node: "risk" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, pulse examination and ankle brachial pressure index",
        shows: {
          beginner: "Compares blood pressure at the ankle with the arm. A lower ankle pressure means a narrowed artery above it.",
          student: "Below 0.9 supports PAD and below 0.5 suggests severe disease. A normal or high value with a typical history, especially in diabetes, needs further testing rather than reassurance.",
        },
        node: "abpi",
        claims: ["CV-LIMB-001"],
      },
      { test: "Blood pressure, HbA1c, lipids, renal function, full blood count, ECG", shows: "Modifiable risk and coexisting cardiac disease.", node: "risk", claims: ["CV-LIMB-020"] },
    ],
    confirmatory: [
      { test: "Arterial duplex ultrasound", shows: "First imaging test when revascularisation is being considered: site and severity of stenosis or occlusion, and the size of a popliteal aneurysm.", node: "plaque", claims: ["CV-LIMB-001"] },
    ],
    definitive: [
      { test: "Contrast MR angiography (CT angiography if MRA is unsuitable); catheter angiography at the time of intervention", shows: "A map of inflow, the lesion and run-off vessels to plan angioplasty or bypass.", node: "plaque", claims: ["CV-LIMB-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute limb ischaemia: analgesia, intravenous heparin and immediate discussion with the vascular team", detail: "Do not wait for imaging before calling. See the arterial thrombosis and embolism page.", claims: ["CV-LIMB-020"] },
      { action: "Rest pain, ulceration or gangrene: urgent vascular referral, pain relief and protection of the foot", claims: ["CV-LIMB-020"] },
    ],
    firstLine: [
      { action: "Stop smoking, with support; control blood pressure and diabetes", claims: ["CV-LIMB-020"] },
      { action: "Antiplatelet (clopidogrel is an option; rivaroxaban plus aspirin for symptomatic PAD at high risk) and a high-intensity statin", claims: ["CV-LIMB-001","CV-LIMB-020"] },
      { action: "Supervised exercise programme for claudication: offered to everyone with claudication, for example 2 hours a week for 3 months, walking to maximal pain", claims: ["CV-LIMB-001"] },
    ],
    definitive: [
      { action: "Revascularisation by angioplasty, with or without a stent, or by bypass surgery when claudication stays limiting after risk factor advice and supervised exercise, or the limb is threatened (decided by a vascular MDT)", claims: ["CV-LIMB-001"] },
      { action: "Naftidrofuryl oxalate is an option for claudication when exercise has not helped and the person prefers not to be referred for revascularisation", claims: ["CV-LIMB-001"] },
      { action: "Popliteal aneurysm: elective repair, by bypass with exclusion or a stent graft, when large or symptomatic", claims: ["CV-LIMB-020"] },
    ],
    escalation: [
      { action: "Amputation at the lowest level that will heal, with rehabilitation, when revascularisation is impossible or has failed; decided by a vascular multidisciplinary team", claims: ["CV-LIMB-001","CV-LIMB-020"] },
    ],
  },
  reasoning: [
    { answer: "Limb arteries deliver a small flow at rest and many times more to exercising muscle." },
    { answer: "Atherosclerosis narrows the artery; an aneurysm widens it and fills with clot. Either can block suddenly." },
    { answer: "First flow fails on exertion, then at rest, then tissue breaks down. A sudden occlusion without collaterals threatens the limb in hours." },
    { answer: "Reproducible exertional muscle pain; later night pain in the forefoot, ulcers and gangrene; or a suddenly cold, pale, pulseless limb." },
    { answer: "Spinal stenosis, venous claudication, nerve root pain, osteoarthritis of hip or knee, diabetic neuropathy, compartment syndrome." },
    { answer: "Rest pain, tissue loss, and any sudden change with sensory loss or weakness need same-day vascular assessment." },
    { answer: "Reduce cardiovascular risk in everyone, exercise for claudication, and restore flow when the limb is threatened or life is badly limited." },
    { answer: "Diabetes makes ABPI unreliable and hides pain; a normal pulse in the other leg with atrial fibrillation points to embolism; a mass behind the knee points to an aneurysm." },
  ],
  twist: {
    change: "The same man wakes with the right leg suddenly white, cold and numb, and he cannot move his toes.",
    consequence: "This is no longer chronic disease but acute limb ischaemia, probably thrombosis on his existing plaque. Numbness and weakness mean the limb is immediately threatened: heparin and emergency revascularisation, not an outpatient exercise programme.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a superficial femoral artery stenosis causes calf pain on walking but none at rest.",
      prompt: "What happens to supply and demand?",
      keyPoints: ["Resting muscle flow is low", "Exercise needs a large rise in flow", "A fixed stenosis caps flow", "Ischaemic pain that settles when demand falls"],
      model: "At rest the calf needs little blood and the narrowed artery, helped by collaterals, supplies it. Walking raises demand many times over, but flow through a fixed stenosis cannot rise to match, so the muscle becomes ischaemic and hurts. Stopping lowers demand and the pain settles within minutes.",
      rule: "Fixed supply, variable demand.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old woman with diabetes has a painful punched-out ulcer on the tip of her great toe and pain in the foot at night. Her ABPI is 1.4.",
      prompt: "How do you interpret the ABPI, and what is the diagnosis?",
      keyPoints: ["ABPI above 1.3 suggests calcified incompressible arteries", "It does not exclude arterial disease", "Rest pain with tissue loss", "Urgent vascular assessment with toe pressures or duplex"],
      model: "The reading is falsely high because calcified arteries cannot be compressed by the cuff. Rest pain with an arterial ulcer is chronic limb-threatening ischaemia until proven otherwise, and she needs urgent vascular assessment with toe pressures or duplex imaging.",
      answerLabel: "Chronic limb-threatening ischaemia with a falsely high ABPI",
      rule: "A high ABPI in diabetes is not a normal ABPI.",
    },
    q3: {
      kind: "investigation",
      stem: "A 64-year-old smoker has calf pain after 200 metres that settles with rest. Foot pulses are weak.",
      lead: "Which is the most appropriate first investigation?",
      options: [
        { text: "Ankle brachial pressure index", why: "Correct. A simple bedside test that supports the diagnosis and grades severity." },
        { text: "CT angiography", why: "Imaging is for planning revascularisation, not the first test.", errorType: "sequencing" },
        { text: "MRI of the lumbar spine", why: "For spinal claudication, which is relieved by sitting or flexing rather than standing still.", errorType: "discrimination" },
        { text: "Venous duplex ultrasound", why: "Looks for venous thrombosis or reflux, not arterial narrowing.", errorType: "knowledge" },
        { text: "D-dimer", why: "No role in diagnosing chronic arterial disease.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Compare ankle with brachial systolic pressure before any imaging.",
      rule: "Pulses, then ABPI, then imaging.",
    },
    q4: {
      kind: "management",
      stem: "A 60-year-old man has stable intermittent claudication, an ABPI of 0.7 and no rest pain. He still smokes.",
      lead: "Besides smoking cessation, which is the most appropriate initial management?",
      options: [
        { text: "Supervised exercise, an antiplatelet and a statin", why: "Correct. Exercise improves walking distance and the medicines lower heart attack and stroke risk." },
        { text: "Urgent femoro-popliteal bypass", why: "Surgery is for limb-threatening or disabling disease after conservative measures.", errorType: "sequencing" },
        { text: "Advice to avoid walking until the pain is investigated", why: "Walking into the pain is the treatment, not a harm.", errorType: "mechanism" },
        { text: "Warfarin", why: "Anticoagulation is not standard treatment for stable claudication.", errorType: "knowledge" },
        { text: "Compression stockings", why: "Compression can worsen arterial insufficiency.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Claudication is treated first with risk reduction and exercise; revascularisation is reserved.",
      rule: "Claudication: risk reduction and exercise first.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 70-year-old has bilateral leg pain on walking. It eases only when he sits down or leans on a shopping trolley, and cycling does not bring it on. Foot pulses are normal.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Lumbar spinal stenosis", why: "Correct. Posture-dependent relief with normal pulses points to neurogenic claudication." },
        { text: "Peripheral arterial disease", why: "Would be relieved by standing still and brought on by cycling, with reduced pulses.", errorType: "discrimination" },
        { text: "Deep vein thrombosis", why: "Causes a swollen tender calf, not exertional bilateral pain.", errorType: "knowledge" },
        { text: "Popliteal aneurysm", why: "Presents as a mass or with acute ischaemia.", errorType: "reading" },
        { text: "Chronic limb-threatening ischaemia", why: "Rest pain and tissue loss, with absent pulses.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Relief by flexing the spine, not just by stopping, separates neurogenic from vascular claudication.",
      rule: "Stand still and it goes: artery. Sit or bend and it goes: spine.",
    },
  },
  levels: {
    "Smoking, diabetes, hypertension, raised lipids, age": { beginner: "Smoking, sugar, pressure, cholesterol, age" },
    "Atherosclerotic narrowing of the limb arteries": { beginner: "Fatty patches narrow the leg arteries" },
    "Collateral vessels enlarge": { beginner: "Side branches widen to help" },
    "Intermittent claudication": { beginner: "Calf cramps on walking" },
    "Reduced ankle brachial pressure index": { beginner: "Low blood pressure at the ankle" },
    "Flow inadequate at rest": { beginner: "Not enough blood even at rest" },
    "Ulceration, gangrene and amputation": { beginner: "Sores that will not heal; tissue dies" },
    "Popliteal aneurysm fills with thrombus": { beginner: "A bulge behind the knee fills with clot" },
    "Acute limb ischaemia": { beginner: "Sudden blockage: cold, white, painful leg" },
  },
  enquiry: {
    opening: "The treatment for a muscle that hurts because it lacks blood is to make it work until it hurts. That deserves an explanation.",
    questions: [
      {
        question: "Why does walking into the pain improve claudication when the narrowing itself does not change?",
        status: "debated",
        answer: {
          beginner: "Regular walking trains the leg to cope with less blood and may open up small side vessels. People can then walk further before the pain starts.",
          student: "Supervised exercise reliably lengthens walking distance, yet ABPI usually changes little. Proposed explanations include collateral growth, better endothelial function, more efficient muscle metabolism and altered gait and pain tolerance.",
          advanced: "Because pressure indices barely move, the benefit is probably peripheral adaptation rather than restored conduit flow: mitochondrial and capillary changes in muscle, improved microvascular function and reduced inflammation are all plausible, and their relative contributions are not settled.",
        },
        discriminate: "If collateral growth were the main mechanism, ankle pressure after exercise should rise with training; if muscle adaptation dominates, walking distance should improve with pressures unchanged.",
        limits: "Studies measure walking distance over months; adherence outside supervised programmes is poor, and long-term limb outcomes are less certain.",
        claims: ["CV-LIMB-010", "CV-LIMB-020"],
      },
    ],
  },
  sources: [S.cg147, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-LIMB-010", text: "Atherosclerotic peripheral arterial disease, collateral formation, the supply-demand basis of claudication, the features of chronic limb-threatening and acute limb ischaemia, interpretation of the ankle brachial pressure index including falsely high readings, the behaviour of popliteal aneurysms, and proposed mechanisms of benefit from exercise. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-LIMB-001", text: "CG147: assess for PAD with symptoms, diabetes, non-healing leg or foot wounds, unexplained leg pain or before compression hosiery; examine pulses and measure ABPI with a hand-held Doppler (highest ankle over highest arm pressure); in diabetes a normal or raised ABPI does not exclude PAD. Secondary prevention per NICE guidance; clopidogrel is an option, rivaroxaban plus aspirin for symptomatic PAD at high risk. Duplex ultrasound first when revascularisation is considered, then contrast MR angiography, or CT angiography if MRA is unsuitable. Offer supervised exercise to all with claudication (consider 2 hours a week for 3 months, to maximal pain). Angioplasty only after risk factor advice and failed supervised exercise; no primary stent except complete aorto-iliac occlusion; bypass if angioplasty fails or is unsuitable. Consider naftidrofuryl if exercise fails and revascularisation is declined; review at 3 to 6 months. Critical limb ischaemia: vascular MDT assessment, angioplasty or bypass, paracetamol and opioids for pain, no major amputation until revascularisation options are considered.", source: "nice-cg147", locator: "Recommendations 1.2.1 to 1.2.4, 1.3.1 to 1.3.5, 1.4.1 to 1.4.3, 1.5.1 to 1.5.10, 1.6.1 to 1.6.11", review: "unreviewed" },
    { id: "CV-LIMB-020", text: "Acute limb ischaemia; popliteal aneurysm repair thresholds; amputation level and rehabilitation; ABPI cut-offs of 0.9 and 0.5; baseline tests. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
