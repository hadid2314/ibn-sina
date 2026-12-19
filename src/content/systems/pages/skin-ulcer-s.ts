import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Skin ulcer(s): how a break in the skin fails to heal when venous return, arterial supply, sensation, pressure
 * relief or normal tissue is lost, and how to tell venous, arterial, neuropathic, pressure and malignant ulcers apart.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching and have
 * not yet been checked against UK guidance.
 */
export const skinUlcerS: TopicPage = {
  slug: "skin-ulcer-s",
  vignette: {
    text:
      "A 72-year-old man who smokes has a sore on the top of his left foot over a toe joint that has not healed for six weeks. It is small, round and deep with a pale base, and very painful, especially at night in bed; he now sleeps with his leg hanging over the side. The foot is cool and shiny with no hair, and you cannot feel the foot pulses.",
    question: "What is causing this ulcer, and what should happen next?",
    reveal:
      "This is an arterial ulcer from peripheral arterial disease: narrowed arteries cannot deliver enough blood for a minor wound to heal. Night pain relieved by hanging the leg down means rest pain, a sign of chronic limb-threatening ischaemia. Measure the ankle-brachial pressure index (ABPI) with Doppler (bearing in mind calcified arteries can falsely raise it), and refer urgently to the vascular team for imaging and revascularisation. Compression bandaging must not be used. Start smoking cessation and cardiovascular risk reduction.",
  },
  summary: {
    beginner:
      "An ulcer is an open sore where the skin has broken down and will not heal. On the legs and feet the main causes are poor flow of blood back up the veins, poor arterial blood supply, loss of feeling (often from diabetes) and long pressure on the skin. Rarely, a sore that will not heal is a skin cancer. Finding the cause matters because the treatment for one type can harm another.",
    student:
      "Venous ulcers (the commonest) lie in the gaiter area, usually over the medial malleolus; they are shallow with sloping edges and a granulating base, and come with oedema, haemosiderin staining, varicose eczema and lipodermatosclerosis. Arterial ulcers are distal (toes, heel, pressure points), punched out, painful, with a pale base and signs of ischaemia. Neuropathic ulcers are painless, on weight-bearing areas of the sole, surrounded by callus, in a foot with reduced sensation. Pressure ulcers form over bony prominences in immobile people. Atypical ulcers (unusual site, rolled or raised edge, rapid growth, failure to heal) need biopsy for malignancy, and pyoderma gangrenosum and vasculitis are rarer causes. Every leg ulcer needs an ABPI before compression. Diabetic foot ulcers need same-day or urgent assessment by the specialist foot team.",
    advanced:
      "Mixed arterial and venous disease is common in older people, and calcified, incompressible arteries in diabetes and chronic kidney disease give falsely high or unrecordable ABPI values, so toe pressures and Doppler waveforms are needed. In the neuropathic diabetic foot, autonomic neuropathy causes dry, fissured skin and arteriovenous shunting, and motor neuropathy deforms the foot and creates new pressure points, so pulses can be bounding while the foot is still at risk. Chronic wounds stall in the inflammatory phase, with high protease activity and biofilm, which is why debridement helps.",
  },
  normal: {
    beginner: "Skin stays healthy when blood flows in through the arteries and out through the veins, it can feel pain and pressure, and the person moves to relieve pressure.",
    student:
      "Arterial inflow delivers oxygen; the calf muscle pump and competent venous valves keep ankle venous pressure low during walking; protective sensation prompts people to shift weight; and repeated movement prevents prolonged capillary occlusion over bony prominences.",
    advanced: "In the venous system, ambulatory venous pressure normally falls sharply on walking; valve incompetence or outflow obstruction keeps it high, transmitting pressure to the capillaries of the gaiter area.",
  },
  keyPoints: [
    "Site, edge, base, pain and the surrounding skin separate venous, arterial and neuropathic ulcers.",
    "Check ABPI before compression; never compress an ischaemic leg.",
    "Rest pain or tissue loss with absent pulses: urgent vascular referral.",
    "A diabetic foot ulcer needs urgent assessment by the specialist foot team; probe to bone suggests osteomyelitis.",
    "An atypical or non-healing ulcer needs biopsy to exclude malignancy.",
  ],
  mechanism: [
    {
      id: "tissue",
      kind: "trigger",
      label: "Skin integrity needs inflow, venous drainage, sensation and pressure relief",
      why: {
        beginner: "Skin needs blood in, blood out, feeling and movement to stay intact and heal small injuries.",
        student: "Healing requires oxygen and nutrients (arterial inflow), low capillary pressure (venous return), protective sensation and relief of pressure. Loss of any one turns minor trauma into a chronic wound.",
      },
      claims: ["SKP-ULC-010"],
    },
    {
      id: "venous",
      kind: "process",
      label: "Venous hypertension leaks fluid and red cells into the gaiter skin",
      from: [{ id: "tissue", verb: "fails when", type: "causes" }],
      why: {
        beginner: "When leg vein valves fail, blood pools at the ankles, the skin swells and stains, and breaks down easily.",
        student: "Valve incompetence (often after deep vein thrombosis) and calf pump failure keep venous pressure high. Fluid, fibrinogen and red cells leak out: oedema, haemosiderin staining, eczema and lipodermatosclerosis, then ulceration after minor trauma.",
      },
      claims: ["SKP-ULC-010"],
    },
    {
      id: "arterial",
      kind: "process",
      label: "Arterial narrowing starves distal skin of oxygen",
      from: [{ id: "tissue", verb: "fails when", type: "causes" }],
      predict: "Why does a patient with an arterial ulcer often sleep with the leg hanging out of bed?",
      why: {
        beginner: "Furred-up arteries cannot bring enough blood to the feet, so small wounds cannot heal.",
        student: "Atherosclerosis reduces perfusion pressure; the most distal skin and pressure points are worst supplied. Rest pain at night, eased by dependency (gravity raises perfusion pressure), means critical ischaemia.",
      },
      claims: ["SKP-ULC-010"],
    },
    {
      id: "neuro",
      kind: "process",
      label: "Neuropathy removes protective sensation (diabetic foot)",
      from: [{ id: "tissue", verb: "fails when", type: "causes" }],
      why: {
        beginner: "If the feet cannot feel, a stone in the shoe or a tight shoe goes unnoticed and wears a hole.",
        student: "Sensory neuropathy removes pain warning, motor neuropathy deforms the foot and creates high-pressure areas, and autonomic neuropathy dries and cracks the skin. Repetitive pressure under callus causes ulceration, often with coexisting arterial disease.",
      },
      claims: ["SKP-ULC-010"],
    },
    {
      id: "pressure",
      kind: "process",
      label: "Sustained pressure occludes capillaries over bone (pressure ulcer)",
      from: [{ id: "tissue", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Lying or sitting still for long periods squashes the skin over bones and cuts off its blood.",
        student: "Pressure above capillary closing pressure over the sacrum, heels and hips, with shear and moisture, causes ischaemic necrosis that may begin in deep tissue. Risk: immobility, poor nutrition, incontinence, reduced consciousness.",
      },
      claims: ["SKP-ULC-010"],
    },
    {
      id: "other",
      kind: "process",
      label: "Malignancy, inflammation or vasculitis destroy the skin",
      from: [{ id: "tissue", verb: "is destroyed when", type: "causes" }],
      why: {
        beginner: "Occasionally a sore is a skin cancer or the result of the immune system attacking the skin.",
        student: "Squamous cell carcinoma can arise in a chronic ulcer or scar (Marjolin ulcer); BCC can ulcerate. Pyoderma gangrenosum (with inflammatory bowel disease or rheumatoid arthritis) gives a rapidly enlarging painful ulcer with a violaceous undermined edge; vasculitis gives multiple painful punched-out ulcers.",
      },
      claims: ["SKP-ULC-010"],
    },
    {
      id: "pattern",
      kind: "sign",
      label: "Site, edge, base and surrounding skin tell the types apart",
      from: [
        { id: "venous", verb: "is recognised by", type: "reveals" },
        { id: "arterial", verb: "is recognised by", type: "reveals" },
        { id: "neuro", verb: "is recognised by", type: "reveals" },
      ],
      why: {
        beginner: "Where the ulcer is and what it looks like usually points to the cause.",
        student: "Venous: gaiter area, shallow, sloping edge, oedema and staining. Arterial: distal, punched out, pale base, painful, absent pulses, cool hairless skin. Neuropathic: sole or pressure points, painless, callus rim, reduced monofilament sensation.",
      },
      claims: ["SKP-ULC-010"],
    },
    {
      id: "abpi",
      kind: "lab",
      label: "Ankle-brachial pressure index and Doppler measure arterial supply",
      from: [{ id: "arterial", verb: "is measured by", type: "reveals" }],
      why: {
        beginner: "Comparing blood pressure at the ankle with the arm shows whether blood reaches the feet.",
        student: "An ABPI around 0.8 or above usually allows compression; lower values suggest arterial disease, and very low values (below about 0.5) suggest severe ischaemia. Values above about 1.3 suggest calcified incompressible arteries and are unreliable.",
      },
      claims: ["SKP-ULC-020"],
    },
    {
      id: "complic",
      kind: "complication",
      label: "Infection, osteomyelitis, gangrene and amputation",
      from: [
        { id: "neuro", verb: "can lead to", type: "risk" },
        { id: "arterial", verb: "can lead to", type: "risk" },
      ],
      why: {
        beginner: "Ulcers can get infected, infection can reach the bone, and dead tissue can mean losing a toe or leg.",
        student: "Cellulitis and abscess, osteomyelitis (bone felt on probing, raised inflammatory markers, imaging changes), wet or dry gangrene and sepsis. Diabetic foot infection with ischaemia is a leading cause of non-traumatic amputation.",
      },
      claims: ["SKP-ULC-010"],
    },
  ],
  mindMap: [
    { label: "Vascular", items: ["Venous ulcer", "Arterial ulcer", "Mixed arterial and venous", "Vasculitic ulcer"] },
    { label: "Neuropathic and pressure", items: ["Diabetic foot ulcer", "Other neuropathy (for example alcohol, B12)", "Pressure ulcer"] },
    { label: "Malignant", items: ["Squamous cell carcinoma (including Marjolin ulcer)", "Basal cell carcinoma", "Melanoma"] },
    { label: "Inflammatory and other", items: ["Pyoderma gangrenosum", "Infection", "Trauma", "Sickle cell disease"] },
    { label: "Red flags", items: ["Rest pain or absent pulses", "Diabetic foot with infection or ischaemia", "Spreading cellulitis or sepsis", "Probe to bone", "Rolled or raised edge", "Rapid growth"] },
    { label: "Key tests", items: ["ABPI and Doppler", "Monofilament sensation", "Wound swab if infected", "Inflammatory markers and glucose", "Foot radiograph or MRI", "Biopsy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Duration, how it started (minor injury?), change in size and whether it has ever healed", node: "tissue" },
      { text: "Pain: worse with elevation and at night (arterial), aching and eased by elevation (venous), absent (neuropathic)", node: "arterial", presents: ["limb-claudication"] },
      { text: "Leg swelling, previous deep vein thrombosis or varicose veins", node: "venous", presents: ["peripheral-oedema-and-ankle-swelling", "swollen-limb-s"] },
      { text: "Diabetes, smoking, numb feet, inflammatory bowel disease or rheumatoid arthritis", node: "neuro", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Fever, spreading redness, discharge or odour", node: "complic", presents: ["fever"] },
    ],
    signs: [
      { text: "Shallow gaiter-area ulcer with oedema, brown staining, eczema and woody induration", node: "venous" },
      { text: "Punched-out distal ulcer with pale base; cool, hairless skin; absent pulses; delayed capillary refill", node: "arterial", presents: ["pulseless-limb", "cold-red-painful-digits"] },
      { text: "Painless plantar ulcer with callus rim, reduced monofilament sensation and foot deformity", node: "neuro" },
      { text: "Ulcer over sacrum, heel or hip in an immobile person", node: "pressure" },
      { text: "Rolled or raised edge, unusual site, or violaceous undermined border", node: "other", presents: ["skin-lesion"] },
    ],
    labs: [
      { text: "ABPI: low in arterial disease; falsely high in calcified arteries", node: "abpi", claims: ["SKP-ULC-020"] },
      { text: "Raised CRP and white cell count, high glucose or HbA1c, anaemia", node: "complic", claims: ["SKP-ULC-020"] },
      { text: "Biopsy showing carcinoma, vasculitis or features of pyoderma gangrenosum", node: "other", claims: ["SKP-ULC-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full assessment of the ulcer and limb, including pulses, sensation and ABPI with hand-held Doppler",
        shows: {
          beginner: "Measures the ulcer, checks blood supply and feeling, and compares ankle and arm pressures.",
          student: "Record size and features (photograph), pulses, capillary refill, monofilament sensation and ABPI before any compression; use toe pressures if arteries are calcified.",
        },
        node: "abpi",
        claims: ["SKP-ULC-001", "SKP-ULC-020"],
      },
      { test: "Blood glucose or HbA1c, full blood count, CRP, renal function; wound swab only if clinically infected", shows: "Undiagnosed diabetes, anaemia, infection and baseline renal function before contrast imaging.", node: "complic", claims: ["SKP-ULC-020"] },
    ],
    confirmatory: [
      { test: "Arterial duplex ultrasound, CT or MR angiography when ABPI is low or ischaemia is suspected", shows: "Site and extent of arterial disease, for planning revascularisation.", node: "arterial", claims: ["SKP-ULC-004", "SKP-ULC-020"] },
      { test: "Venous duplex ultrasound for venous ulcers", shows: "Superficial or deep venous reflux or obstruction amenable to treatment.", node: "venous", claims: ["SKP-ULC-020"] },
    ],
    definitive: [
      { test: "Foot radiograph or MRI for suspected osteomyelitis; biopsy of atypical or non-healing ulcers", shows: "Bone infection; malignancy, vasculitis or pyoderma gangrenosum.", node: "other", claims: ["SKP-ULC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Sepsis, spreading infection, wet gangrene or a threatened limb: ABCDE, blood cultures, antibiotics and urgent vascular or surgical review", claims: ["SKP-ULC-020"] },
      { action: "Active diabetic foot ulcer: same-day or urgent referral to the multidisciplinary diabetic foot service", claims: ["SKP-ULC-003", "SKP-ULC-020"] },
    ],
    firstLine: [
      { action: "Venous ulcer with adequate arterial supply: wound cleansing, simple dressings, multicomponent compression therapy, leg elevation and exercise", claims: ["SKP-ULC-001", "SKP-ULC-020"] },
      { action: "Neuropathic ulcer: offloading (pressure relief footwear or cast), debridement of callus, treat infection, optimise glucose control", claims: ["SKP-ULC-003", "SKP-ULC-020"] },
      { action: "Pressure ulcer: relieve pressure, repositioning, pressure-redistributing mattress, nutrition and continence care", claims: ["SKP-ULC-005", "SKP-ULC-020"] },
    ],
    definitive: [
      { action: "Arterial ulcer: no compression; vascular referral for revascularisation; smoking cessation, antiplatelet and statin therapy", claims: ["SKP-ULC-020"] },
      { action: "Venous ulcer: referral for treatment of superficial venous reflux to speed healing and reduce recurrence; compression stockings after healing", claims: ["SKP-ULC-002", "SKP-ULC-020"] },
      { action: "Atypical ulcer: dermatology for biopsy and treatment of malignancy, vasculitis or pyoderma gangrenosum", claims: ["SKP-ULC-020"] },
    ],
    escalation: [
      { action: "Rest pain or tissue loss with ischaemia: urgent vascular surgery. Osteomyelitis or gangrene: diabetic foot team and surgery. Non-healing after standard care: specialist review", claims: ["SKP-ULC-020"] },
    ],
  },
  reasoning: [
    { answer: "Skin integrity needs arterial inflow, low venous pressure, protective sensation and pressure relief." },
    { answer: "Venous hypertension, arterial insufficiency, neuropathy, sustained pressure, or malignancy and inflammation prevent healing of minor injury." },
    { answer: "Chronic pain and disability, infection, osteomyelitis, gangrene, amputation and, rarely, malignant change." },
    { answer: "Site, edge, base, pain pattern, surrounding skin, pulses and sensation." },
    { answer: "Common: venous, then arterial, mixed and neuropathic (diabetic), pressure ulcers. Dangerous: critical limb ischaemia, infected diabetic foot with osteomyelitis, malignancy. Rarer: pyoderma gangrenosum, vasculitis." },
    { answer: "Rest pain, absent pulses, gangrene, spreading infection or sepsis, a diabetic foot ulcer, probe to bone, a rolled or raised edge or rapid growth." },
    { answer: "Treat the cause: compress venous disease, revascularise arterial disease, offload neuropathic and pressure ulcers, biopsy the atypical." },
    { answer: "ABPI decides whether compression is safe; diabetes, ischaemia and infection change urgency and the team involved." },
  ],
  twist: {
    change: "The ulcer is instead on the inner side of his lower leg above the ankle, shallow and moist, with swollen ankles, brown staining and good foot pulses. ABPI is 1.0.",
    consequence: "This is a venous ulcer. With an adequate ABPI, multicomponent compression is the key treatment, with leg elevation, and referral for assessment of superficial venous reflux.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how incompetent leg vein valves lead to a skin ulcer above the medial malleolus.",
      prompt: "What happens to ankle venous pressure when the valves fail?",
      keyPoints: ["Valves and calf pump normally lower ankle venous pressure on walking", "Incompetence keeps venous pressure high", "High capillary pressure leaks fluid, fibrinogen and red cells", "Oedema, haemosiderin staining and fibrosis (lipodermatosclerosis)", "Fragile, poorly nourished skin ulcerates after minor trauma"],
      model: "Competent valves and the calf muscle pump normally drop ankle venous pressure during walking. When valves fail, pressure stays high and is transmitted to the capillaries of the gaiter area. Fluid, fibrinogen and red cells leak out, causing oedema, haemosiderin staining, eczema and fibrosis. The skin becomes fragile and poorly nourished, and minor trauma produces an ulcer that is slow to heal.",
      rule: "High venous pressure, leaky skin, ulcer.",
    },
    q2: {
      kind: "recognition",
      stem: "A 64-year-old woman with type 2 diabetes has a painless ulcer under the head of her first metatarsal. The foot is red and swollen, and a sterile probe touches hard bone at the base.",
      prompt: "What is the most dangerous complication present?",
      keyPoints: ["Neuropathic diabetic foot ulcer", "Signs of infection", "Probe to bone", "Osteomyelitis likely", "Urgent diabetic foot team referral"],
      model: "Osteomyelitis complicating an infected neuropathic diabetic foot ulcer. Arrange a foot radiograph (MRI if uncertain), bloods, deep tissue sampling, antibiotics and urgent referral to the multidisciplinary diabetic foot service.",
      answerLabel: "Osteomyelitis",
      rule: "Probe hits bone: think osteomyelitis.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 50-year-old man with ulcerative colitis has a rapidly enlarging, very painful ulcer on his shin with a purple, undermined edge that started as a small pustule.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Pyoderma gangrenosum", why: "Correct. Rapid, painful ulcer with violaceous undermined edge, associated with inflammatory bowel disease." },
        { text: "Venous ulcer", why: "Venous ulcers are slow, less painful and have sloping edges.", errorType: "discrimination" },
        { text: "Arterial ulcer", why: "Arterial ulcers are distal and punched out, with absent pulses.", errorType: "discrimination" },
        { text: "Neuropathic ulcer", why: "Painless and on weight-bearing areas.", errorType: "discrimination" },
        { text: "Marjolin ulcer", why: "Arises slowly in a long-standing scar or ulcer.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "A rapidly enlarging, painful ulcer with an undermined violaceous edge in someone with inflammatory bowel disease suggests pyoderma gangrenosum; debridement can make it worse.",
      rule: "Purple undermined edge, IBD: pyoderma gangrenosum.",
    },
    q4: {
      kind: "investigation",
      stem: "A 78-year-old woman has a shallow ulcer above the medial malleolus with ankle oedema. The nurse plans to start compression bandaging.",
      lead: "What must be done first?",
      options: [
        { text: "Measure the ankle-brachial pressure index", why: "Correct. Compression is unsafe if arterial supply is inadequate." },
        { text: "Wound swab", why: "Only if clinically infected; does not decide safety of compression.", errorType: "sequencing" },
        { text: "Skin biopsy", why: "Not first line for a typical venous ulcer.", errorType: "application" },
        { text: "Venous duplex ultrasound", why: "Useful later, but arterial supply must be checked before compression.", errorType: "sequencing" },
        { text: "Nothing; start compression", why: "Compression on an ischaemic leg can cause necrosis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Arterial disease often coexists with venous disease; ABPI checks that compression is safe.",
      rule: "ABPI before compression.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A 69-year-old smoker has a painful ulcer on his toe, absent foot pulses and pain at night relieved by hanging his leg down. ABPI is 0.4.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent referral to vascular surgery", why: "Correct. Rest pain and tissue loss with a very low ABPI mean chronic limb-threatening ischaemia." },
        { text: "Multicomponent compression bandaging", why: "Contraindicated in severe arterial disease.", errorType: "knowledge" },
        { text: "Routine dermatology referral", why: "Delays treatment of a threatened limb.", errorType: "threshold" },
        { text: "Oral antibiotics and review in two weeks", why: "No infection is described; ischaemia is the problem.", errorType: "application" },
        { text: "Offloading footwear", why: "For neuropathic ulcers, not ischaemic ones.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Rest pain plus tissue loss signals a threatened limb that needs urgent vascular imaging and revascularisation.",
      rule: "Rest pain plus ulcer: vascular now.",
      safetyCritical: true,
    },
  },
  levels: {
    "Skin integrity needs inflow, venous drainage, sensation and pressure relief": { beginner: "Skin needs blood, feeling and movement" },
    "Venous hypertension leaks fluid and red cells into the gaiter skin": { beginner: "Pooled blood damages ankle skin" },
    "Arterial narrowing starves distal skin of oxygen": { beginner: "Too little blood reaches the feet" },
    "Neuropathy removes protective sensation (diabetic foot)": { beginner: "Numb feet get injured" },
    "Sustained pressure occludes capillaries over bone (pressure ulcer)": { beginner: "Pressure cuts off skin blood" },
    "Malignancy, inflammation or vasculitis destroy the skin": { beginner: "Cancer or inflammation makes a sore" },
    "Site, edge, base and surrounding skin tell the types apart": { beginner: "How it looks shows the cause" },
    "Ankle-brachial pressure index and Doppler measure arterial supply": { beginner: "Ankle and arm pressures compared" },
    "Infection, osteomyelitis, gangrene and amputation": { beginner: "Infection, bone damage, losing a limb" },
  },
  enquiry: {
    opening: "Some venous ulcers heal in weeks with compression, while others in apparently similar legs stay open for years.",
    questions: [
      {
        question: "Why do some chronic wounds stay stuck and fail to heal despite good care?",
        status: "debated",
        answer: {
          beginner: "Long-lasting wounds seem to get stuck in an inflamed stage, partly because of layers of bacteria living on them, so new skin cannot grow across.",
          student: "Chronic wounds show persistent inflammation, high protease activity that breaks down growth factors and new matrix, senescent fibroblasts and bacterial biofilm. Debridement aims to reset the wound bed.",
          advanced: "How much biofilm causes non-healing rather than simply colonising a stalled wound, and which measures reliably disrupt it, remain disputed; trials of dressings and topical agents are often small with inconsistent outcomes.",
        },
        discriminate: "Does removing biofilm, measured directly, change healing rates when compression and offloading are held constant?",
        limits: "Biofilm is hard to measure in routine practice, and wound healing trials vary widely in design.",
        claims: ["SKP-ULC-010"],
      },
    ],
  },
  sources: [S.cg179, S.cg147, S.ng19, S.cg168, S.cksLegUlcerVenous, S.ukGuidance, S.textbook],
  claims: [
    { id: "SKP-ULC-010", text: "Requirements for skin integrity and wound healing; mechanisms and features of venous, arterial, neuropathic, pressure, malignant, vasculitic and pyoderma gangrenosum ulcers; rest pain and dependency; diabetic foot neuropathy; infection, osteomyelitis, gangrene and amputation; chronic wound biology and biofilm. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SKP-ULC-001", text: "CKS venous leg ulcer: a break in the skin below the knee not healed within 2 weeks; venous disease causes 60 to 80% of leg ulcers, typically in the gaiter area, from sustained venous hypertension. Assess symptoms, risk factors (immobility, previous DVT), the wound, the legs and other causes of poor healing, and measure ABPI in both legs to exclude arterial insufficiency. Primary care: clean and dress, start compression if appropriate, consider pentoxifylline, manage oedema, venous eczema, pain and infection, advise walking, elevation and emollients, and follow up. Refer if the diagnosis is uncertain, another cause is suspected, or no healing after 2 weeks of adequate treatment. After healing: long-term below-knee graduated compression hosiery.", source: "nice-cks-leg-ulcer-venous", locator: "Summary", review: "unreviewed" },
    { id: "SKP-ULC-002", text: "NICE CG168: refer bleeding varicose veins to a vascular service immediately; refer symptomatic primary or recurrent varicose veins, skin changes of chronic venous insufficiency, superficial vein thrombosis with suspected incompetence, and active (not healed within 2 weeks) or healed venous leg ulcers. Duplex ultrasound to confirm varicose veins and truncal reflux and plan treatment. Truncal reflux: endothermal ablation first, ultrasound-guided foam sclerotherapy if unsuitable, then surgery; compression after intervention for no more than 7 days; no compression hosiery to treat varicose veins unless intervention is unsuitable; no intervention in pregnancy except in exceptional circumstances.", source: "nice-cg168", locator: "Recommendations 1.1.1, 1.2.1, 1.2.2, 1.3.1 to 1.3.4, 1.4.2, 1.4.3", review: "unreviewed" },
    { id: "SKP-ULC-003", text: "NICE NG19: assess foot risk at diagnosis and at least annually, removing shoes and socks and checking for neuropathy with a 10 g monofilament, ischaemia, ulceration, callus, infection, deformity, gangrene and Charcot arthropathy; stratify as low, moderate or high risk (or active problem); refer moderate and high risk to the foot protection service (seen within 6 to 8 and 2 to 4 weeks); refer limb- or life-threatening problems immediately to acute services and all other active foot problems within 1 working day to the multidisciplinary foot care service; treat ulcers with offloading (non-removable casting for suitable plantar ulcers), infection and ischaemia control, debridement and dressings; do not use the Wagner classification.", source: "nice-ng19", locator: "Recommendations 1.2.1-1.2.2, 1.3.2-1.3.13, 1.4.1-1.4.4, 1.5.1-1.5.12", review: "unreviewed" },
    { id: "SKP-ULC-004", text: "CG147: assess for PAD with symptoms, diabetes, non-healing leg or foot wounds, unexplained leg pain or before compression hosiery; examine pulses and measure ABPI with a hand-held Doppler (highest ankle over highest arm pressure); in diabetes a normal or raised ABPI does not exclude PAD. Secondary prevention per NICE guidance; clopidogrel is an option, rivaroxaban plus aspirin for symptomatic PAD at high risk. Duplex ultrasound first when revascularisation is considered, then contrast MR angiography, or CT angiography if MRA is unsuitable. Offer supervised exercise to all with claudication (consider 2 hours a week for 3 months, to maximal pain). Angioplasty only after risk factor advice and failed supervised exercise; no primary stent except complete aorto-iliac occlusion; bypass if angioplasty fails or is unsuitable. Consider naftidrofuryl if exercise fails and revascularisation is declined; review at 3 to 6 months. Critical limb ischaemia: vascular MDT assessment, angioplasty or bypass, paracetamol and opioids for pain, no major amputation until revascularisation options are considered.", source: "nice-cg147", locator: "Recommendations 1.2.1 to 1.2.4, 1.3.1 to 1.3.5, 1.4.1 to 1.4.3, 1.5.1 to 1.5.10, 1.6.1 to 1.6.11", review: "unreviewed" },
    { id: "SKP-ULC-005", text: "NICE CG179: document pressure ulcer risk on admission or with risk factors, supported by a validated scale (Braden, Waterlow or Norton), reassessed when clinical status changes; skin assessment for those at high risk, checking whether erythema blanches. Reposition at least every 6 hours if at risk and every 4 hours if at high risk; no skin massage; heel offloading; high-specification foam mattress on admission to hospital and for high risk; barrier preparations for moisture damage. For an ulcer: document surface area and category with a validated tool; dietitian assessment, with supplements only for nutritional deficiency; high-specification foam mattress, dynamic surface if not enough; debridement when assessed as needed; moist-healing dressings for category 2 to 4, no gauze; systemic antibiotics only for clinical infection, never on a positive culture alone; no routine topical antiseptics; negative pressure therapy only to reduce dressing changes.", source: "nice-cg179", locator: "Recommendations 1.1.2 to 1.1.13, 1.1.15, 1.1.18, 1.4.1, 1.4.3 to 1.4.5, 1.4.7, 1.4.9, 1.4.13, 1.4.15, 1.4.16, 1.4.18, 1.4.20 to 1.4.22, 1.4.24, 1.4.25", review: "unreviewed" },
    { id: "SKP-ULC-020", text: "Ulcer and limb assessment with ABPI before compression (around 0.8 or above usually allows compression, below about 0.5 suggests severe ischaemia, above about 1.3 unreliable from calcification); toe pressures; bloods and swab only if infected; arterial and venous duplex and angiography; radiograph or MRI for osteomyelitis; biopsy of atypical ulcers; sepsis management; urgent multidisciplinary diabetic foot referral; compression, elevation and venous reflux treatment for venous ulcers; offloading for neuropathic ulcers; pressure relief for pressure ulcers; revascularisation, smoking cessation, antiplatelet and statin for arterial ulcers; urgent vascular referral for rest pain or tissue loss. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
