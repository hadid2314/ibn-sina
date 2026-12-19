import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Stevens-Johnson syndrome and toxic epidermal necrolysis. Teaching draft, not clinically reviewed.
 * Fast pass: management written from general UK teaching and not yet checked against NICE.
 */
export const stevensJohnsonSyndromeToxicEpidermalNecrolysisTen: TopicPage = {
  slug: "stevens-johnson-syndrome-toxic-epidermal-necrolysis-ten",
  vignette: {
    text:
      "A 27-year-old woman started lamotrigine for epilepsy three weeks ago. For two days she has had a fever, sore throat and gritty, red eyes. Today a dusky red rash has spread from her chest to her face and arms. The skin is painful to touch, and where her sleeve rubbed, the top layer has slid off, leaving a raw, wet surface. Her lips are crusted with blood and she cannot swallow because of mouth ulcers. Passing urine stings.",
    question: "What links the new medicine to skin that is peeling off, and what is the single most important action?",
    reveal:
      "A severe drug reaction in which the immune system kills the cells of the epidermis and the mucous membranes. Killer T cells that recognise the drug release proteins that make skin cells die all at once, so the epidermis separates from the dermis in sheets. The single most important action is to stop the drug immediately. She then needs admission to a specialist unit and to be cared for like a patient with a major burn, with early eye care. She must never take the drug again.",
  },
  summary: {
    beginner:
      "This is a rare and very serious reaction, nearly always to a medicine started in the previous few weeks. The immune system attacks the top layer of the skin and the linings of the mouth, eyes and genitals. It starts like flu with sore eyes and mouth, then a painful rash appears and the skin blisters and peels off. The person loses fluid and heat and can get infections, as with a bad burn. The medicine is stopped at once and the person is cared for in a specialist unit.",
    student:
      "Stevens-Johnson syndrome (SJS) and toxic epidermal necrolysis (TEN) are one disease on a spectrum of severity, defined by the body surface area with epidermal detachment: under 10% is SJS, 10 to 30% is SJS/TEN overlap, and over 30% is TEN. Most cases are caused by a drug started roughly one to four weeks earlier: allopurinol, anticonvulsants (carbamazepine, lamotrigine, phenytoin), sulfonamide antibiotics such as co-trimoxazole, nevirapine and oxicam non-steroidal anti-inflammatory drugs; infection (Mycoplasma pneumoniae) is a cause in children. A prodrome of fever, malaise, sore throat and sore eyes is followed by painful dusky macules and atypical flat target lesions starting on the face and trunk, flaccid blisters, a positive Nikolsky sign and sheet-like detachment, with haemorrhagic erosions of at least two mucosal sites (mouth, eyes, genitals). Diagnosis is clinical, supported by skin biopsy showing full-thickness epidermal necrosis. Management: stop the culprit drug immediately, admit to a burns or intensive care unit with dermatology, give supportive care (fluids, temperature, wound care, analgesia, nutrition, infection surveillance), involve ophthalmology early, and assess severity with SCORTEN.",
    advanced:
      "Drug-specific CD8 T cells and natural killer cells release granulysin, perforin and granzyme B and engage Fas, causing widespread keratinocyte apoptosis with a strikingly sparse dermal infiltrate. Strong HLA associations (HLA-B*15:02 with carbamazepine in people of Han Chinese and other South-East Asian ancestry; HLA-B*58:01 with allopurinol) allow screening before prescribing. No immunomodulatory treatment has been shown conclusively to improve survival, and a causative drug is not identified in a minority of cases.",
  },
  normal: {
    beginner: "The top layer of skin is a waterproof sheet stuck firmly to the layer beneath. It keeps water and heat in and germs out. The same kind of lining protects the mouth, eyes and genitals.",
    student:
      "Keratinocytes are bound to each other by desmosomes and to the basement membrane by hemidesmosomes. The intact epidermis limits water loss, regulates temperature and is a barrier to infection. Immune tolerance normally prevents T cells from attacking keratinocytes that have been exposed to drugs.",
    advanced: "Small-molecule drugs or their metabolites can bind non-covalently to particular HLA molecules or T-cell receptors, which explains the HLA restriction of some severe cutaneous reactions.",
  },
  keyPoints: [
    "A new drug in the last few weeks, then fever, sore eyes and mouth, then painful skin that blisters and peels: SJS/TEN.",
    "Stop the suspected drug immediately; this is the action that most affects outcome.",
    "Detachment under 10% of body surface area is SJS, 10 to 30% overlap, over 30% TEN.",
    "Manage as acute skin failure on a burns or intensive care unit; involve ophthalmology from day one.",
    "Mucosal involvement and a drug history separate it from staphylococcal scalded skin syndrome.",
  ],
  mechanism: [
    {
      id: "drug",
      kind: "trigger",
      label: "A new drug in the past weeks (or infection) in a susceptible person",
      why: {
        beginner: "The reaction nearly always follows a medicine started in the last few weeks. Certain medicines and certain inherited tissue types carry more risk.",
        student: "Allopurinol, carbamazepine, lamotrigine, phenytoin, sulfonamides, nevirapine and oxicam NSAIDs; onset typically one to four weeks after starting. Risk is higher with HIV infection and with specific HLA types.",
      },
      claims: ["SK-SJS-010"],
    },
    {
      id: "tcell",
      kind: "process",
      label: "Drug-specific cytotoxic T cells are activated",
      from: [{ id: "drug", verb: "is presented on HLA and", type: "causes" }],
      why: {
        beginner: "The immune system wrongly treats skin cells carrying the drug as a threat and sends killer cells to them.",
        student: "A delayed, T cell-mediated (type IV) hypersensitivity: CD8 T cells and natural killer cells accumulate in the epidermis and blister fluid.",
      },
      claims: ["SK-SJS-010"],
    },
    {
      id: "apoptosis",
      kind: "process",
      label: "Widespread keratinocyte death: the epidermis separates",
      from: [{ id: "tcell", verb: "release granulysin, perforin and Fas ligand, causing", type: "causes" }],
      predict: "The whole thickness of the epidermis dies and lifts off the dermis. Which functions of the skin are lost, and which other condition does this resemble?",
      why: {
        beginner: "The killer cells release substances that make skin cells die all together. The dead top layer lifts off the layer beneath.",
        student: "Mass apoptosis gives full-thickness epidermal necrosis with subepidermal split; the same occurs in mucosal epithelium.",
      },
      claims: ["SK-SJS-010"],
    },
    {
      id: "prodrome",
      kind: "symptom",
      label: "Fever, sore throat and sore eyes, then painful skin",
      from: [{ id: "tcell", verb: "first causes", type: "causes" }],
      why: {
        beginner: "It begins like flu, with burning eyes and a sore mouth. Then the skin becomes tender, which is unusual for an ordinary drug rash.",
        student: "A prodrome of one to three days precedes the rash. Skin pain and mucosal symptoms are the warning features that separate it from a simple morbilliform drug eruption.",
      },
      claims: ["SK-SJS-010"],
    },
    {
      id: "detach",
      kind: "sign",
      label: "Dusky macules, flaccid blisters, Nikolsky sign, sheets of detachment",
      from: [{ id: "apoptosis", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "Dark red patches appear on the face and chest and merge. Loose blisters form, and gentle rubbing slides the top layer off.",
        student: "Atypical flat targets and purpuric macules beginning on the face and upper trunk, then confluent erythema, flaccid bullae and detachment; Nikolsky sign positive. Extent of detached and detachable skin defines SJS, overlap and TEN.",
      },
      claims: ["SK-SJS-010"],
    },
    {
      id: "mucosa",
      kind: "sign",
      label: "Haemorrhagic erosions of mouth, eyes and genitals",
      from: [{ id: "apoptosis", verb: "in mucous membranes causes", type: "causes" }],
      why: {
        beginner: "The linings of the mouth, eyes and genitals blister and bleed, so eating, opening the eyes and passing urine are painful.",
        student: "Haemorrhagic crusting of the lips, oral ulceration, conjunctivitis with pseudomembranes, and genital and urethral erosions; the airway and gut can be involved in severe disease.",
      },
      claims: ["SK-SJS-010"],
    },
    {
      id: "biopsy",
      kind: "lab",
      label: "Biopsy: full-thickness epidermal necrosis; SCORTEN grades severity",
      from: [{ id: "apoptosis", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A small skin sample shows the whole top layer dead with little inflammation beneath. A score from the observations and blood tests estimates how dangerous the illness is.",
        student: "Histology separates it from staphylococcal scalded skin syndrome (split high in the epidermis) and immunobullous disease (direct immunofluorescence negative here). SCORTEN uses age, malignancy, heart rate, detached area, urea, glucose and bicarbonate.",
      },
      claims: ["SK-SJS-010"],
    },
    {
      id: "failure",
      kind: "complication",
      label: "Acute skin failure: fluid loss, hypothermia, sepsis, organ failure",
      from: [{ id: "detach", verb: "removes the barrier, causing", type: "risk" }],
      why: {
        beginner: "Without its top layer the skin leaks fluid and heat and lets bacteria in, as in a large burn. Infection is the main cause of death.",
        student: "Transepidermal fluid and protein loss, electrolyte disturbance, impaired thermoregulation, hypercatabolism and sepsis (Staphylococcus aureus, Pseudomonas); acute kidney injury and respiratory failure if bronchial epithelium sloughs.",
      },
      claims: ["SK-SJS-010"],
    },
    {
      id: "sequelae",
      kind: "complication",
      label: "Long-term scarring of eyes and other mucosae",
      from: [{ id: "mucosa", verb: "heals with", type: "risk" }],
      why: {
        beginner: "The eyes can scar, causing dry, painful eyes and loss of sight. Skin colour changes, nail loss and narrowing of the genital or food passages can follow.",
        student: "Dry eye, symblepharon, trichiasis and corneal scarring are the most disabling; also pigment change, nail dystrophy, and oesophageal, urethral and vaginal strictures.",
      },
      claims: ["SK-SJS-010"],
    },
  ],
  mindMap: [
    { label: "Culprit drugs", items: ["Allopurinol", "Carbamazepine", "Lamotrigine", "Phenytoin", "Sulfonamides (co-trimoxazole)", "Nevirapine", "Oxicam NSAIDs"] },
    { label: "Spectrum", items: ["SJS: under 10% detachment", "Overlap: 10 to 30%", "TEN: over 30%"] },
    { label: "Features", items: ["Prodrome", "Skin pain", "Atypical targets", "Flaccid blisters", "Nikolsky sign", "Mucosal erosions"] },
    { label: "Differentials", items: ["Erythema multiforme", "Staphylococcal scalded skin syndrome", "Morbilliform drug rash", "DRESS", "Pemphigus and pemphigoid", "Toxic shock syndrome", "Burns"] },
    { label: "Supportive care", items: ["Stop the drug", "Burns unit or intensive care", "Fluids and electrolytes", "Warm environment", "Non-adherent dressings", "Analgesia", "Nutrition", "Eye, mouth and genital care"] },
    { label: "Afterwards", items: ["Lifelong avoidance", "Allergy record and alert", "Yellow Card report", "Ophthalmology follow-up", "Psychological support"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fever, malaise, sore throat and sore, red eyes for a few days before the rash", node: "prodrome", presents: ["fever", "red-eye"], claims: ["SK-SJS-010"] },
      { text: "Painful, burning skin with a spreading rash", node: "detach", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Painful mouth with difficulty eating and drinking; stinging on passing urine", node: "mucosa" },
      { text: "A medicine started within the previous few weeks", node: "drug" },
    ],
    signs: [
      { text: "Dusky red macules and flat atypical targets on the face and trunk that become confluent", node: "detach" },
      { text: "Flaccid blisters and skin that shears off with light pressure (Nikolsky sign)", node: "detach" },
      { text: "Haemorrhagic crusted lips, oral erosions, conjunctivitis, genital erosions", node: "mucosa", presents: ["eye-pain-discomfort"] },
      { text: "Tachycardia, hypotension, hypothermia or high fever", node: "failure", presents: ["shock-presentation"] },
    ],
    labs: [
      { text: "Raised urea, low bicarbonate, raised glucose and electrolyte disturbance in severe disease", node: "failure" },
      { text: "Skin biopsy: full-thickness epidermal necrosis with a sparse dermal infiltrate", node: "biopsy" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Drug history covering the previous two months, and examination of all skin and mucosal surfaces with the detached area charted",
        shows: {
          beginner: "Which medicine is to blame and how much skin is affected.",
          student: "The likely culprit (started one to four weeks before onset) and the percentage of body surface area detached or detachable, which classifies the disease and guides fluids.",
        },
        node: "drug",
        claims: ["SK-SJS-010", "SK-SJS-001", "SK-SJS-020"],
      },
      { test: "Full blood count, urea and electrolytes, bicarbonate, glucose, liver function, clotting, CRP; blood cultures and skin swabs", shows: "Organ involvement, the components of SCORTEN, and a baseline for infection surveillance.", node: "failure", claims: ["SK-SJS-020"] },
    ],
    confirmatory: [
      { test: "Skin biopsy for histology, with direct immunofluorescence", shows: "Full-thickness epidermal necrosis; negative immunofluorescence excludes immunobullous disease; the level of split excludes staphylococcal scalded skin syndrome.", node: "biopsy", claims: ["SK-SJS-020"] },
      { test: "Mycoplasma serology or PCR, and chest radiograph", shows: "An infective trigger and lung involvement.", node: "drug", claims: ["SK-SJS-020"] },
    ],
    definitive: [
      { test: "SCORTEN severity score in the first days of admission", shows: "Predicted mortality, to guide the level of care and discussion with the family.", node: "biopsy", claims: ["SK-SJS-020"] },
      { test: "Daily ophthalmology examination", shows: "Conjunctival and corneal damage that needs early treatment to prevent scarring.", node: "sequelae", claims: ["SK-SJS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stop the suspected drug, and any non-essential drug, immediately", claims: ["SK-SJS-020"] },
      { action: "Assess airway, breathing and circulation; start intravenous fluids guided by the detached area and urine output; give effective analgesia; keep the patient warm", claims: ["SK-SJS-020"] },
      { action: "Urgent dermatology review and transfer to a burns unit or intensive care unit with experience of skin failure", claims: ["SK-SJS-020"] },
    ],
    firstLine: [
      { action: "Skin care: handle gently, leave detached epidermis in place as a biological dressing, apply greasy emollient and non-adherent dressings, nurse in a warm side room with barrier nursing", claims: ["SK-SJS-020"] },
      { action: "Mucosal care: ophthalmology from day one with lubricants and treatment as advised; mouth care and analgesic mouthwash; genital care and a urinary catheter if needed", claims: ["SK-SJS-020"] },
      { action: "Nutrition (nasogastric feeding if the mouth is too painful), venous thromboembolism prophylaxis and gastric protection", claims: ["SK-SJS-020"] },
    ],
    definitive: [
      { action: "Watch for sepsis with regular swabs and cultures; give antibiotics for evidence of infection rather than as routine prophylaxis", claims: ["SK-SJS-020"] },
      { action: "Record the allergy, tell the patient and GP which drug and related drugs to avoid for life, advise a medical alert, and report through the Yellow Card scheme", claims: ["SK-SJS-001", "SK-SJS-020"] },
    ],
    escalation: [
      { action: "Respiratory failure or airway involvement: intubation and ventilation in intensive care", claims: ["SK-SJS-020"] },
      { action: "Immunomodulating treatment (for example ciclosporin, corticosteroids or intravenous immunoglobulin) is a specialist decision; benefit is uncertain", claims: ["SK-SJS-020"] },
      { action: "Long-term follow-up for eye, skin, genital and psychological complications", claims: ["SK-SJS-020"] },
    ],
  },
  reasoning: [
    { answer: "The epidermis is a continuous sheet anchored to the dermis that keeps water and heat in and organisms out; mucosal epithelium does the same for the mouth, eyes and genitals." },
    { answer: "A drug triggers cytotoxic T cells that cause mass keratinocyte death, so the full thickness of the epidermis and mucosal epithelium necroses and separates." },
    { answer: "Acute skin failure: fluid, protein and heat loss, sepsis and organ failure; later scarring, especially of the eyes." },
    { answer: "Flu-like prodrome with sore eyes and mouth, then painful dusky rash, flaccid blisters, positive Nikolsky sign and haemorrhagic mucosal erosions, weeks after a new drug." },
    { answer: "Erythema multiforme (typical raised targets on the limbs, usually after herpes simplex, little detachment), staphylococcal scalded skin syndrome (children, no mucosal erosions), morbilliform drug rash, DRESS, pemphigus, toxic shock syndrome." },
    { answer: "Skin pain, blisters, mucosal involvement or a positive Nikolsky sign in any drug rash; increasing detached area; signs of sepsis or airway involvement." },
    { answer: "Remove the cause at once, then replace the lost functions of the skin as for a burn while it re-epithelialises, and protect the eyes." },
    { answer: "The detached area and SCORTEN (level of care), which drug is responsible (lifelong avoidance of it and related drugs), sepsis, and eye involvement." },
  ],
  twist: {
    change: "The patient is instead a 3-year-old with fever and tender red skin that wrinkles and peels in the flexures and around the mouth, the inside of the mouth and the eyes are normal, and no new medicine has been given.",
    consequence: "Superficial peeling with spared mucosae in a young child points to staphylococcal scalded skin syndrome, in which a toxin splits the epidermis high up. The treatment is intravenous anti-staphylococcal antibiotics and supportive care, and the outlook is much better.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with toxic epidermal necrolysis is managed like a patient with a major burn.",
      prompt: "What has been lost, and what follows from that?",
      keyPoints: ["Full-thickness epidermal necrosis and detachment", "Loss of barrier to water and protein", "Loss of temperature control", "Loss of barrier to infection, with sepsis the main cause of death"],
      model: "Cytotoxic T cells cause the full thickness of the epidermis to die and detach over a large area. The exposed dermis loses fluid, electrolytes and protein, cannot conserve heat and is open to bacterial colonisation and sepsis, and the illness is hypercatabolic. These are the same problems as a large superficial burn, so fluids, warmth, wound care, nutrition and infection surveillance are the treatment while the epidermis regrows.",
      rule: "No epidermis, no barrier: treat as a burn.",
    },
    q2: {
      kind: "recognition",
      stem: "A 60-year-old man started allopurinol for gout three weeks ago. He has two days of fever and sore eyes, then a painful dusky rash on his trunk with blisters covering about 5% of his body, crusted bleeding lips and mouth ulcers.",
      prompt: "What is the diagnosis and the first action?",
      keyPoints: ["New high-risk drug within weeks", "Prodrome then painful rash and blisters", "Mucosal erosions", "Under 10% detachment; stop the drug"],
      model: "Stevens-Johnson syndrome caused by allopurinol. Stop the allopurinol immediately and arrange urgent admission with dermatology input.",
      answerLabel: "Stevens-Johnson syndrome",
      rule: "New drug, sore eyes and mouth, painful blistering rash: stop the drug.",
    },
    q3: {
      kind: "management",
      stem: "A woman taking carbamazepine for three weeks is admitted with fever, painful confluent erythema, blistering over 15% of her body surface and oral and conjunctival erosions.",
      lead: "What is the most important first step in management?",
      options: [
        { text: "Stop carbamazepine", why: "Correct. Early withdrawal of the causative drug is the intervention most clearly linked to better outcome." },
        { text: "Start intravenous flucloxacillin", why: "This treats staphylococcal scalded skin syndrome; mucosal erosions and the drug history point away from it.", errorType: "discrimination" },
        { text: "Start high-dose oral prednisolone and continue carbamazepine", why: "Steroid benefit is uncertain, and continuing the culprit drug sustains the reaction.", errorType: "sequencing" },
        { text: "Switch carbamazepine to phenytoin", why: "Aromatic anticonvulsants cross-react; this may worsen the reaction.", errorType: "knowledge" },
        { text: "Deroof all blisters and remove loose skin", why: "Detached epidermis is left in place as a biological dressing.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Withdraw the drug first, then resuscitate and transfer to a specialist unit.",
      rule: "Stop the drug first.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A 22-year-old man has a cold sore, followed ten days later by raised, round lesions with three concentric colour zones on his palms, backs of the hands and elbows. He has one small mouth erosion, feels well and has no blisters or skin pain. He takes no medicines.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Erythema multiforme", why: "Correct. Typical raised targets in an acral distribution after herpes simplex, with minimal mucosal involvement and a well patient." },
        { text: "Stevens-Johnson syndrome", why: "Would show flat atypical targets on the trunk, skin pain, detachment, marked mucosal erosions and usually a drug trigger.", errorType: "discrimination" },
        { text: "Toxic epidermal necrolysis", why: "Requires extensive epidermal detachment.", errorType: "threshold" },
        { text: "Urticaria", why: "Weals are itchy, move within hours and lack a three-zone target.", errorType: "discrimination" },
        { text: "Staphylococcal scalded skin syndrome", why: "Affects young children with tender peeling erythema, not target lesions.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Erythema multiforme is now regarded as separate from SJS/TEN: usually infection-triggered, acral and self-limiting.",
      rule: "Raised acral targets after a cold sore: erythema multiforme.",
    },
    q5: {
      kind: "discrimination",
      stem: "A patient has a drug-induced blistering eruption with mucosal erosions. Epidermal detachment is charted at 35% of body surface area.",
      lead: "How is this classified?",
      options: [
        { text: "Toxic epidermal necrolysis", why: "Correct. Detachment of more than 30% of body surface area." },
        { text: "Stevens-Johnson syndrome", why: "Under 10% detachment.", errorType: "threshold" },
        { text: "SJS/TEN overlap", why: "Between 10 and 30% detachment.", errorType: "threshold" },
        { text: "Erythema multiforme major", why: "A separate condition with typical targets and little detachment.", errorType: "discrimination" },
        { text: "Drug reaction with eosinophilia and systemic symptoms", why: "Causes a widespread rash with facial oedema, eosinophilia and organ involvement, not sheet-like detachment.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The spectrum is defined by the area of detached and detachable epidermis, not by the area of redness.",
      rule: "Under 10 SJS, 10 to 30 overlap, over 30 TEN.",
    },
  },
  levels: {
    "A new drug in the past weeks (or infection) in a susceptible person": { beginner: "A medicine started in the last few weeks" },
    "Drug-specific cytotoxic T cells are activated": { beginner: "Killer immune cells are set against the skin" },
    "Widespread keratinocyte death: the epidermis separates": { beginner: "Skin cells die together and the top layer lifts off" },
    "Fever, sore throat and sore eyes, then painful skin": { beginner: "Flu-like start, sore eyes and mouth, then painful skin" },
    "Dusky macules, flaccid blisters, Nikolsky sign, sheets of detachment": { beginner: "Dark red patches, loose blisters, skin that slides off" },
    "Haemorrhagic erosions of mouth, eyes and genitals": { beginner: "Raw, bleeding mouth, eyes and genitals" },
    "Biopsy: full-thickness epidermal necrosis; SCORTEN grades severity": { beginner: "A skin sample confirms it; a score grades the danger" },
    "Acute skin failure: fluid loss, hypothermia, sepsis, organ failure": { beginner: "Fluid and heat are lost and infection gets in" },
    "Long-term scarring of eyes and other mucosae": { beginner: "Lasting scarring, especially of the eyes" },
  },
  enquiry: {
    opening: "This is an immune attack on the skin, so damping down the immune system seems the obvious treatment. The evidence has not settled it.",
    questions: [
      {
        question: "If T cells cause the damage, why is it still uncertain whether immunosuppressive treatment helps?",
        status: "debated",
        answer: {
          beginner: "By the time the rash appears, much of the damage is already under way, and the big risk is infection through raw skin. Medicines that calm the immune system might help the skin but make infection more likely. The illness is too rare for large trials, so doctors do not yet know which way the balance falls.",
          student: "Corticosteroids, intravenous immunoglobulin, ciclosporin and anti-TNF agents have each been used. The evidence is mostly from case series and registry comparisons with conflicting results, and none has been shown conclusively to reduce mortality. Supportive care and drug withdrawal remain the proven elements; immunomodulation is a specialist decision.",
          advanced: "Keratinocyte death is rapid and largely committed once cytotoxic mediators are released, so the therapeutic window may close before presentation. Observational comparisons are confounded by severity, timing and centre, and predicted-versus-observed mortality analyses depend on the calibration of the severity score. Signals for some agents remain hypothesis-generating until adequately powered randomised trials are done.",
        },
        discriminate: "Randomised trials comparing an immunomodulator with supportive care alone, stratified by severity and time from onset, with mortality and eye outcomes as end points.",
        limits: "Rarity makes such trials very hard to run, so practice varies between centres.",
        claims: ["SK-SJS-010", "SK-SJS-020"],
      },
    ],
  },
  sources: [S.cg183, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-SJS-010", text: "Causative drugs and latency; T cell-mediated keratinocyte apoptosis (granulysin, perforin, Fas) and HLA associations; classification by detached body surface area (under 10%, 10 to 30%, over 30%); prodrome, skin and mucosal features and Nikolsky sign; histology; components of SCORTEN; acute skin failure and long-term sequelae; distinction from erythema multiforme and staphylococcal scalded skin syndrome; uncertain evidence for immunomodulation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-SJS-001", text: "NICE CG183: suspect drug allergy from the history, examination and timing (anaphylaxis or urticaria usually within 1 hour; exanthem or fixed drug eruption 6 to 10 days after first exposure; DRESS 2 to 6 weeks; Stevens-Johnson syndrome or toxic epidermal necrolysis 7 to 14 days; within 3 days of re-exposure). Allergy is more likely if the drug is known to cause that reaction or a similar reaction occurred before, and less likely with a possible non-drug cause or gastrointestinal symptoms alone. After suspected drug anaphylaxis take 2 timed mast cell tryptase samples; do not use specific IgE testing outside specialist settings. Consider stopping the drug, treat the reaction, send severe reactions to hospital, and document the drug, reaction, date and drugs to avoid, recording allergy separately from adverse drug reactions and checking allergy status before every prescription. Refer to a specialist drug allergy service after suspected anaphylaxis or a severe non-immediate cutaneous reaction (DRESS, Stevens-Johnson syndrome, toxic epidermal necrolysis), and for suspected beta-lactam allergy when a beta-lactam is needed or likely to be needed often. After a non-selective NSAID reaction avoid all non-selective NSAIDs; asthma with nasal polyps suggests NSAID-sensitive asthma.", source: "nice-cg183", locator: "Recommendations 1.1 to 1.4", review: "unreviewed" },
    { id: "SK-SJS-020", text: "Immediate withdrawal of the culprit drug; early dermatology involvement and transfer to a burns or intensive care unit; supportive care of fluid balance, temperature, skin, mucosae, pain and nutrition; daily ophthalmology review; antibiotics for evidence of infection rather than routine prophylaxis; biopsy and SCORTEN; immunomodulation as a specialist decision of uncertain benefit; allergy documentation, lifelong avoidance and Yellow Card reporting. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
