import type { Enquiry, LevelOverlay } from "../../types";

/** Beginner and Advanced wording for coeliac disease, keyed by the Student wording. Teaching draft, unreviewed. */
export const levels: LevelOverlay = {
  // Mechanism
  "Gluten eaten by someone with HLA-DQ2 or DQ8": { beginner: "Someone with certain genes eats gluten" },
  "Tissue transglutaminase modifies gliadin": { beginner: "A body enzyme changes part of the gluten" },
  "CD4 T cells recognise gliadin and activate": { beginner: "The immune system mistakes gluten for a threat" },
  "IgA anti-tissue transglutaminase and endomysial antibodies": { beginner: "Antibodies appear in the blood (the blood test)" },
  "Intraepithelial lymphocytes attack enterocytes": { beginner: "Immune cells damage the gut lining" },
  "Villous atrophy: less surface to absorb": { beginner: "The tiny finger-like folds of the gut flatten" },
  "Loose, pale, bulky stools and bloating": { beginner: "Loose, pale poo and a bloated tummy" },
  "Iron, folate or vitamin B12 deficiency": { beginner: "Low iron or vitamins" },
  "Fatigue, weight loss, faltering growth in children": { beginner: "Tiredness, weight loss, children not growing well" },
  "Reduced bone mineral density": { beginner: "Weaker bones" },
  "Itchy, blistering rash: dermatitis herpetiformis": { beginner: "An itchy, blistering skin rash" },
  "Gluten from wheat, barley and rye leaves gliadin peptides after digestion. Almost everyone with coeliac disease carries HLA-DQ2 or DQ8, but most carriers never develop it.": {
    advanced:
      "Gliadin is rich in proline and glutamine, which makes some peptides (such as a 33-amino-acid fragment of alpha-gliadin) resistant to gastric, pancreatic and brush-border proteases. HLA-DQ2 or DQ8 is necessary but far from sufficient: about a third of people carry it, while roughly 1 in 100 develop coeliac disease.",
  },
  "Gliadin peptides cross into the lamina propria, where tissue transglutaminase deamidates them. Deamidated peptides bind HLA-DQ2 and DQ8 much more tightly.": {
    advanced:
      "Deamidation converts selected glutamine residues to glutamate, adding negative charges that fit the positively charged binding pockets of HLA-DQ2 and DQ8. The same enzyme also cross-links with gliadin, which may explain why B cells make antibodies against the body's own enzyme.",
  },
  "Antigen-presenting cells show deamidated gliadin on HLA-DQ2 or DQ8. Gluten-specific CD4 T cells release interferon-gamma and help B cells.": {
    beginner: "Immune cells show the changed gluten to other immune cells, which switch on and cause inflammation.",
    advanced:
      "Gluten-specific CD4 T cells are found only in people with coeliac disease and persist for years on a gluten-free diet, which helps explain rapid relapse on re-exposure. Interferon-gamma drives the inflammation; T-cell help drives the antibody response.",
  },
  "T-cell help drives B cells to make IgA antibodies against tissue transglutaminase (the endomysial antibody targets the same enzyme). Levels fall on a gluten-free diet, which is why testing needs gluten in the diet.": {
    advanced:
      "The antibodies are excellent markers but are not thought to be the main cause of villous damage. Their level reflects ongoing gluten exposure, which is why falling titres are used to monitor adherence.",
  },
  "Cytokines and stress signals activate cytotoxic intraepithelial lymphocytes, which kill enterocytes.": {
    beginner: "Immune cells in the gut lining attack and kill the lining cells.",
    advanced:
      "Interleukin-15 from stressed epithelium licenses intraepithelial lymphocytes to kill enterocytes through NKG2D and related receptors. Expansion of abnormal intraepithelial lymphocytes is the hallmark of refractory coeliac disease type 2.",
  },
  "Enterocyte loss outpaces renewal: villi shorten, crypts lengthen to compensate, and the brush border and its enzymes are lost. Damage is usually worst proximally.": {
    advanced:
      "Histology is graded with the Marsh-Oberhuber classification: raised intraepithelial lymphocytes (type 1), then crypt hyperplasia (type 2), then partial to total villous atrophy (type 3). Patchy disease is why several duodenal biopsies, including the bulb, are taken.",
  },
  "Unabsorbed fat gives pale, bulky stools (steatorrhoea). Lactase is lost with the brush border, so unabsorbed lactose draws water osmotically and is fermented to gas.": {
    advanced:
      "Diarrhoea is partly osmotic and partly secretory from crypt hyperplasia. Distal small bowel can compensate when damage is proximal, which is why many people have few gut symptoms and present with deficiency alone.",
  },
  "Iron and folate are absorbed mainly in the duodenum and proximal jejunum, where atrophy is worst. Unexplained iron, vitamin B12 or folate deficiency is a NICE trigger for testing.": {
    advanced:
      "Iron deficiency can be the only feature. Vitamin B12 is absorbed in the terminal ileum, so deficiency is less common and suggests more extensive disease or another cause.",
  },
  "Less energy and protein are absorbed; anaemia adds to the fatigue.": {
    beginner: "Less food is absorbed, so people feel tired and lose weight.",
    advanced: "Fatigue in coeliac disease is multifactorial: anaemia, micronutrient deficiency and chronic inflammation all contribute, and fatigue can persist after mucosal healing.",
  },
  "Calcium is absorbed mainly in the duodenum and vitamin D needs fat absorption. NICE lists metabolic bone disorder as a reason to consider testing.": {
    beginner: "Calcium and vitamin D are absorbed less well, so bones weaken.",
    advanced: "Low calcium and vitamin D raise parathyroid hormone, increasing bone turnover. Bone density often improves on a gluten-free diet, particularly in younger people.",
  },
  "IgA against epidermal transglutaminase deposits in the dermal papillae, causing intensely itchy blisters on extensor surfaces such as elbows and knees. The detail of this link still needs a textbook check.": {
    beginner: "Antibodies settle in the skin and cause very itchy blisters on the elbows and knees.",
  },

  // Mind map
  "Persistent unexplained gut symptoms": { beginner: "Ongoing tummy symptoms with no clear cause" },
  "Unexplained iron, B12 or folate deficiency": { beginner: "Low iron or vitamins without a reason" },
  "Type 1 diabetes or autoimmune thyroid disease at diagnosis": { beginner: "Type 1 diabetes or thyroid disease" },
  "IBS in adults": { beginner: "Adults told they have irritable bowel" },
  "First-degree relatives": { beginner: "Parents, brothers, sisters or children of someone with coeliac disease" },
  "HLA-DQ2 or DQ8": { beginner: "Certain genes", advanced: "HLA-DQ2.5, DQ8 (necessary, not sufficient)" },
  "T-cell activation": { beginner: "Immune reaction", advanced: "Gluten-specific CD4 T cells, IFN-gamma, IL-15" },
  "Villous atrophy": { beginner: "Flattened gut lining", advanced: "Marsh 3: villous atrophy with crypt hyperplasia" },
  "Diarrhoea and bloating": { beginner: "Loose poo and bloating" },
  "Fatigue and anaemia": { beginner: "Tiredness and low blood count" },
  "Mouth ulcers": { beginner: "Mouth ulcers" },
  "Weight loss": { beginner: "Losing weight" },
  "Dermatitis herpetiformis": { beginner: "Itchy blistering rash", advanced: "Dermatitis herpetiformis (granular IgA in dermal papillae)" },
  "Total IgA and IgA tTG": { beginner: "First blood test", advanced: "Total IgA plus IgA tTG on a gluten-containing diet" },
  "IgA EMA if tTG weakly positive": { beginner: "A second blood test if unclear" },
  "IgG tests if IgA deficient": { beginner: "Different blood tests if IgA is low" },
  "Duodenal biopsy": { beginner: "A small sample of gut lining", advanced: "Duodenal biopsies including the bulb" },
  "Lifelong gluten-free diet": { beginner: "No gluten, for life" },
  "Specialist dietary information": { beginner: "Help from a dietitian" },
  "Calcium and vitamin D if needed": { beginner: "Calcium and vitamin D if needed" },
  "Pneumococcal immunisation": { beginner: "A vaccine against chest infections", advanced: "Pneumococcal vaccine (functional hyposplenism)" },
  "Annual review": { beginner: "A check-up every year" },
  Osteoporosis: { beginner: "Weak bones" },
  "Persistent anaemia": { beginner: "Low blood count that does not improve" },
  "Refractory coeliac disease": { beginner: "Damage that continues despite the diet", advanced: "Refractory coeliac disease type 1 and 2" },
  "Lymphoma (rare)": { beginner: "A rare cancer of immune cells", advanced: "Enteropathy-associated T-cell lymphoma (rare; linked to type 2 refractory disease)" },
  "Irritable bowel syndrome": { beginner: "Irritable bowel" },
  "Lactose intolerance": { beginner: "Trouble digesting milk sugar" },
  "Inflammatory bowel disease": { beginner: "Crohn's disease or colitis" },
  "Microscopic colitis": { beginner: "Inflammation seen only under a microscope" },
  "Bacterial overgrowth": { beginner: "Too many bacteria in the small bowel", advanced: "Small intestinal bacterial overgrowth" },

  // Key points
  "Test while the person is still eating gluten: some in more than one meal every day for at least 6 weeks.": {
    beginner: "Keep eating gluten before the test, or the test can miss it.",
  },
  "First test: total IgA and IgA tissue transglutaminase. Check total IgA, because IgA deficiency gives a false negative.": {
    beginner: "The first test is a blood test for antibodies.",
    advanced: "IgA deficiency is more common in coeliac disease than in the general population; if total IgA is low, use IgG-based tests.",
  },
  "Biopsy by a gastrointestinal specialist confirms the diagnosis in young people and adults.": { beginner: "A small sample of gut lining confirms it." },
  "Do not start a gluten-free diet until the diagnosis is confirmed.": { beginner: "Do not stop gluten until the tests are done." },
  "Treatment is a lifelong gluten-free diet with annual review.": { beginner: "The treatment is no gluten, for life, with a yearly check." },

  // Presentation
  "Persistent unexplained abdominal or bowel symptoms: bloating, diarrhoea, pain": { beginner: "Ongoing tummy trouble: bloating, loose poo, pain" },
  "Prolonged fatigue": { beginner: "Feeling tired for a long time" },
  "Unexpected weight loss, or faltering growth in children": { beginner: "Losing weight, or children not growing well" },
  "Severe or persistent mouth ulcers": { beginner: "Bad or frequent mouth ulcers" },
  "Pallor from anaemia": { beginner: "Looking pale from a low blood count" },
  "Itchy blistering rash on elbows, knees or buttocks": { beginner: "Itchy blisters on elbows, knees or bottom", advanced: "Dermatitis herpetiformis: grouped vesicles on extensor surfaces; diagnosed by skin biopsy" },
  "Unexplained iron, vitamin B12 or folate deficiency": { beginner: "Low iron or vitamins without a reason" },
  "Persistently raised liver enzymes with no known cause": { beginner: "Liver blood tests that stay high", advanced: "Unexplained transaminase rise; often normalises on a gluten-free diet" },

  // Investigations
  "Total IgA and IgA tissue transglutaminase (tTG) antibody, while eating gluten": { beginner: "Blood test for coeliac antibodies, while still eating gluten" },
  "The first-choice test. Total IgA is measured because IgA deficiency (below 0.07 g/L) makes an IgA test falsely negative. Gluten in more than one meal every day for at least 6 weeks beforehand.": {
    beginner: "The first test. It only works if the person is eating gluten.",
    advanced:
      "IgA tTG has high sensitivity and specificity in people eating gluten. Titres correlate loosely with the degree of atrophy. False negatives come from IgA deficiency, a reduced-gluten diet and immunosuppression; young children may need additional tests.",
  },
  "Full blood count, ferritin, folate, vitamin B12": { beginner: "Blood count and iron and vitamin levels" },
  "Looks for the deficiencies that malabsorption causes.": { beginner: "Shows whether the body is short of iron or vitamins." },
  "IgA endomysial antibody (EMA) if IgA tTG is weakly positive": { beginner: "A second antibody test if the first is borderline" },
  "In young people and adults, a weakly positive tTG with a positive EMA counts as a positive serological result.": {
    advanced: "EMA is highly specific but observer-dependent (immunofluorescence). It confirms that a borderline tTG is meaningful.",
  },
  "IgG EMA, IgG deamidated gliadin peptide or IgG tTG if IgA deficient": { beginner: "Different antibody tests if the body makes little IgA" },
  "Any one positive IgG antibody gives a positive serological result when IgA is deficient.": { beginner: "A positive result here also counts." },
  "Endoscopic duodenal biopsy by a gastrointestinal specialist": { beginner: "A camera test to take a small sample of gut lining" },
  "Confirms or excludes coeliac disease in young people and adults with positive serology. Expect villous atrophy, crypt hyperplasia and more intraepithelial lymphocytes.": {
    beginner: "Shows whether the gut lining has flattened.",
    advanced:
      "Take several biopsies including the duodenal bulb because disease is patchy. Raised intraepithelial lymphocytes alone (Marsh 1) are non-specific: NSAIDs, infection and H. pylori can cause them.",
  },
  "HLA-DQ2 and DQ8 typing: specialist settings only": { beginner: "Gene test: specialists only" },
  "Not for initial diagnosis outside specialist care. Mainly useful because a negative result makes coeliac disease very unlikely.": {
    beginner: "Useful mainly to rule coeliac disease out.",
    advanced: "High negative predictive value, very low positive predictive value: about a third of the population carry DQ2 or DQ8.",
  },

  // Management
  "Keep eating gluten until a specialist has confirmed the diagnosis, even if serology is positive": { beginner: "Keep eating gluten until the diagnosis is confirmed" },
  "Refer young people and adults with positive serology to a gastrointestinal specialist for biopsy": { beginner: "A positive blood test leads to a specialist for a biopsy" },
  "Replace iron, folate or vitamin B12 as the blood results require": { beginner: "Replace any missing iron or vitamins" },
  "Lifelong gluten-free diet, explained by a healthcare professional with specialist knowledge": { beginner: "No gluten, for life, with expert help" },
  "Food labelling, cross-contamination, eating out and travel, and support groups.": {
    beginner: "How to read labels, avoid hidden gluten and eat out safely.",
    advanced: "Mucosal healing can take months to years in adults; persistent exposure is the commonest cause of ongoing symptoms. A trace-gluten threshold (for example the 20 ppm labelling standard) frames what 'gluten-free' means.",
  },
  "Gluten-free oats can be included at any stage, with advice based on response": { beginner: "Gluten-free oats are usually fine" },
  "Calcium or vitamin D supplements if dietary intake is insufficient": { beginner: "Calcium or vitamin D if the diet is short" },
  "Explain that pneumococcal immunisation is recommended": { beginner: "Offer a vaccine against chest infections" },
  "Annual review: weight and height, symptoms, diet adherence, need for dietetic advice": { beginner: "A yearly check of weight, symptoms and diet" },
  "If concerns arise at review: assess the need for a DEXA scan, blood tests or specialist referral": { beginner: "If worried at review: bone scan, blood tests or a specialist" },
  "Persistent symptoms on the diet: review the original diagnosis, refer to a dietitian to look for gluten exposure, and look for coexisting conditions": {
    beginner: "Still unwell on the diet: check the diagnosis, look for hidden gluten and other causes",
  },
  "For example irritable bowel syndrome, lactose intolerance, bacterial overgrowth, microscopic colitis or inflammatory colitis.": {
    beginner: "For example irritable bowel or trouble with milk sugar.",
  },
  "Refractory coeliac disease: refer to a specialist centre; consider prednisolone in adults while waiting": { beginner: "Damage despite a strict diet: specialist centre" },
  "Titres still high after 12 months, or persistent symptoms, with gluten excluded: consider repeat biopsy": { beginner: "Blood test still high after a year: consider another biopsy" },

  // Reasoning
  "Villi give the small bowel a huge absorbing surface, and the immune system tolerates gluten.": {
    beginner: "Tiny folds give the gut a huge surface to absorb food, and the immune system ignores gluten.",
    advanced:
      "Villi and microvilli amplify the absorptive surface many hundredfold; oral tolerance to dietary proteins is maintained by regulatory T cells and an intact epithelial barrier.",
  },
  "In people with HLA-DQ2 or DQ8, modified gliadin activates T cells and the villi are destroyed.": {
    beginner: "In people with certain genes, gluten sets off an immune reaction that flattens the gut lining.",
  },
  "Less surface means fat, sugars, iron and folate are lost: steatorrhoea, bloating, anaemia, fatigue and weight loss.": {
    beginner: "A flatter gut absorbs less, so people get loose poo, bloating, tiredness and weight loss.",
  },
  "Positive IgA tTG with normal total IgA, iron or folate deficiency, and villous atrophy on duodenal biopsy.": {
    beginner: "A positive antibody blood test, low iron, and a flattened lining on biopsy.",
  },
  "Irritable bowel syndrome, lactose intolerance, inflammatory bowel disease and microscopic colitis can look similar.": {
    beginner: "Irritable bowel and trouble with milk can look similar.",
  },
  "Iron deficiency or a positive tTG points to coeliac disease. A gluten-free diet started before testing can make serology falsely reassuring.": {
    beginner: "Low iron or a positive blood test points to coeliac disease. Stopping gluten early can hide it.",
  },
  "Request total IgA and IgA tTG while the person is eating gluten.": {
    beginner: "Do the antibody blood test while they still eat gluten.",
    advanced: "Serology on a gluten-containing diet; specialist biopsy if positive; replace deficiencies; dietitian-led gluten-free diet; screen bone health and offer pneumococcal vaccination; annual review.",
  },
  "Starting a gluten-free diet first spoils the tests. HLA typing in primary care is not recommended. A weakly positive tTG is not a negative result.": {
    beginner: "Stopping gluten first spoils the test, and the gene test is not the first test.",
  },
};

