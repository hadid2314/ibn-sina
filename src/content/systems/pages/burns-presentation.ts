import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Burns: how heat, chemicals and electricity damage skin and deeper tissue, why large burns cause fluid loss and shock,
 * how inhalation injury threatens the airway, and the first-hour approach (cooling, assessment of size and depth,
 * fluids, airway, referral and safeguarding). Teaching draft, not clinically reviewed. Investigation and management
 * points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const burnsPresentation: TopicPage = {
  slug: "burns-presentation",
  vignette: {
    text:
      "A 45-year-old man is rescued from a house fire after being trapped in a smoke-filled room. He has burns to his face, front of chest and both arms. His voice is hoarse, there is soot around his nostrils and singed nasal hair, and he is coughing up black sputum. Heart rate 118 per minute, blood pressure 124/80 mmHg, respiratory rate 24 per minute, oxygen saturation 95% on high-flow oxygen.",
    question: "What is the most urgent threat, and what should be done first?",
    reveal:
      "Inhalation injury threatening the airway. Hot gases and smoke damage the upper airway, which swells progressively over the next hours, and may also cause carbon monoxide and cyanide poisoning. Hoarseness, soot, singed hair and facial burns are warning signs. Call an anaesthetist early for assessment and probable early intubation before swelling makes it impossible, give high-flow oxygen, check carboxyhaemoglobin on a blood gas, then assess burn size and depth to plan fluids and transfer to a burns service. Pulse oximetry can read falsely normal with carbon monoxide.",
  },
  summary: {
    beginner:
      "A burn is damage to the skin, and sometimes deeper tissues, from heat, chemicals, electricity or radiation. Small, shallow burns heal by themselves. Deep burns destroy the skin so it cannot heal on its own. Big burns make the body leak fluid and can cause shock. Breathing in hot smoke can swell the airway. First aid is to stop the burning and cool the burn with running water.",
    student:
      "Assess with ABCDE, with early attention to the airway in inhalation injury and to carbon monoxide poisoning. Stop the burning process, cool with cool running water for 20 minutes (useful up to about 3 hours after injury), then cover with cling film. Estimate total body surface area (TBSA) burned using a Lund and Browder chart (or the rule of nines in adults, palm and fingers about 1% of TBSA), excluding simple erythema. Classify depth: superficial (epidermal), superficial partial thickness, deep partial thickness and full thickness. Large burns need intravenous fluids, commonly calculated by the Parkland formula, guided by urine output. Refer to a burns service by size, depth, site, mechanism and patient factors, and consider non-accidental injury.",
    advanced:
      "Burns release inflammatory mediators that cause capillary leak in burned and, once burns are large, unburned tissue, so hypovolaemia develops over hours; over-resuscitation is also harmful (fluid creep, compartment syndromes, pulmonary oedema). Depth evolves over 48 hours as the zone of stasis is lost or salvaged, which is why cooling and avoiding hypotension matter. Electrical injury causes deep damage with small skin wounds, arrhythmias and rhabdomyolysis. Later, a hypermetabolic state, infection and scarring dominate.",
  },
  normal: {
    beginner: "Skin keeps fluid in, germs out and body temperature steady.",
    student:
      "The epidermis provides the barrier; the dermis holds vessels, nerves, sweat glands and hair follicles. Epidermal cells in the follicles and glands regrow skin after partial-thickness injury.",
    advanced: "Healing depends on surviving dermal appendages: the deeper the burn, the fewer remain, the slower the healing and the greater the scarring.",
  },
  keyPoints: [
    "Stop the burning, then cool with cool running water for 20 minutes; cover with cling film; keep the patient warm.",
    "Hoarseness, stridor, soot, singed nasal hair, facial burns or burns in an enclosed space: early anaesthetic review for the airway.",
    "Estimate TBSA with a Lund and Browder chart; do not count simple erythema.",
    "Large burns need IV fluid resuscitation titrated to urine output; the Parkland formula is a starting point.",
    "Refer to burns services by size, depth, site, mechanism and patient factors; think safeguarding, especially in children.",
  ],
  mechanism: [
    {
      id: "heat",
      kind: "trigger",
      label: "Heat, chemical or electrical energy denatures skin proteins",
      why: {
        beginner: "Heat or chemicals cook or dissolve skin cells; the hotter or longer, the deeper the damage.",
        student: "Injury depends on temperature or concentration and contact time. Three zones form: central coagulation (dead), surrounding stasis (salvageable but at risk) and outer hyperaemia (recovers).",
      },
      claims: ["SKP-BRN-010"],
    },
    {
      id: "depth",
      kind: "process",
      label: "Depth of tissue destroyed decides healing (superficial to full thickness)",
      from: [{ id: "heat", verb: "determines", type: "causes" }],
      predict: "Why is a full-thickness burn often less painful than a superficial partial-thickness burn?",
      why: {
        beginner: "Shallow burns hurt and blister but heal; very deep burns destroy the nerves and cannot heal by themselves.",
        student: "Superficial burns are red and painful without blisters; superficial partial thickness are blistered, moist, pink, painful and blanch; deep partial thickness are blotchy, less sensitive, with sluggish capillary refill; full thickness are white, leathery or charred and painless.",
      },
      claims: ["SKP-BRN-010"],
    },
    {
      id: "leak",
      kind: "process",
      label: "Inflammatory mediators cause capillary leak (burn shock)",
      from: [{ id: "heat", verb: "in a large burn triggers", type: "causes" }],
      why: {
        beginner: "A big burn makes blood vessels leaky, so fluid seeps out of the blood and the body runs short.",
        student: "Histamine, prostaglandins, kinins and cytokines increase vascular permeability; plasma moves into the tissues, with oedema and hypovolaemia developing over the first hours and peaking within the first day.",
      },
      claims: ["SKP-BRN-010"],
    },
    {
      id: "inhale",
      kind: "process",
      label: "Hot gas and smoke injure the airway; carbon monoxide binds haemoglobin",
      from: [{ id: "heat", verb: "in an enclosed fire adds", type: "causes" }],
      why: {
        beginner: "Breathing in hot smoke burns and swells the throat, and the smoke contains poisons that stop the blood carrying oxygen.",
        student: "Thermal injury above the cords causes progressive oedema; smoke chemicals injure lower airways; carbon monoxide displaces oxygen from haemoglobin; hydrogen cyanide blocks cellular respiration.",
      },
      claims: ["SKP-BRN-010"],
    },
    {
      id: "eschar",
      kind: "process",
      label: "Circumferential full-thickness eschar constricts limb or chest",
      from: [{ id: "depth", verb: "when circumferential produces", type: "causes" }],
      why: {
        beginner: "Very deep burns form a stiff crust; if it goes all the way round a limb or the chest, it squeezes like a tight band.",
        student: "Inelastic eschar plus underlying oedema raises compartment pressure, compromising limb perfusion or chest wall movement; escharotomy releases it.",
      },
      claims: ["SKP-BRN-010"],
    },
    {
      id: "look",
      kind: "sign",
      label: "Blisters, colour, capillary refill and sensation show depth; hoarseness and soot show inhalation",
      from: [
        { id: "depth", verb: "is judged by", type: "reveals" },
        { id: "inhale", verb: "is suggested by", type: "reveals" },
      ],
      why: "Blanching and sensation indicate surviving dermis. Hoarseness, stridor, soot in the mouth or nose, singed hair, carbonaceous sputum and facial burns suggest inhalation injury.",
      claims: ["SKP-BRN-010"],
    },
    {
      id: "gas",
      kind: "lab",
      label: "Raised carboxyhaemoglobin and lactate; falling urine output",
      from: [
        { id: "inhale", verb: "is shown by", type: "reveals" },
        { id: "leak", verb: "is shown by", type: "reveals" },
      ],
      why: "Co-oximetry on a blood gas measures carboxyhaemoglobin (pulse oximetry overestimates saturation). A high lactate suggests hypoperfusion or cyanide. Hourly urine output via a catheter guides fluids. Creatine kinase and myoglobinuria indicate muscle damage in electrical burns.",
      claims: ["SKP-BRN-020"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Airway obstruction, burn shock, acute kidney injury, sepsis",
      from: [
        { id: "inhale", verb: "can cause", type: "risk" },
        { id: "leak", verb: "can cause", type: "risk" },
      ],
      why: "Airway oedema can obstruct within hours; under-resuscitation causes shock and acute kidney injury; loss of the skin barrier invites infection; electrical injury can cause arrhythmias.",
      claims: ["SKP-BRN-010"],
    },
  ],
  mindMap: [
    { label: "Mechanism", items: ["Flame", "Scald (commonest in children)", "Contact", "Chemical (alkali penetrates deeper)", "Electrical", "Radiation, including sunburn"] },
    { label: "Depth", items: ["Superficial (epidermal)", "Superficial partial thickness", "Deep partial thickness", "Full thickness"] },
    { label: "Systemic effects", items: ["Burn shock", "Inhalation injury", "Carbon monoxide and cyanide", "Rhabdomyolysis", "Hypothermia", "Hypermetabolism"] },
    { label: "Red flags", items: ["Hoarseness, stridor, soot", "Enclosed-space fire", "Large TBSA", "Circumferential burn", "Electrical or chemical burn", "Story inconsistent with injury"] },
    { label: "Key tests", items: ["Lund and Browder chart", "Blood gas with carboxyhaemoglobin", "Lactate", "U&E and CK", "ECG in electrical injury", "Urine output"] },
  ],
  presentation: {
    symptoms: [
      { text: "Mechanism, agent, duration of contact, time of injury and first aid given", node: "heat" },
      { text: "Enclosed-space fire, hoarse voice, cough, breathlessness", node: "inhale", presents: ["stridor", "breathlessness", "hoarseness-and-voice-change"] },
      { text: "Headache, confusion or drowsiness after smoke exposure", node: "inhale", presents: ["confusion-acute-and-chronic", "headache"] },
      { text: "Story that does not fit the burn, delayed presentation or a pattern burn in a child or vulnerable adult", node: "heat", presents: ["child-abuse-and-neglect", "elder-abuse"] },
    ],
    signs: [
      { text: "Burn size on a Lund and Browder chart; blistering, colour, capillary refill and sensation for depth", node: "look" },
      { text: "Facial burns, soot, singed nasal hair, stridor", node: "look" },
      { text: "Tachycardia, hypotension, cool peripheries", node: "leak", presents: ["shock-presentation"] },
      { text: "Circumferential burn with a tense limb, poor distal perfusion or restricted chest movement", node: "eschar" },
    ],
    labs: [
      { text: "Raised carboxyhaemoglobin and lactate on blood gas", node: "gas", claims: ["SKP-BRN-020"] },
      { text: "Raised creatine kinase, myoglobinuria and ECG changes after electrical injury", node: "gas", claims: ["SKP-BRN-020"] },
      { text: "Low urine output and rising creatinine", node: "shock", presents: ["oliguria-anuria"], claims: ["SKP-BRN-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment with airway priority, then burn size (Lund and Browder) and depth",
        shows: {
          beginner: "Checks breathing first, then works out how big and deep the burn is.",
          student: "Identifies inhalation injury and shock; TBSA and depth drive fluids and referral. Erythema is not counted.",
        },
        node: "look",
        claims: ["SKP-BRN-020"],
      },
      { test: "Arterial or venous blood gas with co-oximetry and lactate", shows: "Carboxyhaemoglobin, acidosis and lactate; suspected cyanide toxicity if lactate is very high.", node: "gas", claims: ["SKP-BRN-020"] },
      { test: "FBC, U&E, CK, glucose, group and save; ECG for electrical injury", shows: "Baseline for resuscitation, rhabdomyolysis and arrhythmia.", node: "gas", claims: ["SKP-BRN-020"] },
    ],
    confirmatory: [
      { test: "Urinary catheter with hourly output in large burns", shows: "The main guide to adequacy of fluid resuscitation.", node: "leak", claims: ["SKP-BRN-020"] },
      { test: "Fibreoptic assessment of the airway by an anaesthetist or ENT", shows: "Supraglottic oedema and soot below the cords.", node: "inhale", claims: ["SKP-BRN-020"] },
    ],
    definitive: [
      { test: "Reassessment of depth by the burns team over 48 hours", shows: "Whether the burn will heal or needs excision and grafting.", node: "depth", claims: ["SKP-BRN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stop the burning: remove clothing and jewellery, brush off dry chemicals then irrigate copiously; for electrical injury make the scene safe first", claims: ["SKP-BRN-001"] },
      { action: "Cool the burn with cool running water for 20 minutes, avoiding ice; then cover with cling film laid on, not wrapped; keep the patient warm", claims: ["SKP-BRN-001"] },
      { action: "High-flow oxygen; early anaesthetic review and intubation if airway burns or inhalation injury are suspected", claims: ["SKP-BRN-020"] },
      { action: "IV access through unburned skin if possible; IV opioid analgesia titrated to effect", claims: ["SKP-BRN-001", "SKP-BRN-020"] },
    ],
    firstLine: [
      { action: "Large burns (commonly over 15% TBSA in adults, 10% in children): IV crystalloid by the Parkland formula, 4 mL × weight (kg) × %TBSA over 24 hours, half in the first 8 hours from the time of the burn; adjust to urine output", claims: ["SKP-BRN-020"] },
      { action: "Small superficial burns: clean, leave small blisters intact, non-adherent dressing, analgesia, review", claims: ["SKP-BRN-001"] },
      { action: "Check tetanus status", claims: ["SKP-BRN-020"] },
    ],
    definitive: [
      { action: "Burns service care: excision and skin grafting for deep burns, dressings, nutrition, infection control and scar management", claims: ["SKP-BRN-020"] },
      { action: "Escharotomy for circumferential full-thickness burns compromising limb perfusion or ventilation", claims: ["SKP-BRN-020"] },
    ],
    escalation: [
      { action: "Discuss with a burns service: full-thickness or deep burns, large TBSA, burns to face, hands, feet, genitalia, perineum or major joints, circumferential, chemical, electrical or inhalation injury, extremes of age or comorbidity, and any safeguarding concern (with a safeguarding referral)", claims: ["SKP-BRN-001", "SKP-BRN-020"] },
    ],
  },
  reasoning: [
    { answer: "Skin is a barrier to fluid loss, infection and heat loss; it regrows from cells in the deep dermal appendages." },
    { answer: "Heat, chemicals or electricity coagulate tissue to a depth set by intensity and contact time; large burns release mediators that make capillaries leak." },
    { answer: "Hypovolaemic shock, airway obstruction, carbon monoxide and cyanide poisoning, compartment syndrome, acute kidney injury, infection and scarring." },
    { answer: "History of the mechanism and timing; size and depth on examination; hoarseness, soot or stridor for inhalation; signs of shock." },
    { answer: "Burn type in order of frequency: scald, flame, contact, chemical, electrical. Most dangerous: inhalation injury, large burns, electrical and deep circumferential burns. Always consider non-accidental injury." },
    { answer: "Airway signs, large TBSA, shock, circumferential or full-thickness burn, electrical or chemical injury, an inconsistent story." },
    { answer: "Secure the airway early, cool and cover, estimate size and depth, start fluids for large burns and titrate to urine output, give analgesia and refer." },
    { answer: "Inhalation signs mean early intubation; large TBSA means formal fluid resuscitation; circumferential eschar means escharotomy; concern about the story means safeguarding." },
  ],
  twist: {
    change: "A 2-year-old is brought in with a well-demarcated scald to both feet and buttocks in a glove-and-stocking pattern, said to have happened 2 days ago when he climbed into a hot bath.",
    consequence: "The pattern (symmetrical, sharp tide lines, sparing of flexures) and delay suggest forced immersion. Treat the burn, refer to the burns service and make a safeguarding referral following local child protection procedures.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with a large burn becomes hypotensive over the hours after the injury, even though little blood is lost.",
      prompt: "Where does the fluid go?",
      keyPoints: ["Burned tissue releases inflammatory mediators", "Capillary permeability rises", "Plasma moves into the interstitium", "Systemic leak once the burn is large", "Intravascular volume falls: burn shock"],
      model: "Burned tissue releases histamine, prostaglandins, kinins and cytokines that increase capillary permeability. Plasma leaks into burned tissue and, in large burns, throughout the body, so intravascular volume falls over hours. The result is hypovolaemic shock with oedema, which is why fluid needs are calculated from burn size and titrated to urine output.",
      rule: "Big burn, leaky vessels: plasma leaves the circulation.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old woman is rescued from a burning flat. She has facial burns, soot in her mouth and a hoarse voice. Oxygen saturation is 99% on high-flow oxygen.",
      prompt: "What are the two hidden dangers here?",
      keyPoints: ["Airway burn with progressive oedema", "Hoarseness and soot are warning signs", "Carbon monoxide poisoning", "Pulse oximetry falsely reassuring", "Early anaesthetic review and blood gas co-oximetry"],
      model: "Inhalation injury with progressive upper airway oedema, which may need early intubation before it becomes impossible, and carbon monoxide poisoning, which pulse oximetry cannot detect. Call an anaesthetist now, continue high-flow oxygen and measure carboxyhaemoglobin on a blood gas.",
      answerLabel: "Inhalation injury and carbon monoxide poisoning",
      rule: "Smoke, soot, hoarse: secure the airway early.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 35-year-old man spilled boiling water on his forearm 3 hours ago. The area is pink, moist and blistered, blanches on pressure with brisk refill and is very painful to touch.",
      lead: "What is the depth of this burn?",
      options: [
        { text: "Superficial partial thickness", why: "Correct. Blisters, moist pink base, brisk blanching and pain show an intact upper dermis." },
        { text: "Superficial (epidermal)", why: "Epidermal burns are red and painful without blisters.", errorType: "discrimination" },
        { text: "Deep partial thickness", why: "Would be blotchy, with sluggish or absent refill and reduced sensation.", errorType: "discrimination" },
        { text: "Full thickness", why: "Would be white, leathery or charred and painless.", errorType: "reading" },
        { text: "Depth cannot be assessed for 48 hours", why: "Depth can evolve, but initial assessment guides care now.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Superficial partial-thickness burns usually heal without surgery in about 2 weeks, with dressings and analgesia.",
      rule: "Blisters, pink, blanches, hurts: superficial partial.",
    },
    q4: {
      kind: "investigation",
      stem: "A 50-year-old electrician touched a high-voltage cable. He has small entry and exit wounds on his hand and foot and feels well.",
      lead: "Which investigation is most important now?",
      options: [
        { text: "12-lead ECG and creatine kinase", why: "Correct. Electrical injury causes arrhythmias and deep muscle damage with small skin wounds." },
        { text: "No tests, as the burns are small", why: "Skin wounds underestimate deep injury.", errorType: "threshold" },
        { text: "Swab of the wounds", why: "Infection is not the immediate risk.", errorType: "sequencing" },
        { text: "Chest radiograph only", why: "Does not show arrhythmia or muscle damage.", errorType: "application" },
        { text: "Skin biopsy", why: "Not helpful acutely.", errorType: "application" },
      ],
      correct: 0,
      explanation: "High-voltage injury needs ECG and cardiac monitoring, CK and urine for myoglobin, and assessment for compartment syndrome.",
      rule: "Electrical burn: the damage is deeper than the skin.",
    },
    q5: {
      kind: "management",
      stem: "A 25-year-old woman has just spilled hot oil on her thigh at home and arrives at a minor injuries unit 15 minutes later. The burn is red and blistering. She is otherwise well.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Cool the burn under cool running water for 20 minutes", why: "Correct. Cooling within the first hours reduces depth and pain." },
        { text: "Apply ice directly to the burn", why: "Ice causes vasoconstriction and further injury.", errorType: "knowledge" },
        { text: "Burst the blisters and apply cream", why: "Cooling comes first; small blisters are usually left intact.", errorType: "sequencing" },
        { text: "Start IV fluids by the Parkland formula", why: "Only for large burns.", errorType: "threshold" },
        { text: "Wrap tightly in cling film immediately", why: "Cool first, and lay cling film on rather than wrapping it tightly.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Stop the burning, cool for 20 minutes, cover with cling film, give analgesia, then assess size and depth.",
      rule: "Cool running water, 20 minutes.",
      safetyCritical: true,
    },
  },
  levels: {
    "Heat, chemical or electrical energy denatures skin proteins": { beginner: "Heat or chemicals damage skin" },
    "Depth of tissue destroyed decides healing (superficial to full thickness)": { beginner: "Deeper burns heal less well" },
    "Inflammatory mediators cause capillary leak (burn shock)": { beginner: "Big burns make vessels leak fluid" },
    "Hot gas and smoke injure the airway; carbon monoxide binds haemoglobin": { beginner: "Smoke swells the throat and poisons the blood" },
    "Circumferential full-thickness eschar constricts limb or chest": { beginner: "A deep burn crust squeezes like a band" },
    "Blisters, colour, capillary refill and sensation show depth; hoarseness and soot show inhalation": { beginner: "Look of the burn and voice give clues" },
    "Raised carboxyhaemoglobin and lactate; falling urine output": { beginner: "Blood gas and urine show the danger" },
    "Airway obstruction, burn shock, acute kidney injury, sepsis": { beginner: "Burns can block breathing and cause shock" },
  },
  enquiry: {
    opening: "Burns surgeons often wait before deciding whether a burn needs grafting, because a burn that looks the same on day one can turn out very differently by day three.",
    questions: [
      {
        question: "Why does burn depth change over the first two days, and can it be stopped?",
        status: "emerging",
        answer: {
          beginner: "Around the dead centre of a burn is a ring of injured skin that can either recover or die. Good first aid and good care help it recover.",
          student: "The zone of stasis has reduced blood flow; oedema, inflammation, infection, drying and hypotension can convert it to necrosis. Early cooling and adequate resuscitation are thought to limit this.",
          advanced: "Microvascular thrombosis, oxidative injury and programmed cell death all appear to contribute. Experimental treatments aimed at each have been studied, but none is established practice, and imaging such as laser Doppler is used to judge depth rather than change it.",
        },
        discriminate: "Do treatments that preserve dermal blood flow in the zone of stasis reduce the need for grafting in people?",
        limits: "Much of the evidence comes from animal models and small clinical studies with varied burn depths.",
        claims: ["SKP-BRN-010"],
      },
    ],
  },
  sources: [S.cksBurns, S.ukGuidance, S.textbook],
  claims: [
    { id: "SKP-BRN-010", text: "Skin structure and regeneration from dermal appendages; zones of coagulation, stasis and hyperaemia; clinical features of burn depth; mediator-driven capillary leak and burn shock; inhalation injury, carbon monoxide and cyanide; circumferential eschar; electrical injury; complications; progression of the zone of stasis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SKP-BRN-001", text: "Complex burns: all electrical and chemical burns; thermal burns of critical areas (face, hands, feet, perineum, genitalia, across joints, circumferential); burns over 15% TBSA in adults or 10% in children (5% under 1 year). First aid: make safe, assess ABC and other injuries, stop the burning, remove non-adherent clothing and jewellery, within 3 hours irrigate with cool running water for 20 minutes (no ice), keep warm, lay cling film over (not wrapped around) the burn, no creams, elevate, analgesia. Chemical burns: irrigate with copious water for about an hour without neutralising. Immediate A&E admission: all complex and full-thickness burns, deep dermal burns over 5% TBSA in adults or any in children, circumferential deep dermal burns, high-pressure steam, suspected non-accidental injury, burns of face, hands, feet, genitalia, perineum or flexures, suspected inhalation injury (singed hairs, hoarse voice, stridor, carbon in sputum) or sepsis, significant comorbidity or other injuries. Seek burns advice if not healed within 2 weeks.", source: "nice-cks-burns-scalds", locator: "CKS Burns and scalds: Summary; Scenario: First aid and initial management", review: "unreviewed" },
    { id: "SKP-BRN-020", text: "ABCDE with airway priority and early anaesthetic review in inhalation injury; stopping the burning process; cooling with cool running water for 20 minutes and covering with cling film; TBSA by Lund and Browder chart excluding erythema; blood gas with carboxyhaemoglobin and lactate; FBC, U&E, CK and ECG in electrical injury; urinary catheter and urine output; high-flow oxygen; IV opioid analgesia; IV crystalloid by Parkland formula (4 mL per kg per %TBSA over 24 hours, half in 8 hours) for large burns (commonly over 15% adults, 10% children); small burn care; tetanus; escharotomy; grafting; burns service referral criteria; safeguarding referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
