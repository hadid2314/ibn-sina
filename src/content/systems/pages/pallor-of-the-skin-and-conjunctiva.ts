import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pallor of the skin and conjunctiva as a presentation: how colour is produced, why it fades, and how to tell anaemia from vasoconstriction and other causes. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const pallorOfTheSkinAndConjunctiva: TopicPage = {
  slug: "pallor-of-the-skin-and-conjunctiva",
  vignette: {
    text:
      "A 2-year-old boy is brought to the GP because his grandmother thinks he looks pale. He is a fussy eater who drinks a great deal of cow's milk from a bottle through the day. He is active and growing along his centile. The insides of his lower eyelids and his palms look pale. There are no bruises, no rash, no enlarged lymph nodes and no enlarged liver or spleen.",
    question: "What is the likely cause of his pallor, and what serious cause must be excluded?",
    reveal:
      "Pale conjunctivae and palms in a well toddler with a heavy cow's milk intake point to iron deficiency anaemia: cow's milk is low in iron, fills the child up so he eats less iron-rich food, and can cause small losses from the gut. Check a full blood count, film and ferritin. Leukaemia must be excluded: look for bruising, petechiae, bone pain, lymph nodes and an enlarged liver or spleen, and confirm the other cell lines are normal. Treat with oral iron and reduce the milk.",
  },
  summary: {
    beginner:
      "Skin and the inside of the eyelids get their pink colour from blood flowing close to the surface. Pallor means that colour has faded, either because the blood carries less red pigment (anaemia) or because less blood is flowing through the skin, as in shock, fainting or cold. Pallor is easier to judge inside the eyelids, on the palms and in the nail beds, especially in darker skin.",
    student:
      "Pallor is reduced skin and mucosal colour. Causes: anaemia (reduced haemoglobin), cutaneous vasoconstriction (hypovolaemic and cardiogenic shock, vasovagal syncope, hypoglycaemia, pain, fear, cold), and endocrine or chronic disease (hypothyroidism, hypopituitarism, chronic kidney disease (CKD)). Constitutional pale skin is common and harmless. Conjunctival, palmar crease and nail bed pallor are the most useful signs of anaemia and work across skin tones, but sensitivity is modest: confirm with a full blood count (FBC). Sudden pallor with sweating, tachycardia and cold peripheries suggests shock or hypoglycaemia and needs an ABCDE assessment and a capillary glucose. In a child, pallor with bruising, petechiae, bone pain, lymphadenopathy or hepatosplenomegaly needs a same-day FBC for leukaemia.",
    advanced:
      "Clinical pallor correlates poorly with haemoglobin until anaemia is moderate, and observer agreement is limited; conjunctival rim pallor (loss of the contrast between the bright anterior rim and the paler posterior conjunctiva) performs better than a global impression. Skin colour also depends on melanin, carotene, skin thickness and oedema, so hypothyroid and CKD pallor can occur with little anaemia. Pallor with jaundice suggests haemolysis; a sallow, yellow-tinged pallor suggests CKD.",
  },
  normal: {
    beginner: "Red blood in tiny vessels under thin skin gives the lips, inner eyelids and palms a pink colour.",
    student:
      "Colour depends on oxygenated haemoglobin in the superficial dermal capillary and venular plexus, modified by melanin and skin thickness. The sympathetic nervous system controls skin blood flow for temperature and blood pressure.",
    advanced: "The conjunctiva and nail beds have little melanin and thin covering, so they show haemoglobin colour most directly.",
  },
  keyPoints: [
    "Pallor is anaemia or vasoconstriction until proven otherwise.",
    "Look at conjunctivae, palms and nail beds, especially in darker skin.",
    "Sudden pallor with sweating and tachycardia: think shock or hypoglycaemia.",
    "A pale child with bruising, bone pain or a big spleen: same-day FBC.",
    "Confirm suspected anaemia with an FBC; clinical pallor is not reliable alone.",
  ],
  mechanism: [
    {
      id: "colour",
      kind: "trigger",
      label: "Haemoglobin in skin capillaries gives pink colour",
      why: {
        beginner: "The pink colour is blood showing through thin skin.",
        student: "Colour depends on haemoglobin concentration, skin blood flow, melanin and skin thickness.",
      },
      claims: ["HAP-PAL-010"],
    },
    {
      id: "anaemia",
      kind: "process",
      label: "Less haemoglobin in the blood",
      from: [{ id: "colour", verb: "fades when there is", type: "causes" }],
      why: {
        beginner: "With fewer red cells, the blood looks paler in every vessel.",
        student: "Any anaemia: iron deficiency, blood loss, haemolysis, marrow failure, chronic disease.",
      },
      claims: ["HAP-PAL-010"],
    },
    {
      id: "constrict",
      kind: "process",
      label: "Less blood flowing through the skin",
      from: [{ id: "colour", verb: "fades when the body diverts flow by", type: "causes" }],
      why: {
        beginner: "When the body is under threat it shuts down blood flow to the skin to protect the brain and heart.",
        student: "Sympathetic vasoconstriction in hypovolaemic or cardiogenic shock, hypoglycaemia (adrenaline), pain, fear, cold; reduced flow in a vasovagal faint.",
      },
      claims: ["HAP-PAL-010"],
    },
    {
      id: "endocrine",
      kind: "process",
      label: "Hormonal or chronic disease alters skin colour",
      from: [{ id: "colour", verb: "is changed by", type: "causes" }],
      why: {
        beginner: "Some gland and kidney problems make skin look pale or sallow even without much anaemia.",
        student: "Hypothyroidism (reduced skin flow, dermal changes, often with anaemia), hypopituitarism (low melanocyte stimulation), CKD (anaemia plus retained pigments).",
      },
      claims: ["HAP-PAL-010"],
    },
    {
      id: "mucosal",
      kind: "sign",
      label: "Pale conjunctivae, palmar creases and nail beds",
      from: [{ id: "anaemia", verb: "shows most clearly as", type: "reveals" }],
      predict: "Two people look pale. In one, the inner eyelids are pink. Which branch is more likely in that person?",
      why: {
        beginner: "The inner eyelids show the colour of the blood itself, so they are pale in anaemia but often stay pink in someone who is just cold or frightened.",
        student: "Mucosal and palmar pallor favour anaemia; cold, mottled, sweaty skin with pink conjunctivae favours vasoconstriction. Both can coexist in acute bleeding.",
      },
      claims: ["HAP-PAL-010"],
    },
    {
      id: "clammy",
      kind: "sign",
      label: "Sudden pallor with sweating, cold peripheries and fast pulse",
      from: [{ id: "constrict", verb: "appears as", type: "reveals" }],
      why: {
        beginner: "Someone who suddenly goes grey and sweaty may be bleeding, in shock or low on sugar.",
        student: "Tachycardia, prolonged capillary refill and sweating suggest shock or hypoglycaemia; bradycardia with recovery on lying flat suggests a vasovagal faint.",
      },
      claims: ["HAP-PAL-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "FBC confirms anaemia; glucose, lactate and TSH test the other branches",
      from: [
        { id: "anaemia", verb: "is confirmed by", type: "reveals" },
        { id: "endocrine", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "A blood count shows whether the blood is thin; other tests check sugar, circulation and glands.",
        student: "FBC with MCV and film; capillary glucose; blood gas with lactate in shock; thyroid function, renal function and, if suspected, pituitary tests.",
      },
      claims: ["HAP-PAL-010", "HAP-PAL-020"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Shock or bleeding is missed",
      from: [{ id: "clammy", verb: "if taken for a faint lets", type: "risk" }],
      why: "Acute pallor with tachycardia may be the first sign of concealed bleeding, sepsis or cardiogenic shock; a normal early haemoglobin does not exclude it.",
      claims: ["HAP-PAL-010", "HAP-PAL-020"],
    },
    {
      id: "leukaemia",
      kind: "complication",
      label: "Marrow failure in a pale child is missed",
      from: [{ id: "anaemia", verb: "with other cytopenias may signal", type: "risk" }],
      why: {
        beginner: "A pale child who also bruises easily or has bone pain may have leukaemia.",
        student: "Pallor with petechiae, bruising, bone pain, lymphadenopathy or hepatosplenomegaly suggests leukaemia or marrow failure and needs a same-day FBC.",
      },
      claims: ["HAP-PAL-010", "HAP-PAL-020"],
    },
  ],
  mindMap: [
    { label: "Anaemia", items: ["Iron deficiency", "Acute or chronic blood loss", "Haemolysis", "B12 or folate deficiency", "Marrow failure or leukaemia", "Chronic disease"] },
    { label: "Vasoconstriction", items: ["Hypovolaemic shock", "Cardiogenic shock", "Hypoglycaemia", "Vasovagal faint", "Pain, fear, cold"] },
    { label: "Endocrine and chronic", items: ["Hypothyroidism", "Hypopituitarism", "Chronic kidney disease"] },
    { label: "Not disease", items: ["Constitutional pale skin", "Indoor lifestyle"] },
    { label: "Red flags", items: ["Sudden onset with sweating", "Tachycardia or hypotension", "Bruising, petechiae, bone pain", "Hepatosplenomegaly or nodes", "Jaundice", "Black stools or heavy bleeding"] },
    { label: "Key tests", items: ["FBC and film", "Capillary glucose", "Ferritin", "Lactate", "Thyroid and renal function"] },
  ],
  presentation: {
    symptoms: [
      { text: "Onset: sudden (shock, faint, hypoglycaemia) or gradual (anaemia, endocrine)", node: "constrict" },
      { text: "Tiredness, breathlessness, palpitations", node: "anaemia", presents: ["anaemia-presentation", "fatigue", "breathlessness", "palpitations"] },
      { text: "Bleeding: black stools, heavy periods, vomiting blood", node: "anaemia", presents: ["melaena", "abnormal-vaginal-bleeding", "haematemesis"] },
      { text: "Collapse, light-headedness, sweating; diabetes treatment", node: "clammy", presents: ["blackouts-and-faints", "dizziness"] },
      { text: "Weight gain, cold intolerance, constipation", node: "endocrine", presents: ["weight-gain"] },
      { text: "In children: diet (cow's milk), bruising, bone pain, infections", node: "leukaemia", presents: ["bruising", "bone-pain"] },
    ],
    signs: [
      { text: "Pallor of the conjunctivae, palmar creases and nail beds", node: "mucosal" },
      { text: "Cold, clammy, mottled skin with tachycardia and prolonged capillary refill", node: "clammy", presents: ["shock-presentation", "low-blood-pressure"] },
      { text: "Koilonychia, jaundice, petechiae, lymphadenopathy, hepatosplenomegaly", node: "leukaemia", presents: ["purpuric-petechial-rash", "lymphadenopathy", "organomegaly", "jaundice"] },
      { text: "Dry skin, slow relaxing reflexes, bradycardia", node: "endocrine" },
    ],
    labs: [
      { text: "Low haemoglobin on FBC, with MCV to sort the cause", node: "tests" },
      { text: "Low capillary glucose or raised lactate in acute pallor", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Capillary glucose and observations in any sudden pallor",
        shows: {
          beginner: "Whether blood sugar is low or the circulation is failing.",
          student: "Hypoglycaemia, tachycardia, hypotension and capillary refill guide an ABCDE response.",
        },
        node: "clammy",
        claims: ["HAP-PAL-020"],
      },
      { test: "Full blood count with MCV and blood film", shows: "Anaemia and its type; other cytopenias or blasts.", node: "tests", claims: ["HAP-PAL-001", "HAP-PAL-020"] },
    ],
    confirmatory: [
      { test: "Ferritin, B12, folate, reticulocytes, haemolysis screen as guided by the FBC", shows: "Cause of anaemia.", node: "anaemia", claims: ["HAP-PAL-020"] },
      { test: "Thyroid function, renal function", shows: "Hypothyroidism or CKD.", node: "endocrine", claims: ["HAP-PAL-020"] },
    ],
    definitive: [
      { test: "Investigation of the underlying cause: endoscopy for gastrointestinal loss, bone marrow examination for marrow failure, pituitary testing", shows: "The source of the anaemia or endocrine disease.", node: "anaemia", claims: ["HAP-PAL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Sudden pallor with sweating or collapse: ABCDE assessment, capillary glucose, look for bleeding and sepsis; treat hypoglycaemia at once", claims: ["HAP-PAL-020"] },
      { action: "Pale child with bruising, petechiae, bone pain, nodes or hepatosplenomegaly: same-day FBC and urgent paediatric referral", claims: ["HAP-PAL-001", "HAP-PAL-020"] },
    ],
    firstLine: [
      { action: "Gradual pallor: confirm anaemia with an FBC and investigate its cause before treating", claims: ["HAP-PAL-020"] },
      { action: "Iron deficiency in a toddler: oral iron, reduce cow's milk and improve dietary iron", claims: ["HAP-PAL-020"] },
    ],
    definitive: [
      { action: "Treat the cause: replace haematinics, control bleeding, thyroid hormone replacement, specialist care for CKD or pituitary disease", claims: ["HAP-PAL-020"] },
    ],
    escalation: [
      { action: "Shock: resuscitate and escalate; abnormal film or pancytopenia: same-day haematology; unexplained iron deficiency in adults: gastrointestinal referral", claims: ["HAP-PAL-001", "HAP-PAL-020"] },
    ],
  },
  reasoning: [
    { answer: "Pink colour comes from haemoglobin in skin and mucosal capillaries, controlled by blood flow." },
    { answer: "Less haemoglobin, less skin blood flow, or hormonal and chronic disease altering colour." },
    { answer: "Anaemia reduces oxygen delivery; vasoconstriction signals a body under threat; both can hide serious disease." },
    { answer: "Pale conjunctivae, palms and nail beds (anaemia) or sudden grey, sweaty, cold skin (shock, hypoglycaemia)." },
    { answer: "Most likely: iron deficiency anaemia, vasovagal faint, constitutional pallor. Must not miss: acute bleeding and shock, hypoglycaemia, leukaemia, haemolysis." },
    { answer: "Sudden onset with sweating or collapse, tachycardia, bruising or bone pain in a child, jaundice, visible bleeding." },
    { answer: "Acute: ABCDE and glucose. Gradual: confirm anaemia, find and treat the cause." },
    { answer: "Other cytopenias or blasts change the plan to same-day haematology; shock changes it to resuscitation." },
  ],
  twist: {
    change: "The same toddler also has bruises on his shins and back, tiny non-blanching spots on his chest, and his spleen tip is palpable.",
    consequence: "Pallor with bruising, petechiae and splenomegaly suggests marrow failure, most importantly acute leukaemia. He needs a same-day FBC and film and urgent paediatric haematology assessment; iron and dietary advice can wait.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why someone who has just fainted can look pale with a normal haemoglobin, while someone with chronic anaemia is pale with warm hands.",
      prompt: "Which factor is reduced in each: haemoglobin or skin flow?",
      keyPoints: ["Colour depends on haemoglobin and skin blood flow", "Faint: transient fall in flow and pressure, Hb normal", "Anaemia: low Hb in every vessel", "Chronic anaemia may even increase skin flow as compensation"],
      model: "Skin colour depends on how much haemoglobin the blood carries and how much blood flows through the skin. In a faint, pressure and skin flow fall briefly, so the skin pales though the haemoglobin is normal. In chronic anaemia every vessel carries less haemoglobin, so the skin and conjunctivae are pale even though the circulation is warm and compensated.",
      rule: "Pallor: less red in the blood, or less blood in the skin.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old woman becomes suddenly pale, sweaty and faint six weeks after a missed period. She has lower abdominal pain. Pulse 124, blood pressure 92/60 mmHg.",
      prompt: "What is the most dangerous cause?",
      keyPoints: ["Sudden pallor with tachycardia", "Missed period and pain", "Concealed bleeding", "Resuscitate and get a pregnancy test and gynaecology"],
      model: "Ruptured ectopic pregnancy with haemorrhagic shock. Resuscitate, check a pregnancy test, activate help for major bleeding and call gynaecology for urgent surgery.",
      answerLabel: "Ruptured ectopic pregnancy",
      rule: "Sudden pallor plus tachycardia: hidden bleeding until proven otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 64-year-old woman looks pale and puffy. She has gained weight, feels cold, is constipated and has dry skin. Pulse 54. Hb is only mildly low.",
      lead: "What is the most likely cause of her pallor?",
      options: [
        { text: "Hypothyroidism", why: "Correct. Pallor, weight gain, cold intolerance, dry skin, bradycardia; often with mild anaemia." },
        { text: "Severe iron deficiency", why: "The Hb is only mildly low and the other features are endocrine.", errorType: "reading" },
        { text: "Hypovolaemic shock", why: "Bradycardic and stable over time.", errorType: "discrimination" },
        { text: "Vasovagal syncope", why: "Transient, with collapse.", errorType: "discrimination" },
        { text: "Acute leukaemia", why: "Would usually cause bruising, infection or marked cytopenias.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Hypothyroidism causes pallor through reduced skin blood flow and dermal changes and is often accompanied by anaemia. Check thyroid function.",
      rule: "Pale, puffy, cold and slow: check the thyroid.",
    },
    q4: {
      kind: "investigation",
      stem: "A man with type 1 diabetes is found pale, sweaty and confused at work.",
      lead: "What is the first test?",
      options: [
        { text: "Capillary blood glucose", why: "Correct. Hypoglycaemia causes adrenergic pallor and sweating and is quickly reversible." },
        { text: "Full blood count", why: "Anaemia does not cause sudden sweating and confusion.", errorType: "sequencing" },
        { text: "CT head", why: "Exclude hypoglycaemia first.", errorType: "sequencing" },
        { text: "Thyroid function", why: "Not an acute cause.", errorType: "knowledge" },
        { text: "Serum ferritin", why: "Irrelevant to acute pallor.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "In any sudden pallor with sweating or confusion, check glucose at once, especially on insulin.",
      rule: "Pale, sweaty, confused: check the glucose.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A well 2-year-old who drinks a lot of cow's milk is pale. FBC: Hb 88 g/L, low MCV, normal white cells and platelets. Ferritin is low. There are no bruises and no organomegaly.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Oral iron with dietary advice to reduce cow's milk and increase iron-rich foods", why: "Correct. Nutritional iron deficiency in a well toddler." },
        { text: "Urgent bone marrow examination", why: "Other cell lines are normal and there are no red flags.", errorType: "threshold" },
        { text: "Blood transfusion", why: "He is well and the anaemia will respond to iron.", errorType: "threshold" },
        { text: "Intramuscular vitamin B12", why: "The anaemia is microcytic with low ferritin.", errorType: "knowledge" },
        { text: "Increase cow's milk to improve nutrition", why: "Cow's milk is low in iron and worsens the problem.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Treat with oral iron, limit cow's milk and recheck the count to confirm response.",
      rule: "Toddler, lots of milk, low ferritin: iron and less milk.",
    },
  },
  levels: {
    "Haemoglobin in skin capillaries gives pink colour": { beginner: "Blood under the skin makes it pink" },
    "Less haemoglobin in the blood": { beginner: "The blood is thin (anaemia)" },
    "Less blood flowing through the skin": { beginner: "Less blood reaches the skin" },
    "Hormonal or chronic disease alters skin colour": { beginner: "Gland or kidney illness changes skin colour" },
    "Pale conjunctivae, palmar creases and nail beds": { beginner: "Pale inner eyelids and palms" },
    "Sudden pallor with sweating, cold peripheries and fast pulse": { beginner: "Suddenly grey and sweaty" },
    "FBC confirms anaemia; glucose, lactate and TSH test the other branches": { beginner: "Blood tests find the cause" },
    "Shock or bleeding is missed": { beginner: "Hidden bleeding is missed" },
    "Marrow failure in a pale child is missed": { beginner: "A serious blood illness is missed" },
  },
  enquiry: {
    opening: "Doctors are often taught to look at the inner eyelid for anaemia, yet studies of the sign show it misses many anaemic patients.",
    questions: [
      {
        question: "Why is clinical pallor an unreliable guide to the haemoglobin level?",
        status: "established",
        answer: {
          beginner: "Skin colour depends on many things besides blood, such as skin tone, light, temperature and how the eye of the examiner judges colour.",
          student: "Colour reflects skin blood flow, melanin, skin thickness and lighting as well as haemoglobin. Pallor is usually detectable only when anaemia is moderate to severe, and examiners often disagree.",
          advanced: "Specific signs such as conjunctival rim pallor and palmar crease pallor improve specificity but not sensitivity; this is why the FBC, not the eye, makes the diagnosis, and why smartphone and image-based estimates of haemoglobin are being explored.",
        },
        discriminate: "Comparing examiner ratings with measured haemoglobin across skin tones and lighting conditions would show which signs remain useful and where they fail.",
        limits: "Studies differ in populations and how pallor is defined, so accuracy figures vary widely.",
        claims: ["HAP-PAL-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAP-PAL-010", text: "Determinants of skin and mucosal colour, anaemia and sympathetic vasoconstriction as causes of pallor, hypoglycaemia and vasovagal physiology, pallor in hypothyroidism, hypopituitarism and CKD, conjunctival and palmar signs and their limited accuracy, cow's milk and iron deficiency in toddlers, and pallor with cytopenias in childhood leukaemia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAP-PAL-001", text: "NICE NG12 (read 2026-12-19): pallor is one of the features prompting a very urgent full blood count for leukaemia (consider in adults; offer in children and young people, alongside persistent fatigue, unexplained fever or infection, generalised lymphadenopathy, persistent bone pain, bruising or bleeding); children with unexplained petechiae or hepatosplenomegaly need immediate specialist assessment. FIT guides colorectal referral in adults with iron-deficiency anaemia, and at 60 and over with anaemia even without iron deficiency.", source: "nice-ng12", locator: "Recommendations 1.10.1 to 1.10.3, 1.3.1", review: "unreviewed" },
    { id: "HAP-PAL-020", text: "ABCDE assessment and capillary glucose in sudden pallor, FBC with film to confirm anaemia and haematinic and haemolysis tests to find its cause, thyroid and renal function, same-day FBC and urgent paediatric referral for a pale child with bruising, petechiae, bone pain, nodes or hepatosplenomegaly, oral iron with reduced cow's milk in toddlers, treatment of the cause, and escalation for shock, abnormal film or unexplained adult iron deficiency. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
