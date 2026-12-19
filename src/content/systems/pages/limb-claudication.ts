import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Limb claudication: intermittent claudication from peripheral arterial disease, its main mimics (neurogenic and venous
 * claudication) and its threatening progressions (chronic limb-threatening and acute limb ischaemia). Teaching draft,
 * not clinically reviewed. Investigation and management points come from general UK teaching and have not yet been
 * checked against UK guidance.
 */
export const limbClaudication: TopicPage = {
  slug: "limb-claudication",
  vignette: {
    text:
      "A 67-year-old man who has smoked for 50 years gets a cramping pain in his right calf after walking about 200 metres. It forces him to stop, and it goes within a couple of minutes of standing still, so he can walk the same distance again. He has no pain at rest. His right foot pulses are hard to feel and the foot is cool compared with the left.",
    question: "What is causing the calf pain, and what is the first test?",
    reveal:
      "Intermittent claudication from peripheral arterial disease. An atherosclerotic narrowing, probably in the superficial femoral artery, lets enough blood through at rest but not the extra flow the calf muscles need when walking, so they become ischaemic and painful until he stops. The first test is the ankle brachial pressure index (ABPI). He also needs full cardiovascular risk management, because the same disease affects his heart and brain arteries: stopping smoking, a statin and an antiplatelet, plus a supervised exercise programme.",
  },
  summary: {
    beginner:
      "Claudication is muscle pain, usually in the calf, that comes on with walking and goes with rest. It happens because fatty narrowings in the leg arteries cannot let enough extra blood through during exercise. It is a warning sign of furred arteries elsewhere too, so treatment aims both to help walking and to prevent heart attack and stroke. Pain at rest, sores or a cold, pale leg mean the blood supply is seriously threatened.",
    student:
      "Intermittent claudication is reproducible exertional muscle pain relieved within minutes by standing still, caused by peripheral arterial disease (PAD). Site points to level: buttock and thigh (aortoiliac, with erectile dysfunction in Leriche syndrome), calf (femoropopliteal). Mimics: neurogenic claudication from lumbar spinal stenosis (relieved by sitting or bending forward, worse walking downhill, sensory symptoms, pulses normal) and venous claudication. Diagnose with history, pulses and ankle brachial pressure index (ABPI below 0.9 is abnormal; falsely high in calcified vessels in diabetes and chronic kidney disease), then duplex ultrasound. Treat with a supervised exercise programme and secondary prevention (stop smoking, statin, antiplatelet, blood pressure and diabetes control); refer for angioplasty or bypass if symptoms still limit life. Rest pain, ulcers or gangrene (chronic limb-threatening ischaemia) need urgent vascular referral; a sudden painful, pale, pulseless, cold limb is an emergency.",
    advanced:
      "Collateral vessels grow in response to repeated exercise-induced ischaemia, which partly explains why supervised exercise increases walking distance without changing the stenosis; improved muscle oxygen extraction and mitochondrial adaptation also contribute. ABPI is a pressure measure at rest and can be normal with a moderate stenosis; an exercise ABPI unmasks it as flow rises. Claudicants have a much higher risk of dying from myocardial infarction or stroke than of losing a leg, which is why risk-factor treatment matters more for survival than revascularisation.",
  },
  normal: {
    beginner: "When you walk, the leg muscles need several times more blood. The leg arteries widen to let it through.",
    student:
      "Exercising muscle dilates its arterioles through local metabolites (adenosine, potassium, hydrogen ions, low oxygen), lowering resistance so flow rises many-fold. This needs unobstructed conduit arteries.",
    advanced: "Once a conduit stenosis is significant, distal arterioles are already dilated at rest; exercise then lowers distal pressure further, which is why ankle pressure falls after exercise in PAD.",
  },
  keyPoints: [
    "Calf pain on walking, relieved within minutes by standing still: intermittent claudication.",
    "Relieved by sitting or bending forward, with normal pulses: neurogenic claudication.",
    "ABPI below 0.9 confirms PAD; falsely high readings occur in calcified arteries.",
    "Supervised exercise and secondary prevention first; revascularisation if still limiting.",
    "Rest pain, ulcers or gangrene: urgent vascular referral. Sudden cold, pale, pulseless limb: emergency.",
  ],
  mechanism: [
    {
      id: "demand",
      kind: "trigger",
      label: "Walking muscles need flow to rise several-fold",
      why: {
        beginner: "Working leg muscles need much more blood than resting ones.",
        student: "Metabolic vasodilatation in exercising muscle lowers resistance; flow rises only if the conduit arteries can carry it.",
      },
      claims: ["CVP-CLD-010"],
    },
    {
      id: "plaque",
      kind: "process",
      label: "Atherosclerosis narrows the leg arteries",
      from: [{ id: "demand", verb: "is limited when", type: "causes" }],
      why: {
        beginner: "Smoking, diabetes, high cholesterol and high blood pressure fur up the leg arteries over years.",
        student: "Atherosclerotic stenosis or occlusion of aortoiliac, femoral or popliteal arteries; smoking and diabetes are the strongest risk factors. Collaterals partly bypass occlusions.",
      },
      claims: ["CVP-CLD-010"],
    },
    {
      id: "ischaemia",
      kind: "process",
      label: "Flow cannot rise: muscle ischaemia during walking",
      from: [{ id: "plaque", verb: "uses up the reserve, so", type: "causes" }],
      why: {
        beginner: "At rest enough blood gets through; during walking it cannot, so the muscle runs short of oxygen and builds up waste.",
        student: "Fixed resistance limits flow; anaerobic metabolites accumulate and stimulate muscle pain afferents. Stopping lowers demand and the pain clears.",
      },
      claims: ["CVP-CLD-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Cramping calf pain on walking, relieved by standing still",
      from: [{ id: "ischaemia", verb: "is felt as", type: "causes" }],
      predict: "If the narrowing were in the common iliac artery, where would the pain be?",
      why: {
        beginner: "A cramp in the calf, thigh or buttock that comes after a fairly fixed distance and goes within minutes of stopping.",
        student: "Reproducible claudication distance, worse uphill, relieved by standing still within minutes. Pain is felt one level below the lesion: calf for femoropopliteal disease, thigh and buttock for aortoiliac disease.",
      },
      claims: ["CVP-CLD-010"],
    },
    {
      id: "abpi",
      kind: "lab",
      label: "Reduced ABPI and stenosis on duplex",
      from: [{ id: "plaque", verb: "is measured by", type: "reveals" }],
      why: {
        beginner: "Comparing blood pressure at the ankle and the arm shows whether the leg arteries are narrowed.",
        student: "ABPI below 0.9 indicates PAD; very low values suggest severe disease. Above about 1.3 suggests incompressible calcified arteries (diabetes, CKD), where toe pressures or duplex are needed. Duplex ultrasound localises the lesion.",
      },
      claims: ["CVP-CLD-020"],
    },
    {
      id: "neuro",
      kind: "process",
      label: "Spinal canal stenosis compresses nerve roots (neurogenic claudication)",
      from: [{ id: "demand", verb: "is mimicked when", type: "causes" }],
      why: {
        beginner: "Narrowing in the lower spine pinches the nerves to the legs when standing and walking, causing pain that feels similar.",
        student: "Lumbar canal stenosis narrows further in extension; pain, numbness or weakness in the legs on standing or walking, relieved by sitting or flexing forward (leaning on a trolley). Pulses and ABPI are normal.",
      },
      claims: ["CVP-CLD-010"],
    },
    {
      id: "clti",
      kind: "complication",
      label: "Chronic limb-threatening ischaemia: rest pain, ulcers, gangrene",
      from: [{ id: "plaque", verb: "if progressive leads to", type: "risk" }],
      why: {
        beginner: "When the narrowing gets worse, the foot does not get enough blood even at rest: pain at night, sores that will not heal, and black toes.",
        student: "Rest pain in the forefoot, worse at night and eased by hanging the leg down; non-healing ulcers; gangrene. Acute thrombosis or embolism on diseased arteries gives acute limb ischaemia.",
      },
      claims: ["CVP-CLD-010", "CVP-CLD-020"],
    },
    {
      id: "systemic",
      kind: "complication",
      label: "Myocardial infarction and stroke",
      from: [{ id: "plaque", verb: "marks disease that also causes", type: "risk" }],
      why: "PAD signals widespread atherosclerosis; cardiovascular death is a far commoner outcome than amputation.",
      claims: ["CVP-CLD-010"],
    },
  ],
  mindMap: [
    { label: "Vascular", items: ["Femoropopliteal disease (calf)", "Aortoiliac disease (buttock and thigh)", "Popliteal entrapment (young athletes)", "Vasculitis and Buerger disease"] },
    { label: "Mimics", items: ["Neurogenic claudication (lumbar stenosis)", "Venous claudication", "Hip or knee osteoarthritis", "Chronic compartment syndrome", "Baker cyst"] },
    { label: "Risk factors", items: ["Smoking", "Diabetes", "Hypertension", "Raised LDL cholesterol", "Age", "Chronic kidney disease"] },
    { label: "Red flags", items: ["Rest pain", "Ulcer or gangrene", "Sudden cold, pale, pulseless limb", "Rapidly worsening distance"] },
    { label: "Key tests", items: ["Pulses", "ABPI", "Duplex ultrasound", "CT or MR angiography", "Lipids, HbA1c, renal function"] },
  ],
  presentation: {
    symptoms: [
      { text: "Cramping calf, thigh or buttock pain after a fixed walking distance, gone within minutes of standing still", node: "pain" },
      { text: "Erectile dysfunction with buttock claudication", node: "plaque", presents: ["sexual-dysfunction"] },
      { text: "Pain relieved by sitting or bending forward, with numbness or tingling", node: "neuro", presents: ["back-pain", "altered-sensation-numbness-and-tingling"] },
      { text: "Foot pain at night, eased by hanging the leg out of bed", node: "clti", claims: ["CVP-CLD-020"] },
      { text: "Chest pain or past stroke (shared atherosclerosis)", node: "systemic", presents: ["chest-pain"] },
    ],
    signs: [
      { text: "Weak or absent foot pulses; femoral bruit", node: "plaque", presents: ["pulseless-limb"] },
      { text: "Cool, pale, hairless shiny skin; thickened nails; slow capillary refill", node: "plaque", presents: ["nail-abnormalities"] },
      { text: "Buerger test: pallor on elevation, dusky redness when dependent", node: "clti" },
      { text: "Painful punched-out ulcers on toes or heel; gangrene", node: "clti", presents: ["skin-ulcer-s"], claims: ["CVP-CLD-020"] },
      { text: "Normal pulses with abnormal neurology (neurogenic claudication)", node: "neuro" },
    ],
    labs: [
      { text: "ABPI below 0.9", node: "abpi", claims: ["CVP-CLD-020"] },
      { text: "Raised HbA1c or cholesterol; reduced eGFR", node: "plaque" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, examination of pulses and skin, and ABPI",
        shows: {
          beginner: "The walking pattern, the pulses and the ankle to arm pressure ratio confirm narrowed leg arteries.",
          student: "ABPI below 0.9 supports PAD; check both legs; use toe pressures if vessels are incompressible.",
        },
        node: "abpi",
        claims: ["CVP-CLD-001"],
      },
      { test: "Lipids, HbA1c, renal function, full blood count, blood pressure, ECG", shows: "Cardiovascular risk factors and coexisting disease to treat.", node: "systemic", claims: ["CVP-CLD-020"] },
    ],
    confirmatory: [
      { test: "Duplex ultrasound", shows: "Site, length and severity of stenosis or occlusion; first-line imaging when revascularisation is considered.", node: "abpi", claims: ["CVP-CLD-001", "CVP-CLD-020"] },
      { test: "MRI of the lumbar spine if the story suggests neurogenic claudication", shows: "Canal stenosis compressing the cauda equina.", node: "neuro", claims: ["CVP-CLD-020"] },
    ],
    definitive: [
      { test: "CT or MR angiography (or catheter angiography at the time of intervention)", shows: "Road map for angioplasty, stenting or bypass.", node: "plaque", claims: ["CVP-CLD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Sudden painful, pale, pulseless, cold or paralysed limb: emergency vascular referral (acute limb ischaemia)", claims: ["CVP-CLD-020"] },
      { action: "Rest pain, ulceration or gangrene: urgent vascular referral, analgesia, foot care and treatment of infection", claims: ["CVP-CLD-020"] },
    ],
    firstLine: [
      { action: "Supervised exercise programme for intermittent claudication", claims: ["CVP-CLD-001", "CVP-CLD-020"] },
      { action: "Secondary prevention: stop smoking, statin, antiplatelet (clopidogrel), blood pressure and diabetes control, diet and weight", claims: ["CVP-CLD-001", "CVP-CLD-020"] },
    ],
    definitive: [
      { action: "Symptoms still limiting despite exercise and risk-factor control: vascular referral for imaging and angioplasty with or without stenting, or bypass surgery", claims: ["CVP-CLD-001", "CVP-CLD-020"] },
      { action: "Naftidrofuryl may be considered when exercise has not helped and revascularisation is not wanted or not possible", claims: ["CVP-CLD-001", "CVP-CLD-020"] },
    ],
    escalation: [
      { action: "Chronic limb-threatening ischaemia not suitable for revascularisation: specialist pain control and, when necessary, amputation as a multidisciplinary decision", claims: ["CVP-CLD-020"] },
    ],
  },
  reasoning: [
    { answer: "Exercising muscle dilates its arterioles so that flow can rise many-fold through open conduit arteries." },
    { answer: "Atherosclerotic stenosis fixes the resistance, so flow cannot rise when walking." },
    { answer: "Reversible muscle ischaemia on exertion; progression to rest pain, ulcers and gangrene; and heart attack and stroke from the same disease." },
    { answer: "Reproducible cramping pain after a set distance, relieved within minutes by standing still; weak pulses." },
    { answer: "Most likely: PAD. Common mimics: neurogenic claudication, hip or knee arthritis, venous claudication. Most dangerous: chronic limb-threatening or acute limb ischaemia." },
    { answer: "Rest pain, ulcers, gangrene, a sudden cold, pale, pulseless limb, or rapidly falling walking distance." },
    { answer: "Confirm with ABPI, treat risk factors, supervised exercise, and revascularise only if still limiting or the limb is threatened." },
    { answer: "Rest pain, tissue loss or acute ischaemia makes it urgent; normal pulses with postural relief points to the spine instead." },
  ],
  twist: {
    change: "The same man's pain comes on with standing as well as walking, is relieved only by sitting down or leaning forward on a shopping trolley, and his foot pulses and ABPI are normal.",
    consequence: "This is neurogenic claudication from lumbar spinal stenosis, not PAD. Assess the spine (MRI if symptoms warrant) and manage as back and nerve root disease.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why claudication occurs after a predictable walking distance and stops within minutes of standing still.",
      prompt: "What happens to supply and demand in the calf muscle?",
      keyPoints: ["Stenosis fixes the maximum flow", "Enough at rest", "Walking raises demand beyond supply", "Metabolites cause pain", "Standing still lowers demand; metabolites wash out"],
      model: "A stenosis caps the flow the artery can deliver. At rest this is enough, but walking raises muscle demand; once demand exceeds the capped supply, anaerobic metabolites build up and cause pain at a reproducible distance. Stopping lowers demand below supply and the metabolites wash out within minutes.",
      rule: "Fixed supply, rising demand.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old woman with atrial fibrillation, not anticoagulated, has had a cold, white, painful left leg for 3 hours. She cannot move her toes well and has no pulses below the femoral.",
      prompt: "What is this and what must happen?",
      keyPoints: ["Sudden onset", "Pain, pallor, pulselessness, cold", "Paralysis or loss of sensation means threatened limb", "Embolus from atrial fibrillation", "Emergency vascular referral"],
      model: "Acute limb ischaemia, probably embolic from atrial fibrillation. Give analgesia, start heparin if advised, and make an emergency vascular referral: motor or sensory loss means the limb needs revascularisation within hours.",
      answerLabel: "Acute limb ischaemia",
      rule: "Cold, pale, pulseless and sudden: emergency.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 70-year-old man has bilateral thigh and calf pain on walking. It eases only when he sits down or bends forward and is worse walking downhill. Foot pulses are easily felt.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Lumbar spinal stenosis (neurogenic claudication)", why: "Correct. Postural relief, worse in extension, and normal pulses." },
        { text: "Femoropopliteal arterial disease", why: "Pain eases with standing still and pulses are reduced.", errorType: "discrimination" },
        { text: "Aortoiliac disease", why: "Would weaken femoral and foot pulses.", errorType: "discrimination" },
        { text: "Venous claudication", why: "Bursting pain after deep vein thrombosis, eased by elevation.", errorType: "knowledge" },
        { text: "Chronic limb-threatening ischaemia", why: "Rest pain and tissue loss, with absent pulses.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Relief by posture rather than by stopping, with normal pulses, points to the spine.",
      rule: "Relief by sitting forward: think spine.",
    },
    q4: {
      kind: "investigation",
      stem: "A 64-year-old smoker has calf pain on walking relieved by rest, with weak foot pulses.",
      lead: "What is the first investigation to confirm the diagnosis?",
      options: [
        { text: "Ankle brachial pressure index", why: "Correct. Simple, bedside and confirms PAD." },
        { text: "CT angiography", why: "Used for planning revascularisation, not first.", errorType: "sequencing" },
        { text: "MRI lumbar spine", why: "The story and pulses point to arterial disease.", errorType: "discrimination" },
        { text: "D-dimer", why: "For venous thrombosis, not claudication.", errorType: "knowledge" },
        { text: "Creatine kinase", why: "Not a test for PAD.", errorType: "application" },
      ],
      correct: 0,
      explanation: "ABPI below 0.9 confirms PAD; duplex follows if intervention is considered.",
      rule: "Claudication: check the ABPI.",
    },
    q5: {
      kind: "management",
      stem: "A 66-year-old with confirmed intermittent claudication (ABPI 0.7) has stopped smoking and started a statin and clopidogrel.",
      lead: "What is the most appropriate next step to improve his walking?",
      options: [
        { text: "Supervised exercise programme", why: "Correct. First-line treatment for claudication." },
        { text: "Immediate angioplasty", why: "Considered only if symptoms remain limiting after exercise and risk-factor control.", errorType: "sequencing" },
        { text: "Naftidrofuryl as first treatment", why: "Only if exercise has not helped and revascularisation is not wanted.", errorType: "sequencing" },
        { text: "Below-knee amputation", why: "Not for claudication.", errorType: "application" },
        { text: "Warfarin", why: "Anticoagulation alone is not used for stable PAD.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Exercise training increases walking distance; revascularisation follows if it is not enough.",
      rule: "Walk first, operate later.",
    },
  },
  levels: {
    "Walking muscles need flow to rise several-fold": { beginner: "Walking muscles need much more blood" },
    "Atherosclerosis narrows the leg arteries": { beginner: "Fatty patches narrow the leg arteries" },
    "Flow cannot rise: muscle ischaemia during walking": { beginner: "Not enough blood gets through when walking" },
    "Cramping calf pain on walking, relieved by standing still": { beginner: "Calf cramp on walking that eases with rest" },
    "Reduced ABPI and stenosis on duplex": { beginner: "Ankle pressure test shows the narrowing" },
    "Spinal canal stenosis compresses nerve roots (neurogenic claudication)": { beginner: "A narrowed spine pinches leg nerves" },
    "Chronic limb-threatening ischaemia: rest pain, ulcers, gangrene": { beginner: "Pain at rest, sores and black toes" },
    "Myocardial infarction and stroke": { beginner: "Heart attack and stroke" },
  },
  enquiry: {
    opening: "Regular walking to the point of pain can double the distance a person with claudication can manage, without opening the blocked artery.",
    questions: [
      {
        question: "How does exercise training improve walking when the narrowing is unchanged?",
        status: "emerging",
        answer: {
          beginner: "The body seems to grow small detour vessels, and the muscles learn to use oxygen better, so they get by on less.",
          student: "Proposed mechanisms include collateral growth, better endothelial function, improved muscle mitochondrial function and oxygen extraction, and a more efficient gait. Their relative contributions are uncertain.",
          advanced: "Studies measuring calf blood flow after training show inconsistent increases, suggesting muscle metabolic adaptation and changes in pain perception may matter as much as new collaterals.",
        },
        discriminate: "Does calf blood flow during exercise rise after training in proportion to the gain in walking distance?",
        limits: "Small studies with different training programmes and measurement methods.",
        claims: ["CVP-CLD-010"],
      },
    ],
  },
  sources: [S.cg147, S.ukGuidance, S.textbook],
  claims: [
    { id: "CVP-CLD-010", text: "Metabolic vasodilatation in exercising muscle; atherosclerotic peripheral arterial disease and its risk factors; supply-demand mechanism of claudication and level of pain by lesion site; neurogenic and venous claudication; chronic limb-threatening and acute limb ischaemia; PAD as a marker of systemic atherosclerosis; and proposed mechanisms of benefit from exercise training. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CVP-CLD-001", text: "CG147: assess for PAD with symptoms, diabetes, non-healing leg or foot wounds, unexplained leg pain or before compression hosiery; examine pulses and measure ABPI with a hand-held Doppler (highest ankle over highest arm pressure); in diabetes a normal or raised ABPI does not exclude PAD. Secondary prevention per NICE guidance; clopidogrel is an option, rivaroxaban plus aspirin for symptomatic PAD at high risk. Duplex ultrasound first when revascularisation is considered, then contrast MR angiography, or CT angiography if MRA is unsuitable. Offer supervised exercise to all with claudication (consider 2 hours a week for 3 months, to maximal pain). Angioplasty only after risk factor advice and failed supervised exercise; no primary stent except complete aorto-iliac occlusion; bypass if angioplasty fails or is unsuitable. Consider naftidrofuryl if exercise fails and revascularisation is declined; review at 3 to 6 months. Critical limb ischaemia: vascular MDT assessment, angioplasty or bypass, paracetamol and opioids for pain, no major amputation until revascularisation options are considered.", source: "nice-cg147", locator: "Recommendations 1.2.1 to 1.2.4, 1.3.1 to 1.3.5, 1.4.1 to 1.4.3, 1.5.1 to 1.5.10, 1.6.1 to 1.6.11", review: "unreviewed" },
    { id: "CVP-CLD-020", text: "ABPI with below 0.9 as abnormal and falsely high readings in calcified arteries; risk factor blood tests; duplex ultrasound; lumbar MRI for suspected neurogenic claudication; CT or MR angiography before intervention; emergency referral for acute limb ischaemia and urgent referral for rest pain or tissue loss; supervised exercise first line; secondary prevention with smoking cessation, statin, clopidogrel, blood pressure and diabetes control; angioplasty, stenting or bypass when symptoms remain limiting; naftidrofuryl as an option; amputation as a multidisciplinary decision. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
