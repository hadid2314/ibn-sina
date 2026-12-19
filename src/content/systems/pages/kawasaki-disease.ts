import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Kawasaki disease. Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; management not yet checked against NICE or other UK guidance.
 */
export const kawasakiDisease: TopicPage = {
  slug: "kawasaki-disease",
  vignette: {
    text:
      "A 2-year-old boy has had a fever above 39 °C for six days that barely responds to paracetamol. He was given amoxicillin on day three for a 'red throat' without benefit. He is miserable and impossible to console. Both eyes are red without discharge, his lips are red and cracked, his tongue is bright red with prominent papillae, there is a blotchy red rash over his trunk, his palms and soles are red and puffy, and there is a single 2 cm lymph node in the left side of his neck. Blood tests show a high C-reactive protein and neutrophils.",
    question: "What ties these findings together, and why is there a clock running on treatment?",
    reveal:
      "Kawasaki disease: fever for five days or more with all five principal features. It is a vasculitis of medium-sized arteries with a predilection for the coronary arteries, which can dilate into aneurysms. Intravenous immunoglobulin given within about ten days of onset, with aspirin, greatly reduces that risk, so he needs admission, treatment today and an echocardiogram.",
  },
  summary: {
    beginner:
      "Kawasaki disease is an illness of young children in which the body's defences inflame blood vessels, for reasons not yet understood. It causes a high fever lasting many days with red eyes, red cracked lips, a rash, red swollen hands and feet and a swollen gland in the neck. The danger is to the arteries that feed the heart, which can balloon out. Early treatment in hospital protects them.",
    student:
      "Kawasaki disease is an acute, self-limiting medium-vessel vasculitis, mainly of children under 5 years and commoner in those of East Asian ancestry. Diagnosis is clinical: fever for 5 days or more plus four of five features: bilateral non-purulent conjunctivitis; oral changes (red cracked lips, strawberry tongue); polymorphous rash; extremity changes (erythema and oedema of hands and feet, later periungual peeling); cervical lymphadenopathy, usually a single node over 1.5 cm. Incomplete disease with fewer features occurs, especially in infants. Typical tests show raised C-reactive protein (CRP) and erythrocyte sedimentation rate (ESR), neutrophilia, and thrombocytosis in the second week. Coronary artery aneurysms develop in up to a quarter of untreated children. Treatment is intravenous immunoglobulin (IVIG) and aspirin, with echocardiography at diagnosis and during follow-up.",
    advanced:
      "The cause is unknown; seasonality, epidemics and the age distribution suggest an infectious trigger in genetically susceptible children. Neutrophils, then lymphocytes and macrophages, infiltrate the arterial wall and destroy the internal elastic lamina and media. Aneurysms appear mainly in the subacute phase when the child looks better and the platelet count is highest. Giant aneurysms may thrombose early or stenose years later as they remodel. Infants under 1 year present incompletely and have the highest coronary risk, so prolonged unexplained fever with inflammation in an infant warrants echocardiography even without the full criteria. The paediatric inflammatory multisystem syndrome associated with SARS-CoV-2 overlaps clinically but tends to affect older children with more shock and myocardial dysfunction.",
  },
  normal: {
    beginner: "The heart muscle is fed by its own small arteries, the coronary arteries, which have smooth elastic walls that hold their shape under pressure.",
    student:
      "Medium-sized muscular arteries have an intima, an internal elastic lamina and a muscular media that resist arterial pressure. The coronary arteries arise from the aortic root and supply the myocardium, mainly in diastole.",
    advanced: "Wall tension rises with radius (the law of Laplace), so once a segment dilates the stress on its weakened wall increases, favouring further dilatation.",
  },
  keyPoints: [
    "Fever for 5 days or more in a young, irritable child: ask yourself about Kawasaki disease.",
    "Four of five: conjunctivitis, oral changes, rash, extremity changes, cervical lymphadenopathy.",
    "Incomplete forms are commonest in infants, who have the highest coronary risk.",
    "IVIG within about 10 days of onset, with aspirin, reduces coronary artery aneurysms.",
    "Echocardiography at diagnosis and in follow-up; platelets rise in the second week.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Unknown trigger in a susceptible young child",
      uncertain: true,
      why: {
        beginner: "Nobody knows what sets it off. It behaves as if a common infection triggers an over-reaction in certain children.",
        student: "No causative agent has been identified. Seasonal clustering, peak age under 5 years and higher incidence in children of East Asian ancestry and in siblings suggest an infectious trigger acting on genetic susceptibility.",
      },
      claims: ["PAED-KD-010"],
    },
    {
      id: "immune",
      kind: "process",
      label: "Intense systemic immune activation",
      from: [{ id: "trigger", verb: "provokes", type: "causes" }],
      why: {
        beginner: "The immune system switches on at full strength throughout the body.",
        student: "Activation of innate and adaptive immunity with high circulating cytokines (interleukin-1, interleukin-6, tumour necrosis factor) and endothelial activation.",
      },
      claims: ["PAED-KD-010"],
    },
    {
      id: "fever",
      kind: "symptom",
      label: "Prolonged high fever and marked irritability",
      from: [{ id: "immune", verb: "through pyrogenic cytokines causes", type: "causes" }],
      why: {
        beginner: "The fever is high, lasts five days or more and does not settle with the usual medicines or antibiotics. The child is unusually miserable.",
        student: "Fever of 5 days or more, poorly responsive to antipyretics and unaffected by antibiotics. Extreme irritability is characteristic and may reflect aseptic meningitis.",
      },
      claims: ["PAED-KD-010"],
    },
    {
      id: "mucocut",
      kind: "sign",
      label: "Red eyes, lips, tongue, rash, hands and feet; neck node",
      from: [{ id: "immune", verb: "inflames small vessels of skin and mucosa, giving", type: "causes" }],
      why: {
        beginner: "Tiny blood vessels in the skin, eyes and mouth are inflamed, so these all become red and swollen.",
        student: "Bilateral non-purulent conjunctival injection sparing the limbus; red fissured lips and strawberry tongue; polymorphous rash, often accentuated in the groin; erythema and firm oedema of palms and soles; unilateral cervical node over 1.5 cm. Features may appear in sequence, not together.",
      },
      claims: ["PAED-KD-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "High CRP and ESR, neutrophilia, later thrombocytosis",
      from: [{ id: "immune", verb: "is reflected in", type: "reveals" }],
      why: {
        beginner: "Blood tests show strong inflammation. In the second week the platelets, which make blood clot, rise very high.",
        student: "Raised CRP and ESR, neutrophilia, normochromic anaemia, low albumin, raised alanine aminotransferase and sterile pyuria. Platelets are normal in week one and rise in weeks two to three.",
      },
      claims: ["PAED-KD-010"],
    },
    {
      id: "arteritis",
      kind: "process",
      label: "Vasculitis of medium arteries, especially coronaries",
      from: [{ id: "immune", verb: "drives inflammatory cells into the arterial wall, causing", type: "causes" }],
      predict: "Inflammatory cells destroy the elastic layer and muscle of a coronary artery wall while it is exposed to arterial pressure. What will the artery do?",
      why: {
        beginner: "Inflammation eats into the walls of the heart's own arteries and weakens them.",
        student: "Neutrophils then mononuclear cells infiltrate the wall, destroying the internal elastic lamina and media. Other medium arteries (axillary, iliac) can be affected.",
      },
      claims: ["PAED-KD-010"],
    },
    {
      id: "aneurysm",
      kind: "complication",
      label: "Coronary artery aneurysms",
      from: [{ id: "arteritis", verb: "weakens the wall, which dilates into", type: "causes" }],
      why: {
        beginner: "The weakened artery balloons outwards. This happens in the second to fourth week, often when the child seems to be getting better.",
        student: "Dilatation and aneurysms develop mainly in the subacute phase, in up to about a quarter of untreated children; timely IVIG reduces this to a few per cent. Small aneurysms often regress.",
      },
      claims: ["PAED-KD-010"],
    },
    {
      id: "mi",
      kind: "complication",
      label: "Coronary thrombosis, myocardial infarction, sudden death",
      from: [
        { id: "aneurysm", verb: "with slow, turbulent flow leads to", type: "risk" },
        { id: "bloods", verb: "high platelets add to", type: "worsens" },
      ],
      why: {
        beginner: "Blood can clot inside the ballooned artery and block it, causing a heart attack, sometimes years later.",
        student: "Stasis in giant aneurysms with thrombocytosis and endothelial damage promotes thrombosis; later remodelling causes stenosis and ischaemic heart disease in young adults. Myocarditis and pericardial effusion may occur in the acute phase.",
      },
      claims: ["PAED-KD-010"],
    },
  ],
  mindMap: [
    { label: "Principal features", items: ["Fever 5 days or more", "Bilateral non-purulent conjunctivitis", "Red cracked lips and strawberry tongue", "Polymorphous rash", "Red swollen hands and feet", "Cervical lymphadenopathy"] },
    { label: "Other clues", items: ["Extreme irritability", "Redness at the BCG scar", "Periungual peeling in week two", "Sterile pyuria", "Arthritis", "Gallbladder hydrops"] },
    { label: "Blood tests", items: ["Raised CRP and ESR", "Neutrophilia", "Anaemia", "Low albumin", "Raised liver enzymes", "Thrombocytosis in week two"] },
    { label: "Differentials", items: ["Scarlet fever", "Measles", "Adenovirus", "Toxic shock syndrome", "Stevens-Johnson syndrome", "Systemic juvenile idiopathic arthritis", "Drug reaction"] },
    { label: "Treatment", items: ["Intravenous immunoglobulin", "Aspirin", "Echocardiography", "Corticosteroids in selected children", "Cardiology follow-up"] },
  ],
  presentation: {
    symptoms: [
      { text: "High fever for 5 days or more, not responding to antipyretics or antibiotics", node: "fever", presents: ["fever"], claims: ["PAED-KD-010"] },
      { text: "Marked irritability; an inconsolable child", node: "fever", presents: ["crying-baby", "the-sick-child"] },
      { text: "Rash, red eyes and sore mouth appearing over several days", node: "mucocut", presents: ["skin-rash-acute-and-chronic", "red-eye"] },
      { text: "Refusal to walk or use the hands because they are swollen and sore; joint pain", node: "mucocut", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
    ],
    signs: [
      { text: "Bilateral conjunctival injection without discharge", node: "mucocut", presents: ["red-eye"] },
      { text: "Red, dry, cracked lips; strawberry tongue; red pharynx without exudate", node: "mucocut" },
      { text: "Polymorphous rash (never vesicular), often worse in the nappy area", node: "mucocut", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Erythema and oedema of palms and soles; peeling of fingertips and toes from the second week", node: "mucocut" },
      { text: "Single enlarged cervical lymph node, over 1.5 cm", node: "mucocut", presents: ["lymphadenopathy", "neck-lump"] },
      { text: "Tachycardia out of proportion to fever, gallop rhythm or new murmur: myocarditis", node: "arteritis", presents: ["heart-murmurs"] },
    ],
    labs: [
      { text: "Raised CRP and ESR, neutrophilia, anaemia, low albumin, raised alanine aminotransferase", node: "bloods", claims: ["PAED-KD-010"] },
      { text: "Platelet count rising in the second week", node: "bloods" },
      { text: "Sterile pyuria on urine microscopy", node: "bloods" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment against the principal features, asking about features that have already come and gone",
        shows: {
          beginner: "There is no single test. The diagnosis comes from the pattern of signs over several days.",
          student: "Diagnosis is clinical. Features are often sequential, so ask parents and review photographs. Consider incomplete disease in any young child with prolonged unexplained fever and inflammation.",
        },
        node: "mucocut",
        claims: ["PAED-KD-001", "PAED-KD-020"],
      },
      { test: "Full blood count, CRP, ESR, liver function, albumin, urea and electrolytes; urine microscopy and culture", shows: "Supports the diagnosis (inflammation, neutrophilia, later thrombocytosis, sterile pyuria) and gives a baseline.", node: "bloods", claims: ["PAED-KD-020"] },
    ],
    confirmatory: [
      { test: "Tests for the differentials: blood culture, throat swab and antistreptolysin titre, viral tests as indicated", shows: "Looks for scarlet fever, sepsis and viral exanthems. A positive result for a common virus does not exclude Kawasaki disease if the picture fits.", node: "trigger", claims: ["PAED-KD-020"] },
      { test: "12-lead ECG", shows: "May show tachycardia, prolonged PR interval or changes of myocarditis or ischaemia.", node: "arteritis", claims: ["PAED-KD-020"] },
    ],
    definitive: [
      { test: "Echocardiography at diagnosis and repeated during follow-up (commonly at about 2 and 6 weeks)", shows: "Measures coronary artery dimensions and detects dilatation, aneurysms, ventricular dysfunction, valve regurgitation and pericardial effusion. A normal first echocardiogram does not exclude the diagnosis and treatment is not delayed for it.", node: "aneurysm", claims: ["PAED-KD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Admit under paediatrics and discuss with a senior the same day; do not wait for day 5 or for all criteria if the picture is convincing, especially in an infant", claims: ["PAED-KD-020"] },
      { action: "Assess for shock or myocarditis and treat as for any seriously ill child; consider sepsis and toxic shock in parallel", claims: ["PAED-KD-020"] },
    ],
    firstLine: [
      { action: "Intravenous immunoglobulin as a single high-dose infusion, ideally within 10 days of the onset of fever (and later if fever or inflammation persists)", detail: { beginner: "A drip of antibodies pooled from blood donors calms the inflammation and protects the heart arteries.", student: "Reduces coronary artery aneurysm risk from about one in four to a few per cent. Live vaccines are postponed for some months afterwards because the antibodies blunt the response." }, claims: ["PAED-KD-020"] },
      { action: "Aspirin: anti-inflammatory dosing in the acute phase, then low-dose antiplatelet treatment until the follow-up echocardiogram at about 6 weeks is normal", detail: "One of the few uses of aspirin in children, in whom it is otherwise avoided because of Reye syndrome. Families are advised about influenza and chickenpox exposure.", claims: ["PAED-KD-020"] },
    ],
    definitive: [
      { action: "Follow-up echocardiography; stop aspirin if the coronary arteries are normal at about 6 weeks; long-term paediatric cardiology follow-up if any coronary abnormality", claims: ["PAED-KD-020"] },
    ],
    escalation: [
      { action: "Persisting or recurring fever after IVIG, or features of high risk (very young infant, very high inflammatory markers, coronary changes at presentation): specialist advice on a second dose of IVIG, corticosteroids or biological treatment", claims: ["PAED-KD-020"] },
      { action: "Coronary aneurysms: long-term antiplatelet treatment, with anticoagulation added for giant aneurysms, under paediatric cardiology", claims: ["PAED-KD-020"] },
    ],
  },
  reasoning: [
    { answer: "Medium arteries, including the coronaries, rely on an elastic lamina and muscular media to hold their shape under pressure." },
    { answer: "An unidentified trigger sets off intense immune activation and a vasculitis that destroys the wall of medium-sized arteries." },
    { answer: "Skin and mucosal inflammation in the first week; coronary dilatation and aneurysms in the following weeks; thrombosis and infarction early or years later." },
    { answer: "A young, very irritable child with fever for 5 days or more plus red eyes, mouth changes, rash, red swollen hands and feet and a neck node." },
    { answer: "Scarlet fever, measles and other viral exanthems, toxic shock syndrome, Stevens-Johnson syndrome, drug reaction, systemic juvenile idiopathic arthritis, sepsis." },
    { answer: "Any child with 5 days of fever and some of the features; infants with unexplained prolonged fever; signs of myocarditis or shock." },
    { answer: "Damp down the inflammation early with IVIG to protect the coronaries, prevent thrombosis with aspirin, and image the coronaries over time." },
    { answer: "Persistent fever after IVIG prompts further immunomodulation; coronary changes on echocardiography convert a six-week illness into long-term cardiology care." },
  ],
  twist: {
    change: "The child is 5 months old, has had eight days of fever with only a faint rash and red lips, a CRP that is very high and a platelet count that has doubled since admission.",
    consequence: "Incomplete Kawasaki disease must be assumed: infants show the fewest signs and have the highest risk of coronary aneurysms. He needs an urgent echocardiogram and treatment with IVIG without waiting for more criteria to appear.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how Kawasaki disease leads to myocardial infarction in a small child.",
      prompt: "Follow the artery wall from inflammation to occlusion.",
      keyPoints: ["Vasculitis of medium arteries with predilection for coronaries", "Destruction of elastic lamina and media weakens the wall", "Aneurysm forms under arterial pressure in the subacute phase", "Stasis, endothelial injury and thrombocytosis cause thrombosis; later stenosis"],
      model: "Immune activation drives inflammatory cells into the coronary artery wall, where they destroy the internal elastic lamina and the muscular media. The weakened segment dilates under arterial pressure into an aneurysm, mostly in the second to fourth week. Blood flow within it is slow and turbulent, the endothelium is damaged and the platelet count is high, so thrombus forms and can occlude the artery. Later, healing aneurysms may stenose and cause ischaemia years afterwards.",
      rule: "Inflamed wall, aneurysm, clot.",
    },
    q2: {
      kind: "recognition",
      stem: "A 3-year-old girl has had fever for 6 days, bilateral red eyes without discharge, cracked red lips, a blotchy trunk rash and swollen red hands. A throat swab is negative and antibiotics have made no difference.",
      prompt: "What is the diagnosis and the one investigation that must be arranged?",
      keyPoints: ["Fever 5 days or more", "Four principal features present", "No response to antibiotics", "Echocardiogram for coronary arteries"],
      model: "Kawasaki disease: prolonged fever with conjunctivitis, oral changes, rash and extremity changes meets the clinical criteria. She needs admission, IVIG and aspirin, and an echocardiogram to assess the coronary arteries, repeated in follow-up.",
      answerLabel: "Kawasaki disease",
      rule: "Five days of fever plus four of five.",
    },
    q3: {
      kind: "management",
      stem: "A 2-year-old is diagnosed with Kawasaki disease on day 6 of fever. He is haemodynamically stable.",
      lead: "Which treatment most reduces his risk of coronary artery aneurysms?",
      options: [
        { text: "Intravenous immunoglobulin", why: "Correct. Given within about 10 days of onset it substantially reduces coronary aneurysm formation." },
        { text: "Intravenous ceftriaxone", why: "Kawasaki disease does not respond to antibiotics.", errorType: "mechanism" },
        { text: "Paracetamol and observation until the fever settles", why: "The illness is self-limiting but the coronary damage is not prevented.", errorType: "application" },
        { text: "Oral phenoxymethylpenicillin for 10 days", why: "Treats scarlet fever, a differential, not Kawasaki disease.", errorType: "discrimination" },
        { text: "Aspirin alone", why: "Aspirin is given with IVIG for its antiplatelet and anti-inflammatory effect but has not been shown to prevent aneurysms by itself.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "IVIG plus aspirin is standard first-line treatment; IVIG is the component that lowers coronary risk.",
      rule: "IVIG protects the coronaries.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A child treated for Kawasaki disease is well and afebrile on day 14. His fingertips are peeling.",
      lead: "Which blood test abnormality is most characteristic at this stage?",
      options: [
        { text: "Thrombocytosis", why: "Correct. Platelets rise in the second and third weeks, when the risk of coronary thrombosis is highest." },
        { text: "Thrombocytopenia", why: "Suggests another diagnosis, or severe disease early on; it is not the typical subacute finding.", errorType: "knowledge" },
        { text: "Neutropenia", why: "Kawasaki disease causes neutrophilia.", errorType: "knowledge" },
        { text: "Raised creatine kinase", why: "Not a feature.", errorType: "guessing" },
        { text: "Positive antistreptolysin O titre", why: "Points to streptococcal infection; peeling occurs in both, which is why they are confused.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "The subacute phase combines desquamation, thrombocytosis and the appearance of aneurysms, which is why aspirin is continued.",
      rule: "Week two: peeling and platelets.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 5-year-old has 3 days of fever, a sore throat with tonsillar exudate, a fine rough 'sandpaper' rash with flushed cheeks and pallor around the mouth, and a strawberry tongue. His eyes are not red and his hands are normal.",
      lead: "Which diagnosis is most likely?",
      options: [
        { text: "Scarlet fever", why: "Correct. Exudative tonsillitis, sandpaper rash and circumoral pallor without conjunctivitis; it responds to penicillin." },
        { text: "Kawasaki disease", why: "Needs 5 days of fever; exudative pharyngitis is not typical and conjunctivitis and extremity changes are absent.", errorType: "discrimination" },
        { text: "Measles", why: "Has a cough, coryza, purulent-looking conjunctivitis and Koplik spots before a maculopapular rash.", errorType: "discrimination" },
        { text: "Stevens-Johnson syndrome", why: "Causes mucosal ulceration and blistering.", errorType: "reading" },
        { text: "Hand, foot and mouth disease", why: "Causes vesicles on the hands, feet and mouth.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Strawberry tongue and later peeling occur in both scarlet fever and Kawasaki disease. If fever persists despite appropriate antibiotics, reconsider Kawasaki disease.",
      rule: "Exudate and sandpaper rash: streptococcus. Fever unmoved by antibiotics: think Kawasaki.",
    },
  },
  levels: {
    "Unknown trigger in a susceptible young child": { beginner: "An unknown trigger in a young child" },
    "Intense systemic immune activation": { beginner: "The immune system over-reacts" },
    "Prolonged high fever and marked irritability": { beginner: "Days of high fever and misery" },
    "Red eyes, lips, tongue, rash, hands and feet; neck node": { beginner: "Red eyes, mouth, skin, hands and feet" },
    "High CRP and ESR, neutrophilia, later thrombocytosis": { beginner: "Blood tests show strong inflammation" },
    "Vasculitis of medium arteries, especially coronaries": { beginner: "The heart's arteries become inflamed" },
    "Coronary artery aneurysms": { beginner: "Heart arteries balloon out" },
    "Coronary thrombosis, myocardial infarction, sudden death": { beginner: "A clot can block a heart artery" },
  },
  enquiry: {
    opening: "Kawasaki disease looks and behaves like an infection, yet decades of searching have not found a microbe.",
    questions: [
      {
        question: "What causes Kawasaki disease?",
        status: "unknown",
        answer: {
          beginner: "We do not know. It comes in seasons and outbreaks like an infection and is rare in older children and adults, as if most people become immune. But no germ has been found, and it does not spread from child to child in any obvious way.",
          student: "The epidemiology (seasonality, community outbreaks, peak in early childhood, rarity in early infancy and adulthood) suggests a widespread infectious agent to which most people become immune, causing disease only in genetically susceptible children. Proposed alternatives include a superantigen response or an environmental, possibly wind-borne, trigger. None has been confirmed.",
          advanced: "Genetic association studies implicate immune regulatory pathways, consistent with an abnormal host response, and oligoclonal immunoglobulin A plasma cells in affected tissue have been argued to indicate a conventional antigen entering through the airway. The fall and atypical recovery of incidence during pandemic infection-control measures has been cited in support of a respiratory trigger, but the observations are ecological.",
        },
        discriminate: "Identifying the antigen targeted by the antibody response in acute disease, and showing seroconversion to it in cases but pre-existing immunity in older controls, would distinguish a specific agent from a non-specific trigger.",
        limits: "There is no animal model that reproduces the human disease fully and no diagnostic test, so case definitions rest on clinical criteria that may group more than one condition.",
        claims: ["PAED-KD-010"],
      },
    ],
  },
  sources: [S.ng143, S.ukGuidance, S.textbook],
  claims: [
    { id: "PAED-KD-010", text: "Structure of medium arteries and wall tension; epidemiology of Kawasaki disease and hypotheses about its cause; immune activation and the pathology of the arteritis; the principal clinical features and their timing; typical laboratory findings including second-week thrombocytosis; the timing and frequency of coronary artery aneurysms with and without treatment; thrombosis and late stenosis; incomplete disease in infants; the differential diagnosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PAED-KD-001", text: "NICE NG143: do not use the duration of fever to predict serious illness, but assess any child with fever lasting 5 days or longer for Kawasaki disease; additional features include bilateral non-exudative conjunctival injection, red cracked lips, strawberry tongue or red oral mucosa, oedema and erythema of the hands and feet, polymorphous rash and cervical lymphadenopathy; infants under 1 year may have fewer features but a higher risk of coronary artery abnormalities.", source: "nice-ng143", locator: "Recommendations 1.2.14, 1.2.25, 1.2.27", review: "unreviewed" },
    { id: "PAED-KD-020", text: "Clinical diagnosis using fever of 5 days or more plus four of five principal features, with a low threshold in infants; baseline blood and urine tests and tests for differentials; ECG; echocardiography at diagnosis and at about 2 and 6 weeks; same-day senior paediatric involvement; high-dose intravenous immunoglobulin ideally within 10 days; aspirin in the acute phase then at low dose until a normal 6-week echocardiogram; postponing live vaccines after immunoglobulin; second-line immunoglobulin, corticosteroids or biological treatment for resistant or high-risk disease; long-term antiplatelet or anticoagulant treatment and cardiology follow-up for aneurysms. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
