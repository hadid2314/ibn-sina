import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Burns: thermal injury, depth and area, burn shock, inhalation injury. Teaching draft, not clinically
 * reviewed. Investigation and management are general UK teaching, not yet checked against guidance.
 */
export const burns: TopicPage = {
  slug: "burns",
  vignette: {
    text:
      "A 34-year-old man is pulled from a house fire. His whole left arm, the front of his chest and abdomen are red, blistered and wet-looking, with a pale leathery area on the forearm that he cannot feel when it is touched. His eyebrows are singed, there is soot around his nostrils and his voice is hoarse. Heart rate is 118 beats per minute and blood pressure 104/70 mmHg.",
    question: "What will threaten his life in the next hour, and what in the next day?",
    reveal:
      "A major burn with probable inhalation injury. The first threat is the airway: heat and smoke injure the upper airway, which swells over hours, so a hoarse voice and soot call for early senior anaesthetic assessment and often early intubation, with high-flow oxygen for possible carbon monoxide poisoning. The next threat is burn shock: plasma leaks from the circulation into burned and unburned tissue, so he needs the area and depth of burn estimated and calculated intravenous fluid guided by urine output.",
  },
  summary: {
    beginner:
      "A burn is damage to skin from heat, chemicals, electricity or radiation. How serious it is depends on how deep it goes and how much of the body it covers. Big burns make blood vessels leak, so the body loses fluid and can go into shock. Breathing in smoke can swell the airway. First aid is cool running water for 20 minutes and a clean covering.",
    student:
      "Assess a burn by depth and by percentage total body surface area (TBSA). Depth: superficial epidermal (red, painful, no blisters), superficial dermal (blisters, wet, brisk capillary refill, very painful), deep dermal (mottled or cherry red, non-blanching, reduced sensation), full thickness (white, brown or black, leathery, painless). TBSA by Lund and Browder chart, rule of nines or the patient's palm with fingers (about 1%), not counting simple erythema. Major burns cause a systemic capillary leak and hypovolaemic burn shock: give intravenous crystalloid by formula (Parkland: 4 mL x weight in kg x % TBSA over 24 hours, half in the first 8 hours from the time of the burn), titrated to urine output. Look for inhalation injury, carbon monoxide (CO) and cyanide poisoning, circumferential burns and non-accidental injury.",
    advanced:
      "Formulas only set a starting rate: both under-resuscitation (acute kidney injury, burn deepening) and over-resuscitation ('fluid creep', with pulmonary oedema and abdominal and limb compartment syndromes) cause harm. Depth is dynamic, because the zone of stasis can convert to necrosis over 48 to 72 hours, so early assessment underestimates it. After the shock phase a prolonged hypermetabolic, catabolic and immunosuppressed state dominates outcome.",
  },
  normal: {
    beginner: "Skin keeps water and warmth in and germs out. Its outer layer renews itself from the base and from the linings of hair follicles and sweat glands deeper down.",
    student:
      "The epidermis regenerates from basal keratinocytes and from epithelial cells lining adnexal structures in the dermis. The dermis carries nerve endings and the capillary plexus. Intact skin limits evaporative loss, regulates temperature and is an immune barrier.",
    advanced: "Capillary fluid exchange is governed by Starling forces and the endothelial glycocalyx, which keep plasma proteins in the circulation.",
  },
  keyPoints: [
    "Cool running water for 20 minutes, remove clothing and jewellery, cover with cling film; no ice.",
    "Depth by appearance, blanching and sensation; area by chart, never by guesswork, and erythema does not count.",
    "Hoarse voice, stridor, soot or facial burns: airway at risk, get senior anaesthetic help early.",
    "Burn shock is a capillary leak: formula fluids from the time of the burn, guided by urine output.",
    "Full-thickness circumferential burns can strangle a limb or the chest: escharotomy.",
  ],
  mechanism: [
    {
      id: "energy",
      kind: "trigger",
      label: "Heat, chemical, electrical or radiation energy",
      why: {
        beginner: "Scalds, flames, hot surfaces, chemicals and electricity all damage skin. Hotter and longer contact goes deeper.",
        student: "Depth depends on temperature, contact time and skin thickness; children and older people have thin skin. Electrical burns cause deep damage out of proportion to the skin wounds; alkalis penetrate further than acids.",
      },
      claims: ["SK-BRN-010"],
    },
    {
      id: "zones",
      kind: "process",
      label: "Coagulative necrosis with a surrounding zone of stasis",
      from: [{ id: "energy", verb: "denatures protein, causing", type: "causes" }],
      why: {
        beginner: "The centre of the burn is dead. Around it is a ring of injured but living skin that can recover or die depending on what happens next.",
        student: "Jackson's zones: central coagulation (irreversible), stasis (poorly perfused, salvageable) and outer hyperaemia. Cooling, good perfusion and avoiding infection save the zone of stasis; hypovolaemia and oedema lose it.",
      },
      claims: ["SK-BRN-010"],
    },
    {
      id: "depth",
      kind: "sign",
      label: "Depth: red, blistered, or white and painless",
      from: [{ id: "zones", verb: "by how deep it reaches shows as", type: "causes" }],
      predict: "Why does the deepest burn hurt least?",
      why: {
        beginner: "Shallow burns are red, blistered and very sore. The deepest burns are pale or charred and numb because the nerve endings are destroyed.",
        student: "Superficial dermal burns blister, blanch and are exquisitely painful. Deep dermal and full-thickness burns destroy the dermal plexus and nerve endings: fixed staining, no capillary refill, reduced or absent sensation. With adnexal structures gone they cannot re-epithelialise and need grafting.",
      },
      claims: ["SK-BRN-010"],
    },
    {
      id: "leak",
      kind: "process",
      label: "Inflammatory mediators cause capillary leak",
      from: [{ id: "zones", verb: "releases mediators, producing", type: "causes" }],
      why: {
        beginner: "Damaged tissue releases chemicals that make small blood vessels leaky. Fluid pours out of the bloodstream into the tissues.",
        student: "Histamine, prostaglandins, cytokines and oxygen radicals raise vascular permeability. In large burns (roughly over 15% TBSA in adults, 10% in children) the leak becomes systemic, affecting unburned tissue, and peaks in the first 24 hours.",
      },
      claims: ["SK-BRN-010"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Burn shock (hypovolaemia) and acute kidney injury",
      from: [{ id: "leak", verb: "drains plasma from the circulation, causing", type: "causes" }],
      why: "Loss of plasma volume plus evaporative loss from the wound lowers cardiac output and organ perfusion. Low urine output is the earliest practical sign and the guide to resuscitation.",
      claims: ["SK-BRN-010"],
    },
    {
      id: "haemoconc",
      kind: "lab",
      label: "Raised haematocrit, lactate and creatinine; raised carboxyhaemoglobin",
      from: [
        { id: "leak", verb: "concentrates the blood, shown by", type: "reveals" },
      ],
      why: "Plasma loss concentrates red cells; poor perfusion raises lactate and creatinine. Blood gas co-oximetry measures carboxyhaemoglobin; ordinary pulse oximetry reads falsely normal in CO poisoning.",
      claims: ["SK-BRN-010"],
    },
    {
      id: "airway",
      kind: "symptom",
      label: "Inhalation injury: hoarse voice, stridor, breathlessness",
      from: [{ id: "energy", verb: "hot gas and smoke injure the airway, causing", type: "causes" }],
      why: {
        beginner: "Breathing hot smoke burns the throat, which swells over the next hours and can block. Smoke also carries poisonous gases.",
        student: "Thermal injury above the cords causes progressive oedema; smoke particles cause chemical bronchitis and pneumonitis below. CO binds haemoglobin with high affinity and cyanide blocks mitochondrial respiration, causing tissue hypoxia despite a normal oxygen saturation reading.",
      },
      claims: ["SK-BRN-010"],
    },
    {
      id: "eschar",
      kind: "complication",
      label: "Circumferential eschar: limb ischaemia or restricted breathing",
      from: [
        { id: "depth", verb: "full-thickness skin cannot stretch; with", type: "risk" },
        { id: "leak", verb: "oedema beneath it causes", type: "worsens" },
      ],
      why: "Rigid burnt skin around a limb or the chest acts as a tourniquet as tissue swells beneath it, compromising distal perfusion or ventilation.",
      claims: ["SK-BRN-010"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Infection, sepsis and scarring",
      from: [{ id: "zones", verb: "loss of the barrier and dead tissue allow", type: "risk" }],
      why: {
        beginner: "Burned skin no longer keeps germs out. Deep burns heal with tight scars that can limit movement.",
        student: "Necrotic tissue is colonised quickly and immunity is depressed. Toxic shock syndrome can follow even small burns in children. Deep burns heal with hypertrophic scars and contractures across joints.",
      },
      claims: ["SK-BRN-010"],
    },
  ],
  mindMap: [
    { label: "Depth", items: ["Superficial epidermal", "Superficial dermal", "Deep dermal", "Full thickness"] },
    { label: "Area", items: ["Lund and Browder chart", "Rule of nines", "Palm with fingers about 1%", "Exclude simple erythema"] },
    { label: "Inhalation clues", items: ["Enclosed space fire", "Hoarse voice", "Stridor", "Soot in nose or sputum", "Singed nasal hair", "Facial burns"] },
    { label: "First aid", items: ["Stop the burning", "Cool running water 20 minutes", "Remove clothing and jewellery", "Cling film", "Keep the person warm"] },
    { label: "Complications", items: ["Burn shock", "Acute kidney injury", "Compartment syndrome", "Sepsis", "Toxic shock syndrome", "Contractures", "Rhabdomyolysis (electrical)"] },
    { label: "Refer to burn service", items: ["Large area", "Full thickness", "Face, hands, feet, perineum, joints", "Circumferential", "Chemical or electrical", "Inhalation injury", "Suspected non-accidental injury"] },
  ],
  presentation: {
    symptoms: [
      { text: "Pain, severe in superficial burns and absent in full-thickness areas", node: "depth", presents: ["burns-presentation"] },
      { text: "Hoarse voice, cough, breathlessness after a fire in an enclosed space", node: "airway", presents: ["breathlessness"] },
      { text: "Headache, confusion or drowsiness after smoke exposure", node: "airway" },
      { text: "Thirst and faintness with a large burn", node: "shock" },
    ],
    signs: [
      { text: "Erythema; blisters with a moist pink blanching base; or white, leathery, insensate skin", node: "depth" },
      { text: "Stridor, soot in the mouth or nostrils, singed nasal hairs, facial or neck burns", node: "airway", presents: ["stridor"] },
      { text: "Tachycardia, cool peripheries, low urine output", node: "shock" },
      { text: "Tight circumferential burn with a cold, pulseless or numb limb beyond it", node: "eschar" },
    ],
    labs: [
      { text: "Raised haematocrit and lactate; rising creatinine", node: "haemoconc" },
      { text: "Raised carboxyhaemoglobin on blood gas co-oximetry", node: "haemoconc" },
      { text: "Raised creatine kinase and myoglobinuria after electrical burns", node: "haemoconc" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Primary survey (airway with cervical spine, breathing, circulation, disability, exposure) with the history of mechanism, time and first aid",
        shows: {
          beginner: "Whether the airway, breathing or circulation is in danger, and whether there are other injuries.",
          student: "Burn patients are trauma patients. Enclosed-space fire, loss of consciousness and voice change point to inhalation injury. The time of the burn fixes the start of the fluid calculation.",
        },
        node: "airway",
        claims: ["SK-BRN-001", "SK-BRN-020"],
      },
      { test: "Estimate TBSA with a Lund and Browder chart and assess depth (appearance, capillary refill, sensation)", shows: "The numbers that decide fluid resuscitation and referral. Reassess: depth evolves over days.", node: "depth", claims: ["SK-BRN-020"] },
    ],
    confirmatory: [
      { test: "Arterial blood gas with carboxyhaemoglobin and lactate; FBC, urea and electrolytes, glucose, group and save; creatine kinase and ECG in electrical injury", shows: "CO poisoning, the degree of shock, haemoconcentration, and muscle and cardiac injury.", node: "haemoconc", claims: ["SK-BRN-020"] },
      { test: "Urinary catheter with hourly urine output", shows: "The response to fluid; adults are usually titrated to about 0.5 mL/kg/hour and children to about 1 mL/kg/hour.", node: "shock", claims: ["SK-BRN-020"] },
    ],
    definitive: [
      { test: "Specialist burn assessment; bronchoscopy for suspected lower airway injury", shows: "True depth, need for surgery and the extent of airway damage.", node: "depth", claims: ["SK-BRN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "First aid: stop the burning, remove non-adherent clothing and jewellery, within 3 hours of injury cool with running water for 20 minutes, then cover with cling film laid on in strips and keep the person warm; no ice", claims: ["SK-BRN-001"] },
      { action: "Suspected inhalation injury: high-flow oxygen, sit up, urgent senior anaesthetic review and early intubation before the airway swells", claims: ["SK-BRN-020"] },
      { action: "Chemical burns: brush off dry chemical and irrigate with copious water for about an hour, without trying to neutralise; electrical burns: cardiac monitoring", claims: ["SK-BRN-001", "SK-BRN-020"] },
    ],
    firstLine: [
      { action: "Intravenous crystalloid for burns over about 15% TBSA in adults or 10% in children, starting with the Parkland formula (4 mL x kg x % TBSA in 24 hours, half in the first 8 hours from the time of the burn) and adjusted to urine output", claims: ["SK-BRN-020"] },
      { action: "Intravenous opioid analgesia, tetanus status, keep warm; no routine prophylactic antibiotics", claims: ["SK-BRN-020"] },
      { action: "Minor burns: clean, leave small blisters intact or deroof per local practice, non-adherent dressing, review in about 48 hours and safety-net for infection and toxic shock", claims: ["SK-BRN-001", "SK-BRN-020"] },
    ],
    definitive: [
      { action: "Deep dermal and full-thickness burns: early excision and skin grafting in a burn service", claims: ["SK-BRN-020"] },
      { action: "Rehabilitation: physiotherapy and splinting, scar management, nutrition for the hypermetabolic state, psychological support", claims: ["SK-BRN-020"] },
    ],
    escalation: [
      { action: "Discuss with a burn service: large or full-thickness burns, special sites (face, hands, feet, perineum, joints), circumferential, chemical or electrical burns, inhalation injury, extremes of age", claims: ["SK-BRN-001", "SK-BRN-020"] },
      { action: "Circumferential full-thickness burn with compromised circulation or ventilation: urgent escharotomy", claims: ["SK-BRN-020"] },
      { action: "A story that does not fit the injury, delay in presentation or patterned burns in a child or vulnerable adult: follow safeguarding procedures", claims: ["SK-BRN-001", "SK-BRN-020"] },
    ],
  },
  reasoning: [
    { answer: "Skin holds in water and heat, keeps microbes out, and regenerates from the basal layer and the linings of follicles and glands." },
    { answer: "Energy coagulates tissue to a depth set by temperature and time, and the injured tissue releases mediators that make capillaries leak." },
    { answer: "Plasma loss causes burn shock; deep burns cannot regenerate; airway burns swell; eschar constricts; the open wound becomes infected." },
    { answer: "A history of the mechanism with red, blistered or leathery skin, and in big burns tachycardia, low urine output and signs of smoke inhalation." },
    { answer: "Staphylococcal scalded skin syndrome, toxic epidermal necrolysis, cellulitis, frostbite, and inflicted injury presented as accidental." },
    { answer: "Airway compromise, CO or cyanide poisoning, shock, circumferential burns, electrical and chemical injury, and safeguarding concerns." },
    { answer: "Stop the injury and cool it, protect the airway, replace leaked plasma guided by urine output, control pain, cover the wound, and graft what cannot heal." },
    { answer: "Area sets the need for fluids; depth sets the need for surgery; site, mechanism, inhalation and age set the need for a burn service." },
  ],
  twist: {
    change: "The same man's burn is confined to a blistered, painful patch on the forearm the size of his palm, from a splash of hot oil, with no smoke exposure.",
    consequence: "A superficial dermal burn of about 1% TBSA with no systemic leak: no intravenous fluid is needed. Cool it, give simple analgesia, dress it and review; it should heal within about two weeks from the surviving dermal appendages.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with a 40% burn becomes hypovolaemic even though little blood is lost.",
      prompt: "Where does the fluid go?",
      keyPoints: ["Mediators from burned tissue raise capillary permeability", "The leak becomes systemic in large burns", "Plasma and protein move into the interstitium", "Evaporation from the wound adds to the loss; haematocrit rises"],
      model: "Burned tissue releases inflammatory mediators that increase capillary permeability, and in a large burn this affects vessels throughout the body. Protein-rich plasma moves into the interstitium, causing oedema and shrinking the circulating volume, while water evaporates from the wound surface. Red cells stay in the circulation, so the haematocrit rises as cardiac output falls.",
      rule: "Burn shock is plasma loss.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman rescued from a bedroom fire has a small burn on her hand, a hoarse voice, soot in her sputum and a headache. Oxygen saturation by pulse oximetry is 99%.",
      prompt: "Why is the saturation not reassuring, and what are the priorities?",
      keyPoints: ["Pulse oximetry cannot distinguish carboxyhaemoglobin", "Measure carboxyhaemoglobin on a blood gas", "High-flow oxygen", "Airway at risk of swelling: early anaesthetic review"],
      model: "Pulse oximetry reads carboxyhaemoglobin as oxyhaemoglobin, so it can be normal in CO poisoning. Give high-flow oxygen, measure carboxyhaemoglobin on a blood gas and get early senior anaesthetic assessment because hoarseness and soot indicate airway injury that will swell.",
      answerLabel: "Inhalation injury with CO poisoning",
      rule: "Soot and hoarseness: airway first.",
    },
    q3: {
      kind: "management",
      stem: "An 80 kg man has a 30% TBSA mixed-depth flame burn sustained two hours ago.",
      lead: "Using the Parkland formula, how much crystalloid should he receive in the first 8 hours after the burn?",
      options: [
        { text: "4.8 litres", why: "Correct. 4 x 80 x 30 = 9600 mL in 24 hours; half in the first 8 hours from the time of the burn." },
        { text: "9.6 litres", why: "That is the 24-hour total.", errorType: "reading" },
        { text: "2.4 litres", why: "Half of the correct first-period volume: the multiplier is 4 mL, not 2 mL, in this formula.", errorType: "threshold" },
        { text: "1.2 litres", why: "Far too little; misapplies the formula.", errorType: "guessing" },
        { text: "No intravenous fluid; oral fluids suffice", why: "A 30% burn causes a systemic capillary leak.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The clock starts at the time of injury, so with two hours gone 4.8 litres is due over the remaining six hours, then adjusted to urine output.",
      rule: "4 x kg x %: half in 8 hours from the burn.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A burn on the thigh is white and leathery, does not blanch and is not painful to a pinprick.",
      lead: "What depth is this?",
      options: [
        { text: "Full thickness", why: "Correct. Destroyed dermal vessels and nerve endings: no refill, no pain." },
        { text: "Superficial epidermal", why: "Red and painful without blisters, like sunburn.", errorType: "discrimination" },
        { text: "Superficial dermal", why: "Blistered, moist, blanching and very painful.", errorType: "discrimination" },
        { text: "Deep dermal", why: "Mottled or fixed red staining with reduced but not absent sensation.", errorType: "threshold" },
        { text: "Depth cannot be judged clinically", why: "Appearance, capillary refill and sensation give a working assessment.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Painless, leathery, non-blanching skin is full thickness and will need excision and grafting unless very small.",
      rule: "Painless and leathery: full thickness.",
    },
    q5: {
      kind: "management",
      stem: "A 3-year-old pulls a cup of tea over her chest ten minutes ago. Her skin is red and beginning to blister. Her parent phones for advice.",
      lead: "What is the best first-aid advice?",
      options: [
        { text: "Remove wet clothing and cool under running tap water for 20 minutes, then cover with cling film and keep her warm", why: "Correct. Standard first aid; cooling limits the zone of stasis." },
        { text: "Apply ice packs directly to the burn", why: "Ice causes vasoconstriction and deepens the injury, and risks hypothermia.", errorType: "mechanism" },
        { text: "Apply butter or toothpaste", why: "Traps heat and contaminates the wound.", errorType: "knowledge" },
        { text: "Leave the wet clothing on to keep the area moist", why: "Hot wet clothing continues the burn.", errorType: "application" },
        { text: "Burst all the blisters with a needle", why: "Not first aid and risks infection.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Cool the burn, warm the child, cover loosely and seek assessment: a chest scald in a toddler needs to be seen.",
      rule: "Cool the burn, warm the patient.",
    },
  },
  levels: {
    "Heat, chemical, electrical or radiation energy": { beginner: "Heat, chemicals or electricity" },
    "Coagulative necrosis with a surrounding zone of stasis": { beginner: "Dead centre with a ring of injured skin that may recover" },
    "Depth: red, blistered, or white and painless": { beginner: "How deep: red, blistered, or white and numb" },
    "Inflammatory mediators cause capillary leak": { beginner: "Blood vessels become leaky" },
    "Burn shock (hypovolaemia) and acute kidney injury": { beginner: "Too little fluid in the circulation: shock" },
    "Raised haematocrit, lactate and creatinine; raised carboxyhaemoglobin": { beginner: "Blood tests show thickened blood and smoke poisoning" },
    "Inhalation injury: hoarse voice, stridor, breathlessness": { beginner: "Smoke burns the airway: hoarse voice, noisy breathing" },
    "Circumferential eschar: limb ischaemia or restricted breathing": { beginner: "Tight burnt skin squeezes a limb or the chest" },
    "Infection, sepsis and scarring": { beginner: "Infection and tight scars" },
  },
  enquiry: {
    opening: "The fluid formula has been taught for decades, yet burn patients today often receive more fluid than it predicts.",
    questions: [
      {
        question: "How much fluid should a major burn receive, and can too much do harm?",
        status: "debated",
        answer: {
          beginner: "Too little fluid starves the organs; too much makes the tissues swell dangerously. The formula gives a starting point, and the team then adjusts the drip hour by hour by watching the urine.",
          student: "The Parkland formula estimates need from weight and burn area, but real requirements vary with depth, inhalation injury, delay and opioid use. Giving well above the estimate ('fluid creep') is linked to pulmonary oedema and compartment syndromes. Practice is to start by formula and titrate to urine output rather than follow the number.",
          advanced: "Urine output is itself an imperfect target. The roles of colloid rescue, lower-volume starting formulas and haemodynamic monitoring are unsettled, and practice differs between burn services. No endpoint has been shown clearly superior.",
        },
        discriminate: "Trials comparing a lower starting rate with the traditional rate, measuring both kidney injury and compartment syndrome, would show whether the usual harm is from too little or too much.",
        limits: "Evidence is largely observational; no study is cited here.",
        claims: ["SK-BRN-010", "SK-BRN-020"],
      },
    ],
  },
  sources: [S.cksBurns, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-BRN-010", text: "Skin barrier and regeneration from adnexal structures; determinants of burn depth; Jackson's zones; clinical features of each depth; mediator-driven local and systemic capillary leak and burn shock; haemoconcentration; inhalation injury, carbon monoxide and cyanide toxicity and the limits of pulse oximetry; circumferential eschar; infection, toxic shock syndrome and scarring; hypermetabolic response; uncertainty about resuscitation volume. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-BRN-001", text: "Complex burns: all electrical and chemical burns; thermal burns of critical areas (face, hands, feet, perineum, genitalia, across joints, circumferential); burns over 15% TBSA in adults or 10% in children (5% under 1 year). First aid: make safe, assess ABC and other injuries, stop the burning, remove non-adherent clothing and jewellery, within 3 hours irrigate with cool running water for 20 minutes (no ice), keep warm, lay cling film over (not wrapped around) the burn, no creams, elevate, analgesia. Chemical burns: irrigate with copious water for about an hour without neutralising. Immediate A&E admission: all complex and full-thickness burns, deep dermal burns over 5% TBSA in adults or any in children, circumferential deep dermal burns, high-pressure steam, suspected non-accidental injury, burns of face, hands, feet, genitalia, perineum or flexures, suspected inhalation injury (singed hairs, hoarse voice, stridor, carbon in sputum) or sepsis, significant comorbidity or other injuries. Seek burns advice if not healed within 2 weeks.", source: "nice-cks-burns-scalds", locator: "CKS Burns and scalds: Summary; Scenario: First aid and initial management", review: "unreviewed" },
    { id: "SK-BRN-020", text: "Hospital investigations (blood gas with carboxyhaemoglobin, CK and ECG); catheter and urine output; Lund and Browder estimation; early intubation for inhalation injury; IV fluids by the Parkland formula and thresholds; opioid analgesia and no prophylactic antibiotics; grafting; rehabilitation; escharotomy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
