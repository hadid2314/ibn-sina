import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Aortic aneurysm, centred on abdominal aortic aneurysm: screening, surveillance, elective repair and rupture.
 * Teaching draft, not clinically reviewed. No guideline was read for this page; management is flagged unchecked.
 * Aortic dissection has its own page.
 */
export const aorticAneurysm: TopicPage = {
  slug: "aortic-aneurysm",
  vignette: {
    text:
      "A 74-year-old man who smokes and takes tablets for high blood pressure collapses at home after a sudden severe pain in his back and left flank. He is pale, sweaty and confused, with a pulse of 118 and a blood pressure of 84/50 mmHg. His abdomen is tender and there is a wide, pulsing swelling above the umbilicus.",
    question: "Why should his blood pressure not be driven back to normal with fluid before he reaches theatre?",
    reveal:
      "Ruptured abdominal aortic aneurysm. The weakened aortic wall has given way and bleeding is, for now, held in the retroperitoneum by clot and surrounding tissue. Pushing the pressure up can dislodge that clot and turn a contained leak into free bleeding. Give only enough fluid or blood to keep him conscious, call the vascular team at once and move him to emergency repair.",
  },
  summary: {
    beginner:
      "The aorta is the body's main artery. With age, smoking and high blood pressure its wall can weaken and balloon out in the abdomen. It usually causes no symptoms while it slowly grows. If it bursts there is sudden severe tummy or back pain and collapse, and most people die without immediate surgery. Men are offered a scan at 65 to find it early.",
    student:
      "An abdominal aortic aneurysm (AAA) is a permanent dilatation of the abdominal aorta to 3.0 cm or more, usually below the renal arteries. Most are symptomless and found by screening or by chance. In England men are invited for a single ultrasound scan in the year they turn 65: 3.0 to 4.4 cm is rescanned yearly, 4.5 to 5.4 cm every 3 months, and 5.5 cm or more is referred to a vascular surgeon. Consider repair, open or endovascular (EVAR), at 5.5 cm or more, if symptomatic or if growing fast. Rupture gives abdominal or back pain, hypotension and a pulsatile mass: restrict fluids (permissive hypotension), and arrange immediate vascular surgery.",
    advanced:
      "Aneurysm formation is a degenerative, inflammatory process of the media with loss of elastin and smooth muscle and excess protease activity, distinct from simple occlusive atherosclerosis although it shares risk factors. Wall tension rises with radius, so growth accelerates. Diameter is an imperfect guide to rupture: women rupture at smaller diameters, and screening them is not routine. Thoracic aneurysms are more often linked to inherited connective tissue disorders and bicuspid aortic valve.",
  },
  normal: {
    beginner: "The aorta carries blood from the heart down through the chest and abdomen. Its elastic wall stretches with each beat and springs back.",
    student:
      "Elastin in the media lets the aorta absorb the pressure pulse and collagen in the outer wall gives it tensile strength. The normal infrarenal aorta is about 2 cm across.",
    advanced: "The infrarenal aorta has fewer elastic lamellae and little vasa vasorum supply for its thickness, which may explain why it is the usual site.",
  },
  keyPoints: [
    "AAA is an abdominal aorta of 3.0 cm or more; most cause no symptoms.",
    "Men are screened once by ultrasound at 65; smoking is the strongest modifiable risk factor.",
    "Surveillance: 3.0 to 4.4 cm yearly, 4.5 to 5.4 cm every 3 months, 5.5 cm or more referred for repair.",
    "Abdominal or back pain with collapse in an older person is a ruptured aneurysm until proven otherwise.",
    "In rupture, give only enough fluid to maintain consciousness and get to theatre.",
    "Loin-to-groin pain in an older man: think aneurysm before renal colic.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Smoking, male sex, age, hypertension, family history",
      why: {
        beginner: "These wear out the wall of the aorta over many years. Smoking is the biggest one that can be changed.",
        student: "Smoking is the strongest modifiable factor; risk rises with age, male sex and an affected first-degree relative. Connective tissue disorders matter more in the thoracic aorta.",
      },
      claims: ["CV-AAA-010"],
    },
    {
      id: "wall",
      kind: "process",
      label: "Degeneration of the aortic media",
      from: [{ id: "risk", verb: "drive", type: "causes" }],
      why: {
        beginner: "The stretchy fibres in the wall break down and the wall becomes thin and weak.",
        student: "Inflammation and protease activity destroy elastin and smooth muscle; the load shifts to collagen, which eventually fails.",
      },
      claims: ["CV-AAA-010"],
    },
    {
      id: "dilate",
      kind: "process",
      label: "Aorta dilates and wall tension rises",
      from: [{ id: "wall", verb: "lets the vessel stretch, so", type: "causes" }],
      predict: "As the aorta gets wider, does the force stretching its wall rise or fall?",
      why: {
        beginner: "A wider tube has more force pulling on its wall, so the bigger it gets the faster it grows.",
        student: "By the law of Laplace wall tension is proportional to pressure and radius, so dilatation raises tension and promotes further dilatation.",
      },
      claims: ["CV-AAA-010"],
    },
    {
      id: "silent",
      kind: "sign",
      label: "Symptomless expansile abdominal mass",
      from: [{ id: "dilate", verb: "may be felt as", type: "reveals" }],
      why: {
        beginner: "Most people feel nothing. A doctor may feel a swelling that pushes the hands apart with each beat.",
        student: "An expansile, not merely transmitted, pulsation above the umbilicus. Palpation is insensitive, especially in obesity, so a normal examination does not exclude it.",
      },
      claims: ["CV-AAA-010"],
    },
    {
      id: "scan",
      kind: "lab",
      label: "Ultrasound: aortic diameter 3.0 cm or more",
      from: [{ id: "dilate", verb: "is measured by", type: "reveals" }],
      why: {
        beginner: "A quick, painless scan measures how wide the aorta is.",
        student: "Ultrasound is the screening and surveillance test. CT angiography defines anatomy for repair and shows rupture.",
      },
      claims: ["CV-AAA-020"],
    },
    {
      id: "thrombus",
      kind: "complication",
      label: "Mural thrombus and distal embolism",
      from: [{ id: "dilate", verb: "slows flow at the wall, causing", type: "risk" }],
      why: {
        beginner: "Clot lines the bulge. Bits can break off and block small arteries in the feet.",
        student: "Laminated thrombus can embolise, giving acute limb ischaemia or painful discoloured toes with palpable foot pulses.",
      },
      claims: ["CV-AAA-010"],
    },
    {
      id: "rupture",
      kind: "complication",
      label: "Rupture",
      from: [{ id: "dilate", verb: "ends when tension exceeds wall strength in", type: "risk" }],
      why: {
        beginner: "The wall tears and blood escapes. Most bleed backwards behind the gut lining, which can hold the bleed for a short time.",
        student: "Risk rises steeply with diameter and with rapid growth. Retroperitoneal rupture may tamponade briefly; free intraperitoneal rupture is rapidly fatal.",
      },
      claims: ["CV-AAA-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Sudden abdominal, back or flank pain",
      from: [{ id: "rupture", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Blood stretching the tissues at the back of the abdomen causes severe pain that may spread to the groin.",
        student: "Retroperitoneal blood irritates somatic nerves; radiation to the loin and groin mimics renal colic. A tender aneurysm without shock may be about to rupture.",
      },
      claims: ["CV-AAA-010"],
    },
    {
      id: "shock",
      kind: "sign",
      label: "Haemorrhagic shock and collapse",
      from: [{ id: "rupture", verb: "causes", type: "causes" }],
      why: {
        beginner: "Losing blood drops the pressure, so the person is pale, clammy, faint and confused.",
        student: "Tachycardia, hypotension and reduced consciousness. A transient collapse followed by recovery suggests a contained leak, not a benign faint.",
      },
      claims: ["CV-AAA-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Smoking", "Male sex", "Age over 65", "Hypertension", "Family history", "Connective tissue disorders"] },
    { label: "Presentation", items: ["Found on screening", "Incidental on imaging", "Pulsatile mass", "Distal embolism", "Rupture"] },
    { label: "Surveillance", items: ["Under 3.0 cm: discharged", "3.0 to 4.4 cm: yearly scan", "4.5 to 5.4 cm: scan every 3 months", "5.5 cm or more: vascular referral"] },
    { label: "Repair", items: ["Open surgical repair", "Endovascular aneurysm repair"] },
    { label: "Rupture", items: ["Pain", "Hypotension", "Pulsatile mass", "Permissive hypotension", "Emergency repair"] },
  ],
  presentation: {
    symptoms: [
      { text: "None: found on screening or on a scan done for another reason", node: "silent", presents: ["incidental-findings"] },
      { text: "Sudden severe abdominal or back pain, sometimes loin to groin", node: "pain", presents: ["abdominal-pain", "back-pain", "loin-pain"], claims: ["CV-AAA-010"] },
      { text: "Collapse or transient loss of consciousness", node: "shock", presents: ["blackouts-and-faints"] },
    ],
    signs: [
      { text: "Expansile pulsatile mass above the umbilicus", node: "silent", presents: ["abdominal-mass"] },
      { text: "Pallor, tachycardia and hypotension", node: "shock", presents: ["shock-presentation", "low-blood-pressure"] },
      { text: "Blue or black painful toes with foot pulses present", node: "thrombus", presents: ["cold-red-painful-digits"] },
      { text: "Flank or periumbilical bruising, a late sign of retroperitoneal bleeding", node: "rupture", presents: ["bruising"] },
    ],
    labs: [
      { text: "Ultrasound diameter 3.0 cm or more", node: "scan", claims: ["CV-AAA-020"] },
      { text: "Haemoglobin may be normal early in rupture", node: "shock" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Abdominal ultrasound",
        shows: {
          beginner: "Measures the width of the aorta. It is the test used for screening and for check-ups.",
          student: "Confirms the aneurysm and its inner-to-inner anterior-posterior diameter. Men 66 and over can self-refer to NHS screening; consider a scan in women 70 and over with risk factors. At the bedside in an unstable patient it shows an aneurysm is present but cannot reliably show a leak.",
        },
        node: "scan",
        claims: ["CV-AAA-001"],
      },
      { test: "In suspected rupture: full blood count, clotting, renal function, crossmatch and activation of the major haemorrhage protocol", shows: "Prepares for transfusion; results must not delay transfer.", node: "shock", claims: ["CV-AAA-020"] },
    ],
    confirmatory: [
      { test: "CT angiography of the aorta", shows: "Size, extent and relation to the renal and iliac arteries for planning repair; in a stable patient with suspected rupture it shows retroperitoneal haematoma.", node: "rupture", claims: ["CV-AAA-001"] },
    ],
    definitive: [
      { test: "Pre-operative assessment of fitness: cardiac, respiratory and renal function", shows: "Whether the risk of elective repair is lower than the risk of rupture for this person.", node: "dilate", claims: ["CV-AAA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected rupture: call the vascular team and anaesthetist at once, two large cannulae, crossmatch, and immediate bedside ultrasound and discussion with the regional vascular service; once accepted, leave the referring unit within 30 minutes", claims: ["CV-AAA-001","CV-AAA-020"] },
      { action: "Permissive hypotension: give blood or fluid only to keep the patient conscious, not to reach a normal blood pressure", claims: ["CV-AAA-001","CV-AAA-020"] },
    ],
    firstLine: [
      { action: "Small and medium aneurysms: ultrasound surveillance at NHS screening programme intervals (3.0 to 4.4 cm yearly, 4.5 to 5.4 cm every 3 months); refer 3.0 to 5.4 cm to be seen by vascular services within 12 weeks", claims: ["CV-AAA-001","CV-AAA-020"] },
      { action: "Stop smoking, control blood pressure, and offer an antiplatelet and a statin for cardiovascular risk", claims: ["CV-AAA-001","CV-AAA-020"] },
    ],
    definitive: [
      { action: "5.5 cm or more: seen by vascular services within 2 weeks. Consider repair if symptomatic, 5.5 cm or more, or larger than 4.0 cm and growing more than 1 cm in a year", claims: ["CV-AAA-001"] },
      { action: "Unruptured: offer open repair unless the abdomen, anaesthetic risk or comorbidity rule it out; consider endovascular repair (EVAR) for a hostile abdomen, or EVAR or conservative care if unfit for open surgery. No routine preoperative beta blockers", claims: ["CV-AAA-001"] },
    ],
    escalation: [
      { action: "Ruptured aneurysm: emergency EVAR or open repair (EVAR benefits most people, especially men over 70 and women; open repair may suit men under 70); watch for abdominal compartment syndrome; where survival is very unlikely because of frailty or comorbidity, a senior decision for palliative care with the patient and family", claims: ["CV-AAA-001","CV-AAA-020"] },
      { action: "After endovascular repair: lifelong imaging surveillance for leaks around the graft", claims: ["CV-AAA-020"] },
    ],
  },
  reasoning: [
    { answer: "The aorta's elastic wall absorbs each pressure pulse and holds its shape." },
    { answer: "The media degenerates, the wall weakens and the vessel dilates, usually below the renal arteries." },
    { answer: "Tension rises with diameter, so it grows faster as it enlarges and may eventually rupture or shed clot." },
    { answer: "Usually silent; rupture gives sudden abdominal or back pain, shock and a pulsatile mass." },
    { answer: "Renal colic, pancreatitis, perforated ulcer, mesenteric ischaemia, myocardial infarction, aortic dissection." },
    { answer: "Pain with a known aneurysm, or collapse with abdominal or back pain in an older person, needs immediate vascular review." },
    { answer: "Watch small aneurysms, repair when rupture risk exceeds operative risk, and in rupture get to theatre without over-resuscitating." },
    { answer: "Symptoms, rapid growth or reaching 5.5 cm move the plan from surveillance to repair; frailty may move it away from surgery." },
  ],
  twist: {
    change: "A 70-year-old man with a known 4.8 cm aneurysm on surveillance has no pain but his latest scan, three months later, measures 5.6 cm.",
    consequence: "He is still symptomless, but the aneurysm has crossed the size threshold and grown quickly. Surveillance stops and he is referred urgently to a vascular surgeon to plan repair.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why an aortic aneurysm tends to grow faster as it gets larger.",
      prompt: "Use the relationship between wall tension and radius.",
      keyPoints: ["Media weakened by elastin loss", "Wall tension proportional to pressure and radius", "Dilatation raises tension", "Positive feedback towards rupture"],
      model: "Loss of elastin and smooth muscle weakens the media so the aorta dilates. Wall tension is proportional to pressure multiplied by radius, so a wider aorta carries more tension in a thinner wall, which stretches it further. The process feeds itself until tension exceeds the strength of the wall.",
      rule: "Wider vessel, higher wall tension.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old man who smokes has sudden left loin-to-groin pain and felt faint. Blood pressure is 96/60 mmHg. The urine dipstick shows a trace of blood.",
      prompt: "What diagnosis must be excluded first, and why?",
      keyPoints: ["First presentation of renal colic at this age is unusual", "Hypotension does not fit a stone", "Retroperitoneal blood irritates the ureter and mimics colic", "Immediate vascular review and imaging"],
      model: "A leaking abdominal aortic aneurysm. Loin-to-groin pain with hypotension in an older smoker should not be labelled renal colic; examine for a pulsatile mass and involve the vascular team immediately.",
      answerLabel: "Ruptured abdominal aortic aneurysm",
      rule: "New renal colic over 60 is an aneurysm until proven otherwise.",
    },
    q3: {
      kind: "management",
      stem: "A 65-year-old man attends screening. Ultrasound shows an abdominal aortic diameter of 4.7 cm. He has no symptoms.",
      lead: "Which is the most appropriate plan?",
      options: [
        { text: "Repeat ultrasound every 3 months", why: "Correct. A medium aneurysm of 4.5 to 5.4 cm is scanned every 3 months." },
        { text: "Repeat ultrasound in 1 year", why: "Yearly scanning is for 3.0 to 4.4 cm.", errorType: "threshold" },
        { text: "Urgent referral for elective repair", why: "Referral is at 5.5 cm or more, or if symptomatic or growing fast.", errorType: "threshold" },
        { text: "Discharge from screening", why: "Only an aorta under 3.0 cm is discharged.", errorType: "knowledge" },
        { text: "Emergency CT angiography", why: "He has no symptoms to suggest rupture.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Surveillance interval depends on diameter; risk factor treatment continues throughout.",
      rule: "4.5 to 5.4 cm: three-monthly scans.",
    },
    q4: {
      kind: "management",
      stem: "A 76-year-old man with a known aneurysm has sudden back pain. He is talking, pulse 110, blood pressure 88/54 mmHg. The vascular team are on their way.",
      lead: "Which is the most appropriate fluid strategy?",
      options: [
        { text: "Withhold large fluid boluses while he remains conscious", why: "Correct. Permissive hypotension protects the clot containing the bleed." },
        { text: "Two litres of crystalloid rapidly to normalise blood pressure", why: "Raising pressure can dislodge clot and dilutes clotting factors.", errorType: "mechanism" },
        { text: "A noradrenaline infusion to a normal mean arterial pressure", why: "Vasopressors to a normal pressure have the same hazard.", errorType: "mechanism" },
        { text: "No intravenous access until he is in theatre", why: "Access and crossmatch are needed immediately even if fluid is restricted.", errorType: "sequencing" },
        { text: "Oral fluids and observation", why: "This is a surgical emergency.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Resuscitate to consciousness, not to a number, and move to definitive repair.",
      rule: "Ruptured aneurysm: permissive hypotension and theatre.",
      safetyCritical: true,
    },
    q5: {
      kind: "investigation",
      stem: "A 69-year-old woman has a tender pulsatile abdominal mass and mild back pain for a day. Pulse 84, blood pressure 138/82 mmHg.",
      lead: "After calling the vascular team, which investigation is most appropriate?",
      options: [
        { text: "Urgent CT angiography of the aorta", why: "Correct. She is stable, and CT shows size, anatomy and any contained leak." },
        { text: "Outpatient ultrasound in 2 weeks", why: "A symptomatic aneurysm is an emergency whatever its size.", errorType: "sequencing" },
        { text: "Plain abdominal radiograph", why: "May show calcification but cannot exclude a leak.", errorType: "knowledge" },
        { text: "CT of kidneys, ureters and bladder without contrast for a stone", why: "Anchors on colic and does not show the lumen or a leak as well.", errorType: "discrimination" },
        { text: "No imaging: straight to theatre", why: "That applies to the unstable patient; she is stable enough for CT.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Stable and symptomatic: CT angiography. Unstable with a clinical diagnosis: theatre.",
      rule: "A tender aneurysm is rupturing until imaged.",
    },
  },
  levels: {
    "Smoking, male sex, age, hypertension, family history": { beginner: "Smoking, being male, age, pressure, family" },
    "Degeneration of the aortic media": { beginner: "The wall of the main artery weakens" },
    "Aorta dilates and wall tension rises": { beginner: "The artery balloons and strains more" },
    "Symptomless expansile abdominal mass": { beginner: "A pulsing swelling, usually not noticed" },
    "Ultrasound: aortic diameter 3.0 cm or more": { beginner: "A scan shows a wide aorta" },
    "Mural thrombus and distal embolism": { beginner: "Clot in the bulge can travel to the feet" },
    "Rupture": { beginner: "The wall bursts" },
    "Sudden abdominal, back or flank pain": { beginner: "Sudden severe tummy or back pain" },
    "Haemorrhagic shock and collapse": { beginner: "Collapse from blood loss" },
  },
  enquiry: {
    opening: "Diameter decides who is watched and who is offered an operation, yet some small aneurysms burst and some large ones never do.",
    questions: [
      {
        question: "Why is diameter an imperfect guide to which aneurysm will rupture?",
        status: "emerging",
        answer: {
          beginner: "Size is the best simple guide we have, but the strength of the wall also matters and a scan cannot measure that directly.",
          student: "Rupture happens when wall stress exceeds wall strength. Diameter estimates average stress but ignores shape, wall thickness, thrombus and local weakness. Women tend to rupture at smaller diameters than men.",
          advanced: "Peak wall stress from patient-specific modelling, growth rate and imaging of wall inflammation have been proposed as better predictors than maximum diameter. None has replaced diameter in routine practice because strength cannot yet be measured without tissue.",
        },
        discriminate: "A predictor that separates ruptured from intact aneurysms of the same diameter would show it adds information beyond size.",
        limits: "Thresholds come from trials in which most participants were men, and intervening at a threshold hides the natural history of larger aneurysms.",
        claims: ["CV-AAA-010", "CV-AAA-020"],
      },
    ],
  },
  sources: [S.ng156, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-AAA-010", text: "Risk factors for abdominal aortic aneurysm, degeneration of the media, the law of Laplace and accelerating growth, mural thrombus and embolism, the clinical features of rupture including mimicry of renal colic, and the limits of diameter as a predictor. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-AAA-001", text: "NG156: men 66 and over can self-refer to NHS AAA screening; consider aortic ultrasound in women 70 and over with risk factors. Refer AAA 5.5 cm or more to be seen within 2 weeks, 3.0 to 5.4 cm within 12 weeks. Suspected rupture: immediate bedside ultrasound, discuss with the regional vascular service, leave within 30 minutes once accepted, consider permissive hypotension. Surveillance at NHS screening intervals. Consider repair if symptomatic, 5.5 cm or more, or over 4.0 cm and growing more than 1 cm a year. Unruptured: open repair unless contraindicated; EVAR for hostile abdomen; EVAR or conservative care if unfit for open repair. Ruptured: EVAR or open, EVAR better for most, especially men over 70 and women. No routine preoperative beta blockers. CT angiography before elective repair.", source: "nice-ng156", locator: "Recommendations 1.1.1 to 1.1.11, 1.2.3, 1.3.3, 1.3.5, 1.4.6, 1.5.1, 1.5.3 to 1.5.5, 1.6.1 to 1.6.6", review: "unreviewed" },
    { id: "CV-AAA-020", text: "Pre-transfusion bloods and major haemorrhage protocol; antiplatelet and statin choice; specific surveillance intervals (NHS screening programme); fitness assessment; palliative decisions; post-EVAR imaging schedule (NG156 section 1.7 not read). Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
