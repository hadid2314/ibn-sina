import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Necrotising fasciitis. Teaching draft, not clinically reviewed.
 * Fast pass: management written from general UK teaching and not yet checked against NICE.
 */
export const necrotisingFasciitis: TopicPage = {
  slug: "necrotising-fasciitis",
  vignette: {
    text:
      "A 54-year-old man with type 2 diabetes scraped his shin on a garden wall two days ago. He comes to the emergency department at night with severe pain in the whole lower leg that paracetamol and codeine have not touched. The skin around the graze is only faintly pink and slightly swollen, but he cannot bear the calf being pressed well beyond the pink area. Temperature 38.6 °C, heart rate 124 per minute, blood pressure 96/58 mmHg. Two hours later a dusky purple patch with a blood-filled blister has appeared.",
    question: "Why is the pain so much worse than the skin looks, and why does this need a surgeon rather than only antibiotics?",
    reveal:
      "A rapidly spreading infection of the deep fascia and fat beneath the skin. Bacteria travel along the fascial plane, and their toxins clot the small vessels that feed the tissue above, so the deep tissue dies while the skin still looks nearly normal. Pain out of proportion, tenderness beyond the redness and systemic toxicity are the early clues; dusky skin and blisters come late. Dead, bloodless tissue cannot be reached by antibiotics, so treatment is resuscitation, immediate broad-spectrum intravenous antibiotics and urgent surgical exploration and debridement.",
  },
  summary: {
    beginner:
      "Necrotising fasciitis is a rare, fast and dangerous infection of the layer under the skin. Bacteria spread along it and cut off the blood supply, so tissue dies within hours. At first the skin looks only a little red, but the pain is severe and the person is very unwell. Antibiotics alone do not work because they cannot reach dead tissue. A surgeon must cut the dead tissue away urgently.",
    student:
      "A rapidly progressive necrotising infection of the subcutaneous fat and deep fascia, with thrombosis of the perforating vessels and secondary skin necrosis. Type 1 is polymicrobial (mixed anaerobes and aerobes), typically in older people with diabetes, after surgery, or in the perineum (Fournier gangrene). Type 2 is monomicrobial, classically group A streptococcus, sometimes with Staphylococcus aureus, and can strike healthy people after minor trauma, often with toxic shock. Risk factors: diabetes, immunosuppression, injecting drug use, chronic kidney or liver disease, alcohol excess, recent surgery or trauma, and chickenpox in children. Early: pain out of proportion to the signs, tenderness beyond the erythema, tense oedema, fever and tachycardia. Late: dusky or purple skin, haemorrhagic bullae, crepitus, skin anaesthesia and septic shock. It is a clinical diagnosis confirmed at operation; imaging and scores must not delay surgery. Treatment: sepsis resuscitation, broad-spectrum intravenous antibiotics including clindamycin, urgent and repeated surgical debridement, and intensive care.",
    advanced:
      "Streptococcal superantigens cross-link MHC class II and T-cell receptors to produce a cytokine storm, and M protein and streptolysins promote platelet-leucocyte aggregates that occlude the microvasculature; this is why tissue destruction outruns bacterial load and why a protein synthesis inhibitor is added to a beta-lactam. Blood tests and the laboratory risk score lack sensitivity early on, and gas on imaging is absent in most streptococcal cases, so a normal result does not exclude the diagnosis.",
  },
  normal: {
    beginner: "Under the skin is a layer of fat, and beneath that a sheet of tough tissue that wraps the muscles. Small blood vessels pass up through these layers to feed the skin.",
    student:
      "The deep fascia is a relatively avascular fibrous sheet. The overlying subcutaneous tissue and skin are supplied by perforating vessels that cross the fascial plane, and cutaneous nerves run in the same layer. The loose plane over the fascia offers little barrier to spread.",
    advanced: "Poor fascial blood supply limits delivery of neutrophils and antibiotics; an intact skin barrier and normal neutrophil function are the main defences.",
  },
  keyPoints: [
    "Pain out of proportion to the skin signs, in an unwell patient, is necrotising fasciitis until proven otherwise.",
    "Tenderness extends beyond the redness; the skin can look nearly normal early on.",
    "Dusky skin, haemorrhagic blisters, crepitus and numbness are late signs.",
    "It is a surgical emergency: do not wait for imaging or blood results before calling the surgeons.",
    "Resuscitate, give broad-spectrum intravenous antibiotics including clindamycin, and debride urgently and repeatedly.",
  ],
  mechanism: [
    {
      id: "breach",
      kind: "trigger",
      label: "Bacteria enter through a skin breach, often with diabetes or immunosuppression",
      why: {
        beginner: "A cut, scratch, operation wound or injection site lets bacteria in. Sometimes the break is too small to find. Diabetes and a weak immune system make it easier for them to take hold.",
        student: "Trauma, surgery, injection sites, ulcers, perianal or genital infection, and varicella lesions in children. Type 2 (group A streptococcus) may follow blunt trauma with no visible portal.",
      },
      claims: ["SK-NF-010"],
    },
    {
      id: "spread",
      kind: "process",
      label: "Infection spreads rapidly along the fascial plane",
      from: [{ id: "breach", verb: "seeds the deep layer, where", type: "causes" }],
      why: {
        beginner: "The bacteria run sideways along the layer under the skin, far beyond the original wound, within hours.",
        student: "Bacterial enzymes (hyaluronidase, streptokinase, proteases) break down tissue; the poorly perfused fascial plane offers little resistance, so the deep margin lies well beyond the visible erythema.",
      },
      claims: ["SK-NF-010"],
    },
    {
      id: "thromb",
      kind: "process",
      label: "Toxins thrombose perforating vessels: fascia and fat necrose",
      from: [{ id: "spread", verb: "releases toxins that", type: "causes" }],
      predict: "The vessels and nerves to the skin run through the dying layer. What will happen to skin colour and skin sensation as this progresses?",
      why: {
        beginner: "Poisons from the bacteria clot the small blood vessels. The fat and the tough sheet beneath it die and turn to grey, watery tissue.",
        student: "Microvascular thrombosis causes liquefactive necrosis of fascia and fat ('dishwater' fluid, fascia that parts with a finger and does not bleed). Ischaemic tissue is beyond the reach of antibiotics and immune cells.",
      },
      claims: ["SK-NF-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Severe pain out of proportion to the skin signs",
      from: [{ id: "thromb", verb: "under near-normal skin is felt as", type: "causes" }],
      why: {
        beginner: "The damage is deep, so it hurts far more than the skin's appearance suggests, and it hurts beyond the red area.",
        student: "Deep ischaemia and inflammation stimulate nociceptors before the skin is involved; opioid-resistant pain and tenderness beyond the erythema are the key early findings.",
      },
      claims: ["SK-NF-010"],
    },
    {
      id: "skin",
      kind: "sign",
      label: "Dusky skin, haemorrhagic bullae, crepitus, numbness",
      from: [{ id: "thromb", verb: "then cuts off the skin's supply, giving", type: "causes" }],
      why: {
        beginner: "Once its blood supply has gone, the skin turns purple or grey, blisters and then goes numb as the nerves die. Gas from some bacteria can be felt crackling under the skin.",
        student: "Tense woody oedema, then violaceous discolouration, haemorrhagic bullae and necrosis; anaesthesia from infarcted cutaneous nerves; crepitus in gas-forming (mainly polymicrobial) infection. These are late signs.",
      },
      claims: ["SK-NF-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Raised CRP, white cells, lactate and creatine kinase; low sodium",
      from: [{ id: "thromb", verb: "is reflected in", type: "reveals" }],
      why: {
        beginner: "Blood tests show severe infection and tissue damage, but they can lag behind and must not hold up treatment.",
        student: "High CRP and white cell count, low sodium, raised creatinine, glucose and lactate, and raised creatine kinase if muscle is involved. A laboratory risk score built from such results supports suspicion but cannot rule the diagnosis out.",
      },
      claims: ["SK-NF-010"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Septic or toxic shock and multi-organ failure",
      from: [{ id: "spread", verb: "floods the circulation with toxins, causing", type: "risk" }],
      why: {
        beginner: "Bacteria and their poisons reach the blood. Blood pressure falls and the kidneys, lungs and other organs start to fail.",
        student: "Superantigen-driven cytokine release in streptococcal disease gives toxic shock; acute kidney injury, coagulopathy and respiratory failure follow.",
      },
      claims: ["SK-NF-010"],
    },
    {
      id: "loss",
      kind: "complication",
      label: "Extensive tissue loss, amputation, death",
      from: [
        { id: "thromb", verb: "if not excised leads to", type: "risk" },
        { id: "shock", verb: "contributes to", type: "worsens" },
      ],
      why: {
        beginner: "The longer the dead tissue stays, the more is lost. Large areas may need removing and later skin grafts, sometimes a limb, and the infection can be fatal.",
        student: "Mortality is high even with treatment, and rises with delay to first debridement. Survivors often need reconstruction and prolonged rehabilitation.",
      },
      claims: ["SK-NF-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Type 1: polymicrobial", "Type 2: group A streptococcus", "Fournier gangrene (perineum)", "Clostridial gas gangrene (muscle)"] },
    { label: "Risk factors", items: ["Diabetes", "Immunosuppression", "Injecting drug use", "Recent surgery or trauma", "Alcohol excess", "Chronic kidney or liver disease", "Chickenpox in children"] },
    { label: "Early clues", items: ["Pain out of proportion", "Tenderness beyond erythema", "Tense oedema", "Fever and tachycardia", "Rapid progression"] },
    { label: "Late signs", items: ["Dusky or purple skin", "Haemorrhagic bullae", "Crepitus", "Skin numbness", "Shock"] },
    { label: "Treatment", items: ["Sepsis resuscitation", "Broad-spectrum IV antibiotics with clindamycin", "Urgent debridement", "Repeat look", "Intensive care", "Reconstruction"] },
    { label: "Differentials", items: ["Cellulitis", "Abscess", "Deep vein thrombosis", "Compartment syndrome", "Pyomyositis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Severe, worsening pain that opioids barely help and that seems excessive for the skin appearance", node: "pain", claims: ["SK-NF-010"] },
      { text: "Fever, rigors, feeling very unwell; sometimes vomiting or diarrhoea in streptococcal disease", node: "shock", presents: ["fever"] },
      { text: "Swollen, tense limb, perineum or abdominal wall", node: "spread", presents: ["swollen-limb-s"] },
      { text: "Later, loss of pain and numbness over the area", node: "skin" },
    ],
    signs: [
      { text: "Tenderness extending beyond the margin of erythema; woody, tense oedema", node: "pain" },
      { text: "Erythema that spreads over hours despite antibiotics", node: "spread", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Dusky or purple patches, haemorrhagic bullae, skin necrosis, crepitus", node: "skin" },
      { text: "Tachycardia, hypotension, confusion", node: "shock", presents: ["shock-presentation", "confusion-acute-and-chronic"] },
    ],
    labs: [
      { text: "High CRP and white cell count, low sodium, raised lactate, creatinine and creatine kinase", node: "bloods" },
      { text: "Blood and tissue cultures identify the organisms", node: "breach" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment with the margins marked and re-examined frequently",
        shows: {
          beginner: "Whether the pain and illness are out of keeping with the skin, and how fast the area is spreading.",
          student: "The diagnosis is clinical. Mark the erythema, document the time, and escalate on pain out of proportion, rapid spread or systemic toxicity.",
        },
        node: "pain",
        claims: ["SK-NF-010", "SK-NF-020"],
      },
      { test: "Bloods: full blood count, CRP, urea and electrolytes, glucose, creatine kinase, clotting, lactate (blood gas), blood cultures, group and save", shows: "Severity of sepsis and tissue damage; supports but does not exclude the diagnosis.", node: "bloods", claims: ["SK-NF-020"] },
    ],
    confirmatory: [
      { test: "Imaging (CT or MRI; plain film may show gas) only if the diagnosis is uncertain and the patient is stable", shows: "Fascial thickening, fluid and gas. Absence of gas does not exclude it, and imaging must not delay surgery.", node: "spread", claims: ["SK-NF-020"] },
    ],
    definitive: [
      { test: "Surgical exploration with tissue for urgent Gram stain, culture and histology", shows: "Grey, non-bleeding fascia that separates easily with a finger, thin 'dishwater' fluid and thrombosed vessels confirm the diagnosis and define the extent.", node: "thromb", claims: ["SK-NF-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat as sepsis: oxygen if needed, intravenous access and fluids, cultures, lactate, urine output monitoring, and senior help early", claims: ["SK-NF-020"] },
      { action: "Call the surgical team (general, plastic, orthopaedic or urology by site) at once on clinical suspicion; do not wait for imaging or results", claims: ["SK-NF-001", "SK-NF-020"] },
      { action: "Broad-spectrum intravenous antibiotics immediately according to local policy, covering streptococci, staphylococci, Gram-negatives and anaerobes, with clindamycin added to suppress toxin production", claims: ["SK-NF-020"] },
    ],
    firstLine: [
      { action: "Urgent surgical debridement of all non-viable skin, fat and fascia back to healthy bleeding tissue", claims: ["SK-NF-020"] },
      { action: "Analgesia, glucose control and intensive care support for organ failure", claims: ["SK-NF-020"] },
    ],
    definitive: [
      { action: "Planned return to theatre, usually within a day, and repeated until no further necrosis; narrow antibiotics with microbiology advice once cultures are known", claims: ["SK-NF-020"] },
      { action: "Wound care, later reconstruction with skin grafts or flaps, nutrition, physiotherapy and psychological support", claims: ["SK-NF-020"] },
    ],
    escalation: [
      { action: "Refractory shock or streptococcal toxic shock: intensive care, vasopressors and consideration of intravenous immunoglobulin on specialist advice", claims: ["SK-NF-020"] },
      { action: "Amputation when a limb is not salvageable or to control life-threatening infection; a defunctioning stoma may be needed in perineal disease", claims: ["SK-NF-020"] },
      { action: "Invasive group A streptococcal infection is notifiable: inform the health protection team, who advise on close contacts", claims: ["SK-NF-020"] },
    ],
  },
  reasoning: [
    { answer: "Skin and fat are fed by vessels that pass up through the deep fascia; intact skin and working neutrophils keep bacteria out of this plane." },
    { answer: "Bacteria reach the fascial plane, spread along it quickly and release toxins that thrombose the perforating vessels, so fascia and fat die." },
    { answer: "Deep necrosis first, then skin infarction and nerve death; toxins and bacteria in the blood cause shock and organ failure." },
    { answer: "Agonising pain and systemic illness with little to see, tenderness beyond the redness, then dusky skin, blisters, crepitus and numbness." },
    { answer: "Cellulitis (pain matches signs, patient usually well, responds to antibiotics), abscess, deep vein thrombosis, compartment syndrome, pyomyositis and gas gangrene." },
    { answer: "Pain out of proportion, rapid spread, haemorrhagic bullae, crepitus, skin numbness, hypotension, or cellulitis that worsens on antibiotics." },
    { answer: "Antibiotics cannot penetrate dead, bloodless tissue, so source control by surgery is the treatment; resuscitation and antibiotics run alongside, and clindamycin switches off toxin synthesis." },
    { answer: "Site (perineal disease may need urology and a stoma), organism once known, extent found at operation, response at the second look, and comorbidity such as diabetes." },
  ],
  twist: {
    change: "The same man is afebrile with a heart rate of 82 per minute, the redness is warm and well demarcated, pain is moderate and confined to the red area, and he is comfortable on paracetamol.",
    consequence: "Pain in keeping with the signs and no systemic toxicity fit cellulitis: mark the margin, give antibiotics and review. The safety net is explicit: worsening pain, spread or new systemic upset means urgent surgical review.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the skin can look almost normal early in necrotising fasciitis while the patient is in severe pain.",
      prompt: "Which layer is infected first, and where does the skin get its blood supply?",
      keyPoints: ["Infection starts and spreads in the fascia and subcutaneous fat", "Toxins thrombose perforating vessels", "Deep tissue ischaemia and necrosis cause pain", "Skin changes follow later once its supply is lost"],
      model: "The infection spreads along the deep fascial plane beneath intact skin. Toxins thrombose the small vessels there, so fascia and fat become ischaemic and necrotic, which is intensely painful. The skin is affected only later, when the perforating vessels and nerves that cross the plane are destroyed, producing dusky colour, bullae and finally numbness.",
      rule: "The disease is under the skin before it is in the skin.",
    },
    q2: {
      kind: "recognition",
      stem: "A 67-year-old man with poorly controlled diabetes has two days of perineal pain and fever. His scrotum is swollen, red and exquisitely tender with a black patch, a foul smell and crackling on palpation. Heart rate 130 per minute, blood pressure 88/50 mmHg.",
      prompt: "What is this, and what is the priority?",
      keyPoints: ["Necrotising infection of the perineum and genitalia", "Diabetes as a risk factor", "Crepitus and necrosis are late signs", "Resuscitation, antibiotics and immediate surgical debridement"],
      model: "Fournier gangrene, necrotising fasciitis of the perineum, usually polymicrobial. He needs sepsis resuscitation, broad-spectrum intravenous antibiotics and immediate surgical debridement.",
      answerLabel: "Fournier gangrene",
      rule: "Perineal pain, crepitus and sepsis: theatre.",
    },
    q3: {
      kind: "management",
      stem: "A 40-year-old woman has severe forearm pain a day after a minor cut. There is mild erythema, tense swelling and marked tenderness well beyond the red area. Temperature 39.1 °C, heart rate 128 per minute, blood pressure 92/54 mmHg. Fluids and intravenous antibiotics have been started.",
      lead: "What is the most important next step?",
      options: [
        { text: "Urgent surgical review for exploration and debridement", why: "Correct. Clinical suspicion is enough; surgery confirms the diagnosis and is the treatment." },
        { text: "MRI of the forearm before deciding", why: "Imaging delays surgery in an unstable patient with a clinical diagnosis.", errorType: "sequencing" },
        { text: "Admit for intravenous antibiotics and review the margin in 24 hours", why: "This is the plan for cellulitis; here it allows necrosis to spread.", errorType: "application" },
        { text: "Elevate the arm and request a Doppler ultrasound for thrombosis", why: "Thrombosis does not cause this degree of pain and septic shock.", errorType: "discrimination" },
        { text: "Await the laboratory risk score before calling the surgeons", why: "A low score does not exclude the diagnosis.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Pain out of proportion, tenderness beyond erythema and shock mandate immediate surgical exploration.",
      rule: "Suspect it, call the surgeon.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A patient with suspected necrotising fasciitis due to group A streptococcus is receiving a broad-spectrum beta-lactam. The microbiologist advises adding clindamycin.",
      lead: "What is the main reason for adding it?",
      options: [
        { text: "It inhibits bacterial protein synthesis and so reduces toxin production", why: "Correct. Toxins drive the tissue destruction and shock." },
        { text: "It covers Pseudomonas aeruginosa", why: "Clindamycin has no useful activity against Pseudomonas.", errorType: "knowledge" },
        { text: "It penetrates necrotic tissue, removing the need for surgery", why: "No antibiotic reaches avascular dead tissue adequately; surgery is still required.", errorType: "mechanism" },
        { text: "Group A streptococcus is usually resistant to penicillins", why: "It remains penicillin-sensitive.", errorType: "knowledge" },
        { text: "It prevents Clostridioides difficile infection", why: "Clindamycin is itself a recognised cause of it.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "A protein synthesis inhibitor suppresses exotoxin and superantigen production and remains active when bacteria are in a slow-growing phase.",
      rule: "Clindamycin for the toxin, the knife for the tissue.",
    },
    q5: {
      kind: "discrimination",
      stem: "Four patients have a red, swollen, painful lower leg.",
      lead: "Which finding most strongly suggests necrotising fasciitis rather than cellulitis?",
      options: [
        { text: "Reduced skin sensation over a dusky area with haemorrhagic blisters", why: "Correct. Skin infarction and death of cutaneous nerves indicate deep necrosis." },
        { text: "A well-demarcated raised red edge", why: "Typical of erysipelas, a superficial infection.", errorType: "discrimination" },
        { text: "Tender inguinal lymph nodes", why: "Common in simple cellulitis.", errorType: "discrimination" },
        { text: "Athlete's foot between the toes on the same side", why: "A usual portal of entry for cellulitis.", errorType: "reading" },
        { text: "A raised CRP", why: "Raised in both; it does not separate them.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Dusky skin, haemorrhagic bullae, crepitus and anaesthesia are hard signs of necrosis; pain out of proportion is the earlier clue.",
      rule: "Numb, dusky, blistered skin is dead underneath.",
    },
  },
  levels: {
    "Bacteria enter through a skin breach, often with diabetes or immunosuppression": { beginner: "Bacteria get in through a break in the skin" },
    "Infection spreads rapidly along the fascial plane": { beginner: "Infection runs along the layer under the skin" },
    "Toxins thrombose perforating vessels: fascia and fat necrose": { beginner: "Poisons clot small vessels and deep tissue dies" },
    "Severe pain out of proportion to the skin signs": { beginner: "Terrible pain with little to see" },
    "Dusky skin, haemorrhagic bullae, crepitus, numbness": { beginner: "Purple skin, blood blisters, crackling, numbness" },
    "Raised CRP, white cells, lactate and creatine kinase; low sodium": { beginner: "Blood tests show severe infection and tissue damage" },
    "Septic or toxic shock and multi-organ failure": { beginner: "Blood pressure falls and organs fail" },
    "Extensive tissue loss, amputation, death": { beginner: "Large areas of tissue or a limb are lost; it can be fatal" },
  },
  enquiry: {
    opening: "A blood-test score was designed to pick out necrotising fasciitis from ordinary soft tissue infection. How far can it be trusted?",
    questions: [
      {
        question: "If blood tests reflect severe infection and tissue death, why can a laboratory score not rule necrotising fasciitis out?",
        status: "debated",
        answer: {
          beginner: "Early on the infection is deep and small, and the blood tests may not have changed much yet. By the time they are clearly abnormal, a lot of tissue has already died. So doctors go by the pain and how ill the person is.",
          student: "Composite laboratory scores use markers such as CRP, white cell count, haemoglobin, sodium, creatinine and glucose. They were derived retrospectively, and later studies have found that a low score misses a meaningful proportion of proven cases. A high score supports suspicion; a low one does not exclude it. Clinical features and surgical exploration decide.",
          advanced: "The component markers are non-specific and time-dependent, and spectrum bias in derivation cohorts (late, florid disease against uncomplicated cellulitis) inflates apparent accuracy. Fulminant streptococcal disease in a previously healthy person may present before the inflammatory markers rise.",
        },
        discriminate: "Prospective studies that apply the score at first presentation to all patients with suspected severe soft tissue infection, with operative findings as the reference.",
        limits: "The condition is rare and operative confirmation is only available in those who go to theatre, so unbiased accuracy estimates are hard to obtain.",
        claims: ["SK-NF-010"],
      },
    ],
  },
  sources: [S.ng141, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-NF-010", text: "Microbiological types and risk factors; spread along the fascial plane, toxin-mediated microvascular thrombosis and necrosis; early features (pain out of proportion, tenderness beyond erythema) and late features (dusky skin, haemorrhagic bullae, crepitus, anaesthesia); laboratory findings and the limits of laboratory risk scores; toxic shock; operative findings; Fournier gangrene. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-NF-001", text: "NG141: exclude mimics (immunisation or bite reactions, venous insufficiency); consider a swab only if skin is broken with penetrating injury, water exposure or infection acquired abroad; consider marking the edge. Offer an antibiotic, orally unless unable or severely unwell; review IV by 48 hours. Adults: flucloxacillin 5 to 7 days; clarithromycin, doxycycline or (in pregnancy) erythromycin if allergic; near the eyes or nose co-amoxiclav 7 days. Manage predisposing conditions (diabetes, venous insufficiency, eczema, oedema). Reassess if worse, not improving in 2 to 3 days, systemically very unwell, disproportionate pain or spreading. Refer to hospital for orbital cellulitis, osteomyelitis, septic arthritis, necrotising fasciitis or sepsis. No routine prophylaxis; specialists may consider it after 2 or more treated episodes in 12 months.", source: "nice-ng141", locator: "Recommendations 1.1.1 to 1.1.14, 1.2.1 (table 1), 1.3.1, 1.3.2", review: "unreviewed" },
    { id: "SK-NF-020", text: "Clinical diagnosis with immediate surgical referral not delayed by imaging; sepsis resuscitation; broad-spectrum intravenous antibiotics by local policy with clindamycin; urgent and repeated surgical debridement; intensive care; intravenous immunoglobulin considered on specialist advice in streptococcal toxic shock; notification of invasive group A streptococcal infection; reconstruction and rehabilitation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
