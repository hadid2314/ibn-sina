import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hypovolaemia and volume depletion in adults, with notes on children. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 * Shock, massive haemorrhage and dehydration in children are also covered by presentation pages.
 */
export const hypovolaemiaVolumeDepletion: TopicPage = {
  slug: "hypovolaemia-volume-depletion",
  vignette: {
    text:
      "An 81-year-old woman has had diarrhoea and vomiting for three days and has barely been drinking. She takes ramipril and furosemide. She is drowsy, her mouth is dry, her pulse is 112 per minute and her blood pressure 92/54 mmHg lying, falling to 70 systolic when sat up. She has passed little urine today. Urea is markedly raised, more than creatinine.",
    question: "Why is her heart racing, why has her urine almost stopped, and why has urea risen out of proportion to creatinine?",
    reveal:
      "Hypovolaemia from gastrointestinal losses, made worse by a diuretic and an ACE inhibitor. The loss of circulating volume lowers venous return and cardiac output; baroreceptors drive the heart rate up and constrict vessels, and the kidneys hold on to salt and water, so urine falls. Urea is reabsorbed with water in the tubules, so it rises more than creatinine (a pre-renal pattern). She needs a crystalloid fluid bolus with reassessment, a pause of the ramipril and furosemide, and monitoring of urine output and kidney function.",
  },
  summary: {
    beginner:
      "Hypovolaemia means there is not enough fluid in the blood vessels. It happens with bleeding, vomiting, diarrhoea, sweating, burns or too little drinking. The heart speeds up and the body saves water, but if too much is lost the blood pressure falls and organs such as the kidneys and brain stop working well. Treatment is to replace the right fluid and stop the loss.",
    student:
      "Hypovolaemia is reduced circulating (intravascular) volume. Causes: haemorrhage (external, gastrointestinal, ruptured aneurysm, trauma, obstetric); gastrointestinal losses; renal losses (diuretics, osmotic diuresis in hyperglycaemia, adrenal insufficiency); skin losses (burns, heat); third-space losses (pancreatitis, bowel obstruction, sepsis); poor intake. Features: thirst, dizziness, tachycardia, postural hypotension, prolonged capillary refill time (CRT), cool peripheries, oliguria, confusion; hypotension is late, especially in the young. Bloods show raised urea out of proportion to creatinine and a raised lactate when perfusion fails. Treatment: stop the loss, give an IV crystalloid bolus (for example 500 mL over under 15 minutes in adults) and reassess; blood products and haemorrhage control for bleeding.",
    advanced:
      "Volume depletion (loss of salt and water, low total body sodium) and dehydration (loss of water alone, raising plasma sodium) are distinct, though often mixed. Haemoglobin is initially normal in acute haemorrhage because whole blood is lost. Beta-blockers, pacemakers, pregnancy, athletes and older age blunt the tachycardic response, so a normal heart rate does not exclude major loss. Fluid responsiveness (passive leg raise, stroke volume change) is a better guide than static central venous pressure.",
  },
  normal: {
    beginner: "Blood vessels hold about 5 litres of blood. The kidneys and a thirst signal keep this amount steady.",
    student:
      "Total body water is about 60% of body weight in a young adult male, two thirds intracellular. Intravascular volume is maintained by sodium balance through the renin-angiotensin-aldosterone system (RAAS), antidiuretic hormone (ADH) and thirst; cardiac output is preload-dependent (Frank-Starling).",
    advanced: "Baroreceptors in the carotid sinus and aortic arch, and volume receptors in the atria, adjust sympathetic tone, ADH and natriuretic peptides within seconds to hours.",
  },
  keyPoints: [
    "Tachycardia, postural drop, cool peripheries, prolonged capillary refill and oliguria come before hypotension.",
    "Urea raised more than creatinine suggests a pre-renal cause.",
    "Adult fluid bolus: crystalloid, for example 500 mL over under 15 minutes, then reassess.",
    "Bleeding: stop the haemorrhage and replace with blood products, not litres of crystalloid.",
    "Pause diuretics, ACE inhibitors, ARBs and NSAIDs during acute volume depletion.",
  ],
  mechanism: [
    {
      id: "loss",
      kind: "trigger",
      label: "Loss of blood, salt and water, or poor intake",
      why: {
        beginner: "Fluid leaves faster than it is replaced: bleeding, vomiting, diarrhoea, burns, sweating or not drinking.",
        student: "Haemorrhage, gastrointestinal, renal, skin and third-space losses; older people, infants and those on diuretics are most vulnerable.",
      },
      claims: ["GM-HYPV-010"],
    },
    {
      id: "preload",
      kind: "process",
      label: "Falling venous return and cardiac output",
      from: [{ id: "loss", verb: "reduces", type: "causes" }],
      why: {
        beginner: "Less fluid returns to the heart, so it pumps less blood with each beat.",
        student: "Reduced preload lowers stroke volume along the Frank-Starling curve.",
      },
      claims: ["GM-HYPV-010"],
    },
    {
      id: "sympathetic",
      kind: "compensation",
      label: "Baroreflex: tachycardia and vasoconstriction",
      from: [{ id: "preload", verb: "triggers", type: "compensates" }],
      predict: "A fit 25-year-old loses a litre of blood. Will his lying blood pressure fall?",
      why: {
        beginner: "The body speeds the heart and squeezes vessels in skin and gut to keep blood pressure up for the brain and heart.",
        student: "Blood pressure is maintained until a large fraction of volume is lost; narrowed pulse pressure, tachycardia and cool, pale skin appear first.",
      },
      claims: ["GM-HYPV-010"],
    },
    {
      id: "renal",
      kind: "compensation",
      label: "RAAS and ADH conserve salt and water",
      from: [{ id: "preload", verb: "activates", type: "compensates" }],
      why: {
        beginner: "The kidneys save water and salt, so very little urine is made and the person feels thirsty.",
        student: "Aldosterone retains sodium; ADH retains water; urine is small in volume, concentrated and low in sodium.",
      },
      claims: ["GM-HYPV-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Tachycardia, postural hypotension, oliguria",
      from: [
        { id: "sympathetic", verb: "shows as", type: "causes" },
        { id: "renal", verb: "shows as", type: "causes" },
      ],
      why: {
        beginner: "A fast pulse, dizziness on standing, dry mouth, cold hands and little urine.",
        student: "Prolonged capillary refill, dry mucous membranes, reduced skin turgor (unreliable in older people), urine output below 0.5 mL/kg/hour.",
      },
      claims: ["GM-HYPV-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Urea raised out of proportion to creatinine; raised lactate",
      from: [{ id: "renal", verb: "is shown by", type: "reveals" }],
      why: "Urea is reabsorbed with water in the tubules; lactate rises when tissues switch to anaerobic metabolism. In haemorrhage haemoglobin falls only after fluid shifts or replacement.",
      claims: ["GM-HYPV-010"],
    },
    {
      id: "decomp",
      kind: "process",
      label: "Compensation fails: shock",
      from: [{ id: "sympathetic", verb: "when overwhelmed gives way to", type: "worsens" }],
      why: {
        beginner: "When too much is lost, blood pressure drops and organs stop getting enough oxygen.",
        student: "Hypotension, confusion, anuria and rising lactate mark decompensated hypovolaemic shock.",
      },
      claims: ["GM-HYPV-010"],
    },
    {
      id: "organ",
      kind: "complication",
      label: "Acute kidney injury, ischaemia, multi-organ failure",
      from: [{ id: "decomp", verb: "if prolonged causes", type: "risk" }],
      why: {
        beginner: "The kidneys, gut, heart and brain are damaged if low flow lasts too long.",
        student: "Pre-renal AKI can progress to acute tubular injury; myocardial ischaemia, gut ischaemia and the lethal triad (acidosis, hypothermia, coagulopathy) in haemorrhage.",
      },
      claims: ["GM-HYPV-010"],
    },
  ],
  mindMap: [
    { label: "Blood loss", items: ["Trauma", "Gastrointestinal bleeding", "Ruptured aneurysm", "Obstetric haemorrhage", "Postoperative bleeding"] },
    { label: "Salt and water loss", items: ["Vomiting", "Diarrhoea", "Stomas and fistulae", "Diuretics", "Osmotic diuresis", "Adrenal insufficiency", "Burns", "Heat"] },
    { label: "Third space", items: ["Pancreatitis", "Bowel obstruction", "Sepsis"] },
    { label: "Early signs", items: ["Tachycardia", "Postural drop", "Prolonged capillary refill", "Oliguria", "Thirst"] },
    { label: "Late signs", items: ["Hypotension", "Confusion", "Anuria", "Raised lactate"] },
    { label: "Treatment", items: ["Stop the loss", "Crystalloid bolus and reassess", "Blood products in haemorrhage", "Pause nephrotoxic drugs", "Fluid balance chart"] },
  ],
  presentation: {
    symptoms: [
      { text: "Thirst, dry mouth, dizziness on standing", node: "signs", presents: ["dehydration", "dizziness", "polydipsia-thirst"], claims: ["GM-HYPV-010"] },
      { text: "Reduced urine output", node: "renal", presents: ["oliguria-anuria"] },
      { text: "Vomiting, diarrhoea or bleeding as the cause", node: "loss", presents: ["vomiting", "diarrhoea", "haematemesis", "melaena", "massive-haemorrhage"] },
      { text: "Faints and falls in older people", node: "signs", presents: ["blackouts-and-faints", "falls"] },
    ],
    signs: [
      { text: "Tachycardia, postural hypotension, cool peripheries, prolonged capillary refill", node: "signs", presents: ["low-blood-pressure"] },
      { text: "Hypotension, confusion, mottled skin: decompensated shock", node: "decomp", presents: ["shock-presentation", "deteriorating-patient", "confusion-acute-and-chronic"] },
    ],
    labs: [
      { text: "Urea raised more than creatinine, raised lactate", node: "bloods" },
      { text: "Creatinine rising: acute kidney injury", node: "organ", presents: ["acute-kidney-injury-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment with observations, capillary refill and fluid balance",
        shows: {
          beginner: "Pulse, blood pressure lying and standing, skin, urine and how much fluid has gone in and out.",
          student: "Early warning score, lying and standing blood pressure, capillary refill, urine output by catheter if shocked; look for the source of loss.",
        },
        node: "signs",
        claims: ["GM-HYPV-001"],
      },
      { test: "Venous or arterial blood gas with lactate", shows: "Raised lactate and metabolic acidosis in hypoperfusion; haemoglobin and glucose at the bedside.", node: "bloods", claims: ["GM-HYPV-001", "GM-HYPV-020"] },
    ],
    confirmatory: [
      { test: "U&E, FBC, coagulation, group and save or crossmatch, glucose", shows: "Pre-renal pattern, AKI, electrolyte losses (low potassium with vomiting and diarrhoea), anaemia and coagulopathy in bleeding.", node: "bloods", claims: ["GM-HYPV-001", "GM-HYPV-020"] },
    ],
    definitive: [
      { test: "Investigation of the source (endoscopy, CT, ultrasound, focused assessment in trauma)", shows: "Identifies the bleeding point or cause of loss so it can be controlled.", node: "loss", claims: ["GM-HYPV-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE, oxygen if needed, two large-bore IV cannulae; stop external bleeding with pressure", claims: ["GM-HYPV-020"] },
      { action: "Non-haemorrhagic hypovolaemia: crystalloid bolus containing sodium in the 130 to 154 mmol/L range (for example 500 mL over under 15 minutes in adults; 10 mL/kg in children), then reassess and repeat if still needed", claims: ["GM-HYPV-001"] },
    ],
    firstLine: [
      { action: "Haemorrhage: activate the major haemorrhage protocol when appropriate, give blood and blood products, tranexamic acid in trauma, permissive hypotension until bleeding is controlled", claims: ["GM-HYPV-020"] },
      { action: "Pause diuretics, ACE inhibitors, ARBs, NSAIDs and metformin during acute volume depletion; treat vomiting and diarrhoea; replace potassium as needed", claims: ["GM-HYPV-020"] },
    ],
    definitive: [
      { action: "Control the source: endoscopy, surgery or interventional radiology for bleeding; treat the cause of other losses; then replacement plus maintenance fluids with a fluid balance chart and daily weight and U&E", claims: ["GM-HYPV-020"] },
    ],
    escalation: [
      { action: "No response to fluid, rising lactate or worsening AKI: senior and critical care review, invasive monitoring, vasopressors only once volume is restored; beware fluid overload in heart failure and older people", claims: ["GM-HYPV-020"] },
    ],
  },
  reasoning: [
    { answer: "Circulating volume is held steady by sodium balance, ADH, thirst and the baroreflex." },
    { answer: "Losses or poor intake exceed replacement and intravascular volume falls." },
    { answer: "Preload and cardiac output fall; tachycardia, vasoconstriction and salt and water retention compensate until they fail." },
    { answer: "Thirst, dizziness, tachycardia, postural drop, oliguria; hypotension and confusion late." },
    { answer: "Septic, cardiogenic, obstructive and anaphylactic shock; isolated hypernatraemic dehydration; adrenal crisis." },
    { answer: "Hypotension, confusion, anuria, raised lactate or ongoing bleeding." },
    { answer: "Replace the lost fluid type (blood for blood, salt and water for gut losses), stop the loss and reassess after each bolus." },
    { answer: "Heart failure, kidney failure, children, pregnancy, burns and haemorrhage change the fluid volume and type." },
  ],
  twist: {
    change: "A 24-year-old man is stabbed in the abdomen. Pulse 130, blood pressure 84/50 mmHg, and he is becoming pale and confused.",
    consequence: "This is haemorrhagic shock. Repeated crystalloid would dilute clotting factors and raise pressure enough to dislodge clot. Activate major haemorrhage, give blood products early, aim for permissive hypotension and get him to theatre for surgical control.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why urea rises more than creatinine in volume depletion.",
      prompt: "What do the tubules do with water and urea when ADH is high?",
      keyPoints: ["Low GFR raises both", "ADH increases water reabsorption", "Urea is reabsorbed with water", "Creatinine is not reabsorbed"],
      model: "Reduced renal perfusion lowers filtration so both rise, but in volume depletion ADH and slow tubular flow increase water reabsorption, and urea follows water back into the blood. Creatinine is not reabsorbed, so urea rises disproportionately.",
      rule: "Urea follows water back.",
    },
    q2: {
      kind: "recognition",
      stem: "A man on a beta-blocker has passed large volumes of dark stool. His pulse is 76 and his lying blood pressure is normal, but he feels faint when he stands.",
      prompt: "Why might his pulse be misleading?",
      keyPoints: ["Beta-blockade blunts tachycardia", "Postural symptoms suggest volume loss", "Melaena suggests upper GI bleeding", "Look at capillary refill, postural BP, urine output, lactate"],
      model: "The beta-blocker prevents a compensatory tachycardia, so a normal pulse does not exclude significant blood loss; the postural symptoms and melaena point to hypovolaemia from upper gastrointestinal bleeding.",
      answerLabel: "Beta-blockade masks tachycardia",
      rule: "Normal pulse does not mean normal volume.",
    },
    q3: {
      kind: "management",
      stem: "A 70-year-old with gastroenteritis is drowsy, BP 88/50 mmHg, pulse 115, capillary refill 4 seconds. There is no history of heart failure.",
      lead: "What is the most appropriate first fluid?",
      options: [
        { text: "500 mL crystalloid (for example Hartmann's or 0.9% sodium chloride) over under 15 minutes, then reassess", why: "Correct. A bolus of a sodium-containing crystalloid." },
        { text: "1 litre of 5% glucose over 8 hours", why: "Glucose redistributes into all compartments and does not resuscitate; too slow.", errorType: "knowledge" },
        { text: "Human albumin solution", why: "Not first line for resuscitation.", errorType: "sequencing" },
        { text: "Packed red cells", why: "No blood loss.", errorType: "application" },
        { text: "IV furosemide to improve urine output", why: "Worsens volume depletion.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Small fast boluses of crystalloid with reassessment after each one.",
      rule: "Bolus, reassess, repeat.",
    },
    q4: {
      kind: "investigation",
      stem: "A patient is tachycardic and oliguric after vomiting for three days. You want to know whether tissues are underperfused.",
      lead: "Which result is most useful?",
      options: [
        { text: "Serum lactate", why: "Correct. A raised lactate marks tissue hypoperfusion." },
        { text: "Haemoglobin", why: "Not a measure of perfusion; may be raised by haemoconcentration.", errorType: "discrimination" },
        { text: "C-reactive protein", why: "Inflammation, not perfusion.", errorType: "knowledge" },
        { text: "Serum albumin", why: "Not a marker of perfusion.", errorType: "knowledge" },
        { text: "Urine dipstick", why: "Shows concentration at best, not tissue perfusion.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Lactate rises with anaerobic metabolism and helps track response to fluid.",
      rule: "Lactate tracks perfusion.",
    },
    q5: {
      kind: "discrimination",
      stem: "A patient is hypotensive with cold peripheries, raised jugular venous pressure and crackles at both lung bases.",
      lead: "Which type of shock is most likely?",
      options: [
        { text: "Cardiogenic", why: "Correct. Raised JVP and pulmonary oedema with cold peripheries." },
        { text: "Hypovolaemic", why: "JVP would be low and the lungs clear.", errorType: "discrimination" },
        { text: "Septic", why: "Usually warm peripheries early, low JVP.", errorType: "discrimination" },
        { text: "Anaphylactic", why: "Expect urticaria, wheeze and low JVP.", errorType: "reading" },
        { text: "Neurogenic", why: "Bradycardia and warm peripheries after spinal injury.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The JVP separates pump failure from empty vessels; large fluid boluses would harm this patient.",
      rule: "High JVP: think pump, not volume.",
    },
  },
  levels: {
    "Loss of blood, salt and water, or poor intake": { beginner: "Fluid lost or not taken in" },
    "Falling venous return and cardiac output": { beginner: "Less blood reaches and leaves the heart" },
    "Baroreflex: tachycardia and vasoconstriction": { beginner: "Heart speeds up, vessels tighten" },
    "RAAS and ADH conserve salt and water": { beginner: "Kidneys save water and salt" },
    "Tachycardia, postural hypotension, oliguria": { beginner: "Fast pulse, dizzy on standing, little urine" },
    "Urea raised out of proportion to creatinine; raised lactate": { beginner: "Blood tests show the kidneys and tissues are short of flow" },
    "Compensation fails: shock": { beginner: "Blood pressure finally drops" },
    "Acute kidney injury, ischaemia, multi-organ failure": { beginner: "Organs get damaged" },
  },
  enquiry: {
    opening: "Two patients receive the same litre of fluid: one improves, the other gains only oedema. Clinicians still struggle to predict which is which.",
    questions: [
      {
        question: "Which crystalloid is best for resuscitation: balanced solutions or 0.9% sodium chloride?",
        status: "debated",
        answer: {
          beginner: "Salt water and fluids that are closer to blood are both used. Experts still argue whether one is better.",
          student: "Large volumes of 0.9% sodium chloride cause hyperchloraemic metabolic acidosis. Balanced solutions such as Hartmann's avoid this; large trials show at most small differences in kidney outcomes and death.",
          advanced: "Meta-analyses suggest a possible small benefit of balanced solutions in some groups, but effects vary with volume given and population, and 0.9% sodium chloride is still preferred in some settings such as raised intracranial pressure.",
        },
        discriminate: "Does the difference grow with the total volume of fluid given?",
        limits: "Most trial patients received modest volumes, and results in critical care may not transfer to ward patients.",
        claims: ["GM-HYPV-010"],
      },
    ],
  },
  sources: [S.cg174, S.ukGuidance, S.textbook],
  claims: [
    { id: "GM-HYPV-010", text: "Body water compartments; RAAS, ADH, thirst and baroreflex control of volume; Frank-Starling preload dependence; causes of volume loss; compensation and decompensation; signs of hypovolaemia and their limits (beta-blockade, age, athletes, pregnancy); urea to creatinine pattern; lactate; volume depletion versus dehydration; haemorrhage physiology and the lethal triad; evidence comparing balanced crystalloids with 0.9% sodium chloride. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-HYPV-001", text: "NICE CG174 (adults in hospital): assess fluid and electrolyte needs at every ward review and give IV fluids only when oral or enteral routes cannot meet them (the 5 Rs: resuscitation, routine maintenance, replacement, redistribution, reassessment). Signs that urgent fluid resuscitation may be needed: systolic BP below 100 mmHg, heart rate above 90, capillary refill over 2 seconds or cold peripheries, respiratory rate above 20, NEWS 5 or more, or a positive passive leg raise. Assess history, fluid status (pulse, BP, capillary refill, JVP, oedema, postural hypotension), NEWS, fluid balance, weight, FBC and U&E. Resuscitate with a crystalloid containing 130 to 154 mmol/L sodium, 500 mL over less than 15 minutes, reassessing with ABCDE and lactate or base excess. Routine maintenance: 25 to 30 mL/kg/day water with about 1 mmol/kg/day sodium, potassium and chloride and 50 to 100 g/day glucose (20 to 25 mL/kg/day if older, frail, with renal or cardiac failure, or at refeeding risk); do not add potassium to IV fluid bags (dangerous). Monitor at least daily U&E and fluid balance.", source: "nice-cg174", locator: "Recommendations 1.1.1 to 1.4.4", review: "unreviewed" },
    { id: "GM-HYPV-020", text: "ABCDE assessment, observations, capillary refill, postural blood pressure and fluid balance; blood gas with lactate; U&E, FBC, coagulation, crossmatch; source investigation; crystalloid bolus with sodium 130 to 154 mmol/L (500 mL over under 15 minutes in adults, 10 mL/kg in children) with reassessment; major haemorrhage protocol, blood products, tranexamic acid in trauma and permissive hypotension; pausing diuretics, ACE inhibitors, ARBs, NSAIDs and metformin; source control; replacement and maintenance fluids; critical care escalation and vasopressors only after volume restoration. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
