import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Haemangioma, centred on infantile haemangioma. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management not yet checked against UK guidance.
 */
export const haemangioma: TopicPage = {
  slug: "haemangioma",
  vignette: {
    text:
      "A 10-week-old girl, born at 33 weeks, is brought by her parents with a bright red, raised, soft lump on her left upper eyelid. Her skin was clear at birth. A faint pink mark appeared at two weeks and has grown quickly over the past month; the lid now droops partly over the pupil. She feeds well and is otherwise thriving.",
    question: "Most marks like this are left alone. Why can this one not wait?",
    reveal:
      "Infantile haemangioma. This is a benign overgrowth of blood vessel lining cells that appears in the first weeks of life, grows fast for a few months and then slowly shrinks over years. Most need only reassurance. This one is covering the visual axis during the months when the brain is learning to see, so it threatens permanent loss of vision in that eye (amblyopia). She needs urgent referral, and the usual treatment is oral propranolol started under specialist supervision.",
  },
  summary: {
    beginner:
      "A haemangioma is a harmless collection of extra blood vessel cells, often called a strawberry mark. It is not there at birth, shows up in the first few weeks, grows quickly for some months and then slowly fades over several years without treatment. A few need medicine because of where they are (near the eye, mouth, nose or airway), because they are very large, or because the skin over them breaks down.",
    student:
      "Infantile haemangioma is the commonest tumour of infancy: a benign proliferation of endothelial cells. It is absent or only a faint precursor patch at birth, appears in the first weeks, proliferates rapidly in the first months, then plateaus and involutes over years. Risk factors: female sex, prematurity, low birth weight, multiple pregnancy. Superficial lesions are bright red and raised; deep lesions are bluish soft swellings; many are mixed. Diagnosis is clinical. Most need watchful waiting. Complications: ulceration (the commonest), threat to function (periocular lesions and amblyopia, airway lesions with stridor, lip lesions and feeding), disfigurement, and associations (five or more skin lesions with liver haemangiomas; large segmental facial lesions with PHACE syndrome; lumbosacral lesions with spinal dysraphism). Oral propranolol, started by a specialist, is first-line treatment when treatment is needed; topical timolol is an option for small superficial lesions.",
    advanced:
      "Infantile haemangiomas express the glucose transporter GLUT1, which separates them from congenital haemangiomas (fully formed at birth, GLUT1 negative) and from vascular malformations (present at birth, grow in proportion with the child, never involute). The simple grow-then-shrink model hides important detail: most growth is complete within the first few months, so the window for referral is short; deep lesions grow for longer; and involution is often incomplete, leaving telangiectasia, fibrofatty tissue or lax skin. Kasabach-Merritt phenomenon (consumptive thrombocytopenia) belongs to other vascular tumours, not to infantile haemangioma.",
  },
  normal: {
    beginner: "Blood vessels are lined by a single layer of flat cells. In a growing baby these cells multiply in a controlled way to build new vessels where they are needed, then stop.",
    student:
      "Endothelial cells form new vessels by vasculogenesis and angiogenesis under signals such as vascular endothelial growth factor (VEGF), driven largely by tissue oxygen need. Growth is balanced by inhibitors so that vessel density matches demand.",
    advanced: "Vascular anomalies are divided into tumours (endothelial proliferation, such as haemangioma) and malformations (structural errors of vessel formation with normal endothelial turnover); the distinction predicts behaviour.",
  },
  keyPoints: [
    "Not present at birth, appears in the first weeks, grows fast for a few months, then slowly involutes.",
    "Most need reassurance and monitoring only; serial photographs help.",
    "Refer urgently for lesions near the eye, in the beard area or airway, on the lip or nose, large facial or lumbosacral lesions, ulceration, or five or more lesions.",
    "Oral propranolol (specialist-initiated) is first line when treatment is needed; watch for hypoglycaemia, bradycardia, hypotension and wheeze.",
    "A flat red mark present at birth that grows with the child is a capillary malformation (port-wine stain), not a haemangioma.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Prematurity, low birth weight, female sex",
      uncertain: true,
      why: {
        beginner: "Strawberry marks are commoner in girls, in babies born early or small, and in twins. The exact reason they start is not known.",
        student: "Risk factors are female sex, prematurity, low birth weight and multiple gestation. Proposed origins include a response to local hypoxia and cells of placental type; none is proven.",
      },
      claims: ["SK-HAE-010"],
    },
    {
      id: "prolif",
      kind: "process",
      label: "Endothelial cells proliferate",
      from: [{ id: "risk", verb: "is associated with", type: "causes" }],
      why: {
        beginner: "The cells that line blood vessels multiply far more than needed and form a soft knot of tiny vessels.",
        student: "A clonal, benign proliferation of GLUT1-positive endothelial cells forms densely packed capillaries with high blood flow.",
      },
      claims: ["SK-HAE-010"],
    },
    {
      id: "mark",
      kind: "sign",
      label: "Red raised mark appears in the first weeks",
      from: [{ id: "prolif", verb: "becomes visible as", type: "causes" }],
      why: {
        beginner: "A pale or pink patch turns into a bright red, raised, strawberry-like lump. Deeper ones look like a bluish swelling.",
        student: "Superficial lesions are bright red, lobulated plaques; deep lesions are soft, warm, bluish swellings; mixed lesions show both. A precursor patch of pallor or telangiectasia may be seen at birth.",
      },
      claims: ["SK-HAE-010"],
    },
    {
      id: "growth",
      kind: "process",
      label: "Rapid growth in early infancy",
      from: [{ id: "prolif", verb: "drives", type: "causes" }],
      predict: "Growth is fastest in the first few months of life. What does that mean for how quickly a baby with a worrying lesion should be seen?",
      why: {
        beginner: "The mark grows faster than the baby for the first few months, then stops.",
        student: "The proliferative phase is most rapid in the first months and most growth is complete by around five months, so a high-risk lesion needs referral in weeks, not at a routine review months later.",
      },
      claims: ["SK-HAE-010"],
    },
    {
      id: "involute",
      kind: "process",
      label: "Slow involution over years",
      from: [{ id: "growth", verb: "is followed by", type: "causes" }],
      why: {
        beginner: "The mark turns paler and softer from the middle and gradually flattens through the early childhood years.",
        student: "Endothelial cells undergo apoptosis and are replaced by fibrofatty tissue; the colour dulls to grey from the centre. Involution takes years and may leave telangiectasia, lax skin or a fibrofatty residue.",
      },
      claims: ["SK-HAE-010"],
    },
    {
      id: "ulcer",
      kind: "complication",
      label: "Ulceration, pain and bleeding",
      from: [{ id: "growth", verb: "can outstrip the skin, causing", type: "risk" }],
      why: {
        beginner: "Fast-growing marks, especially on the lip or in the nappy area, can break down into a very sore ulcer that may bleed or become infected.",
        student: "The commonest complication, typical of rapidly proliferating lesions at sites of friction and moisture (lip, perineum, flexures). It causes pain, feeding difficulty, bleeding, infection and scarring.",
      },
      claims: ["SK-HAE-010"],
    },
    {
      id: "function",
      kind: "complication",
      label: "Threat to vision, airway or feeding",
      from: [{ id: "growth", verb: "at critical sites causes", type: "risk" }],
      why: {
        beginner: "A lump by the eye can block or distort sight, one in the airway can make breathing noisy and hard, and one on the lip can make feeding difficult.",
        student: "Periocular lesions cause amblyopia by occlusion, astigmatism or squint. Lesions in the beard distribution are associated with subglottic haemangioma, presenting with biphasic stridor in the first months. Nasal tip, lip and ear lesions distort cartilage.",
      },
      claims: ["SK-HAE-010"],
    },
    {
      id: "stridor",
      kind: "symptom",
      label: "Noisy breathing or poor feeding",
      from: [{ id: "function", verb: "shows as", type: "causes" }],
      why: {
        beginner: "A baby with an airway mark may have noisy breathing that gets worse with crying or colds.",
        student: "Progressive stridor or a croup-like illness in a young infant with facial haemangiomas needs urgent airway assessment.",
      },
      claims: ["SK-HAE-010"],
    },
    {
      id: "scan",
      kind: "lab",
      label: "Ultrasound: high-flow lesion; liver lesions if many",
      from: [{ id: "prolif", verb: "is shown on", type: "reveals" }],
      why: {
        beginner: "A scan is rarely needed. It can confirm a deep lump is a haemangioma, and check the liver if a baby has many marks.",
        student: "Doppler ultrasound shows a well-defined high-flow soft tissue mass when a deep lesion is uncertain. Five or more cutaneous lesions prompt liver ultrasound for hepatic haemangiomas, which can rarely cause high-output heart failure or hypothyroidism.",
      },
      claims: ["SK-HAE-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Female sex", "Prematurity", "Low birth weight", "Multiple pregnancy"] },
    { label: "Types", items: ["Superficial (strawberry)", "Deep (bluish swelling)", "Mixed", "Segmental"] },
    { label: "Natural history", items: ["Absent at birth", "Appears in first weeks", "Rapid growth", "Plateau", "Involution over years"] },
    { label: "High-risk features", items: ["Periocular", "Beard area or airway", "Lip, nose, ear", "Large facial segmental (PHACE)", "Lumbosacral", "Ulcerated", "Five or more"] },
    { label: "Treatment", items: ["Reassure and photograph", "Oral propranolol", "Topical timolol", "Wound care for ulcers", "Laser or surgery for residua"] },
    { label: "Look-alikes", items: ["Port-wine stain", "Salmon patch", "Congenital haemangioma", "Pyogenic granuloma", "Venous malformation"] },
  ],
  presentation: {
    symptoms: [
      { text: "Parents notice a red mark that was not there at birth and is growing", node: "mark", presents: ["skin-lesion", "worried-parent"], claims: ["SK-HAE-010"] },
      { text: "Crying with nappy changes or feeds from a sore, broken-down mark", node: "ulcer", presents: ["skin-ulcer-s", "crying-baby"] },
      { text: "Noisy breathing or feeding difficulty in a young infant", node: "stridor", presents: ["stridor", "infant-feeding-problems"] },
    ],
    signs: [
      { text: "Bright red, raised, lobulated plaque; or soft, warm, bluish compressible swelling", node: "mark" },
      { text: "Grey-white central pallor in an older lesion", node: "involute" },
      { text: "Eyelid lesion partly covering the pupil; squint", node: "function", presents: ["squint"] },
      { text: "Multiple lesions with an enlarged liver", node: "scan", presents: ["organomegaly"] },
    ],
    labs: [
      { text: "Usually none needed", node: "mark" },
      { text: "Liver ultrasound when there are five or more skin lesions", node: "scan" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis from the history of onset and growth, with measurement and photographs",
        shows: {
          beginner: "The story does the work: clear skin at birth, a mark in the first weeks, fast growth. Photos show how it changes.",
          student: "Absent at birth, appearing within weeks and proliferating is diagnostic. Record site, size, type and any high-risk feature; serial photographs document growth and involution.",
        },
        node: "mark",
        claims: ["SK-HAE-020"],
      },
    ],
    confirmatory: [
      { test: "Doppler ultrasound of an uncertain deep lesion", shows: "A well-defined, high-flow soft tissue mass, separating a deep haemangioma from a malformation or other lump.", node: "scan", claims: ["SK-HAE-020"] },
      { test: "Liver ultrasound for five or more cutaneous lesions", shows: "Hepatic haemangiomas; if present, assess for heart failure and check thyroid function.", node: "scan", claims: ["SK-HAE-020"] },
    ],
    definitive: [
      { test: "Specialist assessment directed by site: ophthalmology review, airway endoscopy, MRI of head and neck or spine, echocardiography", shows: "Amblyopia risk for periocular lesions; subglottic lesions; PHACE associations for large segmental facial lesions; spinal dysraphism under lumbosacral lesions.", node: "function", claims: ["SK-HAE-020"] },
      { test: "Biopsy (rarely, when the diagnosis is in doubt)", shows: "GLUT1-positive endothelial proliferation.", node: "prolif", claims: ["SK-HAE-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stridor or breathing difficulty in an infant with haemangiomas: urgent hospital airway assessment", claims: ["SK-HAE-020"] },
      { action: "Bleeding: firm direct pressure; ulceration: non-adherent dressings, barrier protection, analgesia and treatment of infection", claims: ["SK-HAE-020"] },
    ],
    firstLine: [
      { action: "Uncomplicated lesions: explain the natural history, reassure, photograph and review during the growth phase", claims: ["SK-HAE-020"] },
      { action: "Early referral (during the first weeks to months) for high-risk lesions: periocular, airway or beard area, lip, nose, large facial, lumbosacral, ulcerated, or five or more", claims: ["SK-HAE-020"] },
    ],
    definitive: [
      { action: "Oral propranolol, started and monitored by a specialist after cardiovascular assessment; give with feeds and pause during poor feeding or illness because of hypoglycaemia", claims: ["SK-HAE-020"] },
      { action: "Topical timolol for small, thin superficial lesions under specialist advice", claims: ["SK-HAE-020"] },
    ],
    escalation: [
      { action: "Lesions not responding or with residual deformity: other specialist options, pulsed dye laser for ulceration or residual telangiectasia, and surgery for fibrofatty residue or redundant skin", claims: ["SK-HAE-020"] },
    ],
  },
  reasoning: [
    { answer: "Endothelial cells build new vessels in proportion to tissue need and then stop dividing." },
    { answer: "A benign clone of endothelial cells proliferates after birth, forming a high-flow knot of capillaries." },
    { answer: "Rapid growth can ulcerate the skin or obstruct the eye, airway or mouth; later the lesion involutes, sometimes leaving residual skin change." },
    { answer: "A red or bluish lump that was absent at birth, appeared in the first weeks and grew quickly, in an otherwise well infant." },
    { answer: "Capillary malformation (port-wine stain), salmon patch, congenital haemangioma, venous or lymphatic malformation, pyogenic granuloma." },
    { answer: "Stridor, a lesion covering the eye, large facial segmental or lumbosacral lesions, ulceration, five or more lesions, or signs of heart failure." },
    { answer: "Leave uncomplicated lesions to involute; treat with oral propranolol when function, life or appearance is threatened, and start during the growth phase." },
    { answer: "Site, size, number and ulceration decide treatment and investigation; a lesion fully formed at birth or growing only with the child is a different diagnosis." },
  ],
  twist: {
    change: "The red mark on a baby's eyelid and cheek was present and flat at birth, has not thickened, and has grown only in proportion with her face.",
    consequence: "This is a capillary malformation (port-wine stain), not a haemangioma. It will not involute and propranolol does not help. On the forehead and eyelid it raises the possibility of Sturge-Weber syndrome, so she needs ophthalmology and neurology assessment, and laser is the treatment for the skin.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain the natural history of an infantile haemangioma and why timing of referral matters.",
      prompt: "What are the phases, and when is most growth finished?",
      keyPoints: ["Benign endothelial proliferation appearing after birth", "Rapid proliferative phase in the first months", "Plateau then involution over years", "Damage is done during early growth, so high-risk lesions need early referral"],
      model: "An infantile haemangioma is a benign proliferation of endothelial cells. It is absent or faint at birth, appears within weeks and grows rapidly in the first months, with most growth complete by around five months. It then plateaus and involutes over several years as vessels are replaced by fibrofatty tissue. Because ulceration, distortion and visual or airway obstruction arise during the early growth phase, lesions at high-risk sites must be referred within weeks so that treatment can limit growth.",
      rule: "Appears after birth, grows fast, fades slowly; refer early if risky.",
    },
    q2: {
      kind: "recognition",
      stem: "An eight-week-old baby with several red raised marks across the chin, jawline and lower lip develops noisy breathing on both inspiration and expiration.",
      prompt: "What must be excluded?",
      keyPoints: ["Beard distribution", "Biphasic stridor in early infancy", "Subglottic haemangioma", "Urgent airway assessment"],
      model: "A subglottic (airway) haemangioma. Haemangiomas in the beard area are associated with airway lesions, and stridor in this setting needs urgent airway assessment rather than treatment as croup.",
      answerLabel: "Airway haemangioma",
      rule: "Beard-area marks plus stridor: look in the airway.",
    },
    q3: {
      kind: "management",
      stem: "A four-month-old boy has a 1.5 cm bright red raised lesion on his back that appeared at three weeks of age. It is not ulcerated and he is well. His parents ask for it to be removed.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Explain that it will shrink over years, take photographs and review", why: "Correct. A small uncomplicated lesion at a low-risk site needs watchful waiting only." },
        { text: "Start oral propranolol in primary care", why: "Propranolol is for complicated lesions and is started by a specialist.", errorType: "application" },
        { text: "Refer for surgical excision", why: "Surgery leaves a scar worse than the usual outcome of involution.", errorType: "sequencing" },
        { text: "Urgent MRI of the spine", why: "That is for midline lumbosacral lesions, not a small lesion on the upper back.", errorType: "discrimination" },
        { text: "Potent topical corticosteroid twice daily", why: "Not standard treatment and risks skin atrophy in an infant.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Most infantile haemangiomas involute without treatment; management is explanation and monitoring.",
      rule: "Small, low-risk site, intact skin: leave it alone.",
    },
    q4: {
      kind: "management",
      stem: "A three-month-old girl has been started on oral propranolol by the paediatric dermatology team for a large facial haemangioma. She has gastroenteritis and has fed poorly for a day. Her mother asks about the medicine.",
      lead: "What is the most appropriate advice?",
      safetyCritical: true,
      options: [
        { text: "Withhold propranolol until she is feeding normally, because of the risk of hypoglycaemia", why: "Correct. Propranolol blunts the response to low glucose, and a fasting infant has little reserve." },
        { text: "Continue the usual dose so the lesion does not rebound", why: "Continuing while not feeding risks hypoglycaemia; a short pause is safe.", errorType: "application" },
        { text: "Give a double dose once she is feeding to catch up", why: "Doubling risks bradycardia and hypotension.", errorType: "knowledge" },
        { text: "Give it on an empty stomach to improve absorption", why: "It is given with feeds to reduce the risk of hypoglycaemia.", errorType: "mechanism" },
        { text: "Stop it permanently and arrange surgery", why: "A temporary pause is all that is needed.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "The main risks of propranolol in infants are hypoglycaemia, bradycardia, hypotension and bronchospasm; parents are taught to give it with feeds and to pause it in illness with poor intake.",
      rule: "No feeds, no propranolol.",
    },
    q5: {
      kind: "discrimination",
      stem: "A newborn has a flat, well-defined, dark pink patch over one side of the forehead and upper eyelid. At six months it is unchanged in texture and has grown in proportion with her face.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Capillary malformation (port-wine stain)", why: "Correct. Present at birth, flat, grows with the child and does not involute." },
        { text: "Infantile haemangioma", why: "Would be absent or faint at birth, then thicken and grow rapidly.", errorType: "discrimination" },
        { text: "Salmon patch", why: "Midline (glabella, eyelids, nape), paler and fades in infancy.", errorType: "discrimination" },
        { text: "Congenital melanocytic naevus", why: "Brown and pigmented, not vascular.", errorType: "reading" },
        { text: "Pyogenic granuloma", why: "An acquired, friable, bleeding papule in an older child.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Timing and behaviour separate vascular tumours from malformations.",
      rule: "Present at birth and grows with the child: malformation, not haemangioma.",
    },
  },
  levels: {
    "Prematurity, low birth weight, female sex": { beginner: "Commoner in girls and babies born early or small" },
    "Endothelial cells proliferate": { beginner: "Blood vessel lining cells multiply too much" },
    "Red raised mark appears in the first weeks": { beginner: "A strawberry mark appears after birth" },
    "Rapid growth in early infancy": { beginner: "It grows fast for a few months" },
    "Slow involution over years": { beginner: "It slowly fades over years" },
    "Ulceration, pain and bleeding": { beginner: "The skin over it can break down" },
    "Threat to vision, airway or feeding": { beginner: "It can get in the way of seeing, breathing or feeding" },
    "Noisy breathing or poor feeding": { beginner: "Noisy breathing or trouble feeding" },
    "Ultrasound: high-flow lesion; liver lesions if many": { beginner: "A scan can confirm it and check the liver" },
  },
  enquiry: {
    opening: "A heart medicine turned out to shrink strawberry marks, and the reason is still being worked out.",
    questions: [
      {
        question: "How does a beta-blocker shrink a tumour of blood vessel cells?",
        status: "emerging",
        answer: {
          beginner: "Propranolol narrows the tiny vessels in the mark, which is why it goes paler and softer within days. It also seems to slow the growth of the cells and help them die off, but exactly how is not fully known.",
          student: "Three effects are proposed: early vasoconstriction (rapid colour change and softening), reduced signalling by growth factors such as VEGF (halting proliferation), and promotion of endothelial apoptosis (hastening involution). The relative importance of each is not settled.",
          advanced: "The effect was found by clinical observation rather than predicted from mechanism. Later laboratory work suggests that part of the action may not depend on beta-adrenoceptor blockade at all, which would explain why other beta-blockers are not all equally effective; this remains under investigation.",
        },
        discriminate: "If the effect is independent of beta-blockade, a form of the molecule without beta-blocking activity should still shrink lesions without causing bradycardia or hypoglycaemia.",
        limits: "Mechanistic data come mainly from cell and animal models; how well these represent a proliferating haemangioma in an infant is uncertain.",
        claims: ["SK-HAE-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-HAE-010", text: "Infantile haemangioma as a benign GLUT1-positive endothelial proliferation; risk factors; natural history of appearance after birth, early rapid proliferation with most growth by around five months, and involution over years; superficial, deep and mixed types; complications (ulceration, amblyopia, airway lesions with beard distribution, feeding, disfigurement); associations (five or more lesions and hepatic haemangiomas, PHACE syndrome, lumbosacral lesions and spinal dysraphism); distinction from congenital haemangioma and vascular malformations; proposed mechanisms of propranolol. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-HAE-020", text: "Clinical diagnosis with photographs; ultrasound for uncertain deep lesions; liver ultrasound for five or more lesions; site-directed specialist assessment; watchful waiting for uncomplicated lesions; early referral of high-risk lesions; specialist-initiated oral propranolol given with feeds and paused during poor intake, with monitoring for hypoglycaemia, bradycardia, hypotension and bronchospasm; topical timolol for small superficial lesions; wound care for ulceration; laser and surgery for selected cases. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
