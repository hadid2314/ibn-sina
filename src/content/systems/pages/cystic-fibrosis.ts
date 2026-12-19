import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cystic fibrosis. Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const cysticFibrosis: TopicPage = {
  slug: "cystic-fibrosis",
  vignette: {
    text:
      "A 9-month-old girl is brought to clinic because she is not gaining weight despite feeding hungrily. Her nappies are bulky, pale, greasy and hard to flush away. She has had three chest infections needing antibiotics, and her mother has noticed that her skin tastes salty when she kisses her. She was born abroad and had no newborn blood spot test.",
    question: "What single fault could explain the chest infections, the greasy stools and the salty skin?",
    reveal:
      "Cystic fibrosis. A faulty chloride channel in the lining cells of ducts and airways leaves secretions thick and sticky. In the lungs, mucus traps bacteria; in the pancreas, blocked ducts stop digestive enzymes reaching the gut, so fat is lost in the stool; in the sweat duct, salt cannot be reabsorbed. A sweat test showing a high chloride confirms it, and care is led by a specialist multidisciplinary team.",
  },
  summary: {
    beginner:
      "Cystic fibrosis is an inherited condition in which a tiny salt channel in the body's lining cells does not work. Mucus and other juices become thick and sticky. They clog the lungs, where infections keep coming back, and the pancreas, so food is not digested properly. Daily chest physiotherapy, enzyme capsules with food, good nutrition and newer medicines that help the channel work have greatly improved life with the condition.",
    student:
      "Cystic fibrosis (CF) is an autosomal recessive disorder caused by variants in the cystic fibrosis transmembrane conductance regulator (CFTR) gene on chromosome 7; the commonest is F508del. Defective chloride and bicarbonate secretion gives dehydrated, viscid secretions. Features: meconium ileus, faltering growth, steatorrhoea from pancreatic insufficiency, recurrent chest infection progressing to bronchiectasis, nasal polyps, CF-related diabetes, liver disease and male infertility from congenital absence of the vas deferens. Most UK cases are found by the newborn blood spot test (immunoreactive trypsinogen); diagnosis is confirmed by a sweat chloride above 60 mmol/L and genetic testing. Management is multidisciplinary: airway clearance, mucoactive agents, antibiotics, pancreatic enzyme replacement with fat-soluble vitamins, high-energy diet and CFTR modulators.",
    advanced:
      "CFTR variants are grouped by their effect (no protein, misfolding and failed trafficking, defective gating, reduced conductance, reduced quantity), which determines whether a potentiator, correctors or both can help. Genotype predicts pancreatic status well but lung disease poorly: modifier genes, environment and infection history account for much of the variation. Milder variants give CFTR-related disorders (isolated male infertility, recurrent pancreatitis) with borderline sweat tests, where the simple yes-or-no model of diagnosis breaks down.",
  },
  normal: {
    beginner:
      "The cells lining the airways, gut and gland ducts move salt in and out. Water follows the salt, which keeps mucus thin and slippery so it can be swept away.",
    student:
      "CFTR is a chloride and bicarbonate channel on the apical membrane of epithelial cells, opened by cyclic AMP. In airways and pancreatic ducts it secretes chloride and bicarbonate, drawing water into the lumen and limiting sodium absorption through the epithelial sodium channel. In the sweat duct it works in the opposite direction, reabsorbing chloride so sweat is dilute.",
    advanced:
      "Bicarbonate secretion matters as much as chloride: it lets mucins unfold and supports antimicrobial activity of airway surface liquid. Mucociliary clearance depends on a periciliary layer of adequate depth.",
  },
  keyPoints: [
    "Autosomal recessive; CFTR gene on chromosome 7; F508del is the commonest variant.",
    "Newborn blood spot screens with immunoreactive trypsinogen; sweat chloride above 60 mmol/L supports the diagnosis.",
    "Meconium ileus in a newborn is cystic fibrosis until shown otherwise.",
    "Faltering growth with steatorrhoea plus recurrent chest infection: think cystic fibrosis.",
    "Staphylococcus aureus early, Pseudomonas aeruginosa later; chronic Pseudomonas speeds lung decline.",
    "Segregate people with CF from each other to prevent cross-infection.",
  ],
  mechanism: [
    {
      id: "gene",
      kind: "trigger",
      label: "Two faulty copies of the CFTR gene",
      why: {
        beginner: "The child inherits one faulty copy from each parent, who are usually healthy carriers.",
        student: "Autosomal recessive inheritance; each pregnancy of two carriers has a 1 in 4 chance of an affected child. F508del causes misfolding so the protein is degraded before reaching the membrane.",
      },
      claims: ["GEN-CF-010"],
    },
    {
      id: "channel",
      kind: "process",
      label: "Absent or defective CFTR chloride channel",
      from: [{ id: "gene", verb: "produce an", type: "causes" }],
      why: {
        beginner: "The salt gate on the surface of lining cells is missing or stuck shut.",
        student: "Less chloride and bicarbonate secretion and unopposed sodium absorption across airway and duct epithelium.",
      },
      claims: ["GEN-CF-010"],
    },
    {
      id: "mucus",
      kind: "process",
      label: "Dehydrated, viscid secretions",
      from: [{ id: "channel", verb: "leaves", type: "causes" }],
      predict: "If salt and water cannot move onto the airway surface, what happens to the mucus that cilia are meant to sweep away?",
      why: {
        beginner: "Without salt and water moving out, mucus dries into a thick glue.",
        student: "Airway surface liquid is depleted and mucins stay compact without bicarbonate, so mucociliary clearance fails and ducts plug.",
      },
      claims: ["GEN-CF-010"],
    },
    {
      id: "infection",
      kind: "process",
      label: "Airway plugging, infection and inflammation",
      from: [{ id: "mucus", verb: "in the lungs causes", type: "causes" }],
      why: {
        beginner: "Germs get trapped in the sticky mucus and the body's response damages the airways.",
        student: "Chronic infection (Staphylococcus aureus, Haemophilus influenzae, later Pseudomonas aeruginosa) drives neutrophil-dominated inflammation; neutrophil elastase and DNA thicken sputum further, a vicious cycle.",
      },
      claims: ["GEN-CF-010"],
    },
    {
      id: "cough",
      kind: "symptom",
      label: "Chronic productive cough and recurrent chest infections",
      from: [{ id: "infection", verb: "is felt as", type: "causes" }],
      why: "Retained purulent secretions cause daily cough, wheeze and exacerbations with more sputum, breathlessness and weight loss.",
      claims: ["GEN-CF-010"],
    },
    {
      id: "pancreas",
      kind: "process",
      label: "Pancreatic duct obstruction and enzyme deficiency",
      from: [{ id: "mucus", verb: "in the pancreas causes", type: "causes" }],
      why: {
        beginner: "The pancreas cannot deliver its digestive juices, so fat passes straight through.",
        student: "Ducts plug before birth and acinar tissue is replaced by fibrosis and fat; lipase deficiency causes fat malabsorption and deficiency of vitamins A, D, E and K.",
      },
      claims: ["GEN-CF-010"],
    },
    {
      id: "growth",
      kind: "sign",
      label: "Steatorrhoea and faltering growth",
      from: [{ id: "pancreas", verb: "shows as", type: "causes" }],
      why: "Unabsorbed fat gives pale, bulky, offensive stools; energy loss plus the high energy cost of chronic infection impairs growth.",
      claims: ["GEN-CF-010"],
    },
    {
      id: "sweat",
      kind: "lab",
      label: "Raised sweat chloride",
      from: [{ id: "channel", verb: "in the sweat duct gives", type: "reveals" }],
      why: {
        beginner: "Sweat glands cannot take salt back, so the sweat is extra salty. This is what the sweat test measures.",
        student: "In the sweat duct CFTR normally reabsorbs chloride; without it chloride and sodium stay in the sweat. A sweat chloride above 60 mmol/L supports the diagnosis.",
      },
      claims: ["GEN-CF-010", "GEN-CF-020"],
    },
    {
      id: "bronchiectasis",
      kind: "complication",
      label: "Bronchiectasis and respiratory failure",
      from: [{ id: "infection", verb: "over years leads to", type: "risk" }],
      why: "Repeated infection destroys airway walls; progressive obstruction, haemoptysis, pneumothorax and eventually respiratory failure are the main causes of death.",
      claims: ["GEN-CF-010"],
    },
  ],
  mindMap: [
    { label: "Lungs and nose", items: ["Recurrent infection", "Bronchiectasis", "Nasal polyps", "Sinusitis", "Haemoptysis", "Pneumothorax"] },
    { label: "Gut and pancreas", items: ["Meconium ileus", "Pancreatic insufficiency", "Distal intestinal obstruction syndrome", "CF-related diabetes", "Rectal prolapse"] },
    { label: "Liver and bone", items: ["Biliary cirrhosis", "Gallstones", "Low bone density"] },
    { label: "Reproductive", items: ["Absent vas deferens", "Reduced female fertility"] },
    { label: "Organisms", items: ["Staphylococcus aureus", "Haemophilus influenzae", "Pseudomonas aeruginosa", "Burkholderia cepacia complex", "Aspergillus"] },
    { label: "Treatment", items: ["Airway clearance", "Mucoactive agents", "Antibiotics", "Enzyme replacement", "CFTR modulators", "Lung transplant"] },
  ],
  presentation: {
    symptoms: [
      { text: "Chronic wet cough, wheeze and recurrent chest infections", node: "cough", presents: ["cough", "wheeze"] },
      { text: "Pale, bulky, greasy stools", node: "growth", presents: ["diarrhoea", "stool-colour-change"] },
      { text: "Poor weight gain despite a good appetite", node: "growth", presents: ["faltering-growth-failure-to-thrive-presentation"] },
      { text: "Newborn with failure to pass meconium, vomiting and abdominal distension", node: "mucus", presents: ["abdominal-distension"] },
      { text: "Adult man investigated for infertility", node: "mucus", presents: ["infertility-subfertility-presentation"] },
    ],
    signs: [
      { text: "Finger clubbing, hyperinflated chest, coarse crackles", node: "bronchiectasis", presents: ["nail-abnormalities"] },
      { text: "Low weight and height for age", node: "growth" },
      { text: "Nasal polyps in a child", node: "mucus", presents: ["nasal-obstruction"] },
    ],
    labs: [
      { text: "Raised immunoreactive trypsinogen on the newborn blood spot", node: "pancreas", claims: ["GEN-CF-020"] },
      { text: "Sweat chloride above 60 mmol/L", node: "sweat", claims: ["GEN-CF-020"] },
      { text: "Low faecal elastase", node: "pancreas", claims: ["GEN-CF-020"] },
      { text: "Obstructive spirometry with falling FEV1 as lung disease advances", node: "bronchiectasis" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Newborn blood spot screening (immunoreactive trypsinogen)",
        shows: {
          beginner: "A heel-prick test in the first week of life picks up most babies with the condition before they become unwell.",
          student: "Raised immunoreactive trypsinogen reflects pancreatic duct obstruction; screen-positive samples go on to CFTR variant analysis. A negative screen does not exclude CF in a symptomatic child.",
        },
        node: "pancreas",
        claims: ["GEN-CF-001", "GEN-CF-020"],
      },
      { test: "Chest radiograph, sputum or cough swab culture", shows: "Hyperinflation, bronchial wall thickening and the infecting organism.", node: "infection", claims: ["GEN-CF-020"] },
    ],
    confirmatory: [
      {
        test: "Sweat test",
        shows: {
          beginner: "Sweat is collected from the forearm and its salt measured. A high result points strongly to cystic fibrosis.",
          student: "Sweat chloride above 60 mmol/L supports the diagnosis; intermediate results need repeat testing and genetics.",
        },
        node: "sweat",
        claims: ["GEN-CF-001", "GEN-CF-020"],
      },
      { test: "Faecal elastase", shows: "Low in pancreatic insufficiency; guides enzyme replacement.", node: "pancreas", claims: ["GEN-CF-020"] },
    ],
    definitive: [
      { test: "CFTR genetic testing", shows: "Two disease-causing variants confirm the diagnosis, guide eligibility for CFTR modulators and allow carrier testing of relatives.", node: "gene", claims: ["GEN-CF-001", "GEN-CF-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Refer to a specialist CF centre at diagnosis; care is shared between the centre, local hospital and primary care", claims: ["GEN-CF-001", "GEN-CF-020"] },
      { action: "Treat pulmonary exacerbations promptly with antibiotics guided by previous cultures, with more intensive airway clearance", claims: ["GEN-CF-020"] },
      { action: "Meconium ileus or distal intestinal obstruction syndrome: urgent paediatric surgical or specialist assessment", claims: ["GEN-CF-020"] },
    ],
    firstLine: [
      { action: "Daily airway clearance physiotherapy and exercise", claims: ["GEN-CF-001", "GEN-CF-020"] },
      { action: "Mucoactive agents: dornase alfa first, adding or switching to hypertonic saline if the response is inadequate", claims: ["GEN-CF-001"] },
      { action: "Pancreatic enzyme replacement with meals and snacks, fat-soluble vitamin supplements and a high-energy diet", claims: ["GEN-CF-001", "GEN-CF-020"] },
      { action: "Flucloxacillin prophylaxis against Staphylococcus aureus from diagnosis to age 3 (consider to 6), and eradication treatment (oral or intravenous plus inhaled antibiotic) when Pseudomonas aeruginosa is first grown", claims: ["GEN-CF-001"] },
      { action: "Routine immunisations plus annual influenza vaccine; avoid mixing with other people with CF", claims: ["GEN-CF-020"] },
    ],
    definitive: [
      { action: "CFTR modulator therapy for those with eligible genotypes (for example ivacaftor-tezacaftor-elexacaftor, through NICE technology appraisals)", claims: ["GEN-CF-001"] },
      { action: "Regular review by the multidisciplinary team with spirometry, cultures, growth, and screening for CF-related diabetes, liver disease and low bone density", claims: ["GEN-CF-001", "GEN-CF-020"] },
    ],
    escalation: [
      { action: "Long-term inhaled antibiotics for chronic Pseudomonas infection; long-term azithromycin for deteriorating lung function or repeated exacerbations; no inhaled corticosteroids", claims: ["GEN-CF-001"] },
      { action: "Advanced lung disease: oxygen, non-invasive ventilation, referral for lung transplant assessment, and palliative care alongside", claims: ["GEN-CF-020"] },
    ],
  },
  reasoning: [
    { answer: "CFTR moves chloride and bicarbonate across lining cells so that secretions stay thin and can be cleared." },
    { answer: "Two faulty CFTR copies leave the channel absent or ineffective, so secretions are dehydrated and sticky." },
    { answer: "Airways plug and become chronically infected, pancreatic ducts block so enzymes do not reach the gut, and sweat stays salty." },
    { answer: "Screen-detected baby, or meconium ileus, faltering growth with steatorrhoea, recurrent chest infections, nasal polyps or male infertility." },
    { answer: "Primary ciliary dyskinesia, immunodeficiency, asthma, coeliac disease, cow's milk protein allergy and other causes of bronchiectasis." },
    { answer: "Bowel obstruction in a newborn or older patient, massive haemoptysis, pneumothorax and a severe exacerbation with respiratory failure." },
    { answer: "Clear the mucus, treat and prevent infection, replace enzymes and energy, and correct the channel fault where a modulator fits the genotype." },
    { answer: "Genotype, first growth of Pseudomonas, falling FEV1 or weight, new diabetes, and pregnancy planning each change the plan." },
  ],
  twist: {
    change: "A 15-year-old with known cystic fibrosis develops colicky abdominal pain, vomiting and a mass in the right iliac fossa after missing his enzyme capsules for a week.",
    consequence: "This points to distal intestinal obstruction syndrome, thick faecal material blocking the terminal ileum, rather than a chest exacerbation. It needs urgent specialist assessment, rehydration and osmotic laxative treatment, with surgical review if obstruction is complete.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how one faulty channel produces both recurrent chest infection and salty sweat.",
      prompt: "Which way does CFTR move chloride in the airway, and which way in the sweat duct?",
      keyPoints: ["CFTR is an epithelial chloride and bicarbonate channel", "Airway: less secretion, more sodium absorption, dehydrated mucus", "Failed mucociliary clearance, infection, inflammation", "Sweat duct: chloride is not reabsorbed, so sweat is salty"],
      model: "In the airway CFTR secretes chloride and bicarbonate and restrains sodium absorption; without it the surface liquid is depleted, mucus thickens, clearance fails and bacteria persist. In the sweat duct CFTR reabsorbs chloride from sweat; without it salt stays in the sweat, which is why the sweat test works.",
      rule: "Same channel, opposite direction in the sweat duct.",
    },
    q2: {
      kind: "recognition",
      stem: "A term baby has not passed meconium by 48 hours, is vomiting bile and has a distended abdomen. The radiograph shows dilated loops of small bowel.",
      prompt: "Which inherited condition must be tested for?",
      keyPoints: ["Delayed passage of meconium", "Bilious vomiting and distension", "Thick meconium obstructs the terminal ileum", "Test for cystic fibrosis"],
      model: "Meconium ileus: abnormally thick meconium blocks the terminal ileum. Most affected babies have cystic fibrosis, so it must be tested for once the obstruction has been dealt with.",
      answerLabel: "Cystic fibrosis",
      rule: "Meconium ileus means test for cystic fibrosis.",
    },
    q3: {
      kind: "investigation",
      stem: "A 2-year-old who was born abroad has faltering growth, greasy stools and recurrent chest infections.",
      lead: "Which test is most appropriate to confirm the suspected diagnosis?",
      options: [
        { text: "Sweat test", why: "Correct. A raised sweat chloride supports cystic fibrosis and is followed by genetic testing." },
        { text: "Immunoreactive trypsinogen", why: "This is the newborn screening test; it becomes unreliable after the first weeks of life.", errorType: "application" },
        { text: "Tissue transglutaminase antibodies", why: "Tests for coeliac disease, which does not explain the chest infections.", errorType: "discrimination" },
        { text: "Serum immunoglobulins", why: "Reasonable in recurrent infection but would not explain the steatorrhoea.", errorType: "discrimination" },
        { text: "Chest CT", why: "Shows the damage, not the cause.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Chest and gut together point to cystic fibrosis; the sweat test is the standard confirmatory test, supported by CFTR genetics.",
      rule: "Chest plus gut in a child: sweat test.",
    },
    q4: {
      kind: "management",
      stem: "A child with cystic fibrosis has a faecal elastase that is very low. She has bulky, greasy stools and poor weight gain.",
      lead: "Which treatment addresses the cause of her stools?",
      options: [
        { text: "Pancreatic enzyme replacement with meals", why: "Correct. Replaces the lipase that cannot reach the gut." },
        { text: "A low-fat diet", why: "People with CF need a high-energy diet; restricting fat worsens growth.", errorType: "application" },
        { text: "Loperamide", why: "Slows transit but does not correct maldigestion.", errorType: "mechanism" },
        { text: "A gluten-free diet", why: "Treats coeliac disease, not pancreatic insufficiency.", errorType: "discrimination" },
        { text: "Oral antibiotics", why: "The stools are due to enzyme deficiency, not infection.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Pancreatic insufficiency is treated with enzyme capsules with all fat-containing food, fat-soluble vitamins and a high-energy diet.",
      rule: "No enzymes reaching the gut: give them by mouth.",
    },
    q5: {
      kind: "discrimination",
      stem: "A couple are both healthy carriers of a CFTR variant. They ask about the chance that their next child will have cystic fibrosis.",
      lead: "What is the chance for each pregnancy?",
      options: [
        { text: "1 in 4", why: "Correct. Autosomal recessive: each parent passes the faulty copy with a chance of 1 in 2." },
        { text: "1 in 2", why: "This is the chance of the child being a carrier, or the risk in dominant inheritance.", errorType: "knowledge" },
        { text: "1 in 25", why: "This is roughly the carrier frequency in people of northern European ancestry, not the risk to this couple.", errorType: "reading" },
        { text: "All sons affected, no daughters", why: "CFTR is on chromosome 7, not the X chromosome.", errorType: "mechanism" },
        { text: "2 in 3", why: "This is the chance that an unaffected sibling of an affected person is a carrier.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "With two carrier parents: 1 in 4 affected, 1 in 2 carrier, 1 in 4 neither.",
      rule: "Two carriers: 1 in 4 affected.",
    },
  },
  levels: {
    "Two faulty copies of the CFTR gene": { beginner: "A faulty gene from each parent" },
    "Absent or defective CFTR chloride channel": { beginner: "The salt gate on lining cells does not work" },
    "Dehydrated, viscid secretions": { beginner: "Mucus and juices become thick and sticky" },
    "Airway plugging, infection and inflammation": { beginner: "Sticky mucus traps germs in the lungs" },
    "Chronic productive cough and recurrent chest infections": { beginner: "A wet cough and repeated chest infections" },
    "Pancreatic duct obstruction and enzyme deficiency": { beginner: "Digestive juices cannot reach the gut" },
    "Steatorrhoea and faltering growth": { beginner: "Greasy stools and poor weight gain" },
    "Raised sweat chloride": { beginner: "Extra salty sweat" },
    "Bronchiectasis and respiratory failure": { beginner: "Scarred, widened airways and failing lungs" },
  },
  enquiry: {
    opening: "Two siblings with identical CFTR variants can have very different lungs by their teens.",
    questions: [
      {
        question: "Why does the same genotype predict pancreatic disease well but lung disease so poorly?",
        status: "emerging",
        answer: {
          beginner: "The pancreas is damaged before birth by the gene fault alone. The lungs are shaped by years of infections, treatment and other genes, so two people with the same fault can differ a great deal.",
          student: "Pancreatic status follows the amount of residual CFTR function. Lung disease depends also on modifier genes, the timing of Pseudomonas infection, adherence, nutrition, tobacco smoke exposure and access to specialist care.",
          advanced: "Twin and sibling studies suggest a substantial heritable component to lung function beyond CFTR itself, and candidate modifier loci have been reported, but effect sizes are modest and the picture is changing as modulators alter the natural history.",
        },
        discriminate: "Comparing lung function in identical and non-identical twins who share a household separates genetic modifiers from shared environment.",
        limits: "Most natural history data predate CFTR modulators, so older estimates may not apply to children starting treatment early.",
        claims: ["GEN-CF-010"],
      },
    ],
  },
  sources: [S.ng78, S.ukGuidance, S.textbook],
  claims: [
    { id: "GEN-CF-010", text: "Autosomal recessive inheritance of CFTR variants on chromosome 7 with F508del the commonest, CFTR as an epithelial chloride and bicarbonate channel, dehydrated secretions and failed mucociliary clearance, the sequence of airway infection and inflammation leading to bronchiectasis, typical organisms, pancreatic insufficiency with fat and fat-soluble vitamin malabsorption, the basis of the sweat test, meconium ileus, distal intestinal obstruction syndrome, CF-related diabetes, liver disease, absent vas deferens, variant classes, and genotype-phenotype variation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GEN-CF-001", text: "NICE NG78: diagnosis after newborn screening (immunoreactive trypsin) or clinical features, with a sweat test in children and a gene test in adults; refer a positive or equivocal result to a specialist CF centre; care by a specialist multidisciplinary team, with shared care formally arranged; annual review including CF-related diabetes testing from age 10, liver and nutritional assessment; airway clearance training; dornase alfa as first mucoactive, then hypertonic saline, mannitol if neither suits; CFTR modulators through technology appraisals; flucloxacillin prophylaxis from diagnosis to 3 years (consider to 6); eradication therapy for new Pseudomonas aeruginosa; inhaled antibiotics for chronic Pseudomonas; long-term azithromycin for deteriorating lung function or repeated exacerbations; no inhaled corticosteroids for immunomodulation; dietitian review of pancreatic enzymes; manage cross-infection risk.", source: "nice-ng78", locator: "Recommendations 1.1.1-1.1.3, 1.2.6-1.2.9, 1.3.1-1.3.18, 1.4.1, 1.5.2, 1.6.11-1.6.58, 1.7.1", review: "unreviewed" },
    { id: "GEN-CF-020", text: "Specific values (sweat chloride above 60 mmol/L), faecal elastase, chest imaging and cultures, management of meconium ileus and distal intestinal obstruction, exercise, vitamins, vaccination detail, and advanced lung disease. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