export const enquiry: Enquiry = {
  opening: "Coeliac disease is one of the few autoimmune conditions where we know the trigger. That makes it a good place to ask what else is needed.",
  questions: [
    {
      question: "About a third of people carry HLA-DQ2 or DQ8, and most eat gluten every day. Why do only about 1 in 100 develop coeliac disease?",
      status: "unknown",
      answer: {
        beginner: "Nobody knows for sure. Genes and gluten are needed, but something else seems to set it off.",
        student:
          "The genes and gluten are necessary but not sufficient. Proposed extra factors include other genes, gut infections, the gut microbiome and the age and amount of gluten introduced in infancy.",
        advanced:
          "Many non-HLA risk variants each add a little. Viral infections (for example reovirus in animal models) have been proposed to break tolerance. Trials of the timing of gluten introduction in infancy did not prevent coeliac disease, which argues against a simple timing explanation.",
      },
      discriminate: "Follow genetically at-risk babies from birth and compare infections and microbiome changes in those who do and do not develop antibodies.",
      limits: "Studies of at-risk children are long and slow, and many triggers may act together.",
    },
    {
      question: "If the antibodies target the body's own enzyme, are they what damages the gut?",
      status: "emerging",
      answer: {
        beginner: "Probably not. The antibodies are a useful sign of the disease, but immune cells seem to do most of the damage.",
        student:
          "The antibodies are excellent markers of ongoing gluten exposure, but villous damage is thought to come mainly from T cells and cytotoxic intraepithelial lymphocytes.",
        advanced:
          "Antibody-negative coeliac disease exists, and damage tracks T-cell and intraepithelial lymphocyte activity better than antibody titre. The antibodies may still contribute, for example through effects on the epithelium, but this is not settled.",
      },
    },
    {
      question: "Why does a gluten-free diet before testing make the blood test falsely reassuring?",
      status: "established",
      answer: {
        beginner: "The antibodies are made only while gluten is being eaten. Without gluten they fade, so the test can look normal.",
        student:
          "Antibody production depends on continuing gluten exposure and gluten-specific T-cell help. Remove gluten and titres fall over weeks to months, and the villi start to recover, so both serology and biopsy can look normal.",
        advanced:
          "This is why NICE advises gluten in more than one meal a day for at least 6 weeks before testing. Gluten-specific T cells persist for years, which is why re-exposure causes relapse.",
      },
      claims: ["GI-COE-001"],
    },
    {
      question: "Why can someone have a flattened gut lining and no gut symptoms at all?",
      status: "established",
      answer: {
        beginner: "The damage is usually at the start of the small bowel. The rest of the bowel can absorb extra and hide the problem.",
        student:
          "Atrophy is usually worst proximally. The distal small bowel can absorb most macronutrients, so diarrhoea may be absent, while iron and folate, absorbed mainly proximally, still fall.",
        advanced:
          "The proportion presenting with non-gut features (anaemia, bone disease, raised liver enzymes, fatigue) has grown as testing has widened. This is why NICE lists unexplained iron deficiency as a testing trigger.",
      },
    },
    {
      question: "Why does a strict gluten-free diet not heal everyone?",
      status: "debated",
      answer: {
        beginner: "Usually because hidden gluten is still getting in. Rarely, the immune reaction carries on by itself.",
        student:
          "The commonest reason is continuing gluten exposure. A small number have refractory coeliac disease, where damage persists despite a strict diet.",
        advanced:
          "Refractory type 1 has normal intraepithelial lymphocytes; type 2 has an abnormal, clonal population and a risk of enteropathy-associated T-cell lymphoma. Why the immune response becomes independent of gluten is not understood.",
      },
      claims: ["GI-COE-010"],
    },
  ],
  discovery: {
    title: "From a description to a cause",
    body:
      "Samuel Gee described the 'coeliac affection' in children in London in 1888 and suspected diet was involved, but not which food. In the 1950s the Dutch paediatrician Willem Dicke and colleagues showed that wheat proteins were the trigger, using careful measurement of fat in the stools as children's diets were changed. What would you have measured to prove that one food, and not food in general, was to blame?",
    status: "established",
  },
};
