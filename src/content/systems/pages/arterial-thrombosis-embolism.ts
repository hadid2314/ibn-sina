import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Arterial thrombosis and embolism, centred on acute limb ischaemia, with mesenteric and other sites noted.
 * Teaching draft, not clinically reviewed. No guideline was read for this page; investigation and management
 * are flagged unchecked. Stroke and acute coronary syndromes have their own pages.
 */
export const arterialThrombosisEmbolism: TopicPage = {
  slug: "arterial-thrombosis-embolism",
  vignette: {
    text:
      "A 77-year-old woman is brought in two hours after sudden severe pain in her left leg while watching television. She has never had leg pain on walking. The left foot and calf are white, cold and numb to light touch, and she can only just move her toes. No pulses can be felt below the left groin; the right leg has normal pulses. Her pulse is 126 and irregularly irregular.",
    question: "What do the normal pulses in her other leg tell you about the cause?",
    reveal:
      "Acute limb ischaemia from an embolus. Atrial fibrillation has let clot form in the left atrium; a fragment has travelled and lodged at the femoral bifurcation. Healthy arteries on the other side and no history of claudication mean she has no collateral vessels, so the limb is dying quickly. Numbness and weakness mean it is immediately threatened: give analgesia and intravenous heparin and call the vascular surgeons now for embolectomy.",
  },
  summary: {
    beginner:
      "An artery can be blocked suddenly in two ways: a clot forms on a furred-up patch in the artery itself, or a clot from elsewhere, often the heart, travels and wedges in it. The tissue beyond loses its blood at once. In a leg this causes sudden pain, a white cold limb and then numbness and weakness. Blood flow must be restored within hours to save the limb.",
    student:
      "Arterial occlusion is by thrombosis in situ, usually on ruptured atherosclerotic plaque or in an aneurysm or graft, or by embolism, most often from the heart in atrial fibrillation (AF) or after myocardial infarction. Acute limb ischaemia presents with the six Ps: pain, pallor, pulselessness, perishing cold, paraesthesia and paralysis. Embolism is abrupt, with no previous claudication and normal pulses in the other limb; thrombosis is less sudden, on a background of claudication. Give analgesia and intravenous unfractionated heparin and get an immediate vascular opinion. Emboli are removed by embolectomy; thrombosis needs imaging and thrombolysis, angioplasty or bypass. After reperfusion watch for compartment syndrome, hyperkalaemia and acute kidney injury. The same processes cause stroke, mesenteric ischaemia and renal infarction.",
    advanced:
      "Arterial thrombi form under high shear and are platelet-rich, which is why antiplatelets prevent atherothrombosis, while thrombi formed in stasis within a fibrillating atrium are fibrin-rich and prevented by anticoagulation. Nerve fails before muscle and muscle before skin, so sensory and motor findings grade the urgency. Paradoxical embolism through a patent foramen ovale links venous thrombosis to arterial events.",
  },
  normal: {
    beginner: "Blood stays liquid inside healthy arteries because the lining is smooth and flow is fast.",
    student:
      "Intact endothelium resists thrombosis by producing nitric oxide and prostacyclin and by hiding collagen and tissue factor from the blood. Brisk laminar flow washes away activated clotting factors.",
    advanced: "Virchow's triad of wall injury, abnormal flow and abnormal blood applies to arteries as to veins, with wall injury dominant in arteries and stasis dominant in the atrium.",
  },
  keyPoints: [
    "Sudden painful, pale, pulseless, cold limb: acute limb ischaemia.",
    "Paraesthesia and paralysis mean the limb is immediately threatened.",
    "Embolus: abrupt, AF, no claudication, normal opposite pulses. Thrombosis: known arterial disease.",
    "Heparin and an immediate vascular referral; do not wait for imaging to make the call.",
    "Irreversible damage begins within about 6 hours of complete ischaemia.",
    "After reperfusion, look for compartment syndrome and hyperkalaemia.",
  ],
  mechanism: [
    {
      id: "source",
      kind: "trigger",
      label: "Atrial fibrillation, recent infarct, plaque or aneurysm",
      why: {
        beginner: "Clot forms where blood pools, as in a quivering heart chamber, or where the artery wall is damaged.",
        student: "Embolic sources: left atrial appendage in AF, mural thrombus after myocardial infarction, diseased or prosthetic valves, aortic and popliteal aneurysms. Thrombosis in situ: plaque rupture, bypass grafts, low-flow or prothrombotic states.",
      },
      claims: ["CV-ATE-010"],
    },
    {
      id: "occlusion",
      kind: "process",
      label: "Sudden arterial occlusion",
      from: [{ id: "source", verb: "release or form clot, causing", type: "causes" }],
      why: {
        beginner: "A travelling clot wedges where the artery divides and narrows, or a clot forms on the spot.",
        student: "Emboli lodge at bifurcations, commonly the common femoral and popliteal. Without established collaterals, distal flow stops.",
      },
      claims: ["CV-ATE-010"],
    },
    {
      id: "ischaemia",
      kind: "process",
      label: "Tissue ischaemia: nerve, then muscle, then skin",
      from: [{ id: "occlusion", verb: "stops distal flow, causing", type: "causes" }],
      predict: "Which tissue in the limb will fail first when its blood supply stops, and what will the patient notice?",
      why: {
        beginner: "Nerves are the most sensitive to a lack of oxygen, then muscle. Skin lasts longest.",
        student: "Peripheral nerve fails first, giving sensory loss and then weakness; muscle necrosis follows within hours. Thrombus propagates in the stagnant distal vessels.",
      },
      claims: ["CV-ATE-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Sudden severe limb pain",
      from: [{ id: "ischaemia", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Tissue starved of oxygen hurts intensely.",
        student: "Onset within minutes suggests embolism; onset over hours with previous claudication suggests thrombosis. Pain may lessen as sensation is lost, which is a bad sign.",
      },
      claims: ["CV-ATE-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Pale, cold, pulseless limb",
      from: [{ id: "occlusion", verb: "produces a", type: "causes" }],
      why: {
        beginner: "No blood is reaching the skin, so it is white and cold and no pulse can be felt.",
        student: "Marble-white skin at first, then mottling that blanches on pressure. Fixed mottling that does not blanch, with tense muscles, suggests irreversible damage.",
      },
      claims: ["CV-ATE-010"],
    },
    {
      id: "neuro",
      kind: "sign",
      label: "Paraesthesia and paralysis",
      from: [{ id: "ischaemia", verb: "as it deepens causes", type: "causes" }],
      why: {
        beginner: "The foot goes numb and then cannot move. This means time is running out.",
        student: "Sensory loss and motor weakness mark an immediately threatened limb that needs revascularisation within hours.",
      },
      claims: ["CV-ATE-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Absent Doppler signals, raised lactate and creatine kinase",
      from: [{ id: "ischaemia", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A handheld probe hears no flow at the ankle, and blood tests show muscle damage.",
        student: "Absent arterial Doppler signals confirm severity. ECG shows the rhythm. CT angiography locates the occlusion when the limb is not immediately threatened.",
      },
      claims: ["CV-ATE-020"],
    },
    {
      id: "necrosis",
      kind: "complication",
      label: "Muscle necrosis and limb loss",
      from: [{ id: "ischaemia", verb: "beyond about 6 hours leads to", type: "risk" }],
      why: {
        beginner: "If blood does not return in time, the muscle dies and the leg cannot be saved.",
        student: "Irreversible changes begin after about 6 hours of complete ischaemia; a dead limb needs amputation, and revascularising it is dangerous.",
      },
      claims: ["CV-ATE-010"],
    },
    {
      id: "reperfusion",
      kind: "complication",
      label: "Reperfusion injury and compartment syndrome",
      from: [{ id: "ischaemia", verb: "once flow is restored can cause", type: "risk" }],
      why: {
        beginner: "When blood returns to damaged muscle it swells inside its tight sleeve, and chemicals from dead cells wash into the circulation.",
        student: "Swelling within fascial compartments raises pressure and stops flow again; potassium, acid and myoglobin are released, causing arrhythmia and acute kidney injury.",
      },
      claims: ["CV-ATE-010"],
    },
  ],
  mindMap: [
    { label: "Embolic sources", items: ["Atrial fibrillation", "Mural thrombus after infarction", "Valve disease or prosthesis", "Aortic or popliteal aneurysm", "Paradoxical embolus"] },
    { label: "Thrombosis in situ", items: ["Plaque rupture", "Bypass graft occlusion", "Thrombosed aneurysm", "Prothrombotic state"] },
    { label: "Six Ps", items: ["Pain", "Pallor", "Pulseless", "Perishing cold", "Paraesthesia", "Paralysis"] },
    { label: "Other sites", items: ["Brain: stroke", "Gut: mesenteric ischaemia", "Kidney: renal infarct", "Arm: brachial embolus"] },
    { label: "Treatment", items: ["Analgesia", "Unfractionated heparin", "Embolectomy", "Catheter-directed thrombolysis", "Bypass surgery", "Fasciotomy", "Amputation"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden severe pain in a limb", node: "pain", presents: ["pulseless-limb"], claims: ["CV-ATE-010"] },
      { text: "Numbness, pins and needles, then inability to move the foot or hand", node: "neuro", presents: ["altered-sensation-numbness-and-tingling", "limb-weakness"] },
      { text: "Severe central abdominal pain with little to find on examination (mesenteric embolus)", node: "occlusion", presents: ["abdominal-pain"] },
      { text: "Previous claudication suggests thrombosis on existing disease", node: "source", presents: ["limb-claudication"] },
    ],
    signs: [
      { text: "White or mottled, cold limb with absent pulses", node: "signs", presents: ["pulseless-limb", "cold-red-painful-digits"] },
      { text: "Reduced sensation and weakness distally", node: "neuro" },
      { text: "Irregularly irregular pulse", node: "source", presents: ["palpitations"] },
      { text: "Tense, tender calf with pain on passive stretch after reperfusion", node: "reperfusion" },
    ],
    labs: [
      { text: "No arterial Doppler signal at the ankle", node: "tests", claims: ["CV-ATE-020"] },
      { text: "Raised lactate and creatine kinase; hyperkalaemia after reperfusion", node: "reperfusion", presents: ["electrolyte-abnormalities"] },
      { text: "ECG: atrial fibrillation or recent infarction", node: "source" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment of pulses, sensation and power, with handheld Doppler",
        shows: {
          beginner: "Checks whether any blood is reaching the foot and whether the nerves and muscles are still working.",
          student: "Grades the limb as viable, threatened or irreversible. Sensory and motor loss with absent arterial signals mean immediate intervention.",
        },
        node: "neuro",
        claims: ["CV-ATE-001", "CV-ATE-020"],
      },
      { test: "ECG, full blood count, renal function, potassium, creatine kinase, lactate, clotting and group and save", shows: "The likely source, baseline before heparin and surgery, and evidence of muscle injury.", node: "tests", claims: ["CV-ATE-020"] },
    ],
    confirmatory: [
      { test: "CT angiography", shows: "The site and likely nature of the occlusion and the state of the other vessels. Used when it will not delay treatment of an immediately threatened limb.", node: "occlusion", claims: ["CV-ATE-020"] },
    ],
    definitive: [
      { test: "After the emergency: echocardiography, prolonged rhythm monitoring and imaging of the aorta and popliteal arteries", shows: "The embolic source, so that recurrence can be prevented.", node: "source", claims: ["CV-ATE-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Analgesia with intravenous opioid, oxygen if hypoxic, intravenous fluids and nil by mouth", claims: ["CV-ATE-020"] },
      { action: "Intravenous unfractionated heparin to stop the clot extending, unless contraindicated", claims: ["CV-ATE-020"] },
      { action: "Immediate referral to the on-call vascular surgeon", detail: "The call is made on clinical grounds; imaging is arranged in parallel.", claims: ["CV-ATE-020"] },
    ],
    firstLine: [
      { action: "Embolus in an otherwise healthy artery: surgical embolectomy with a balloon catheter", claims: ["CV-ATE-020"] },
      { action: "Thrombosis on diseased artery: angiography with catheter-directed thrombolysis, angioplasty or bypass, according to the urgency and anatomy", claims: ["CV-ATE-020"] },
    ],
    definitive: [
      { action: "Treat the source: long-term anticoagulation for AF or cardiac thrombus; antiplatelet, statin and risk factor control for atherothrombosis; repair of an aneurysm", claims: ["CV-ATE-001", "CV-ATE-020"] },
      { action: "After revascularisation monitor potassium, renal function and urine output, and examine the calf repeatedly for compartment syndrome", claims: ["CV-ATE-020"] },
    ],
    escalation: [
      { action: "Compartment syndrome: emergency fasciotomy", claims: ["CV-ATE-020"] },
      { action: "Irreversible ischaemia: amputation, or palliative care where that is the right decision for the patient", claims: ["CV-ATE-020"] },
    ],
  },
  reasoning: [
    { answer: "Smooth endothelium and fast flow keep arterial blood fluid and tissues supplied." },
    { answer: "Clot forms on a damaged artery wall or arrives from the heart or an aneurysm and blocks the vessel." },
    { answer: "Distal tissue becomes ischaemic at once; nerve and muscle die within hours, and restoring flow brings its own injury." },
    { answer: "The six Ps in a limb; elsewhere stroke, severe abdominal pain or loin pain." },
    { answer: "Deep vein thrombosis, compartment syndrome, aortic dissection, spinal cord or nerve root compression, vasospasm." },
    { answer: "Sensory loss or weakness means an immediately threatened limb; fixed mottling and rigid muscle mean it may be beyond saving." },
    { answer: "Stop propagation with heparin, restore flow by the fastest suitable route, then find and treat the source." },
    { answer: "Embolus goes to embolectomy; thrombosis on diseased vessels needs imaging and endovascular or bypass treatment; a dead limb is not revascularised." },
  ],
  twist: {
    change: "The same sudden cold leg occurs in a 66-year-old man with a year of calf claudication, in sinus rhythm, with weak pulses in the other leg. Sensation and movement are intact.",
    consequence: "This is thrombosis on existing atherosclerosis. Collaterals are protecting the limb, so it is viable for now: heparin, urgent CT angiography and planned endovascular treatment or bypass, where blind embolectomy would probably fail.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why an embolus usually produces a more severely ischaemic limb than thrombosis on a long-standing stenosis.",
      prompt: "What has the chronically diseased limb had time to develop?",
      keyPoints: ["Embolus lodges in a previously normal artery", "No collateral circulation", "Chronic stenosis stimulates collaterals over months", "Collaterals maintain some distal flow after thrombosis"],
      model: "A chronic stenosis lowers distal pressure gradually and collateral vessels enlarge around it, so when the artery finally thromboses some flow continues. An embolus blocks a healthy artery with no collaterals, so distal flow stops completely and nerve and muscle fail within hours.",
      rule: "No collaterals, no time.",
    },
    q2: {
      kind: "recognition",
      stem: "Four hours after femoral embolectomy the patient has increasing calf pain. The calf is tense, passive dorsiflexion of the foot is very painful, and the foot pulses are present.",
      prompt: "What is the complication, and what is the treatment?",
      keyPoints: ["Reperfusion causes muscle swelling", "Pressure rises within the fascial compartment", "Pain on passive stretch, pulses may persist", "Emergency fasciotomy"],
      model: "Compartment syndrome from reperfusion oedema. Pain out of proportion and on passive stretch is the key sign; pulses do not exclude it. The treatment is emergency fasciotomy.",
      answerLabel: "Compartment syndrome",
      rule: "Pain on passive stretch after reperfusion: open the compartments.",
    },
    q3: {
      kind: "management",
      stem: "A 74-year-old woman with atrial fibrillation has had a white, cold, pulseless right leg for 3 hours. The foot is numb and she cannot move her toes.",
      lead: "After analgesia and heparin, which is the most appropriate next step?",
      options: [
        { text: "Immediate vascular referral for embolectomy", why: "Correct. Sensory and motor loss mean the limb is immediately threatened." },
        { text: "Venous duplex ultrasound", why: "A cold, white, pulseless limb is arterial, not venous.", errorType: "discrimination" },
        { text: "Outpatient ankle brachial pressure index", why: "That is for chronic disease.", errorType: "sequencing" },
        { text: "Start a direct oral anticoagulant and review next day", why: "Anticoagulation alone does not restore flow in time.", errorType: "application" },
        { text: "Elevate the leg and apply a warm pack", why: "Elevation lowers perfusion and heat can burn ischaemic skin.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Neurological deficit sets the clock: revascularise within hours.",
      rule: "Numb and weak: theatre now.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A patient has an acutely ischaemic leg.",
      lead: "Which finding most strongly favours embolism over thrombosis in situ?",
      options: [
        { text: "Normal pulses in the opposite leg and no previous claudication", why: "Correct. It indicates healthy arteries, so the clot came from elsewhere." },
        { text: "Onset over several days", why: "Gradual onset favours thrombosis.", errorType: "discrimination" },
        { text: "A previous femoro-popliteal bypass in that leg", why: "Graft occlusion is thrombosis.", errorType: "knowledge" },
        { text: "Hair loss and thickened nails on both feet", why: "Signs of chronic arterial disease.", errorType: "reading" },
        { text: "A long smoking history", why: "A risk factor for atherosclerosis; it does not separate the two.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Look for a source, a sudden onset and a healthy opposite limb.",
      rule: "Healthy other leg plus a source: embolus.",
    },
    q5: {
      kind: "investigation",
      stem: "An 80-year-old man with atrial fibrillation, not anticoagulated, has sudden severe central abdominal pain. His abdomen is soft with little tenderness. Lactate is raised.",
      lead: "Which investigation is most appropriate?",
      options: [
        { text: "CT angiography of the abdomen", why: "Correct. Pain out of proportion with AF suggests a mesenteric embolus." },
        { text: "Abdominal ultrasound", why: "Poor at showing mesenteric vessels and bowel ischaemia.", errorType: "knowledge" },
        { text: "Plain abdominal radiograph and observe", why: "Usually normal early; delay costs bowel.", errorType: "sequencing" },
        { text: "Upper gastrointestinal endoscopy", why: "Does not assess the small bowel blood supply.", errorType: "discrimination" },
        { text: "Serum amylase alone", why: "May be mildly raised in ischaemia and misleads towards pancreatitis.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "The same embolus that takes a leg can take the gut; soft abdomen and high lactate are the warning.",
      rule: "Pain out of proportion plus AF: image the mesenteric arteries.",
    },
  },
  levels: {
    "Atrial fibrillation, recent infarct, plaque or aneurysm": { beginner: "A clot source: heart or diseased artery" },
    "Sudden arterial occlusion": { beginner: "An artery is suddenly blocked" },
    "Tissue ischaemia: nerve, then muscle, then skin": { beginner: "Nerves, then muscle, run out of oxygen" },
    "Sudden severe limb pain": { beginner: "Sudden severe pain" },
    "Pale, cold, pulseless limb": { beginner: "White, cold, no pulse" },
    "Paraesthesia and paralysis": { beginner: "Numb, then cannot move" },
    "Absent Doppler signals, raised lactate and creatine kinase": { beginner: "No flow heard; blood shows muscle damage" },
    "Muscle necrosis and limb loss": { beginner: "Muscle dies; the limb may be lost" },
    "Reperfusion injury and compartment syndrome": { beginner: "Harm when the blood comes back" },
  },
  enquiry: {
    opening: "Restoring blood to a starved limb is the whole aim of treatment, and yet patients can deteriorate in the hour after flow returns.",
    questions: [
      {
        question: "Why can returning the blood supply make an ischaemic limb, and the patient, worse?",
        status: "established",
        answer: {
          beginner: "Damaged muscle leaks its contents. When blood flows again these are washed round the body, and the muscle swells so much inside its tight covering that it chokes itself.",
          student: "Ischaemic cells lose membrane integrity. Reperfusion delivers oxygen that generates free radicals, brings neutrophils that add inflammation, and washes potassium, hydrogen ions and myoglobin into the circulation. Capillary leak raises compartment pressure, and myoglobin injures the kidney.",
          advanced: "Much of the cell death is attributed to events at reperfusion itself, including calcium overload and mitochondrial dysfunction. Interventions aimed at these mechanisms work in the laboratory but have not become routine clinical treatment, so management remains anticipation, monitoring and early fasciotomy.",
        },
        discriminate: "If injury were complete before flow returned, treatments given only at reperfusion could not reduce it; laboratory models in which they do show that part of the damage happens afterwards.",
        limits: "How much of the damage in an individual patient is due to reperfusion and how much to the preceding ischaemia cannot be measured at the bedside.",
        claims: ["CV-ATE-010"],
      },
    ],
  },
  sources: [S.cg147, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-ATE-010", text: "Sources of arterial emboli and causes of thrombosis in situ, the role of collaterals, the order in which nerve, muscle and skin fail, the six Ps and their grading of urgency, the approximate 6-hour limit, distinguishing embolism from thrombosis, and the mechanisms of reperfusion injury and compartment syndrome. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-ATE-001", text: "CG147: assess for PAD with symptoms, diabetes, non-healing leg or foot wounds, unexplained leg pain or before compression hosiery; examine pulses and measure ABPI with a hand-held Doppler (highest ankle over highest arm pressure); in diabetes a normal or raised ABPI does not exclude PAD. Secondary prevention per NICE guidance; clopidogrel is an option, rivaroxaban plus aspirin for symptomatic PAD at high risk. Duplex ultrasound first when revascularisation is considered, then contrast MR angiography, or CT angiography if MRA is unsuitable. Offer supervised exercise to all with claudication (consider 2 hours a week for 3 months, to maximal pain). Angioplasty only after risk factor advice and failed supervised exercise; no primary stent except complete aorto-iliac occlusion; bypass if angioplasty fails or is unsuitable. Consider naftidrofuryl if exercise fails and revascularisation is declined; review at 3 to 6 months. Critical limb ischaemia: vascular MDT assessment, angioplasty or bypass, paracetamol and opioids for pain, no major amputation until revascularisation options are considered.", source: "nice-cg147", locator: "Recommendations 1.2.1 to 1.2.4, 1.3.1 to 1.3.5, 1.4.1 to 1.4.3, 1.5.1 to 1.5.10, 1.6.1 to 1.6.11", review: "unreviewed" },
    { id: "CV-ATE-020", text: "Bedside grading with Doppler; baseline bloods and ECG; CT angiography when it does not delay treatment; analgesia, intravenous unfractionated heparin and immediate vascular referral; embolectomy for embolus; thrombolysis, angioplasty or bypass for thrombosis; search for and treatment of the source; monitoring after reperfusion; fasciotomy for compartment syndrome; amputation or palliation for irreversible ischaemia. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
