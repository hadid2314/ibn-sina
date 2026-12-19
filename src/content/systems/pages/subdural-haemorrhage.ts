import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Subdural haemorrhage, acute and chronic, in adults. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching and have not been checked against NICE or other UK guidance.
 */
export const subduralHaemorrhage: TopicPage = {
  slug: "subdural-haemorrhage",
  vignette: {
    text:
      "An 82-year-old man who takes warfarin for atrial fibrillation is brought to clinic by his daughter. Over three weeks he has become muddled and sleepy on some days and nearly normal on others, has a dull headache and has started dragging his right foot. She remembers that he tripped over a rug about six weeks ago and bumped his head but seemed fine. His INR is 3.4.",
    question: "How can a minor knock six weeks ago explain symptoms that began only recently and come and go?",
    reveal:
      "A chronic subdural haematoma. With age the brain shrinks away from the skull and stretches the veins that bridge the gap, so a small jolt can tear one. Venous bleeding is slow, and the collection enlarges over weeks before it presses on the brain enough to cause symptoms. He needs a CT head, reversal of his warfarin and neurosurgical referral; a symptomatic collection is usually drained through burr holes.",
  },
  summary: {
    beginner:
      "A subdural haemorrhage is a collection of blood between the brain and the tough lining under the skull. It comes from small veins that tear, usually after a head injury, which can be minor in older people. The blood may build up quickly after a major injury or slowly over weeks. As it grows it squeezes the brain, causing headache, confusion, drowsiness or weakness.",
    student:
      "Subdural haemorrhage (SDH) is bleeding between dura and arachnoid from torn bridging veins. Acute SDH follows significant head injury, often with underlying brain injury, and presents within hours with reduced consciousness. Chronic SDH develops over weeks, typically in older people, those with alcohol dependence and those on anticoagulants or antiplatelets, often after trivial or forgotten trauma; it causes fluctuating confusion, headache, gait disturbance and falls or focal weakness. CT head: a crescent-shaped collection that crosses suture lines, hyperdense when acute and hypodense when chronic. Management: ABCDE, reverse anticoagulation, neurosurgical discussion; small asymptomatic collections are observed, symptomatic chronic collections have burr-hole drainage, large acute collections need craniotomy. In infants, subdural bleeding raises concern about abusive head trauma.",
    advanced:
      "A chronic subdural is not simply an old clot. The collection becomes enclosed by membranes containing fragile new vessels, with local inflammation and fibrinolysis, and it enlarges through repeated small bleeds and exudation. This explains growth long after the injury, the mixed-density (acute-on-chronic) appearance, and recurrence after drainage. Subacute collections can be isodense with brain on CT and easily missed, especially when bilateral with no midline shift.",
  },
  normal: {
    beginner: "The brain is wrapped in three layers. Veins on the brain's surface cross a narrow gap to reach large drainage channels in the outer layer.",
    student:
      "Cortical bridging veins cross from the brain surface through the arachnoid to the dural venous sinuses. The subdural space is a potential space. The skull is a fixed volume, so extra volume must displace CSF, venous blood or brain.",
    advanced: "Compensation for a growing mass is good at first and then fails steeply: once CSF and venous blood have been displaced, small additions in volume cause large rises in intracranial pressure.",
  },
  keyPoints: [
    "Bridging veins tear; bleeding is venous and can be slow.",
    "Older age, alcohol and anticoagulants: suspect chronic subdural in new confusion, falls or gait change, even without a clear injury.",
    "CT: crescent that crosses sutures (extradural is lens-shaped and limited by sutures).",
    "Reverse anticoagulation and discuss with neurosurgery.",
    "A falling Glasgow Coma Scale score or a dilating pupil means urgent decompression.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Head injury, with brain atrophy or anticoagulation",
      why: {
        beginner: "A knock to the head, sometimes a small one in an older person or someone on blood thinners.",
        student: "High-energy trauma at any age; in older people and in alcohol dependence, atrophy lets a minor acceleration injury do the same. Anticoagulants, antiplatelets and coagulopathy increase bleeding.",
      },
      claims: ["NEU-SDH-010"],
    },
    {
      id: "veins",
      kind: "process",
      label: "Stretched bridging veins tear",
      from: [{ id: "risk", verb: "moves the brain within the skull so that", type: "causes" }],
      why: {
        beginner: "When the brain has shrunk, the veins crossing to the skull lining are pulled tight and snap easily.",
        student: "Rotational or acceleration-deceleration force shears veins between cortex and dural sinuses; atrophy lengthens and tensions them.",
      },
      claims: ["NEU-SDH-010"],
    },
    {
      id: "collection",
      kind: "process",
      label: "Venous blood collects between dura and arachnoid",
      from: [{ id: "veins", verb: "bleed at low pressure, so", type: "causes" }],
      why: {
        beginner: "Blood spreads in a thin layer over the surface of the brain.",
        student: "The blood is free to spread over the hemisphere, crossing suture lines but limited by dural reflections such as the falx.",
      },
      claims: ["NEU-SDH-010"],
    },
    {
      id: "membrane",
      kind: "process",
      label: "Chronic: membranes form and the collection slowly enlarges",
      from: [{ id: "collection", verb: "if not reabsorbed, over weeks", type: "worsens" }],
      predict: "The vein sealed weeks ago. Why might the collection still be getting bigger?",
      why: {
        beginner: "The body walls off the old blood with a lining full of delicate new vessels that keep leaking into it.",
        student: "Inflammatory membranes with fragile neovessels bleed repeatedly and leak fluid; local fibrinolysis keeps the contents liquid.",
      },
      claims: ["NEU-SDH-010"],
    },
    {
      id: "atrophy",
      kind: "compensation",
      label: "Spare space and displaced CSF absorb the volume at first",
      from: [{ id: "collection", verb: "is tolerated for a time because", type: "compensates" }],
      why: {
        beginner: "A shrunken brain has room around it, so quite a lot of blood can collect before anything is noticed.",
        student: "Atrophy and displacement of CSF and venous blood buffer the added volume, which explains the latent interval and how large chronic collections can be at presentation.",
      },
      claims: ["NEU-SDH-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Headache, fluctuating confusion, drowsiness, gait disturbance",
      from: [
        { id: "membrane", verb: "eventually compresses the hemisphere, causing", type: "causes" },
        { id: "atrophy", verb: "once exhausted allows", type: "causes" },
      ],
      why: {
        beginner: "Pressure on the brain makes the person muddled, sleepy, unsteady or weak on one side, often varying from day to day.",
        student: "Global features from raised pressure and local features from cortical compression (hemiparesis, dysphasia, seizures). Fluctuation is typical of chronic SDH; acute SDH presents with a low Glasgow Coma Scale score from the outset or after a short interval.",
      },
      claims: ["NEU-SDH-010"],
    },
    {
      id: "ct",
      kind: "lab",
      label: "CT: crescent collection crossing sutures; bright if acute, dark if chronic",
      from: [{ id: "collection", verb: "is shown by", type: "reveals" }],
      why: "Fresh clot is hyperdense; as it breaks down over weeks it becomes isodense, then hypodense. Mixed density indicates fresh bleeding into a chronic collection.",
      claims: ["NEU-SDH-010", "NEU-SDH-020"],
    },
    {
      id: "hernia",
      kind: "complication",
      label: "Midline shift, herniation and death",
      from: [{ id: "symptoms", verb: "if the collection keeps growing progresses to", type: "risk" }],
      why: {
        beginner: "If the pressure keeps rising, the brain is pushed sideways and downwards and vital centres fail.",
        student: "Uncal herniation compresses the third nerve (ipsilateral fixed dilated pupil) and midbrain; Cushing's response (hypertension, bradycardia, irregular breathing) is a late sign.",
      },
      claims: ["NEU-SDH-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Older age", "Alcohol dependence", "Anticoagulants and antiplatelets", "Falls", "Coagulopathy", "CSF shunt or low CSF pressure", "Infancy: abusive head trauma"] },
    { label: "Types", items: ["Acute: hours, hyperdense", "Subacute: days to weeks, isodense", "Chronic: weeks, hypodense", "Acute-on-chronic: mixed"] },
    { label: "Compare extradural", items: ["Arterial (middle meningeal)", "Skull fracture at the pterion", "Lucid interval", "Lens-shaped, limited by sutures"] },
    { label: "Presentation", items: ["Headache", "Fluctuating confusion", "Falls and gait change", "Hemiparesis", "Seizure", "Reduced consciousness"] },
    { label: "Treatment", items: ["Reverse anticoagulation", "Observation and repeat CT", "Burr-hole drainage", "Craniotomy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Headache, gradually worsening", node: "symptoms", presents: ["headache"] },
      { text: "Fluctuating confusion, drowsiness or personality change", node: "symptoms", presents: ["confusion-acute-and-chronic", "behaviour-personality-change", "memory-loss"] },
      { text: "Unsteadiness and recurrent falls", node: "symptoms", presents: ["falls", "unsteadiness", "abnormal-gait"] },
      { text: "A head injury, sometimes minor or forgotten", node: "risk", presents: ["head-injury"] },
    ],
    signs: [
      { text: "Reduced or fluctuating Glasgow Coma Scale score", node: "symptoms", presents: ["decreased-loss-of-consciousness"] },
      { text: "Hemiparesis, usually on the side opposite the collection", node: "symptoms", presents: ["limb-weakness"] },
      { text: "Fixed dilated pupil, hypertension with bradycardia", node: "hernia" },
    ],
    labs: [
      { text: "CT head: crescent-shaped collection, with or without midline shift", node: "ct" },
      { text: "Raised INR or low platelets", node: "risk", presents: ["patient-on-anti-coagulant-therapy"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Glasgow Coma Scale score, pupils, limb power, observations and capillary glucose",
        shows: {
          beginner: "How awake the person is and whether one side is weaker, checked repeatedly to spot any decline.",
          student: "Baseline neurology and trend; a fall in score or a new pupil asymmetry signals urgent need for imaging and neurosurgical review.",
        },
        node: "symptoms",
        claims: ["NEU-SDH-020"],
      },
      { test: "Full blood count, clotting screen and INR, group and save", shows: "Coagulopathy to correct and readiness for surgery.", node: "risk", claims: ["NEU-SDH-020"] },
    ],
    confirmatory: [
      { test: "Non-contrast CT head", shows: "The collection, its age by density, its thickness and any midline shift. A low threshold applies to head injury in people on anticoagulants and to older people with unexplained confusion or falls.", node: "ct", claims: ["NEU-SDH-001", "NEU-SDH-020"] },
    ],
    definitive: [
      { test: "MRI head when CT is equivocal", shows: "Isodense or small bilateral collections that CT can miss.", node: "ct", claims: ["NEU-SDH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE with cervical spine care after trauma; regular neurological observations", claims: ["NEU-SDH-001", "NEU-SDH-020"] },
      { action: "Reverse anticoagulation urgently (for warfarin, prothrombin complex concentrate with intravenous vitamin K; specific reversal agents for direct oral anticoagulants where available) and withhold antiplatelets on specialist advice", claims: ["NEU-SDH-001", "NEU-SDH-020"] },
      { action: "Discuss with the neurosurgical team and send the images", claims: ["NEU-SDH-001", "NEU-SDH-020"] },
    ],
    firstLine: [
      { action: "Small collection with few or no symptoms: observe, with repeat CT and a plan agreed with neurosurgery", claims: ["NEU-SDH-020"] },
    ],
    definitive: [
      { action: "Symptomatic chronic subdural: burr-hole drainage, usually with a temporary drain", claims: ["NEU-SDH-020"] },
      { action: "Large or symptomatic acute subdural: craniotomy and evacuation", claims: ["NEU-SDH-020"] },
      { action: "Afterwards: falls assessment, alcohol support, and a considered decision about restarting anticoagulation", claims: ["NEU-SDH-020"] },
    ],
    escalation: [
      { action: "Signs of herniation: secure the airway, nurse head-up, give an osmotic agent on neurosurgical advice and transfer for emergency evacuation", claims: ["NEU-SDH-020"] },
      { action: "Subdural bleeding in an infant: follow child safeguarding procedures and involve senior paediatricians", claims: ["NEU-SDH-020"] },
    ],
  },
  reasoning: [
    { answer: "Bridging veins cross a potential space to reach the dural sinuses; the skull is a fixed volume." },
    { answer: "Movement of the brain tears a bridging vein and blood collects under the dura." },
    { answer: "The collection grows, uses up the spare space, then compresses the hemisphere and shifts the midline." },
    { answer: "Acute: low consciousness after injury. Chronic: weeks of fluctuating confusion, headache, falls or one-sided weakness." },
    { answer: "Stroke, dementia or delirium from another cause, tumour, extradural haematoma, normal pressure hydrocephalus, alcohol intoxication." },
    { answer: "A falling Glasgow Coma Scale score, new pupil asymmetry, seizures, and anticoagulant use." },
    { answer: "Image early, correct clotting, and relieve pressure surgically when the collection is causing symptoms or mass effect." },
    { answer: "Size, symptoms, midline shift, clotting status and fitness for surgery decide between observation, burr holes and craniotomy." },
  ],
  twist: {
    change: "A 24-year-old is struck on the temple by a cricket ball, is briefly knocked out, recovers and chats normally, then two hours later becomes drowsy with a dilated left pupil. CT shows a lens-shaped bright collection that stops at the suture lines.",
    consequence: "This is an extradural haematoma from a torn middle meningeal artery, not a subdural. Arterial bleeding expands fast after a lucid interval and needs emergency evacuation.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why older people and people with alcohol dependence are prone to subdural haemorrhage after minor trauma.",
      prompt: "What has changed about the space the veins cross?",
      keyPoints: ["Cerebral atrophy widens the gap between brain and dura", "Bridging veins are stretched", "Minor acceleration tears them", "Falls and impaired clotting add to the risk"],
      model: "Atrophy pulls the cortex away from the dura, so the bridging veins are longer and under tension. A small jolt moves the brain enough to tear one. Alcohol adds falls and impaired clotting; anticoagulants allow the bleed to continue. The extra space also hides the collection until it is large.",
      rule: "Shrunken brain, stretched veins.",
    },
    q2: {
      kind: "recognition",
      stem: "CT head shows a crescent-shaped collection over the left hemisphere that crosses the coronal suture. It is mostly dark with a brighter layer at the back.",
      prompt: "What is it, and what does the brighter layer mean?",
      keyPoints: ["Crescent crossing sutures: subdural", "Hypodense: chronic", "Hyperdense layer: fresh blood", "Acute-on-chronic"],
      model: "An acute-on-chronic subdural haematoma. The crescent shape that crosses sutures places it in the subdural space; the dark fluid is old blood and the brighter dependent layer is recent bleeding into it.",
      answerLabel: "Acute-on-chronic subdural haematoma",
      rule: "Crescent crosses sutures; density dates it.",
    },
    q3: {
      kind: "investigation",
      stem: "A 79-year-old on apixaban fell yesterday and hit her head. Today she is more confused than usual. Examination shows no focal weakness.",
      lead: "What is the most appropriate investigation?",
      options: [
        { text: "CT head", why: "Correct. Head injury on an anticoagulant with new confusion needs imaging for intracranial bleeding." },
        { text: "Urine dipstick and treat as infection", why: "Attributing confusion to urine without excluding a bleed is a classic error.", errorType: "discrimination" },
        { text: "Skull radiograph", why: "Does not show intracranial blood.", errorType: "knowledge" },
        { text: "Outpatient memory clinic referral", why: "An acute change is not dementia until acute causes are excluded.", errorType: "application" },
        { text: "Lumbar puncture", why: "Not indicated and unsafe with a possible mass lesion on an anticoagulant.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Anticoagulation lowers the threshold for CT after head injury, and a normal examination does not exclude a subdural.",
      rule: "Head injury plus anticoagulant: scan.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A man on warfarin has a 2 cm chronic subdural haematoma with 8 mm of midline shift, drowsiness and right-sided weakness. His INR is 3.1.",
      lead: "After reversing the warfarin, what is the definitive treatment?",
      options: [
        { text: "Burr-hole drainage", why: "Correct. The standard operation for a symptomatic chronic subdural." },
        { text: "Observation with CT in six weeks", why: "Suitable only for small collections without significant symptoms.", errorType: "threshold" },
        { text: "Intravenous thrombolysis", why: "This is a bleed, not an ischaemic stroke.", errorType: "discrimination" },
        { text: "Lumbar drain", why: "Dangerous with a supratentorial mass and shift.", errorType: "mechanism" },
        { text: "Restart warfarin at a lower dose", why: "Would promote further bleeding.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Liquefied chronic blood drains through burr holes; solid acute clot needs a craniotomy.",
      rule: "Symptomatic chronic subdural: burr holes.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which CT finding best separates a subdural from an extradural haematoma?",
      lead: "Choose one.",
      options: [
        { text: "A crescent-shaped collection that crosses suture lines", why: "Correct. Subdural blood spreads freely over the hemisphere." },
        { text: "A biconvex collection limited by sutures", why: "That is the extradural pattern, where dura is tethered at sutures.", errorType: "discrimination" },
        { text: "Blood within the sulci and basal cisterns", why: "Subarachnoid haemorrhage.", errorType: "discrimination" },
        { text: "A bright area within the basal ganglia", why: "Intracerebral haemorrhage.", errorType: "reading" },
        { text: "Enlarged ventricles", why: "Hydrocephalus, not a surface collection.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Shape and relation to sutures follow from which space the blood is in.",
      rule: "Crescent subdural, lens extradural.",
    },
  },
  levels: {
    "Head injury, with brain atrophy or anticoagulation": { beginner: "A knock to the head, often in an older person" },
    "Stretched bridging veins tear": { beginner: "Small stretched veins snap" },
    "Venous blood collects between dura and arachnoid": { beginner: "Blood pools over the brain's surface" },
    "Chronic: membranes form and the collection slowly enlarges": { beginner: "Over weeks the pool slowly grows" },
    "Spare space and displaced CSF absorb the volume at first": { beginner: "There is room for it at first" },
    "Headache, fluctuating confusion, drowsiness, gait disturbance": { beginner: "Headache, muddled thinking, sleepiness, unsteadiness" },
    "CT: crescent collection crossing sutures; bright if acute, dark if chronic": { beginner: "A scan shows a crescent of blood" },
    "Midline shift, herniation and death": { beginner: "The brain is pushed across and squeezed" },
  },
  enquiry: {
    opening: "A chronic subdural can keep growing for weeks after the vein that started it has healed.",
    questions: [
      {
        question: "Why does an old subdural collection get bigger instead of being absorbed?",
        status: "emerging",
        answer: {
          beginner: "It used to be thought that old blood drew water into itself like a sponge. The better-supported idea now is that the body builds a lining around the blood, and the tiny new vessels in that lining keep leaking and bleeding into it.",
          student: "The older osmotic theory (breakdown products drawing in water) has lost ground because the fluid is not consistently hyperosmolar. Current thinking favours an inflammatory membrane with leaky neovessels, repeated microbleeds and local fibrinolysis that stops clot forming.",
          advanced: "This model underlies interest in treatments aimed at the membrane and its blood supply, including embolisation of the middle meningeal artery, and in anti-inflammatory approaches. How these fit with surgery, and for whom, is still being worked out in trials.",
        },
        discriminate: "If osmosis drove growth, fluid osmolality would exceed that of blood and CSF and fresh red cells would be absent; finding fresh blood and inflammatory markers in drained fluid favours the membrane explanation.",
        limits: "Why some collections resolve untreated while others enlarge is not well predicted, and the place of newer treatments is not settled.",
        claims: ["NEU-SDH-010"],
      },
    ],
  },
  sources: [S.ng232, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-SDH-010", text: "Meningeal layers and bridging veins, effect of atrophy and anticoagulation, the latent interval and intracranial volume compensation, membrane formation and growth of chronic collections, CT appearances by age and by compartment, herniation signs, and the contrast with extradural haematoma. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-SDH-001", text: "NICE NG232: Adults: CT head within 1 hour for GCS 12 or less initially, below 15 at 2 hours, suspected open, depressed or basal skull fracture, post-traumatic seizure, focal deficit or more than one vomit; within 8 hours with loss of consciousness or amnesia plus age 65 or over, bleeding disorder, dangerous mechanism or over 30 minutes' retrograde amnesia; consider within 8 hours on anticoagulant or antiplatelet (not aspirin alone); separate under-16 criteria; CT not MRI first, no skull X-ray; CT cervical spine criteria; ABC first, intoxication assumed only after brain injury excluded; early airway help at GCS 8 or less; consider tranexamic acid at GCS 12 or less within 2 hours; reversal of anticoagulation; admission criteria; neurosurgical discussion criteria.", source: "nice-ng232", locator: "Recommendations 1.3.17, 1.4.1 to 1.4.16, 1.5.1 to 1.5.13, 1.6.1 to 1.6.11, 1.9.1", review: "unreviewed" },
    { id: "NEU-SDH-020", text: "Neurological observations and CT head with a low threshold in older people and those on anticoagulants; MRI when CT is equivocal; urgent reversal of anticoagulation; neurosurgical discussion; observation of small asymptomatic collections, burr-hole drainage of symptomatic chronic collections and craniotomy for acute collections; emergency measures for herniation; safeguarding in infants; later decisions on anticoagulation and falls. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
