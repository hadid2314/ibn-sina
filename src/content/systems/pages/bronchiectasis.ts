import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Bronchiectasis in adults (not due to cystic fibrosis, which has its own page). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are not yet checked against UK guidance.
 */
export const bronchiectasis: TopicPage = {
  slug: "bronchiectasis",
  vignette: {
    text:
      "A 58-year-old woman who has never smoked has coughed up about half a cupful of yellow-green sputum every day for several years, more in the mornings. She has needed antibiotics for 'chest infections' four times in the past year and twice noticed streaks of blood in the sputum. She had severe whooping cough as a child. She has finger clubbing, and coarse crackles at both lung bases that change after she coughs. Spirometry shows mild airflow obstruction.",
    question: "What has happened to her airways to produce so much sputum every day?",
    reveal:
      "Bronchiectasis. Her bronchi are permanently widened and scarred, probably after the childhood infection, so mucus pools instead of being cleared. Pooled mucus becomes infected, infection brings inflammation, and inflammation damages the walls further. High-resolution CT confirms the diagnosis. Treatment aims to break that cycle with daily airway clearance, prompt antibiotics guided by sputum culture for exacerbations, vaccination and a search for a treatable cause.",
  },
  summary: {
    beginner:
      "In bronchiectasis some of the breathing tubes have been damaged and are permanently widened and baggy. Mucus collects in them instead of being swept out, and germs grow in it. The result is a daily cough with lots of phlegm and repeated chest infections, each of which can do a little more damage. Chest physiotherapy to clear the mucus and early antibiotics for flare-ups are the mainstays.",
    student:
      "Bronchiectasis is permanent, abnormal dilatation of bronchi, sustained by a cycle of impaired mucus clearance, chronic infection and neutrophilic inflammation. Causes include previous severe infection (pneumonia, pertussis, measles, tuberculosis), cystic fibrosis, primary ciliary dyskinesia, immunodeficiency, allergic bronchopulmonary aspergillosis (ABPA), bronchial obstruction and connective tissue disease; many cases are idiopathic. It presents with chronic daily purulent sputum, recurrent infections, haemoptysis, coarse crackles and sometimes clubbing. High-resolution CT (HRCT) confirms it: bronchi wider than the adjacent artery (signet ring sign) that fail to taper. Investigate for a cause and culture sputum. Management: airway clearance techniques, pulmonary rehabilitation, vaccination, prompt culture-guided antibiotics for exacerbations, long-term macrolide or inhaled antibiotics for frequent exacerbations, and surgery for localised disease or bronchial artery embolisation for major haemoptysis.",
    advanced:
      "The 'vicious cycle' is better thought of as a vortex in which each element (infection, inflammation, impaired clearance, structural damage) feeds every other, which is why treating one element alone rarely halts the disease. Radiological dilatation is common in older people and in chronic obstructive pulmonary disease (COPD) without the clinical syndrome, so diagnosis needs both imaging and symptoms. Chronic Pseudomonas aeruginosa infection marks more severe disease, but whether it drives decline or merely signals it is not fully separated.",
  },
  normal: {
    beginner: "Healthy breathing tubes narrow steadily as they branch. Their lining has tiny beating hairs that carry a thin layer of mucus, with trapped dust and germs, up to the throat.",
    student:
      "Bronchi taper towards the periphery and are supported by cartilage, smooth muscle and elastic tissue. The mucociliary escalator, cough and local immunity (immunoglobulin A, neutrophils, macrophages) keep the lower airways nearly sterile.",
    advanced: "Effective clearance requires normal ciliary ultrastructure and beat, normal airway surface liquid (dependent on CFTR chloride transport) and intact humoral immunity; failure of any one predisposes to bronchiectasis.",
  },
  keyPoints: [
    "Daily purulent sputum for months or years, with recurrent chest infections.",
    "Coarse crackles that shift with coughing; clubbing in some.",
    "HRCT confirms: dilated, non-tapering bronchi (signet ring sign).",
    "Look for a cause: immunodeficiency, cystic fibrosis, ciliary disorder, ABPA, obstruction.",
    "Airway clearance every day; sputum culture before antibiotics for exacerbations.",
    "Pseudomonas aeruginosa means more severe disease and limits oral antibiotic choice.",
  ],
  mechanism: [
    {
      id: "insult",
      kind: "trigger",
      label: "Severe infection or impaired airway defence",
      why: {
        beginner: "A bad chest infection, a blocked tube, or a condition that weakens the lungs' defences starts the damage.",
        student: "Post-infective damage, cystic fibrosis, primary ciliary dyskinesia, antibody deficiency, ABPA, obstruction by tumour or foreign body, or connective tissue disease. Often no cause is found.",
      },
      claims: ["RESP-BRON-010"],
    },
    {
      id: "clearance",
      kind: "process",
      label: "Impaired mucociliary clearance",
      from: [{ id: "insult", verb: "leads to", type: "causes" }],
      why: {
        beginner: "The sweeping hairs are lost or do not work, so mucus sits in the tubes.",
        student: "Ciliary loss or dysfunction and abnormal mucus cause stasis of secretions.",
      },
      claims: ["RESP-BRON-010"],
    },
    {
      id: "infection",
      kind: "process",
      label: "Chronic bacterial infection",
      from: [{ id: "clearance", verb: "allows", type: "causes" }],
      why: {
        beginner: "Germs settle in the pooled mucus and are never fully cleared.",
        student: "Haemophilus influenzae is the commonest organism; Pseudomonas aeruginosa, Moraxella catarrhalis, Staphylococcus aureus and non-tuberculous mycobacteria also occur.",
      },
      claims: ["RESP-BRON-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Neutrophilic inflammation destroys the bronchial wall",
      from: [{ id: "infection", verb: "provokes", type: "causes" }],
      predict: "White cells release enzymes to kill bacteria. What will those enzymes do to the airway wall over years?",
      why: {
        beginner: "White cells release chemicals to kill the germs. The same chemicals eat away at the tube wall.",
        student: "Neutrophil elastase and other proteases digest elastin, muscle and cartilage and further impair ciliary function and mucus clearance.",
      },
      claims: ["RESP-BRON-010"],
    },
    {
      id: "dilatation",
      kind: "process",
      label: "Permanent bronchial dilatation",
      from: [
        { id: "inflammation", verb: "weakens the wall, causing", type: "causes" },
      ],
      why: {
        beginner: "The weakened tubes stretch and stay wide and floppy, so even more mucus pools in them. The cycle feeds itself.",
        student: "Loss of structural support gives irreversible dilatation, which pools more secretions and sustains infection and inflammation.",
      },
      claims: ["RESP-BRON-010"],
    },
    {
      id: "sputum",
      kind: "symptom",
      label: "Daily purulent sputum and recurrent infections",
      from: [
        { id: "dilatation", verb: "pools secretions, causing", type: "causes" },
        { id: "infection", verb: "flares as", type: "worsens" },
      ],
      why: {
        beginner: "The pooled, infected mucus has to be coughed up every day, and flare-ups are frequent.",
        student: "Chronic productive cough, often worse on waking or changing posture; exacerbations bring more sputum, greater purulence, breathlessness and malaise.",
      },
      claims: ["RESP-BRON-010"],
    },
    {
      id: "crackles",
      kind: "sign",
      label: "Coarse crackles and clubbing",
      from: [{ id: "dilatation", verb: "is heard as", type: "reveals" }],
      why: {
        beginner: "Air bubbling through mucus in wide tubes makes a coarse crackling sound that changes after a cough.",
        student: "Coarse early inspiratory crackles that alter with coughing; wheeze is common; clubbing occurs in more severe, long-standing disease.",
      },
      claims: ["RESP-BRON-010"],
    },
    {
      id: "ct",
      kind: "lab",
      label: "HRCT: dilated, non-tapering bronchi",
      from: [{ id: "dilatation", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A detailed scan shows the widened tubes directly.",
        student: "Bronchus wider than its accompanying artery (signet ring sign), lack of tapering, bronchi visible near the pleura, wall thickening and mucus plugging. Spirometry is usually obstructive.",
      },
      claims: ["RESP-BRON-010"],
    },
    {
      id: "haemoptysis",
      kind: "complication",
      label: "Haemoptysis, respiratory failure and cor pulmonale",
      from: [
        { id: "inflammation", verb: "enlarges bronchial arteries, risking", type: "risk" },
        { id: "dilatation", verb: "when extensive leads to", type: "risk" },
      ],
      why: {
        beginner: "Inflamed tubes grow fragile blood vessels that can bleed. Widespread damage can eventually leave the lungs unable to cope.",
        student: "Hypertrophied bronchial arteries at systemic pressure can bleed heavily. Extensive disease causes progressive airflow obstruction, respiratory failure and pulmonary hypertension.",
      },
      claims: ["RESP-BRON-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Post-infective (pneumonia, pertussis, measles, tuberculosis)", "Cystic fibrosis", "Primary ciliary dyskinesia", "Antibody deficiency", "ABPA", "Bronchial obstruction", "Rheumatoid arthritis and inflammatory bowel disease", "Idiopathic"] },
    { label: "Organisms", items: ["Haemophilus influenzae", "Pseudomonas aeruginosa", "Moraxella catarrhalis", "Staphylococcus aureus", "Non-tuberculous mycobacteria"] },
    { label: "Tests for a cause", items: ["Serum immunoglobulins", "Aspergillus IgE and eosinophils", "Sweat test or CFTR genetics", "Ciliary studies", "Sputum culture including mycobacteria"] },
    { label: "Treatment", items: ["Airway clearance techniques", "Pulmonary rehabilitation", "Vaccination", "Antibiotics for exacerbations", "Long-term macrolide", "Inhaled antibiotics", "Surgery or embolisation"] },
    { label: "Complications", items: ["Haemoptysis", "Respiratory failure", "Cor pulmonale", "Lung abscess and empyema"] },
  ],
  presentation: {
    symptoms: [
      { text: "Chronic cough with daily purulent sputum, often large in volume", node: "sputum", presents: ["cough"] },
      { text: "Recurrent chest infections needing antibiotics", node: "infection", presents: ["fever"] },
      { text: "Haemoptysis, from streaks to large bleeds", node: "haemoptysis", presents: ["haemoptysis"] },
      { text: "Breathlessness, wheeze and fatigue", node: "dilatation", presents: ["breathlessness", "fatigue"] },
      { text: "Clues to cause: childhood infection, sinus disease, infertility, recurrent infections elsewhere", node: "insult" },
    ],
    signs: [
      { text: "Coarse crackles that change with coughing, often at the bases", node: "crackles" },
      { text: "Finger clubbing in some", node: "crackles", presents: ["nail-abnormalities"] },
      { text: "Wheeze", node: "dilatation", presents: ["wheeze"] },
      { text: "Late: cyanosis and signs of right heart failure", node: "haemoptysis", presents: ["peripheral-oedema-and-ankle-swelling"] },
    ],
    labs: [
      { text: "Sputum culture: Haemophilus influenzae or Pseudomonas aeruginosa commonly", node: "infection" },
      { text: "Spirometry: obstructive pattern", node: "ct" },
      { text: "Chest X-ray may be normal or show tram-track shadows and ring shadows", node: "ct" },
    ],
  },
  investigations: {
    initial: [
      { test: "Chest X-ray", shows: "May show thickened, parallel airway walls or ring shadows, but can be normal; excludes other disease.", node: "ct", claims: ["RESP-BRON-020"] },
      {
        test: "Sputum culture, including mycobacterial culture",
        shows: {
          beginner: "Shows which germs live in the airways so the right antibiotic can be chosen.",
          student: "Identifies colonising organisms and sensitivities; Pseudomonas and non-tuberculous mycobacteria change management.",
        },
        node: "infection",
        claims: ["RESP-BRON-001", "RESP-BRON-020"],
      },
      { test: "Spirometry", shows: "Usually airflow obstruction; gives a baseline for monitoring.", node: "ct", claims: ["RESP-BRON-020"] },
    ],
    confirmatory: [
      { test: "High-resolution CT of the chest", shows: "Confirms the diagnosis and shows distribution, which hints at cause (for example central in ABPA, upper lobe in cystic fibrosis, focal with obstruction).", node: "ct", claims: ["RESP-BRON-020"] },
    ],
    definitive: [
      { test: "Tests for an underlying cause: full blood count, serum immunoglobulins, Aspergillus-specific IgE or total IgE, and testing for cystic fibrosis or primary ciliary dyskinesia where the history suggests", shows: "Treatable causes such as antibody deficiency or ABPA.", node: "insult", claims: ["RESP-BRON-020"] },
      { test: "Bronchoscopy for localised disease", shows: "Looks for an obstructing tumour or foreign body.", node: "insult", claims: ["RESP-BRON-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Exacerbation: send sputum for culture, then offer an antibiotic guided by previous cultures (oral amoxicillin, doxycycline or clarithromycin first line in adults) for 7 to 14 days; review intravenous antibiotics by 48 hours", claims: ["RESP-BRON-001"] },
      { action: "Major haemoptysis: resuscitate, protect the airway, lie on the bleeding side if known, and arrange CT angiography and bronchial artery embolisation", claims: ["RESP-BRON-020"] },
    ],
    firstLine: [
      { action: "Teach an airway clearance technique with a respiratory physiotherapist, to be done daily", claims: ["RESP-BRON-020"] },
      { action: "Treat any underlying cause; stop smoking; influenza and pneumococcal vaccination; pulmonary rehabilitation if breathless", claims: ["RESP-BRON-020"] },
      { action: "A self-management plan with prompt treatment of exacerbations", claims: ["RESP-BRON-020"] },
    ],
    definitive: [
      { action: "Frequent exacerbations despite good airway clearance: specialist-started long-term antibiotic, such as a macrolide or an inhaled antibiotic, and consider a mucoactive treatment", claims: ["RESP-BRON-020"] },
      { action: "New growth of Pseudomonas aeruginosa: specialist advice on eradication treatment", claims: ["RESP-BRON-020"] },
    ],
    escalation: [
      { action: "Localised disease with poor control: consider surgical resection", claims: ["RESP-BRON-020"] },
      { action: "Respiratory failure: assess for long-term oxygen and non-invasive ventilation, and refer for transplant assessment in advanced disease", claims: ["RESP-BRON-020"] },
    ],
  },
  reasoning: [
    { answer: "Tapering bronchi, beating cilia and local immunity keep the lower airways clear and nearly sterile." },
    { answer: "An insult impairs clearance; pooled mucus becomes chronically infected and the inflammatory response destroys the bronchial wall." },
    { answer: "Permanently dilated bronchi pool more secretions, perpetuating infection and causing obstruction, bleeding and eventually respiratory failure." },
    { answer: "Years of daily purulent sputum, recurrent infections, coarse crackles and sometimes clubbing or haemoptysis." },
    { answer: "COPD, asthma, tuberculosis, lung cancer, chronic rhinosinusitis with postnasal drip, interstitial lung disease." },
    { answer: "Major haemoptysis, respiratory failure, weight loss or focal disease that might hide a tumour." },
    { answer: "Break the cycle: clear mucus daily, treat infection promptly, reduce exacerbations and treat the cause." },
    { answer: "Pseudomonas, an identifiable cause such as antibody deficiency or ABPA, localised disease suitable for surgery, or frequent exacerbations." },
  ],
  twist: {
    change: "The same symptoms occur in a 24-year-old man who has had sinus infections since childhood and whose chest X-ray shows the heart on the right.",
    consequence: "This points to primary ciliary dyskinesia with situs inversus (Kartagener syndrome): an inherited defect of cilia, also associated with male infertility. He needs referral to a specialist service, not just repeated antibiotics.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a single severe childhood infection can lead to progressive airway damage decades later.",
      prompt: "Describe the cycle.",
      keyPoints: ["Initial damage impairs mucociliary clearance", "Stagnant mucus becomes chronically infected", "Neutrophil proteases destroy the airway wall", "Dilated airways pool more mucus", "The cycle sustains itself"],
      model: "The first infection damages cilia and the airway wall. Mucus is no longer cleared and is colonised by bacteria. The neutrophil response releases elastase, which digests elastic tissue and muscle and further impairs cilia. The weakened bronchus dilates and pools more mucus, so infection and inflammation continue without the original insult.",
      rule: "Stasis, infection, inflammation, damage, and round again.",
    },
    q2: {
      kind: "recognition",
      stem: "A 62-year-old never-smoker has had a cupful of green sputum daily for five years, with occasional blood streaks. She has clubbing and coarse basal crackles that shift on coughing.",
      prompt: "What is the likely diagnosis and how is it confirmed?",
      keyPoints: ["Chronic daily purulent sputum", "Coarse crackles altering with cough", "Clubbing", "High-resolution CT confirms"],
      model: "Bronchiectasis, confirmed by high-resolution CT showing dilated bronchi wider than the adjacent artery that fail to taper.",
      answerLabel: "Bronchiectasis",
      rule: "Cupfuls of sputum for years: scan the airways.",
    },
    q3: {
      kind: "investigation",
      stem: "A 45-year-old with suspected bronchiectasis has a normal chest X-ray.",
      lead: "Which investigation confirms the diagnosis?",
      options: [
        { text: "High-resolution CT of the chest", why: "Correct. Shows bronchial dilatation directly." },
        { text: "Spirometry", why: "Shows obstruction but does not show its cause.", errorType: "discrimination" },
        { text: "Bronchoscopy", why: "Used for focal disease to exclude obstruction, not to diagnose.", errorType: "sequencing" },
        { text: "Sputum culture", why: "Guides antibiotics; does not show structure.", errorType: "application" },
        { text: "Repeat chest X-ray in six weeks", why: "X-ray is insensitive; a normal film does not exclude it.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The chest X-ray is often normal. HRCT is the diagnostic test.",
      rule: "Normal X-ray does not exclude bronchiectasis.",
    },
    q4: {
      kind: "management",
      stem: "A 60-year-old with newly diagnosed bronchiectasis produces sputum daily and has had two exacerbations this year.",
      lead: "Which long-term measure should be started first?",
      options: [
        { text: "Daily airway clearance taught by a respiratory physiotherapist", why: "Correct. The foundation of treatment for everyone with a productive cough." },
        { text: "Long-term oral corticosteroid", why: "No role unless treating a cause such as ABPA.", errorType: "knowledge" },
        { text: "Long-term inhaled antibiotic", why: "A specialist option after airway clearance is optimised and exacerbations remain frequent.", errorType: "sequencing" },
        { text: "Lobectomy", why: "Reserved for localised disease failing medical treatment.", errorType: "sequencing" },
        { text: "Cough suppressant", why: "Suppressing cough worsens mucus retention.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Removing pooled mucus breaks the cycle at its first step. Long-term antibiotics are added later for frequent exacerbations.",
      rule: "Clear the mucus first.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 35-year-old with asthma has worsening control, brown mucus plugs, a raised eosinophil count and central bronchiectasis on CT.",
      lead: "Which underlying cause is most likely?",
      options: [
        { text: "Allergic bronchopulmonary aspergillosis", why: "Correct. Asthma, eosinophilia, mucus plugs and proximal bronchiectasis." },
        { text: "Primary ciliary dyskinesia", why: "Expect lifelong sinus and ear disease, not eosinophilia.", errorType: "discrimination" },
        { text: "Common variable immunodeficiency", why: "Expect recurrent infections and low immunoglobulins.", errorType: "discrimination" },
        { text: "Previous tuberculosis", why: "Typically upper lobe scarring without eosinophilia.", errorType: "discrimination" },
        { text: "Alpha-1 antitrypsin deficiency", why: "Causes basal emphysema.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Hypersensitivity to Aspergillus in the airways of people with asthma or cystic fibrosis causes central bronchiectasis and is treated with corticosteroid, sometimes with an antifungal.",
      rule: "Asthma plus central bronchiectasis: test for Aspergillus.",
    },
  },
  levels: {
    "Severe infection or impaired airway defence": { beginner: "A bad infection or weak lung defences" },
    "Impaired mucociliary clearance": { beginner: "Mucus is not swept out" },
    "Chronic bacterial infection": { beginner: "Germs settle in the mucus" },
    "Neutrophilic inflammation destroys the bronchial wall": { beginner: "The body's response damages the tube walls" },
    "Permanent bronchial dilatation": { beginner: "The tubes stay wide and baggy" },
    "Daily purulent sputum and recurrent infections": { beginner: "Phlegm every day and repeated infections" },
    "Coarse crackles and clubbing": { beginner: "Crackly chest; rounded fingertips in some" },
    "HRCT: dilated, non-tapering bronchi": { beginner: "A scan shows the widened tubes" },
    "Haemoptysis, respiratory failure and cor pulmonale": { beginner: "Bleeding, and in time strain on lungs and heart" },
  },
  enquiry: {
    opening: "A macrolide antibiotic taken long term reduces flare-ups in bronchiectasis, including in people whose main organism it cannot kill.",
    questions: [
      {
        question: "How can a macrolide reduce exacerbations when Pseudomonas aeruginosa is resistant to it?",
        status: "emerging",
        answer: {
          beginner: "These antibiotics also calm inflammation and may stop germs working together, so they help even when they do not kill the germ.",
          student: "Macrolides have effects beyond killing bacteria: they reduce neutrophilic inflammation and mucus secretion and interfere with bacterial signalling and biofilm formation. Which effect matters most clinically is not established.",
          advanced: "The benefit must be weighed against macrolide resistance in other organisms, QT prolongation, hearing effects and the need to exclude non-tuberculous mycobacterial infection before starting, since monotherapy could select resistance.",
        },
        discriminate: "A drug with the anti-inflammatory action of a macrolide but no antibacterial action would show which property prevents exacerbations.",
        limits: "Laboratory effects on biofilm and signalling are shown at concentrations that may not match those in the airway.",
        claims: ["RESP-BRON-010"],
      },
    ],
  },
  sources: [S.ng117, S.ukGuidance, S.textbook],
  claims: [
    { id: "RESP-BRON-010", text: "Normal mucociliary clearance, causes of bronchiectasis, the cycle of impaired clearance, chronic infection, neutrophilic inflammation and bronchial wall destruction, usual organisms, clinical features, HRCT signs, complications including bronchial artery bleeding, associations such as ABPA and primary ciliary dyskinesia, and non-antibacterial actions of macrolides. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RESP-BRON-001", text: "NICE NG117 (acute exacerbation of non-cystic fibrosis bronchiectasis): send sputum for culture and susceptibility; offer an antibiotic chosen by severity, exacerbation history and previous culture results; adults: oral amoxicillin, doxycycline or clarithromycin for 7 to 14 days, co-amoxiclav if at higher risk of treatment failure, levofloxacin only with specialist advice; oral first line, review intravenous antibiotics by 48 hours; change antibiotic only if bacteria are resistant and symptoms are not improving; refer to hospital if sepsis or cardiorespiratory failure; seek specialist advice for repeated courses or resistant organisms.", source: "nice-ng117", locator: "Recommendations 1.1.1-1.1.8, 1.2.1-1.2.3, table 1", review: "unreviewed" },
    { id: "RESP-BRON-020", text: "Investigation (chest X-ray, spirometry, HRCT, tests for an underlying cause, bronchoscopy), daily airway clearance, vaccination, pulmonary rehabilitation, self-management, long-term antibiotics and mucoactives, Pseudomonas eradication, haemoptysis, surgery and advanced disease. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
