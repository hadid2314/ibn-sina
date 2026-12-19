import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cellulitis (including erysipelas). Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management not yet checked against guidance.
 */
export const cellulitis: TopicPage = {
  slug: "cellulitis",
  vignette: {
    text:
      "A 58-year-old woman with type 2 diabetes has had a hot, painful, red lower left leg for two days. The redness is spreading up from the ankle and its edge is hard to define. She has cracked, scaly skin between her toes on that side. Her temperature is 38.1 °C and the other leg is normal.",
    question: "How did bacteria get in, and why is one leg affected and not both?",
    reveal:
      "Cellulitis. The cracked skin between the toes (athlete's foot) gave streptococci a way through the skin barrier into the deep dermis and subcutaneous tissue, where infection spreads and provokes inflammation. It is almost always one-sided; two red legs are much more often venous eczema. Mark the edge, assess how unwell she is, give flucloxacillin, raise the leg and treat the toe-web infection to prevent recurrence.",
  },
  summary: {
    beginner:
      "Cellulitis is a bacterial infection of the deeper layers of the skin. Germs get in through a break such as a cut, a bite or cracked skin between the toes. The area becomes red, hot, swollen and painful, usually on one leg, and the person may feel feverish. Antibiotics treat it; severe cases need hospital.",
    student:
      "Acute bacterial infection of the deep dermis and subcutaneous tissue, most often due to beta-haemolytic streptococci (especially Streptococcus pyogenes) or Staphylococcus aureus. Erysipelas is the more superficial form with a raised, sharply demarcated edge. Features: unilateral erythema, warmth, swelling and tenderness with an ill-defined spreading edge, with or without fever. Diagnosis is clinical. Risk factors: a portal of entry (tinea pedis, wounds, ulcers), lymphoedema, venous disease, obesity, diabetes and previous cellulitis. Standard UK first-line treatment is flucloxacillin (clarithromycin or doxycycline if penicillin-allergic), oral if well and intravenous (IV) if systemically unwell. Exclude necrotising fasciitis (pain out of proportion, rapid spread, systemic toxicity) and treat facial or periorbital cellulitis with caution.",
    advanced:
      "Bacterial load in cellulitic tissue is low and cultures are usually negative, so much of the erythema reflects the host response to streptococcal toxins and superantigens rather than bacterial numbers; this is why redness can persist or briefly extend after effective antibiotics have started. Each episode damages lymphatics, so lymphoedema is both a cause and a consequence, which explains recurrence. Severity grading (such as the Eron classification) guides the setting of care rather than the diagnosis.",
  },
  normal: {
    beginner: "Intact skin is a waterproof wall that keeps germs out. Lymph vessels drain fluid and carry germs to the lymph nodes to be dealt with.",
    student:
      "The stratum corneum, an acidic surface, commensal flora and antimicrobial peptides form the barrier. Lymphatics clear interstitial fluid, protein and microbes from the dermis; venous return keeps tissue pressure low.",
    advanced: "Protein-rich lymphoedematous fluid impairs local immune cell trafficking and is a good culture medium, so stasis itself predisposes to infection.",
  },
  keyPoints: [
    "Unilateral, hot, red, swollen, tender skin with an ill-defined edge.",
    "Bilateral red legs are rarely cellulitis: think venous eczema.",
    "Look between the toes for the portal of entry.",
    "Flucloxacillin is the usual first-line antibiotic.",
    "Pain out of proportion, rapid spread or toxicity: necrotising fasciitis until proven otherwise.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Skin break plus lymphoedema, venous disease, obesity or diabetes",
      why: {
        beginner: "A cut, bite, ulcer or cracked skin between the toes opens the wall; swelling and diabetes weaken the local defences.",
        student: "Portals of entry include tinea pedis, wounds, ulcers and eczema. Lymphoedema, venous insufficiency, obesity, diabetes and previous cellulitis raise the risk.",
      },
      claims: ["SK-CEL-010"],
    },
    {
      id: "entry",
      kind: "process",
      label: "Streptococci or Staphylococcus aureus enter the dermis",
      from: [{ id: "risk", verb: "lets", type: "causes" }],
      why: {
        beginner: "Bacteria that live on the skin get through the break into deeper tissue.",
        student: "Beta-haemolytic streptococci cause most diffuse cellulitis; Staphylococcus aureus is more likely with pus, abscess or a penetrating wound.",
      },
      claims: ["SK-CEL-010"],
    },
    {
      id: "spread",
      kind: "process",
      label: "Infection spreads through deep dermis and subcutaneous tissue",
      from: [{ id: "entry", verb: "then", type: "causes" }],
      why: {
        beginner: "The germs spread sideways under the skin rather than forming a single boil.",
        student: "Streptococcal enzymes (hyaluronidase, streptokinase) help spread along tissue planes and lymphatics; involvement of the superficial dermis and lymphatics gives erysipelas with a sharp raised edge.",
      },
      claims: ["SK-CEL-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Acute inflammation: vasodilatation and leaky vessels",
      from: [{ id: "spread", verb: "provokes", type: "causes" }],
      predict: "Blood vessels widen and leak into the tissue. What four things will you see and feel on the leg?",
      why: {
        beginner: "The body sends extra blood and immune cells, so vessels widen and fluid leaks out.",
        student: "Cytokines (IL-1, TNF) and bacterial toxins cause vasodilatation, increased permeability and neutrophil recruitment.",
      },
      claims: ["SK-CEL-010"],
    },
    {
      id: "redhot",
      kind: "sign",
      label: "Unilateral red, hot, swollen, tender skin",
      from: [{ id: "inflammation", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "More blood makes it red and hot; leaked fluid makes it swollen; chemicals from inflammation make it sore.",
        student: "The edge is ill defined in cellulitis and sharply raised in erysipelas. Blisters, lymphangitis and tender regional nodes may be present.",
      },
      claims: ["SK-CEL-010"],
    },
    {
      id: "systemic",
      kind: "symptom",
      label: "Fever, rigors and malaise",
      from: [{ id: "inflammation", verb: "releases cytokines causing", type: "causes" }],
      why: "Circulating cytokines reset the hypothalamic set point. Systemic upset marks a more severe episode.",
      claims: ["SK-CEL-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Raised white cell count and C-reactive protein",
      from: [{ id: "inflammation", verb: "is reflected by", type: "reveals" }],
      why: "Neutrophilia and a raised C-reactive protein (CRP) support bacterial infection and help track response; blood cultures are usually negative.",
      claims: ["SK-CEL-010"],
    },
    {
      id: "deep",
      kind: "complication",
      label: "Abscess, sepsis or necrotising fasciitis",
      from: [{ id: "spread", verb: "if unchecked can progress to", type: "risk" }],
      why: {
        beginner: "The infection can collect as pus, reach the blood, or rarely spread fast along deeper layers and kill tissue.",
        student: "Necrotising fasciitis spreads along fascia with thrombosis of perforating vessels: severe pain, then dusky skin, bullae, crepitus and shock. It is a surgical emergency.",
      },
      claims: ["SK-CEL-010"],
    },
    {
      id: "recur",
      kind: "complication",
      label: "Lymphatic damage and recurrent cellulitis",
      from: [{ id: "inflammation", verb: "scars lymphatics, leading to", type: "worsens" }],
      why: "Each episode damages lymphatic drainage, causing chronic oedema that predisposes to the next episode.",
      claims: ["SK-CEL-010"],
    },
  ],
  mindMap: [
    { label: "Organisms", items: ["Streptococcus pyogenes", "Other beta-haemolytic streptococci", "Staphylococcus aureus"] },
    { label: "Risk factors", items: ["Tinea pedis", "Wounds and ulcers", "Lymphoedema", "Venous insufficiency", "Obesity", "Diabetes", "Previous cellulitis"] },
    { label: "Mimics", items: ["Venous eczema", "Deep vein thrombosis", "Lipodermatosclerosis", "Gout", "Contact dermatitis", "Necrotising fasciitis"] },
    { label: "Treatment", items: ["Flucloxacillin", "Clarithromycin or doxycycline if penicillin-allergic", "Elevation", "Analgesia", "Treat portal of entry"] },
    { label: "Complications", items: ["Abscess", "Sepsis", "Necrotising fasciitis", "Lymphoedema", "Recurrence"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painful, hot, swollen area of skin, usually one lower leg", node: "redhot", presents: ["swollen-limb-s", "skin-rash-acute-and-chronic"] },
      { text: "Fever, shivering and feeling unwell", node: "systemic", presents: ["fever"] },
      { text: "Severe pain out of proportion to the skin changes: suspect necrotising fasciitis", node: "deep" },
    ],
    signs: [
      { text: "Erythema, warmth, oedema and tenderness with an ill-defined edge (sharp, raised edge in erysipelas)", node: "redhot" },
      { text: "A portal of entry: toe-web maceration, wound, ulcer or insect bite", node: "risk", presents: ["bites-and-stings"] },
      { text: "Lymphangitis and tender regional lymph nodes", node: "spread", presents: ["lymphadenopathy"] },
      { text: "Dusky or blistered skin, crepitus, hypotension or tachycardia: deep infection or sepsis", node: "deep", presents: ["deteriorating-patient"] },
    ],
    labs: [
      { text: "Raised white cell count and CRP", node: "bloods" },
      { text: "Blood cultures usually negative; skin swabs helpful only if the skin is broken", node: "bloods" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment with observations; mark the edge of the erythema",
        shows: {
          beginner: "The diagnosis is made by looking and feeling. Drawing round the redness shows whether it is spreading.",
          student: "Diagnosis is clinical. Record temperature, pulse, blood pressure and comorbidities to grade severity and decide where to treat.",
        },
        node: "redhot",
        claims: ["SK-CEL-020"],
      },
      { test: "Full blood count, CRP, urea and electrolytes, glucose (if unwell or comorbid)", shows: "Inflammatory response, renal function and unrecognised or uncontrolled diabetes.", node: "bloods", claims: ["SK-CEL-020"] },
    ],
    confirmatory: [
      { test: "Consider a swab only if the skin is broken and there is a penetrating injury, water exposure or infection acquired abroad (or no improvement); blood cultures if systemically unwell", shows: "An organism and sensitivities in a minority; guides treatment if there is no response.", node: "entry", claims: ["SK-CEL-001","SK-CEL-020"] },
      { test: "Venous duplex ultrasound if deep vein thrombosis cannot be excluded", shows: "Separates the main mimic of a unilateral swollen, tender leg.", node: "redhot", claims: ["SK-CEL-020"] },
    ],
    definitive: [
      { test: "Urgent surgical exploration if necrotising fasciitis is suspected (imaging must not delay it)", shows: "Necrotic fascia that does not bleed and separates easily confirms the diagnosis and allows debridement.", node: "deep", claims: ["SK-CEL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess for sepsis and necrotising infection; if present, give IV antibiotics and fluids and involve surgeons urgently", claims: ["SK-CEL-020"] },
      { action: "Refer to hospital for sepsis or suspected orbital cellulitis, osteomyelitis, septic arthritis or necrotising fasciitis; consider referral if severely unwell, near the eyes or nose, or uncommon pathogens are possible. Review IV antibiotics by 48 hours and switch to oral when possible", claims: ["SK-CEL-001"] },
    ],
    firstLine: [
      { action: "Oral flucloxacillin for 5 to 7 days; clarithromycin or doxycycline if penicillin-allergic (erythromycin in pregnancy); co-amoxiclav for 7 days near the eyes or nose", claims: ["SK-CEL-001"] },
      { action: "Elevate the limb, give analgesia and keep the patient hydrated; consider marking the edge (harder to see on darker skin); reassess if worse, not improving in 2 to 3 days, pain out of proportion or spreading", claims: ["SK-CEL-001","SK-CEL-020"] },
    ],
    definitive: [
      { action: "Treat the portal of entry (antifungal for tinea pedis, wound and ulcer care) and manage oedema with skin care and compression once the acute episode has settled", claims: ["SK-CEL-001","SK-CEL-020"] },
      { action: "Drain any abscess; optimise diabetes control and weight", claims: ["SK-CEL-020"] },
    ],
    escalation: [
      { action: "No improvement after two to three days: check adherence, reconsider the diagnosis, look for an abscess or resistant organism such as meticillin-resistant Staphylococcus aureus (MRSA), and seek microbiology advice", claims: ["SK-CEL-001","SK-CEL-020"] },
      { action: "No routine antibiotic prophylaxis; specialists may consider a trial after at least 2 treated episodes in 12 months", claims: ["SK-CEL-001"] },
    ],
  },
  reasoning: [
    { answer: "Intact skin keeps bacteria out, and lymphatics clear fluid and microbes from the dermis." },
    { answer: "A break in the skin lets streptococci or Staphylococcus aureus into the deep dermis and subcutaneous tissue, where they spread." },
    { answer: "Acute inflammation produces redness, heat, swelling and pain; cytokines cause fever; lymphatic damage invites recurrence." },
    { answer: "A unilateral hot, red, swollen, tender area, most often a lower leg, with or without fever and a visible portal of entry." },
    { answer: "Venous eczema (often bilateral, itchy), deep vein thrombosis, lipodermatosclerosis, gout, contact dermatitis, necrotising fasciitis." },
    { answer: "Pain out of proportion, rapid spread, dusky skin, bullae, crepitus or shock suggest necrotising fasciitis; periorbital or facial infection and sepsis need urgent hospital care." },
    { answer: "Cover streptococci and staphylococci with flucloxacillin, choose the route by severity, elevate the limb and treat the portal of entry." },
    { answer: "Systemic illness, immunosuppression, facial site, penicillin allergy, MRSA risk or failure to improve change the antibiotic, route or setting." },
  ],
  twist: {
    change: "The same woman has both lower legs red, itchy and scaly for several weeks, with no fever and normal inflammatory markers.",
    consequence: "Bilateral, chronic, itchy redness is far more likely to be venous (stasis) eczema than infection. Antibiotics will not help; treat with emollients, a topical corticosteroid and compression once arterial disease has been excluded.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how athlete's foot can lead to a hot, red, swollen lower leg.",
      prompt: "Follow the bacteria from the toe web to the signs.",
      keyPoints: ["Macerated toe-web skin is a portal of entry", "Streptococci reach the deep dermis and subcutis", "Spread through tissue and lymphatics", "Inflammation: vasodilatation and leak give redness, heat, swelling and pain"],
      model: "Fungal infection breaks down the skin between the toes. Streptococci pass through into the deep dermis and subcutaneous tissue and spread with the help of their enzymes. The inflammatory response dilates vessels and makes them leaky, which produces erythema, warmth, oedema and tenderness, and circulating cytokines cause fever.",
      rule: "Find the portal of entry and treat it too.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with a small graze on his shin has rapidly spreading redness, agonising pain that seems far worse than the skin looks, a heart rate of 125 and a blood pressure of 88/50 mmHg.",
      prompt: "What must be excluded, and how?",
      keyPoints: ["Pain out of proportion", "Rapid spread", "Systemic toxicity", "Urgent surgical review and exploration"],
      model: "Necrotising fasciitis. Resuscitate, give broad-spectrum IV antibiotics and call the surgical team immediately; the diagnosis is confirmed and treated by surgical exploration and debridement, which must not wait for imaging.",
      answerLabel: "Necrotising fasciitis",
      rule: "Pain out of proportion means look deeper.",
    },
    q3: {
      kind: "management",
      stem: "A 45-year-old man has a 6 cm area of cellulitis on his calf. He is afebrile, well and has no drug allergies or comorbidities.",
      lead: "Which is the most appropriate initial treatment?",
      options: [
        { text: "Oral flucloxacillin", why: "Correct. It covers streptococci and Staphylococcus aureus and is the standard UK first choice." },
        { text: "Intravenous vancomycin", why: "Reserved for severe infection with MRSA risk; he is well.", errorType: "threshold" },
        { text: "Topical fusidic acid", why: "Topical treatment does not reach the deep dermis.", errorType: "mechanism" },
        { text: "Oral metronidazole alone", why: "Covers anaerobes, not the usual organisms.", errorType: "knowledge" },
        { text: "Oral prednisolone", why: "This is infection, not an inflammatory dermatosis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Mild cellulitis in a well person is treated with oral flucloxacillin, limb elevation and review.",
      rule: "Well patient: oral flucloxacillin.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 72-year-old woman has had red, itchy, scaly skin over both shins for two months, with ankle swelling, varicose veins and brown staining. She is afebrile.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Venous eczema", why: "Correct. Bilateral, chronic, itchy and scaly with signs of venous disease." },
        { text: "Bilateral cellulitis", why: "Cellulitis is acute, tender and almost always unilateral.", errorType: "discrimination" },
        { text: "Deep vein thrombosis", why: "Usually unilateral swelling without scale or itch.", errorType: "discrimination" },
        { text: "Erysipelas", why: "Acute, sharply demarcated and febrile.", errorType: "reading" },
        { text: "Necrotising fasciitis", why: "A rapidly progressive, painful, toxic illness.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Chronicity, itch, scale and bilateral distribution point away from infection.",
      rule: "Two red legs: think eczema, not cellulitis.",
    },
    q5: {
      kind: "investigation",
      stem: "A woman treated for uncomplicated cellulitis of the foot asks how to stop it coming back. She has macerated, peeling skin between her fourth and fifth toes.",
      lead: "Which step best reduces her risk of recurrence?",
      options: [
        { text: "Treat the toe-web tinea pedis with a topical antifungal", why: "Correct. It closes the portal of entry." },
        { text: "Repeat blood cultures monthly", why: "Cultures do not prevent infection.", errorType: "application" },
        { text: "Long-term oral corticosteroid", why: "Would impair immunity and skin integrity.", errorType: "mechanism" },
        { text: "Lifelong antibiotic prophylaxis after a first episode", why: "Considered only for frequent recurrence after risk factors are addressed.", errorType: "sequencing" },
        { text: "Keep the foot permanently bandaged", why: "Occlusion worsens maceration.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Removing the portal of entry and controlling oedema are the main preventive measures.",
      rule: "Fix the way in.",
    },
  },
  levels: {
    "Skin break plus lymphoedema, venous disease, obesity or diabetes": { beginner: "A break in the skin, often on a swollen leg" },
    "Streptococci or Staphylococcus aureus enter the dermis": { beginner: "Skin bacteria get in" },
    "Infection spreads through deep dermis and subcutaneous tissue": { beginner: "The infection spreads under the skin" },
    "Acute inflammation: vasodilatation and leaky vessels": { beginner: "Vessels widen and leak" },
    "Unilateral red, hot, swollen, tender skin": { beginner: "One red, hot, swollen, sore area" },
    "Fever, rigors and malaise": { beginner: "Fever and shivers" },
    "Raised white cell count and C-reactive protein": { beginner: "Blood tests show infection" },
    "Abscess, sepsis or necrotising fasciitis": { beginner: "Pus, blood infection or deep tissue death" },
    "Lymphatic damage and recurrent cellulitis": { beginner: "Lasting swelling and repeat infections" },
  },
  enquiry: {
    opening: "The leg is fiery red, yet when tissue is cultured very few bacteria are found.",
    questions: [
      {
        question: "Why does cellulitis look so dramatic when so few organisms can be recovered from the skin?",
        status: "emerging",
        answer: {
          beginner: "Much of the redness is the body's own reaction to the germs and their poisons, not the germs themselves.",
          student: "Cultures of aspirates, biopsies and blood are positive in only a minority. The likely explanation is that streptococcal toxins and the host cytokine response drive most of the inflammation, so signs can lag behind bacterial killing.",
          advanced: "This has practical consequences: persistent erythema in the first days of treatment does not by itself mean antibiotic failure, and it has prompted study of anti-inflammatory adjuncts, without a settled answer. It also means the causative organism in most cases is inferred rather than proven.",
        },
        discriminate: "Molecular detection of bacterial DNA in tissue alongside inflammatory markers over time would show whether redness tracks bacterial load or host response.",
        limits: "Sampling intact cellulitic skin is unreliable, so the true bacterial burden and organism mix remain uncertain.",
        claims: ["SK-CEL-010"],
      },
    ],
  },
  sources: [S.ng141, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-CEL-010", text: "Skin barrier and lymphatic function; portals of entry and risk factors; streptococcal and staphylococcal causation; spread through dermis and subcutis; acute inflammation and its clinical signs; distinction from erysipelas, venous eczema and necrotising fasciitis; lymphatic damage and recurrence; low culture yield. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-CEL-001", text: "NG141: exclude mimics (immunisation or bite reactions, venous insufficiency); consider a swab only if skin is broken with penetrating injury, water exposure or infection acquired abroad; consider marking the edge. Offer an antibiotic, orally unless unable or severely unwell; review IV by 48 hours. Adults: flucloxacillin 5 to 7 days; clarithromycin, doxycycline or (in pregnancy) erythromycin if allergic; near the eyes or nose co-amoxiclav 7 days. Manage predisposing conditions (diabetes, venous insufficiency, eczema, oedema). Reassess if worse, not improving in 2 to 3 days, systemically very unwell, disproportionate pain or spreading. Refer to hospital for orbital cellulitis, osteomyelitis, septic arthritis, necrotising fasciitis or sepsis. No routine prophylaxis; specialists may consider it after 2 or more treated episodes in 12 months.", source: "nice-ng141", locator: "Recommendations 1.1.1 to 1.1.14, 1.2.1 (table 1), 1.3.1, 1.3.2", review: "unreviewed" },
    { id: "SK-CEL-020", text: "Blood tests and blood cultures; duplex for DVT; surgical exploration for necrotising fasciitis; elevation, analgesia and compression; abscess drainage; MRSA. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
