import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Extradural haemorrhage. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; imaging criteria and management not yet checked against UK guidance.
 */
export const extraduralHaemorrhage: TopicPage = {
  slug: "extradural-haemorrhage",
  vignette: {
    text:
      "A 19-year-old man is struck on the side of the head by a cricket ball. He is dazed for a minute, then walks off the pitch talking normally. Two hours later his friends find him drowsy and vomiting, with a severe headache. In the emergency department he opens his eyes only to pain, and his right pupil is large and does not react to light.",
    question: "Why was he well for two hours, and why has one pupil stopped reacting?",
    reveal:
      "Extradural haemorrhage. A fracture of the thin temporal bone tore the middle meningeal artery, and arterial blood has been stripping the dura from the skull ever since. He was well while the collection was small; once the skull could not accommodate more, pressure rose quickly and the temporal lobe was pushed onto the third cranial nerve. He needs airway protection, an immediate CT head and urgent neurosurgical evacuation.",
  },
  summary: {
    beginner:
      "A blow to the side of the head can crack the skull and tear an artery that runs just under the bone. Blood collects between the skull and the tough outer covering of the brain. The person may seem fine at first, then become drowsy as the blood presses on the brain. It is an emergency that is treated by an operation to remove the clot.",
    student:
      "Extradural (epidural) haemorrhage is bleeding between the inner table of the skull and the dura, classically from the middle meningeal artery after a temporal bone fracture near the pterion. Typical story: head injury, brief loss of consciousness, a lucid interval, then falling Glasgow Coma Scale (GCS) score, headache and vomiting. Late signs are an ipsilateral fixed dilated pupil and contralateral weakness from uncal herniation. Computed tomography (CT) shows a biconvex (lens-shaped) hyperdense collection that does not cross suture lines. Treatment is resuscitation, measures to lower intracranial pressure (ICP) and urgent craniotomy with evacuation.",
    advanced:
      "The lucid interval is neither sensitive nor specific: many patients never lose or never regain consciousness, and the same pattern occurs with other expanding lesions. A minority of extradural collections are venous (dural sinus or diploic veins), particularly in the posterior fossa, and evolve more slowly. Weakness can be ipsilateral to the clot when the opposite cerebral peduncle is pressed against the tentorial edge (a false localising sign). Outcome depends chiefly on conscious level at the time of surgery, because the underlying brain is often uninjured.",
  },
  normal: {
    beginner: "The brain sits inside a rigid skull, wrapped in three layers. The outer layer, the dura, is stuck firmly to the inside of the bone, and arteries that feed it run in grooves in the skull.",
    student:
      "The dura is adherent to the inner table of the skull, most firmly at the sutures. The middle meningeal artery, a branch of the maxillary artery, enters through the foramen spinosum and runs deep to the pterion, where the skull is thinnest. The extradural space is only a potential space.",
    advanced: "The skull is a fixed box containing brain, blood and cerebrospinal fluid (CSF). A new mass is first accommodated by displacing CSF and venous blood; once this reserve is spent, pressure rises steeply (the Monro-Kellie doctrine).",
  },
  keyPoints: [
    "Head injury, lucid interval, then deterioration: think extradural haemorrhage.",
    "Usually arterial: middle meningeal artery under a temporal fracture.",
    "CT: biconvex hyperdense collection limited by suture lines.",
    "A fixed dilated pupil is a late sign of uncal herniation.",
    "Definitive treatment is urgent neurosurgical evacuation.",
  ],
  mechanism: [
    {
      id: "blow",
      kind: "trigger",
      label: "Blow to the side of the head",
      why: {
        beginner: "The bone at the temple is thin and cracks easily.",
        student: "Low-energy impacts in young adults are typical: sport, assault, falls. The pterion is the weakest point of the lateral skull.",
      },
      claims: ["NEU-EDH-010"],
    },
    {
      id: "tear",
      kind: "process",
      label: "Temporal fracture tears the middle meningeal artery",
      from: [{ id: "blow", verb: "fractures the bone and", type: "causes" }],
      why: {
        beginner: "The artery lies in a groove on the inside of the bone, so a crack can cut it.",
        student: "The artery runs in a bony groove deep to the pterion; a fracture line crossing it lacerates the vessel.",
      },
      claims: ["NEU-EDH-010"],
    },
    {
      id: "clot",
      kind: "process",
      label: "Arterial blood strips dura from skull",
      from: [{ id: "tear", verb: "bleeds under pressure, so", type: "causes" }],
      why: {
        beginner: "Blood under arterial pressure peels the covering off the bone and forms a growing clot.",
        student: "Arterial pressure dissects the dura from the inner table. The collection stops at sutures, where the dura is tightly bound, giving a biconvex shape.",
      },
      claims: ["NEU-EDH-010"],
    },
    {
      id: "lucid",
      kind: "compensation",
      label: "Lucid interval while CSF and venous blood are displaced",
      from: [{ id: "clot", verb: "is at first accommodated, giving a", type: "compensates" }],
      predict: "The skull cannot expand. What gives way first to make room for the clot, and what happens when it runs out?",
      why: {
        beginner: "At first the skull makes room by squeezing out some fluid, so the person feels well.",
        student: "CSF and venous blood are displaced, so ICP stays near normal. The initial concussion has cleared, giving a period of apparent recovery.",
      },
      claims: ["NEU-EDH-010"],
    },
    {
      id: "icp",
      kind: "process",
      label: "Intracranial pressure rises steeply",
      from: [{ id: "lucid", verb: "is exhausted, then", type: "causes" }],
      why: {
        beginner: "Once there is no more room, each extra drop of blood raises the pressure sharply.",
        student: "On the steep part of the pressure-volume curve small increases in volume cause large rises in ICP; cerebral perfusion pressure (mean arterial pressure minus ICP) falls.",
      },
      claims: ["NEU-EDH-010"],
    },
    {
      id: "gcs",
      kind: "symptom",
      label: "Headache, vomiting, falling conscious level",
      from: [{ id: "icp", verb: "causes", type: "causes" }],
      why: "Raised pressure stretches pain-sensitive dura and vessels and impairs the brainstem reticular activating system.",
      claims: ["NEU-EDH-010"],
    },
    {
      id: "ct",
      kind: "lab",
      label: "CT: biconvex hyperdense collection",
      from: [{ id: "clot", verb: "is shown on", type: "reveals" }],
      why: {
        beginner: "A scan shows a bright, lens-shaped clot pushing the brain across.",
        student: "Acute blood is hyperdense. The lens shape is limited by sutures; there may be a fracture, midline shift and effacement of the ventricle.",
      },
      claims: ["NEU-EDH-010"],
    },
    {
      id: "uncus",
      kind: "sign",
      label: "Fixed dilated pupil on the side of the clot",
      from: [{ id: "icp", verb: "pushes the uncus onto the third nerve, giving", type: "causes" }],
      why: {
        beginner: "Part of the brain is squeezed down onto the nerve that makes the pupil small, so the pupil widens and stops reacting.",
        student: "The medial temporal lobe herniates through the tentorial notch and compresses the oculomotor nerve; the outer parasympathetic fibres fail first, so the pupil dilates before eye movements are lost.",
      },
      claims: ["NEU-EDH-010"],
    },
    {
      id: "cone",
      kind: "complication",
      label: "Brainstem compression and death",
      from: [{ id: "uncus", verb: "if not relieved progresses to", type: "risk" }],
      why: "Continued herniation compresses the midbrain and medulla: hypertension with bradycardia and irregular breathing (Cushing's triad), then respiratory arrest.",
      claims: ["NEU-EDH-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Temporal bone fracture", "Middle meningeal artery tear", "Dural venous sinus tear", "Sport, assault, falls, road traffic collisions"] },
    { label: "Features", items: ["Lucid interval", "Worsening headache", "Vomiting", "Falling GCS", "Fixed dilated pupil", "Contralateral weakness"] },
    { label: "CT appearance", items: ["Biconvex (lens-shaped)", "Hyperdense", "Does not cross sutures", "Midline shift", "Skull fracture"] },
    { label: "Compare", items: ["Subdural: crescent, crosses sutures, bridging veins", "Subarachnoid: blood in sulci and cisterns", "Contusion: within brain tissue"] },
    { label: "Treatment", items: ["Airway and cervical spine protection", "Lower ICP while awaiting theatre", "Craniotomy and evacuation", "Observation for small collections"] },
  ],
  presentation: {
    symptoms: [
      { text: "Head injury with brief loss of consciousness, then apparent recovery", node: "lucid", presents: ["head-injury"] },
      { text: "Worsening headache", node: "gcs", presents: ["headache"] },
      { text: "Repeated vomiting", node: "gcs", presents: ["vomiting"] },
      { text: "Increasing drowsiness or confusion", node: "gcs", presents: ["decreased-loss-of-consciousness", "confusion-acute-and-chronic"] },
    ],
    signs: [
      { text: "Falling GCS score", node: "gcs", presents: ["decreased-loss-of-consciousness"] },
      { text: "Boggy swelling or bruising over the temple", node: "tear" },
      { text: "Ipsilateral fixed dilated pupil", node: "uncus" },
      { text: "Contralateral limb weakness", node: "uncus", presents: ["limb-weakness"] },
      { text: "Hypertension with bradycardia and irregular breathing (late)", node: "cone" },
    ],
    labs: [
      { text: "CT head: biconvex hyperdense extra-axial collection, often with a fracture and midline shift", node: "ct" },
      { text: "Clotting screen abnormal if anticoagulated", node: "clot" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment with GCS, pupils and limb power, repeated frequently",
        shows: {
          beginner: "How awake the person is and whether the pupils and limbs are equal. A change over time matters most.",
          student: "A falling GCS or a new pupillary or motor asymmetry indicates an expanding lesion. Record the trend, not a single value.",
        },
        node: "gcs",
        claims: ["NEU-EDH-001", "NEU-EDH-020"],
      },
      { test: "Capillary glucose, full blood count, clotting screen, group and save", shows: "Excludes hypoglycaemia as a cause of drowsiness and identifies coagulopathy that needs correcting before surgery.", node: "clot", claims: ["NEU-EDH-020"] },
    ],
    confirmatory: [
      {
        test: "Non-contrast CT head",
        shows: {
          beginner: "Shows the clot, its size and how far it is pushing the brain.",
          student: "First-line imaging after head injury with risk features such as reduced or failing GCS, suspected skull fracture, focal deficit, seizure or repeated vomiting; standard UK teaching is a scan within 1 hour when these are present. Biconvex hyperdense collection confirms the diagnosis.",
        },
        node: "ct",
        claims: ["NEU-EDH-001"],
      },
    ],
    definitive: [
      { test: "CT cervical spine when indicated, and findings at craniotomy", shows: "Associated spinal injury must be considered in any significant head injury. The bleeding vessel is identified and controlled at operation.", node: "tear", claims: ["NEU-EDH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Airway with cervical spine protection, oxygen, and intubation if GCS is 8 or less or falling rapidly", claims: ["NEU-EDH-001", "NEU-EDH-020"] },
      { action: "Avoid hypoxia and hypotension: both worsen secondary brain injury", claims: ["NEU-EDH-020"] },
      { action: "Immediate discussion with neurosurgery once CT shows the collection", claims: ["NEU-EDH-001", "NEU-EDH-020"] },
    ],
    firstLine: [
      { action: "While awaiting theatre: nurse head-up at about 30 degrees, keep the neck in a neutral position, and give an osmotic agent (mannitol or hypertonic saline) on neurosurgical or critical care advice", claims: ["NEU-EDH-020"] },
      { action: "Reverse anticoagulation and correct coagulopathy", claims: ["NEU-EDH-001", "NEU-EDH-020"] },
    ],
    definitive: [
      { action: "Urgent craniotomy, evacuation of the clot and control of the bleeding vessel", claims: ["NEU-EDH-020"] },
    ],
    escalation: [
      { action: "Small collections in alert patients without deficit may be observed on a neurosurgical unit with regular neurological observations and repeat CT; any deterioration means theatre", claims: ["NEU-EDH-020"] },
      { action: "Signs of herniation (fixed pupil, Cushing's response): time-critical transfer, with ICP-lowering measures continued on the way", claims: ["NEU-EDH-020"] },
    ],
  },
  reasoning: [
    { answer: "The dura is stuck to the skull and its arteries run in grooves in the bone; the skull has a small reserve of space." },
    { answer: "A temporal fracture tears the middle meningeal artery and arterial blood collects between bone and dura." },
    { answer: "Once CSF and venous blood have been displaced, pressure rises steeply, perfusion falls and the temporal lobe herniates." },
    { answer: "Head injury, a period of apparent recovery, then headache, vomiting and falling conscious level; late, a fixed dilated pupil." },
    { answer: "Acute subdural haematoma, traumatic subarachnoid haemorrhage, cerebral contusion, diffuse axonal injury, intoxication, hypoglycaemia, post-ictal state." },
    { answer: "Falling GCS, a unilateral dilated pupil, new limb weakness, hypertension with bradycardia." },
    { answer: "Protect the airway and perfusion, scan immediately, lower pressure temporarily, and remove the clot." },
    { answer: "Small size with a normal conscious level allows observation; anticoagulation, deterioration or mass effect push towards immediate surgery." },
  ],
  twist: {
    change: "The patient is instead an 82-year-old woman on warfarin who fell a week ago, with gradually increasing confusion and a mild hemiparesis; CT shows a crescent-shaped collection that crosses suture lines.",
    consequence: "This is a subdural haematoma from torn bridging veins, not an extradural. The time course is days rather than hours, and anticoagulation reversal and neurosurgical discussion about burr hole drainage replace emergency craniotomy for arterial bleeding.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with an extradural haemorrhage can talk normally for an hour or two and then deteriorate within minutes.",
      prompt: "Think about what the skull can and cannot accommodate.",
      keyPoints: ["Initial concussion clears", "Clot at first displaces CSF and venous blood", "Compensation is finite", "Then small volume increases give large pressure rises and herniation"],
      model: "The brief loss of consciousness is from the impact itself and recovers. The arterial clot then enlarges, but pressure stays near normal while CSF and venous blood are squeezed out of the skull. When that reserve is used up the pressure-volume curve becomes steep: a little more blood raises pressure sharply, perfusion falls and the brain herniates.",
      rule: "A fixed box copes until it suddenly cannot.",
    },
    q2: {
      kind: "recognition",
      stem: "A CT head after a head injury shows a bright lens-shaped collection beneath a temporal fracture. It stops at the coronal suture.",
      prompt: "What is the collection, and which vessel is the usual source?",
      keyPoints: ["Biconvex shape", "Hyperdense acute blood", "Limited by sutures", "Middle meningeal artery"],
      model: "An extradural haemorrhage, usually from the middle meningeal artery. The dura is bound tightly at the sutures, so the blood bulges inwards rather than spreading along the surface.",
      answerLabel: "Extradural haemorrhage",
      rule: "Lens and limited by sutures: extradural. Crescent and crossing sutures: subdural.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 24-year-old is drowsy three hours after being hit on the temple. The left pupil is dilated and unreactive.",
      lead: "Which structure is being compressed to produce the pupil sign?",
      options: [
        { text: "Left oculomotor nerve", why: "Correct. The herniating uncus compresses the third nerve on the same side as the clot." },
        { text: "Left optic nerve", why: "An optic nerve lesion gives an afferent defect, not a fixed dilated pupil.", errorType: "mechanism" },
        { text: "Left sympathetic chain", why: "Loss of sympathetic supply gives a small pupil (Horner syndrome).", errorType: "mechanism" },
        { text: "Right oculomotor nerve", why: "The pupil dilates on the side of the lesion.", errorType: "discrimination" },
        { text: "Left abducens nerve", why: "A sixth nerve palsy causes failure of abduction, not a dilated pupil.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Parasympathetic pupil-constricting fibres run on the outside of the third nerve and are the first to fail when it is compressed.",
      rule: "Blown pupil points to the side of the clot.",
    },
    q4: {
      kind: "management",
      stem: "A 30-year-old with a temporal skull fracture has a GCS that has fallen from 14 to 7 in the emergency department. CT has not yet been done.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Secure the airway with intubation, then immediate CT head", why: "Correct. A GCS of 8 or less cannot protect the airway, and hypoxia worsens brain injury; imaging follows at once.", },
        { text: "Hourly neurological observations on the ward", why: "A falling GCS is the trigger to act, not to keep watching.", errorType: "application" },
        { text: "Lumbar puncture", why: "Dangerous with a suspected intracranial mass and does not help the diagnosis.", errorType: "knowledge" },
        { text: "Skull radiograph", why: "A fracture is already known; it does not show the haematoma.", errorType: "sequencing" },
        { text: "MRI brain the next morning", why: "Too slow and less practical in an unstable patient.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Airway first, then CT without delay and neurosurgical referral.",
      rule: "GCS 8 or less: protect the airway.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "CT shows a large right extradural haemorrhage with midline shift. The patient has a GCS of 9. The neurosurgical centre is 40 minutes away.",
      lead: "Which is the definitive treatment?",
      options: [
        { text: "Craniotomy and evacuation of the haematoma", why: "Correct. Removing the clot and stopping the bleeding is the only definitive treatment." },
        { text: "Intravenous mannitol alone", why: "Buys time by lowering pressure but does not remove the clot.", errorType: "sequencing" },
        { text: "Intravenous dexamethasone", why: "Steroids help oedema around tumours, not traumatic haematomas.", errorType: "application" },
        { text: "Repeat CT in 24 hours", why: "Appropriate only for small collections in alert patients.", errorType: "threshold" },
        { text: "Prophylactic antibiotics and observation", why: "Does nothing for the expanding clot.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "A large collection with mass effect and reduced consciousness needs urgent surgical evacuation; medical measures are only a bridge.",
      rule: "Osmotic agents buy time; surgery cures.",
    },
  },
  levels: {
    "Blow to the side of the head": { beginner: "A knock on the temple" },
    "Temporal fracture tears the middle meningeal artery": { beginner: "A crack in the skull cuts an artery" },
    "Arterial blood strips dura from skull": { beginner: "Blood collects between skull and brain covering" },
    "Lucid interval while CSF and venous blood are displaced": { beginner: "Feels fine while the skull makes room" },
    "Intracranial pressure rises steeply": { beginner: "Pressure in the head shoots up" },
    "Headache, vomiting, falling conscious level": { beginner: "Headache, being sick, getting drowsy" },
    "CT: biconvex hyperdense collection": { beginner: "Scan shows a lens-shaped clot" },
    "Fixed dilated pupil on the side of the clot": { beginner: "One pupil goes big and stops reacting" },
    "Brainstem compression and death": { beginner: "The part of the brain that controls breathing is crushed" },
  },
  enquiry: {
    opening: "The textbook story has a clear gap between injury and collapse, yet many patients never have one.",
    questions: [
      {
        question: "Why do only some people with an extradural haemorrhage have a lucid interval?",
        status: "established",
        answer: {
          beginner: "It depends on how hard the brain itself was shaken and how fast the bleeding is. A bad knock can leave someone unconscious throughout; a slow bleed can take many hours to cause trouble.",
          student: "The interval needs a mild primary injury (so consciousness returns) and a clot that takes time to exhaust compensatory reserve. Severe primary injury abolishes it; very rapid bleeding shortens it; venous bleeding lengthens it.",
          advanced: "The classic pattern is reported in a minority of cases, so its absence does not exclude the diagnosis and its presence is not specific, since any expanding lesion after a recoverable concussion can produce it. This is why imaging decisions rest on risk features and the trend in GCS rather than on the history of an interval.",
        },
        discriminate: "Serial GCS and early CT separate an expanding clot from a concussion that is simply slow to clear.",
        limits: "Published proportions vary with the era and the population studied, so no single figure is given here.",
        claims: ["NEU-EDH-010"],
      },
    ],
  },
  sources: [S.ng232, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-EDH-010", text: "Anatomy of the dura and middle meningeal artery, the Monro-Kellie doctrine and pressure-volume curve, the lucid interval, CT appearance of extradural versus subdural collections, uncal herniation with third nerve compression, false localising signs and Cushing's response. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-EDH-001", text: "NICE NG232: Adults: CT head within 1 hour for GCS 12 or less initially, below 15 at 2 hours, suspected open, depressed or basal skull fracture, post-traumatic seizure, focal deficit or more than one vomit; within 8 hours with loss of consciousness or amnesia plus age 65 or over, bleeding disorder, dangerous mechanism or over 30 minutes' retrograde amnesia; consider within 8 hours on anticoagulant or antiplatelet (not aspirin alone); separate under-16 criteria; CT not MRI first, no skull X-ray; CT cervical spine criteria; ABC first, intoxication assumed only after brain injury excluded; early airway help at GCS 8 or less; consider tranexamic acid at GCS 12 or less within 2 hours; reversal of anticoagulation; admission criteria; neurosurgical discussion criteria.", source: "nice-ng232", locator: "Recommendations 1.3.17, 1.4.1 to 1.4.16, 1.5.1 to 1.5.13, 1.6.1 to 1.6.11, 1.9.1", review: "unreviewed" },
    { id: "NEU-EDH-020", text: "Head injury assessment with serial GCS; CT head as first-line imaging with risk features, within 1 hour; intubation at GCS 8 or less; avoidance of hypoxia and hypotension; head-up positioning and osmotic therapy as temporising measures; reversal of anticoagulation; urgent neurosurgical referral and craniotomy; observation of small collections. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
