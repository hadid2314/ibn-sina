import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Diabetic neuropathy, including the diabetic foot. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const diabeticNeuropathy: TopicPage = {
  slug: "diabetic-neuropathy",
  vignette: {
    text:
      "A 62-year-old man with type 2 diabetes for 16 years complains of burning pain in both feet that is worst in bed, when even the weight of the duvet is unpleasant. By day his feet feel numb, as if he were walking on cotton wool. He recently found a blister on his right heel after a long walk in new shoes and has no idea when it formed. On examination ankle reflexes are absent, vibration sense is lost to the ankles, and he cannot feel a 10 g monofilament at several sites on either sole. Foot pulses are present.",
    question: "How can the same feet be both painful and numb, and why is the painless blister the more worrying finding?",
    reveal:
      "Diabetic peripheral neuropathy. The longest nerve fibres are damaged first, so loss starts in the toes and spreads upwards in a stocking pattern. Damaged small fibres fire spontaneously, producing burning pain, while they no longer signal real injury. Loss of protective sensation means that rubbing shoes, foreign bodies and burns go unnoticed, and the resulting ulcer is the usual first step towards infection and amputation. He needs neuropathic pain treatment, foot protection with podiatry and suitable footwear, daily self-inspection and attention to glucose and vascular risk.",
  },
  summary: {
    beginner:
      "High blood sugar over many years damages nerves, starting with the longest ones, which reach the toes. The feet may tingle, burn or go numb. Numbness is the dangerous part: a person can injure a foot without feeling it, and the wound can become a deep ulcer. Nerves controlling the stomach, bladder, blood pressure and erections can also be affected. Checking the feet every day and at every annual review prevents most serious harm.",
    student:
      "Diabetic neuropathy is nerve damage caused by diabetes. The commonest form is a distal symmetrical sensorimotor polyneuropathy: length-dependent glove-and-stocking sensory loss, absent ankle reflexes and, in some, neuropathic pain worse at night. Autonomic neuropathy causes postural hypotension, gastroparesis, diarrhoea, neurogenic bladder, erectile dysfunction, abnormal sweating and loss of hypoglycaemia warning. Focal forms include cranial mononeuropathies (classically a pupil-sparing third nerve palsy), entrapments such as carpal tunnel syndrome, and proximal amyotrophy. Loss of protective sensation, with deformity and peripheral arterial disease, underlies foot ulceration and Charcot arthropathy. Screen feet yearly with a 10 g monofilament and pulses. Painful neuropathy: amitriptyline, duloxetine, gabapentin or pregabalin. Active foot problems need urgent multidisciplinary foot care.",
    advanced:
      "Diagnosis is by exclusion: vitamin B12 deficiency (including from long-term metformin), alcohol, hypothyroidism, renal failure, paraproteinaemia, drugs and inherited neuropathies must be considered. Small-fibre disease can cause severe pain with normal reflexes and nerve conduction studies. Rapid improvement in glycaemia can precipitate an acute painful neuropathy. Intensive glucose control prevents neuropathy convincingly in type 1 diabetes and less so in type 2, where other components of the metabolic syndrome contribute. Cardiac autonomic neuropathy is associated with silent ischaemia and increased mortality.",
  },
  normal: {
    beginner:
      "Nerves carry messages between the body and the spinal cord. Thin nerve fibres carry pain and temperature; thicker ones carry touch, vibration and position sense and work the muscles. Another set runs the body automatically: heart rate, blood pressure, gut and bladder.",
    student:
      "Small unmyelinated C and thinly myelinated A-delta fibres carry pain and temperature and autonomic signals. Large myelinated fibres carry vibration, proprioception and motor output. Axons depend on transport along their whole length and on a microvascular supply, the vasa nervorum.",
    advanced: "Nerve takes up glucose without insulin, so intracellular glucose follows the plasma level. The longest axons have the greatest metabolic demand and the least reserve.",
  },
  keyPoints: [
    "Length-dependent: symptoms start in the toes; hands are involved only when leg symptoms reach about the knee.",
    "Loss of protective sensation, tested with a 10 g monofilament, predicts ulceration.",
    "A hot, red, swollen foot in someone with neuropathy is Charcot arthropathy or infection until proven otherwise: urgent referral.",
    "Check vitamin B12, thyroid function and alcohol history before blaming diabetes.",
    "Neuropathic pain: amitriptyline, duloxetine, gabapentin or pregabalin; ordinary analgesics do little.",
    "Autonomic neuropathy: postural hypotension, gastroparesis, erectile dysfunction, hypoglycaemia unawareness.",
  ],
  mechanism: [
    {
      id: "glucose",
      kind: "trigger",
      label: "Long-standing hyperglycaemia and vascular risk factors",
      why: {
        beginner: "Many years of high sugar, together with high blood pressure, cholesterol and smoking.",
        student: "Risk rises with duration and degree of hyperglycaemia, and with hypertension, dyslipidaemia, obesity, smoking and height.",
      },
      claims: ["EN-DNP-010"],
    },
    {
      id: "injury",
      kind: "process",
      label: "Metabolic and microvascular nerve injury",
      from: [{ id: "glucose", verb: "causes", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Extra sugar inside nerve cells upsets their chemistry, and the tiny blood vessels feeding the nerves become diseased.",
        student: "Proposed pathways include polyol (sorbitol) accumulation, advanced glycation end products, oxidative stress and ischaemia from disease of the vasa nervorum. Their relative importance is not settled.",
      },
      claims: ["EN-DNP-010"],
    },
    {
      id: "axon",
      kind: "process",
      label: "Length-dependent axonal loss",
      from: [{ id: "injury", verb: "affects the longest fibres first, producing", type: "causes" }],
      predict: "If the longest nerve fibres fail first, where on the body will symptoms begin, and when will the hands become involved?",
      why: {
        beginner: "The longest nerves, which run to the toes, are the hardest to maintain and so fail first.",
        student: "Distal axonal degeneration gives a symmetrical stocking distribution; fingertips are affected when leg involvement has ascended to around the knee, because those fibres are then of similar length.",
      },
      claims: ["EN-DNP-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Burning pain, tingling and allodynia, worse at night",
      from: [{ id: "axon", verb: "in small fibres causes", type: "causes" }],
      why: "Damaged small fibres discharge spontaneously and central pain pathways become sensitised: burning, shooting or electric pain, and pain from light touch.",
      claims: ["EN-DNP-010"],
    },
    {
      id: "numb",
      kind: "sign",
      label: "Loss of protective sensation; absent ankle reflexes",
      from: [{ id: "axon", verb: "causes", type: "causes" }],
      why: {
        beginner: "The feet stop feeling pressure, pain and heat, so injuries go unnoticed.",
        student: "Reduced pinprick, temperature, vibration and monofilament sensation; absent ankle jerks; in advanced disease, sensory ataxia and wasting of the small muscles of the foot with clawed toes.",
      },
      claims: ["EN-DNP-010"],
    },
    {
      id: "test",
      kind: "lab",
      label: "Insensate to 10 g monofilament; abnormal nerve conduction",
      from: [{ id: "numb", verb: "is shown by", type: "reveals" }],
      why: "Failure to feel a 10 g monofilament identifies a foot at risk. Nerve conduction studies show reduced sensory amplitudes in an axonal pattern but are needed only when the picture is atypical.",
      claims: ["EN-DNP-010"],
    },
    {
      id: "ulcer",
      kind: "complication",
      label: "Foot ulcer, infection and amputation",
      from: [{ id: "numb", verb: "with deformity, dry skin and poor blood supply leads to", type: "causes" }],
      why: {
        beginner: "Unfelt rubbing or injury breaks the skin. With poor circulation and high sugar, wounds heal slowly and infection can spread to bone.",
        student: "Motor neuropathy alters foot shape and raises plantar pressures; autonomic neuropathy dries and cracks the skin; callus forms and breaks down. Peripheral arterial disease impairs healing. Osteomyelitis and amputation may follow.",
      },
      claims: ["EN-DNP-010"],
    },
    {
      id: "charcot",
      kind: "complication",
      label: "Charcot arthropathy",
      from: [{ id: "numb", verb: "with repeated unfelt trauma causes", type: "risk" }],
      why: "Bone and joint destruction in an insensate foot: acutely hot, red and swollen with little pain, later collapsing into a deformed rocker-bottom shape.",
      claims: ["EN-DNP-010"],
    },
    {
      id: "autonomic",
      kind: "symptom",
      label: "Autonomic failure: postural dizziness, gastroparesis, erectile dysfunction",
      from: [{ id: "injury", verb: "in autonomic fibres causes", type: "causes" }],
      why: {
        beginner: "The automatic nerves fail: blood pressure drops on standing, the stomach empties slowly, and erections and bladder control are affected.",
        student: "Postural hypotension and resting tachycardia; early satiety, vomiting and erratic glucose from gastroparesis; nocturnal diarrhoea; urinary retention; erectile dysfunction; gustatory sweating; loss of adrenergic warning of hypoglycaemia.",
      },
      claims: ["EN-DNP-010"],
    },
  ],
  mindMap: [
    { label: "Patterns", items: ["Distal symmetrical polyneuropathy", "Autonomic neuropathy", "Cranial mononeuropathy", "Entrapment neuropathy", "Proximal amyotrophy", "Acute painful neuropathy"] },
    { label: "Autonomic features", items: ["Postural hypotension", "Gastroparesis", "Nocturnal diarrhoea", "Neurogenic bladder", "Erectile dysfunction", "Gustatory sweating", "Hypoglycaemia unawareness"] },
    { label: "Foot at risk", items: ["Loss of sensation", "Deformity", "Callus", "Absent pulses", "Previous ulcer", "Poor footwear"] },
    { label: "Other causes to exclude", items: ["Vitamin B12 deficiency", "Alcohol", "Hypothyroidism", "Kidney failure", "Paraprotein", "Drugs"] },
    { label: "Pain treatment", items: ["Amitriptyline", "Duloxetine", "Gabapentin", "Pregabalin", "Topical capsaicin"] },
  ],
  presentation: {
    symptoms: [
      { text: "Numbness or tingling in the toes and feet, spreading upwards", node: "numb", presents: ["altered-sensation-numbness-and-tingling"], claims: ["EN-DNP-010"] },
      { text: "Burning or shooting pain in the feet, worse at night", node: "pain", presents: ["pain-management-acute-and-chronic"] },
      { text: "Unsteadiness, especially in the dark", node: "numb", presents: ["unsteadiness", "falls"] },
      { text: "Dizziness on standing", node: "autonomic", presents: ["dizziness"] },
      { text: "Fullness after small meals, vomiting undigested food", node: "autonomic", presents: ["vomiting"] },
      { text: "Erectile dysfunction", node: "autonomic", presents: ["sexual-dysfunction"] },
      { text: "A wound on the foot that was not felt", node: "ulcer", presents: ["skin-ulcer-s"] },
    ],
    signs: [
      { text: "Stocking loss of pinprick, vibration and monofilament sensation; absent ankle jerks", node: "numb" },
      { text: "Clawed toes, callus, dry cracked skin", node: "ulcer" },
      { text: "Punched-out ulcer over a pressure point such as a metatarsal head", node: "ulcer" },
      { text: "Hot, swollen, red foot with little pain", node: "charcot", presents: ["swollen-limb-s"] },
      { text: "Postural drop in blood pressure", node: "autonomic", presents: ["low-blood-pressure"] },
    ],
    labs: [
      { text: "Raised HbA1c", node: "glucose" },
      { text: "Normal vitamin B12 and thyroid function, excluding other causes", node: "test" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Annual foot examination: 10 g monofilament, foot pulses, skin, deformity and footwear",
        shows: {
          beginner: "A thin nylon thread is pressed on the sole. Not feeling it means the foot has lost its warning system.",
          student: "Stratifies the foot as low, moderate or high risk or as having an active problem, which determines how often the foot protection service reviews the patient.",
        },
        node: "test",
        claims: ["EN-DNP-002"],
      },
      { test: "Vitamin B12, thyroid function, renal function, full blood count, HbA1c; alcohol and drug history", shows: "Other treatable causes of neuropathy; B12 deficiency is associated with long-term metformin.", node: "test", claims: ["EN-DNP-020"] },
    ],
    confirmatory: [
      { test: "Lying and standing blood pressure; ECG", shows: "Postural hypotension and resting tachycardia suggest autonomic neuropathy.", node: "autonomic", claims: ["EN-DNP-020"] },
      { test: "Ankle brachial pressure index or toe pressures where pulses are weak", shows: "Peripheral arterial disease, which changes ulcer management; arterial calcification can falsely raise the ankle index in diabetes.", node: "ulcer", claims: ["EN-DNP-020"] },
    ],
    definitive: [
      { test: "Nerve conduction studies and neurology referral when features are atypical", shows: "Indicated for asymmetry, predominantly motor signs, rapid progression or arms affected before legs, to look for another diagnosis.", node: "axon", claims: ["EN-DNP-020"] },
      { test: "Foot X-ray or MRI for suspected Charcot arthropathy or osteomyelitis; gastric emptying study for suspected gastroparesis after excluding obstruction", shows: "Bone destruction or infection; delayed gastric emptying.", node: "charcot", claims: ["EN-DNP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Active foot problem (ulcer, spreading infection, suspected Charcot foot, gangrene): refer within 1 working day to the multidisciplinary foot care or foot protection service; refer immediately to acute services if limb- or life-threatening", claims: ["EN-DNP-002"] },
      { action: "Suspected acute Charcot foot: non-weight-bearing until assessed by the specialist team", claims: ["EN-DNP-002", "EN-DNP-020"] },
    ],
    firstLine: [
      { action: "Foot care education: daily inspection, well-fitting footwear, never walking barefoot, checking bath water temperature, prompt reporting of any break in the skin", claims: ["EN-DNP-002", "EN-DNP-020"] },
      { action: "Neuropathic pain: offer amitriptyline, duloxetine, gabapentin or pregabalin; if one fails or is not tolerated, switch to another", detail: "Explain that these are used for nerve pain and take time to work. Review for adverse effects, particularly sedation, dizziness and falls in older people.", claims: ["EN-DNP-001"] },
      { action: "Address glucose, blood pressure, lipids, smoking and alcohol; replace vitamin B12 if deficient", claims: ["EN-DNP-020"] },
    ],
    definitive: [
      { action: "Foot protection service for moderate- and high-risk feet (seen within 6 to 8 weeks if moderate, 2 to 4 weeks if high risk): podiatry, callus debridement, pressure-relieving insoles and footwear", claims: ["EN-DNP-002", "EN-DNP-020"] },
      { action: "Foot ulcer: offloading, debridement, wound care, antibiotics for infection, and vascular assessment with revascularisation where needed", claims: ["EN-DNP-002", "EN-DNP-020"] },
      { action: "Autonomic symptoms: review medicines and give postural advice for hypotension; small, frequent, low-fat meals and a short-term prokinetic for gastroparesis; phosphodiesterase-5 inhibitor for erectile dysfunction if not contraindicated", claims: ["EN-DNP-020"] },
    ],
    escalation: [
      { action: "Pain not controlled or severe: refer to the pain service or diabetes team; topical capsaicin for localised pain; tramadol only as short-term rescue", claims: ["EN-DNP-001", "EN-DNP-020"] },
      { action: "Refer to neurology if the pattern is atypical for diabetic neuropathy", claims: ["EN-DNP-020"] },
    ],
  },
  reasoning: [
    { answer: "Small fibres carry pain, temperature and autonomic signals; large fibres carry vibration, position and motor output; all depend on axonal transport and a microvascular supply." },
    { answer: "Chronic hyperglycaemia and vascular risk factors injure axons and their blood supply, and the longest fibres fail first." },
    { answer: "Positive symptoms from misfiring fibres (pain), negative symptoms from lost fibres (numbness), and failure of automatic functions." },
    { answer: "Symmetrical numbness, tingling or burning starting in the toes, worse at night, with absent ankle jerks; or a painless foot wound." },
    { answer: "Vitamin B12 deficiency, alcohol, hypothyroidism, uraemia, paraproteinaemia, drugs, spinal stenosis and peripheral arterial disease." },
    { answer: "A foot ulcer, spreading infection, a hot swollen foot, critical ischaemia; or rapid, asymmetric or motor-predominant neuropathy suggesting another cause." },
    { answer: "Nerve damage cannot be reversed, so prevent the consequences: protect the insensate foot, treat pain with neuropathic agents and control glucose and vascular risk." },
    { answer: "Absent pulses add ischaemia and a vascular referral; a hot swollen foot demands immobilisation; atypical features redirect to neurology." },
  ],
  twist: {
    change: "The same man returns three months later with a warm, swollen, red left midfoot. It is only mildly uncomfortable, he has no fever, the skin is intact and inflammatory markers are barely raised.",
    consequence: "This is acute Charcot arthropathy until proven otherwise, not cellulitis or gout. Continued walking on it destroys the joints. He needs immediate non-weight-bearing, urgent referral to the multidisciplinary foot service, imaging and immobilisation in a cast.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why diabetic polyneuropathy produces a glove-and-stocking distribution, with the feet affected years before the hands.",
      prompt: "Which fibres are the most vulnerable, and why?",
      keyPoints: ["Injury is metabolic and microvascular, affecting all nerves", "The longest axons are most vulnerable", "Degeneration starts at the distal end", "Toes first, ascending symmetrically", "Hands affected when leg loss reaches about the knee"],
      model: "The injury is diffuse, but an axon's vulnerability rises with its length because the cell body must supply and maintain the whole fibre. The longest fibres, to the toes, degenerate first from their tips, so loss begins in the toes on both sides and ascends. The fingertips are reached only when the legs are affected to about knee level, when the surviving fibre lengths are similar.",
      rule: "Longest nerves fail first.",
    },
    q2: {
      kind: "recognition",
      stem: "A 60-year-old woman with diabetes has a painless ulcer under the first metatarsal head, surrounded by thick callus. The foot is warm with palpable pulses and dry skin.",
      prompt: "What type of ulcer is this and what caused it?",
      keyPoints: ["Painless", "Pressure point with callus", "Warm foot, pulses present", "Neuropathic ulcer", "Loss of protective sensation with high plantar pressure"],
      model: "A neuropathic ulcer. Loss of protective sensation and altered foot shape concentrate unfelt pressure under the metatarsal head; callus builds and breaks down. An ischaemic ulcer would be painful, at the toe tips or foot margins, in a cold, pulseless foot.",
      answerLabel: "Neuropathic ulcer",
      rule: "Painless, callused, warm and pulsatile: neuropathic. Painful, distal, cold and pulseless: ischaemic.",
    },
    q3: {
      kind: "investigation",
      stem: "A 70-year-old man with type 2 diabetes treated with metformin for 12 years has numb feet, a sore tongue and a macrocytic anaemia.",
      lead: "Which test is most likely to identify a treatable cause of his neuropathy?",
      options: [
        { text: "Serum vitamin B12", why: "Correct. Long-term metformin reduces B12 absorption; deficiency causes neuropathy, glossitis and macrocytosis." },
        { text: "Nerve conduction studies", why: "Would show a neuropathy but not its cause.", errorType: "application" },
        { text: "HbA1c", why: "Useful, but does not explain glossitis or macrocytosis.", errorType: "discrimination" },
        { text: "MRI of the lumbar spine", why: "Symmetrical distal loss with systemic clues is not a spinal pattern.", errorType: "reading" },
        { text: "Serum folate alone", why: "Folate deficiency causes macrocytosis but not this neuropathy.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Neuropathy in diabetes is not always diabetic. B12 deficiency is common, treatable and associated with metformin.",
      rule: "Neuropathy on metformin: check B12.",
    },
    q4: {
      kind: "management",
      stem: "A 55-year-old woman has confirmed painful diabetic neuropathy. Paracetamol and ibuprofen have not helped. She has no other medical problems.",
      lead: "Which is an appropriate first-line treatment?",
      options: [
        { text: "Duloxetine", why: "Correct. One of the first-line neuropathic agents, with amitriptyline, gabapentin and pregabalin." },
        { text: "Codeine", why: "Weak opioids are poorly effective for neuropathic pain and cause dependence.", errorType: "knowledge" },
        { text: "Naproxen", why: "Anti-inflammatory drugs do not treat neuropathic pain and carry renal risk in diabetes.", errorType: "mechanism" },
        { text: "Morphine", why: "Strong opioids are not started for this outside specialist care.", errorType: "sequencing" },
        { text: "Carbamazepine", why: "First line for trigeminal neuralgia, not painful diabetic neuropathy.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Neuropathic pain arises from abnormal nerve signalling and responds to drugs that modulate it. If the first choice fails, switch to another of the four.",
      rule: "Nerve pain needs nerve-pain medicines.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 66-year-old man with long-standing diabetes develops sudden double vision. His right eyelid droops and the eye points down and out. The pupils are equal and react normally. There is mild pain around the eye.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Microvascular third nerve palsy", why: "Correct. Ischaemia affects the central fibres and spares the superficial pupillary fibres." },
        { text: "Posterior communicating artery aneurysm", why: "Compression affects the outer pupillary fibres first, giving a dilated pupil.", errorType: "discrimination" },
        { text: "Sixth nerve palsy", why: "Would cause failure of abduction, without ptosis.", errorType: "knowledge" },
        { text: "Horner syndrome", why: "Causes partial ptosis with a small pupil and normal eye movements.", errorType: "discrimination" },
        { text: "Myasthenia gravis", why: "Fatigable and variable, usually without pain or a fixed down-and-out position.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Pupil-sparing third nerve palsy in diabetes is usually microvascular and recovers over weeks to months. Any pupil involvement, severe headache or failure to recover needs urgent imaging for an aneurysm.",
      rule: "Third nerve palsy: pupil spared, think medical; pupil blown, think surgical.",
    },
  },
  levels: {
    "Long-standing hyperglycaemia and vascular risk factors": { beginner: "Years of high sugar" },
    "Metabolic and microvascular nerve injury": { beginner: "Nerves and their tiny blood vessels are damaged" },
    "Length-dependent axonal loss": { beginner: "The longest nerves fail first" },
    "Burning pain, tingling and allodynia, worse at night": { beginner: "Burning, tingling feet at night" },
    "Loss of protective sensation; absent ankle reflexes": { beginner: "Numb feet that cannot feel injury" },
    "Insensate to 10 g monofilament; abnormal nerve conduction": { beginner: "Cannot feel the test thread" },
    "Foot ulcer, infection and amputation": { beginner: "Foot ulcers that can become infected" },
    "Charcot arthropathy": { beginner: "A hot, swollen foot whose bones collapse" },
    "Autonomic failure: postural dizziness, gastroparesis, erectile dysfunction": { beginner: "Dizzy on standing, slow stomach, erection problems" },
  },
  enquiry: {
    opening: "A nerve that has stopped carrying sensation would be expected to fall silent, yet many numb feet are intensely painful.",
    questions: [
      {
        question: "Why do only some people with diabetic neuropathy develop pain, when the nerve damage looks similar?",
        status: "unknown",
        answer: {
          beginner: "It is not fully understood. Damaged nerve endings can fire on their own, and the spinal cord and brain may turn the volume up. Why this happens in some people and not others is still being worked out.",
          student: "Proposed mechanisms include ectopic firing of injured small fibres with altered sodium channel expression, loss of inhibitory control and central sensitisation in the spinal cord and brain. The severity of sensory loss does not predict pain. Reported associations with female sex, obesity and glycaemic variability are inconsistent.",
          advanced: "Variants in genes encoding voltage-gated sodium channels have been found in a minority of people with painful neuropathy, and sensory phenotyping suggests distinct subgroups, some with preserved small-fibre function and hyperexcitability. Whether such phenotypes predict response to particular drugs is under study and not yet a basis for routine prescribing.",
        },
        discriminate: "Do sensory profiles or genetic variants predict which patients respond to sodium channel blockers as opposed to centrally acting agents?",
        limits: "Pain is subjective, studies are mostly cross-sectional, and current treatments give meaningful relief to only a proportion of patients.",
        claims: ["EN-DNP-010"],
      },
    ],
  },
  sources: [S.ng19, S.cg173, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-DNP-010", text: "Nerve fibre types and their functions; proposed metabolic and microvascular mechanisms of diabetic nerve injury; length-dependent axonal loss; positive and negative sensory symptoms; autonomic neuropathy; focal neuropathies including pupil-sparing third nerve palsy; pathogenesis of neuropathic ulcer and Charcot arthropathy; differential diagnosis including vitamin B12 deficiency with metformin; uncertainty about why neuropathy is painful in some. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-DNP-001", text: "NICE CG173 (adults, non-specialist settings): offer a choice of amitriptyline, duloxetine, gabapentin or pregabalin for neuropathic pain other than trigeminal neuralgia, switching to another of the four if ineffective or not tolerated; tramadol only as acute rescue; capsaicin cream for localised pain in people avoiding oral treatment; do not start cannabis extract, capsaicin patch, lacosamide, lamotrigine, levetiracetam and similar without specialist advice; offer carbamazepine first for trigeminal neuralgia (following MHRA pregnancy advice) and seek specialist advice or refer early if it fails, is not tolerated or is contraindicated; consider a pain or condition-specific service for severe or limiting pain; review early after starting and regularly.", source: "nice-cg173", locator: "Recommendations 1.1.1-1.1.14", review: "unreviewed" },
    { id: "EN-DNP-002", text: "NICE NG19: assess foot risk at diagnosis and at least annually, removing shoes and socks and checking for neuropathy with a 10 g monofilament, ischaemia, ulceration, callus, infection, deformity, gangrene and Charcot arthropathy; stratify as low, moderate or high risk (or active problem); refer moderate and high risk to the foot protection service (seen within 6 to 8 and 2 to 4 weeks); refer limb- or life-threatening problems immediately to acute services and all other active foot problems within 1 working day to the multidisciplinary foot care service; treat ulcers with offloading (non-removable casting for suitable plantar ulcers), infection and ischaemia control, debridement and dressings; do not use the Wagner classification.", source: "nice-ng19", locator: "Recommendations 1.2.1-1.2.2, 1.3.2-1.3.13, 1.4.1-1.4.4, 1.5.1-1.5.12", review: "unreviewed" },
    { id: "EN-DNP-020", text: "Blood tests to exclude other causes of neuropathy, postural blood pressure and ECG, vascular indices, nerve conduction studies, imaging for Charcot foot or osteomyelitis, glucose and risk factor control, autonomic neuropathy (postural hypotension, gastroparesis) and referral for atypical features. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
