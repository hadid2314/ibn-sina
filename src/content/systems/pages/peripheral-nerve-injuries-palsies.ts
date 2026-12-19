import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Peripheral nerve injuries and palsies (mononeuropathies). Teaching draft, not clinically reviewed.
 * Fast pass 2026-12-17: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const peripheralNerveInjuriesPalsies: TopicPage = {
  slug: "peripheral-nerve-injuries-palsies",
  vignette: {
    text:
      "A 26-year-old man wakes after falling asleep with his arm draped over the back of a chair following a night of heavy drinking. He cannot lift his wrist or straighten his fingers, and there is a patch of numbness over the back of the hand between thumb and index finger. Elbow extension is strong. There is no wound and the X-ray is normal.",
    question: "Which nerve has been affected, where, and why is recovery likely?",
    reveal:
      "A radial nerve compression palsy at the spiral groove of the humerus ('Saturday night palsy'). Triceps is spared because its branches leave above the groove; wrist and finger extensors and the superficial radial sensory territory are lost. Pressure causes focal demyelination with intact axons (neurapraxia), so conduction returns as myelin is repaired, usually over weeks. A wrist splint keeps the hand functional meanwhile.",
  },
  summary: {
    beginner:
      "Each nerve is a cable carrying movement signals out and feeling signals back for a particular part of a limb. If one nerve is squashed, stretched or cut, the muscles it works go weak and its patch of skin goes numb. A squashed nerve usually recovers in weeks; a cut nerve regrows slowly and may need surgery.",
    student:
      "A mononeuropathy is damage to a single peripheral nerve from compression, traction, laceration, fracture or ischaemia. The deficit follows the nerve's motor and sensory territory, which localises the lesion: median nerve at the wrist (carpal tunnel syndrome), ulnar at the elbow (claw of ring and little fingers, sensory loss of the ulnar one and a half digits), radial at the spiral groove (wrist drop), axillary at the surgical neck of humerus (deltoid weakness, 'regimental badge' numbness), common peroneal at the fibular neck (foot drop), and brachial plexus injuries (Erb and Klumpke palsies). Seddon grades severity as neurapraxia, axonotmesis and neurotmesis. Nerve conduction studies and electromyography (EMG) localise and grade; management ranges from splinting and removing pressure to decompression or nerve repair.",
    advanced:
      "Injury grade determines prognosis: conduction block without axonal loss recovers by remyelination; axonal loss undergoes Wallerian degeneration and recovers only by regrowth along preserved endoneurial tubes at roughly a millimetre a day, with end-organ atrophy limiting late recovery. Electrodiagnosis cannot distinguish neurapraxia from axonal loss in the first days, because distal segments still conduct until degeneration is complete. Real lesions are often mixed, and a second proximal lesion or underlying polyneuropathy (diabetes, hereditary liability to pressure palsies) lowers the threshold for entrapment.",
  },
  normal: {
    beginner: "A nerve is a bundle of long fibres wrapped in insulation. Signals travel quickly along it to muscles and back from skin.",
    student:
      "Peripheral nerves contain motor, sensory and autonomic axons in fascicles bound by endoneurium, perineurium and epineurium. Schwann cell myelin allows saltatory conduction. Each named nerve has a constant motor supply and cutaneous territory, which differ from the root (myotome and dermatome) pattern.",
    advanced: "Nerves are vulnerable where they are superficial, fixed or pass through a fibro-osseous tunnel, and their blood supply (vasa nervorum) is sensitive to sustained pressure and stretch.",
  },
  keyPoints: [
    "Map the weakness and numbness to one nerve, then to the level along it.",
    "Wrist drop: radial nerve. Foot drop with weak eversion: common peroneal nerve.",
    "Carpal tunnel syndrome spares the palm (palmar cutaneous branch leaves above the tunnel).",
    "Compression palsy without a wound usually recovers; a wound with a nerve deficit is a divided nerve until proven otherwise.",
    "Document nerve function before and after reducing any fracture or dislocation.",
    "Foot drop: L5 root lesion also weakens inversion and hip abduction.",
  ],
  mechanism: [
    {
      id: "insult",
      kind: "trigger",
      label: "Compression, traction, fracture or laceration of a single nerve",
      why: {
        beginner: "Nerves are squashed where they run over bone or through tight tunnels, stretched in dislocations and cut by wounds.",
        student: "Typical sites: carpal tunnel, cubital tunnel, spiral groove, surgical neck of humerus, fibular neck. Diabetes, pregnancy, hypothyroidism and rheumatoid arthritis predispose to entrapment.",
      },
      claims: ["PNS-PNI-010"],
    },
    {
      id: "demyelination",
      kind: "process",
      label: "Focal demyelination and conduction block (neurapraxia)",
      from: [{ id: "insult", verb: "if mild causes", type: "causes" }],
      predict: "The axon is intact but a short segment has lost its myelin. Will the muscle waste, and how fast will it recover?",
      why: {
        beginner: "The insulation is damaged at one spot so signals cannot get past, but the fibre itself is alive.",
        student: "Local ischaemia and myelin distortion block conduction across the segment. No Wallerian degeneration, little wasting, recovery in days to weeks.",
      },
      claims: ["PNS-PNI-010"],
    },
    {
      id: "axonloss",
      kind: "process",
      label: "Axonal disruption and Wallerian degeneration",
      from: [{ id: "insult", verb: "if severe causes", type: "causes" }],
      why: {
        beginner: "The fibre is broken. The part beyond the break dies back and has to regrow from the injury.",
        student: "Axonotmesis: axons divided, connective tissue sheaths intact, regrowth guided along the tubes. Neurotmesis: the whole nerve divided, no useful recovery without repair.",
      },
      claims: ["PNS-PNI-010"],
    },
    {
      id: "motor",
      kind: "sign",
      label: "Weakness, then wasting, in that nerve's muscles",
      from: [
        { id: "demyelination", verb: "blocks signals, causing", type: "causes" },
        { id: "axonloss", verb: "denervates muscle, causing", type: "causes" },
      ],
      why: {
        beginner: "Muscles that get no signal are weak; if the fibre has died they also shrink.",
        student: "Lower motor neurone pattern in one nerve's distribution: wrist drop, claw hand, weak thumb abduction, foot drop. Wasting implies axonal loss.",
      },
      claims: ["PNS-PNI-010"],
    },
    {
      id: "sensory",
      kind: "symptom",
      label: "Numbness, tingling or pain in the nerve's skin territory",
      from: [
        { id: "demyelination", verb: "disturbs sensory fibres, causing", type: "causes" },
        { id: "axonloss", verb: "interrupts sensory fibres, causing", type: "causes" },
      ],
      why: {
        beginner: "The patch of skin served by the nerve tingles or goes numb.",
        student: "Territory is smaller than a dermatome and sharply bounded. Irritated fibres fire ectopically: night tingling in carpal tunnel syndrome, Tinel sign at the site.",
      },
      claims: ["PNS-PNI-010"],
    },
    {
      id: "ncs",
      kind: "lab",
      label: "Focal slowing or block on nerve conduction studies; denervation on EMG",
      from: [
        { id: "demyelination", verb: "is recorded as", type: "reveals" },
        { id: "axonloss", verb: "is recorded as", type: "reveals" },
      ],
      why: {
        beginner: "Electrical tests show where the signal slows or stops and whether fibres have died.",
        student: "Slowing or block across the lesion indicates demyelination; reduced amplitudes and, after a few weeks, fibrillation potentials indicate axonal loss.",
      },
      claims: ["PNS-PNI-010", "PNS-PNI-020"],
    },
    {
      id: "regrowth",
      kind: "compensation",
      label: "Remyelination or slow axonal regrowth",
      from: [
        { id: "demyelination", verb: "is repaired by", type: "compensates" },
        { id: "axonloss", verb: "is followed by", type: "compensates" },
      ],
      why: {
        beginner: "Insulation is rebuilt in weeks. A broken fibre regrows about a millimetre a day, so a long limb takes many months.",
        student: "Schwann cells remyelinate; axons sprout along surviving endoneurial tubes at about 1 mm a day. An advancing Tinel sign marks the regrowing front.",
      },
      claims: ["PNS-PNI-010"],
    },
    {
      id: "permanent",
      kind: "complication",
      label: "Permanent weakness, contracture, neuroma or chronic pain",
      from: [{ id: "axonloss", verb: "if regrowth fails leads to", type: "risk" }],
      why: {
        beginner: "If fibres do not reach the muscle in time it withers for good, joints stiffen and the nerve stump can become a painful lump.",
        student: "Prolonged denervation causes irreversible muscle fibrosis; misdirected sprouts form a neuroma; insensate skin is prone to injury; neuropathic pain may persist.",
      },
      claims: ["PNS-PNI-010"],
    },
  ],
  mindMap: [
    { label: "Upper limb", items: ["Median: carpal tunnel", "Ulnar: elbow, claw hand", "Radial: wrist drop", "Axillary: deltoid, badge patch", "Long thoracic: winged scapula"] },
    { label: "Brachial plexus", items: ["Erb palsy (C5, C6): waiter's tip", "Klumpke palsy (C8, T1): claw hand, Horner syndrome"] },
    { label: "Lower limb", items: ["Common peroneal: foot drop", "Sciatic: hip dislocation, injection", "Femoral: weak knee extension", "Lateral cutaneous nerve of thigh: meralgia paraesthetica"] },
    { label: "Severity (Seddon)", items: ["Neurapraxia", "Axonotmesis", "Neurotmesis"] },
    { label: "Predisposing", items: ["Diabetes", "Pregnancy", "Hypothyroidism", "Rheumatoid arthritis", "Alcohol", "Plaster casts and positioning"] },
    { label: "Treatment", items: ["Remove pressure", "Splint", "Physiotherapy", "Steroid injection", "Decompression", "Nerve repair or graft", "Tendon transfer"] },
  ],
  presentation: {
    symptoms: [
      { text: "Night-time tingling in thumb, index and middle fingers, relieved by shaking the hand", node: "sensory", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Sudden inability to lift the wrist or the foot", node: "motor", presents: ["limb-weakness", "neuromuscular-weakness"] },
      { text: "Tripping and a high-stepping walk", node: "motor", presents: ["abnormal-gait", "falls"] },
      { text: "Burning pain in the nerve territory", node: "sensory", presents: ["pain-management-acute-and-chronic"] },
    ],
    signs: [
      { text: "Median: weak thumb abduction, thenar wasting, positive Tinel and Phalen tests", node: "motor" },
      { text: "Ulnar: wasted interossei, clawing of ring and little fingers, Froment sign", node: "motor", presents: ["musculoskeletal-deformities"] },
      { text: "Radial: wrist and finger drop, numb dorsal first web space", node: "motor" },
      { text: "Common peroneal: weak dorsiflexion and eversion, inversion and ankle reflex preserved", node: "motor" },
      { text: "Sharply bounded sensory loss smaller than a dermatome", node: "sensory" },
    ],
    labs: [
      { text: "Nerve conduction studies: focal slowing or conduction block", node: "ncs" },
      { text: "Glucose or HbA1c and thyroid function when entrapment is unexplained or multiple", node: "insult" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination of individual muscles, sensation and reflexes",
        shows: {
          beginner: "Testing each muscle and skin patch shows which nerve is at fault and where.",
          student: "Localises to nerve, plexus or root and to the level: muscles supplied above the lesion are spared.",
        },
        node: "motor",
        claims: ["PNS-PNI-010"],
      },
      { test: "X-ray when there is trauma", shows: "Fracture or dislocation at a site of nerve risk, such as humeral shaft or fibular neck.", node: "insult", claims: ["PNS-PNI-020"] },
    ],
    confirmatory: [
      { test: "Nerve conduction studies and EMG", shows: "Confirm the site, separate demyelination from axonal loss, and exclude root or generalised disease. Axonal loss may not be evident until a few weeks after injury.", node: "ncs", claims: ["PNS-PNI-020"] },
      { test: "Blood glucose or HbA1c, thyroid function", shows: "Treatable causes of susceptibility to entrapment.", node: "insult", claims: ["PNS-PNI-020"] },
    ],
    definitive: [
      { test: "Ultrasound or MRI of the nerve; surgical exploration", shows: "Shows a compressing mass or nerve discontinuity. Exploration is both diagnostic and therapeutic when division is suspected.", node: "axonloss", claims: ["PNS-PNI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Open wound with a nerve deficit: assume the nerve is divided and refer urgently for surgical exploration and repair", claims: ["PNS-PNI-020"] },
      { action: "Record neurovascular status before and after reducing a fracture or dislocation; release tight casts or dressings", claims: ["PNS-PNI-020"] },
    ],
    firstLine: [
      { action: "Closed compression palsy: remove the cause, splint to hold a functional position (wrist splint, ankle-foot orthosis), physiotherapy to keep joints mobile, and observe for recovery", claims: ["PNS-PNI-001", "PNS-PNI-020"] },
      { action: "Carpal tunnel syndrome: night wrist splint in neutral, consider corticosteroid injection, treat underlying causes", claims: ["PNS-PNI-020"] },
    ],
    definitive: [
      { action: "Surgical decompression for persistent or severe entrapment (carpal tunnel release, ulnar nerve decompression), especially with wasting or constant numbness", claims: ["PNS-PNI-020"] },
      { action: "Divided nerve: direct repair or nerve graft", claims: ["PNS-PNI-020"] },
    ],
    escalation: [
      { action: "No clinical or electrical recovery by the expected time: refer to a peripheral nerve injury service for exploration, nerve or tendon transfer", claims: ["PNS-PNI-020"] },
      { action: "Neuropathic pain: neuropathic analgesics and pain service input; protect insensate skin", claims: ["PNS-PNI-020"] },
    ],
  },
  reasoning: [
    { answer: "Each peripheral nerve carries motor and sensory axons to a fixed set of muscles and a fixed patch of skin." },
    { answer: "Pressure, stretch or laceration blocks conduction (demyelination) or destroys axons." },
    { answer: "Lower motor neurone weakness and sensory loss confined to that nerve; axonal lesions waste and recover slowly or not at all." },
    { answer: "A recognisable pattern: wrist drop, claw hand, weak thumb abduction with night tingling, or foot drop." },
    { answer: "Radiculopathy (dermatome and myotome pattern, neck or back pain), plexus lesion, mononeuritis multiplex from vasculitis, polyneuropathy, stroke (upper motor neurone signs)." },
    { answer: "A wound with a deficit, a deficit after fracture reduction, progressive loss, several nerves affected in turn (vasculitis), or compartment syndrome." },
    { answer: "Remove pressure and wait for neurapraxia; decompress persistent entrapment; repair divided nerves early; protect joints and skin meanwhile." },
    { answer: "Open versus closed injury, evidence of axonal loss, failure to recover on schedule, and an underlying neuropathy change the plan." },
  ],
  twist: {
    change: "The same wrist drop appears immediately after a knife wound to the back of the upper arm.",
    consequence: "A penetrating injury means the nerve is probably divided (neurotmesis). Waiting for spontaneous recovery is wrong: he needs urgent surgical exploration and repair.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a compression palsy recovers in weeks while a divided nerve at the same level takes many months.",
      prompt: "Compare what happens to myelin and to the axon.",
      keyPoints: ["Neurapraxia: focal demyelination, axon intact", "Recovery by remyelination", "Division: Wallerian degeneration distal to the injury", "Regrowth about 1 mm a day; muscle may atrophy first"],
      model: "Compression causes focal demyelination with a conduction block but the axon survives, so function returns once Schwann cells remyelinate the segment. When axons are divided the distal segment degenerates and must regrow from the injury at about a millimetre a day, so recovery depends on distance and on the muscle surviving denervation.",
      rule: "Myelin heals in weeks; axons regrow a millimetre a day.",
    },
    q2: {
      kind: "recognition",
      stem: "After a tight below-knee plaster cast is removed, a woman has foot drop with weak eversion, numbness over the dorsum of the foot, and normal inversion and ankle reflex.",
      prompt: "Which nerve is affected and where?",
      keyPoints: ["Weak dorsiflexion and eversion", "Inversion preserved (tibial nerve, L5 root intact)", "Dorsum of foot numb", "Common peroneal nerve at the fibular neck"],
      model: "The common peroneal nerve, compressed where it winds round the neck of the fibula. Preserved inversion separates it from an L5 radiculopathy.",
      answerLabel: "Common peroneal nerve palsy",
      rule: "Foot drop with good inversion: fibular neck.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 32-year-old pregnant woman wakes at night with tingling in the thumb, index and middle fingers. Sensation over the thenar eminence of the palm is normal.",
      lead: "Why is palmar sensation spared?",
      options: [
        { text: "The palmar cutaneous branch of the median nerve arises above the carpal tunnel", why: "Correct. It passes superficial to the flexor retinaculum, so it escapes compression in the tunnel." },
        { text: "The palm is supplied by the radial nerve", why: "The radial nerve supplies the dorsum, not the thenar palm.", errorType: "knowledge" },
        { text: "The lesion is at the C6 root", why: "A root lesion would give neck pain and involve the forearm, and would not spare the palm selectively.", errorType: "discrimination" },
        { text: "Sensory fibres are more resistant to pressure than motor fibres", why: "Sensory symptoms come first in entrapment.", errorType: "mechanism" },
        { text: "The ulnar nerve overlaps the thenar skin", why: "The ulnar nerve supplies the ulnar one and a half digits and hypothenar palm.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Sparing of the palm localises a median nerve lesion to the wrist rather than the forearm.",
      rule: "Fingers numb, palm spared: carpal tunnel.",
    },
    q4: {
      kind: "management",
      stem: "A man has an anterior shoulder dislocation. Before reduction, which finding should be specifically sought and documented?",
      lead: "Choose one.",
      options: [
        { text: "Sensation over the lateral upper arm (regimental badge area)", why: "Correct. The axillary nerve is at risk as it winds round the surgical neck of the humerus." },
        { text: "Sensation over the little finger", why: "Tests the ulnar nerve, which is not the nerve typically injured.", errorType: "knowledge" },
        { text: "Wrist extension", why: "Tests the radial nerve, at risk with humeral shaft fracture.", errorType: "discrimination" },
        { text: "Thumb abduction", why: "Tests the median nerve.", errorType: "knowledge" },
        { text: "Ankle reflex", why: "Unrelated to the injury.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Deltoid is hard to test in a painful dislocated shoulder, so the sensory patch is the practical check, repeated after reduction.",
      rule: "Shoulder dislocation: test the badge patch before and after.",
    },
    q5: {
      kind: "investigation",
      stem: "Two days after a closed humeral shaft fracture a patient has a complete wrist drop. The team asks whether nerve conduction studies today will show if the nerve will recover.",
      lead: "Which statement is correct?",
      options: [
        { text: "Studies are best delayed for a few weeks because the distal nerve still conducts until degeneration is complete", why: "Correct. Early studies cannot separate conduction block from axonal loss." },
        { text: "Normal distal conduction today proves neurapraxia", why: "The distal stump conducts normally for several days even after complete division.", errorType: "mechanism" },
        { text: "EMG will show fibrillation potentials immediately if axons are lost", why: "Denervation changes take weeks to appear.", errorType: "threshold" },
        { text: "Studies are never useful in traumatic nerve injury", why: "They guide prognosis and timing of surgery once degeneration is established.", errorType: "application" },
        { text: "MRI of the brain should be done first", why: "The signs are lower motor neurone and localise to the radial nerve.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Wallerian degeneration takes days to complete and EMG denervation changes take weeks, so timing matters.",
      rule: "Electrical tests lag behind the injury.",
    },
  },
  levels: {
    "Compression, traction, fracture or laceration of a single nerve": { beginner: "One nerve is squashed, stretched or cut" },
    "Focal demyelination and conduction block (neurapraxia)": { beginner: "The insulation is damaged at one spot" },
    "Axonal disruption and Wallerian degeneration": { beginner: "The fibre breaks and the far end dies back" },
    "Weakness, then wasting, in that nerve's muscles": { beginner: "That nerve's muscles go weak" },
    "Numbness, tingling or pain in the nerve's skin territory": { beginner: "That nerve's patch of skin tingles or goes numb" },
    "Focal slowing or block on nerve conduction studies; denervation on EMG": { beginner: "Electrical tests show where and how badly" },
    "Remyelination or slow axonal regrowth": { beginner: "Insulation is repaired or the fibre slowly regrows" },
    "Permanent weakness, contracture, neuroma or chronic pain": { beginner: "Lasting weakness, stiffness or pain" },
  },
  enquiry: {
    opening: "A cut peripheral nerve regrows; a cut spinal cord does not. Yet even in the limb, recovery after repair is often disappointing.",
    questions: [
      {
        question: "Why is recovery after a repaired nerve division so often incomplete even though axons regenerate?",
        status: "established",
        answer: {
          beginner: "The fibres regrow slowly and many take a wrong turn, and the muscle may have withered before they arrive.",
          student: "Regrowth is slow, so distal Schwann cells and muscle lose their capacity to support and accept axons; regenerating sprouts enter the wrong endoneurial tubes, so motor axons may reach skin or the wrong muscle; and central maps must adapt. Proximal lesions and older age do worse.",
          advanced: "Chronically denervated Schwann cells down-regulate growth-supportive programmes and motor end plates degenerate, creating a time window for reinnervation. Distal nerve transfers shorten the regeneration distance for this reason. How to accelerate axonal growth itself remains an open research question.",
        },
        discriminate: "If slow growth rather than misdirection were the main limit, nerve transfers close to the target muscle should outperform proximal grafts; clinical series support this for some injuries.",
        limits: "Comparative evidence is largely from case series rather than randomised trials.",
        claims: ["PNS-PNI-010"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "PNS-PNI-010", text: "Peripheral nerve structure; Seddon classification; neurapraxia, Wallerian degeneration and regeneration at about 1 mm a day; motor and sensory territories and classic sites of injury of the median, ulnar, radial, axillary, long thoracic and common peroneal nerves and brachial plexus; distinction from radiculopathy; timing of electrodiagnostic changes; limits of recovery after repair. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PNS-PNI-001", text: "NICE NG127: for clear compression neuropathy of the radial, common peroneal or ulnar nerve without features of radiculopathy, refer to orthotic services for a splint, review after 6 weeks and refer for neurological assessment if not improving; advise avoiding further pressure on the nerve.", source: "nice-ng127", locator: "Recommendations for adults aged over 16, 1.7.9 and 1.7.10", review: "unreviewed" },
    { id: "PNS-PNI-020", text: "Imaging after trauma; nerve conduction studies and EMG for localisation and grading; screening for diabetes and hypothyroidism; urgent exploration of open injuries with a deficit; neurovascular checks around reduction; splinting, steroid injection and decompression for entrapment; nerve repair, grafting and transfer; neuropathic pain treatment. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
