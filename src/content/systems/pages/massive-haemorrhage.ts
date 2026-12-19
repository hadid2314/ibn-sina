import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Massive haemorrhage as a presentation: how blood loss leads to shock and coagulopathy, the main sources, and the first-hour response. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const massiveHaemorrhage: TopicPage = {
  slug: "massive-haemorrhage",
  vignette: {
    text:
      "A 42-year-old motorcyclist is brought to the emergency department after a collision at speed. He is pale, cold and sweaty, and is becoming drowsy. Heart rate is 132 per minute and blood pressure 84/50 mmHg. His pelvis is painful and he has a deformed thigh. There is no external bleeding. A point-of-care haemoglobin is 128 g/L.",
    question: "Why is he shocked when his haemoglobin is nearly normal, and what must happen in the first minutes?",
    reveal:
      "He is in haemorrhagic shock from concealed bleeding into the pelvis and thigh. Haemoglobin stays near normal at first because whole blood is lost; it falls only once fluid shifts in or crystalloid dilutes it. Call the trauma team, activate the major haemorrhage protocol, splint the pelvis with a binder and the femur with traction, get large-bore access, give blood and plasma early with tranexamic acid, keep him warm and move quickly to control the source in theatre or interventional radiology.",
  },
  summary: {
    beginner:
      "Massive haemorrhage means losing so much blood so quickly that the body cannot keep blood flowing to the organs. The heart races and the skin goes cold, and then the blood pressure falls. Without fast action to stop the bleeding and replace the lost blood, the person can die within an hour.",
    student:
      "Massive haemorrhage is life-threatening bleeding needing rapid blood transfusion; definitions in terms of volume lost or units transfused vary, and recognition should be clinical. Sources: trauma (external, chest, abdomen, pelvis, long bones), gastrointestinal bleeding, obstetric haemorrhage, ruptured aortic aneurysm and surgical bleeding. Compensation (tachycardia, vasoconstriction, narrowed pulse pressure) hides early loss; hypotension is late. Blood loss, dilution and hypoperfusion cause coagulopathy, acidosis and hypothermia, which worsen one another. Management: control catastrophic external bleeding first, call for help and activate the major haemorrhage protocol, two large-bore cannulae or intraosseous access, send group and crossmatch, give red cells with plasma and later platelets and fibrinogen replacement rather than large volumes of crystalloid, tranexamic acid early in trauma (within 3 hours of injury), keep warm, correct calcium, reverse anticoagulants, and control the source by surgery, interventional radiology or endoscopy.",
    advanced:
      "Trauma-induced coagulopathy begins early, before dilution, driven by tissue injury and shock through activation of protein C and fibrinolysis; this is why early plasma and tranexamic acid help. Permissive hypotension (accepting a lower blood pressure until bleeding is controlled) reduces clot disruption but is avoided in traumatic brain injury, where cerebral perfusion matters more. Viscoelastic testing can guide component therapy faster than laboratory clotting tests. Older people, beta-blocker users and fit young adults may not mount a tachycardia, and pregnant women compensate well until late.",
  },
  normal: {
    beginner: "The heart pumps blood round a closed circuit. As long as there is enough blood in the circuit, the organs get the oxygen they need.",
    student:
      "Tissue oxygen delivery depends on cardiac output and arterial oxygen content. Cardiac output needs adequate venous return; blood volume is about 70 mL/kg in adults. Baroreceptors detect falling pressure and trigger sympathetic tachycardia and vasoconstriction.",
    advanced: "Haemostasis depends on adequate platelets, fibrinogen, calcium, temperature and pH, all of which fall in massive bleeding.",
  },
  keyPoints: [
    "Recognise shock clinically: tachycardia, cold peripheries and confusion come before hypotension.",
    "A near-normal haemoglobin does not exclude massive bleeding.",
    "Stop catastrophic external bleeding first, then activate the major haemorrhage protocol.",
    "Give blood and plasma early; avoid large volumes of crystalloid.",
    "Tranexamic acid early in trauma; control the source quickly.",
  ],
  mechanism: [
    {
      id: "volume",
      kind: "trigger",
      label: "Circulating volume keeps the organs perfused",
      why: {
        beginner: "Enough blood in the circulation means enough oxygen reaches every organ.",
        student: "Venous return sets cardiac output; oxygen delivery depends on output and haemoglobin.",
      },
      claims: ["HAP-MH-010"],
    },
    {
      id: "trauma",
      kind: "process",
      label: "Traumatic bleeding: external, chest, abdomen, pelvis, long bones",
      from: [{ id: "volume", verb: "is drained by", type: "causes" }],
      why: {
        beginner: "Injuries can bleed outside the body or hide large amounts of blood inside it.",
        student: "Concealed sites: haemothorax, intraperitoneal and retroperitoneal bleeding, pelvic fractures and femoral fractures.",
      },
      claims: ["HAP-MH-010"],
    },
    {
      id: "nontrauma",
      kind: "process",
      label: "Non-traumatic bleeding: gut, obstetric, aneurysm, surgical",
      from: [{ id: "volume", verb: "is drained by", type: "causes" }],
      why: {
        beginner: "Major bleeding can also come from the stomach or bowel, after childbirth, from a burst artery or after an operation.",
        student: "Variceal or ulcer bleeding, postpartum and antepartum haemorrhage, ruptured abdominal aortic aneurysm, postoperative bleeding; anticoagulants make all worse.",
      },
      claims: ["HAP-MH-010"],
    },
    {
      id: "compensate",
      kind: "compensation",
      label: "Sympathetic response holds blood pressure at first",
      from: [
        { id: "trauma", verb: "triggers", type: "compensates" },
        { id: "nontrauma", verb: "triggers", type: "compensates" },
      ],
      why: {
        beginner: "The heart speeds up and vessels in the skin and gut tighten to keep blood going to the brain and heart.",
        student: "Tachycardia, vasoconstriction, narrowed pulse pressure and rising respiratory rate keep blood pressure near normal until loss is large.",
      },
      claims: ["HAP-MH-010"],
    },
    {
      id: "shock",
      kind: "sign",
      label: "Shock: tachycardia, cold skin, confusion, then hypotension",
      from: [{ id: "compensate", verb: "when overwhelmed gives way to", type: "causes" }],
      why: {
        beginner: "When the body can no longer make up for the loss, pressure falls and the person becomes confused and grey.",
        student: "Prolonged capillary refill, low urine output, agitation or drowsiness; hypotension is a late sign of large loss.",
      },
      claims: ["HAP-MH-010"],
    },
    {
      id: "coagulopathy",
      kind: "process",
      label: "Coagulopathy, acidosis and hypothermia feed each other",
      from: [
        { id: "trauma", verb: "with tissue injury drives", type: "worsens" },
        { id: "shock", verb: "through poor perfusion drives", type: "worsens" },
      ],
      why: {
        beginner: "Blood that is cold, acidic and short of clotting proteins cannot clot, so bleeding gets worse.",
        student: "Loss and dilution of factors and platelets, low fibrinogen, low ionised calcium, lactic acidosis and heat loss impair clot formation; early fibrinolysis adds to it in trauma.",
      },
      claims: ["HAP-MH-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "High lactate, low fibrinogen; haemoglobin may be normal early",
      from: [{ id: "coagulopathy", verb: "is shown by", type: "reveals" }],
      predict: "A patient has just lost a large volume of blood. Why might the first haemoglobin be normal?",
      why: {
        beginner: "The blood that is left has the usual concentration at first, so the count can look fine while the volume is low.",
        student: "Whole blood is lost, so concentration is preserved until fluid shifts or infusions dilute it. Lactate and base deficit reflect hypoperfusion; fibrinogen falls early; viscoelastic tests show clot weakness.",
      },
      claims: ["HAP-MH-010", "HAP-MH-020"],
    },
    {
      id: "arrest",
      kind: "complication",
      label: "Cardiac arrest from hypovolaemia",
      from: [{ id: "shock", verb: "if bleeding continues ends in", type: "risk" }],
      why: "Without volume the heart has nothing to pump: pulseless electrical activity. Treat the cause with blood and source control.",
      claims: ["HAP-MH-010", "HAP-MH-020"],
    },
    {
      id: "organ",
      kind: "complication",
      label: "Organ injury and transfusion complications",
      from: [{ id: "coagulopathy", verb: "together with large transfusion risks", type: "risk" }],
      why: {
        beginner: "Organs starved of oxygen can be damaged, and large transfusions bring their own risks.",
        student: "Acute kidney injury, multiorgan failure; transfusion-associated circulatory overload, transfusion-related acute lung injury, hyperkalaemia and hypocalcaemia from citrate.",
      },
      claims: ["HAP-MH-010", "HAP-MH-020"],
    },
  ],
  mindMap: [
    { label: "Trauma", items: ["External wounds", "Haemothorax", "Intra-abdominal", "Pelvic fracture", "Femoral fracture"] },
    { label: "Non-trauma", items: ["Upper GI bleeding (ulcer, varices)", "Lower GI bleeding", "Postpartum haemorrhage", "Ruptured aortic aneurysm", "Ectopic pregnancy", "Postoperative bleeding"] },
    { label: "Lethal cycle", items: ["Coagulopathy", "Acidosis", "Hypothermia", "Hypocalcaemia"] },
    { label: "Red flags", items: ["Tachycardia with cold peripheries", "Falling consciousness", "Hypotension (late)", "Anticoagulant use", "Ongoing visible loss"] },
    { label: "Key actions", items: ["Direct pressure and tourniquet", "Pelvic binder", "Major haemorrhage protocol", "Blood and plasma early", "Tranexamic acid in trauma", "Warm and give calcium", "Source control"] },
    { label: "Key tests", items: ["Group and crossmatch", "Blood gas with lactate", "FBC and clotting with fibrinogen", "Viscoelastic tests", "FAST or CT"] },
  ],
  presentation: {
    symptoms: [
      { text: "Mechanism of injury or a source: vomiting blood, black stools, bleeding after birth, sudden abdominal or back pain", node: "nontrauma", presents: ["major-trauma", "haematemesis", "melaena", "bleeding-postpartum", "abdominal-pain", "back-pain"] },
      { text: "Faintness, thirst, breathlessness, anxiety", node: "compensate", presents: ["dizziness", "breathlessness"] },
      { text: "Anticoagulant or antiplatelet use", node: "coagulopathy", presents: ["patient-on-anti-coagulant-therapy", "patient-on-anti-platelet-therapy"] },
    ],
    signs: [
      { text: "Tachycardia, raised respiratory rate, cold clammy skin, prolonged capillary refill", node: "compensate", presents: ["shock-presentation"] },
      { text: "Hypotension and falling conscious level", node: "shock", presents: ["low-blood-pressure", "decreased-loss-of-consciousness"] },
      { text: "Visible bleeding; pelvic, abdominal, chest or thigh injury; distended tender abdomen", node: "trauma" },
      { text: "Pallor and low temperature", node: "coagulopathy", presents: ["pallor-of-the-skin-and-conjunctiva"] },
    ],
    labs: [
      { text: "Raised lactate and base deficit", node: "labs" },
      { text: "Prolonged clotting times and low fibrinogen", node: "labs" },
      { text: "Haemoglobin normal early, falling later", node: "labs" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Group and crossmatch, FBC, coagulation screen with fibrinogen, renal function, calcium",
        shows: {
          beginner: "Blood type for transfusion and how well the blood is clotting.",
          student: "Sent with the first cannula. Repeat regularly to guide component replacement.",
        },
        node: "labs",
        claims: ["HAP-MH-020"],
      },
      { test: "Blood gas with lactate, haemoglobin, potassium and ionised calcium", shows: "Perfusion, acidosis and rapid trends.", node: "labs", claims: ["HAP-MH-020"] },
    ],
    confirmatory: [
      { test: "Viscoelastic testing where available", shows: "Clot strength and fibrinolysis in real time.", node: "coagulopathy", claims: ["HAP-MH-020"] },
      { test: "Trauma, unstable and not responding: only the imaging needed to direct intervention (FAST, chest and pelvic X-ray); a negative FAST does not exclude bleeding", shows: "Free fluid, haemothorax, pelvic fracture.", node: "trauma", claims: ["HAP-MH-001"] },
    ],
    definitive: [
      { test: "CT with contrast if stable enough, or straight to theatre, interventional radiology or endoscopy", shows: "The bleeding source, and the route to stop it.", node: "nontrauma", claims: ["HAP-MH-001", "HAP-MH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Control catastrophic external bleeding first: direct pressure, haemostatic dressings, tourniquet; splint the pelvis with a binder", claims: ["HAP-MH-001", "HAP-MH-020"] },
      { action: "Call for senior help and activate the major haemorrhage protocol; two large-bore cannulae or intraosseous access", claims: ["HAP-MH-001", "HAP-MH-020"] },
    ],
    firstLine: [
      { action: "Transfuse early: emergency group O red cells (RhD negative for women of childbearing potential) until group-specific blood is available, with plasma, then platelets and fibrinogen replacement guided by tests", claims: ["HAP-MH-001", "HAP-MH-020"] },
      { action: "Tranexamic acid as early as possible in trauma, not after 3 hours unless hyperfibrinolysis; no crystalloid for active bleeding in hospital; keep warm; give calcium", claims: ["HAP-MH-001", "HAP-MH-020"] },
      { action: "Reverse anticoagulants rapidly: prothrombin complex concentrate for warfarin (not plasma); haematology advice for other anticoagulants", claims: ["HAP-MH-001"] },
    ],
    definitive: [
      { action: "Control the source: damage control surgery, interventional radiology, endoscopy, obstetric procedures or aneurysm repair", claims: ["HAP-MH-020"] },
    ],
    escalation: [
      { action: "Critical care after haemostasis; stand down the protocol when bleeding is controlled; watch for transfusion complications and report them", claims: ["HAP-MH-020"] },
    ],
  },
  reasoning: [
    { answer: "Adequate circulating volume maintains cardiac output and oxygen delivery." },
    { answer: "Blood is lost faster than the body can compensate, from trauma or a non-traumatic source." },
    { answer: "Sympathetic compensation fails, causing shock; coagulopathy, acidosis and hypothermia worsen the bleeding." },
    { answer: "Tachycardia, cold peripheries, confusion and finally hypotension, with or without visible bleeding." },
    { answer: "By likelihood and danger: trauma (chest, abdomen, pelvis, long bones), gastrointestinal bleeding, obstetric haemorrhage, ruptured aortic aneurysm, ectopic pregnancy, postoperative bleeding." },
    { answer: "Falling conscious level, hypotension, ongoing loss, anticoagulation, older age or beta-blockers masking tachycardia." },
    { answer: "Stop external bleeding, activate the protocol, replace blood with balanced products, tranexamic acid in trauma, prevent the lethal cycle, control the source." },
    { answer: "Head injury changes the blood pressure target; pregnancy changes the source and team; anticoagulation adds reversal." },
  ],
  twist: {
    change: "The motorcyclist also has a severe head injury with a reduced conscious level and an unequal pupil.",
    consequence: "Permissive hypotension is no longer appropriate: the brain needs adequate perfusion pressure, so blood pressure targets are higher, while bleeding control and blood products continue. Neurosurgical input is needed alongside haemorrhage control.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why patients with massive haemorrhage develop a coagulopathy that worsens their bleeding.",
      prompt: "What happens to clotting factors, temperature and pH?",
      keyPoints: ["Factors, platelets and fibrinogen are lost", "Crystalloid dilutes what remains", "Hypoperfusion causes acidosis; exposure causes hypothermia", "Acidosis and cold impair enzymes; more bleeding follows"],
      model: "Bleeding removes clotting factors, platelets and fibrinogen, and clear fluids dilute what remains. Poor perfusion causes lactic acidosis, and exposure and cold fluids cause hypothermia; both slow clotting enzymes and platelet function. In trauma, tissue injury and shock also activate fibrinolysis early. Weaker clotting increases bleeding, which deepens the shock: a self-reinforcing cycle.",
      rule: "Cold, acidic, diluted blood does not clot.",
    },
    q2: {
      kind: "recognition",
      stem: "A 77-year-old man with known aortic aneurysm collapses with sudden back pain. He is pale and clammy, heart rate 120, blood pressure 80/45 mmHg.",
      prompt: "What is happening and what is the priority?",
      keyPoints: ["Back or abdominal pain with collapse", "Known aneurysm", "Haemorrhagic shock", "Activate major haemorrhage protocol and get vascular surgery immediately"],
      model: "Ruptured abdominal aortic aneurysm. Call for help, activate the major haemorrhage protocol, accept a lower blood pressure while he remains conscious, and get the vascular team for immediate repair.",
      answerLabel: "Ruptured aortic aneurysm",
      rule: "Aneurysm plus pain plus shock: rupture until proven otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A trauma patient is shocked. FAST scan is negative and the chest X-ray is clear. There is no external bleeding. The pelvis is unstable and the thighs are normal.",
      lead: "Where is the blood most likely to be?",
      options: [
        { text: "Pelvis and retroperitoneum", why: "Correct. Unstable pelvic fracture can bleed heavily into the pelvis and retroperitoneum, which FAST does not show well." },
        { text: "Chest", why: "A clear chest X-ray makes a large haemothorax unlikely.", errorType: "reading" },
        { text: "Free intraperitoneal blood", why: "FAST is negative.", errorType: "reading" },
        { text: "Thigh", why: "The thighs are normal.", errorType: "reading" },
        { text: "The bleeding has stopped", why: "Ongoing shock means ongoing loss until proven otherwise.", errorType: "application" },
      ],
      correct: 0,
      explanation: "The five places for blood: on the floor, chest, abdomen, pelvis and long bones. With the others excluded, an unstable pelvis is the source: apply a binder and arrange embolisation or packing.",
      rule: "Blood on the floor and four more: chest, abdomen, pelvis, long bones.",
    },
    q4: {
      kind: "investigation",
      stem: "A man with heavy haematemesis has a heart rate of 125 but a haemoglobin of 135 g/L.",
      lead: "Which result best reflects the severity of his blood loss right now?",
      options: [
        { text: "Raised lactate on a blood gas", why: "Correct. Lactate reflects tissue hypoperfusion." },
        { text: "Haemoglobin", why: "Concentration is preserved early after whole blood loss.", errorType: "mechanism" },
        { text: "Mean cell volume", why: "Unchanged by acute loss.", errorType: "knowledge" },
        { text: "Platelet count", why: "Falls later and does not reflect perfusion.", errorType: "reading" },
        { text: "Serum ferritin", why: "Reflects iron stores, not acute loss.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Haemoglobin lags behind acute loss. Clinical signs and lactate or base deficit show how shocked the patient is.",
      rule: "Early bleeding: trust the patient and the lactate, not the Hb.",
    },
    q5: {
      kind: "management",
      stem: "A man is brought in after a machinery accident with arterial bleeding spurting from a deep thigh wound. He is talking.",
      lead: "What is the first action?",
      options: [
        { text: "Control the bleeding with direct pressure and a tourniquet", why: "Correct. Catastrophic haemorrhage is controlled before airway and breathing." },
        { text: "Insert two large-bore cannulae", why: "Important, but losing blood while doing it is avoidable.", errorType: "sequencing" },
        { text: "Assess the airway", why: "He is talking; catastrophic bleeding comes first.", errorType: "sequencing" },
        { text: "Send blood for crossmatch", why: "Follows haemorrhage control.", errorType: "sequencing" },
        { text: "Give a crystalloid bolus", why: "Dilutes clotting factors and does not stop the loss.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "In trauma the sequence starts with catastrophic haemorrhage control, then airway, breathing and circulation.",
      rule: "Catastrophic bleeding first: then ABC.",
      safetyCritical: true,
    },
  },
  levels: {
    "Circulating volume keeps the organs perfused": { beginner: "Enough blood keeps organs fed" },
    "Traumatic bleeding: external, chest, abdomen, pelvis, long bones": { beginner: "Bleeding from injuries" },
    "Non-traumatic bleeding: gut, obstetric, aneurysm, surgical": { beginner: "Bleeding from illness, birth or surgery" },
    "Sympathetic response holds blood pressure at first": { beginner: "The body hides the loss at first" },
    "Shock: tachycardia, cold skin, confusion, then hypotension": { beginner: "Racing heart, cold skin, falling pressure" },
    "Coagulopathy, acidosis and hypothermia feed each other": { beginner: "The blood stops clotting" },
    "High lactate, low fibrinogen; haemoglobin may be normal early": { beginner: "Tests show poor perfusion" },
    "Cardiac arrest from hypovolaemia": { beginner: "The heart stops" },
    "Organ injury and transfusion complications": { beginner: "Organ damage and transfusion problems" },
  },
  enquiry: {
    opening: "For decades bleeding patients were given litres of clear fluid first. Practice has moved towards giving blood and plasma early and as little crystalloid as possible.",
    questions: [
      {
        question: "Why might raising blood pressure quickly with clear fluid make bleeding worse?",
        status: "debated",
        answer: {
          beginner: "Extra fluid can push off fresh clots and water down the blood's clotting proteins.",
          student: "Higher pressure can dislodge fragile clots, and crystalloid dilutes factors, platelets and haemoglobin and cools the patient. Permissive hypotension accepts a lower pressure until the source is controlled.",
          advanced: "The balance between perfusing organs and preserving clot is uncertain: the best pressure target, how long it can safely last and which patients benefit are still debated, and head injury is a clear exception.",
        },
        discriminate: "Trials comparing pressure targets in defined injury groups, measuring both bleeding and organ injury, would separate clot protection from hypoperfusion harm.",
        limits: "Evidence comes largely from penetrating trauma and may not apply to blunt injury, older patients or non-traumatic bleeding.",
        claims: ["HAP-MH-010"],
      },
    ],
  },
  sources: [S.ng39, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAP-MH-010", text: "Blood volume and oxygen delivery, sources of concealed bleeding, sympathetic compensation and late hypotension, trauma-induced coagulopathy (dilution, acidosis, hypothermia, hypocalcaemia, fibrinolysis), early preservation of haemoglobin concentration, lactate as a perfusion marker, hypovolaemic cardiac arrest, transfusion complications, and the rationale and limits of permissive hypotension. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAP-MH-001", text: "Major trauma: destination usually a major trauma centre. Drug-assisted rapid sequence induction is the definitive airway if the patient cannot maintain airway or ventilation, ideally within 45 minutes of the call. Decompress suspected tension pneumothorax only with haemodynamic instability or severe respiratory compromise, by open thoracostomy then chest drain; occlusive dressing for open pneumothorax. Direct pressure for external bleeding, tourniquet if that fails in major limb trauma, pelvic binder for suspected pelvic bleeding after blunt high-energy trauma. Intravenous tranexamic acid as soon as possible with active or suspected bleeding, not after 3 hours unless hyperfibrinolysis. Rapidly reverse anticoagulation when bleeding: prothrombin complex concentrate for vitamin K antagonists (not plasma), haematology advice for others. Activate the major haemorrhage protocol on haemodynamic status and response to volume. Restrictive volume resuscitation until bleeding is controlled (less restrictive if brain injury dominates); no crystalloids for active bleeding in hospital; plasma to red cells 1:1, then switch to a protocol guided by coagulation results. Unstable and not responding: minimal imaging (chest and pelvis X-ray or FAST) to direct intervention; negative FAST does not exclude bleeding; immediate CT if responding or stable, without FAST first; whole-body CT for adults with blunt major trauma and suspected multiple injuries.", source: "nice-ng39", locator: "NG39 1.5.1 to 1.5.34 (major trauma only)", review: "unreviewed" },
    { id: "HAP-MH-020", text: "Catastrophic haemorrhage control before airway, pelvic binder, major haemorrhage protocol activation, large-bore or intraosseous access, group and crossmatch and serial tests, emergency group O red cells (RhD negative for women of childbearing potential), early plasma then platelets and fibrinogen, tranexamic acid within 3 hours of injury in trauma, limiting crystalloid, warming, calcium, anticoagulant reversal, viscoelastic testing, FAST and imaging, source control, critical care and stand-down. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
