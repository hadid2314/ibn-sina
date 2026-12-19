import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Transfusion reactions: acute and delayed. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const transfusionReactions: TopicPage = {
  slug: "transfusion-reactions",
  vignette: {
    text:
      "A 68-year-old man is recovering on a surgical ward after a hip replacement. Ten minutes into a unit of red cells he becomes agitated and says he feels something terrible is about to happen. He has pain in his loins and at the cannula site. His temperature has risen to 38.9 °C, his pulse is 124 beats per minute and his blood pressure has fallen to 84/50 mmHg. The urine in his catheter bag has turned dark red-brown.",
    question: "What has gone wrong, and what is the first thing to do?",
    reveal:
      "An acute haemolytic transfusion reaction, most likely from ABO-incompatible red cells given because of an identification error. His own anti-A or anti-B antibodies have bound the donor cells and activated complement, bursting them inside the circulation and causing shock, haemoglobinuria, kidney injury and disseminated intravascular coagulation. Stop the transfusion immediately, keep the line open with sodium chloride 0.9% through a new giving set, check his identity against the unit, resuscitate, call for senior help and inform the transfusion laboratory.",
  },
  summary: {
    beginner:
      "A transfusion reaction is an unwanted effect of receiving blood. Most are mild: a slight temperature or an itchy rash. A few are dangerous: the body destroying the donated blood because it is the wrong group, a severe allergy, too much fluid for the heart, lung injury or an infected bag. The first step for any reaction is to stop the transfusion and check the patient and the bag.",
    student:
      "Acute reactions (within 24 hours): febrile non-haemolytic reaction (cytokines or antibodies to donor leucocytes); allergic reaction from urticaria to anaphylaxis (classically in IgA deficiency); acute haemolytic reaction (ABO incompatibility, preformed IgM, intravascular haemolysis, usually a clerical or bedside error); transfusion-associated circulatory overload (TACO); transfusion-related acute lung injury (TRALI, non-cardiogenic pulmonary oedema within 6 hours); bacterial contamination (especially platelets). Delayed reactions: delayed haemolytic reaction (anamnestic IgG to minor antigens such as Rh or Kidd, days later), transfusion-associated graft-versus-host disease (prevented by irradiated components), post-transfusion purpura, iron overload and transfusion-transmitted infection. For any suspected reaction: stop the transfusion, assess airway, breathing and circulation, check identity and the unit, keep venous access and decide whether it is mild or severe. Report serious reactions to the hospital transfusion team and the national haemovigilance scheme (SHOT).",
    advanced:
      "Presentations overlap in the first minutes: fever and hypotension may be haemolysis, sepsis from a contaminated unit or anaphylaxis, and breathlessness may be TACO, TRALI or allergy, so the initial response is the same and discrimination follows. Pulmonary complications, chiefly TACO, are now the leading cause of transfusion-related death reported in the UK, ahead of ABO incompatibility. The boundary between TACO and TRALI is not sharp and some patients have features of both.",
  },
  normal: {
    beginner: "Everyone's red cells carry markers that define their blood group, and the liquid part of the blood holds antibodies against the markers they do not have. Blood is matched so the recipient's antibodies do not attack the donor cells.",
    student:
      "ABO antigens are carbohydrates on red cells; people make naturally occurring IgM antibodies to the antigens they lack, without prior exposure. RhD and other antigens provoke IgG antibodies only after exposure by transfusion or pregnancy. Pre-transfusion testing comprises ABO and RhD group, an antibody screen and a crossmatch; the final bedside identity check is the last barrier.",
    advanced: "IgM anti-A and anti-B fix complement to the membrane attack complex, lysing cells in the vessel; IgG antibodies to most other antigens opsonise cells for removal by splenic macrophages, giving slower extravascular haemolysis.",
  },
  keyPoints: [
    "Any new symptom or change in observations during transfusion: stop the transfusion first.",
    "Check patient identity against the unit: wrong blood is usually a human error at sampling or at the bedside.",
    "ABO incompatibility: fever, loin pain, hypotension, dark urine within minutes.",
    "Breathless with raised blood pressure and fluid overload: TACO. Breathless with low blood pressure and fever within 6 hours: think TRALI.",
    "Anaphylaxis: adrenaline 500 micrograms intramuscularly (0.5 mL of 1 in 1000) in adults.",
    "Jaundice and a falling haemoglobin a week after transfusion: delayed haemolytic reaction.",
  ],
  mechanism: [
    {
      id: "unit",
      kind: "trigger",
      label: "A blood component is transfused",
      why: {
        beginner: "Donated blood brings foreign cells, proteins and extra fluid, and very rarely bacteria.",
        student: "Each reaction arises from one of these: donor red cell antigens, donor leucocytes and cytokines, donor plasma proteins and antibodies, the volume infused, or contaminating organisms.",
      },
      claims: ["HAEM-TR-010"],
    },
    {
      id: "abo",
      kind: "process",
      label: "Recipient IgM binds incompatible donor red cells",
      from: [{ id: "unit", verb: "if ABO-incompatible, meets preformed antibody, so", type: "causes" }],
      predict: "Complement is activated all the way to the membrane attack complex. Where will the red cells be destroyed, and what will appear in the urine?",
      why: {
        beginner: "If the wrong group is given, antibodies already in the patient's blood attack the donated cells at once.",
        student: "Naturally occurring anti-A or anti-B fixes complement and lyses donor cells intravascularly. Even a small volume can be fatal. Cytokine and complement fragments cause fever, hypotension and bronchospasm.",
      },
      claims: ["HAEM-TR-010"],
    },
    {
      id: "haemolysis",
      kind: "lab",
      label: "Intravascular haemolysis: haemoglobinuria, positive direct antiglobulin test",
      from: [{ id: "abo", verb: "bursts cells in the circulation, shown by", type: "reveals" }],
      why: {
        beginner: "The contents of the burst cells spill into the blood and urine, which turns dark.",
        student: "Free plasma haemoglobin, haemoglobinuria, raised bilirubin and lactate dehydrogenase, low haptoglobin, falling haemoglobin and a positive direct antiglobulin (Coombs) test.",
      },
      claims: ["HAEM-TR-010"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Shock, kidney injury and disseminated intravascular coagulation",
      from: [{ id: "haemolysis", verb: "with complement and cytokine release leads to", type: "risk" }],
      why: "Hypotension and free haemoglobin injure the renal tubules; red cell fragments and cytokines trigger widespread coagulation, with oozing from wounds and cannula sites.",
      claims: ["HAEM-TR-010"],
    },
    {
      id: "fever",
      kind: "symptom",
      label: "Fever and rigors",
      from: [
        { id: "unit", verb: "donor leucocyte cytokines or bacteria cause", type: "causes" },
        { id: "abo", verb: "also causes", type: "causes" },
      ],
      why: {
        beginner: "A mild temperature is common and usually harmless, but a high fever with shivering can signal wrong blood or an infected bag.",
        student: "Febrile non-haemolytic reactions are a diagnosis of exclusion. A marked rise in temperature, rigors or hypotension must raise haemolysis and bacterial contamination, which is most associated with platelets because they are stored at room temperature.",
      },
      claims: ["HAEM-TR-010"],
    },
    {
      id: "allergy",
      kind: "sign",
      label: "Urticaria, wheeze, angioedema, anaphylaxis",
      from: [{ id: "unit", verb: "donor plasma proteins trigger mast cells, causing", type: "causes" }],
      why: {
        beginner: "Some people are allergic to proteins in the donor's plasma. Usually this is just an itchy rash; rarely the airway swells and blood pressure collapses.",
        student: "IgE-mediated reaction to plasma proteins. Severe reactions are classically described in IgA-deficient recipients with anti-IgA antibodies.",
      },
      claims: ["HAEM-TR-010"],
    },
    {
      id: "taco",
      kind: "complication",
      label: "Circulatory overload (TACO)",
      from: [{ id: "unit", verb: "volume exceeds cardiac reserve, causing", type: "risk" }],
      why: {
        beginner: "Too much fluid too quickly overloads the heart and fluid backs up into the lungs.",
        student: "Hydrostatic pulmonary oedema with breathlessness, hypertension, raised jugular venous pressure and a positive fluid balance. Risk factors: older age, heart or renal failure, low body weight, low albumin, rapid or large-volume transfusion.",
      },
      claims: ["HAEM-TR-010"],
    },
    {
      id: "trali",
      kind: "complication",
      label: "Acute lung injury (TRALI)",
      from: [{ id: "unit", verb: "donor antibodies activate recipient neutrophils in the lung, causing", type: "risk" }],
      why: {
        beginner: "Antibodies in the donor's plasma make the patient's white cells damage the lungs, which leak fluid.",
        student: "Donor anti-HLA or anti-neutrophil antibodies, most often from plasma-rich components, cause permeability pulmonary oedema within 6 hours: hypoxia, bilateral infiltrates, often fever and hypotension, without fluid overload.",
      },
      claims: ["HAEM-TR-010"],
    },
    {
      id: "delayed",
      kind: "complication",
      label: "Delayed haemolysis days later",
      from: [{ id: "unit", verb: "re-exposes a sensitised recipient to a minor antigen, causing", type: "risk" }],
      why: {
        beginner: "Someone who met a blood marker before can make antibodies again over several days and slowly destroy the donated cells.",
        student: "An antibody from previous transfusion or pregnancy has fallen below the detection limit of the screen; re-exposure boosts IgG, giving extravascular haemolysis with jaundice, a falling haemoglobin and spherocytes several days to two weeks later.",
      },
      claims: ["HAEM-TR-010"],
    },
  ],
  mindMap: [
    { label: "Acute, immune", items: ["Acute haemolytic reaction", "Febrile non-haemolytic reaction", "Urticaria", "Anaphylaxis", "TRALI"] },
    { label: "Acute, non-immune", items: ["TACO", "Bacterial contamination", "Hyperkalaemia", "Hypocalcaemia from citrate", "Hypothermia"] },
    { label: "Delayed", items: ["Delayed haemolytic reaction", "Graft-versus-host disease", "Post-transfusion purpura", "Iron overload", "Transfusion-transmitted infection"] },
    { label: "First response", items: ["Stop the transfusion", "Airway, breathing, circulation", "Check identity and unit", "Keep the cannula with saline", "Call for help"] },
    { label: "Prevention", items: ["Positive patient identification", "Two-sample rule", "Irradiated components", "Slow rate and single-unit review", "Haemovigilance reporting"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fever, chills or rigors", node: "fever", presents: ["fever"] },
      { text: "Loin, chest or infusion-site pain; a sense of impending doom", node: "abo", presents: ["loin-pain"] },
      { text: "Breathlessness", node: "taco", presents: ["breathlessness"] },
      { text: "Itch and rash", node: "allergy", presents: ["pruritus", "allergy-allergic-reaction"] },
      { text: "Jaundice and tiredness a week after transfusion", node: "delayed", presents: ["jaundice"] },
    ],
    signs: [
      { text: "Hypotension and tachycardia", node: "shock", presents: ["shock-presentation", "low-blood-pressure"] },
      { text: "Hypertension, raised jugular venous pressure and basal crackles", node: "taco", presents: ["high-blood-pressure"] },
      { text: "Urticaria, wheeze, stridor or lip swelling", node: "allergy", presents: ["anaphylaxis-presentation", "wheeze"] },
      { text: "Oozing from cannula sites and wounds", node: "shock" },
      { text: "Hypoxia with fever and no signs of fluid overload", node: "trali", presents: ["deteriorating-patient"] },
    ],
    labs: [
      { text: "Dark urine positive for haemoglobin", node: "haemolysis" },
      { text: "Falling haemoglobin, raised bilirubin and lactate dehydrogenase, positive direct antiglobulin test", node: "haemolysis" },
      { text: "Bilateral infiltrates on chest radiograph", node: "trali" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Bedside: observations, identity check of patient, wristband, unit and compatibility label; inspect the unit",
        shows: {
          beginner: "Confirms whether the right blood is going into the right patient and how unwell they are.",
          student: "An identity mismatch points to ABO incompatibility and means another patient may be at risk from the paired error. Discolouration or clumps suggest contamination.",
        },
        node: "abo",
        claims: ["HAEM-TR-020"],
      },
      { test: "Full blood count, renal and liver function, coagulation screen with fibrinogen, urinalysis for haemoglobin", shows: "Haemolysis, kidney injury and disseminated intravascular coagulation.", node: "haemolysis", claims: ["HAEM-TR-020"] },
    ],
    confirmatory: [
      {
        test: "Repeat group, antibody screen and crossmatch on a fresh sample; direct antiglobulin test; return the unit and giving set to the laboratory",
        shows: {
          beginner: "The laboratory rechecks the patient's and the bag's blood groups and looks for antibodies stuck to red cells.",
          student: "Confirms or excludes serological incompatibility and identifies a new alloantibody in delayed reactions.",
        },
        node: "haemolysis",
        claims: ["HAEM-TR-020"],
      },
      { test: "Blood cultures from the patient, and culture of the unit, if fever is marked or there is shock", shows: "Bacterial contamination.", node: "fever", claims: ["HAEM-TR-020"] },
    ],
    definitive: [
      { test: "Respiratory symptoms: chest radiograph, arterial blood gas, fluid balance review, natriuretic peptide and echocardiography as needed", shows: "Separates overload (TACO) from lung injury (TRALI).", node: "taco", claims: ["HAEM-TR-020"] },
      { test: "Severe allergic reaction: serum mast cell tryptase and IgA level", shows: "Supports anaphylaxis and detects IgA deficiency.", node: "allergy", claims: ["HAEM-TR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stop the transfusion; assess airway, breathing and circulation; keep venous access with sodium chloride 0.9% through a new giving set; check identity and the unit; call for senior help", claims: ["HAEM-TR-020"] },
      { action: "Anaphylaxis: adrenaline 500 micrograms intramuscularly (0.5 mL of 1 in 1000), high-flow oxygen, intravenous fluids; repeat adrenaline after 5 minutes if no improvement", claims: ["HAEM-TR-020"] },
      { action: "Suspected acute haemolysis or contamination: do not restart; fluid resuscitation to maintain urine output, broad-spectrum antibiotics if sepsis is possible, inform the transfusion laboratory and haematologist, involve critical care", claims: ["HAEM-TR-020"] },
    ],
    firstLine: [
      { action: "Mild isolated fever or mild urticaria with otherwise stable observations: paracetamol or an antihistamine; restart at a slower rate with close observation if the patient remains well", claims: ["HAEM-TR-020"] },
      { action: "TACO: sit upright, oxygen, intravenous furosemide, stop or slow further transfusion", claims: ["HAEM-TR-020"] },
      { action: "TRALI: stop the transfusion, oxygen and ventilatory support; diuretics are not helpful", claims: ["HAEM-TR-020"] },
    ],
    definitive: [
      { action: "Report serious reactions and errors to the hospital transfusion team and national haemovigilance schemes; record the reaction and any new antibody in the notes and give the patient an antibody card", claims: ["HAEM-TR-020"] },
      { action: "Prevention: positive patient identification at sampling and at the bedside, assessment of TACO risk before each transfusion, single-unit transfusion with review in non-bleeding adults", claims: ["HAEM-TR-001", "HAEM-TR-020"] },
    ],
    escalation: [
      { action: "Special requirements for future transfusion: irradiated components for those at risk of graft-versus-host disease, washed components or IgA-deficient donors after severe allergic reactions, antigen-negative blood where an alloantibody is found", claims: ["HAEM-TR-020"] },
    ],
  },
  reasoning: [
    { answer: "Blood group antigens and the antibodies against them are matched before transfusion so donor cells survive." },
    { answer: "The recipient reacts to donor cells, proteins or antibodies, the volume is too great, or the unit is contaminated." },
    { answer: "Haemolysis with shock and kidney injury, allergy up to anaphylaxis, pulmonary oedema from overload or lung injury, or sepsis." },
    { answer: "A change in observations or new symptoms during or within hours of transfusion; or jaundice and anaemia days later." },
    { answer: "For fever: febrile non-haemolytic reaction, haemolysis, contamination, the underlying illness. For breathlessness: TACO, TRALI, anaphylaxis." },
    { answer: "Hypotension, loin pain, dark urine, stridor or wheeze, hypoxia, high fever with rigors." },
    { answer: "Stop, resuscitate, check identity, then classify as mild or severe and treat the specific mechanism." },
    { answer: "Severity of observations, identity mismatch, fluid status, timing after transfusion and type of component." },
  ],
  twist: {
    change: "An 84-year-old woman weighing 45 kg with heart failure is given two units of red cells over three hours for chronic anaemia. An hour later she is breathless with a blood pressure of 178/96 mmHg, a raised jugular venous pressure and crackles to the mid-zones. She has no fever.",
    consequence: "Transfusion-associated circulatory overload. She had several risk factors that should have prompted a slower, single-unit transfusion with review. Sit her up, give oxygen and intravenous furosemide, and report the event.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why an ABO-incompatible transfusion causes immediate intravascular haemolysis, whereas a reaction to a Kidd antigen typically appears a week later.",
      prompt: "Compare the antibodies involved.",
      keyPoints: ["Anti-A and anti-B are preformed IgM", "IgM fixes complement and lyses cells in the vessel", "Minor antigen antibodies are IgG made after exposure", "Memory response takes days; cells removed in the spleen"],
      model: "Anti-A and anti-B are present from infancy without prior exposure and are IgM, which activates complement to the membrane attack complex, lysing donor cells at once in the circulation. Antibodies to antigens such as Kidd are IgG formed after an earlier transfusion or pregnancy; they may be undetectable at crossmatch, are boosted over several days on re-exposure and coat cells for removal by the spleen.",
      rule: "Preformed IgM: minutes. Recalled IgG: days.",
    },
    q2: {
      kind: "recognition",
      stem: "Four hours after a transfusion of fresh frozen plasma, a 50-year-old woman with no heart disease becomes acutely breathless. Her temperature is 38.4 °C, blood pressure 92/58 mmHg, jugular venous pressure not raised, and the chest radiograph shows bilateral infiltrates.",
      prompt: "What is the most likely diagnosis?",
      keyPoints: ["Onset within 6 hours of transfusion", "Plasma-rich component", "Hypotension and fever rather than hypertension", "No evidence of fluid overload"],
      model: "Transfusion-related acute lung injury. Donor antibodies have activated her neutrophils in the pulmonary capillaries, causing non-cardiogenic pulmonary oedema. Treatment is supportive; diuretics do not help.",
      answerLabel: "TRALI",
      rule: "Wet lungs, dry patient, low pressure: TRALI.",
    },
    q3: {
      kind: "management",
      stem: "Fifteen minutes into a red cell transfusion a patient develops rigors, back pain and a blood pressure of 80/45 mmHg.",
      lead: "What is the first action?",
      options: [
        { text: "Stop the transfusion", why: "Correct. Stopping limits the volume of incompatible or contaminated blood given; everything else follows." },
        { text: "Slow the transfusion and give paracetamol", why: "Appropriate only for a mild isolated fever; these are features of a severe reaction.", errorType: "threshold" },
        { text: "Give intravenous furosemide", why: "Treats overload, which does not cause rigors and hypotension.", errorType: "discrimination" },
        { text: "Send a repeat crossmatch and await the result", why: "Needed, but not before stopping the infusion.", errorType: "sequencing" },
        { text: "Remove the cannula", why: "Venous access must be kept for resuscitation.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Stop, assess, check identity, keep access with saline, call for help.",
      rule: "If in doubt, stop the blood.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A woman who has had three children receives two units of red cells after surgery. Eight days later she is jaundiced, her haemoglobin has fallen back to its pre-transfusion level and the direct antiglobulin test is positive.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Delayed haemolytic transfusion reaction", why: "Correct. A recalled IgG alloantibody, from sensitisation in pregnancy, has destroyed the donor cells." },
        { text: "ABO incompatibility", why: "Presents within minutes with shock and haemoglobinuria.", errorType: "discrimination" },
        { text: "Transfusion-transmitted hepatitis", why: "Would not appear in eight days or cause a positive antiglobulin test.", errorType: "mechanism" },
        { text: "Post-operative bleeding", why: "Does not cause jaundice or a positive antiglobulin test.", errorType: "reading" },
        { text: "Febrile non-haemolytic reaction", why: "Occurs during transfusion and causes no haemolysis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Previous pregnancy or transfusion sensitises; the antibody screen can be negative before the boost.",
      rule: "Jaundice a week after blood: delayed haemolysis.",
    },
    q5: {
      kind: "management",
      stem: "Shortly after a platelet transfusion starts, a patient develops widespread urticaria, lip swelling, wheeze and a blood pressure of 76/40 mmHg. The transfusion has been stopped.",
      lead: "What is the next step?",
      options: [
        { text: "Adrenaline 500 micrograms intramuscularly", why: "Correct. This is anaphylaxis; intramuscular adrenaline is the first-line drug." },
        { text: "Intravenous chlorphenamine alone", why: "Antihistamines treat skin symptoms and are not first-line for anaphylaxis.", errorType: "sequencing" },
        { text: "Intravenous hydrocortisone alone", why: "Slow in onset and not life-saving.", errorType: "sequencing" },
        { text: "Intravenous furosemide", why: "Would worsen hypotension; this is not overload.", errorType: "discrimination" },
        { text: "Adrenaline 500 micrograms intravenously", why: "The intramuscular route is used outside specialist settings; an intravenous bolus risks arrhythmia.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Airway or circulatory compromise with skin changes after exposure is anaphylaxis: intramuscular adrenaline, oxygen and fluids.",
      rule: "Anaphylaxis: intramuscular adrenaline first.",
      safetyCritical: true,
    },
  },
  levels: {
    "A blood component is transfused": { beginner: "Donated blood is given" },
    "Recipient IgM binds incompatible donor red cells": { beginner: "The body attacks wrong-group blood" },
    "Intravascular haemolysis: haemoglobinuria, positive direct antiglobulin test": { beginner: "Red cells burst; urine turns dark" },
    "Shock, kidney injury and disseminated intravascular coagulation": { beginner: "Low blood pressure, kidney damage, bleeding" },
    "Fever and rigors": { beginner: "Temperature and shivering" },
    "Urticaria, wheeze, angioedema, anaphylaxis": { beginner: "Itchy rash up to severe allergy" },
    "Circulatory overload (TACO)": { beginner: "Too much fluid for the heart" },
    "Acute lung injury (TRALI)": { beginner: "The lungs leak fluid" },
    "Delayed haemolysis days later": { beginner: "Donated cells destroyed a week on" },
  },
  enquiry: {
    opening: "Two of the most serious reactions both fill the lungs with fluid, and at the bedside they can be hard to tell apart.",
    questions: [
      {
        question: "Are TACO and TRALI really separate conditions?",
        status: "debated",
        answer: {
          beginner: "One is caused by too much fluid and the other by damage to the lungs, and textbooks treat them as different. In real patients the two can happen together, and doctors do not always agree which one they are seeing.",
          student: "TACO is hydrostatic oedema and responds to diuretics; TRALI is permeability oedema from neutrophil activation and does not. Clues are blood pressure, fluid balance, jugular venous pressure, fever and response to diuresis, but critically ill patients often have features of both.",
          advanced: "Current thinking favours a two-hit model for TRALI, in which a primed pulmonary endothelium from the underlying illness is tipped over by a factor in the component, and recognises overlap cases in which lung injury and overload coexist. Case definitions have been revised more than once, and haemovigilance schemes classify some cases as indeterminate.",
        },
        discriminate: "Does a prompt fall in oxygen requirement after diuresis reliably separate overload from lung injury?",
        limits: "There is no single diagnostic test for either condition; classification relies on clinical judgement and case definitions.",
        claims: ["HAEM-TR-010"],
      },
    ],
  },
  sources: [S.ng24, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAEM-TR-010", text: "ABO and other red cell antigens and antibodies; pre-transfusion testing; mechanisms and features of acute haemolytic, febrile non-haemolytic, allergic and anaphylactic reactions, TACO, TRALI, bacterial contamination, delayed haemolytic reaction and transfusion-associated graft-versus-host disease; intravascular versus extravascular haemolysis; overlap between TACO and TRALI. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAEM-TR-001", text: "NICE NG24: monitor condition and vital signs before, during and after transfusion to detect acute reactions, in a setting with staff able to manage them; consider electronic patient identification; restrictive red cell thresholds (70 g/L, target 70 to 90 g/L; 80 g/L with acute coronary syndrome) and single-unit transfusion with clinical reassessment and haemoglobin check in adults who are not bleeding; tranexamic acid (typically 1 g IV) before surgery with any bleeding risk.", source: "nice-ng24", locator: "Recommendations 1.3.1 to 1.3.3, 1.5.1 to 1.5.3, 1.6.1, 1.6.2, 1.13.1, 1.13.2, 1.14.1", review: "unreviewed" },
    { id: "HAEM-TR-020", text: "Immediate response to a suspected reaction (stop the transfusion, assess, check identity and unit, keep venous access, call for help); laboratory investigation including repeat group and crossmatch, direct antiglobulin test, haemolysis and coagulation screens, cultures, tryptase and IgA; management of mild reactions with paracetamol or antihistamine and cautious restart; intramuscular adrenaline 500 micrograms for anaphylaxis in adults; resuscitation and antibiotics for suspected haemolysis or contamination; furosemide for TACO and supportive care for TRALI; haemovigilance reporting; identification checks, TACO risk assessment and single-unit transfusion; irradiated, washed or antigen-negative components. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
