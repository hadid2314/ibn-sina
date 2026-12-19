import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Aortic dissection. Teaching draft, not clinically reviewed. No guideline was read for this page; investigation
 * and management are flagged unchecked.
 */
export const aorticDissection: TopicPage = {
  slug: "aortic-dissection",
  vignette: {
    text:
      "A 58-year-old man with poorly controlled high blood pressure has sudden, severe chest pain while lifting a box. It was at its worst the instant it began, feels like tearing and has moved through to between his shoulder blades. He is sweating. Blood pressure is 182/104 mmHg in the right arm and 148/90 mmHg in the left. There is a soft early diastolic murmur. The ECG shows no ST elevation.",
    question: "Why are the blood pressures in his two arms different?",
    reveal:
      "Aortic dissection. A tear in the inner lining has let blood track within the wall of the aorta, creating a false channel. The flap has partly closed off the origin of the left subclavian artery, lowering pressure in that arm, and has distorted the aortic valve so that it leaks. He needs strong analgesia, intravenous blood pressure and heart rate control, urgent CT angiography and immediate cardiothoracic referral, and must not be given thrombolysis or anticoagulation.",
  },
  summary: {
    beginner:
      "The wall of the aorta has layers. In a dissection the inner layer tears and blood forces its way between the layers, splitting the wall along its length. It causes sudden, very severe chest or back pain. The split can block branches to the brain, heart, gut, kidneys and legs, or burst. It needs emergency treatment, often surgery.",
    student:
      "An intimal tear lets blood enter the media, creating a false lumen that propagates along the aorta. Risk factors: hypertension, bicuspid aortic valve, Marfan and other connective tissue disorders, previous cardiac surgery, cocaine, pregnancy. Stanford type A involves the ascending aorta and needs emergency surgery; type B begins beyond the left subclavian artery and is managed with blood pressure and heart rate control, with thoracic endovascular aortic repair (TEVAR) if complicated. Pain is abrupt, maximal at onset, tearing, and radiates to the back. Look for pulse or blood pressure differences, a new aortic regurgitation murmur and neurological deficit. CT angiography is the diagnostic test.",
    advanced:
      "Propagation is driven by the rate of rise of aortic pressure as well as its level, which is why heart rate is controlled before or with vasodilatation. Branch malperfusion may be static, from the flap extending into the branch, or dynamic, from the flap prolapsing across its origin. Intramural haematoma and penetrating ulcer are related acute aortic syndromes without a classic flap. A normal chest radiograph and a normal ECG do not exclude dissection, and inferior ST elevation can coexist when the flap involves the right coronary ostium.",
  },
  normal: {
    beginner: "The aorta has three layers: a smooth lining, a thick elastic middle and a tough outer coat. Together they hold the pressure of each heartbeat.",
    student:
      "The intima lines the lumen, the media contains elastic lamellae and smooth muscle that bear pulsatile load, and the adventitia provides tensile strength. The ascending aorta takes the greatest pulsatile stress.",
    advanced: "Each ejection stretches and twists the aortic root; shear on the wall depends on how steeply pressure rises with each beat.",
  },
  keyPoints: [
    "Sudden severe chest or back pain, maximal at onset: think dissection.",
    "Check pulses and blood pressure in both arms and listen for aortic regurgitation.",
    "A normal chest radiograph or ECG does not exclude it; CT angiography does.",
    "Type A (ascending aorta): emergency surgery. Type B: blood pressure and heart rate control.",
    "Do not thrombolyse or anticoagulate chest pain until dissection has been considered.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Hypertension or a weak aortic wall",
      why: {
        beginner: "High pressure strains the wall for years. Some people are born with a weaker wall.",
        student: "Hypertension is the commonest factor. Marfan and vascular Ehlers-Danlos syndromes, bicuspid aortic valve, coarctation, aortic surgery, cocaine and pregnancy also predispose.",
      },
      claims: ["CV-AD-010"],
    },
    {
      id: "tear",
      kind: "process",
      label: "Intimal tear",
      from: [{ id: "risk", verb: "lead to an", type: "causes" }],
      why: {
        beginner: "The inner lining splits, usually just above the heart or just beyond the arch.",
        student: "Tears occur where shear is greatest: the right lateral wall of the ascending aorta or just distal to the left subclavian artery. The media beneath is degenerate.",
      },
      claims: ["CV-AD-010"],
    },
    {
      id: "false",
      kind: "process",
      label: "Blood splits the media: false lumen",
      from: [{ id: "tear", verb: "lets blood enter the wall, creating a", type: "causes" }],
      why: {
        beginner: "Blood is forced between the layers and peels them apart along the length of the artery.",
        student: "The false lumen propagates forwards, backwards or both, driven by pulsatile pressure. It may re-enter the true lumen further down.",
      },
      claims: ["CV-AD-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Abrupt tearing chest or back pain",
      from: [{ id: "false", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "The wall is torn in an instant, so the pain is worst at the very start and may move as the split extends.",
        student: "Anterior chest pain suggests ascending involvement and interscapular pain descending involvement. Migration of pain follows propagation.",
      },
      claims: ["CV-AD-010"],
    },
    {
      id: "branch",
      kind: "sign",
      label: "Pulse deficit and blood pressure difference between arms",
      from: [{ id: "false", verb: "compresses branch origins, giving", type: "causes" }],
      predict: "If the flap narrows the mouth of one subclavian artery, what will you find on comparing the arms?",
      why: {
        beginner: "The flap can cover the opening of an artery to one arm, so the pulse is weaker and the pressure lower on that side.",
        student: "A systolic difference of more than 20 mmHg between arms or an absent pulse supports the diagnosis, but most patients have neither.",
      },
      claims: ["CV-AD-010"],
    },
    {
      id: "imaging",
      kind: "lab",
      label: "CT angiography: intimal flap and two lumens",
      from: [{ id: "false", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A scan with dye shows the split and how far it runs.",
        student: "CT angiography of the whole aorta shows the flap, its extent and branch involvement. A chest radiograph may show a widened mediastinum but is often normal.",
      },
      claims: ["CV-AD-020"],
    },
    {
      id: "proximal",
      kind: "complication",
      label: "Tamponade, aortic regurgitation, coronary occlusion",
      from: [{ id: "false", verb: "extending back to the root causes", type: "risk" }],
      why: {
        beginner: "If the split runs back to the heart it can bleed into the sac around the heart, make the valve leak or block a heart artery.",
        student: "Rupture into the pericardium is the usual cause of death in type A. The right coronary ostium is most often involved, mimicking an inferior myocardial infarction.",
      },
      claims: ["CV-AD-010"],
    },
    {
      id: "malperfusion",
      kind: "complication",
      label: "Malperfusion: stroke, paraplegia, gut, kidney or limb ischaemia",
      from: [
        { id: "false", verb: "extending along the aorta causes", type: "risk" },
        { id: "branch", verb: "is the first clue to", type: "reveals" },
      ],
      why: {
        beginner: "Any organ whose artery is covered by the flap loses its blood supply.",
        student: "Carotid involvement gives stroke; spinal arteries, paraplegia; mesenteric, abdominal pain and raised lactate; renal, acute kidney injury; iliac, a pulseless leg.",
      },
      claims: ["CV-AD-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Hypertension", "Marfan syndrome", "Bicuspid aortic valve", "Previous cardiac surgery", "Cocaine", "Pregnancy"] },
    { label: "Classification", items: ["Stanford type A: ascending aorta involved", "Stanford type B: beyond the left subclavian artery"] },
    { label: "Clues", items: ["Pain maximal at onset", "Pulse deficit", "Blood pressure difference between arms", "New diastolic murmur", "Neurological deficit with chest pain"] },
    { label: "Tests", items: ["CT angiography of the aorta", "ECG", "Chest radiograph", "Echocardiography"] },
    { label: "Treatment", items: ["Opioid analgesia", "Intravenous beta-blocker", "Emergency surgery for type A", "TEVAR for complicated type B"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden severe tearing chest pain radiating to the back", node: "pain", presents: ["chest-pain", "back-pain"], claims: ["CV-AD-010"] },
      { text: "Collapse or syncope", node: "proximal", presents: ["blackouts-and-faints"] },
      { text: "Limb weakness, speech disturbance or leg paralysis with chest pain", node: "malperfusion", presents: ["limb-weakness"] },
      { text: "Abdominal pain out of proportion to signs", node: "malperfusion", presents: ["abdominal-pain"] },
    ],
    signs: [
      { text: "Unequal radial pulses or arm blood pressures", node: "branch", presents: ["pulseless-limb"] },
      { text: "Hypertension, or hypotension if tamponade or rupture", node: "proximal", presents: ["high-blood-pressure", "low-blood-pressure"] },
      { text: "Early diastolic murmur of aortic regurgitation", node: "proximal", presents: ["heart-murmurs"] },
      { text: "Raised jugular venous pressure and muffled heart sounds", node: "proximal", presents: ["shock-presentation"] },
    ],
    labs: [
      { text: "Chest radiograph: widened mediastinum, often normal", node: "imaging" },
      { text: "ECG normal or non-specific; inferior ST elevation if the right coronary artery is involved", node: "proximal" },
      { text: "Troponin may be raised and does not exclude dissection", node: "proximal" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ECG, chest radiograph and blood pressure in both arms",
        shows: {
          beginner: "Quick checks that look for a heart attack and for clues to a split aorta. They can all be normal.",
          student: "Used to look for alternative diagnoses and supporting clues. None of them excludes dissection, so a suspicious history goes on to CT.",
        },
        node: "branch",
        claims: ["CV-AD-020"],
      },
      { test: "Full blood count, renal function, lactate, troponin, clotting and crossmatch", shows: "Baseline, evidence of organ malperfusion and preparation for surgery.", node: "malperfusion", claims: ["CV-AD-020"] },
    ],
    confirmatory: [
      { test: "CT angiography of the whole aorta", shows: "The intimal flap, true and false lumens, extent and branch involvement; defines type A or type B.", node: "imaging", claims: ["CV-AD-020"] },
    ],
    definitive: [
      { test: "Echocardiography, transoesophageal if too unstable for CT", shows: "Proximal flap, aortic regurgitation and pericardial effusion; can be done in the resuscitation room or theatre.", node: "proximal", claims: ["CV-AD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Resuscitation area, oxygen if hypoxic, large-bore access, intravenous opioid analgesia and crossmatch", claims: ["CV-AD-001", "CV-AD-020"] },
      { action: "Lower heart rate and systolic pressure with an intravenous beta-blocker such as labetalol, aiming for a systolic pressure of roughly 100 to 120 mmHg if organ perfusion allows", claims: ["CV-AD-020"] },
      { action: "Do not give thrombolysis or anticoagulation", claims: ["CV-AD-020"] },
    ],
    firstLine: [
      { action: "Urgent CT angiography and immediate discussion with the cardiothoracic or vascular centre", claims: ["CV-AD-020"] },
    ],
    definitive: [
      { action: "Type A: emergency surgical replacement of the ascending aorta, with repair or replacement of the aortic valve if needed", claims: ["CV-AD-020"] },
      { action: "Uncomplicated type B: intensive blood pressure and heart rate control, analgesia and monitoring in a high-dependency setting", claims: ["CV-AD-020"] },
    ],
    escalation: [
      { action: "Type B with malperfusion, rupture, uncontrolled pain or pressure, or rapid expansion: thoracic endovascular aortic repair", claims: ["CV-AD-020"] },
      { action: "Long term: lifelong blood pressure control, interval imaging of the aorta, and assessment of relatives when a heritable condition is suspected", claims: ["CV-AD-020"] },
    ],
  },
  reasoning: [
    { answer: "The aortic wall's three layers hold pulsatile pressure together." },
    { answer: "The intima tears and blood dissects through the media, forming a false lumen." },
    { answer: "The false lumen can rupture, track back to the heart, or cut off branch arteries." },
    { answer: "Abrupt, maximal-at-onset tearing chest or back pain, with pulse deficits, a new murmur or neurological signs." },
    { answer: "Acute coronary syndrome, pulmonary embolism, pericarditis, oesophageal rupture, musculoskeletal pain, pancreatitis." },
    { answer: "Hypotension, tamponade, neurological deficit, a pulseless limb or abdominal pain signal a complication that needs immediate intervention." },
    { answer: "Control pain, heart rate and pressure, image at once, operate on type A and treat type B medically unless complicated." },
    { answer: "Involvement of the ascending aorta changes medical treatment to emergency surgery; a complication changes type B from medical to endovascular." },
  ],
  twist: {
    change: "The ECG in the same man shows ST elevation in the inferior leads, and the team prepares antiplatelets, heparin and the catheter laboratory.",
    consequence: "The flap may have involved the right coronary ostium. Tearing pain radiating to the back, a blood pressure difference and a new diastolic murmur should stop the heart attack pathway: antithrombotic drugs can be fatal here, and he needs CT angiography and surgery.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how an ascending aortic dissection can cause hypotension with a raised jugular venous pressure.",
      prompt: "Where can the false lumen rupture?",
      keyPoints: ["False lumen extends back to the aortic root", "Rupture into the pericardial sac", "Blood compresses the heart and prevents filling", "Low output with raised venous pressure"],
      model: "The ascending aorta lies partly within the pericardium. If the false lumen tracks back and ruptures there, blood fills the pericardial sac and compresses the heart. The ventricles cannot fill, so output and blood pressure fall while venous pressure rises: cardiac tamponade.",
      rule: "Type A plus shock: think tamponade.",
    },
    q2: {
      kind: "recognition",
      stem: "A 34-year-old tall, slim woman with long fingers and a history of lens dislocation has sudden interscapular pain in late pregnancy.",
      prompt: "What is the likely diagnosis and the underlying condition?",
      keyPoints: ["Marfan features", "Pregnancy as an added risk", "Sudden interscapular pain", "Urgent aortic imaging"],
      model: "Aortic dissection on a background of Marfan syndrome. The inherited weakness of the aortic media, with pregnancy as an added risk, makes sudden back pain a dissection until imaging shows otherwise.",
      answerLabel: "Aortic dissection in Marfan syndrome",
      rule: "Young, tall, sudden chest or back pain: image the aorta.",
    },
    q3: {
      kind: "investigation",
      stem: "A 62-year-old hypertensive man has sudden tearing chest pain radiating to the back. He is haemodynamically stable. ECG and chest radiograph are normal.",
      lead: "Which is the most appropriate next investigation?",
      options: [
        { text: "CT angiography of the aorta", why: "Correct. It confirms or excludes dissection and defines its type." },
        { text: "Serial troponin over 3 hours", why: "Delays the diagnosis; troponin neither confirms nor excludes dissection.", errorType: "sequencing" },
        { text: "No further tests because the chest radiograph is normal", why: "A normal radiograph does not exclude dissection.", errorType: "knowledge" },
        { text: "CT pulmonary angiography", why: "Timed for the pulmonary arteries; the history points to the aorta.", errorType: "discrimination" },
        { text: "Exercise ECG", why: "Dangerous and irrelevant in acute severe pain.", errorType: "application" },
      ],
      correct: 0,
      explanation: "A typical history is enough to image the aorta, whatever the bedside tests show.",
      rule: "Suspect it: scan the aorta.",
    },
    q4: {
      kind: "management",
      stem: "CT angiography shows a dissection beginning in the ascending aorta and extending to the iliac arteries. Blood pressure is 170/100 mmHg.",
      lead: "Which is the most appropriate definitive management?",
      options: [
        { text: "Emergency cardiothoracic surgery", why: "Correct. Any involvement of the ascending aorta is type A." },
        { text: "Blood pressure control alone", why: "This is the approach for uncomplicated type B.", errorType: "discrimination" },
        { text: "Thoracic endovascular repair as first choice", why: "Used for complicated type B, not for the ascending aorta.", errorType: "knowledge" },
        { text: "Thrombolysis", why: "Risks fatal bleeding.", errorType: "mechanism" },
        { text: "Repeat CT in 48 hours", why: "Type A has a high early risk of death without surgery.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Type A is classified by ascending involvement, not by where the dissection ends.",
      rule: "Ascending involved: surgery.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A man with a confirmed type B dissection has a heart rate of 104 and blood pressure of 186/102 mmHg. He has had morphine.",
      lead: "Which medicine is the most appropriate first choice?",
      options: [
        { text: "Intravenous labetalol", why: "Correct. It lowers heart rate and the force of ejection as well as pressure." },
        { text: "Intravenous hydralazine alone", why: "A vasodilator alone causes reflex tachycardia and a steeper pressure rise.", errorType: "mechanism" },
        { text: "Sublingual nifedipine", why: "Unpredictable fall in pressure with reflex tachycardia.", errorType: "mechanism" },
        { text: "Intravenous heparin", why: "Anticoagulation is contraindicated.", errorType: "knowledge" },
        { text: "Oral amlodipine tomorrow morning", why: "Too slow for an emergency.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Control the heart rate first or together with the pressure so that shear on the wall falls.",
      rule: "Beta-blocker before vasodilator.",
    },
  },
  levels: {
    "Hypertension or a weak aortic wall": { beginner: "High pressure or a weak artery wall" },
    "Intimal tear": { beginner: "The inner lining tears" },
    "Blood splits the media: false lumen": { beginner: "Blood peels the wall layers apart" },
    "Abrupt tearing chest or back pain": { beginner: "Sudden tearing pain in chest or back" },
    "Pulse deficit and blood pressure difference between arms": { beginner: "A weaker pulse in one arm" },
    "CT angiography: intimal flap and two lumens": { beginner: "A scan shows the split" },
    "Tamponade, aortic regurgitation, coronary occlusion": { beginner: "The heart is squeezed, leaks or loses its blood" },
    "Malperfusion: stroke, paraplegia, gut, kidney or limb ischaemia": { beginner: "Organs lose their blood supply" },
  },
  enquiry: {
    opening: "Dissection is rare among the many people who arrive with chest pain, and every missed case is a disaster. A simple rule-out test would be valuable.",
    questions: [
      {
        question: "Can a blood test safely rule out aortic dissection?",
        status: "emerging",
        answer: {
          beginner: "Not on its own. A clotting marker in the blood is usually high in a dissection, but doctors still rely on the story and a scan.",
          student: "D-dimer is raised in most acute dissections because clot forms in the false lumen. A negative result in a person judged low risk on clinical features makes dissection unlikely, but it is not accepted as a stand-alone test, and a positive result is non-specific.",
          advanced: "Sensitivity falls with intramural haematoma, a thrombosed false lumen, short dissections and late presentation. Strategies that combine a clinical risk score with D-dimer are being evaluated; applying them to unselected patients would generate many unnecessary scans.",
        },
        discriminate: "A prospective comparison of a score-plus-D-dimer strategy against imaging everyone with suspected dissection, counting missed cases and scans avoided.",
        limits: "Studies enrol people in whom a clinician already suspected dissection; the hardest problem is the patient in whom nobody thought of it.",
        claims: ["CV-AD-010", "CV-AD-020"],
      },
    ],
  },
  sources: [S.cksChestPain, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-AD-010", text: "Risk factors for aortic dissection, intimal tear and false lumen formation, sites of tears, the character of the pain, mechanisms of pulse deficit, tamponade, aortic regurgitation, coronary involvement and branch malperfusion, the Stanford classification, and the behaviour of D-dimer. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-AD-001", text: "Chest pain causes: cardiac (ACS, stable angina, dissection, pericarditis, tamponade, myocarditis, heart failure, arrhythmia), respiratory (PE, pneumothorax, pneumonia, asthma, effusion), gastrointestinal (pancreatitis, oesophageal rupture, peptic ulcer, reflux, spasm), musculoskeletal, herpes zoster, cancer and non-specific pain (about 16% in primary care). Emergency admission for RR over 30, HR over 130, systolic under 90 or diastolic under 60 mmHg, SpO2 under 92% or cyanosis, altered consciousness or temperature over 38.5 C, and for suspected ACS with current pain, complications, or pain in the last 12 hours with an abnormal or unavailable ECG. Same-day assessment for suspected ACS with pain in the last 12 hours and a normal ECG, or pain 12 to 72 hours ago, without complications; urgent (within 2 weeks) for pain over 72 hours ago without complications, such as a rapid access chest pain clinic; routine referral for unexplained or persistent pain.", source: "nice-cks-chest-pain", locator: "Summary", review: "unreviewed" },
    { id: "CV-AD-020", text: "Bedside tests do not exclude dissection; CT angiography of the whole aorta is diagnostic, with echocardiography if unstable; opioid analgesia; intravenous beta-blocker to control heart rate and a systolic pressure of roughly 100 to 120 mmHg; avoidance of thrombolysis and anticoagulation; emergency surgery for type A; medical management of uncomplicated type B with endovascular repair if complicated; long-term blood pressure control and imaging. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
