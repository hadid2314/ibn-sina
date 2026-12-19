import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Whooping cough (pertussis). Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management are not yet checked against
 * NICE, UKHSA or other UK guidance. Time windows for testing, treatment and exclusion have been revised in UK
 * public health guidance and are mostly left without figures here.
 */
export const whoopingCough: TopicPage = {
  slug: "whooping-cough",
  vignette: {
    text:
      "A 7-week-old girl, not yet immunised, has had a runny nose for a week followed by bouts of coughing. In each bout she coughs many times without drawing breath, goes red then dusky, and afterwards vomits her feed. Twice she has stopped breathing for several seconds. Between bouts she looks well, has no fever and her chest is clear. Her mother, who was not vaccinated in pregnancy, has had a hacking cough for three weeks. The baby's blood count shows a markedly raised lymphocyte count.",
    question: "Why does a baby with a clear chest and no fever cough until she is blue, and why are the lymphocytes so high?",
    reveal:
      "Whooping cough. The bacterium attaches to the ciliated lining of the airways and releases toxins that paralyse and destroy the cilia, so thick mucus cannot be cleared except by violent runs of coughing. Pertussis toxin enters the blood and stops lymphocytes leaving the circulation, which is why the count is so high. Young infants may not whoop: apnoea and cyanosis are their danger signs. She needs admission with monitoring, a nasopharyngeal swab, a macrolide antibiotic, notification to the health protection team, and treatment of the household.",
  },
  summary: {
    beginner:
      "Whooping cough is a very catching chest infection caused by a bacterium. It starts like a cold, then causes long fits of coughing that can end in a gasp (the whoop) or vomiting, and it can drag on for three months. It is most dangerous for young babies, who may stop breathing instead of coughing. Antibiotics early on stop it spreading. Vaccination of babies, young children and pregnant women is the main protection.",
    student:
      "Whooping cough (pertussis) is a notifiable respiratory infection caused by Bordetella pertussis, a Gram-negative coccobacillus spread by droplets. Catarrhal phase (one to two weeks of coryza, most infectious), paroxysmal phase (weeks of coughing paroxysms with an inspiratory whoop, post-tussive vomiting, and apnoea or cyanosis in young infants) and a long convalescent phase (the hundred-day cough). Suspect it with a cough of two weeks or more plus paroxysms, whoop, post-tussive vomiting, or apnoea in an infant. Tests: nasopharyngeal swab or aspirate for polymerase chain reaction (PCR) or culture early; serology or oral fluid for anti-pertussis toxin IgG later; lymphocytosis on full blood count. Management: admit infants under six months and anyone with apnoea, cyanosis or complications; a macrolide (clarithromycin or azithromycin; erythromycin in pregnancy) if the cough started within the previous 21 days, which reduces spread more than symptoms; notify; exclude from nursery, school or work until 48 hours of antibiotics; prophylaxis for close contacts when a vulnerable person is in the household. Prevention is by the childhood schedule and vaccination in every pregnancy.",
    advanced:
      "The bacterium does not invade: disease is toxin-mediated, and the cough continues long after the organism has been cleared, so antibiotics given late do not shorten it. The mechanism of the paroxysmal cough itself is not established; pertussis toxin explains the lymphocytosis but not clearly the cough. In young infants extreme lymphocytosis causes leucocyte aggregates in the pulmonary vasculature and refractory pulmonary hypertension, the main mechanism of death. Immunity after acellular vaccine wanes within years and protects against disease better than against carriage, which sustains transmission from adolescents and adults to infants.",
  },
  normal: {
    beginner: "The airways are lined with tiny hairs (cilia) that sweep mucus and germs up and out, so the lungs stay clean without much coughing.",
    student:
      "The mucociliary escalator: ciliated respiratory epithelium moves a mucus layer towards the pharynx. Cough is a backup reflex, triggered by airway irritant receptors through the vagus, with a deep inspiration, glottic closure and an explosive expiration.",
    advanced: "Newborns depend on maternal IgG transferred across the placenta in the third trimester until their own vaccine response develops.",
  },
  keyPoints: [
    "Cold-like start, then weeks of coughing fits with whoop or vomiting; well between fits.",
    "Young infants may present with apnoea or cyanosis and no whoop: admit.",
    "Lymphocytosis is the classic blood finding; confirm with nasopharyngeal PCR early, serology or oral fluid later.",
    "Macrolide early to reduce spread; it does little for the cough once paroxysms are established.",
    "Notifiable disease; exclude until 48 hours of antibiotics; protect vulnerable contacts.",
    "Vaccinate infants and every pregnant woman: immunity wanes, so adults are the reservoir.",
  ],
  mechanism: [
    {
      id: "exposure",
      kind: "trigger",
      label: "Bordetella pertussis inhaled by a susceptible person",
      why: {
        beginner: "The germ is coughed out by someone with the illness, often an adult or older child with a lingering cough.",
        student: "Droplet spread with a very high household attack rate. Susceptible: unimmunised or partly immunised infants, and older children and adults whose immunity has waned.",
      },
      claims: ["PAED-WC-010"],
    },
    {
      id: "adhesion",
      kind: "process",
      label: "Bacteria attach to ciliated airway epithelium",
      from: [{ id: "exposure", verb: "allows", type: "causes" }],
      why: {
        beginner: "The germs stick to the hair-like lining of the windpipe and multiply there.",
        student: "Adhesins (filamentous haemagglutinin, pertactin, fimbriae) bind ciliated cells of the nasopharynx and tracheobronchial tree; the organism stays on the surface. Early symptoms are coryzal.",
      },
      claims: ["PAED-WC-010"],
    },
    {
      id: "toxins",
      kind: "process",
      label: "Toxins paralyse cilia and damage the epithelium",
      from: [{ id: "adhesion", verb: "is followed by release of toxins, so", type: "causes" }],
      why: {
        beginner: "The germs release poisons that stop the tiny hairs beating and kill the cells that carry them.",
        student: "Tracheal cytotoxin causes ciliostasis and death of ciliated cells; adenylate cyclase toxin and pertussis toxin impair local phagocyte function.",
      },
      claims: ["PAED-WC-010"],
    },
    {
      id: "mucus",
      kind: "process",
      label: "Thick mucus is retained in inflamed airways",
      from: [{ id: "toxins", verb: "stops mucociliary clearance, so", type: "causes" }],
      predict: "The escalator has stopped and thick mucus is stuck. What is the only way left to clear it, and what will that look like?",
      why: {
        beginner: "With the sweeping hairs gone, sticky mucus collects and can only be shifted by coughing.",
        student: "Loss of ciliary clearance with tenacious secretions and irritable airway receptors. Why the cough is so paroxysmal and prolonged is not fully explained.",
      },
      uncertain: true,
      claims: ["PAED-WC-010"],
    },
    {
      id: "paroxysm",
      kind: "symptom",
      label: "Paroxysmal cough, inspiratory whoop and post-tussive vomiting",
      from: [{ id: "mucus", verb: "triggers", type: "causes" }],
      why: {
        beginner: "A long run of coughs empties the lungs, then the child gasps air in through a tight voice box with a whooping noise and often vomits.",
        student: "Repeated coughs in a single expiration, then forced inspiration through a partly closed glottis (the whoop), with vomiting. Worse at night and after feeds; the child is well between bouts.",
      },
      claims: ["PAED-WC-010"],
    },
    {
      id: "apnoea",
      kind: "sign",
      label: "Apnoea and cyanosis in young infants",
      from: [{ id: "mucus", verb: "in a baby with small airways and immature breathing control causes", type: "causes" }],
      why: {
        beginner: "Tiny babies cannot cough strongly. Instead they may stop breathing and turn blue.",
        student: "Infants under a few months often lack the whoop; apnoea, bradycardia and cyanotic episodes may be the only signs.",
      },
      claims: ["PAED-WC-010"],
    },
    {
      id: "lympho",
      kind: "lab",
      label: "Lymphocytosis",
      from: [{ id: "toxins", verb: "include pertussis toxin, which enters the blood and causes", type: "reveals" }],
      why: {
        beginner: "A blood test shows very many of one type of white cell, because the toxin traps them in the bloodstream.",
        student: "Pertussis toxin ADP-ribosylates inhibitory G proteins, blocking chemokine receptor signalling, so lymphocytes cannot leave the blood for lymphoid tissue. The cells are mature and normal in appearance.",
      },
      claims: ["PAED-WC-010"],
    },
    {
      id: "pressure",
      kind: "complication",
      label: "Pressure effects: subconjunctival haemorrhage, rib fracture, hernia",
      from: [{ id: "paroxysm", verb: "raises chest and venous pressure, causing", type: "risk" }],
      why: {
        beginner: "The force of coughing can burst small blood vessels in the eyes and face, crack a rib or push out a hernia.",
        student: "Raised intrathoracic and venous pressure: subconjunctival and facial petechial haemorrhage, epistaxis, rib fracture, hernias, pneumothorax and, in adults, cough syncope or incontinence.",
      },
      claims: ["PAED-WC-010"],
    },
    {
      id: "severe",
      kind: "complication",
      label: "Pneumonia, seizures, encephalopathy and death in infants",
      from: [
        { id: "apnoea", verb: "with hypoxia leads to", type: "risk" },
        { id: "lympho", verb: "when extreme worsens", type: "worsens" },
      ],
      why: {
        beginner: "Babies can get pneumonia, fits from lack of oxygen and, rarely, die. This is why vaccination in pregnancy matters.",
        student: "Secondary bacterial pneumonia is the commonest serious complication. Hypoxia causes seizures and encephalopathy. Extreme lymphocytosis in infants is associated with pulmonary hypertension and death. Later: weight loss and, rarely, bronchiectasis.",
      },
      claims: ["PAED-WC-010"],
    },
  ],
  mindMap: [
    { label: "Phases", items: ["Catarrhal", "Paroxysmal", "Convalescent"] },
    { label: "Features", items: ["Paroxysmal cough", "Inspiratory whoop", "Post-tussive vomiting", "Apnoea in infants", "Cyanosis", "Well between bouts"] },
    { label: "Tests", items: ["Nasopharyngeal swab PCR", "Culture", "Anti-pertussis toxin IgG serology", "Oral fluid test", "Lymphocytosis"] },
    { label: "Complications", items: ["Pneumonia", "Apnoea", "Seizures", "Encephalopathy", "Pulmonary hypertension", "Subconjunctival haemorrhage", "Rib fracture", "Weight loss"] },
    { label: "Public health", items: ["Notifiable", "Macrolide", "Exclusion until 48 hours of antibiotics", "Contact prophylaxis", "Childhood vaccine", "Vaccine in pregnancy"] },
    { label: "Differentials", items: ["Bronchiolitis", "Viral upper respiratory infection", "Pneumonia", "Asthma", "Inhaled foreign body", "Gastro-oesophageal reflux", "Tuberculosis"] },
  ],
  presentation: {
    symptoms: [
      { text: "A week or two of runny nose and mild cough, then bouts of severe coughing, worse at night", node: "paroxysm", presents: ["cough"], claims: ["PAED-WC-010"] },
      { text: "Inspiratory whoop at the end of a bout (often absent in young infants and adults)", node: "paroxysm" },
      { text: "Vomiting after coughing; poor feeding and weight loss", node: "paroxysm", presents: ["vomiting", "infant-feeding-problems"] },
      { text: "Young infant who stops breathing or turns blue", node: "apnoea", presents: ["cyanosis", "the-sick-child"] },
      { text: "Adult or adolescent with a cough lasting many weeks", node: "exposure" },
    ],
    signs: [
      { text: "Well and afebrile between paroxysms, with a clear chest", node: "mucus" },
      { text: "Subconjunctival haemorrhages or facial petechiae", node: "pressure", presents: ["red-eye", "purpuric-petechial-rash"] },
      { text: "Fever, respiratory distress or focal chest signs suggest secondary pneumonia", node: "severe", presents: ["fever", "breathlessness"] },
      { text: "Seizures or reduced consciousness after severe paroxysms", node: "severe", presents: ["fits-seizures"] },
    ],
    labs: [
      { text: "Raised white cell count with lymphocytosis", node: "lympho" },
      { text: "Bordetella pertussis detected by PCR or culture of a nasopharyngeal sample", node: "adhesion", claims: ["PAED-WC-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment: cough duration, paroxysms, whoop, vomiting, apnoea, immunisation history and contacts",
        shows: {
          beginner: "The pattern of the cough and who else at home is coughing are usually enough to suspect it.",
          student: "A cough of two weeks or more with paroxysms, whoop, post-tussive vomiting, or apnoea in an infant, makes the clinical diagnosis. Ask about the mother's vaccination in pregnancy and vulnerable household contacts.",
        },
        node: "paroxysm",
        claims: ["PAED-WC-001"],
      },
      { test: "Full blood count; oxygen saturation; chest X-ray if pneumonia is suspected", shows: "Lymphocytosis supports the diagnosis and a very high count in an infant marks severity; X-ray looks for consolidation.", node: "lympho", claims: ["PAED-WC-020"] },
    ],
    confirmatory: [
      { test: "Nasopharyngeal swab or aspirate for PCR (and culture) early in the illness", shows: "Detects the organism while it is still present, in the first weeks. Sensitivity falls with time and after antibiotics.", node: "adhesion", claims: ["PAED-WC-020"] },
    ],
    definitive: [
      { test: "Anti-pertussis toxin IgG in serum, or in oral fluid for children and young people, later in the illness", shows: "Confirms recent infection once the organism can no longer be detected. Not interpretable soon after vaccination or in young infants, who carry maternal antibody. The choice of test by age and cough duration follows public health guidance.", node: "lympho", claims: ["PAED-WC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Admit infants under six months who are unwell, and anyone with apnoea, cyanosis, significant breathing difficulty, feeding difficulty or complications such as pneumonia or seizures; nurse with respiratory isolation, monitoring, oxygen and gentle suction as needed", claims: ["PAED-WC-001", "PAED-WC-020"] },
    ],
    firstLine: [
      { action: "Macrolide antibiotic if cough onset was within the previous 21 days: clarithromycin for young infants, azithromycin or clarithromycin for older children and adults, erythromycin in pregnancy; co-trimoxazole if macrolides cannot be used", claims: ["PAED-WC-001", "PAED-WC-020"] },
      { action: "Notify the local health protection team by phone within 24 hours of clinical suspicion, without waiting for laboratory confirmation", claims: ["PAED-WC-001"] },
      { action: "Advice: rest, fluids, paracetamol or ibuprofen for comfort; the cough may last weeks to months despite antibiotics; stay away from nursery, school or work until 48 hours of antibiotics have been taken, or for 21 days from the start of the cough if untreated", claims: ["PAED-WC-001"] },
    ],
    definitive: [
      { action: "Antibiotic prophylaxis for close contacts when there is a vulnerable person in the household (such as an unimmunised infant or a woman in late pregnancy), guided by the health protection team", claims: ["PAED-WC-001", "PAED-WC-020"] },
      { action: "Complete or catch up the routine immunisations of the patient and contacts; offer pertussis vaccine in every pregnancy", claims: ["PAED-WC-001", "PAED-WC-020"] },
    ],
    escalation: [
      { action: "Recurrent apnoea, respiratory failure, very high lymphocyte count or suspected pulmonary hypertension in an infant: paediatric intensive care", claims: ["PAED-WC-020"] },
      { action: "Treat secondary bacterial pneumonia; reassess if the cough persists beyond the expected course or the child fails to thrive", claims: ["PAED-WC-020"] },
    ],
  },
  reasoning: [
    { answer: "Ciliated epithelium sweeps mucus out of the airways; cough is the backup; newborns rely on maternal antibody." },
    { answer: "Bordetella pertussis sticks to ciliated cells and releases toxins that stop the cilia and kill the cells." },
    { answer: "Mucus is retained and cleared only by paroxysmal coughing; pertussis toxin causes lymphocytosis; infants become apnoeic and hypoxic." },
    { answer: "A cold, then weeks of coughing fits with whoop or vomiting in a child who is well between them; apnoea or cyanosis in a young infant; a long cough in an adult." },
    { answer: "Bronchiolitis, viral infection, pneumonia, asthma, inhaled foreign body, reflux and tuberculosis." },
    { answer: "Apnoea, cyanosis, age under six months, poor feeding, seizures, pneumonia or a very high lymphocyte count." },
    { answer: "Support the child through the paroxysmal phase, and use antibiotics, notification, exclusion and vaccination to stop transmission to infants." },
    { answer: "A young or unwell infant needs admission; presentation after the treatment window means antibiotics add little; a vulnerable contact at home triggers prophylaxis." },
  ],
  twist: {
    change: "The patient is instead a 14-year-old, fully immunised in early childhood, who has had coughing bouts with vomiting for six weeks and is otherwise well. His baby sister is three weeks old.",
    consequence: "Waning immunity makes pertussis likely. PCR may now be negative, so confirmation is by antibody testing, and antibiotics will not help his cough at this stage. The priority shifts to his sister: notify, and arrange prophylaxis for the vulnerable infant and household as advised by the health protection team.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why whooping cough causes prolonged paroxysms of coughing and a lymphocytosis even though the bacterium does not invade the lung or the blood.",
      prompt: "Think about what the toxins do locally and at a distance.",
      keyPoints: ["Adhesion to ciliated epithelium", "Tracheal cytotoxin: ciliostasis and cell death", "Mucus retention cleared only by cough", "Pertussis toxin inhibits G protein signalling", "Lymphocytes cannot leave the blood"],
      model: "Bordetella pertussis attaches to ciliated respiratory epithelium and stays on the surface. Its toxins paralyse and destroy ciliated cells, so thick mucus cannot be cleared by the mucociliary escalator and provokes violent runs of coughing that continue until the epithelium regenerates. Pertussis toxin is absorbed and blocks chemokine receptor signalling through inhibitory G proteins, so lymphocytes are trapped in the circulation and the count rises.",
      rule: "A toxin disease of the airway surface.",
    },
    q2: {
      kind: "recognition",
      stem: "A 6-week-old baby is brought in after two episodes at home in which she stopped breathing and went blue. She has had a runny nose for a week and a few choking coughs. She is afebrile with a clear chest. Her father has had a cough for a month.",
      prompt: "What diagnosis must be considered, and what should happen now?",
      keyPoints: ["Young unimmunised infant", "Apnoea and cyanosis without whoop", "Coughing adult contact", "Admit and monitor", "Nasopharyngeal PCR, macrolide, notify"],
      model: "Pertussis: young infants often present with apnoea and cyanosis without the whoop, and an adult with a prolonged cough is the usual source. Admit for monitoring, send a nasopharyngeal sample for PCR and a full blood count, start a macrolide, notify the health protection team and arrange treatment of the household.",
      answerLabel: "Pertussis presenting with apnoea",
      rule: "Apnoea in a young infant with a coughing adult at home: pertussis.",
    },
    q3: {
      kind: "investigation",
      stem: "A 3-month-old has had a paroxysmal cough with post-tussive vomiting for eight days.",
      lead: "Which test is most appropriate to confirm the diagnosis?",
      options: [
        { text: "Nasopharyngeal swab for Bordetella pertussis PCR", why: "Correct. Early in the illness the organism is still present; PCR is sensitive and fast." },
        { text: "Anti-pertussis toxin IgG serology", why: "Used later in the illness and unreliable in young infants because of maternal antibody.", errorType: "sequencing" },
        { text: "Throat swab for routine culture", why: "The wrong site and medium; the organism lives on ciliated nasopharyngeal epithelium.", errorType: "knowledge" },
        { text: "Blood culture", why: "The organism does not invade the blood.", errorType: "mechanism" },
        { text: "Sputum for acid-fast bacilli", why: "A test for tuberculosis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Detect the organism early with nasopharyngeal PCR or culture; detect the antibody response later.",
      rule: "Early: find the bug. Late: find the antibody.",
    },
    q4: {
      kind: "management",
      stem: "A 4-year-old has had coughing paroxysms with a whoop for ten days. She is well between bouts, feeding normally and has normal oxygen saturation. Pertussis is suspected clinically.",
      lead: "Which is the most appropriate management?",
      options: [
        { text: "Oral macrolide, notify the health protection team, and keep off nursery until 48 hours of antibiotics", why: "Correct. Early antibiotics reduce infectivity; notification is on suspicion." },
        { text: "Oral amoxicillin for five days", why: "Not effective against Bordetella pertussis.", errorType: "knowledge" },
        { text: "Await swab results before treating or notifying", why: "Treatment and notification should not wait for confirmation.", errorType: "sequencing" },
        { text: "Codeine linctus to suppress the cough", why: "Cough suppressants do not help and codeine is unsafe in children.", errorType: "application" },
        { text: "Admit for intravenous antibiotics", why: "A well older child is managed at home; admission is for young infants and complications.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "A macrolide early in the illness mainly protects others. Explain that the cough may persist for weeks.",
      rule: "Macrolide, notify, 48 hours off.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 2-month-old has had coryza for a week followed by bouts of repeated coughing ending in vomiting. Between bouts she is settled with no wheeze or crackles. Temperature is normal. The white cell count is raised with a marked lymphocytosis.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Pertussis", why: "Correct. Paroxysms with post-tussive vomiting, a clear chest between bouts and lymphocytosis." },
        { text: "Bronchiolitis", why: "Gives persistent tachypnoea, wheeze and fine crackles, not a clear chest between bouts.", errorType: "discrimination" },
        { text: "Bacterial pneumonia", why: "Expect fever, respiratory distress, focal signs and a neutrophilia.", errorType: "discrimination" },
        { text: "Gastro-oesophageal reflux", why: "Vomiting follows feeds, not coughing paroxysms, and does not raise lymphocytes.", errorType: "reading" },
        { text: "Croup", why: "A barking cough with stridor in an older infant or toddler.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Well between paroxysms plus lymphocytosis points to pertussis rather than a viral lower respiratory infection.",
      rule: "Fits of cough, clear chest, high lymphocytes: pertussis.",
    },
  },
  levels: {
    "Bordetella pertussis inhaled by a susceptible person": { beginner: "The germ is breathed in" },
    "Bacteria attach to ciliated airway epithelium": { beginner: "Germs stick to the airway lining" },
    "Toxins paralyse cilia and damage the epithelium": { beginner: "Poisons stop the sweeping hairs" },
    "Thick mucus is retained in inflamed airways": { beginner: "Sticky mucus gets stuck" },
    "Paroxysmal cough, inspiratory whoop and post-tussive vomiting": { beginner: "Coughing fits, a whoop, then being sick" },
    "Apnoea and cyanosis in young infants": { beginner: "Babies stop breathing and go blue" },
    "Lymphocytosis": { beginner: "Very high white cell count" },
    "Pressure effects: subconjunctival haemorrhage, rib fracture, hernia": { beginner: "Burst eye vessels, cracked ribs" },
    "Pneumonia, seizures, encephalopathy and death in infants": { beginner: "Pneumonia, fits and danger to life in babies" },
  },
  enquiry: {
    opening: "Whooping cough has returned in countries with high vaccine uptake, and it comes back in cycles every few years.",
    questions: [
      {
        question: "Why does pertussis keep resurging in well-vaccinated populations?",
        status: "debated",
        answer: {
          beginner: "Protection from the vaccine fades after some years, so teenagers and adults can catch it again, often mildly, and pass it to babies too young to be vaccinated. That is why pregnant women are vaccinated: their antibodies cross to the baby.",
          student: "Several explanations are offered, probably acting together: immunity after acellular vaccines wanes faster than after the older whole-cell vaccines; acellular vaccines protect against disease better than against colonisation and transmission; PCR has increased detection; and circulating strains have changed. Maternal vaccination bypasses the problem by giving the newborn passive antibody.",
          advanced: "Animal challenge work suggests acellular vaccination prevents symptoms but not nasopharyngeal carriage, consistent with a Th2-skewed response instead of the Th1 and Th17 response induced by infection or whole-cell vaccine. Strains lacking pertactin, a vaccine antigen, have spread in several countries, which suggests vaccine-driven selection, though their clinical effect is uncertain. How much each factor contributes is unresolved, and maternal antibody may blunt the infant's own vaccine response to a degree whose clinical importance is unclear.",
        },
        discriminate: "If waning immunity dominates, cases should cluster by years since the last dose within birth cohorts; if failure to block transmission dominates, recently vaccinated contacts should still carry and pass on the organism without symptoms.",
        limits: "Carriage data come largely from animal models, surveillance is biased by testing practice, and no specific figures are quoted here.",
        claims: ["PAED-WC-010"],
      },
    ],
  },
  sources: [S.cksPertussis, S.ukGuidance, S.textbook],
  claims: [
    { id: "PAED-WC-010", text: "Bordetella pertussis microbiology and droplet spread; adhesins and toxins (tracheal cytotoxin, pertussis toxin, adenylate cyclase toxin); loss of mucociliary clearance; catarrhal, paroxysmal and convalescent phases; whoop, post-tussive vomiting and infant apnoea; mechanism of lymphocytosis; pressure complications, pneumonia, seizures, encephalopathy and pulmonary hypertension in infants; waning immunity and proposed reasons for resurgence. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PAED-WC-001", text: "Whooping cough (Bordetella pertussis) spreads by respiratory secretions; incubation about 7 to 10 days; untreated people are infectious for 21 days from cough onset. Phases: catarrhal 1 to 2 weeks, paroxysmal about 1 week (paroxysms, whoop, post-tussive vomiting; infants may have apnoea), convalescent 2 to 3 weeks. Infants under 6 months have high rates of severe illness and death. Suspect with an acute cough of 14 days or more plus paroxysms, whoop, post-tussive vomiting or apnoea, or typical features with a confirmed contact in the previous 21 days. Notifiable: phone the health protection team within 24 hours. Admit life-threatening infection or complications, with a low threshold at 6 months or younger. Antibiotics if cough onset was within 21 days; manage close contacts; complete vaccinations. Exclusion until 48 hours of appropriate antibiotics, or 21 days from cough onset if untreated.", source: "nice-cks-whooping-cough", locator: "CKS Whooping cough: Summary", review: "unreviewed" },
    { id: "PAED-WC-020", text: "Full blood count, oximetry and chest X-ray; PCR and culture early and anti-pertussis toxin IgG later; macrolide choice by age and pregnancy and co-trimoxazole alternative; contact prophylaxis details; pertussis vaccine in pregnancy; intensive care criteria in infants. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
