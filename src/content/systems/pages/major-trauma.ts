import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Major trauma: how high-energy injury kills (haemorrhage, airway and breathing failure, brain injury) and the
 * <C>ABCDE primary survey that treats threats in the order they kill. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const majorTrauma: TopicPage = {
  slug: "major-trauma",
  vignette: {
    text:
      "A 34-year-old motorcyclist hit a car at speed and is brought in by the pre-hospital team with a pelvic binder in place. He is pale, cool and restless. Heart rate 132 per minute, blood pressure 84/50 mmHg, respiratory rate 30 per minute, oxygen saturation 92% on high-flow oxygen. Breath sounds are reduced on the left. His abdomen is distended and tender and he has an open fracture of the left femur.",
    question: "What is threatening his life, and in what order should it be dealt with?",
    reveal:
      "He is in haemorrhagic shock, probably from bleeding into the abdomen, pelvis and thigh, with a left chest injury (haemothorax or pneumothorax). Work through the primary survey in the order things kill: control catastrophic external bleeding, secure the airway with cervical spine protection, treat the chest (decompress a tension pneumothorax, drain a haemothorax), then circulation: activate the major haemorrhage protocol, transfuse blood products in a balanced ratio, give tranexamic acid early, and aim for permissive hypotension until bleeding is controlled. He needs the trauma team, immediate CT if he responds or theatre or interventional radiology if he does not.",
  },
  summary: {
    beginner:
      "Major trauma means serious injuries, often in more than one part of the body, from things like road crashes or falls from height. People die early from heavy bleeding, a blocked airway, a collapsed lung or a brain injury. Trauma teams follow a set order, dealing first with whatever will kill soonest, and stop bleeding as fast as possible.",
    student:
      "Major trauma is injury that is life-threatening or could cause serious disability, usually from high-energy mechanisms. The primary survey runs <C>ABCDE: catastrophic haemorrhage (pressure, tourniquets, pelvic binder), airway with cervical spine protection, breathing (tension pneumothorax, massive haemothorax, flail chest, open pneumothorax), circulation (haemorrhage control, major haemorrhage protocol, tranexamic acid), disability (Glasgow Coma Scale (GCS), pupils, glucose) and exposure (with prevention of hypothermia). Haemorrhage is the leading preventable cause of early death. Damage control resuscitation combines permissive hypotension, early balanced blood products and rapid surgical or radiological control of bleeding. Stable patients usually have whole-body CT; unstable patients go to theatre or interventional radiology.",
    advanced:
      "Trauma-induced coagulopathy begins within minutes of severe injury from tissue damage, hypoperfusion and activation of protein C and fibrinolysis, not only from dilution; it is worsened by hypothermia and acidosis (the 'lethal triad'). Early heart rate and blood pressure can be misleading: young adults compensate until late, beta-blockers blunt tachycardia, and older people may be shocked at a 'normal' pressure. Major trauma in older people often follows a low-energy fall and is under-triaged.",
  },
  normal: {
    beginner: "Staying alive needs an open airway, lungs that move air, enough blood being pumped to carry oxygen, and a working brain to control breathing.",
    student:
      "Oxygen delivery depends on airway patency, ventilation and gas exchange, cardiac output (preload, contractility, afterload) and haemoglobin. Blood volume is roughly 70 mL/kg in adults; baroreflexes and vasoconstriction maintain blood pressure until a substantial fraction is lost. Normal haemostasis needs platelets, coagulation factors, fibrinogen, normal temperature and pH.",
    advanced: "The brain lies in a rigid skull, so a growing haematoma raises intracranial pressure and cuts cerebral perfusion pressure (mean arterial pressure minus intracranial pressure).",
  },
  keyPoints: [
    "Treat threats in the order they kill: <C>ABCDE.",
    "Bleeding is the leading preventable cause of early trauma death: stop it fast.",
    "Major haemorrhage protocol, balanced blood products and early tranexamic acid.",
    "Permissive hypotension until bleeding is controlled (not in significant head injury).",
    "Keep the patient warm; hypothermia, acidosis and coagulopathy feed each other.",
  ],
  mechanism: [
    {
      id: "energy",
      kind: "trigger",
      label: "High-energy injury transfers force to the body",
      why: {
        beginner: "A crash, fall or blow puts huge forces through the body, damaging organs, bones and blood vessels.",
        student: "Blunt and penetrating mechanisms tear vessels, fracture bones and injure solid organs, lungs and brain; the mechanism predicts the injury pattern.",
      },
      claims: ["GMP-MTR-010"],
    },
    {
      id: "bleed",
      kind: "process",
      label: "Vessels and organs bleed (haemorrhage)",
      from: [{ id: "energy", verb: "tears vessels, causing", type: "causes" }],
      predict: "Where can a patient lose enough blood to be shocked without any external bleeding?",
      why: {
        beginner: "Blood can pour out of wounds or collect hidden inside the body.",
        student: "Blood is lost externally or into five spaces: chest, abdomen, pelvis and retroperitoneum, long bones, and 'on the floor'. Loss of circulating volume reduces preload and cardiac output.",
      },
      claims: ["GMP-MTR-010"],
    },
    {
      id: "chest",
      kind: "process",
      label: "Airway or chest injury fails oxygenation",
      from: [{ id: "energy", verb: "injures the chest, causing", type: "causes" }],
      why: {
        beginner: "The airway can be blocked, or a lung can collapse or fill with blood, so oxygen cannot get in.",
        student: "Facial and neck injury or reduced consciousness obstruct the airway; tension pneumothorax, massive haemothorax, flail chest and open pneumothorax impair ventilation and, in tension, venous return.",
      },
      claims: ["GMP-MTR-010"],
    },
    {
      id: "head",
      kind: "process",
      label: "Brain injury raises intracranial pressure",
      from: [{ id: "energy", verb: "injures the brain, causing", type: "causes" }],
      why: {
        beginner: "Bleeding or swelling inside the skull squeezes the brain.",
        student: "Primary injury (contusion, diffuse axonal injury, haematoma) is worsened by secondary injury from hypoxia, hypotension and raised intracranial pressure; a falling GCS and a dilating pupil signal herniation.",
      },
      claims: ["GMP-MTR-010"],
    },
    {
      id: "shock",
      kind: "sign",
      label: "Tachycardia, cool peripheries, falling pressure and confusion",
      from: [{ id: "bleed", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "The heart speeds up and the skin goes pale and cold as the body tries to protect the brain and heart.",
        student: "Sympathetic vasoconstriction and tachycardia maintain pressure early; hypotension is a late sign. Narrowed pulse pressure, delayed capillary refill, tachypnoea, falling urine output and agitation track worsening loss.",
      },
      claims: ["GMP-MTR-010"],
    },
    {
      id: "imaging",
      kind: "lab",
      label: "Raised lactate, base deficit and injuries on CT",
      from: [{ id: "bleed", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Blood tests show the tissues are short of oxygen, and scans show where the bleeding is.",
        student: "Blood gas lactate and base deficit reflect hypoperfusion; haemoglobin may be normal early because whole blood is lost. Whole-body CT localises bleeding and injuries in stable patients; extended FAST scanning detects free fluid and pneumothorax at the bedside.",
      },
      claims: ["GMP-MTR-020"],
    },
    {
      id: "triad",
      kind: "complication",
      label: "Lethal triad: coagulopathy, hypothermia and acidosis",
      from: [{ id: "bleed", verb: "spirals into", type: "risk" }],
      why: {
        beginner: "Heavy bleeding makes the blood less able to clot and the body colder and more acidic, which makes bleeding worse.",
        student: "Tissue injury and shock activate anticoagulant and fibrinolytic pathways; cold and acidosis impair clotting enzymes; crystalloid dilutes factors. Each worsens the others.",
      },
      claims: ["GMP-MTR-010"],
    },
    {
      id: "death",
      kind: "complication",
      label: "Cardiac arrest, brain herniation or multi-organ failure",
      from: [
        { id: "triad", verb: "can end in", type: "risk" },
        { id: "chest", verb: "can end in", type: "risk" },
        { id: "head", verb: "can end in", type: "risk" },
      ],
      why: "Early deaths come from exsanguination, airway loss, tension pneumothorax and brain injury; later deaths from multi-organ failure and sepsis after prolonged shock.",
      claims: ["GMP-MTR-010"],
    },
  ],
  mindMap: [
    { label: "Catastrophic haemorrhage and circulation", items: ["External bleeding", "Haemothorax", "Intra-abdominal bleeding", "Pelvic fracture", "Long bone fracture", "Cardiac tamponade"] },
    { label: "Airway and breathing", items: ["Airway obstruction", "Tension pneumothorax", "Massive haemothorax", "Open pneumothorax", "Flail chest"] },
    { label: "Disability", items: ["Traumatic brain injury", "Spinal cord injury"] },
    { label: "Red flags", items: ["High-energy mechanism", "Hypotension or tachycardia", "Falling GCS or unequal pupils", "Tracheal deviation or absent breath sounds", "Older patient on anticoagulants"] },
    { label: "Key tests", items: ["Primary survey", "Blood gas with lactate and base deficit", "Extended FAST scan", "Whole-body CT", "Group and crossmatch, coagulation studies"] },
  ],
  presentation: {
    symptoms: [
      { text: "Mechanism: road crash at speed, fall from height, crush or penetrating injury", node: "energy" },
      { text: "Breathlessness or chest pain", node: "chest", presents: ["breathlessness", "pain-on-inspiration"] },
      { text: "Abdominal, pelvic or back pain", node: "bleed", presents: ["abdominal-pain", "back-pain"] },
      { text: "Head injury, confusion or reduced consciousness", node: "head", presents: ["head-injury", "decreased-loss-of-consciousness"] },
    ],
    signs: [
      { text: "Tachycardia, cool pale skin, hypotension, agitation", node: "shock", presents: ["shock-presentation", "massive-haemorrhage"] },
      { text: "Tracheal deviation, absent breath sounds, distended neck veins", node: "chest" },
      { text: "Abdominal distension, pelvic instability, deformed or open limb fractures", node: "bleed" },
      { text: "Low or falling GCS, unequal or fixed pupils", node: "head" },
      { text: "Wounds, burns and lacerations found on full exposure", node: "energy", presents: ["skin-laceration-injury", "burns-presentation"] },
    ],
    labs: [
      { text: "Raised lactate and base deficit on blood gas", node: "imaging", claims: ["GMP-MTR-020"] },
      { text: "Prolonged clotting times and low fibrinogen", node: "triad", claims: ["GMP-MTR-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Primary survey <C>ABCDE with simultaneous resuscitation by the trauma team",
        shows: {
          beginner: "A set order of checks that finds and fixes the most dangerous problems first.",
          student: "Each life threat is treated as it is found; reassess after every intervention. Record the mechanism and pre-hospital observations.",
        },
        node: "shock",
        claims: ["GMP-MTR-020"],
      },
      { test: "Blood gas (lactate, base deficit, haemoglobin), group and crossmatch, full blood count, coagulation and fibrinogen, urea and electrolytes; pregnancy test where relevant", shows: "Severity of shock, coagulopathy and blood product needs.", node: "imaging", claims: ["GMP-MTR-020"] },
      { test: "Unstable and not responding to resuscitation: only the minimum imaging needed to direct intervention (chest and pelvic X-ray or FAST); a negative FAST does not exclude bleeding", shows: "Free fluid in abdomen or pericardium, pneumothorax, haemothorax, pelvic fracture.", node: "imaging", claims: ["GMP-MTR-001"] },
    ],
    confirmatory: [
      { test: "Immediate whole-body CT (vertex to mid-thigh) for adults with blunt major trauma who are responding to resuscitation or stable, without FAST first", shows: "Head, spine, chest, abdomen and pelvic injuries and active bleeding.", node: "imaging", claims: ["GMP-MTR-001"] },
    ],
    definitive: [
      { test: "Secondary survey (head-to-toe) and a tertiary survey later", shows: "Injuries missed during resuscitation, especially limb, hand and spinal injuries.", node: "energy", claims: ["GMP-MTR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Control catastrophic external bleeding: direct pressure, haemostatic dressings, tourniquet; pelvic binder for suspected pelvic fracture", claims: ["GMP-MTR-001", "GMP-MTR-020"] },
      { action: "Airway with cervical spine protection; high-flow oxygen; definitive airway if the airway is threatened or GCS is 8 or less", claims: ["GMP-MTR-001", "GMP-MTR-020"] },
      { action: "Tension pneumothorax with haemodynamic instability or severe respiratory compromise: decompress before imaging by open thoracostomy and chest drain; occlusive dressing for an open pneumothorax; chest drain for haemothorax", claims: ["GMP-MTR-001", "GMP-MTR-020"] },
    ],
    firstLine: [
      { action: "Activate the major haemorrhage protocol; transfuse red cells and plasma early in a balanced ratio with platelets and fibrinogen replacement guided by tests; minimise crystalloid", claims: ["GMP-MTR-001", "GMP-MTR-020"] },
      { action: "Intravenous tranexamic acid as soon as possible for active or suspected bleeding; not more than 3 hours after injury unless there is hyperfibrinolysis", claims: ["GMP-MTR-001"] },
      { action: "Permissive hypotension until bleeding is controlled, except in significant traumatic brain injury where cerebral perfusion pressure must be maintained", claims: ["GMP-MTR-001"] },
      { action: "Prevent hypothermia: warmed products, warm room and blankets; analgesia; reverse anticoagulants", claims: ["GMP-MTR-001", "GMP-MTR-020"] },
    ],
    definitive: [
      { action: "Damage control surgery or interventional radiology to stop bleeding; definitive repair once physiology is restored", claims: ["GMP-MTR-020"] },
      { action: "Neurosurgery for expanding intracranial haematoma; fracture stabilisation; rehabilitation planning from early on", claims: ["GMP-MTR-020"] },
    ],
    escalation: [
      { action: "Trauma team activation; transfer to a major trauma centre within the regional trauma network; critical care after resuscitation", claims: ["GMP-MTR-001", "GMP-MTR-020"] },
    ],
  },
  reasoning: [
    { answer: "Oxygen delivery needs an open airway, ventilation, adequate circulating blood volume and pump function, and a protected brain; haemostasis needs factors, platelets, warmth and normal pH." },
    { answer: "High-energy force tears vessels and organs, injures the chest and airway, and damages the brain." },
    { answer: "Haemorrhagic shock, hypoxia and raised intracranial pressure kill early; coagulopathy, hypothermia and acidosis spiral; multi-organ failure kills later." },
    { answer: "Mechanism, shocked observations, chest signs, abdominal and pelvic signs, limb deformity, GCS and pupils." },
    { answer: "Most common cause of shock in trauma: haemorrhage (chest, abdomen, pelvis, long bones, external). Dangerous non-haemorrhagic causes: tension pneumothorax, cardiac tamponade, neurogenic shock from spinal cord injury." },
    { answer: "Catastrophic bleeding, airway compromise, tension pneumothorax, hypotension, falling GCS or a dilating pupil." },
    { answer: "<C>ABCDE: stop bleeding, secure airway, fix the chest, restore circulation with blood products and tranexamic acid, protect the brain, keep warm." },
    { answer: "Response to resuscitation decides CT versus theatre or interventional radiology; a significant head injury changes the blood pressure target." },
  ],
  twist: {
    change: "After the chest drain and two units of blood, his blood pressure is 80/45 mmHg, his neck veins are distended and his heart sounds are muffled.",
    consequence: "Cardiac tamponade is now likely (extended FAST shows pericardial fluid). This is obstructive, not only haemorrhagic, shock: he needs immediate pericardial decompression by an experienced clinician, typically by thoracotomy in trauma.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a young trauma patient can lose a large volume of blood before his blood pressure falls.",
      prompt: "What compensates for falling preload?",
      keyPoints: ["Baroreceptors sense reduced stretch", "Sympathetic tachycardia and vasoconstriction", "Blood shifted from skin and gut to vital organs", "Pressure maintained until reserves exhausted", "Hypotension is a late sign"],
      model: "Falling preload reduces stretch on arterial baroreceptors, which triggers sympathetic tachycardia, increased contractility and vasoconstriction of skin, gut and kidney. This maintains mean arterial pressure despite substantial blood loss, so tachycardia, cool skin and narrowed pulse pressure appear first and hypotension only when compensation fails.",
      rule: "Normal pressure does not mean no shock.",
    },
    q2: {
      kind: "recognition",
      stem: "After a stab wound to the right chest, a 25-year-old man is acutely breathless and hypotensive, with the trachea deviated to the left, absent breath sounds on the right and distended neck veins.",
      prompt: "What is the diagnosis and the immediate action?",
      keyPoints: ["Penetrating chest injury", "Tracheal deviation away from injured side", "Absent breath sounds", "Raised neck veins and hypotension", "Tension pneumothorax: decompress now"],
      model: "Tension pneumothorax. Decompress immediately (needle or finger thoracostomy) without waiting for a radiograph, then insert a chest drain.",
      answerLabel: "Tension pneumothorax",
      rule: "Clinical diagnosis: decompress, do not X-ray.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 40-year-old woman after a fall from height has blood pressure 78/40 mmHg, heart rate 52 per minute, warm peripheries and no movement or sensation below the nipples. FAST shows no free fluid.",
      lead: "Which type of shock is most likely?",
      options: [
        { text: "Neurogenic shock from cervical or high thoracic cord injury", why: "Correct. Loss of sympathetic tone gives hypotension with bradycardia and warm skin." },
        { text: "Haemorrhagic shock", why: "Would usually cause tachycardia and cool skin; still exclude bleeding.", errorType: "discrimination" },
        { text: "Cardiogenic shock", why: "No cardiac injury or failure signs are described.", errorType: "discrimination" },
        { text: "Septic shock", why: "Too early after injury and no infection.", errorType: "sequencing" },
        { text: "Spinal shock", why: "Spinal shock is loss of cord reflexes below the injury, not a circulatory state.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Hypotension with bradycardia and warm peripheries after cord injury points to neurogenic shock, but haemorrhage must still be actively excluded.",
      rule: "Low pressure, slow pulse, warm: think neurogenic.",
    },
    q4: {
      kind: "investigation",
      stem: "A 50-year-old man after a road crash has heart rate 140 per minute and blood pressure 70/40 mmHg despite blood transfusion. Extended FAST shows free fluid in the abdomen.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Immediate transfer to theatre for damage control laparotomy", why: "Correct. An unstable patient with intra-abdominal bleeding needs haemorrhage control, not a scan." },
        { text: "Whole-body CT", why: "For patients stable enough to travel to the scanner.", errorType: "sequencing" },
        { text: "Diagnostic peritoneal lavage", why: "FAST has already answered the question.", errorType: "application" },
        { text: "Repeat FAST in 30 minutes", why: "Delays control of bleeding.", errorType: "sequencing" },
        { text: "Large crystalloid boluses to normalise pressure", why: "Dilutes clotting factors and worsens bleeding.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Non-responders go to theatre or interventional radiology; responders go to CT.",
      rule: "Unstable and bleeding: theatre, not the scanner.",
    },
    q5: {
      kind: "management",
      stem: "A 29-year-old woman is brought in 40 minutes after a motorway crash with suspected pelvic fracture, heart rate 128 per minute and blood pressure 88/52 mmHg. A pelvic binder is in place.",
      lead: "Which drug should be given early?",
      options: [
        { text: "Tranexamic acid", why: "Correct. Early antifibrinolytic treatment reduces death from bleeding when given soon after injury." },
        { text: "Noradrenaline infusion", why: "Vasopressors do not replace lost volume and are not first-line in haemorrhagic shock.", errorType: "mechanism" },
        { text: "Vitamin K alone", why: "Slow, and only relevant to warfarin reversal.", errorType: "knowledge" },
        { text: "Large-volume crystalloid", why: "Dilutional coagulopathy; blood products are preferred.", errorType: "application" },
        { text: "Low molecular weight heparin", why: "An anticoagulant in active bleeding would be harmful.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Tranexamic acid early, with balanced blood products and rapid haemorrhage control; benefit falls with delay.",
      rule: "Bleeding trauma: tranexamic acid early.",
      safetyCritical: true,
    },
  },
  levels: {
    "High-energy injury transfers force to the body": { beginner: "A big impact injures the body" },
    "Vessels and organs bleed (haemorrhage)": { beginner: "Heavy bleeding, seen or hidden" },
    "Airway or chest injury fails oxygenation": { beginner: "Oxygen cannot get in" },
    "Brain injury raises intracranial pressure": { beginner: "The brain is squeezed" },
    "Tachycardia, cool peripheries, falling pressure and confusion": { beginner: "Fast pulse, cold skin, low pressure" },
    "Raised lactate, base deficit and injuries on CT": { beginner: "Tests and scans show the damage" },
    "Lethal triad: coagulopathy, hypothermia and acidosis": { beginner: "Blood stops clotting, body gets cold" },
    "Cardiac arrest, brain herniation or multi-organ failure": { beginner: "The body can fail completely" },
  },
  enquiry: {
    opening: "For decades, injured patients were given large volumes of clear fluid to bring the blood pressure back up; practice has moved sharply away from that.",
    questions: [
      {
        question: "What is the best mix and timing of blood products in trauma haemorrhage?",
        status: "debated",
        answer: {
          beginner: "Doctors agree that bleeding patients need blood rather than lots of salt water, but the best mix of blood parts, and whether to give whole blood, is still being studied.",
          student: "Early balanced transfusion of red cells, plasma and platelets with limited crystalloid is standard. Open questions include the exact ratio, the role of early fibrinogen concentrate or cryoprecipitate, pre-hospital blood, and whole blood.",
          advanced: "Trials of pre-hospital blood products and of fixed ratios have produced mixed results, partly because of survivor bias (patients who live long enough receive more plasma) and differences between systems. Viscoelastic test-guided transfusion is an alternative to fixed ratios, with uncertain effect on mortality.",
        },
        discriminate: "Does pre-hospital whole blood reduce early death from haemorrhage compared with component therapy in the same trauma system?",
        limits: "Survivor bias and differences between trauma systems make observational data hard to interpret.",
        claims: ["GMP-MTR-010"],
      },
    ],
  },
  sources: [S.ng39, S.ukGuidance, S.textbook],
  claims: [
    { id: "GMP-MTR-010", text: "Mechanisms of injury; haemorrhage into body spaces and compensatory physiology of haemorrhagic shock; airway and chest injuries including tension pneumothorax; primary and secondary brain injury and intracranial pressure; trauma-induced coagulopathy and the lethal triad; neurogenic shock; causes of early and late death; uncertainty about blood product strategies. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GMP-MTR-001", text: "Major trauma: destination usually a major trauma centre. Drug-assisted rapid sequence induction is the definitive airway if the patient cannot maintain airway or ventilation, ideally within 45 minutes of the call. Decompress suspected tension pneumothorax only with haemodynamic instability or severe respiratory compromise, by open thoracostomy then chest drain; occlusive dressing for open pneumothorax. Direct pressure for external bleeding, tourniquet if that fails in major limb trauma, pelvic binder for suspected pelvic bleeding after blunt high-energy trauma. Intravenous tranexamic acid as soon as possible with active or suspected bleeding, not after 3 hours unless hyperfibrinolysis. Rapidly reverse anticoagulation when bleeding: prothrombin complex concentrate for vitamin K antagonists (not plasma), haematology advice for others. Activate the major haemorrhage protocol on haemodynamic status and response to volume. Restrictive volume resuscitation until bleeding is controlled (less restrictive if brain injury dominates); no crystalloids for active bleeding in hospital; plasma to red cells 1:1, then switch to a protocol guided by coagulation results. Unstable and not responding: minimal imaging (chest and pelvis X-ray or FAST) to direct intervention; negative FAST does not exclude bleeding; immediate CT if responding or stable, without FAST first; whole-body CT for adults with blunt major trauma and suspected multiple injuries.", source: "nice-ng39", locator: "NG39 1.1.1, 1.2.1 to 1.2.3, 1.3.4 to 1.3.7, 1.4.1 to 1.4.5, 1.5.1 to 1.5.34", review: "unreviewed" },
    { id: "GMP-MTR-020", text: "<C>ABCDE primary survey with trauma team; blood gas, crossmatch, coagulation and fibrinogen; extended FAST and resuscitation-room radiographs; whole-body CT for stable patients; secondary and tertiary surveys; tourniquets and pelvic binder; airway with cervical spine protection and definitive airway at GCS 8 or less; decompression of tension pneumothorax and chest drain; major haemorrhage protocol with balanced blood products and limited crystalloid; tranexamic acid within 3 hours of injury; permissive hypotension except in traumatic brain injury; prevention of hypothermia and reversal of anticoagulants; damage control surgery and interventional radiology; major trauma centre transfer and critical care. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
