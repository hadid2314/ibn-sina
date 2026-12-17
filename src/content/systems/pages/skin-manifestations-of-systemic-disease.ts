import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Skin manifestations of systemic disease (acanthosis nigricans, livedo reticularis, petechiae and purpura).
 * Teaching draft, not clinically reviewed.
 * Fast pass: management written from general UK teaching and not yet checked against NICE.
 */
export const skinManifestationsOfSystemicDisease: TopicPage = {
  slug: "skin-manifestations-of-systemic-disease",
  vignette: {
    text:
      "A 34-year-old woman asks her GP about 'dirty-looking' skin on the back of her neck and in her armpits that has darkened over two years and does not wash off. The skin there is brown, thickened and feels like velvet, with several skin tags. Her body mass index is 36 kg/m2, her periods are irregular and her mother has type 2 diabetes. She has not lost weight and has no bowel or stomach symptoms.",
    question: "What is driving the skin of her neck and armpits to thicken, and what should be tested?",
    reveal:
      "Velvety, darkened, thickened flexural skin is a sign of high circulating insulin. Insulin at high levels stimulates growth-factor receptors on skin cells, which multiply. The skin is a visible marker of insulin resistance, so the important steps are to test for diabetes and its companions (HbA1c, lipids, blood pressure, and polycystic ovary syndrome given her periods) and to treat the cause with weight loss. The same sign appearing suddenly in a thin older person who is losing weight would instead prompt a search for an internal cancer.",
  },
  summary: {
    beginner:
      "The skin often shows that something is wrong inside the body. Three patterns matter. Dark, velvety skin in the armpits and neck usually means the body is resisting insulin. A purple, net-like pattern on the legs means blood is moving slowly through small skin vessels. Red or purple spots that do not fade when pressed mean blood has leaked out of vessels, and with a fever this is an emergency. In each case the skin is a clue, and the treatment is to find and treat the cause.",
    student:
      "Acanthosis nigricans: symmetrical velvety hyperpigmented thickening of the axillae, neck and groins. Most often due to insulin resistance (obesity, type 2 diabetes, polycystic ovary syndrome), also endocrine disease (Cushing syndrome, acromegaly) and drugs; rapid onset, extensive or mucosal and palmar involvement in an older, thin person suggests malignancy, classically gastric adenocarcinoma. Livedo reticularis: a net-like violaceous mottling. A complete, regular net that disappears on warming is physiological; a fixed, broken, irregular net (livedo racemosa) signals vessel disease: antiphospholipid syndrome, systemic lupus erythematosus (SLE), polyarteritis nodosa, cryoglobulinaemia or cholesterol emboli. Petechiae (pinpoint) and purpura (larger) are non-blanching because the blood is outside the vessels. Causes group into platelets (immune thrombocytopenia, leukaemia, marrow failure, disseminated intravascular coagulation), coagulation, and vessel wall (vasculitis such as IgA vasculitis, giving palpable purpura; infection, above all meningococcal septicaemia; fragility from age, steroids or scurvy). A non-blanching rash with fever or an unwell child is treated as meningococcal disease until proven otherwise.",
    advanced:
      "The same sign maps to several mechanisms, so the pattern is the test: palpable versus flat purpura separates inflammatory vessel-wall disease from platelet and coagulation failure, and retiform purpura with necrosis implies vessel occlusion. Malignant acanthosis nigricans is attributed to tumour-derived growth factors acting on epidermal growth factor receptors and may precede the diagnosis of cancer. Many other markers (erythema nodosum, pyoderma gangrenosum, dermatitis herpetiformis, necrobiosis lipoidica, dermatomyositis) follow the same logic but have weaker or looser associations than teaching lists imply.",
  },
  normal: {
    beginner: "Skin cells divide at a steady rate, and blood stays inside the small vessels of the skin. Pressing on healthy red skin pushes the blood away and the colour fades.",
    student:
      "Keratinocyte and fibroblast growth is regulated by growth factors, including insulin-like growth factor 1 (IGF-1). The skin is supplied by arterioles that rise vertically, each feeding a cone of skin drained by a venous plexus at its edge. Platelets, clotting factors and an intact vessel wall keep red cells in the circulation; erythema blanches because the blood is intravascular.",
    advanced: "The cutaneous microvasculature is a low-flow bed, which is why sluggish flow, immune complexes and emboli show there early.",
  },
  keyPoints: [
    "A non-blanching rash with fever or an unwell patient is meningococcal septicaemia until proven otherwise: urgent antibiotics and hospital.",
    "Acanthosis nigricans usually means insulin resistance; sudden, extensive or in a thin older person, look for malignancy.",
    "Livedo that fades on warming is physiological; a fixed, broken net needs a search for antiphospholipid syndrome, vasculitis or emboli.",
    "Palpable purpura means vasculitis; flat purpura points to platelets, clotting or fragile vessels.",
    "Every child with unexplained petechiae needs a full blood count and film the same day.",
  ],
  mechanism: [
    {
      id: "systemic",
      kind: "trigger",
      label: "A disease elsewhere: metabolic, haematological, vascular, infective or malignant",
      why: {
        beginner: "The skin shares its blood, hormones and immune system with the rest of the body, so a problem inside can show on the outside.",
        student: "Circulating hormones and growth factors, altered blood constituents, immune complexes, emboli and organisms all reach the skin's microcirculation and epidermis.",
      },
      claims: ["SK-SMS-010"],
    },
    {
      id: "insulin",
      kind: "process",
      label: "High insulin or tumour growth factors stimulate skin cells",
      from: [{ id: "systemic", verb: "through insulin resistance or cancer means", type: "causes" }],
      why: {
        beginner: "When the body resists insulin, the pancreas makes more. At high levels insulin makes skin cells grow, as do some substances released by tumours.",
        student: "Hyperinsulinaemia activates IGF-1 receptors on keratinocytes and dermal fibroblasts; tumours may secrete transforming growth factor alpha acting on epidermal growth factor receptors.",
      },
      claims: ["SK-SMS-010"],
    },
    {
      id: "an",
      kind: "sign",
      label: "Acanthosis nigricans: velvety, dark, thickened flexures",
      from: [{ id: "insulin", verb: "thickens the epidermis, seen as", type: "causes" }],
      why: {
        beginner: "The skin of the armpits, neck and groin becomes darker, thicker and velvety, often with skin tags.",
        student: "Papillomatosis and hyperkeratosis give the colour and texture (there is little true acanthosis or extra melanin). It fades as insulin levels fall.",
      },
      claims: ["SK-SMS-010"],
    },
    {
      id: "flow",
      kind: "process",
      label: "Slow or obstructed flow in small skin vessels",
      from: [{ id: "systemic", verb: "through cold, thick blood, clots, emboli or vessel inflammation causes", type: "causes" }],
      why: {
        beginner: "If blood moves slowly through the skin, it gives up more oxygen and turns darker, especially at the edges of each small patch of skin.",
        student: "Each arteriole supplies a cone of skin; deoxygenated blood collects in the venous plexus at the cone's margin. Vasospasm (cold), hyperviscosity, thrombosis (antiphospholipid syndrome), vasculitis or cholesterol emboli reduce flow.",
      },
      claims: ["SK-SMS-010"],
    },
    {
      id: "livedo",
      kind: "sign",
      label: "Livedo: a net-like violaceous mottling",
      from: [{ id: "flow", verb: "outlines the edges of each skin territory as", type: "causes" }],
      why: {
        beginner: "A purple, lace-like or net-like pattern appears, usually on the legs. If it goes when the skin is warmed it is harmless.",
        student: "Livedo reticularis: complete rings, symmetrical, reversible with warming. Livedo racemosa: broken, irregular, fixed, sometimes with nodules or ulcers, and implies fixed vessel disease.",
      },
      claims: ["SK-SMS-010"],
    },
    {
      id: "leak",
      kind: "process",
      label: "Red cells escape from vessels: platelets, clotting or vessel wall",
      from: [{ id: "systemic", verb: "by lowering platelets, impairing clotting or damaging vessel walls lets", type: "causes" }],
      predict: "The blood is now outside the vessel. What will happen to the colour when you press a glass on the spot?",
      why: {
        beginner: "Blood leaks out if there are too few platelets to plug gaps, if clotting fails, or if the vessel walls are inflamed or weak.",
        student: "Thrombocytopenia or platelet dysfunction; coagulopathy; vessel wall inflammation (immune complex vasculitis, endotoxin-mediated endothelial injury in meningococcal sepsis) or fragility (age, corticosteroids, vitamin C deficiency).",
      },
      claims: ["SK-SMS-010"],
    },
    {
      id: "purpura",
      kind: "sign",
      label: "Petechiae and purpura that do not blanch",
      from: [{ id: "leak", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "Red or purple spots stay visible when pressed with a glass, because the blood is in the skin and cannot be pushed away.",
        student: "Petechiae are pinpoint; purpura are larger; ecchymoses are bruises. Palpable purpura on the legs and buttocks indicates small vessel vasculitis; flat petechiae in dependent areas and the mouth suggest thrombocytopenia.",
      },
      claims: ["SK-SMS-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Blood count and film, clotting, glucose, urine and autoantibodies",
      from: [
        { id: "purpura", verb: "is explained by", type: "reveals" },
        { id: "an", verb: "is explained by", type: "reveals" },
        { id: "livedo", verb: "is explained by", type: "reveals" },
      ],
      why: {
        beginner: "Simple tests sort out the cause: a blood count for platelets, a sugar test for diabetes, a urine dip for kidney involvement and antibody tests for immune disease.",
        student: "Platelet count and film separate thrombocytopenic from non-thrombocytopenic purpura; clotting screen; HbA1c for acanthosis nigricans; urinalysis and blood pressure in vasculitis; antiphospholipid antibodies, antinuclear antibody and ANCA for fixed livedo.",
      },
      claims: ["SK-SMS-010"],
    },
    {
      id: "serious",
      kind: "complication",
      label: "The underlying disease: sepsis, leukaemia, thrombosis, cancer, diabetes",
      from: [{ id: "systemic", verb: "if missed progresses to", type: "risk" }],
      why: {
        beginner: "The skin sign itself rarely does harm. The danger is the condition behind it, which may be urgent.",
        student: "Meningococcal septicaemia can kill within hours; purpura may be the first sign of acute leukaemia; antiphospholipid syndrome causes stroke and pregnancy loss; vasculitis damages kidneys.",
      },
      claims: ["SK-SMS-010"],
    },
  ],
  mindMap: [
    { label: "Acanthosis nigricans", items: ["Obesity and insulin resistance", "Type 2 diabetes", "Polycystic ovary syndrome", "Cushing syndrome, acromegaly", "Drugs (for example nicotinic acid, corticosteroids)", "Gastric and other adenocarcinoma"] },
    { label: "Livedo", items: ["Physiological (cold)", "Antiphospholipid syndrome", "SLE", "Polyarteritis nodosa", "Cryoglobulinaemia", "Cholesterol emboli"] },
    { label: "Purpura: low platelets", items: ["Immune thrombocytopenia", "Acute leukaemia", "Marrow failure", "Disseminated intravascular coagulation", "Thrombotic thrombocytopenic purpura"] },
    { label: "Purpura: normal platelets", items: ["Meningococcal septicaemia", "IgA vasculitis", "Other small vessel vasculitis", "Senile and steroid purpura", "Scurvy", "Coughing or vomiting (face and neck)", "Non-accidental injury"] },
    { label: "Other skin clues", items: ["Erythema nodosum", "Pyoderma gangrenosum", "Dermatitis herpetiformis", "Necrobiosis lipoidica", "Pretibial myxoedema", "Xanthomata", "Dermatomyositis rash"] },
  ],
  presentation: {
    symptoms: [
      { text: "Darkened, thickened skin in the armpits, neck or groin that does not wash off", node: "an", presents: ["skin-lesion"], claims: ["SK-SMS-010"] },
      { text: "Mottled, lace-like discolouration of the legs, worse in the cold", node: "livedo", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Red or purple spots, easy bruising, or bleeding from the gums or nose", node: "purpura", presents: ["purpuric-petechial-rash", "bruising"] },
      { text: "Symptoms of the cause: fever, weight change, joint pain, abdominal pain, tiredness", node: "systemic", presents: ["fever", "weight-gain"] },
    ],
    signs: [
      { text: "Velvety hyperpigmented plaques with skin tags in the flexures", node: "an" },
      { text: "Net-like violaceous pattern: complete and reversible, or broken and fixed", node: "livedo" },
      { text: "Non-blanching spots on the glass test; palpable purpura on the legs and buttocks in vasculitis", node: "purpura", presents: ["purpuric-petechial-rash"] },
      { text: "Fever, neck stiffness, cold peripheries or prolonged capillary refill with a spreading rash", node: "serious", presents: ["shock-presentation"] },
      { text: "Pallor, lymphadenopathy or hepatosplenomegaly with petechiae", node: "serious", presents: ["lymphadenopathy"] },
    ],
    labs: [
      { text: "Low platelet count, or a normal count with vessel-wall causes", node: "tests" },
      { text: "Raised HbA1c or fasting glucose with acanthosis nigricans", node: "tests" },
      { text: "Blood or protein in the urine in vasculitis", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, examination and the glass (blanching) test",
        shows: {
          beginner: "Whether the spots fade with pressure, whether they can be felt, where they are, and how well the person is.",
          student: "Blanching separates erythema from purpura; palpability suggests vasculitis; distribution, speed of onset, drugs, fever and systemic features direct the rest.",
        },
        node: "purpura",
        claims: ["SK-SMS-010", "SK-SMS-020"],
      },
      { test: "Full blood count, blood film and clotting screen for any unexplained petechiae or purpura", shows: "Thrombocytopenia, blasts, red cell fragments or a coagulopathy.", node: "tests", claims: ["SK-SMS-020"] },
      { test: "HbA1c, lipids and blood pressure for acanthosis nigricans", shows: "Diabetes and cardiovascular risk that travel with insulin resistance.", node: "tests", claims: ["SK-SMS-020"] },
    ],
    confirmatory: [
      { test: "Urinalysis, blood pressure and renal function in suspected vasculitis", shows: "Kidney involvement, which determines seriousness and follow-up in IgA vasculitis.", node: "tests", claims: ["SK-SMS-020"] },
      { test: "Antiphospholipid antibodies, antinuclear antibody, ANCA and cryoglobulins for fixed livedo", shows: "An autoimmune or thrombotic cause.", node: "livedo", claims: ["SK-SMS-020"] },
      { test: "Blood cultures and meningococcal PCR in a febrile patient with purpura, without delaying antibiotics", shows: "The organism.", node: "serious", claims: ["SK-SMS-020"] },
    ],
    definitive: [
      { test: "Skin biopsy with immunofluorescence", shows: "Leucocytoclastic vasculitis and the type of immune deposit (IgA in IgA vasculitis), or vessel occlusion.", node: "leak", claims: ["SK-SMS-020"] },
      { test: "Directed tests for the cause: bone marrow examination, endocrine tests, or upper gastrointestinal endoscopy and imaging when malignant acanthosis nigricans is suspected", shows: "The underlying diagnosis.", node: "serious", claims: ["SK-SMS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Non-blanching rash with fever or an unwell patient: treat as meningococcal septicaemia with emergency transfer and immediate parenteral antibiotics (benzylpenicillin in the community, a third-generation cephalosporin such as ceftriaxone in hospital) and sepsis resuscitation", claims: ["SK-SMS-020"] },
      { action: "Purpura with mucosal bleeding, a very low platelet count or an abnormal film: same-day haematology discussion", claims: ["SK-SMS-020"] },
    ],
    firstLine: [
      { action: "Treat the cause, not the skin: the sign fades when the disease is controlled", claims: ["SK-SMS-020"] },
      { action: "Acanthosis nigricans from insulin resistance: weight loss, physical activity and management of diabetes or polycystic ovary syndrome; review causative drugs", claims: ["SK-SMS-020"] },
      { action: "IgA vasculitis in a child: usually supportive care with analgesia, and monitoring of urine and blood pressure for months for kidney involvement", claims: ["SK-SMS-020"] },
    ],
    definitive: [
      { action: "Immune thrombocytopenia: many children are observed; adults with bleeding or very low counts are treated first with corticosteroids under haematology", claims: ["SK-SMS-020"] },
      { action: "Antiphospholipid syndrome with thrombosis: long-term anticoagulation, usually with warfarin, under specialist care", claims: ["SK-SMS-020"] },
      { action: "Systemic vasculitis or connective tissue disease: immunosuppression under rheumatology", claims: ["SK-SMS-020"] },
    ],
    escalation: [
      { action: "Suspected malignant acanthosis nigricans or purpura with features of leukaemia: urgent suspected cancer investigation", claims: ["SK-SMS-020"] },
      { action: "Unexplained bruising or petechiae in a child with a normal count and no medical cause: follow safeguarding procedures", claims: ["SK-SMS-020"] },
    ],
  },
  reasoning: [
    { answer: "Skin cell growth is held steady by growth factors, flow through the skin's small vessels keeps its colour even, and platelets, clotting factors and intact vessel walls keep blood inside the vessels." },
    { answer: "A systemic disease alters one of these: excess insulin or tumour factors drive epidermal growth, flow slows or stops in skin vessels, or blood escapes from them." },
    { answer: "Velvety dark flexures, a violaceous net, or non-blanching spots; the real consequences are those of the underlying disease." },
    { answer: "Often as an incidental skin complaint, sometimes as an emergency: a febrile child with a spreading non-blanching rash." },
    { answer: "For purpura: low platelets, coagulopathy, vasculitis, sepsis, fragility, trauma. For livedo: cold versus vessel disease. For acanthosis nigricans: insulin resistance, endocrine, drugs, malignancy. Mimics: erythema ab igne, tinea, post-inflammatory pigmentation." },
    { answer: "Fever or shock with purpura; mucosal bleeding; pallor, nodes or organomegaly; rapid-onset or mucosal acanthosis nigricans with weight loss; fixed livedo with stroke, ulcers or pregnancy loss." },
    { answer: "Exclude the emergency first, classify the sign by its mechanism with simple tests, then treat the cause." },
    { answer: "Platelet count, palpability of the purpura, how unwell the patient is, age and body habitus in acanthosis nigricans, and whether livedo reverses on warming." },
  ],
  twist: {
    change: "The same skin change appears over three months in a thin 68-year-old man, involves his palms and lips as well, and he has lost 6 kg with early fullness after meals.",
    consequence: "Rapid, extensive acanthosis nigricans with mucosal and palmar involvement in an older person without obesity suggests an internal malignancy, classically gastric adenocarcinoma: he needs urgent suspected cancer investigation, not a diabetes screen alone.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why purpura does not blanch on pressure whereas the redness of a viral rash does.",
      prompt: "Where is the blood in each case?",
      keyPoints: ["Erythema is blood within dilated vessels", "Pressure empties the vessels so the colour fades", "Purpura is red cells outside the vessels in the dermis", "Pressure cannot displace extravasated blood"],
      model: "In erythema the colour comes from blood inside dilated skin vessels, so pressure empties them and the skin pales. In purpura red cells have leaked into the dermis through damaged or unplugged vessel walls; pressure cannot move them, so the colour stays.",
      rule: "Non-blanching means blood is outside the vessels.",
    },
    q2: {
      kind: "recognition",
      stem: "A 6-year-old boy has a raised purple rash over his buttocks and the backs of his legs a week after a cold. His ankles and knees are painful and he has colicky abdominal pain. He is afebrile and well perfused. Platelet count is normal.",
      prompt: "What is the likely diagnosis, and what must be monitored?",
      keyPoints: ["Palpable purpura on buttocks and legs", "Normal platelet count", "Joint and abdominal pain", "Urine and blood pressure for kidney involvement"],
      model: "IgA vasculitis (Henoch-Schönlein purpura), a small vessel vasculitis. Care is usually supportive, with urinalysis and blood pressure checked over the following months for nephritis.",
      answerLabel: "IgA vasculitis",
      rule: "Palpable purpura, normal platelets: vasculitis.",
    },
    q3: {
      kind: "management",
      stem: "A GP sees a 17-year-old with fever, headache, leg pains and cold hands. Over the last hour several dark red spots that do not blanch under a glass have appeared on the trunk and legs.",
      lead: "What is the most appropriate immediate action?",
      options: [
        { text: "Call an emergency ambulance and give parenteral benzylpenicillin without delay", why: "Correct. A spreading non-blanching rash in an unwell febrile patient is treated as meningococcal septicaemia." },
        { text: "Send a full blood count and review tomorrow with the result", why: "Delay can be fatal; this is not a diagnosis to wait on.", errorType: "sequencing" },
        { text: "Prescribe oral amoxicillin and paracetamol", why: "Oral treatment at home is inadequate for septicaemia.", errorType: "application" },
        { text: "Refer routinely to haematology for suspected immune thrombocytopenia", why: "Fever, limb pain and cold peripheries point to sepsis, not isolated thrombocytopenia.", errorType: "discrimination" },
        { text: "Reassure that a viral rash is likely", why: "Viral exanthems blanch.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Leg pain and cold peripheries are early signs of septicaemia; the rash may be sparse at first.",
      rule: "Fever plus non-blanching rash: antibiotics and 999.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A 29-year-old woman has a persistent, broken, net-like purple discolouration of her thighs that does not change when she is warm. She has had two late miscarriages and a deep vein thrombosis.",
      lead: "Which investigation is most likely to give the diagnosis?",
      options: [
        { text: "Antiphospholipid antibodies", why: "Correct. Fixed livedo with thrombosis and pregnancy loss suggests antiphospholipid syndrome." },
        { text: "HbA1c", why: "Relevant to acanthosis nigricans, not livedo.", errorType: "discrimination" },
        { text: "Platelet count alone", why: "May be mildly low but does not make the diagnosis.", errorType: "knowledge" },
        { text: "Patch testing", why: "Tests contact allergy, which does not cause livedo.", errorType: "knowledge" },
        { text: "No test: livedo is physiological", why: "Physiological livedo is a complete net that disappears on warming.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "A fixed, broken livedo implies vessel occlusion; the history points to a thrombotic autoimmune cause.",
      rule: "Fixed livedo plus clots or miscarriage: antiphospholipid.",
    },
    q5: {
      kind: "investigation",
      stem: "A previously well 4-year-old has had widespread petechiae and several bruises for two days, with a nosebleed this morning. He is afebrile, playing happily and has no lymphadenopathy or organomegaly. He had a cold two weeks ago.",
      lead: "Which is the most appropriate first investigation?",
      options: [
        { text: "Full blood count and blood film", why: "Correct. It shows whether platelets alone are low (immune thrombocytopenia) or other lines are abnormal (leukaemia, marrow failure)." },
        { text: "Skin biopsy", why: "Not needed for flat petechiae with a likely platelet cause.", errorType: "sequencing" },
        { text: "Bone marrow aspirate", why: "Reserved for atypical features or an abnormal film.", errorType: "sequencing" },
        { text: "Antinuclear antibody", why: "Does not address the immediate question of the platelet count.", errorType: "application" },
        { text: "Urinalysis only", why: "Useful in vasculitis, but flat petechiae with bruising and bleeding need a count first.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "An isolated low platelet count with a normal film in a well child after a viral illness fits immune thrombocytopenia.",
      rule: "Petechiae: count the platelets and look at the film.",
    },
  },
  levels: {
    "A disease elsewhere: metabolic, haematological, vascular, infective or malignant": { beginner: "An illness inside the body" },
    "High insulin or tumour growth factors stimulate skin cells": { beginner: "Too much insulin makes skin cells grow" },
    "Acanthosis nigricans: velvety, dark, thickened flexures": { beginner: "Dark velvety skin in the armpits and neck" },
    "Slow or obstructed flow in small skin vessels": { beginner: "Blood moves slowly through the skin" },
    "Livedo: a net-like violaceous mottling": { beginner: "A purple net pattern on the skin" },
    "Red cells escape from vessels: platelets, clotting or vessel wall": { beginner: "Blood leaks out of small vessels" },
    "Petechiae and purpura that do not blanch": { beginner: "Spots that do not fade when pressed" },
    "Blood count and film, clotting, glucose, urine and autoantibodies": { beginner: "Blood and urine tests find the cause" },
    "The underlying disease: sepsis, leukaemia, thrombosis, cancer, diabetes": { beginner: "The illness behind the sign is the danger" },
  },
  enquiry: {
    opening: "Insulin is thought of as the hormone that lowers blood glucose. Why should too much of it change the skin of the armpits?",
    questions: [
      {
        question: "Why does insulin resistance thicken the skin, when the tissues are supposed to be resisting insulin?",
        status: "established",
        answer: {
          beginner: "The body resists insulin's effect on sugar, so the pancreas makes much more of it. The skin has not become resistant to insulin's growth effect, so the extra insulin makes skin cells multiply.",
          student: "Resistance affects insulin's metabolic signalling, and compensatory hyperinsulinaemia follows. At high concentrations insulin binds IGF-1 receptors on keratinocytes and fibroblasts, whose growth pathway remains responsive, producing papillomatosis and hyperkeratosis.",
          advanced: "Selective insulin resistance spares mitogenic signalling while impairing metabolic signalling; reduced IGF-binding proteins in obesity raise free IGF-1 as well. Why flexures are favoured (friction, sweat, local receptor density) is less well explained, and severity correlates only loosely with insulin levels.",
        },
        discriminate: "Fasting insulin against skin severity before and after weight loss or insulin-sensitising treatment.",
        limits: "Most mechanistic evidence is from cell studies and rare receptor-mutation syndromes rather than from common obesity-related disease.",
        claims: ["SK-SMS-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-SMS-010", text: "Acanthosis nigricans and its links to insulin resistance, endocrine disease, drugs and malignancy, with the IGF-1 receptor mechanism; the vascular anatomy behind livedo and the distinction between physiological livedo reticularis and fixed livedo racemosa with its causes; classification of petechiae and purpura by platelet, coagulation and vessel-wall causes; palpable purpura in vasculitis; the blanching test; other cutaneous markers of systemic disease. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-SMS-020", text: "Emergency treatment of a febrile non-blanching rash as meningococcal septicaemia with immediate parenteral antibiotics and transfer; full blood count, film and clotting for unexplained purpura; diabetes and cardiovascular screening in acanthosis nigricans and urgent cancer investigation when atypical; urine and blood pressure monitoring in IgA vasculitis; antibody testing for fixed livedo; outline treatment of immune thrombocytopenia, antiphospholipid syndrome and vasculitis; safeguarding in unexplained bruising. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
