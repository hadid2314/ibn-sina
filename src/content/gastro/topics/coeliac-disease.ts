import type { TopicPage } from "../types";

/**
 * Coeliac disease. Teaching draft, not clinically reviewed.
 * NICE NG20 recommendations were read on 2026-12-15.
 */
export const coeliacDisease: TopicPage = {
  slug: "coeliac-disease",
  vignette: {
    text:
      "A 26-year-old woman has felt tired for 6 months. She has bloating and loose, pale stools a few times a week, and keeps getting mouth ulcers. Haemoglobin 102 g/L with a low mean cell volume and low ferritin. She eats a normal diet and her periods are light.",
    question: "What single condition could explain the tiredness, the stools and the blood result together, and what first test would you request?",
    reveal:
      "Coeliac disease. Request total IgA and IgA tissue transglutaminase antibody while she is still eating gluten.",
  },
  summary: {
    beginner:
      "In coeliac disease, the immune system reacts to gluten, a protein in wheat, barley and rye. The reaction flattens the tiny finger-like folds lining the small bowel, so food and vitamins are absorbed less well.",
    student:
      "Coeliac disease is an immune-mediated enteropathy triggered by gluten in genetically susceptible people (HLA-DQ2 or DQ8). Villous atrophy, worst in the proximal small bowel, causes malabsorption. Diagnosis is serology followed by duodenal biopsy while eating gluten; treatment is a lifelong gluten-free diet.",
    advanced:
      "Most people with HLA-DQ2 or DQ8 never develop coeliac disease, so the genotype is necessary but not sufficient. Presentation ranges from classical malabsorption to isolated anaemia, raised liver enzymes or no symptoms at all, which is why NICE's testing list is broad.",
  },
  normal: {
    beginner:
      "The small bowel lining is folded into millions of tiny fingers called villi, which give it a huge surface for absorbing food.",
    student:
      "Villi lined by enterocytes absorb nutrients; their brush border carries enzymes such as lactase. Iron, folate and calcium are absorbed mainly in the duodenum and proximal jejunum. Gluten is only partly digested, leaving gliadin peptides that the healthy immune system tolerates.",
    advanced:
      "Gliadin is rich in proline and glutamine, which resist digestion. Oral tolerance normally keeps the T-cell response to these peptides quiet.",
  },
  keyPoints: [
    "Test while the person is still eating gluten: some in more than one meal every day for at least 6 weeks.",
    "First test: total IgA and IgA tissue transglutaminase. Check total IgA, because IgA deficiency gives a false negative.",
    "Biopsy by a gastrointestinal specialist confirms the diagnosis in young people and adults.",
    "Do not start a gluten-free diet until the diagnosis is confirmed.",
    "Treatment is a lifelong gluten-free diet with annual review.",
  ],
  mechanism: [
    {
      id: "gluten",
      kind: "trigger",
      label: "Gluten eaten by someone with HLA-DQ2 or DQ8",
      why: {
        beginner: "Some people inherit immune genes that make them able to react to gluten.",
        student:
          "Gluten from wheat, barley and rye leaves gliadin peptides after digestion. Almost everyone with coeliac disease carries HLA-DQ2 or DQ8, but most carriers never develop it.",
      },
      claims: ["GI-COE-012"],
    },
    {
      id: "ttg",
      kind: "process",
      label: "Tissue transglutaminase modifies gliadin",
      from: [{ id: "gluten", verb: "crosses the lining", type: "causes" }],
      why: {
        beginner: "An enzyme in the gut wall changes the gluten fragments so they stick more strongly to the immune system.",
        student:
          "Gliadin peptides cross into the lamina propria, where tissue transglutaminase deamidates them. Deamidated peptides bind HLA-DQ2 and DQ8 much more tightly.",
      },
      claims: ["GI-COE-012"],
    },
    {
      id: "tcells",
      kind: "process",
      label: "CD4 T cells recognise gliadin and activate",
      from: [{ id: "ttg", verb: "presents peptides to", type: "causes" }],
      why: "Antigen-presenting cells show deamidated gliadin on HLA-DQ2 or DQ8. Gluten-specific CD4 T cells release interferon-gamma and help B cells.",
      claims: ["GI-COE-012"],
    },
    {
      id: "antibodies",
      kind: "lab",
      label: "IgA anti-tissue transglutaminase and endomysial antibodies",
      from: [{ id: "tcells", verb: "help B cells make", type: "reveals" }],
      why: {
        beginner: "The immune system makes antibodies that a blood test can find.",
        student:
          "T-cell help drives B cells to make IgA antibodies against tissue transglutaminase (the endomysial antibody targets the same enzyme). Levels fall on a gluten-free diet, which is why testing needs gluten in the diet.",
      },
      claims: ["GI-COE-003", "GI-COE-012"],
    },
    {
      id: "iel",
      kind: "process",
      label: "Intraepithelial lymphocytes attack enterocytes",
      from: [{ id: "tcells", verb: "drive inflammation", type: "causes" }],
      why: "Cytokines and stress signals activate cytotoxic intraepithelial lymphocytes, which kill enterocytes.",
      claims: ["GI-COE-012"],
    },
    {
      id: "atrophy",
      kind: "process",
      label: "Villous atrophy: less surface to absorb",
      from: [{ id: "iel", verb: "flattens villi", type: "causes" }],
      predict: "If the absorbing surface of the duodenum shrinks, which nutrients would you expect to run short first?",
      why: {
        beginner: "The villi flatten, so there is much less surface to absorb food.",
        student:
          "Enterocyte loss outpaces renewal: villi shorten, crypts lengthen to compensate, and the brush border and its enzymes are lost. Damage is usually worst proximally.",
      },
      claims: ["GI-COE-012"],
    },
    {
      id: "stools",
      kind: "symptom",
      label: "Loose, pale, bulky stools and bloating",
      from: [{ id: "atrophy", verb: "leaves fat and sugar unabsorbed", type: "causes" }],
      why: {
        beginner: "Food that is not absorbed carries on into the bowel, making loose stools and gas.",
        student:
          "Unabsorbed fat gives pale, bulky stools (steatorrhoea). Lactase is lost with the brush border, so unabsorbed lactose draws water osmotically and is fermented to gas.",
      },
    },
    {
      id: "deficiency",
      kind: "lab",
      label: "Iron, folate or vitamin B12 deficiency",
      from: [{ id: "atrophy", verb: "reduces proximal absorption", type: "causes" }],
      why: {
        beginner: "Iron and folate are absorbed at the very start of the small bowel, which is the part most damaged.",
        student:
          "Iron and folate are absorbed mainly in the duodenum and proximal jejunum, where atrophy is worst. Unexplained iron, vitamin B12 or folate deficiency is a NICE trigger for testing.",
      },
      claims: ["GI-COE-001"],
    },
    {
      id: "weight",
      kind: "symptom",
      label: "Fatigue, weight loss, faltering growth in children",
      from: [{ id: "atrophy", verb: "reduces energy absorbed", type: "causes" }],
      why: "Less energy and protein are absorbed; anaemia adds to the fatigue.",
      claims: ["GI-COE-001"],
    },
    {
      id: "bone",
      kind: "complication",
      label: "Reduced bone mineral density",
      from: [{ id: "atrophy", verb: "reduces calcium and vitamin D uptake", type: "risk" }],
      why: "Calcium is absorbed mainly in the duodenum and vitamin D needs fat absorption. NICE lists metabolic bone disorder as a reason to consider testing.",
      claims: ["GI-COE-002", "GI-COE-012"],
    },
    {
      id: "skin",
      kind: "sign",
      label: "Itchy, blistering rash: dermatitis herpetiformis",
      from: [{ id: "tcells", verb: "can also target skin", type: "causes" }],
      uncertain: true,
      why: {
        student:
          "IgA against epidermal transglutaminase deposits in the dermal papillae, causing intensely itchy blisters on extensor surfaces such as elbows and knees. The detail of this link still needs a textbook check.",
      },
      claims: ["GI-COE-012"],
    },
  ],
  mindMap: [
    { label: "Who to test", items: ["Persistent unexplained gut symptoms", "Unexplained iron, B12 or folate deficiency", "Type 1 diabetes or autoimmune thyroid disease at diagnosis", "IBS in adults", "First-degree relatives"] },
    { label: "Mechanism", items: ["HLA-DQ2 or DQ8", "Tissue transglutaminase modifies gliadin", "T-cell activation", "Villous atrophy"] },
    { label: "Presentation", items: ["Diarrhoea and bloating", "Fatigue and anaemia", "Mouth ulcers", "Weight loss", "Dermatitis herpetiformis"] },
    { label: "Tests", items: ["Total IgA and IgA tTG", "IgA EMA if tTG weakly positive", "IgG tests if IgA deficient", "Duodenal biopsy"] },
    { label: "Management", items: ["Lifelong gluten-free diet", "Specialist dietary information", "Calcium and vitamin D if needed", "Pneumococcal immunisation", "Annual review"] },
    { label: "Complications", items: ["Osteoporosis", "Persistent anaemia", "Refractory coeliac disease", "Lymphoma (rare)"] },
    { label: "Mimics", items: ["Irritable bowel syndrome", "Lactose intolerance", "Inflammatory bowel disease", "Microscopic colitis", "Bacterial overgrowth"] },
  ],
  presentation: {
    symptoms: [
      { text: "Persistent unexplained abdominal or bowel symptoms: bloating, diarrhoea, pain", presents: ["diarrhoea", "abdominal-pain", "abdominal-distension", "bowel-habit-change"], node: "stools", claims: ["GI-COE-001"] },
      { text: "Prolonged fatigue", node: "weight", claims: ["GI-COE-001"] },
      { text: "Unexpected weight loss, or faltering growth in children", presents: ["weight-loss"], node: "weight", claims: ["GI-COE-001"] },
      { text: "Severe or persistent mouth ulcers", claims: ["GI-COE-001"] },
    ],
    signs: [
      { text: "Pallor from anaemia", node: "deficiency" },
      { text: "Itchy blistering rash on elbows, knees or buttocks", node: "skin" },
    ],
    labs: [
      { text: "Unexplained iron, vitamin B12 or folate deficiency", node: "deficiency", claims: ["GI-COE-001"] },
      { text: "Persistently raised liver enzymes with no known cause", claims: ["GI-COE-002"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Total IgA and IgA tissue transglutaminase (tTG) antibody, while eating gluten",
        shows: {
          beginner: "A blood test for the antibodies made in coeliac disease, plus a check that the body makes enough IgA for the test to work.",
          student:
            "The first-choice test. Total IgA is measured because IgA deficiency (below 0.07 g/L) makes an IgA test falsely negative. Gluten in more than one meal every day for at least 6 weeks beforehand.",
        },
        node: "antibodies",
        claims: ["GI-COE-003", "GI-COE-004", "GI-COE-005"],
      },
      {
        test: "Full blood count, ferritin, folate, vitamin B12",
        shows: "Looks for the deficiencies that malabsorption causes.",
        node: "deficiency",
      },
    ],
    confirmatory: [
      {
        test: "IgA endomysial antibody (EMA) if IgA tTG is weakly positive",
        shows: "In young people and adults, a weakly positive tTG with a positive EMA counts as a positive serological result.",
        node: "antibodies",
        claims: ["GI-COE-003", "GI-COE-006"],
      },
      {
        test: "IgG EMA, IgG deamidated gliadin peptide or IgG tTG if IgA deficient",
        shows: "Any one positive IgG antibody gives a positive serological result when IgA is deficient.",
        claims: ["GI-COE-003", "GI-COE-006"],
      },
    ],
    definitive: [
      {
        test: "Endoscopic duodenal biopsy by a gastrointestinal specialist",
        shows: {
          student: "Confirms or excludes coeliac disease in young people and adults with positive serology. Expect villous atrophy, crypt hyperplasia and more intraepithelial lymphocytes.",
        },
        node: "atrophy",
        claims: ["GI-COE-006", "GI-COE-012"],
      },
      {
        test: "HLA-DQ2 and DQ8 typing: specialist settings only",
        shows: "Not for initial diagnosis outside specialist care. Mainly useful because a negative result makes coeliac disease very unlikely.",
        claims: ["GI-COE-007", "GI-COE-012"],
      },
    ],
  },
  management: {
    immediate: [
      { action: "Keep eating gluten until a specialist has confirmed the diagnosis, even if serology is positive", claims: ["GI-COE-005"] },
      { action: "Refer young people and adults with positive serology to a gastrointestinal specialist for biopsy", claims: ["GI-COE-006"] },
      { action: "Replace iron, folate or vitamin B12 as the blood results require" },
    ],
    firstLine: [
      {
        action: "Lifelong gluten-free diet, explained by a healthcare professional with specialist knowledge",
        detail: "Food labelling, cross-contamination, eating out and travel, and support groups.",
        claims: ["GI-COE-008"],
      },
      { action: "Gluten-free oats can be included at any stage, with advice based on response", claims: ["GI-COE-011"] },
      { action: "Calcium or vitamin D supplements if dietary intake is insufficient", claims: ["GI-COE-011"] },
      { action: "Explain that pneumococcal immunisation is recommended", claims: ["GI-COE-008"] },
    ],
    definitive: [
      { action: "Annual review: weight and height, symptoms, diet adherence, need for dietetic advice", claims: ["GI-COE-009"] },
      { action: "If concerns arise at review: assess the need for a DEXA scan, blood tests or specialist referral", claims: ["GI-COE-009"] },
    ],
    escalation: [
      {
        action: "Persistent symptoms on the diet: review the original diagnosis, refer to a dietitian to look for gluten exposure, and look for coexisting conditions",
        detail: "For example irritable bowel syndrome, lactose intolerance, bacterial overgrowth, microscopic colitis or inflammatory colitis.",
        claims: ["GI-COE-010"],
      },
      { action: "Refractory coeliac disease: refer to a specialist centre; consider prednisolone in adults while waiting", claims: ["GI-COE-010"] },
      { action: "Titres still high after 12 months, or persistent symptoms, with gluten excluded: consider repeat biopsy", claims: ["GI-COE-009"] },
    ],
  },
  reasoning: [
    { answer: "Villi give the small bowel a huge absorbing surface, and the immune system tolerates gluten." },
    { answer: "In people with HLA-DQ2 or DQ8, modified gliadin activates T cells and the villi are destroyed." },
    { answer: "Less surface means fat, sugars, iron and folate are lost: steatorrhoea, bloating, anaemia, fatigue and weight loss." },
    { answer: "Positive IgA tTG with normal total IgA, iron or folate deficiency, and villous atrophy on duodenal biopsy." },
    { answer: "Irritable bowel syndrome, lactose intolerance, inflammatory bowel disease and microscopic colitis can look similar." },
    { answer: "Iron deficiency or a positive tTG points to coeliac disease. A gluten-free diet started before testing can make serology falsely reassuring." },
    { answer: "Request total IgA and IgA tTG while the person is eating gluten." },
    { answer: "Starting a gluten-free diet first spoils the tests. HLA typing in primary care is not recommended. A weakly positive tTG is not a negative result." },
  ],
  twist: {
    change: "Same story, but total IgA is 0.03 g/L.",
    consequence:
      "She is IgA deficient, so a negative IgA tTG means nothing. Use an IgG-based test (IgG EMA, IgG deamidated gliadin peptide or IgG tTG).",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why coeliac disease can cause iron deficiency even when someone eats plenty of iron.",
      prompt: "Follow the chain from gluten to the blood test.",
      keyPoints: [
        "Gluten triggers an immune response in genetically susceptible people",
        "T cells and intraepithelial lymphocytes damage the villi",
        "Villous atrophy is worst in the proximal small bowel",
        "Iron is absorbed mainly in the duodenum",
        "Less absorbing surface means less iron absorbed despite enough intake",
      ],
      model:
        "In someone with HLA-DQ2 or DQ8, modified gliadin peptides activate T cells, which drive intraepithelial lymphocytes to destroy enterocytes. The villi flatten, most of all in the duodenum and proximal jejunum, which is where iron is absorbed. With less absorbing surface, less iron reaches the blood however much is eaten.",
      rule: "Iron deficiency without blood loss: think of where iron is absorbed, and test for coeliac disease.",
    },
    q2: {
      kind: "recognition",
      stem:
        "A 34-year-old man has an intensely itchy rash of small blisters on both elbows and knees. He has had loose stools for months. His folate is low.",
      prompt: "What is the most likely underlying diagnosis?",
      keyPoints: ["Coeliac disease", "The rash is dermatitis herpetiformis", "Low folate fits proximal malabsorption"],
      model:
        "Coeliac disease, with dermatitis herpetiformis as its skin manifestation. Low folate fits proximal small-bowel malabsorption.",
      answerLabel: "Coeliac disease with dermatitis herpetiformis",
      rule: "Itchy blisters on extensor surfaces with gut symptoms: think coeliac disease.",
    },
    q3: {
      kind: "investigation",
      stem:
        "A 28-year-old woman with symptoms of irritable bowel syndrome eats a normal diet. Total IgA is normal. IgA tissue transglutaminase antibody is weakly positive.",
      lead: "What is the most appropriate next test?",
      options: [
        { text: "IgA endomysial antibody", why: "Correct. NICE recommends IgA EMA when IgA tTG is weakly positive." },
        { text: "IgG tissue transglutaminase antibody", why: "IgG tests are for people with IgA deficiency. Her total IgA is normal.", errorType: "discrimination" },
        { text: "HLA-DQ2 and DQ8 typing", why: "Not recommended for initial diagnosis outside specialist settings.", errorType: "knowledge" },
        { text: "Start a gluten-free diet and repeat tTG in 3 months", why: "A gluten-free diet before confirmation spoils the diagnostic tests.", errorType: "sequencing" },
        { text: "No further test: weakly positive is negative", why: "A weakly positive result is not negative; it needs EMA to clarify.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A weakly positive IgA tTG with a positive IgA EMA counts as positive serology, leading to referral for biopsy.",
      rule: "Weakly positive tTG: add EMA. IgA deficient: switch to IgG tests.",
    },
    q4: {
      kind: "management",
      stem:
        "A 22-year-old woman stopped eating gluten 2 months ago because she felt better without it. She now wants to know whether she has coeliac disease and is willing to eat gluten again.",
      lead: "What is the most appropriate advice?",
      options: [
        { text: "Eat some gluten in more than one meal every day for at least 6 weeks, then test", why: "Correct. Testing is accurate only on a gluten-containing diet." },
        { text: "Test now on her current diet", why: "Antibodies fall without gluten, so the test may be falsely negative.", errorType: "mechanism" },
        { text: "Diagnose coeliac disease because she improved without gluten", why: "Feeling better without gluten does not establish coeliac disease.", errorType: "application" },
        { text: "Request HLA typing in primary care", why: "Not recommended for initial diagnosis outside specialist settings.", errorType: "knowledge" },
        { text: "Arrange endoscopy now without changing her diet", why: "Biopsy on a gluten-free diet may miss the changes.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation:
        "Serology and biopsy both depend on ongoing gluten exposure. NICE advises gluten in more than one meal every day for at least 6 weeks. If she were unwilling, the advice would change to specialist referral with an explanation that diagnosis may be hard to confirm.",
      rule: "No gluten, no valid test.",
    },
    q5: {
      kind: "discrimination",
      stem:
        "A 40-year-old man has chronic diarrhoea and iron deficiency. IgA tissue transglutaminase antibody is negative. Total IgA is 0.03 g/L.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "An IgG-based test such as IgG tTG, IgG EMA or IgG deamidated gliadin peptide", why: "Correct. With IgA deficiency, IgA tests are unreliable and IgG tests are used." },
        { text: "Reassure: coeliac disease is excluded", why: "IgA deficiency makes a negative IgA test meaningless.", errorType: "reading" },
        { text: "Repeat IgA tTG in 6 weeks", why: "Repeating an IgA test cannot work when he makes too little IgA.", errorType: "mechanism" },
        { text: "Start a gluten-free diet as a trial", why: "Treating before diagnosis spoils later tests.", errorType: "sequencing" },
        { text: "Diagnose irritable bowel syndrome", why: "Iron deficiency is not explained by IBS and needs investigation.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "IgA deficiency is more common in coeliac disease, and it makes IgA-based tests falsely negative. NICE defines IgA deficiency as total IgA below 0.07 g/L.",
      rule: "Always read the total IgA before believing a negative tTG.",
      safetyCritical: true,
    },
  },
  advanced: [
    {
      title: "Who NICE says to offer testing",
      body:
        "Offer: persistent unexplained abdominal or gastrointestinal symptoms, faltering growth, prolonged fatigue, unexpected weight loss, severe or persistent mouth ulcers, unexplained iron, B12 or folate deficiency, type 1 diabetes or autoimmune thyroid disease at diagnosis, irritable bowel syndrome in adults, and first-degree relatives. Consider: metabolic bone disorder, unexplained neurological symptoms, unexplained subfertility or recurrent miscarriage, persistently raised liver enzymes, dental enamel defects, Down syndrome and Turner syndrome.",
      claims: ["GI-COE-001", "GI-COE-002"],
    },
    {
      title: "Children are different",
      body:
        "For children, laboratories still use total IgA and IgA tTG first, but referral is to a paediatric gastroenterologist, and further investigation may include EMA, HLA typing or biopsy. Do not test infants before gluten is introduced.",
      claims: ["GI-COE-003", "GI-COE-006"],
    },
  ],
  sources: [
    {
      id: "nice-ng20",
      title: "Coeliac disease: recognition, assessment and management (NG20)",
      issuer: "National Institute for Health and Care Excellence (NICE)",
      url: "https://www.nice.org.uk/guidance/ng20/chapter/Recommendations",
      version: "Published 2 September 2015",
      checked: "2026-12-15",
      status: "read",
      note: "Recommendations chapter read in full. The page shows no last-updated date.",
    },
    {
      id: "physiology-text",
      title: "Immunology and pathology textbook (edition to be chosen by the editor)",
      issuer: "To be confirmed",
      url: "",
      status: "textbook-verification-pending",
      note: "Immune mechanism, biopsy findings, dermatitis herpetiformis and HLA predictive value are standard teaching, not yet checked against a named source.",
    },
  ],
  claims: [
    { id: "GI-COE-001", text: "Offer serological testing to people with persistent unexplained GI symptoms, faltering growth, prolonged fatigue, unexpected weight loss, mouth ulcers, unexplained iron/B12/folate deficiency, type 1 diabetes or autoimmune thyroid disease at diagnosis, IBS in adults, first-degree relatives.", source: "nice-ng20", locator: "Recommendation 1.1.1", review: "unreviewed" },
    { id: "GI-COE-002", text: "Consider testing in metabolic bone disorder, unexplained neurological symptoms, subfertility or recurrent miscarriage, raised liver enzymes, dental enamel defects, Down syndrome, Turner syndrome.", source: "nice-ng20", locator: "Recommendation 1.1.2", review: "unreviewed" },
    { id: "GI-COE-003", text: "Young people and adults: total IgA and IgA tTG first; IgA EMA if tTG weakly positive; consider IgG EMA, IgG DGP or IgG tTG if IgA deficient. Children: total IgA and IgA tTG first.", source: "nice-ng20", locator: "Recommendations 1.2.2 and 1.2.3", review: "unreviewed" },
    { id: "GI-COE-004", text: "IgA deficiency is total IgA below 0.07 g/L.", source: "nice-ng20", locator: "Terms used in this guideline", review: "unreviewed" },
    { id: "GI-COE-005", text: "Tests are accurate only on a gluten-containing diet; do not start a gluten-free diet until a specialist confirms the diagnosis; eat gluten in more than 1 meal every day for at least 6 weeks before testing.", source: "nice-ng20", locator: "Recommendations 1.1.3 to 1.1.5", review: "unreviewed" },
    { id: "GI-COE-006", text: "Refer young people and adults with positive serology to a GI specialist for endoscopic biopsy. Positive: unambiguously positive IgA tTG, or weakly positive tTG with positive EMA, or any IgG antibody if IgA deficient. Children go to a paediatric gastroenterologist.", source: "nice-ng20", locator: "Recommendations 1.3.1 and 1.3.2", review: "unreviewed" },
    { id: "GI-COE-007", text: "Do not use HLA-DQ2/DQ8 testing in initial diagnosis in non-specialist settings; only consider it in specialist settings.", source: "nice-ng20", locator: "Recommendations 1.2.5 and 1.2.6", review: "unreviewed" },
    { id: "GI-COE-008", text: "Specialist information about the gluten-free diet; immunisation against pneumococcus is recommended (Green Book).", source: "nice-ng20", locator: "Recommendations 1.6.3 and 1.6.5", review: "unreviewed" },
    { id: "GI-COE-009", text: "Annual review; assess DEXA, blood tests, complications and referral if concerns; consider biopsy if titres persistently high after 12 months or persistent symptoms with gluten excluded.", source: "nice-ng20", locator: "Recommendations 1.4.1, 1.4.3 and 1.4.4", review: "unreviewed" },
    { id: "GI-COE-010", text: "Persistent symptoms: review diagnosis, dietitian for gluten exposure, look for coexisting conditions; refractory disease to a specialist centre; consider prednisolone in adults while waiting.", source: "nice-ng20", locator: "Recommendations 1.5.1 to 1.5.4", review: "unreviewed" },
    { id: "GI-COE-011", text: "Gluten-free oats may be included; calcium or vitamin D supplements if intake insufficient.", source: "nice-ng20", locator: "Recommendations 1.7.2 and 1.7.3", review: "unreviewed" },
    { id: "GI-COE-012", text: "Mechanism: HLA-DQ2/DQ8, tTG deamidation, T-cell activation, intraepithelial lymphocytes, proximal villous atrophy, biopsy features, dermatitis herpetiformis, HLA negative predictive value.", source: "physiology-text", review: "unreviewed" },
  ],
};
