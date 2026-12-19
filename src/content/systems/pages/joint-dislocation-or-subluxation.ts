import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Joint dislocation or subluxation, centred on the shoulder with hip, knee, elbow and patella.
 * Teaching draft, not clinically reviewed. Written from general UK teaching; investigation and
 * management points are flagged as unchecked. Fractures have their own page.
 */
export const jointDislocationOrSubluxation: TopicPage = {
  slug: "joint-dislocation-or-subluxation",
  vignette: {
    text:
      "A 21-year-old rugby player was tackled with his right arm raised and pulled backwards. He is holding the arm against his body with his other hand. The normal rounded contour of the shoulder is lost, there is a fullness at the front below the collarbone, and he cannot move it. A small patch of skin over the outer upper arm feels numb.",
    question: "Where has the top of the arm bone gone, why is that patch of skin numb, and what must be done before and after putting it back?",
    reveal:
      "Anterior dislocation of the shoulder. Forced abduction and external rotation levered the humeral head out of the front of the shallow glenoid. The numb patch suggests an axillary nerve injury. Examine and document nerve and pulse status, X-ray to confirm direction and exclude fracture, reduce under analgesia and sedation, then repeat neurovascular checks and X-ray, immobilise briefly and refer for physiotherapy. Young people have a high risk of recurrence.",
  },
  summary: {
    beginner:
      "A dislocation is when the two bones of a joint come completely apart. A subluxation is a partial slip, where the surfaces still touch. It is very painful, the joint looks the wrong shape and cannot move. It needs putting back in place quickly, gently and safely, and checking that nerves and blood vessels are not hurt.",
    student:
      "Dislocation is complete loss of contact between articular surfaces; subluxation is partial loss. Common sites: shoulder (most often anterior, from abduction and external rotation; posterior after seizures or electric shock), elbow (usually posterior), patella (lateral, often in young women), hip (posterior after dashboard impact in a native hip, or after hip replacement), finger joints, and the knee (tibiofemoral, high-energy, with a high risk of popliteal artery injury). Assess for fracture, nerve and vessel injury before and after reduction. X-ray before reduction (except when delay would threaten the limb) and after. Reduce promptly under analgesia and sedation or anaesthesia; then immobilise and rehabilitate. Associated injuries: axillary nerve, Bankart lesion and Hill-Sachs defect at the shoulder; sciatic nerve and femoral head avascular necrosis at the hip; popliteal artery and common peroneal nerve at the knee.",
    advanced:
      "Stability comes from bony shape, the capsule and ligaments, and dynamic muscle control. The shoulder trades bony stability for range, so labral and capsular injury after a first dislocation predisposes to recurrence, especially in young contact athletes, in whom early stabilisation surgery is often considered. Knee dislocations may reduce spontaneously before arrival, so a grossly unstable knee after high-energy injury is treated as a dislocation with ankle-brachial pressure index (ABPI) measurement or arterial imaging.",
  },
  normal: {
    beginner: "Joints are held together by their shape, a tough bag around them (the capsule), strong bands (ligaments) and muscles.",
    student:
      "Ball-and-socket and hinge joints differ in how much stability comes from bony congruity versus soft tissue. The glenoid is shallow and relies on the labrum, capsule and rotator cuff; the hip socket is deep and inherently stable.",
    advanced: "Proprioceptive feedback from capsular mechanoreceptors drives reflex muscle stabilisation, which is lost after capsular injury.",
  },
  keyPoints: [
    "Dislocation: complete loss of contact; subluxation: partial.",
    "Check and document nerves and pulses before and after reduction.",
    "X-ray before and after reduction to confirm direction and exclude fracture.",
    "Anterior shoulder: axillary nerve; posterior hip: sciatic nerve; knee: popliteal artery.",
    "Posterior shoulder dislocation after a seizure or electric shock is easily missed.",
  ],
  mechanism: [
    {
      id: "force",
      kind: "trigger",
      label: "Force drives the joint beyond its range",
      why: {
        beginner: "A fall, tackle or collision pushes the joint further than it can go.",
        student: "Mechanism predicts direction: abduction and external rotation (anterior shoulder), axial load on a flexed hip (posterior hip), seizure or shock (posterior shoulder); lax tissues or prior dislocation lower the force needed.",
      },
      claims: ["MSK-DISL-010"],
    },
    {
      id: "restraint",
      kind: "process",
      label: "Capsule, labrum and ligaments tear",
      from: [{ id: "force", verb: "overcomes and tears", type: "causes" }],
      why: {
        beginner: "The bag and bands holding the joint tear.",
        student: "Capsulolabral injury (Bankart lesion at the shoulder), ligament rupture (knee), sometimes with fracture.",
      },
      claims: ["MSK-DISL-010"],
    },
    {
      id: "displace",
      kind: "process",
      label: "Articular surfaces lose contact",
      from: [{ id: "restraint", verb: "lets the bone escape, so", type: "causes" }],
      predict: "Once the humeral head sits in front of the glenoid, which structures nearby are stretched?",
      why: {
        beginner: "The end of the bone comes out of its socket.",
        student: "Complete (dislocation) or partial (subluxation); muscle spasm then holds it out.",
      },
      claims: ["MSK-DISL-010"],
    },
    {
      id: "deformity",
      kind: "sign",
      label: "Pain, deformity, fixed position, no movement",
      from: [{ id: "displace", verb: "shows as", type: "causes" }],
      why: {
        beginner: "The joint looks the wrong shape and cannot move.",
        student: "Squared-off shoulder; shortened, flexed, adducted and internally rotated leg in posterior hip dislocation; arm held in internal rotation in posterior shoulder.",
      },
      claims: ["MSK-DISL-010"],
    },
    {
      id: "xray",
      kind: "lab",
      label: "Malaligned joint on two-view X-ray",
      from: [{ id: "displace", verb: "is shown by", type: "reveals" }],
      why: "Two views confirm direction and associated fracture; the lateral or axial view is essential for posterior shoulder dislocation, which can look nearly normal on an AP view.",
      claims: ["MSK-DISL-020"],
    },
    {
      id: "nv",
      kind: "complication",
      label: "Nerve or artery stretched or torn",
      from: [{ id: "displace", verb: "stretches nearby", type: "risk" }],
      why: "Axillary nerve (shoulder), sciatic nerve (hip), popliteal artery and common peroneal nerve (knee), brachial artery and median or ulnar nerve (elbow).",
      claims: ["MSK-DISL-010"],
    },
    {
      id: "avn",
      kind: "complication",
      label: "Avascular necrosis and post-traumatic arthritis",
      from: [{ id: "displace", verb: "if prolonged leads to", type: "risk" }],
      why: "Hip dislocation tears vessels to the femoral head; delay in reduction raises the risk. Cartilage damage leads to arthritis.",
      claims: ["MSK-DISL-010"],
    },
    {
      id: "recurrence",
      kind: "complication",
      label: "Recurrent instability",
      from: [{ id: "restraint", verb: "if it heals lax causes", type: "risk" }],
      why: "Torn labrum and stretched capsule, plus bony defects (Hill-Sachs, bony Bankart), predispose to further dislocation, especially in the young.",
      claims: ["MSK-DISL-010"],
    },
  ],
  mindMap: [
    { label: "Sites", items: ["Shoulder", "Elbow", "Finger", "Patella", "Hip", "Knee", "Ankle", "Acromioclavicular joint"] },
    { label: "Shoulder", items: ["Anterior (most)", "Posterior after seizure or shock", "Axillary nerve", "Bankart lesion", "Hill-Sachs defect"] },
    { label: "Hip", items: ["Posterior after dashboard impact", "After hip replacement", "Sciatic nerve", "Avascular necrosis"] },
    { label: "Knee", items: ["High energy", "Popliteal artery", "Common peroneal nerve", "ABPI or angiography"] },
    { label: "Steps", items: ["Neurovascular check", "X-ray", "Analgesia and sedation", "Reduce", "Recheck and X-ray", "Immobilise", "Rehabilitate"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden severe joint pain and inability to move after an injury", node: "deformity", presents: ["minor-trauma", "joint-pain-swelling-stiffness-acute-and-chronic"], claims: ["MSK-DISL-010"] },
      { text: "Numbness in the regimental badge area or below the injury", node: "nv", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Joint giving way repeatedly with minor movements", node: "recurrence" },
    ],
    signs: [
      { text: "Visible deformity and loss of normal contour; limb held in a fixed position", node: "deformity", presents: ["musculoskeletal-deformities"] },
      { text: "Absent or weak distal pulse, cool limb", node: "nv", presents: ["pulseless-limb"] },
      { text: "Foot drop after knee or hip dislocation", node: "nv", presents: ["limb-weakness"] },
    ],
    labs: [
      { text: "X-ray: joint out of position, associated fracture", node: "xray" },
      { text: "Reduced ABPI after knee dislocation suggests arterial injury", node: "nv", claims: ["MSK-DISL-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Neurovascular examination, documented before any manipulation",
        shows: {
          beginner: "Check feeling, movement and circulation beyond the joint.",
          student: "Test axillary nerve sensation at the shoulder, sciatic and peroneal function at the hip and knee, and distal pulses.",
        },
        node: "nv",
        claims: ["MSK-DISL-001", "MSK-DISL-020"],
      },
      { test: "X-ray in two planes before reduction", shows: "Direction of dislocation and associated fracture; reduce first only if the limb is threatened and X-ray would delay it.", node: "xray", claims: ["MSK-DISL-020"] },
    ],
    confirmatory: [
      { test: "Post-reduction X-ray and repeat neurovascular examination", shows: "Concentric reduction, any fracture revealed or caused, and change in nerve or vessel function.", node: "xray", claims: ["MSK-DISL-020"] },
    ],
    definitive: [
      { test: "ABPI and CT angiography after knee dislocation; CT for hip and complex fracture-dislocations; MRI for soft tissue injury and recurrence", shows: "Arterial injury, loose fragments, labral, ligament and cartilage damage.", node: "restraint", claims: ["MSK-DISL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Analgesia; reduce urgently if the limb is ischaemic; otherwise X-ray then reduce promptly under sedation or anaesthesia", claims: ["MSK-DISL-020"] },
      { action: "Native hip dislocation: urgent reduction under general anaesthesia to limit avascular necrosis and sciatic injury", claims: ["MSK-DISL-020"] },
    ],
    firstLine: [
      { action: "After reduction: repeat neurovascular check and X-ray; immobilise briefly (sling for shoulder, splint for others)", claims: ["MSK-DISL-020"] },
      { action: "Early physiotherapy to restore range and muscle control", claims: ["MSK-DISL-020"] },
    ],
    definitive: [
      { action: "Irreducible dislocation, open dislocation, unstable fracture-dislocation or interposed tissue: open reduction in theatre", claims: ["MSK-DISL-020"] },
      { action: "Recurrent shoulder instability, or first dislocation in a young contact athlete: consider surgical stabilisation", claims: ["MSK-DISL-020"] },
    ],
    escalation: [
      { action: "Knee dislocation or any pulse deficit: vascular surgery input; ligament reconstruction later", claims: ["MSK-DISL-001", "MSK-DISL-020"] },
      { action: "Dislocated hip replacement: orthopaedic review for cause (component position, soft tissue) and possible revision", claims: ["MSK-DISL-020"] },
    ],
  },
  reasoning: [
    { answer: "Joints are held by bony shape, capsule, ligaments and muscle; a shallow joint relies more on soft tissue." },
    { answer: "A force beyond the joint's range tears its restraints and the surfaces lose contact." },
    { answer: "Pain, deformity, loss of movement, nerve or vessel injury, cartilage damage and recurrence." },
    { answer: "Pain, obvious deformity, a fixed limb position and loss of movement after injury." },
    { answer: "Fracture near the joint, fracture-dislocation, ligament injury, haemarthrosis, septic arthritis if no trauma." },
    { answer: "Absent pulse, nerve deficit, open joint, knee dislocation and native hip dislocation are emergencies." },
    { answer: "Check, image, reduce promptly and gently, re-check, then protect and rehabilitate." },
    { answer: "Associated fracture, irreducibility, vascular injury and recurrent instability change the plan." },
  ],
  twist: {
    change: "A man is brought in after a generalised seizure with a painful left shoulder held internally rotated. He cannot externally rotate it. The AP X-ray is reported as almost normal.",
    consequence: "This is a posterior shoulder dislocation until proven otherwise. A lateral or axial view will show it; the AP may show a 'lightbulb' humeral head. Reduce and look for an associated fracture.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a first shoulder dislocation in a young adult often leads to further dislocations.",
      prompt: "What has the first dislocation damaged?",
      keyPoints: ["Shallow glenoid relies on soft tissue", "Labrum torn from the glenoid (Bankart)", "Capsule stretched", "Bony defects (Hill-Sachs)", "Young tissue heals with laxity and high activity loads it"],
      model: "The glenoid is shallow, so the labrum and capsule provide much of the stability. The first dislocation tears the anterior labrum and stretches the capsule and may leave a Hill-Sachs impaction defect. These heal imperfectly and the young, active person loads the shoulder heavily, so it slips out with less force next time.",
      rule: "Soft-tissue joint, soft-tissue damage, recurrence.",
    },
    q2: {
      kind: "recognition",
      stem: "After a car crash in which her knees hit the dashboard, a woman has a shortened right leg held flexed, adducted and internally rotated. She cannot dorsiflex her foot.",
      prompt: "What is the injury and which nerve is affected?",
      keyPoints: ["Dashboard mechanism", "Shortened, flexed, adducted, internally rotated", "Posterior hip dislocation", "Sciatic nerve (peroneal division)"],
      model: "Posterior dislocation of the hip with sciatic nerve injury, mainly its common peroneal division. Reduce urgently under anaesthesia and look for an acetabular fracture.",
      answerLabel: "Posterior hip dislocation",
      rule: "Dashboard, internal rotation: posterior hip.",
    },
    q3: {
      kind: "management",
      stem: "A man has an anterior shoulder dislocation. X-ray shows no fracture and nerve and pulse examination is normal.",
      lead: "What is the next step?",
      options: [
        { text: "Reduce under analgesia and sedation, then repeat the neurovascular check and X-ray", why: "Correct. Prompt reduction, then confirm and recheck." },
        { text: "Sling and review in fracture clinic in a week without reduction", why: "A dislocated joint must be reduced promptly.", errorType: "sequencing" },
        { text: "MRI before reduction", why: "Delays treatment; MRI is for later assessment of instability.", errorType: "sequencing" },
        { text: "Reduce, discharge without post-reduction checks", why: "Reduction can cause fracture or nerve injury; recheck.", errorType: "application" },
        { text: "Immediate surgical stabilisation", why: "Surgery is considered for recurrence or high-risk young athletes, not first-line.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Check, image, reduce, recheck, image.",
      rule: "Neurovascular check before and after.",
    },
    q4: {
      kind: "investigation",
      stem: "A motorcyclist's knee was grossly unstable at the scene but was in position on arrival. The foot is warm, with a weak dorsalis pedis pulse.",
      lead: "What is the most important next investigation?",
      options: [
        { text: "ABPI and arterial imaging (CT angiography)", why: "Correct. Knee dislocations that have reduced still carry a high risk of popliteal artery injury." },
        { text: "MRI of the knee only", why: "Shows ligaments but not the urgent problem, arterial injury.", errorType: "sequencing" },
        { text: "No further tests because the knee is now in position", why: "Spontaneous reduction does not remove arterial risk.", errorType: "reading" },
        { text: "D-dimer", why: "Not relevant to arterial injury.", errorType: "knowledge" },
        { text: "Repeat examination in 48 hours", why: "Arterial injury needs prompt repair; delay risks limb loss.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Treat a grossly unstable knee after high-energy injury as a dislocation and assess the artery.",
      rule: "Knee dislocation: think popliteal artery.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "After an anterior shoulder dislocation, which finding suggests a nerve injury?",
      lead: "Choose one.",
      options: [
        { text: "Numbness over the lateral upper arm (regimental badge area)", why: "Correct. Axillary nerve sensory territory." },
        { text: "Numbness of the little finger", why: "Ulnar nerve territory; less typical here.", errorType: "discrimination" },
        { text: "Wrist drop", why: "Radial nerve; associated with humeral shaft fractures.", errorType: "discrimination" },
        { text: "Weak hip abduction", why: "Unrelated to the shoulder.", errorType: "guessing" },
        { text: "Pain on moving the shoulder", why: "Expected; not a nerve sign.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "The axillary nerve winds round the surgical neck of the humerus and is stretched in anterior dislocation.",
      rule: "Shoulder out: test the badge patch.",
    },
  },
  levels: {
    "Force drives the joint beyond its range": { beginner: "The joint is forced too far" },
    "Capsule, labrum and ligaments tear": { beginner: "The holding tissues tear" },
    "Articular surfaces lose contact": { beginner: "The bone comes out of its socket" },
    "Pain, deformity, fixed position, no movement": { beginner: "Painful, misshapen, stuck" },
    "Malaligned joint on two-view X-ray": { beginner: "The X-ray shows it out of place" },
    "Nerve or artery stretched or torn": { beginner: "Nerves or blood vessels get hurt" },
    "Avascular necrosis and post-traumatic arthritis": { beginner: "Bone can die and the joint wear out" },
    "Recurrent instability": { beginner: "It keeps slipping out" },
  },
  enquiry: {
    opening: "Some young athletes have surgery after one shoulder dislocation; others never dislocate again with physiotherapy alone.",
    questions: [
      {
        question: "Should a first-time anterior shoulder dislocation in a young athlete be stabilised surgically straight away?",
        status: "debated",
        answer: {
          beginner: "Surgery lowers the chance of it happening again but not everyone needs it, and it has its own risks.",
          student: "Early stabilisation reduces recurrence in young, high-demand patients; others do well with rehabilitation, so decisions weigh age, sport, bone loss and preference.",
          advanced: "Trials suggest lower recurrence with early surgery in young men, but differences in function and quality of life are smaller and less consistent; measuring glenoid bone loss may identify those who benefit most.",
        },
        discriminate: "Long-term trials stratified by age, sport and bone loss, measuring recurrence, function and arthritis.",
        limits: "Trials are small and mostly in young men.",
        claims: ["MSK-DISL-010"],
      },
    ],
  },
  sources: [S.ng37, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-DISL-010", text: "Joint stability from bone, capsule, ligament and muscle; definitions of dislocation and subluxation; mechanisms and directions at the shoulder, elbow, patella, hip and knee; Bankart and Hill-Sachs lesions; associated nerve and artery injuries; avascular necrosis after hip dislocation; posterior shoulder dislocation after seizures and electric shock; recurrence in young patients and the debate on early stabilisation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-DISL-001", text: "NICE NG37 (complex fractures): pelvic binder if bleeding from a pelvic fracture is suspected after high-energy trauma, removed within 24 hours; open fractures: no irrigation of long-bone, hindfoot or midfoot wounds before excision, a saline-soaked dressing under an occlusive layer, intravenous antibiotics as soon as possible (preferably within 1 hour of injury), photographs, and wound excision immediately if highly contaminated, within 12 hours for high-energy injuries and within 24 hours otherwise, with fixation and cover by a combined orthoplastic team; diagnose vascular injury on hard signs (no pulse, ongoing bleeding, expanding haematoma) and do not rely on capillary return or Doppler; explore immediately if hard signs persist after realignment; watch for compartment syndrome for 48 hours after tibial fracture or fixation; document neurovascular status in both limbs.", source: "nice-ng37", locator: "Recommendations 1.1.7-1.1.12, 1.2.1-1.2.33, 1.3.3-1.3.7", review: "unreviewed" },
    { id: "MSK-DISL-020", text: "Neurovascular examination before and after reduction; two-view X-ray before reduction unless the limb is threatened, and after; prompt reduction under analgesia and sedation or anaesthesia; urgent reduction of native hip dislocation; immobilisation and physiotherapy; open reduction when irreducible or open; ABPI and CT angiography after knee dislocation with vascular input; MRI and surgical stabilisation for recurrent instability; review of dislocated hip replacement. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
