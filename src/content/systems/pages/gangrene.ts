import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Gangrene: dry, wet and gas gangrene, with necrotising fasciitis as the contrast.
 * Teaching draft, not clinically reviewed. Investigation and management are general UK teaching,
 * not yet checked against guidance.
 */
export const gangrene: TopicPage = {
  slug: "gangrene",
  vignette: {
    text:
      "A 71-year-old man with type 2 diabetes and a 40 pack-year smoking history has had a black, shrivelled tip to his right great toe for a month. It did not hurt much. Over three days the foot has become swollen and red to the ankle, the toe is now soft and wet with a foul smell, and he is shivery. Temperature 38.6 °C, pulse 112 beats per minute. Neither foot pulse can be felt.",
    question: "What changed between the dry black toe and the swollen, smelly foot, and why does it matter?",
    reveal:
      "Dry gangrene has become wet gangrene. Poor arterial supply killed the toe, which at first dried out behind a clear boundary. Bacteria have now invaded the dead tissue, and infection is spreading into living tissue that has too little blood flow to fight it. He has sepsis from a limb-threatening foot infection and needs antibiotics, urgent surgical removal of dead tissue and assessment of the blood supply.",
  },
  summary: {
    beginner:
      "Gangrene means a part of the body has died because blood could not reach it. A dry, black, shrunken toe is dead tissue without infection. If germs get in, the area becomes swollen, wet and smelly and the person can become very ill quickly. One rare kind makes gas in the muscle and spreads within hours. Treatment is to restore blood flow where possible and to remove the dead tissue.",
    student:
      "Gangrene is macroscopic tissue necrosis from loss of blood supply, with or without infection. Dry gangrene: ischaemic necrosis without infection, usually from peripheral arterial disease; black, dry, shrunken tissue with a clear line of demarcation. Wet gangrene: necrosis with bacterial infection; swollen, moist, malodorous tissue with a poorly defined edge and systemic upset; common in the diabetic foot. Gas gangrene: clostridial myonecrosis after contaminated trauma or surgery, with severe pain, crepitus and rapid toxaemia. Necrotising fasciitis spreads along fascia and gives pain out of proportion to the skin signs. Dry gangrene needs vascular assessment and planned amputation after revascularisation; wet and gas gangrene are surgical emergencies needing antibiotics and urgent debridement.",
    advanced:
      "The dry and wet forms are stages as much as types: dry gangrene persists only while the tissue is desiccated and the boundary with living tissue is perfused well enough to form granulation. Venous occlusion, oedema or infection converts it. In diabetes, neuropathy removes pain and autonomic neuropathy and microvascular disease alter the signs, so fever, pain and a raised white cell count may all be absent in a foot that is being destroyed.",
  },
  normal: {
    beginner: "Every tissue needs a steady flow of blood to bring oxygen and to carry white cells that fight germs.",
    student:
      "Tissue viability depends on arterial inflow, venous outflow and an intact microcirculation. Perfusion also delivers neutrophils, antibodies and antibiotics, so ischaemic tissue is poorly defended against infection.",
    advanced: "Collateral vessels can maintain resting viability despite a major occlusion, but leave no reserve for the raised metabolic demand of healing or infection.",
  },
  keyPoints: [
    "Dry gangrene: black, dry, clearly demarcated, no infection.",
    "Wet gangrene: swollen, moist, foul-smelling, with spreading infection and sepsis.",
    "Pain out of proportion to the skin findings: think necrotising infection.",
    "Crepitus or gas on imaging: gas gangrene or another gas-forming infection.",
    "Wet or gas gangrene needs surgery today, not antibiotics alone.",
    "A diabetic foot can be badly infected with few symptoms.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Arterial disease, diabetes, embolism, trauma or severe infection",
      why: {
        beginner: "Anything that cuts off the blood supply can kill tissue. Narrowed leg arteries and diabetes are the commonest reasons.",
        student: "Chronic limb-threatening ischaemia from atherosclerosis; diabetes (large and small vessel disease with neuropathy); acute embolism or thrombosis; crush injury, frostbite, vasopressors, vasculitis and Raynaud's phenomenon; strangulated bowel is the visceral equivalent.",
      },
      claims: ["CV-GAN-010"],
    },
    {
      id: "ischaemia",
      kind: "process",
      label: "Perfusion falls below what the tissue needs to survive",
      from: [{ id: "cause", verb: "reduces flow until", type: "causes" }],
      why: {
        beginner: "Too little blood reaches the furthest parts, usually the toes.",
        student: "The most distal tissue fails first. Rest pain in the forefoot, worse at night and eased by hanging the leg down, precedes tissue loss in chronic disease.",
      },
      claims: ["CV-GAN-010"],
    },
    {
      id: "necrosis",
      kind: "process",
      label: "Tissue dies and dries out (dry gangrene)",
      from: [{ id: "ischaemia", verb: "causes", type: "causes" }],
      why: {
        beginner: "The dead part shrivels and turns black, like a mummified finger.",
        student: "Coagulative necrosis with desiccation. Breakdown of haemoglobin to iron sulphide gives the black colour. Living tissue forms a line of demarcation at the boundary.",
      },
      claims: ["CV-GAN-010"],
    },
    {
      id: "infection",
      kind: "process",
      label: "Bacteria invade the dead tissue (wet gangrene)",
      from: [{ id: "necrosis", verb: "is colonised, and", type: "worsens" }],
      predict: "Dead tissue has no blood flow. What does that mean for the body's defences and for antibiotics given into a vein?",
      why: {
        beginner: "Dead tissue is food for germs, and no white cells or antibiotics can get into it.",
        student: "Necrotic tissue is an undefended culture medium. Infection is often polymicrobial, liquefies tissue and spreads into poorly perfused neighbouring tissue. Antibiotics do not penetrate dead tissue, so it has to be removed.",
      },
      claims: ["CV-GAN-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Pain, colour change, then numbness in the dead part",
      from: [{ id: "ischaemia", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Dying tissue hurts; once it is dead it is numb. In diabetes there may be little pain at any stage.",
        student: "Ischaemic rest pain gives way to anaesthesia in the necrotic part. Severe pain disproportionate to the appearance suggests necrotising fasciitis or gas gangrene.",
      },
      claims: ["CV-GAN-010"],
    },
    {
      id: "look",
      kind: "sign",
      label: "Black demarcated tissue, or swollen, moist, foul-smelling tissue with spreading redness",
      from: [
        { id: "necrosis", verb: "appears as", type: "reveals" },
        { id: "infection", verb: "appears as", type: "reveals" },
      ],
      why: "A sharp, dry boundary means the process has stopped. An ill-defined, advancing edge with oedema, blistering, discharge or crepitus means infection is spreading.",
      claims: ["CV-GAN-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Raised inflammatory markers and lactate; gas in the tissues on imaging",
      from: [{ id: "infection", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Blood tests show infection and tissue starved of oxygen. An X-ray can show bubbles of gas made by some germs.",
        student: "Raised white cell count, C-reactive protein and lactate; raised creatine kinase with muscle necrosis; hyperglycaemia or ketoacidosis in diabetes. Gas in soft tissue suggests a gas-forming infection; bone destruction suggests osteomyelitis.",
      },
      claims: ["CV-GAN-010"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Sepsis and multi-organ failure",
      from: [{ id: "infection", verb: "can spread to cause", type: "risk" }],
      why: {
        beginner: "Germs and their poisons enter the blood and make the whole body ill.",
        student: "Bacteraemia and toxin release. In clostridial myonecrosis exotoxins destroy muscle and cause haemolysis and shock within hours.",
      },
      claims: ["CV-GAN-010"],
    },
    {
      id: "loss",
      kind: "complication",
      label: "Amputation or loss of the limb",
      from: [{ id: "necrosis", verb: "cannot be reversed, leading to", type: "risk" }],
      why: {
        beginner: "Dead tissue cannot be brought back, so it has to be removed.",
        student: "Necrosis is irreversible. The aim is to limit the level of amputation by restoring flow and controlling infection.",
      },
      claims: ["CV-GAN-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Dry gangrene", "Wet gangrene", "Gas gangrene", "Necrotising fasciitis", "Fournier's gangrene"] },
    { label: "Causes of ischaemia", items: ["Peripheral arterial disease", "Diabetes", "Arterial embolism", "Trauma and crush injury", "Frostbite", "Vasculitis", "Vasopressor medicines"] },
    { label: "Organisms", items: ["Clostridium perfringens", "Group A streptococcus", "Mixed anaerobes and coliforms", "Staphylococcus aureus"] },
    { label: "Warning signs", items: ["Pain out of proportion", "Crepitus", "Rapid spread", "Dusky skin or blisters", "Systemic upset"] },
    { label: "Treatment", items: ["Intravenous antibiotics", "Surgical debridement", "Revascularisation", "Amputation", "Glucose control", "Critical care"] },
  ],
  presentation: {
    symptoms: [
      { text: "Rest pain in the foot, then a numb black toe", node: "pain", presents: ["cold-red-painful-digits"] },
      { text: "Severe pain out of proportion to what can be seen", node: "pain", presents: ["pain-management-acute-and-chronic"] },
      { text: "Fever, rigors and feeling very unwell", node: "sepsis", presents: ["fever", "deteriorating-patient"] },
      { text: "Foul-smelling discharge from a foot wound", node: "infection", presents: ["skin-ulcer-s"] },
    ],
    signs: [
      { text: "Dry, black, shrunken tissue with a sharp boundary", node: "look" },
      { text: "Swollen, moist, discoloured tissue with spreading erythema, blistering or discharge", node: "look", presents: ["skin-lesion"] },
      { text: "Crepitus under the skin", node: "tests" },
      { text: "Absent pulses and a cold limb", node: "ischaemia", presents: ["pulseless-limb"] },
      { text: "Tachycardia, hypotension, confusion", node: "sepsis", presents: ["shock-presentation"] },
    ],
    labs: [
      { text: "Raised white cell count, C-reactive protein and lactate", node: "tests" },
      { text: "Raised glucose, sometimes ketoacidosis", node: "tests" },
      { text: "Gas in soft tissue on X-ray or CT", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Bedside assessment: observations, extent of necrosis and erythema (mark the edge), pulses, sensation, capillary glucose",
        shows: {
          beginner: "How ill the person is, how far the damage has spread and whether blood is reaching the foot.",
          student: "Severity of sepsis, whether the edge is advancing, and whether the limb is ischaemic. Marking the edge and re-examining soon shows the rate of spread.",
        },
        node: "look",
        claims: ["CV-GAN-020"],
      },
      { test: "FBC, U&E, CRP, glucose, lactate, creatine kinase, clotting, blood cultures and a deep tissue sample", shows: "Inflammation, renal function, muscle damage and the organism. Deep tissue is more useful than a surface swab.", node: "tests", claims: ["CV-GAN-020"] },
      { test: "Ankle-brachial pressure index and Doppler assessment", shows: "Confirms arterial disease. Calcified vessels in diabetes can give falsely high readings.", node: "ischaemia", claims: ["CV-GAN-001", "CV-GAN-020"] },
    ],
    confirmatory: [
      { test: "Plain X-ray of the affected part", shows: "Soft tissue gas, foreign bodies and bone destruction from osteomyelitis.", node: "tests", claims: ["CV-GAN-020"] },
      { test: "Arterial duplex ultrasound or CT or MR angiography", shows: "The site and length of arterial disease, to plan revascularisation.", node: "ischaemia", claims: ["CV-GAN-001", "CV-GAN-020"] },
    ],
    definitive: [
      { test: "Surgical exploration when necrotising infection is suspected", shows: "Necrotising fasciitis and gas gangrene are clinical and operative diagnoses. Imaging must not delay theatre.", node: "infection", claims: ["CV-GAN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Wet or gas gangrene, or suspected necrotising fasciitis: treat as sepsis with fluids and broad-spectrum intravenous antibiotics to local policy, and call the surgical team at once", claims: ["CV-GAN-020"] },
      { action: "Analgesia, and correction of glucose, fluid and electrolyte disturbance", claims: ["CV-GAN-020"] },
    ],
    firstLine: [
      { action: "Urgent surgical debridement of all dead and infected tissue; repeat inspection in theatre until the edge is clean", claims: ["CV-GAN-020"] },
      { action: "Dry gangrene without infection: keep it dry and protected, relieve pain, and refer urgently to the vascular team", claims: ["CV-GAN-020"] },
    ],
    definitive: [
      { action: "Restore blood flow where possible by angioplasty or bypass, then amputate at the lowest level that will heal", claims: ["CV-GAN-001", "CV-GAN-020"] },
      { action: "Diabetic foot: multidisciplinary foot service, offloading, glucose control and treatment of osteomyelitis", claims: ["CV-GAN-020"] },
      { action: "Cardiovascular risk reduction: stopping smoking, an antiplatelet and a statin", claims: ["CV-GAN-001", "CV-GAN-020"] },
    ],
    escalation: [
      { action: "Gas gangrene or necrotising fasciitis: immediate radical debridement or amputation, antibiotics chosen with microbiology, and critical care", claims: ["CV-GAN-020"] },
      { action: "When the limb cannot be saved or surgery would not help the person: palliative care and good symptom control", claims: ["CV-GAN-020"] },
    ],
  },
  reasoning: [
    { answer: "Blood flow keeps tissue alive and delivers the cells and medicines that control infection." },
    { answer: "Flow falls below the level needed for survival and the most distal tissue dies." },
    { answer: "Dead tissue either dries behind a boundary or becomes infected; infection spreads into ischaemic tissue and into the blood." },
    { answer: "A black, dry toe after rest pain; or a swollen, foul-smelling foot with fever; or sudden severe pain with crepitus after a contaminated wound." },
    { answer: "Cellulitis, acute limb ischaemia before necrosis, venous ulceration, pyoderma gangrenosum, bruising, deep vein thrombosis with venous gangrene." },
    { answer: "Pain out of proportion, rapid spread, crepitus, dusky or blistered skin, and any sign of sepsis." },
    { answer: "Control infection and remove dead tissue first when wet; restore flow before a planned amputation when dry." },
    { answer: "Whether infection is present, whether the arteries can be reconstructed, and how fit the person is for surgery." },
  ],
  twist: {
    change: "The toe stays dry, black and shrunken with a sharp edge, the foot is cool but not swollen or red, and he is afebrile with normal observations.",
    consequence: "This is dry gangrene without infection. There is time to image the arteries and restore flow before a planned amputation, which then heals at a lower level. It still needs urgent vascular referral, and any sign of infection turns it back into an emergency.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why intravenous antibiotics alone do not cure wet gangrene.",
      prompt: "Think about what carries antibiotics to tissue.",
      keyPoints: ["Dead tissue has no blood supply", "Antibiotics and neutrophils cannot reach it", "Necrotic tissue is a culture medium", "Surgical removal is needed for source control"],
      model: "Antibiotics and white cells arrive by the bloodstream. Necrotic tissue has no perfusion, so neither reaches the bacteria growing in it, and the dead tissue goes on feeding the infection. Antibiotics limit spread in living tissue, but the dead tissue has to be removed surgically.",
      rule: "No blood flow, no antibiotic delivery: debride.",
    },
    q2: {
      kind: "recognition",
      stem: "Two days after a farming injury to the thigh, a man has agonising pain, a swollen bronze-coloured thigh with thin brown discharge, crackling under the skin and a pulse of 130 beats per minute.",
      prompt: "What is the diagnosis and the organism usually responsible?",
      keyPoints: ["Contaminated deep wound", "Severe pain and crepitus", "Rapid systemic toxicity", "Clostridial myonecrosis"],
      model: "Gas gangrene (clostridial myonecrosis), usually Clostridium perfringens, an anaerobic spore-forming organism from soil. It grows in devitalised muscle, produces gas and exotoxins, and needs immediate surgery.",
      answerLabel: "Gas gangrene",
      rule: "Pain, crepitus and toxaemia after a dirty wound: gas gangrene.",
    },
    q3: {
      kind: "management",
      stem: "A woman with diabetes has a rapidly spreading area of dusky, exquisitely tender skin on her leg with blisters. She is hypotensive. Antibiotics and fluids have been started.",
      lead: "What is the most important next step?",
      options: [
        { text: "Immediate surgical exploration and debridement", why: "Correct. Necrotising infection is treated by removing dead tissue; delay raises mortality." },
        { text: "MRI of the leg before deciding", why: "Imaging must not delay surgery when the clinical picture is clear.", errorType: "sequencing" },
        { text: "Continue antibiotics and review in 24 hours", why: "Antibiotics do not reach dead tissue.", errorType: "mechanism" },
        { text: "Elevate the leg and apply compression", why: "This is treatment for venous oedema, not necrotising infection.", errorType: "application" },
        { text: "Wound swab and await sensitivities", why: "Cultures guide later antibiotic choice but do not control the source.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Pain out of proportion, dusky blistered skin and shock indicate necrotising fasciitis. Source control in theatre is the treatment.",
      rule: "Suspected necrotising infection: theatre now.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A man with peripheral arterial disease has a black fifth toe that is dry and shrunken, with a sharp line between it and pink skin. He is afebrile and the foot is not swollen.",
      lead: "Which term describes this?",
      options: [
        { text: "Dry gangrene", why: "Correct. Ischaemic necrosis without infection, with a clear line of demarcation." },
        { text: "Wet gangrene", why: "Would be swollen, moist and malodorous with an ill-defined edge.", errorType: "discrimination" },
        { text: "Gas gangrene", why: "Follows a contaminated wound, with severe pain and crepitus.", errorType: "discrimination" },
        { text: "Necrotising fasciitis", why: "Rapidly spreading, very painful and systemically toxic.", errorType: "discrimination" },
        { text: "Cellulitis", why: "Causes red, warm, living skin, not black dead tissue.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Dry, black, demarcated tissue without systemic upset is dry gangrene. The priority is vascular assessment.",
      rule: "Dry and demarcated: ischaemia without infection.",
    },
    q5: {
      kind: "investigation",
      stem: "A man with a dry gangrenous toe and absent foot pulses is being planned for a toe amputation. He has no signs of infection.",
      lead: "Which investigation should come before the amputation?",
      options: [
        { text: "Arterial imaging of the leg", why: "Correct. Without adequate inflow the amputation wound will not heal, so flow is assessed and restored first." },
        { text: "Venous duplex scan", why: "The problem is arterial.", errorType: "mechanism" },
        { text: "Bone scan", why: "Does not show the arterial supply.", errorType: "knowledge" },
        { text: "Nerve conduction studies", why: "Neuropathy does not determine wound healing here.", errorType: "application" },
        { text: "No imaging: proceed to amputation", why: "Amputating through ischaemic tissue risks a non-healing wound and a higher amputation.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "In dry gangrene, revascularise first where possible, then amputate at a level with enough blood supply to heal.",
      rule: "Dry gangrene: flow first, then amputation.",
    },
  },
  levels: {
    "Arterial disease, diabetes, embolism, trauma or severe infection": { beginner: "Something cuts off the blood supply" },
    "Perfusion falls below what the tissue needs to survive": { beginner: "Too little blood reaches the tissue" },
    "Tissue dies and dries out (dry gangrene)": { beginner: "The part dies, dries and turns black" },
    "Bacteria invade the dead tissue (wet gangrene)": { beginner: "Germs get into the dead tissue" },
    "Pain, colour change, then numbness in the dead part": { beginner: "Pain, then a numb discoloured area" },
    "Black demarcated tissue, or swollen, moist, foul-smelling tissue with spreading redness": { beginner: "Black and dry, or swollen, wet and smelly" },
    "Raised inflammatory markers and lactate; gas in the tissues on imaging": { beginner: "Tests show infection and sometimes gas" },
    "Sepsis and multi-organ failure": { beginner: "Infection spreads through the body" },
    "Amputation or loss of the limb": { beginner: "The dead part has to be removed" },
  },
  enquiry: {
    opening: "The same dead toe can sit dry and harmless for weeks in one person and destroy a foot in days in another.",
    questions: [
      {
        question: "Why does some dead tissue stay dry and separate cleanly while other dead tissue turns wet and spreads?",
        status: "established",
        answer: {
          beginner: "Germs need moisture. A toe that has dried out is a poor home for them. If the tissue is swollen with fluid, or the skin is broken, germs move in.",
          student: "Dry gangrene follows gradual arterial occlusion with patent veins: the tissue desiccates and bacteria cannot multiply. Wet gangrene follows when there is fluid in the tissue, from venous obstruction, oedema, sudden occlusion or a wound, so bacteria can grow and their enzymes liquefy the tissue.",
          advanced: "Demarcation also requires that the adjacent living tissue is perfused well enough to mount an inflammatory response. In severe diabetic arterial disease it may not be, which is one reason the boundary fails and infection tracks along tendon sheaths and fascial planes.",
        },
        discriminate: "A sharp, static, dry edge on repeated examination against an advancing, oedematous edge with discharge.",
        limits: "This is a clinical description of a spectrum; many feet show both patterns.",
        claims: ["CV-GAN-010"],
      },
      {
        question: "Does hyperbaric oxygen improve outcomes in gas gangrene and necrotising infection?",
        status: "debated",
        answer: {
          beginner: "Breathing oxygen under pressure might harm germs that dislike oxygen, but it is not clear that it saves lives or limbs, and it must never delay surgery.",
          student: "The rationale is that clostridia are anaerobes and that raised tissue oxygen may inhibit toxin production. Evidence is limited and it is an adjunct at most; surgery and antibiotics are the treatment.",
          advanced: "Supporting data are largely observational, with obvious confounding by who is stable enough to be transferred to a chamber. Availability is limited.",
        },
        discriminate: "Outcomes in comparable patients treated with and without it, with the same timing of surgery.",
        limits: "No figures are given here.",
        claims: ["CV-GAN-010"],
      },
    ],
  },
  sources: [S.cg147, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-GAN-010", text: "Definition and types of gangrene; causes of critical ischaemia; coagulative necrosis, desiccation and demarcation; conversion from dry to wet gangrene; why necrotic tissue is undefended and impenetrable to antibiotics; clinical features of dry, wet and gas gangrene and necrotising fasciitis; clostridial myonecrosis; blunted signs in the diabetic foot; rationale for hyperbaric oxygen. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-GAN-001", text: "CG147: assess for PAD with symptoms, diabetes, non-healing leg or foot wounds, unexplained leg pain or before compression hosiery; examine pulses and measure ABPI with a hand-held Doppler (highest ankle over highest arm pressure); in diabetes a normal or raised ABPI does not exclude PAD. Secondary prevention per NICE guidance; clopidogrel is an option, rivaroxaban plus aspirin for symptomatic PAD at high risk. Duplex ultrasound first when revascularisation is considered, then contrast MR angiography, or CT angiography if MRA is unsuitable. Offer supervised exercise to all with claudication (consider 2 hours a week for 3 months, to maximal pain). Angioplasty only after risk factor advice and failed supervised exercise; no primary stent except complete aorto-iliac occlusion; bypass if angioplasty fails or is unsuitable. Consider naftidrofuryl if exercise fails and revascularisation is declined; review at 3 to 6 months. Critical limb ischaemia: vascular MDT assessment, angioplasty or bypass, paracetamol and opioids for pain, no major amputation until revascularisation options are considered.", source: "nice-cg147", locator: "Recommendations 1.2.1 to 1.2.4, 1.3.1 to 1.3.5, 1.4.1 to 1.4.3, 1.5.1 to 1.5.10, 1.6.1 to 1.6.11", review: "unreviewed" },
    { id: "CV-GAN-020", text: "Bedside assessment and marking of the edge; bloods, cultures and deep tissue samples; ankle-brachial pressure index and its limits in diabetes; plain X-ray; arterial imaging before planned amputation; surgical exploration as the diagnostic step in necrotising infection; sepsis treatment with intravenous antibiotics to local policy; urgent debridement; conservative care and urgent vascular referral for dry gangrene; revascularisation before amputation; diabetic foot service; cardiovascular risk reduction; critical care and palliative care. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
