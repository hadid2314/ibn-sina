import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pulseless limb (presentation). Fast-pass teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE.
 */
export const pulselessLimb: TopicPage = {
  slug: "pulseless-limb",
  vignette: {
    text:
      "A 79-year-old woman calls for help because her right leg suddenly became painful, cold and numb two hours ago while she was watching television. The leg is white below the knee, she cannot feel light touch on her foot and she can barely wiggle her toes. No pulses can be felt below the right femoral artery; the left leg has normal pulses. Her pulse is 108 and irregularly irregular. She has never had pain walking.",
    question: "Why has the leg lost its pulses, and what must happen in the next hour?",
    reveal:
      "A sudden painful, pale, pulseless, cold leg with numbness and weakness is acute limb ischaemia. An irregular pulse, no history of claudication and normal pulses in the other leg point to an embolus, probably a clot from the left atrium in atrial fibrillation, lodged at an arterial branch point. Loss of sensation and movement means the leg is threatened. Give analgesia, start intravenous unfractionated heparin unless contraindicated, and refer immediately to the vascular surgeons for revascularisation (usually embolectomy).",
  },
  summary: {
    beginner:
      "A limb without a pulse has had its main artery blocked or cut off. If it happens suddenly, the muscles and nerves start dying within hours, so it is an emergency. The usual causes are a clot travelling from the heart, a clot forming on a narrowed artery, or an injury. If the blockage came on slowly, the body may have grown detour vessels and the limb can survive without a pulse.",
    student:
      "Acute limb ischaemia: sudden loss of perfusion threatening viability. The six Ps: pain, pallor, pulselessness, perishingly cold, paraesthesia and paralysis. Sensory loss and weakness mean the limb is threatened; fixed mottling and a tense, woody muscle compartment mean it is irreversible. Causes: embolus (AF, recent myocardial infarction, aneurysm; sudden, no claudication, normal contralateral pulses), thrombosis in situ on atherosclerosis or a bypass graft (more gradual, previous claudication, reduced contralateral pulses), trauma, aortic dissection and popliteal aneurysm. Chronic occlusion with collaterals may give an absent pulse in a viable limb. Management: analgesia, IV unfractionated heparin, urgent vascular referral, then embolectomy, thrombolysis, angioplasty or bypass, or amputation if non-viable.",
    advanced:
      "Skeletal muscle tolerates warm ischaemia for only a few hours; nerves are more sensitive still, which is why sensory and motor loss are the clinical markers of a threatened limb. Restoring flow releases potassium, myoglobin, acid and free radicals, so reperfusion can cause hyperkalaemia, acute kidney injury and compartment syndrome.",
  },
  normal: {
    beginner: "Arteries carry blood to the limb. You can feel the beat at the groin, behind the knee and on the foot.",
    student:
      "Limb perfusion depends on a patent arterial tree from the aorta to the digital arteries. Palpable pulses: femoral, popliteal, posterior tibial and dorsalis pedis in the leg; brachial, radial and ulnar in the arm. Collateral networks around the knee and elbow can enlarge over weeks if a main artery narrows slowly.",
    advanced: "Collaterals cannot form in minutes, which is why embolism in a previously healthy arterial tree causes more profound ischaemia than thrombosis on long-standing disease.",
  },
  keyPoints: [
    "Six Ps: pain, pallor, pulselessness, perishingly cold, paraesthesia, paralysis.",
    "Sensory loss or weakness: threatened limb, needs revascularisation within hours.",
    "Embolus: sudden, AF, no claudication, normal pulses in the other limb. Thrombosis: prior claudication, poor pulses elsewhere.",
    "Immediate: analgesia, IV unfractionated heparin unless contraindicated, urgent vascular referral.",
    "After reperfusion watch for compartment syndrome, hyperkalaemia and acute kidney injury.",
  ],
  mechanism: [
    {
      id: "flow",
      kind: "trigger",
      label: "Arterial flow keeps limb muscle and nerve alive",
      why: {
        beginner: "Blood brings oxygen to the muscles and nerves of the limb.",
        student: "Muscle and nerve depend on continuous arterial supply; the pulse reflects a patent artery proximal to where it is felt.",
      },
      claims: ["CVP-PUL-010"],
    },
    {
      id: "embolus",
      kind: "process",
      label: "Embolus from the heart lodges at a branch point",
      from: [{ id: "flow", verb: "is cut off suddenly by", type: "causes" }],
      why: {
        beginner: "A clot from the heart travels down the artery and sticks where it divides.",
        student: "Left atrial thrombus in AF, mural thrombus after myocardial infarction, or debris from an aneurysm; lodges at the femoral or popliteal bifurcation. No collaterals, so ischaemia is profound.",
      },
      claims: ["CVP-PUL-010"],
    },
    {
      id: "thrombosis",
      kind: "process",
      label: "Thrombosis on an existing narrowed artery or graft",
      from: [{ id: "flow", verb: "is cut off by", type: "causes" }],
      why: {
        beginner: "A clot forms on an artery that was already narrowed by fatty patches.",
        student: "Plaque rupture or low flow in peripheral arterial disease, a bypass graft or a popliteal aneurysm; preceding claudication; collaterals often soften the onset.",
      },
      claims: ["CVP-PUL-010"],
    },
    {
      id: "trauma",
      kind: "process",
      label: "Injury, dissection or external compression",
      from: [{ id: "flow", verb: "is interrupted by", type: "causes" }],
      why: {
        beginner: "A break, dislocation, cut or a tear in a big artery stops the flow.",
        student: "Supracondylar fracture, knee dislocation, penetrating injury, arterial puncture, aortic dissection extending into a limb artery, tight casts.",
      },
      claims: ["CVP-PUL-010"],
    },
    {
      id: "chronic",
      kind: "process",
      label: "Slow occlusion with collaterals: pulseless but viable",
      from: [{ id: "flow", verb: "is gradually lost in", type: "causes" }],
      predict: "Two people have no foot pulses. One has a warm pink foot, the other a white cold one. What explains the difference?",
      why: {
        beginner: "When an artery closes slowly, small detour vessels grow and keep the limb alive.",
        student: "Chronic peripheral arterial disease: absent pulses with claudication or rest pain; the limb is warm enough and moves normally unless the disease becomes critical.",
      },
      claims: ["CVP-PUL-010"],
    },
    {
      id: "sixps",
      kind: "sign",
      label: "Pale, cold, painful, numb, weak and pulseless",
      from: [
        { id: "embolus", verb: "produces", type: "causes" },
        { id: "thrombosis", verb: "produces", type: "causes" },
        { id: "trauma", verb: "produces", type: "causes" },
      ],
      why: {
        beginner: "The leg turns white and cold, hurts, goes numb and becomes weak.",
        student: "The six Ps; numbness and weakness mark a threatened limb. Fixed blue-black mottling that does not blanch and a tense calf mark irreversible ischaemia.",
      },
      claims: ["CVP-PUL-010"],
    },
    {
      id: "doppler",
      kind: "lab",
      label: "Absent arterial Doppler signal; AF on ECG",
      from: [{ id: "sixps", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A handheld ultrasound probe finds no blood flow in the foot arteries; the heart tracing may show the source.",
        student: "Absent arterial signal with an audible venous signal suggests a salvageable limb; absent both suggests non-viable. ECG for AF; CT angiography if time allows.",
      },
      claims: ["CVP-PUL-010", "CVP-PUL-020"],
    },
    {
      id: "necrosis",
      kind: "complication",
      label: "Irreversible ischaemia: muscle death and amputation",
      from: [{ id: "sixps", verb: "if not reversed within hours becomes", type: "risk" }],
      why: {
        beginner: "If blood flow is not restored quickly, the muscle dies and the limb may be lost.",
        student: "Muscle necrosis, fixed mottling and paralysis; primary amputation may be needed and the overall mortality is high in older patients.",
      },
      claims: ["CVP-PUL-010"],
    },
    {
      id: "reperf",
      kind: "complication",
      label: "Reperfusion: compartment syndrome and hyperkalaemia",
      from: [{ id: "embolus", verb: "after flow returns can cause", type: "risk" }],
      why: {
        beginner: "When blood rushes back, the muscles swell and release harmful salts into the blood.",
        student: "Swollen muscle in a closed compartment raises pressure (needing fasciotomy); potassium, acid and myoglobin cause arrhythmia and acute kidney injury.",
      },
      claims: ["CVP-PUL-010"],
    },
  ],
  mindMap: [
    { label: "Embolic", items: ["Atrial fibrillation", "Recent myocardial infarction (mural thrombus)", "Aneurysm (aortic, popliteal)", "Endocarditis"] },
    { label: "Thrombotic", items: ["Peripheral arterial disease", "Bypass graft occlusion", "Popliteal aneurysm thrombosis", "Hypercoagulable states"] },
    { label: "Other", items: ["Trauma, fracture, dislocation", "Aortic dissection", "Iatrogenic (arterial line, puncture)", "Compartment syndrome"] },
    { label: "Red flags", items: ["Sensory loss", "Weakness or paralysis", "Fixed mottling", "Tense calf", "Chest or back pain (dissection)"] },
    { label: "Key tests", items: ["Handheld Doppler", "ECG", "FBC, U&E, CK, lactate, clotting, group and save", "CT angiography"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden severe pain in a cold, pale limb", node: "sixps", claims: ["CVP-PUL-010"] },
      { text: "Numbness, pins and needles, or weakness of the limb", node: "sixps", presents: ["altered-sensation-numbness-and-tingling", "limb-weakness"] },
      { text: "Previous pain on walking that settles with rest", node: "thrombosis", presents: ["limb-claudication"] },
      { text: "Palpitations or recent heart attack", node: "embolus", presents: ["palpitations"] },
      { text: "Tearing chest or back pain", node: "trauma", presents: ["chest-pain", "back-pain"] },
    ],
    signs: [
      { text: "Pallor, coolness and absent pulses below a clear level", node: "sixps" },
      { text: "Loss of light touch and weak toe movements: threatened limb", node: "sixps" },
      { text: "Irregularly irregular pulse", node: "embolus" },
      { text: "Absent or weak pulses in the other limb; trophic changes, ulcers", node: "chronic", presents: ["skin-ulcer-s", "cold-red-painful-digits"] },
      { text: "Fixed non-blanching mottling, tense muscles: irreversible", node: "necrosis" },
    ],
    labs: [
      { text: "Absent arterial Doppler signal", node: "doppler", claims: ["CVP-PUL-020"] },
      { text: "Raised lactate, CK and potassium after prolonged ischaemia or reperfusion", node: "reperf" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination with handheld Doppler of foot arteries",
        shows: {
          beginner: "Confirms that no blood is flowing and checks the other leg.",
          student: "Level of occlusion, arterial and venous signals, sensory and motor function to grade viability; compare with the other limb.",
        },
        node: "doppler",
        claims: ["CVP-PUL-001", "CVP-PUL-020"],
      },
      { test: "ECG", shows: "AF or recent infarction as an embolic source.", node: "embolus", claims: ["CVP-PUL-020"] },
      { test: "FBC, U&E, CK, lactate, clotting, group and save", shows: "Baseline before heparin and surgery; potassium, muscle damage and kidney function.", node: "reperf", claims: ["CVP-PUL-020"] },
    ],
    confirmatory: [
      { test: "CT angiography if it will not delay treatment of a threatened limb", shows: "Level and extent of occlusion; embolic versus thrombotic pattern; dissection.", node: "thrombosis", claims: ["CVP-PUL-020"] },
    ],
    definitive: [
      { test: "Echocardiography and investigation of the source after revascularisation", shows: "Cardiac thrombus, valve disease or aneurysm.", node: "embolus", claims: ["CVP-PUL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE, analgesia (opioid), oxygen if hypoxic, IV access and fluids; keep the limb dependent and do not apply heat", claims: ["CVP-PUL-020"] },
      { action: "IV unfractionated heparin unless contraindicated (for example suspected aortic dissection or major trauma)", claims: ["CVP-PUL-020"] },
      { action: "Immediate referral to the vascular surgical team", claims: ["CVP-PUL-020"] },
    ],
    firstLine: [
      { action: "Embolus in a threatened limb: surgical embolectomy", claims: ["CVP-PUL-020"] },
      { action: "Thrombosis on diseased artery: catheter-directed thrombolysis, angioplasty or bypass, chosen by the vascular team", claims: ["CVP-PUL-020"] },
    ],
    definitive: [
      { action: "Long-term anticoagulation for an embolic source such as AF; secondary prevention (antiplatelet, statin, smoking cessation) for atherosclerosis", claims: ["CVP-PUL-001", "CVP-PUL-020"] },
      { action: "Non-viable limb: primary amputation or palliative care, discussed with the patient and family", claims: ["CVP-PUL-020"] },
    ],
    escalation: [
      { action: "After reperfusion: monitor compartments, potassium, CK and urine output; fasciotomy for compartment syndrome; critical care if unstable", claims: ["CVP-PUL-020"] },
    ],
  },
  reasoning: [
    { answer: "A patent arterial tree carries oxygen to muscle and nerve; pulses mark patent arteries." },
    { answer: "An embolus, thrombosis on diseased artery, injury or dissection blocks the artery; slow occlusion builds collaterals." },
    { answer: "Without collaterals muscle and nerve die within hours; reperfusion brings swelling and potassium." },
    { answer: "Pain, pallor, pulselessness, coldness, paraesthesia and paralysis, with a level of demarcation." },
    { answer: "Most likely: embolism from AF, thrombosis on peripheral arterial disease. Most dangerous: any acute occlusion with sensorimotor loss, aortic dissection, traumatic arterial injury." },
    { answer: "Numbness, weakness, fixed mottling, tense compartments, chest or back pain." },
    { answer: "Anticoagulate, call vascular, restore flow in hours, then find and treat the source." },
    { answer: "A warm, mobile pulseless limb is chronic disease (urgent outpatient); suspected dissection means no heparin and CT first." },
  ],
  twist: {
    change: "The same woman's leg has no pulses but is warm and pink with normal sensation and movement, and she describes three years of calf pain after walking 100 metres.",
    consequence: "This is chronic peripheral arterial disease with collaterals, not acute limb ischaemia. She needs ABPI, secondary prevention, exercise therapy and vascular outpatient referral rather than emergency surgery.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why an embolus usually causes more severe ischaemia than thrombosis on a long-standing narrowing.",
      prompt: "What has the slowly narrowing artery had time to do?",
      keyPoints: ["Slow narrowing allows collaterals to enlarge", "Embolus blocks a previously healthy artery suddenly", "No collateral pathway exists", "Distal tissue loses supply abruptly"],
      model: "When an artery narrows slowly over years, collateral vessels enlarge around the obstruction, so a final thrombosis still leaves some flow. An embolus suddenly blocks a previously healthy artery with no developed collaterals, so the distal tissue loses its supply almost completely.",
      rule: "Sudden block, no detours, worse ischaemia.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with AF has a cold, white, pulseless leg for 3 hours. He cannot feel his foot and cannot move his toes.",
      prompt: "How urgent is this and what are the first actions?",
      keyPoints: ["Acute limb ischaemia", "Sensory and motor loss: threatened limb", "Analgesia, IV unfractionated heparin", "Immediate vascular referral for revascularisation"],
      model: "Acute limb ischaemia with a threatened limb (sensory and motor loss). Give analgesia and IV unfractionated heparin and refer immediately to vascular surgery for embolectomy; delay risks amputation.",
      answerLabel: "Threatened limb",
      rule: "Numb and weak: theatre within hours.",
    },
    q3: {
      kind: "discrimination",
      stem: "A smoker with years of calf claudication develops a cold, painful leg over 12 hours. Pulses are weak in the other leg too. Heart rhythm is regular.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Thrombosis on pre-existing peripheral arterial disease", why: "Correct. Prior claudication, gradual onset and bilateral disease suggest in-situ thrombosis." },
        { text: "Embolus from the left atrium", why: "Typically sudden, with AF and normal contralateral pulses.", errorType: "discrimination" },
        { text: "Deep vein thrombosis", why: "Causes a swollen, warm limb with pulses preserved.", errorType: "mechanism" },
        { text: "Raynaud phenomenon", why: "Affects digits episodically.", errorType: "knowledge" },
        { text: "Lumbar spinal stenosis", why: "Neurogenic claudication; pulses are normal.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "History of claudication and diffuse arterial disease points to thrombosis; this often needs imaging and thrombolysis, angioplasty or bypass rather than simple embolectomy.",
      rule: "Claudication history: thrombosis. AF and sudden: embolus.",
    },
    q4: {
      kind: "investigation",
      stem: "A woman has a cold, pale, pulseless leg with loss of light touch. The vascular team are on their way.",
      lead: "Which bedside test should be done now?",
      options: [
        { text: "Handheld Doppler of the foot arteries and an ECG", why: "Correct. Confirms absent flow, helps grade viability and looks for AF." },
        { text: "ABPI", why: "Used in chronic disease; impractical and uninformative with no signal.", errorType: "application" },
        { text: "D-dimer", why: "For venous thromboembolism.", errorType: "knowledge" },
        { text: "Plain X-ray of the leg", why: "Does not show arterial occlusion unless trauma.", errorType: "application" },
        { text: "Outpatient duplex ultrasound", why: "Delays treatment of a threatened limb.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Doppler and ECG are quick and guide the urgency and the likely source; imaging must not delay revascularisation of a threatened limb.",
      rule: "Doppler and ECG at the bedside.",
    },
    q5: {
      kind: "management",
      stem: "After embolectomy for a 6-hour occlusion, the calf becomes tense and very painful on passive toe extension.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent fasciotomy", why: "Correct. Reperfusion compartment syndrome needs decompression." },
        { text: "Elevate the leg and observe", why: "Delay causes muscle necrosis.", errorType: "sequencing" },
        { text: "Increase the heparin dose", why: "Does not relieve compartment pressure.", errorType: "mechanism" },
        { text: "Apply compression bandaging", why: "Raises compartment pressure further.", errorType: "mechanism" },
        { text: "Oral analgesia and review in the morning", why: "Pain out of proportion is a warning sign, not a symptom to mask.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Pain on passive stretch and a tense compartment after reperfusion mean compartment syndrome: fasciotomy, and check potassium, CK and kidney function.",
      rule: "Tense after reperfusion: fasciotomy.",
      safetyCritical: true,
    },
  },
  levels: {
    "Arterial flow keeps limb muscle and nerve alive": { beginner: "Blood keeps the limb alive" },
    "Embolus from the heart lodges at a branch point": { beginner: "A clot from the heart blocks the artery" },
    "Thrombosis on an existing narrowed artery or graft": { beginner: "A clot forms on a narrowed artery" },
    "Injury, dissection or external compression": { beginner: "Injury or a torn artery" },
    "Slow occlusion with collaterals: pulseless but viable": { beginner: "Slow blockage with detour vessels" },
    "Pale, cold, painful, numb, weak and pulseless": { beginner: "White, cold, painful, numb leg" },
    "Absent arterial Doppler signal; AF on ECG": { beginner: "No flow on the probe" },
    "Irreversible ischaemia: muscle death and amputation": { beginner: "The limb may be lost" },
    "Reperfusion: compartment syndrome and hyperkalaemia": { beginner: "Swelling when blood returns" },
  },
  enquiry: {
    opening: "Restoring blood flow is the goal, yet the moment flow returns can itself injure the limb.",
    questions: [
      {
        question: "Why does reperfusion damage tissue that was still alive while it was ischaemic?",
        status: "established",
        answer: {
          beginner: "When blood comes back, it brings oxygen that the starved cells turn into harmful by-products, and the muscles swell.",
          student: "Ischaemic cells accumulate substances that, on reoxygenation, generate reactive oxygen species; neutrophils are recruited, capillaries leak and muscle swells within its fascial compartment.",
          advanced: "Ischaemia-reperfusion injury is well established; which interventions reliably reduce it in humans (controlled reperfusion, antioxidants, ischaemic conditioning) remains uncertain.",
        },
        discriminate: "Comparing muscle injury markers after controlled versus abrupt reperfusion would separate ischaemic damage from reperfusion damage.",
        limits: "Ischaemic time is often uncertain in practice, which confounds clinical studies.",
        claims: ["CVP-PUL-010"],
      },
    ],
  },
  sources: [S.cg147, S.ukGuidance, S.textbook],
  claims: [
    { id: "CVP-PUL-010", text: "Arterial supply and pulses of the limbs; collateral formation; embolic versus thrombotic acute limb ischaemia and their clinical features; traumatic and dissection causes; chronic occlusion with collaterals; the six Ps and markers of threatened and irreversible ischaemia; Doppler signal grading; muscle and nerve ischaemic tolerance; ischaemia-reperfusion injury, compartment syndrome and hyperkalaemia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CVP-PUL-001", text: "CG147: assess for PAD with symptoms, diabetes, non-healing leg or foot wounds, unexplained leg pain or before compression hosiery; examine pulses and measure ABPI with a hand-held Doppler (highest ankle over highest arm pressure); in diabetes a normal or raised ABPI does not exclude PAD. Secondary prevention per NICE guidance; clopidogrel is an option, rivaroxaban plus aspirin for symptomatic PAD at high risk. Duplex ultrasound first when revascularisation is considered, then contrast MR angiography, or CT angiography if MRA is unsuitable. Offer supervised exercise to all with claudication (consider 2 hours a week for 3 months, to maximal pain). Angioplasty only after risk factor advice and failed supervised exercise; no primary stent except complete aorto-iliac occlusion; bypass if angioplasty fails or is unsuitable. Consider naftidrofuryl if exercise fails and revascularisation is declined; review at 3 to 6 months. Critical limb ischaemia: vascular MDT assessment, angioplasty or bypass, paracetamol and opioids for pain, no major amputation until revascularisation options are considered.", source: "nice-cg147", locator: "Recommendations 1.2.1 to 1.2.4, 1.3.1 to 1.3.5, 1.4.1 to 1.4.3, 1.5.1 to 1.5.10, 1.6.1 to 1.6.11", review: "unreviewed" },
    { id: "CVP-PUL-020", text: "Clinical assessment with handheld Doppler; ECG; FBC, U&E, CK, lactate, clotting, group and save; CT angiography when it does not delay treatment; echocardiography for the source; analgesia, IV fluids and IV unfractionated heparin unless contraindicated; immediate vascular referral; embolectomy for embolus; thrombolysis, angioplasty or bypass for thrombosis; anticoagulation and secondary prevention; amputation or palliation for a non-viable limb; post-reperfusion monitoring and fasciotomy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
