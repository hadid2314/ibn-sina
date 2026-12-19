import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * IgA vasculitis (formerly Henoch-Schonlein purpura). Teaching draft, not clinically reviewed.
 * No UK guideline was read for this page: investigation and management are general UK teaching and flagged unchecked.
 */
export const igaVasculitis: TopicPage = {
  slug: "iga-vasculitis",
  vignette: {
    text:
      "A 6-year-old boy is brought in with a rash over his buttocks and the backs of his legs that appeared two days ago. The spots are raised, dark red and do not fade when a glass is pressed on them. He had a cold ten days ago. His ankles are sore and swollen, he has cramping tummy pain, and he is otherwise alert and playing. His platelet count is normal and a urine dipstick shows blood and a trace of protein.",
    question: "Why does a normal platelet count matter so much here, and why is the urine being tested?",
    reveal:
      "IgA vasculitis. Immune complexes containing IgA settle in small vessels of the skin, joints, gut and kidney and inflame them, so blood leaks into the skin even though platelets and clotting are normal. A non-blanching rash with a low platelet count, or in an unwell child, points instead towards leukaemia, immune thrombocytopenia or meningococcal sepsis. The kidney is the organ that decides the long-term outlook, so urine and blood pressure are checked now and repeatedly over the following months.",
  },
  summary: {
    beginner:
      "IgA vasculitis is an inflammation of the smallest blood vessels, usually in a child a week or two after a cold. It causes a raised purple rash on the legs and buttocks, sore joints and tummy pain, and sometimes blood in the urine. Most children get better on their own within weeks. The kidneys are watched for several months because a few children develop lasting kidney trouble.",
    student:
      "IgA vasculitis (IgAV, formerly Henoch-Schonlein purpura) is the commonest childhood small-vessel vasculitis, typically at 3 to 10 years and often after an upper respiratory tract infection. Features: palpable purpura over the buttocks and extensor surfaces of the legs with a normal platelet count, arthralgia or arthritis of the knees and ankles, colicky abdominal pain, and renal involvement (haematuria, proteinuria, occasionally nephritic or nephrotic syndrome). Diagnosis is clinical. Management is supportive with analgesia; corticosteroids are considered for severe abdominal pain, and nephrology referral for significant proteinuria, hypertension or impaired renal function. Urinalysis and blood pressure are followed for months. Complications include intussusception, gastrointestinal bleeding and chronic kidney disease.",
    advanced:
      "The lesion is a leucocytoclastic vasculitis with IgA1-dominant immune deposits; in the kidney the picture is mesangial IgA deposition indistinguishable on biopsy from IgA nephropathy, and the two are increasingly regarded as ends of one spectrum driven by poorly galactosylated IgA1. The simple 'benign, self-limiting' model fails in adults, in whom renal involvement is more frequent and more severe, and in the minority of children with nephrotic-range proteinuria or crescents on biopsy.",
  },
  normal: {
    beginner:
      "IgA is an antibody that guards the linings of the nose, throat and gut. Normally it does its work there and is cleared away without harming blood vessels.",
    student:
      "IgA is produced at mucosal surfaces, mostly as a dimer; circulating IgA1 is cleared by the liver. Small-vessel walls are intact, so red cells stay inside the circulation and the glomerular filter keeps red cells and protein out of the urine.",
    advanced:
      "IgA1 has a hinge region carrying O-linked glycans. Normal galactosylation of these glycans keeps the molecule from being recognised as an antigen and from self-aggregating.",
  },
  keyPoints: [
    "Palpable purpura on buttocks and legs with a normal platelet count in a well child.",
    "Four systems: skin, joints, gut, kidney.",
    "Check urine and blood pressure at presentation and for months afterwards.",
    "Severe colicky abdominal pain or bloody stools: think intussusception.",
    "An unwell child with purpura is meningococcal sepsis until proven otherwise.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Recent upper respiratory tract infection",
      why: {
        beginner: "A cold or sore throat a week or two earlier sets the immune system off.",
        student: "A mucosal infection often precedes onset; no single organism is responsible, and medicines or vaccines are occasionally implicated.",
      },
      claims: ["KID-IGAV-010"],
    },
    {
      id: "iga",
      kind: "process",
      label: "Abnormal IgA1 forms immune complexes",
      from: [{ id: "trigger", verb: "stimulates", type: "causes" }],
      why: {
        beginner: "The body makes a slightly faulty version of the IgA antibody, which clumps together in the blood.",
        student: "Galactose-deficient IgA1 is recognised by other antibodies and forms circulating immune complexes.",
      },
      claims: ["KID-IGAV-010"],
    },
    {
      id: "vasculitis",
      kind: "process",
      label: "Complexes deposit in small vessels and inflame them",
      from: [{ id: "iga", verb: "lodge in vessel walls, causing", type: "causes" }],
      predict: "The vessel wall is inflamed and leaky but the platelets are normal. What will the rash look and feel like?",
      why: {
        beginner: "The clumps stick in the walls of tiny blood vessels. The walls become inflamed and leaky.",
        student: "Complement activation and neutrophil infiltration give a leucocytoclastic vasculitis of capillaries, venules and arterioles in skin, synovium, gut and glomeruli.",
      },
      claims: ["KID-IGAV-010"],
    },
    {
      id: "purpura",
      kind: "sign",
      label: "Palpable purpura on buttocks and legs",
      from: [{ id: "vasculitis", verb: "in the skin produces", type: "causes" }],
      why: {
        beginner: "Blood leaks into the skin, so the spots do not fade under pressure. They are raised because the vessel wall itself is swollen.",
        student: "Non-blanching and palpable because of vessel-wall inflammation; distribution is dependent and over pressure areas. Platelet count and clotting are normal.",
      },
      claims: ["KID-IGAV-010"],
    },
    {
      id: "joints",
      kind: "symptom",
      label: "Painful swollen knees and ankles",
      from: [{ id: "vasculitis", verb: "around joints causes", type: "causes" }],
      why: "Periarticular oedema and synovial vasculitis give a transient, non-erosive arthritis of the large lower-limb joints.",
      claims: ["KID-IGAV-010"],
    },
    {
      id: "gut",
      kind: "symptom",
      label: "Colicky abdominal pain",
      from: [{ id: "vasculitis", verb: "in the bowel wall causes", type: "causes" }],
      why: {
        beginner: "The bowel wall becomes swollen and bruised, which causes cramps and sometimes blood in the stool.",
        student: "Submucosal oedema and haemorrhage cause colic, vomiting and occult or frank gastrointestinal bleeding.",
      },
      claims: ["KID-IGAV-010"],
    },
    {
      id: "intussusception",
      kind: "complication",
      label: "Intussusception",
      from: [{ id: "gut", verb: "swollen bowel wall acts as a lead point for", type: "risk" }],
      why: "A bruised, oedematous segment can be drawn into the next segment. In this condition it is often ileo-ileal, so ultrasound is the test of choice.",
      claims: ["KID-IGAV-010"],
    },
    {
      id: "urine",
      kind: "lab",
      label: "Haematuria and proteinuria",
      from: [{ id: "vasculitis", verb: "in the glomeruli is revealed by", type: "reveals" }],
      why: {
        beginner: "The kidney's filters are inflamed and let blood and protein through into the urine.",
        student: "Mesangial IgA deposition causes glomerulonephritis: usually microscopic haematuria with mild proteinuria, sometimes nephritic or nephrotic syndrome.",
      },
      claims: ["KID-IGAV-010"],
    },
    {
      id: "ckd",
      kind: "complication",
      label: "Persistent nephritis and chronic kidney disease",
      from: [{ id: "urine", verb: "if heavy or persistent can progress to", type: "risk" }],
      why: "Most renal involvement resolves. Heavy proteinuria, hypertension, impaired function at onset or crescents on biopsy predict lasting damage.",
      claims: ["KID-IGAV-010"],
    },
  ],
  mindMap: [
    { label: "Four systems", items: ["Skin: palpable purpura", "Joints: knees and ankles", "Gut: colic, bleeding", "Kidney: haematuria, proteinuria"] },
    { label: "Must exclude", items: ["Meningococcal sepsis", "Acute leukaemia", "Immune thrombocytopenia", "Non-accidental injury"] },
    { label: "Complications", items: ["Intussusception", "Gastrointestinal bleeding", "Nephritic or nephrotic syndrome", "Chronic kidney disease", "Orchitis"] },
    { label: "Follow-up", items: ["Urine dipstick", "Blood pressure", "Renal function if abnormal"] },
  ],
  presentation: {
    symptoms: [
      { text: "Raised purple rash over buttocks and legs", node: "purpura", presents: ["purpuric-petechial-rash", "skin-rash-acute-and-chronic"], claims: ["KID-IGAV-010"] },
      { text: "Pain and swelling of knees and ankles, sometimes a limp", node: "joints", presents: ["joint-pain-swelling-stiffness-acute-and-chronic", "limping-child"] },
      { text: "Colicky abdominal pain, vomiting, blood in the stool", node: "gut", presents: ["abdominal-pain", "bleeding-per-rectum"] },
      { text: "Visible blood in the urine (less often)", node: "urine", presents: ["haematuria"] },
      { text: "Scrotal pain and swelling in boys", node: "vasculitis", presents: ["scrotal-testicular-pain-and-or-lump-swelling"] },
    ],
    signs: [
      { text: "Palpable, non-blanching purpura sparing the trunk", node: "purpura" },
      { text: "Periarticular swelling without lasting deformity", node: "joints" },
      { text: "Raised blood pressure or oedema suggests significant renal involvement", node: "urine", presents: ["high-blood-pressure"] },
    ],
    labs: [
      { text: "Normal platelet count and clotting", node: "purpura" },
      { text: "Blood and protein on urine dipstick", node: "urine", presents: ["abnormal-urinalysis"] },
      { text: "Raised creatinine in the minority with nephritis", node: "ckd" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urine dipstick and blood pressure",
        shows: {
          beginner: "Blood or protein in the urine, or a high blood pressure, shows that the kidneys are involved.",
          student: "Screens for nephritis at presentation; repeated at every review because renal involvement can appear weeks after the rash.",
        },
        node: "urine",
        claims: ["KID-IGAV-020"],
      },
      {
        test: "Full blood count, clotting, urea and electrolytes",
        shows: "A normal platelet count and clotting screen separate vasculitic purpura from thrombocytopenia, leukaemia and coagulopathy; creatinine gives a renal baseline.",
        node: "purpura",
        claims: ["KID-IGAV-020"],
      },
    ],
    confirmatory: [
      { test: "Urine protein:creatinine ratio (early morning sample)", shows: "Quantifies proteinuria when the dipstick is positive; heavy or persistent proteinuria prompts nephrology referral.", node: "urine", claims: ["KID-IGAV-020"] },
      { test: "Abdominal ultrasound if pain is severe or there is bleeding", shows: "Looks for intussusception and bowel-wall thickening.", node: "intussusception", claims: ["KID-IGAV-020"] },
    ],
    definitive: [
      { test: "Renal biopsy (selected patients)", shows: "Mesangial IgA deposition; the proportion of crescents guides treatment. Reserved for nephrotic or nephritic presentations, impaired function or persistent significant proteinuria.", node: "ckd", claims: ["KID-IGAV-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Any unwell child with a non-blanching rash is treated as meningococcal sepsis until excluded", claims: ["KID-IGAV-001", "KID-IGAV-020"] },
      { action: "Urgent surgical review for severe abdominal pain, bilious vomiting or bloody stools", claims: ["KID-IGAV-020"] },
    ],
    firstLine: [
      { action: "Supportive care: rest, fluids and simple analgesia (paracetamol; non-steroidal anti-inflammatory drugs are avoided when there is renal involvement or gastrointestinal bleeding)", claims: ["KID-IGAV-020"] },
      { action: "Explain the usual course: most children recover within weeks, and about a third have a recurrence", claims: ["KID-IGAV-010"] },
    ],
    definitive: [
      { action: "Regular urine dipstick and blood pressure checks for at least six months, even if the first tests are normal", claims: ["KID-IGAV-020"] },
      { action: "Oral corticosteroids are considered for severe abdominal or joint pain once a surgical cause is excluded", claims: ["KID-IGAV-020"] },
    ],
    escalation: [
      { action: "Refer to paediatric nephrology for hypertension, macroscopic haematuria, significant or persistent proteinuria, or a raised creatinine; treatment may include an ACE inhibitor and immunosuppression", claims: ["KID-IGAV-020"] },
    ],
  },
  reasoning: [
    { answer: "IgA protects mucosal surfaces and is cleared without injuring vessels; small-vessel walls and the glomerular filter keep red cells in the circulation." },
    { answer: "After a mucosal infection, abnormal IgA1 forms immune complexes that deposit in small vessels and trigger inflammation." },
    { answer: "Leaky, inflamed vessels in skin, joints, gut and glomeruli give purpura, arthritis, colic and nephritis." },
    { answer: "A well child with palpable purpura on the buttocks and legs, sore ankles, abdominal pain and a normal platelet count." },
    { answer: "Meningococcal sepsis, acute leukaemia, immune thrombocytopenia, haemolytic uraemic syndrome, other vasculitides and non-accidental injury." },
    { answer: "An unwell or febrile child, a low platelet count, severe abdominal pain or bloody stools, hypertension, oedema or a rising creatinine." },
    { answer: "The illness is self-limiting, so treat symptoms, protect against the two dangerous complications (gut and kidney) and follow the urine and blood pressure." },
    { answer: "Significant proteinuria, hypertension or impaired renal function moves care to a nephrologist and may justify biopsy and immunosuppression." },
  ],
  twist: {
    change: "The same boy has a platelet count that is very low, he is pale and his spleen is palpable.",
    consequence: "The purpura is now explained by too few platelets, not by vessel inflammation. With pallor and splenomegaly this raises acute leukaemia and needs a same-day blood film and paediatric haematology review.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the rash in IgA vasculitis is palpable and non-blanching although the platelet count is normal.",
      prompt: "Where is the fault: in the blood or in the vessel wall?",
      keyPoints: ["IgA immune complexes deposit in small vessels", "Complement and neutrophils inflame the wall", "Red cells leak into the dermis, so no blanching", "Wall inflammation and oedema make the lesion raised", "Platelets and clotting are unaffected"],
      model: "IgA-containing immune complexes deposit in the walls of small dermal vessels and activate complement, drawing in neutrophils. The damaged wall lets red cells escape into the skin, so the lesion cannot blanch, and the inflammatory infiltrate and oedema make it raised. Haemostasis itself is normal, so the platelet count and clotting screen are normal.",
      rule: "Palpable purpura is a vessel-wall problem.",
    },
    q2: {
      kind: "recognition",
      stem: "A 7-year-old with purpura on her legs and sore ankles for four days develops severe intermittent abdominal pain, draws her knees up and passes a stool streaked with blood and mucus.",
      prompt: "What complication should be looked for, and how?",
      keyPoints: ["Colicky pain with drawing up of the legs", "Blood and mucus in the stool", "Bowel-wall haematoma as a lead point", "Abdominal ultrasound", "Urgent surgical review"],
      model: "Intussusception. Oedema and haemorrhage in the bowel wall act as a lead point. She needs urgent surgical review and an abdominal ultrasound.",
      answerLabel: "Intussusception",
      rule: "Purpura plus severe colic: scan the abdomen.",
    },
    q3: {
      kind: "investigation",
      stem: "A well 5-year-old has palpable purpura over the buttocks and legs and painful ankles after a cold. Temperature and observations are normal.",
      lead: "Which pair of results best supports IgA vasculitis over other causes of purpura?",
      options: [
        { text: "Normal platelet count and haematuria on dipstick", why: "Correct. Normal platelets point to a vessel-wall cause, and haematuria shows glomerular involvement." },
        { text: "Low platelet count and normal urine", why: "Suggests immune thrombocytopenia.", errorType: "discrimination" },
        { text: "Low platelet count, anaemia and blasts on the film", why: "This is acute leukaemia.", errorType: "discrimination" },
        { text: "Prolonged clotting times and low fibrinogen", why: "Disseminated intravascular coagulation, as in sepsis.", errorType: "discrimination" },
        { text: "Low platelet count, fragmented red cells and raised creatinine", why: "Haemolytic uraemic syndrome.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "The platelet count separates vasculitic purpura from thrombocytopenic purpura, and urine testing finds the organ that matters most.",
      rule: "Purpura: count the platelets, dip the urine.",
    },
    q4: {
      kind: "management",
      stem: "A 6-year-old with IgA vasculitis has mild joint pain. Blood pressure is normal and the urine dipstick shows no blood or protein.",
      lead: "What is the most appropriate plan?",
      options: [
        { text: "Simple analgesia and repeated urine and blood pressure checks over the coming months", why: "Correct. Renal involvement can appear later, so monitoring continues after the rash settles." },
        { text: "Discharge with no follow-up as the urine is normal", why: "Nephritis may develop weeks after onset.", errorType: "sequencing" },
        { text: "Start prednisolone to prevent kidney disease", why: "Steroids have not been shown to prevent nephritis.", errorType: "application" },
        { text: "Arrange a renal biopsy", why: "Reserved for significant renal involvement.", errorType: "threshold" },
        { text: "Give a platelet transfusion", why: "The platelet count is normal.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Most children need only symptom relief, but the kidney must be watched for months.",
      rule: "Normal urine today is not the end of follow-up.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 3-year-old has had a fever for 12 hours, is drowsy with cold hands and feet and has a spreading non-blanching rash on the trunk and limbs.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Meningococcal septicaemia", why: "Correct. An unwell, febrile child with rapidly spreading purpura needs immediate antibiotics and resuscitation." },
        { text: "IgA vasculitis", why: "Children with IgA vasculitis are usually well and the rash spares the trunk.", errorType: "discrimination" },
        { text: "Immune thrombocytopenia", why: "The child is typically well with petechiae and bruising.", errorType: "discrimination" },
        { text: "Viral exanthem", why: "Viral rashes usually blanch.", errorType: "reading" },
        { text: "Non-accidental injury", why: "Does not explain fever, drowsiness and poor perfusion.", errorType: "application" },
      ],
      correct: 0,
      explanation: "How unwell the child is decides the first action. Purpura with fever and poor perfusion is treated as sepsis without waiting for tests.",
      rule: "Unwell plus purpura: treat sepsis first.",
      safetyCritical: true,
    },
  },
  levels: {
    "Recent upper respiratory tract infection": { beginner: "A cold a week or two ago" },
    "Abnormal IgA1 forms immune complexes": { beginner: "A faulty antibody clumps in the blood" },
    "Complexes deposit in small vessels and inflame them": { beginner: "Tiny blood vessels become inflamed and leaky" },
    "Palpable purpura on buttocks and legs": { beginner: "Raised purple spots on the legs and bottom" },
    "Painful swollen knees and ankles": { beginner: "Sore, swollen knees and ankles" },
    "Colicky abdominal pain": { beginner: "Cramping tummy pain" },
    "Intussusception": { beginner: "The bowel can telescope into itself" },
    "Haematuria and proteinuria": { beginner: "Blood and protein in the urine" },
    "Persistent nephritis and chronic kidney disease": { beginner: "A few children get lasting kidney damage" },
  },
  enquiry: {
    opening: "The rash is what brings the child in, but the kidney decides the outcome, and the treatment that seems most obvious has not been shown to protect it.",
    questions: [
      {
        question: "If inflammation damages the kidney, why are steroids not given to every child at the start?",
        status: "debated",
        answer: {
          beginner: "Steroids can ease bad tummy and joint pain, but studies have not shown that giving them early stops kidney problems, and they have side effects. So they are kept for children who need them.",
          student: "Controlled trials of early prednisolone have not shown a reduction in later nephritis, although steroids shorten abdominal and joint symptoms. Treatment of established severe nephritis with steroids and other immunosuppressants rests on limited evidence and specialist consensus.",
          advanced: "The renal lesion may be determined by the load and glycosylation of deposited IgA1 and by complement activation in the mesangium, processes that a short early course of steroid may not alter. Evidence for treating crescentic disease is largely extrapolated from IgA nephropathy and other glomerulonephritides.",
        },
        discriminate: "Would a marker measured at presentation, such as the level of galactose-deficient IgA1, identify the children who go on to develop nephritis and who might benefit from early treatment?",
        limits: "Trials are small, most children recover whatever is done, and severe nephritis is uncommon, so studies are underpowered for the outcome that matters.",
        claims: ["KID-IGAV-010"],
      },
    ],
  },
  sources: [S.ng240, S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-IGAV-010", text: "IgA1 immune complex deposition and leucocytoclastic vasculitis; involvement of skin, joints, gut and kidney; purpura with a normal platelet count; intussusception as a complication; mesangial IgA nephritis and its relation to IgA nephropathy; usual self-limiting course with recurrence in a minority; evidence on early corticosteroids. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-IGAV-001", text: "Emergency transfer; pre-hospital IV or IM ceftriaxone or benzylpenicillin for strongly suspected meningococcal disease unless it delays transfer, and for meningitis only if transfer is significantly delayed; senior assessment; antibiotics within 1 hour of arrival after bloods and, if safe and not delaying, LP; blood tests including whole-blood PCR and HIV test; throat swab; no routine imaging before LP, imaging criteria and LP contraindications; CSF tests within 4 hours; ceftriaxone (cefotaxime if contraindicated), amoxicillin for Listeria risk, no routine aciclovir; organism-specific durations; IV ceftriaxone 5 days for meningococcal disease; dexamethasone over 3 months, continued only for pneumococcus or Hib; no routine steroids in meningococcal disease.", source: "nice-ng240", locator: "Recommendations 1.2.1 to 1.8.7", review: "unreviewed" },
    { id: "KID-IGAV-020", text: "Urinalysis and blood pressure at presentation and for at least six months; blood count, clotting and renal function to exclude other causes of purpura; ultrasound for suspected intussusception; supportive care and analgesia with caution over non-steroidal anti-inflammatory drugs; corticosteroids for severe abdominal or joint pain; criteria for nephrology referral and renal biopsy; treating an unwell child with purpura as sepsis. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
