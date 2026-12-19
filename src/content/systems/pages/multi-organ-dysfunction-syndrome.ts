import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Multi-organ dysfunction syndrome (MODS) in adults. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 * Sepsis, ARDS, acute kidney injury and shock have their own pages.
 */
export const multiOrganDysfunctionSyndrome: TopicPage = {
  slug: "multi-organ-dysfunction-syndrome",
  vignette: {
    text:
      "A 58-year-old man is admitted to intensive care with severe acute pancreatitis. Over 48 hours he needs more and more oxygen and then a ventilator, his urine output falls to almost nothing despite fluids, he needs noradrenaline to keep his blood pressure up, his platelets fall and his bilirubin rises. His blood cultures are negative.",
    question: "Why are organs far from the pancreas failing one after another, when none of them was injured directly?",
    reveal:
      "Multi-organ dysfunction syndrome. A severe local injury released inflammatory mediators into the bloodstream, causing a body-wide response: leaky capillaries, vasodilatation, microvascular clotting and cells that cannot use oxygen properly. Lungs, kidneys, circulation, clotting and liver fail in sequence. Treatment supports each organ while the cause is controlled; the number of failing organs predicts the risk of death.",
  },
  summary: {
    beginner:
      "Multi-organ dysfunction means that two or more of the body's organs, such as the lungs, kidneys, heart and liver, stop working properly at the same time after a serious illness or injury. It is caused by the body's own runaway inflammation rather than direct damage to each organ. Patients need intensive care to support each organ while the underlying cause is treated.",
    student:
      "Multi-organ dysfunction syndrome (MODS) is progressive, potentially reversible dysfunction of two or more organ systems in an acutely ill patient, such that homeostasis cannot be maintained without intervention. Triggers: sepsis (commonest), major trauma, burns, severe acute pancreatitis, haemorrhagic shock with massive transfusion, cardiac arrest and major surgery. Organ involvement: respiratory (acute respiratory distress syndrome (ARDS)), cardiovascular (vasopressor-dependent shock), renal (acute kidney injury (AKI)), hepatic (cholestasis), haematological (thrombocytopenia, disseminated intravascular coagulation (DIC)), neurological (delirium, coma) and gut (ileus, barrier failure). Severity is scored with the Sequential Organ Failure Assessment (SOFA). Management: treat the cause (antibiotics and source control), restore perfusion, and support each organ in critical care.",
    advanced:
      "Primary MODS follows direct organ injury; secondary MODS follows a systemic host response. Autopsy studies show surprisingly little cell death in failing organs, suggesting adaptive 'hibernation' with mitochondrial dysfunction and bioenergetic shutdown, which may explain recovery of organ function in survivors. Immune paralysis can follow the initial hyperinflammation, predisposing to secondary infection. No targeted anti-inflammatory therapy has improved survival.",
  },
  normal: {
    beginner: "After an injury or infection, inflammation stays local, fights the problem and then switches off.",
    student:
      "Local inflammation is balanced by anti-inflammatory signals (IL-10, cortisol, the vagal anti-inflammatory reflex). Endothelium regulates vascular tone, permeability and clotting; mitochondria use delivered oxygen to make ATP.",
    advanced: "Organ function depends on matched oxygen delivery and use at the microcirculatory level, not just on global blood pressure.",
  },
  keyPoints: [
    "Two or more failing organ systems after a major insult: sepsis, trauma, burns, pancreatitis, shock.",
    "The cause is a systemic host response, not direct injury to each organ.",
    "Track it with SOFA components: PaO2/FiO2, platelets, bilirubin, mean arterial pressure and vasopressors, Glasgow Coma Scale, creatinine and urine output.",
    "Mortality rises with each additional failing organ.",
    "Treat the cause and support organs; there is no specific drug for MODS.",
  ],
  mechanism: [
    {
      id: "insult",
      kind: "trigger",
      label: "Major insult: sepsis, trauma, burns, pancreatitis, shock",
      why: {
        beginner: "A severe infection, injury, burn or inflamed pancreas starts the process.",
        student: "Pathogen- and damage-associated molecular patterns (PAMPs and DAMPs) activate innate immunity through pattern-recognition receptors.",
      },
      claims: ["GM-MODS-010"],
    },
    {
      id: "sirs",
      kind: "process",
      label: "Dysregulated systemic inflammation",
      from: [{ id: "insult", verb: "releases mediators that cause", type: "causes" }],
      why: {
        beginner: "Inflammation spreads through the whole body instead of staying where it is needed.",
        student: "Cytokines (TNF, IL-1, IL-6), complement and neutrophil activation drive fever or hypothermia, tachycardia and leucocytosis or leucopenia.",
      },
      claims: ["GM-MODS-010"],
    },
    {
      id: "endothelium",
      kind: "process",
      label: "Endothelial injury: leak, vasodilatation, microthrombosis",
      from: [{ id: "sirs", verb: "damages the endothelium, causing", type: "causes" }],
      predict: "If vessels leak and dilate everywhere, what happens to blood pressure and to the lungs after large volumes of fluid?",
      why: {
        beginner: "Vessels become leaky and floppy, and tiny clots block small vessels.",
        student: "Glycocalyx shedding, nitric oxide excess and tissue factor expression lead to oedema, distributive shock and DIC.",
      },
      claims: ["GM-MODS-010"],
    },
    {
      id: "cellular",
      kind: "process",
      label: "Microcirculatory and mitochondrial failure",
      from: [{ id: "endothelium", verb: "together with direct cytokine effects causes", type: "causes" }],
      why: {
        beginner: "Cells cannot get or use oxygen properly, even when blood pressure is restored.",
        student: "Shunting in the microcirculation and impaired oxidative phosphorylation cause cytopathic hypoxia and organ dysfunction.",
      },
      claims: ["GM-MODS-010"],
    },
    {
      id: "organs",
      kind: "sign",
      label: "Hypoxaemia, hypotension, oliguria, confusion, jaundice",
      from: [{ id: "cellular", verb: "shows as", type: "causes" }],
      why: {
        beginner: "Breathing worsens, blood pressure drops, urine dries up, the person becomes confused and may turn yellow.",
        student: "ARDS, vasopressor-dependent shock, AKI, delirium, ischaemic cholestasis, ileus and stress ulceration.",
      },
      claims: ["GM-MODS-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Raised lactate, creatinine, bilirubin; low platelets; low PaO2/FiO2",
      from: [{ id: "organs", verb: "is measured by", type: "reveals" }],
      why: "These are the components of organ scores such as SOFA; a rising score signals worsening dysfunction.",
      claims: ["GM-MODS-020"],
    },
    {
      id: "immunoparalysis",
      kind: "process",
      label: "Compensatory immune suppression",
      from: [{ id: "sirs", verb: "is followed by", type: "compensates" }],
      why: {
        beginner: "After the storm the immune system becomes worn out, so new infections take hold easily.",
        student: "Lymphocyte apoptosis and reduced antigen presentation raise the risk of ventilator-associated and line infections.",
      },
      claims: ["GM-MODS-010"],
    },
    {
      id: "death",
      kind: "complication",
      label: "Secondary infection, prolonged critical illness, death",
      from: [
        { id: "organs", verb: "with more organs failing raises risk of", type: "risk" },
        { id: "immunoparalysis", verb: "leads to", type: "risk" },
      ],
      why: {
        beginner: "The more organs that fail, the higher the chance of dying; survivors often have long-lasting weakness.",
        student: "Mortality climbs with each failing organ; survivors face intensive care unit-acquired weakness, cognitive impairment and post-intensive care syndrome.",
      },
      claims: ["GM-MODS-010"],
    },
  ],
  mindMap: [
    { label: "Triggers", items: ["Sepsis", "Major trauma", "Burns", "Acute pancreatitis", "Haemorrhagic shock", "Cardiac arrest", "Major surgery"] },
    { label: "Organs", items: ["Lung: ARDS", "Circulation: shock", "Kidney: AKI", "Liver: cholestasis", "Blood: DIC", "Brain: delirium", "Gut: ileus"] },
    { label: "Mechanisms", items: ["Cytokine storm", "Endothelial leak", "Microthrombosis", "Mitochondrial failure", "Immune paralysis"] },
    { label: "Scoring", items: ["SOFA", "Early warning score on the ward"] },
    { label: "Support", items: ["Source control", "Ventilation", "Vasopressors", "Renal replacement", "Blood products", "Nutrition"] },
  ],
  presentation: {
    symptoms: [
      { text: "Increasing breathlessness and oxygen requirement", node: "organs", presents: ["breathlessness"], claims: ["GM-MODS-010"] },
      { text: "Confusion, drowsiness or agitation", node: "organs", presents: ["confusion-acute-and-chronic", "decreased-loss-of-consciousness"] },
      { text: "Falling urine output", node: "organs", presents: ["oliguria-anuria"] },
    ],
    signs: [
      { text: "Rising early warning score: tachycardia, tachypnoea, hypotension", node: "organs", presents: ["deteriorating-patient", "shock-presentation", "low-blood-pressure"] },
      { text: "Jaundice", node: "organs", presents: ["jaundice"] },
      { text: "Bleeding from lines, bruising or petechiae", node: "endothelium", presents: ["bruising", "purpuric-petechial-rash"] },
    ],
    labs: [
      { text: "Raised lactate, creatinine and bilirubin, low platelets, prolonged clotting, low PaO2/FiO2", node: "labs", presents: ["acute-kidney-injury-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment and early warning score; arterial blood gas with lactate",
        shows: {
          beginner: "How sick the patient is and whether the lungs and tissues are getting enough oxygen.",
          student: "Hypoxaemia, metabolic acidosis and raised lactate; the PaO2/FiO2 ratio grades lung injury.",
        },
        node: "labs",
        claims: ["GM-MODS-001", "GM-MODS-020"],
      },
      { test: "FBC, U&E, liver function, coagulation, fibrinogen, glucose", shows: "Thrombocytopenia, AKI, cholestasis and DIC pattern.", node: "labs", claims: ["GM-MODS-020"] },
    ],
    confirmatory: [
      { test: "Blood and other cultures, imaging for a source (chest X-ray, ultrasound, CT)", shows: "The cause: infection, collection, ischaemic bowel, pancreatitis.", node: "insult", claims: ["GM-MODS-020"] },
    ],
    definitive: [
      { test: "Serial organ scoring (SOFA) and monitoring in critical care", shows: "Trend of organ dysfunction and response to treatment; guides escalation and prognosis.", node: "organs", claims: ["GM-MODS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Recognise early, escalate to senior and critical care teams; oxygen, IV access, fluid resuscitation guided by response", claims: ["GM-MODS-001", "GM-MODS-020"] },
      { action: "If sepsis is suspected: cultures then broad-spectrum antibiotics without delay; find and control the source", claims: ["GM-MODS-001", "GM-MODS-020"] },
    ],
    firstLine: [
      { action: "Circulation: vasopressor (noradrenaline first line) to maintain perfusion pressure once fluid-replete, with arterial and central lines", claims: ["GM-MODS-020"] },
      { action: "Lungs: lung-protective ventilation with low tidal volumes, prone positioning in severe ARDS", claims: ["GM-MODS-020"] },
    ],
    definitive: [
      { action: "Kidney: renal replacement therapy for refractory acidosis, hyperkalaemia, fluid overload or uraemia; blood products for bleeding with DIC; enteral nutrition; glucose control", claims: ["GM-MODS-020"] },
      { action: "Prevent complications: VTE prophylaxis, stress ulcer prophylaxis where indicated, sedation holds, early mobilisation, line and ventilator care bundles", claims: ["GM-MODS-020"] },
    ],
    escalation: [
      { action: "Refractory failure: further organ support (for example extracorporeal membrane oxygenation in selected cases); discuss goals of care and ceilings of treatment with the patient where possible and their family; plan rehabilitation for survivors", claims: ["GM-MODS-020"] },
    ],
  },
  reasoning: [
    { answer: "Inflammation is normally local and self-limiting, and organs depend on intact endothelium and mitochondria." },
    { answer: "A major insult triggers an uncontrolled, body-wide inflammatory response." },
    { answer: "Endothelial leak, vasodilatation, microthrombosis and cellular energy failure disable distant organs." },
    { answer: "Rising oxygen needs, hypotension, oliguria, confusion, jaundice and bleeding in an already sick patient." },
    { answer: "Single-organ disease, drug toxicity (paracetamol), thrombotic microangiopathy, adrenal crisis, haemophagocytic lymphohistiocytosis." },
    { answer: "Rising lactate, need for vasopressors, falling PaO2/FiO2, anuria or falling GCS." },
    { answer: "Remove the cause and buy time by supporting each failing organ until the response settles." },
    { answer: "Number and trajectory of failing organs, frailty and the patient's wishes shape escalation and ceilings of care." },
  ],
  twist: {
    change: "A woman in intensive care with MODS has jaundice, very high ferritin, persistent fever, falling platelets and splenomegaly despite treatment of her pneumonia.",
    consequence: "Consider haemophagocytic lymphohistiocytosis, an uncontrolled immune activation that mimics MODS but needs specific immunosuppressive treatment; check ferritin, triglycerides, fibrinogen and seek haematology advice.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why organ function can fail even when blood pressure and oxygen saturation have been restored.",
      prompt: "Think about the microcirculation and the mitochondria.",
      keyPoints: ["Microvascular shunting and microthrombi", "Endothelial leak causes tissue oedema", "Mitochondria cannot use oxygen (cytopathic hypoxia)", "Global numbers do not show local delivery or use"],
      model: "Restoring global pressure and saturation does not guarantee oxygen reaches or is used by cells. Microthrombi and shunting bypass capillary beds, oedema lengthens diffusion distances and damaged mitochondria cannot use the oxygen delivered, so cells still lack energy.",
      rule: "Pressure is not perfusion.",
    },
    q2: {
      kind: "recognition",
      stem: "Two days after a laparotomy for perforated bowel, a man needs 60% oxygen, noradrenaline and has had 50 mL of urine in 6 hours. Platelets have fallen to 60 × 10^9/L.",
      prompt: "What is happening?",
      keyPoints: ["Respiratory failure", "Vasopressor-dependent shock", "Acute kidney injury", "Thrombocytopenia", "Four systems after an abdominal source: MODS"],
      model: "Multi-organ dysfunction from abdominal sepsis: respiratory, cardiovascular, renal and haematological failure. Look for an undrained source and escalate organ support.",
      answerLabel: "Multi-organ dysfunction syndrome",
      rule: "Count the organs.",
    },
    q3: {
      kind: "management",
      stem: "A patient with MODS from abdominal sepsis has a CT showing an undrained pelvic abscess. He is on antibiotics and noradrenaline.",
      lead: "Which step most improves his chance of recovery?",
      options: [
        { text: "Drainage of the abscess (source control)", why: "Correct. Organ support buys time but cannot succeed while the source persists." },
        { text: "Increase noradrenaline only", why: "Treats the number, not the cause.", errorType: "application" },
        { text: "High-dose steroids to switch off inflammation", why: "No proven survival benefit in MODS as a whole; does not remove the source.", errorType: "knowledge" },
        { text: "Change to a different antibiotic and wait", why: "Antibiotics penetrate abscesses poorly; drainage is needed.", errorType: "mechanism" },
        { text: "Large further fluid boluses", why: "Risks fluid overload and worsening lung injury in leaky vessels.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Source control is the key cause-directed treatment.",
      rule: "Support the organs, remove the source.",
    },
    q4: {
      kind: "investigation",
      stem: "An ICU team wants to track whether a patient's multi-organ dysfunction is improving day by day.",
      lead: "What is the best tool?",
      options: [
        { text: "Serial SOFA score", why: "Correct. Combines respiratory, coagulation, liver, cardiovascular, neurological and renal measures." },
        { text: "Daily C-reactive protein alone", why: "Reflects inflammation, not organ function.", errorType: "discrimination" },
        { text: "Daily chest X-ray", why: "Assesses only one organ.", errorType: "application" },
        { text: "Single admission lactate", why: "One value cannot track a trend across organs.", errorType: "reading" },
        { text: "White cell count", why: "Non-specific; not an organ function measure.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "SOFA scores six systems and its change over time tracks prognosis.",
      rule: "Score the organs serially.",
    },
    q5: {
      kind: "discrimination",
      stem: "A previously well 20-year-old has acute liver failure with encephalopathy, AKI and lactic acidosis two days after a large paracetamol ingestion.",
      lead: "What best distinguishes this from MODS due to sepsis?",
      options: [
        { text: "A direct toxic liver injury with a specific antidote and transplant pathway", why: "Correct. The cause is a hepatotoxin; acetylcysteine and early liver unit referral change the outcome." },
        { text: "Presence of AKI", why: "AKI occurs in both.", errorType: "discrimination" },
        { text: "Raised lactate", why: "Occurs in both.", errorType: "discrimination" },
        { text: "Confusion", why: "Occurs in both.", errorType: "discrimination" },
        { text: "Age under 30", why: "Age does not separate the causes.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Organ failure with a specific, treatable cause needs cause-specific treatment alongside support.",
      rule: "Always look for a cause with its own treatment.",
    },
  },
  levels: {
    "Major insult: sepsis, trauma, burns, pancreatitis, shock": { beginner: "A serious infection or injury" },
    "Dysregulated systemic inflammation": { beginner: "Inflammation spreads through the body" },
    "Endothelial injury: leak, vasodilatation, microthrombosis": { beginner: "Vessels leak, widen and clot" },
    "Microcirculatory and mitochondrial failure": { beginner: "Cells cannot get or use oxygen" },
    "Hypoxaemia, hypotension, oliguria, confusion, jaundice": { beginner: "Organs start failing" },
    "Raised lactate, creatinine, bilirubin; low platelets; low PaO2/FiO2": { beginner: "Blood tests show organ damage" },
    "Compensatory immune suppression": { beginner: "Immune system becomes worn out" },
    "Secondary infection, prolonged critical illness, death": { beginner: "New infections, long illness or death" },
  },
  enquiry: {
    opening: "Organs that fail completely in MODS often recover fully in survivors, and post-mortem studies show little cell death in them.",
    questions: [
      {
        question: "Is organ failure in MODS damage, or a protective shutdown?",
        status: "debated",
        answer: {
          beginner: "Some scientists think the organs switch themselves down to survive, like hibernation, rather than being destroyed.",
          student: "Little necrosis at autopsy and recovery in survivors suggest organ dysfunction may partly reflect an adaptive reduction in cellular metabolism driven by mitochondrial changes.",
          advanced: "If shutdown is adaptive, forcing oxygen delivery or metabolic activity could be harmful, which may explain why goal-directed supranormal delivery failed. Measuring mitochondrial function at the bedside is not yet possible.",
        },
        discriminate: "Do patients whose mitochondrial biogenesis recovers earlier regain organ function sooner?",
        limits: "Most mechanistic data come from animal models and small human tissue studies.",
        claims: ["GM-MODS-010"],
      },
    ],
  },
  sources: [S.ng253, S.ukGuidance, S.textbook],
  claims: [
    { id: "GM-MODS-010", text: "Definition of MODS; triggers; PAMPs, DAMPs and cytokine cascades; endothelial glycocalyx injury, nitric oxide and tissue factor; microcirculatory shunting and mitochondrial dysfunction (cytopathic hypoxia); organ manifestations; compensatory immune suppression; mortality rising with organ number; post-intensive care syndrome; mimics such as HLH and paracetamol hepatotoxicity; hypotheses of adaptive organ shutdown. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-MODS-001", text: "Adults 16 and over (not pregnant or recently pregnant), hospital settings: grade risk with history, examination and NEWS2 using clinical judgement (7 or more high, 5 to 6 medium, 1 to 4 low, 0 very low); a single parameter scoring 3 needs high-priority review by FY2 or above; mottled or ashen skin, non-blanching rash or cyanosis, or deterioration, raise risk above the score. Recalculate every 30 minutes (high), hourly (medium), 4 to 6 hours (low). Take microbiological and blood samples before antimicrobials. High risk: urgent FY2+ assessment; venous gas with glucose and lactate, blood culture, FBC, CRP, U&E, creatinine, LFTs, clotting, consider procalcitonin; broad-spectrum IV antibiotics within 1 hour of the NEWS2 score; IV fluid bolus within 1 hour unless contraindicated, isotonic crystalloid (balanced such as Hartmann's, or 0.9% saline), 250 mL ideally over 10 to 15 minutes, repeat to 1,000 mL total with reassessment, then senior advice. Vasopressors after discussion with critical care, possibly peripherally. No response within 1 hour: senior decision maker attends, critical care involved. Medium risk with lactate over 2 mmol/L or AKI: treat as high risk; otherwise review within 1 hour and consider deferring antibiotics up to 3 hours (low risk up to 6 hours).", source: "nice-ng253", locator: "Recommendations 1.6.1 to 1.6.5, 1.8.1 to 1.8.9, 1.8.11, 1.8.15 to 1.8.23", review: "unreviewed" },
    { id: "GM-MODS-020", text: "Early recognition and escalation; ABCDE and early warning scores; blood gas, lactate, bloods, coagulation, cultures and source imaging; SOFA scoring; prompt antibiotics and source control in sepsis; fluid guided by response; noradrenaline first-line vasopressor; lung-protective ventilation and prone positioning; renal replacement therapy indications; blood products in DIC; nutrition, VTE and stress ulcer prophylaxis, care bundles and early mobilisation; ECMO in selected cases; goals of care and rehabilitation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
