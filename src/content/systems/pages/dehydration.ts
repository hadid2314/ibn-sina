import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Dehydration in children and adults: how water and salt are lost, how the body compensates, and how to assess and replace. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const dehydration: TopicPage = {
  slug: "dehydration",
  vignette: {
    text:
      "A 14-month-old boy has had watery diarrhoea and vomiting for two days. His mother says he has had very few wet nappies today and is more sleepy than usual. He is irritable when examined, his eyes look sunken and his mouth is dry. Heart rate is 160 beats per minute and capillary refill time is 3 seconds. His hands are warm.",
    question: "How much fluid has he lost, what is driving it, and what do you do first?",
    reveal:
      "Clinical dehydration from gastroenteritis: he is losing water and salt from the gut faster than he can take it in, and his body is defending blood pressure by raising heart rate and making less urine. He has red flag features (altered responsiveness, tachycardia, sunken eyes) but warm hands and no other signs of shock. Give oral rehydration solution in small, frequent amounts, consider a nasogastric tube if he cannot drink, and move to intravenous fluid if signs of shock appear or oral rehydration fails. Check glucose and electrolytes if intravenous fluid is needed.",
  },
  summary: {
    beginner:
      "Dehydration means the body has lost more water than it has taken in. Diarrhoea and vomiting are the commonest causes, especially in young children and older people. Thirst, a dry mouth, dark urine and tiredness come first; a fast heart, cold hands and drowsiness mean it is serious. Most people recover with drinks; some need a drip.",
    student:
      "Dehydration is a deficit of body water, usually with sodium (isotonic), sometimes with more water than sodium lost (hypernatraemic) or more sodium than water (hyponatraemic). Hypovolaemia (loss of circulating volume) is its dangerous consequence. Causes: gastrointestinal loss (gastroenteritis, the commonest), reduced intake (frailty, dementia, dysphagia, unwell infants), renal loss (osmotic diuresis in hyperglycaemia, diuretics, diabetes insipidus) and insensible loss (fever, heat, burns). Assess by history, weight change, mental state, heart rate, capillary refill, skin turgor, mucous membranes, urine output and blood pressure; in children use a structured red flag approach. Treat with oral rehydration solution where possible; intravenous fluid for shock, failed oral rehydration or persistent vomiting. Check sodium, potassium, urea, creatinine and glucose when intravenous fluid is needed.",
    advanced:
      "Clinical signs estimate the deficit poorly; weight change from a recent known weight is the best measure. Hypernatraemic dehydration preserves circulating volume at the expense of cells, so infants look less shocked than their deficit and have doughy skin; rapid correction risks cerebral oedema, so sodium must fall slowly. Hypotension is a late sign in children, who hold blood pressure by vasoconstriction until close to collapse.",
  },
  normal: {
    beginner: "We balance the water we drink and eat against what we lose in urine, stool, sweat and breath.",
    student:
      "Thirst and antidiuretic hormone (ADH) respond to a rise in plasma osmolality and fall in volume; the renin-angiotensin-aldosterone system conserves sodium. The kidney can concentrate urine to reduce water loss but cannot reduce it to zero.",
    advanced: "Infants have higher turnover of body water per kilogram, a larger surface area for insensible loss and less ability to concentrate urine, so they dehydrate faster.",
  },
  keyPoints: [
    "Gastroenteritis is the commonest cause in children; reduced intake is common in frail older adults.",
    "Tachycardia and prolonged capillary refill come before hypotension, especially in children.",
    "Oral rehydration solution first unless there is shock or it fails.",
    "Shock: intravenous crystalloid bolus and reassess.",
    "Hypernatraemic dehydration: correct sodium slowly.",
  ],
  mechanism: [
    {
      id: "balance",
      kind: "trigger",
      label: "Water intake normally matches losses",
      why: {
        beginner: "We drink to replace what we lose, and the kidneys hold on to water when we are short.",
        student: "Losses through urine, stool, skin and lungs are replaced by intake; thirst and ADH correct small deficits.",
      },
      claims: ["KIP-DEH-010"],
    },
    {
      id: "gi",
      kind: "process",
      label: "Gut losses: diarrhoea and vomiting",
      from: [{ id: "balance", verb: "is overwhelmed by", type: "causes" }],
      why: {
        beginner: "A tummy bug pours water and salt out through the bowel and stomach.",
        student: "Gastroenteritis is the commonest cause; also bowel obstruction, stomas and high-output fistulae. Vomiting loses acid; diarrhoea loses bicarbonate and potassium.",
      },
      claims: ["KIP-DEH-010"],
    },
    {
      id: "intake",
      kind: "process",
      label: "Reduced intake",
      from: [{ id: "balance", verb: "fails with", type: "causes" }],
      why: {
        beginner: "Some people cannot drink enough: babies who will not feed, older people who forget or cannot swallow.",
        student: "Frailty, dementia, stroke with dysphagia, reduced consciousness, sore throat or mouth in children, restricted access to fluids.",
      },
      claims: ["KIP-DEH-010"],
    },
    {
      id: "renal",
      kind: "process",
      label: "Kidney and skin losses",
      from: [{ id: "balance", verb: "is overwhelmed by", type: "causes" }],
      why: {
        beginner: "High blood sugar, water tablets, fever or heat make the body lose extra water.",
        student: "Osmotic diuresis in hyperglycaemia (diabetic ketoacidosis, hyperosmolar state), diuretics, diabetes insipidus, fever, heat and burns.",
      },
      claims: ["KIP-DEH-010"],
    },
    {
      id: "defence",
      kind: "compensation",
      label: "Thirst, ADH, aldosterone and vasoconstriction",
      from: [
        { id: "gi", verb: "triggers", type: "compensates" },
        { id: "intake", verb: "triggers", type: "compensates" },
        { id: "renal", verb: "triggers", type: "compensates" },
      ],
      predict: "If the body is defending its circulation, what will happen to the heart rate and the urine before the blood pressure falls?",
      why: {
        beginner: "The body makes you thirsty, makes less urine and squeezes blood vessels to keep blood pressure up.",
        student: "Sympathetic activation raises heart rate and constricts skin vessels; ADH and aldosterone conserve water and sodium.",
      },
      claims: ["KIP-DEH-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Dry mucosa, sunken eyes, tachycardia, few wet nappies",
      from: [{ id: "defence", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "Dry mouth, sunken eyes, a fast heart and little dark urine.",
        student: "Red flags in children include altered responsiveness, sunken eyes, tachycardia, tachypnoea and reduced skin turgor.",
      },
      claims: ["KIP-DEH-010", "KIP-DEH-020"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Raised urea, concentrated urine, abnormal sodium",
      from: [{ id: "defence", verb: "is reflected in", type: "reveals" }],
      why: "Urea rises more than creatinine in volume depletion. Sodium may be high, normal or low depending on what was lost and what was drunk; check glucose and bicarbonate too.",
      claims: ["KIP-DEH-010", "KIP-DEH-020"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Hypovolaemic shock and acute kidney injury",
      from: [{ id: "defence", verb: "if losses continue, fails, causing", type: "risk" }],
      why: {
        beginner: "If too much is lost, blood pressure falls, the kidneys stop working and the person can collapse.",
        student: "Cold peripheries, weak pulses, prolonged capillary refill, decreased consciousness and, late, hypotension. Prerenal AKI follows.",
      },
      claims: ["KIP-DEH-010", "KIP-DEH-020"],
    },
  ],
  mindMap: [
    { label: "Gut", items: ["Gastroenteritis", "Bowel obstruction", "High-output stoma", "Bowel preparation"] },
    { label: "Intake", items: ["Frailty and dementia", "Dysphagia", "Reduced consciousness", "Unwell infant not feeding"] },
    { label: "Kidney and skin", items: ["Hyperglycaemia", "Diuretics", "Diabetes insipidus", "Fever and heat", "Burns"] },
    { label: "Red flags", items: ["Altered responsiveness", "Cold peripheries, mottling", "Prolonged capillary refill", "Hypotension", "Bilious vomiting", "Blood in stool"] },
    { label: "Key tests", items: ["Weight", "Capillary glucose", "U&E and sodium", "Venous gas", "Urine output"] },
  ],
  presentation: {
    symptoms: [
      { text: "Diarrhoea and vomiting: frequency, duration, blood or bile", node: "gi", presents: ["diarrhoea", "vomiting"] },
      { text: "Reduced intake and fewer wet nappies or less urine", node: "intake", presents: ["oliguria-anuria"] },
      { text: "Thirst and passing more urine, weight loss (hyperglycaemia)", node: "renal", presents: ["polydipsia-thirst"] },
      { text: "Drowsiness or irritability", node: "shock", presents: ["the-sick-child"] },
      { text: "Dizziness on standing in adults", node: "defence", presents: ["dizziness"] },
    ],
    signs: [
      { text: "Sunken eyes, dry mucous membranes, reduced skin turgor", node: "signs", claims: ["KIP-DEH-001"] },
      { text: "Tachycardia and tachypnoea", node: "signs" },
      { text: "Cold, mottled peripheries, prolonged capillary refill, weak pulses", node: "shock", presents: ["shock-presentation"], claims: ["KIP-DEH-001"] },
      { text: "Postural or frank hypotension (late in children)", node: "shock", presents: ["low-blood-pressure"] },
      { text: "Weight loss compared with a recent weight", node: "signs" },
    ],
    labs: [
      { text: "Urea raised out of proportion to creatinine", node: "labs" },
      { text: "High or low sodium", node: "labs", presents: ["electrolyte-abnormalities"] },
      { text: "Raised glucose with ketones", node: "renal" },
      { text: "Rising creatinine", node: "shock", presents: ["acute-kidney-injury-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment: mental state, heart rate, capillary refill, perfusion, mucosa, weight",
        shows: {
          beginner: "Shows how dry the person is and whether they are in danger.",
          student: "Separates no clinical dehydration, clinical dehydration and shock; a recent weight allows the deficit to be estimated.",
        },
        node: "signs",
        claims: ["KIP-DEH-001"],
      },
      { test: "Capillary glucose", shows: "Hypoglycaemia in a child who has not eaten; hyperglycaemia as a cause.", node: "renal", claims: ["KIP-DEH-020"] },
    ],
    confirmatory: [
      { test: "Sodium, potassium, urea, creatinine and glucose if intravenous fluid is needed or hypernatraemia is suspected; venous gas and chloride if shocked (not routine otherwise)", shows: "Sodium abnormality, AKI and acid-base disturbance; guide fluid type and rate.", node: "labs", claims: ["KIP-DEH-001"] },
      { test: "Stool culture if suspected septicaemia, blood or mucus in stool or immunocompromised; consider after travel abroad or if not better by day 7", shows: "Infective cause.", node: "gi", claims: ["KIP-DEH-001"] },
    ],
    definitive: [
      { test: "Investigation of the cause: urine osmolality for suspected diabetes insipidus, imaging for obstruction", shows: "Targets the source of loss.", node: "renal", claims: ["KIP-DEH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Shock in a child: rapid 10 mL/kg 0.9% sodium chloride bolus, repeat once if still shocked and consider other causes; paediatric intensive care advice if shock persists after the second", claims: ["KIP-DEH-001", "KIP-DEH-020"] },
      { action: "Correct hypoglycaemia; treat diabetic ketoacidosis by its own protocol", claims: ["KIP-DEH-020"] },
    ],
    firstLine: [
      { action: "Clinical dehydration without shock: low-osmolarity oral rehydration solution little and often (50 mL/kg over 4 hours in children, plus maintenance); continue breast feeding, no solid food during rehydration", claims: ["KIP-DEH-001"] },
      { action: "Nasogastric rehydration if the child cannot drink enough or vomits persistently", claims: ["KIP-DEH-001"] },
      { action: "Adults: oral fluids where possible; review diuretics and other medicines during acute illness", claims: ["KIP-DEH-020"] },
    ],
    definitive: [
      { action: "Intravenous isotonic fluid when oral or nasogastric rehydration fails: deficit 50 mL/kg (100 mL/kg if shocked at first) plus maintenance; monitor sodium, potassium and glucose", claims: ["KIP-DEH-001"] },
      { action: "Treat the cause (gastroenteritis is usually self-limiting; obstruction, hyperglycaemia or diabetes insipidus by their own pathways)", claims: ["KIP-DEH-020"] },
    ],
    escalation: [
      { action: "Signs of shock not responding to fluid, hypernatraemia, bilious vomiting or a surgical abdomen: senior paediatric or medical review and critical care input", claims: ["KIP-DEH-020"] },
      { action: "Hypernatraemic dehydration needing intravenous fluid: urgent expert advice, replace the deficit over about 48 hours, sodium falling less than 0.5 mmol/L per hour", claims: ["KIP-DEH-001"] },
    ],
  },
  reasoning: [
    { answer: "Intake balances losses, regulated by thirst, ADH and aldosterone." },
    { answer: "Losses from gut, kidney or skin exceed intake, or intake fails." },
    { answer: "Body water and circulating volume fall; sympathetic and hormonal defences hold blood pressure until they fail." },
    { answer: "Thirst, dry mouth, sunken eyes, little urine and tachycardia, then drowsiness and cold peripheries." },
    { answer: "In order of likelihood: gastroenteritis, reduced intake, fever and heat, diuretics; dangerous: diabetic ketoacidosis, bowel obstruction, sepsis, diabetes insipidus, burns." },
    { answer: "Altered consciousness, cold mottled skin, prolonged capillary refill, hypotension, bilious vomiting, blood in stool." },
    { answer: "Treat shock with intravenous fluid; otherwise rehydrate orally; check electrolytes when giving intravenous fluid." },
    { answer: "Sodium level, failure of oral rehydration and the underlying cause change the fluid route, type and speed." },
  ],
  twist: {
    change: "An hour later the same child is mottled, his hands are cold, capillary refill is 5 seconds and he is hard to rouse.",
    consequence: "He is now in hypovolaemic shock. Stop oral rehydration, gain intravenous or intraosseous access, give a crystalloid bolus, check glucose and electrolytes, reassess after the bolus and call for senior help.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a dehydrated child becomes tachycardic before the blood pressure falls.",
      prompt: "What is the body doing to defend circulation?",
      keyPoints: ["Fall in circulating volume", "Baroreceptors sense lower stretch", "Sympathetic activation raises heart rate and constricts vessels", "Blood pressure held until compensation fails"],
      model: "As volume falls, baroreceptors trigger sympathetic activation: heart rate rises and skin and gut vessels constrict, keeping blood pressure normal. Children compensate strongly, so hypotension appears only when compensation is exhausted.",
      rule: "Heart rate first, pressure last.",
    },
    q2: {
      kind: "recognition",
      stem: "A dehydrated 2-year-old is drowsy, with cold mottled hands, capillary refill of 5 seconds and weak peripheral pulses.",
      prompt: "What is this and what is the first step?",
      keyPoints: ["Hypovolaemic shock", "Intravenous or intraosseous access", "Crystalloid bolus", "Reassess and escalate"],
      model: "Hypovolaemic shock: gain access, give an intravenous crystalloid bolus, check glucose, reassess and call for senior help.",
      answerLabel: "Hypovolaemic shock",
      rule: "Shock means intravenous fluid now.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 6-month-old with diarrhoea has a doughy feel to the skin and is irritable, but has a better pulse volume than expected.",
      lead: "Which disturbance is most likely?",
      options: [
        { text: "Hypernatraemic dehydration", why: "Correct. Water shifts out of cells into plasma, so circulation is relatively preserved and skin feels doughy." },
        { text: "Hyponatraemic dehydration", why: "Tends to worsen circulating volume and shock signs.", errorType: "mechanism" },
        { text: "Isotonic dehydration", why: "Does not explain doughy skin and preserved volume.", errorType: "discrimination" },
        { text: "Diabetic ketoacidosis", why: "Possible but would show hyperglycaemia and deep breathing.", errorType: "discrimination" },
        { text: "No dehydration", why: "Irritability and skin change suggest significant deficit.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Hypernatraemia hides the deficit; correct slowly.",
      rule: "Doughy skin: think high sodium.",
    },
    q4: {
      kind: "investigation",
      stem: "A 3-year-old with clinical dehydration from gastroenteritis is drinking well and has no red flags.",
      lead: "Which investigation is routinely needed before oral rehydration?",
      options: [
        { text: "None; assess clinically and start oral rehydration", why: "Correct. Blood tests are reserved for intravenous fluid, shock or diagnostic doubt." },
        { text: "U&E", why: "Not routinely needed when oral rehydration is planned.", errorType: "threshold" },
        { text: "Stool culture", why: "Only with blood, travel or immunosuppression.", errorType: "knowledge" },
        { text: "Abdominal X-ray", why: "No sign of obstruction.", errorType: "application" },
        { text: "Blood culture", why: "No sepsis features.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Gastroenteritis with clinical dehydration is managed on clinical assessment.",
      rule: "Assess the child, not the bloods.",
    },
    q5: {
      kind: "management",
      stem: "A 4-year-old with gastroenteritis has sunken eyes and dry mucosa but warm peripheries, normal capillary refill and normal alertness.",
      lead: "What is the first management?",
      options: [
        { text: "Oral rehydration solution in small, frequent amounts", why: "Correct. Clinical dehydration without shock." },
        { text: "Intravenous fluid bolus", why: "Reserved for shock.", errorType: "threshold" },
        { text: "Antiemetic and antidiarrhoeal medicine", why: "Not routinely used in young children with gastroenteritis.", errorType: "knowledge" },
        { text: "Stop all fluids to rest the bowel", why: "Worsens dehydration.", errorType: "mechanism" },
        { text: "Fruit juice to replace sugar", why: "Hyperosmolar drinks can worsen diarrhoea.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Oral rehydration solution corrects most dehydration; nasogastric or intravenous routes if it fails.",
      rule: "Mouth first, vein if shocked.",
    },
  },
  levels: {
    "Water intake normally matches losses": { beginner: "What goes in matches what comes out" },
    "Gut losses: diarrhoea and vomiting": { beginner: "Water lost from the gut" },
    "Reduced intake": { beginner: "Not drinking enough" },
    "Kidney and skin losses": { beginner: "Water lost in urine or sweat" },
    "Thirst, ADH, aldosterone and vasoconstriction": { beginner: "The body fights to keep water" },
    "Dry mucosa, sunken eyes, tachycardia, few wet nappies": { beginner: "Dry mouth, sunken eyes, fast heart" },
    "Raised urea, concentrated urine, abnormal sodium": { beginner: "Blood tests show dryness" },
    "Hypovolaemic shock and acute kidney injury": { beginner: "Collapse and kidney damage" },
  },
  enquiry: {
    opening: "Oral rehydration solution works only because it contains both salt and sugar.",
    questions: [
      {
        question: "Why does adding glucose to salt water let the inflamed gut absorb more water?",
        status: "established",
        answer: {
          beginner: "Sugar opens a special door in the gut lining that pulls salt in with it, and water follows the salt.",
          student: "Sodium-glucose cotransport in the small intestine usually keeps working in secretory diarrhoea, so glucose drives sodium uptake and water follows by osmosis.",
          advanced: "Reduced-osmolarity solutions improve outcomes over older formulations because hyperosmolar fluid draws water into the lumen; the balance of sodium and glucose matters.",
        },
        discriminate: "Measuring intestinal sodium uptake with and without glucose in infected gut shows whether the cotransporter is the main route.",
        limits: "In some infections with severe mucosal damage, cotransport is reduced and oral rehydration is less effective.",
        claims: ["KIP-DEH-010"],
      },
    ],
  },
  sources: [S.cg84, S.ukGuidance, S.textbook],
  claims: [
    { id: "KIP-DEH-010", text: "Water balance and its regulation by thirst, ADH and aldosterone; infant vulnerability; causes of water and salt loss; isotonic, hypernatraemic and hyponatraemic dehydration; sympathetic compensation and late hypotension in children; urea-creatinine disproportion; sodium-glucose cotransport as the basis of oral rehydration. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KIP-DEH-001", text: "In children under 5 with gastroenteritis: table 1 separates no clinical dehydration, clinical dehydration (red flags include unwell appearance, altered responsiveness, sunken eyes, tachycardia, tachypnoea, reduced skin turgor) and shock (cold pale or mottled skin, weak pulses, prolonged capillary refill, hypotension when decompensated). No routine bloods; sodium, potassium, urea, creatinine and glucose if intravenous fluid is needed or hypernatraemia suspected; venous gas and chloride if shocked. Stool microbiology if septicaemia suspected, blood or mucus in stool or immunocompromised; consider after travel abroad, if not better by day 7 or diagnosis uncertain. Low-osmolarity oral rehydration solution 50 ml/kg over 4 hours plus maintenance, small and often, nasogastric if unable to drink or persistent vomiting; continue breastfeeding, no solids during rehydration. Shock: rapid 10 ml/kg 0.9% sodium chloride, repeat once and consider other causes, consider paediatric intensive care advice if still shocked. Intravenous rehydration with isotonic fluid, deficit 100 ml/kg if shocked at first or 50 ml/kg if not, plus maintenance. Hypernatraemic dehydration on intravenous fluid: urgent expert advice, replace deficit over about 48 hours, sodium falling less than 0.5 mmol/l per hour.", source: "nice-cg84", locator: "CG84 1.1.2, 1.2.1 (table 1), 1.2.2, 1.3.2, 1.3.3, 1.4.1", review: "unreviewed" },
    { id: "KIP-DEH-020", text: "Hypoglycaemia correction and diabetic ketoacidosis pathway; adult rehydration and medicine review; investigating the cause (urine osmolality, imaging); escalation for bilious vomiting or a surgical abdomen; signs in adults (postural hypotension). Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
