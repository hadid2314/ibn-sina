import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Acute pharyngitis and tonsillitis. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are not yet checked against NICE.
 * Peritonsillar abscess (quinsy) and the wider upper respiratory tract infections have their own pages.
 */
export const pharyngitisTonsillitis: TopicPage = {
  slug: "pharyngitis-tonsillitis",
  vignette: {
    text:
      "A 19-year-old student has had a very sore throat for two days, with fever and pain on swallowing. She has no cough and no runny nose. Her temperature is 38.6 °C. Both tonsils are red and swollen with white patches, and there are tender lumps below the angle of the jaw on both sides. She can open her mouth fully, swallows her saliva and speaks normally.",
    question: "Which features make a bacterial cause more likely, and which findings would make you worry about something more than a simple throat infection?",
    reveal:
      "Acute tonsillitis, with features that raise the chance of group A streptococcus: fever, pus on the tonsils, tender neck glands, a short history and no cough. Most sore throats are viral and settle within about a week whatever is done. With this cluster an antibiotic is reasonable, and phenoxymethylpenicillin is the usual choice. Difficulty opening the mouth, one-sided swelling, drooling, a muffled voice or noisy breathing would point to an abscess or a threatened airway and need same-day hospital assessment.",
  },
  summary: {
    beginner:
      "A sore throat is usually caused by a virus that inflames the back of the throat and the tonsils. It hurts to swallow and there may be a fever. Most people get better within about a week with fluids and pain relief. A smaller number have a bacterial infection, where an antibiotic can help a little. Trouble breathing, drooling or being unable to open the mouth are emergencies.",
    student:
      "Acute pharyngitis is inflammation of the pharynx; tonsillitis is the same process centred on the palatine tonsils. Most cases are viral (rhinovirus, adenovirus, Epstein-Barr virus (EBV)); the main bacterial cause is group A beta-haemolytic streptococcus (GAS, Streptococcus pyogenes). Clinical scores (FeverPAIN, Centor) estimate the likelihood of streptococcal infection and guide whether to give no antibiotic, a delayed prescription or an immediate one. Phenoxymethylpenicillin is first choice; clarithromycin if penicillin allergic. Avoid amoxicillin when glandular fever is possible because it causes a widespread rash. Complications: peritonsillar abscess (quinsy), deep neck space infection, otitis media, and rarely rheumatic fever or post-streptococcal glomerulonephritis. Tonsillectomy is considered for frequent, disabling, well-documented recurrent tonsillitis.",
    advanced:
      "The viral versus bacterial split is less clean than the scores suggest: clinical features overlap, streptococcal carriage is common in children so a positive swab does not prove causation, and Fusobacterium necrophorum is recognised in adolescents and young adults. Antibiotics shorten symptoms by less than a day on average and their effect on suppurative complications is small in absolute terms, so the decision is about modest benefit against resistance and side effects. Non-suppurative complications are immune mediated (molecular mimicry in rheumatic fever, immune complex deposition in glomerulonephritis) and are now rare in the UK.",
  },
  normal: {
    beginner: "The tonsils are two lumps of immune tissue at the back of the throat. They sample germs that are breathed in or swallowed and help the body learn to fight them.",
    student:
      "The palatine tonsils, adenoid and lingual tonsil form Waldeyer's ring of mucosa-associated lymphoid tissue. Crypts in the tonsil surface increase the area for antigen sampling. Lymph drains to the jugulodigastric node behind the angle of the mandible. Sensation is carried mainly by the glossopharyngeal nerve, which also supplies the middle ear.",
    advanced: "The same crypts that aid antigen sampling retain debris and bacteria, which is one explanation for recurrent infection. The shared glossopharyngeal supply explains referred otalgia in tonsillar disease.",
  },
  keyPoints: [
    "Most sore throats are viral and settle within about a week.",
    "Fever, tonsillar exudate, tender anterior cervical nodes and no cough favour group A streptococcus.",
    "Phenoxymethylpenicillin is first choice when an antibiotic is indicated; avoid amoxicillin if glandular fever is possible.",
    "Trismus, unilateral swelling, drooling, muffled voice or stridor: same-day hospital assessment.",
    "Sore throat with fever in someone taking carbimazole, clozapine or chemotherapy: urgent full blood count.",
  ],
  mechanism: [
    {
      id: "pathogen",
      kind: "trigger",
      label: "Respiratory virus or group A streptococcus reaches the throat",
      why: {
        beginner: "Germs spread in droplets from coughs and sneezes and on hands.",
        student: "Viruses cause most cases. Group A streptococcus is the main bacterial cause, commoner in school-age children and young adults and in close contacts.",
      },
      claims: ["ENT-PT-010"],
    },
    {
      id: "infection",
      kind: "process",
      label: "Infection of the pharyngeal mucosa and tonsillar crypts",
      from: [{ id: "pathogen", verb: "attaches to and invades", type: "causes" }],
      why: {
        beginner: "The germs settle on the lining of the throat and in the pits of the tonsils and multiply.",
        student: "Viruses replicate in epithelial cells; streptococci adhere using surface proteins and resist phagocytosis with M protein.",
      },
      claims: ["ENT-PT-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Acute inflammation: vasodilatation, oedema, neutrophil exudate",
      from: [{ id: "infection", verb: "triggers", type: "causes" }],
      predict: "Blood vessels widen and leak, and white cells arrive. What will you see when you look in the throat?",
      why: {
        beginner: "The body sends extra blood and white cells to fight the germs. That makes the throat red, swollen and sore.",
        student: "Cytokines and prostaglandins cause hyperaemia, oedema and neutrophil migration; bradykinin and prostaglandins sensitise pain fibres.",
      },
      claims: ["ENT-PT-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Sore throat and painful swallowing",
      from: [{ id: "inflammation", verb: "sensitises nerve endings, felt as", type: "causes" }],
      why: {
        beginner: "Swallowing squeezes the swollen, tender tissue. The pain can be felt in the ear because the throat and ear share a nerve.",
        student: "Odynophagia from inflamed mucosa; referred otalgia through the glossopharyngeal nerve.",
      },
      claims: ["ENT-PT-010"],
    },
    {
      id: "exudate",
      kind: "sign",
      label: "Red swollen tonsils with exudate and tender cervical nodes",
      from: [{ id: "inflammation", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "White patches are pus on the tonsil surface. The glands in the neck swell as they filter the infection.",
        student: "Purulent exudate and tender jugulodigastric nodes raise the probability of streptococcal infection but also occur with EBV and adenovirus.",
      },
      claims: ["ENT-PT-010"],
    },
    {
      id: "fever",
      kind: "symptom",
      label: "Fever and malaise",
      from: [{ id: "inflammation", verb: "releases cytokines that cause", type: "causes" }],
      why: "Interleukin-1, interleukin-6 and tumour necrosis factor raise the hypothalamic set point through prostaglandin E2.",
      claims: ["ENT-PT-010"],
    },
    {
      id: "swab",
      kind: "lab",
      label: "Group A streptococcus on throat swab or rapid antigen test",
      from: [{ id: "infection", verb: "can be shown by", type: "reveals" }],
      why: {
        beginner: "A swab can find the bacterium, but some healthy people carry it, so the test is not used for everyone.",
        student: "Swabs are not routine: they do not separate infection from carriage and seldom change management. Clinical scoring is used instead.",
      },
      claims: ["ENT-PT-020"],
    },
    {
      id: "quinsy",
      kind: "complication",
      label: "Spread beyond the tonsil: peritonsillar abscess, deep neck infection",
      from: [{ id: "infection", verb: "can spread locally, causing", type: "risk" }],
      why: {
        beginner: "Occasionally pus collects beside the tonsil. This causes severe one-sided pain and difficulty opening the mouth.",
        student: "Pus between the tonsillar capsule and the superior constrictor irritates the pterygoid muscles (trismus) and displaces the uvula.",
      },
      claims: ["ENT-PT-010"],
    },
    {
      id: "immune",
      kind: "complication",
      label: "Rheumatic fever and post-streptococcal glomerulonephritis",
      from: [{ id: "pathogen", verb: "if streptococcal, weeks later can provoke", type: "risk" }],
      why: {
        beginner: "Rarely the immune response to the bacterium goes on to damage the heart, joints or kidneys.",
        student: "Antibodies cross-react with cardiac and other tissues (rheumatic fever); immune complexes deposit in glomeruli (glomerulonephritis). Both are now rare in the UK.",
      },
      claims: ["ENT-PT-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Rhinovirus, coronavirus, adenovirus", "Epstein-Barr virus", "Group A streptococcus", "Fusobacterium in young adults", "Rare: diphtheria, gonococcus, primary HIV"] },
    { label: "Features favouring streptococcus", items: ["Fever", "Tonsillar exudate", "Tender anterior cervical nodes", "No cough or coryza", "Short history, severe inflammation"] },
    { label: "Red flags", items: ["Stridor or breathing difficulty", "Drooling", "Trismus", "Unilateral swelling", "Muffled voice", "Dehydration", "Immunosuppression or neutropenia risk"] },
    { label: "Management", items: ["Paracetamol or ibuprofen, fluids", "No antibiotic, delayed or immediate by score", "Phenoxymethylpenicillin", "Clarithromycin if penicillin allergic", "Tonsillectomy for recurrent disease"] },
    { label: "Complications", items: ["Quinsy", "Parapharyngeal or retropharyngeal abscess", "Otitis media", "Scarlet fever", "Rheumatic fever", "Glomerulonephritis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sore throat, worse on swallowing", node: "pain", presents: ["sore-throat", "swallowing-problems"] },
      { text: "Fever, headache, malaise; abdominal pain and vomiting in children", node: "fever", presents: ["fever"] },
      { text: "Earache with a normal ear (referred pain)", node: "pain", presents: ["painful-ear"] },
      { text: "Cough, runny nose, hoarseness or conjunctivitis suggest a virus", node: "pathogen", presents: ["cough"] },
    ],
    signs: [
      { text: "Red, enlarged tonsils with or without exudate", node: "exudate" },
      { text: "Tender anterior cervical lymph nodes", node: "exudate", presents: ["lymphadenopathy"] },
      { text: "Fine sandpaper rash and strawberry tongue: scarlet fever", node: "pathogen", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Trismus, uvula pushed to one side, drooling or muffled voice: abscess or airway threat", node: "quinsy" },
    ],
    labs: [
      { text: "Usually none needed", node: "swab", claims: ["ENT-PT-001"] },
      { text: "Atypical lymphocytes and a positive heterophile antibody test in glandular fever", node: "pathogen" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment with a FeverPAIN or Centor score",
        shows: {
          beginner: "A short checklist of features estimates how likely a bacterial infection is.",
          student: "FeverPAIN: fever, purulence, attendance within three days, severely inflamed tonsils, no cough or coryza. Centor: tonsillar exudate, tender anterior cervical nodes, history of fever, absence of cough. Higher scores mean a higher chance of streptococcus.",
        },
        node: "exudate",
        claims: ["ENT-PT-020"],
      },
      { test: "Assessment of airway, hydration and ability to swallow", shows: "Identifies the few who need hospital rather than home care.", node: "quinsy", claims: ["ENT-PT-020"] },
    ],
    confirmatory: [
      { test: "Throat swab or rapid antigen test (selected cases only)", shows: "Not routine. Useful in suspected scarlet fever outbreaks, treatment failure, high-risk groups or when a notifiable infection is suspected.", node: "swab", claims: ["ENT-PT-001","ENT-PT-020"] },
      { test: "Full blood count and glandular fever test when the illness is prolonged or severe in a teenager or young adult", shows: "Lymphocytosis with atypical lymphocytes; heterophile antibody or EBV serology.", node: "pathogen", claims: ["ENT-PT-020"] },
    ],
    definitive: [
      { test: "Urgent full blood count if taking a medicine that can cause agranulocytosis (carbimazole, clozapine, chemotherapy)", shows: "Neutropenia presenting as sore throat and fever is an emergency.", node: "fever", claims: ["ENT-PT-020"] },
      { test: "Contrast CT of the neck if deep neck space infection is suspected", shows: "Abscess and its relation to the airway and great vessels.", node: "quinsy", claims: ["ENT-PT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stridor, drooling, severe trismus or respiratory distress: do not examine the throat with instruments; call senior anaesthetic and ENT help and admit", claims: ["ENT-PT-020"] },
      { action: "Unable to swallow fluids or systemically very unwell: admit for intravenous fluids, analgesia and antibiotics", claims: ["ENT-PT-001","ENT-PT-020"] },
    ],
    firstLine: [
      { action: "Explain the usual course (about a week), regular paracetamol or ibuprofen, fluids; medicated lozenges give small relief", claims: ["ENT-PT-001"] },
      { action: "FeverPAIN 0 to 1 or Centor 0 to 2: no antibiotic. FeverPAIN 2 to 3: no antibiotic or a back-up prescription to use if no better in 3 to 5 days. High score (FeverPAIN 4 to 5 or Centor 3 to 4): consider an immediate or back-up antibiotic", claims: ["ENT-PT-001"] },
      { action: "Antibiotic choice: phenoxymethylpenicillin for 5 to 10 days; clarithromycin for 5 days if penicillin allergic (erythromycin in pregnancy). Avoid amoxicillin if glandular fever is possible", claims: ["ENT-PT-001","ENT-PT-020"] },
    ],
    definitive: [
      { action: "Glandular fever: supportive care; avoid contact sports for some weeks because of the risk of splenic rupture", claims: ["ENT-PT-020"] },
      { action: "Scarlet fever: antibiotic treatment and notification to the health protection team", claims: ["ENT-PT-020"] },
    ],
    escalation: [
      { action: "Refer to ENT for consideration of tonsillectomy when episodes are frequent, disabling and documented: seven or more in one year, five or more a year for two years, or three or more a year for three years", claims: ["ENT-PT-020"] },
      { action: "Suspected quinsy or deep neck space infection: same-day ENT referral", claims: ["ENT-PT-020"] },
      { action: "Persistent unilateral tonsillar enlargement or ulceration, especially in an adult: urgent referral to exclude malignancy", claims: ["ENT-PT-020"] },
    ],
  },
  reasoning: [
    { answer: "The tonsils and pharyngeal mucosa sample inhaled and swallowed antigens and mount local immune responses." },
    { answer: "A virus, or less often group A streptococcus, infects the mucosa and tonsillar crypts and provokes acute inflammation." },
    { answer: "Swelling, exudate and cytokine release cause pain, fever and tender nodes; rarely infection spreads beside the tonsil or the immune response damages heart or kidney." },
    { answer: "Sore throat with painful swallowing and fever; exudate, tender anterior cervical nodes and no cough favour streptococcus." },
    { answer: "Glandular fever, quinsy, epiglottitis, scarlet fever, deep neck space infection, agranulocytosis, and tonsillar cancer or lymphoma if unilateral and persistent." },
    { answer: "Stridor, drooling, trismus, muffled voice, unilateral bulging, dehydration, or sore throat in someone at risk of neutropenia." },
    { answer: "Most cases need only analgesia and fluids. Antibiotics give a small benefit, so they are targeted with a clinical score, using a narrow-spectrum penicillin." },
    { answer: "Airway threat or inability to swallow means hospital. Possible glandular fever means no amoxicillin. Frequent documented recurrences prompt a tonsillectomy discussion." },
  ],
  twist: {
    change: "The same student takes carbimazole for Graves' disease, started six weeks ago.",
    consequence: "Sore throat and fever on carbimazole may be the first sign of agranulocytosis. She should stop the medicine and have an urgent full blood count the same day; if neutropenic she needs hospital treatment for neutropenic sepsis rather than oral penicillin at home.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with tonsillitis may complain of earache when the ear looks normal.",
      prompt: "Which nerve supplies both areas?",
      keyPoints: ["Inflamed tonsil stimulates pain fibres", "Tonsil and oropharynx supplied by the glossopharyngeal nerve", "The same nerve supplies the middle ear through its tympanic branch", "The brain localises the pain to the ear: referred otalgia"],
      model: "Pain fibres from the tonsil travel in the glossopharyngeal nerve, whose tympanic branch also supplies the middle ear. Because both inputs converge centrally, pain arising in the tonsil can be felt in the ear. A normal eardrum with earache should prompt a look at the throat.",
      rule: "Earache with a normal ear: look in the throat.",
    },
    q2: {
      kind: "recognition",
      stem: "A 17-year-old has had a sore throat for ten days with marked fatigue. Both tonsils are large with a white membrane, there are enlarged nodes at the back as well as the front of the neck, and the spleen tip is palpable.",
      prompt: "What is the likely diagnosis and which antibiotic must be avoided?",
      keyPoints: ["Prolonged course and fatigue", "Posterior cervical lymphadenopathy", "Splenomegaly", "Glandular fever (EBV)", "Avoid amoxicillin: widespread rash"],
      model: "Glandular fever from Epstein-Barr virus. Confirm with a full blood count (atypical lymphocytes) and a heterophile antibody test or EBV serology. Treatment is supportive. Amoxicillin and ampicillin cause a florid maculopapular rash and should be avoided, and contact sports are avoided while the spleen is enlarged.",
      answerLabel: "Glandular fever",
      rule: "Long sore throat, posterior nodes, big spleen: think EBV.",
    },
    q3: {
      kind: "management",
      stem: "A 24-year-old has a two-day sore throat, a temperature of 38.5 °C, pus on both tonsils, tender anterior cervical nodes and no cough. She swallows fluids and has no drug allergies.",
      lead: "Which antibiotic is the most appropriate if one is prescribed?",
      options: [
        { text: "Phenoxymethylpenicillin", why: "Correct. Narrow spectrum and active against group A streptococcus." },
        { text: "Amoxicillin", why: "Broader than needed and causes a rash if the illness is glandular fever.", errorType: "application" },
        { text: "Co-amoxiclav", why: "Unnecessarily broad for a streptococcal sore throat.", errorType: "knowledge" },
        { text: "Ciprofloxacin", why: "Poor streptococcal cover and not used for sore throat.", errorType: "knowledge" },
        { text: "Clarithromycin", why: "Reserved for people with penicillin allergy.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "A high clinical score makes streptococcus more likely. When an antibiotic is used, a narrow-spectrum penicillin is first choice.",
      rule: "Streptococcal sore throat: penicillin V.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 30-year-old has a sore throat for five days that is now much worse on the right. He can open his mouth only two finger-breadths, his voice is muffled and the uvula is pushed to the left.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Peritonsillar abscess", why: "Correct. Unilateral pain, trismus, muffled voice and uvular deviation." },
        { text: "Uncomplicated bacterial tonsillitis", why: "Usually bilateral, without trismus or uvular deviation.", errorType: "discrimination" },
        { text: "Glandular fever", why: "Bilateral membranous tonsillitis with generalised nodes and fatigue.", errorType: "discrimination" },
        { text: "Acute epiglottitis", why: "The oropharynx often looks nearly normal; drooling and stridor dominate.", errorType: "discrimination" },
        { text: "Viral pharyngitis", why: "Mild, with cough and coryza and no trismus.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Trismus and uvular deviation mean pus beside the tonsil. This needs same-day ENT drainage and antibiotics.",
      rule: "Trismus plus deviated uvula: quinsy.",
    },
    q5: {
      kind: "management",
      stem: "A 6-year-old has had a sore throat for one day with a runny nose and cough. Temperature is 37.6 °C. The throat is red without exudate, there are no enlarged nodes and the child is drinking well.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Explain the likely course and advise paracetamol or ibuprofen and fluids", why: "Correct. A viral picture with a low score needs no antibiotic." },
        { text: "Immediate phenoxymethylpenicillin", why: "Cough and coryza without exudate make streptococcus unlikely.", errorType: "application" },
        { text: "Throat swab and await the result before any advice", why: "Swabs are not routine and carriage is common in children.", errorType: "knowledge" },
        { text: "Refer for tonsillectomy", why: "Surgery is for frequent, documented recurrent tonsillitis.", errorType: "threshold" },
        { text: "Admit for intravenous antibiotics", why: "The child is well and drinking.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Features of a cold with a low clinical score indicate a self-limiting viral illness. Give safety-net advice about breathing, drooling and fluid intake.",
      rule: "Cough and coryza: virus, not penicillin.",
    },
  },
  levels: {
    "Respiratory virus or group A streptococcus reaches the throat": { beginner: "A virus or a bacterium reaches the throat" },
    "Infection of the pharyngeal mucosa and tonsillar crypts": { beginner: "Germs settle in the throat lining and tonsils" },
    "Acute inflammation: vasodilatation, oedema, neutrophil exudate": { beginner: "The throat becomes red, swollen and coated" },
    "Sore throat and painful swallowing": { beginner: "Sore throat, hurts to swallow" },
    "Red swollen tonsils with exudate and tender cervical nodes": { beginner: "Red tonsils with white patches, sore neck glands" },
    "Fever and malaise": { beginner: "Temperature and feeling unwell" },
    "Group A streptococcus on throat swab or rapid antigen test": { beginner: "A swab can find the bacterium" },
    "Spread beyond the tonsil: peritonsillar abscess, deep neck infection": { beginner: "Pus can collect beside the tonsil" },
    "Rheumatic fever and post-streptococcal glomerulonephritis": { beginner: "Rare later damage to heart or kidneys" },
  },
  enquiry: {
    opening: "Tonsillitis is one of the commonest reasons for an antibiotic, yet the medicine changes the course of the illness surprisingly little.",
    questions: [
      {
        question: "If a bacterium causes some sore throats, why do antibiotics shorten the illness by so little?",
        status: "established",
        answer: {
          beginner: "The body clears most throat infections by itself within a week. The soreness comes largely from the body's own inflammation, which carries on for a while even after the germs are being killed.",
          student: "Most sore throats are viral, so an antibiotic cannot help. Even in streptococcal infection the immune response is already controlling the organism by the time treatment starts, and symptoms reflect inflammation rather than bacterial load. The average gain is under a day of symptoms, which is why scoring and delayed prescriptions are used.",
          advanced: "The historical case for treating every streptococcal throat was prevention of rheumatic fever. Where rheumatic fever is now rare the number needed to treat to prevent one case is very large, and the balance shifts towards resistance, adverse effects and medicalisation. In populations with a high incidence of rheumatic heart disease the balance is different and treatment thresholds are lower.",
        },
        discriminate: "Would a point-of-care test that separates true streptococcal infection from carriage select the people who benefit, better than a clinical score does?",
        limits: "Trials are mostly in primary care in high-income countries and may not apply to populations where rheumatic fever remains common.",
        claims: ["ENT-PT-010", "ENT-PT-020"],
      },
    ],
  },
  sources: [S.ng84, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENT-PT-010", text: "Waldeyer's ring and glossopharyngeal innervation, viral and streptococcal causes of pharyngitis and tonsillitis, acute inflammation as the basis of symptoms and signs, referred otalgia, features of glandular fever and scarlet fever, suppurative spread to the peritonsillar and deep neck spaces, and the immune basis of rheumatic fever and post-streptococcal glomerulonephritis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENT-PT-001", text: "NG84: acute sore throat is self-limiting (about 1 week); use FeverPAIN or Centor. FeverPAIN 0 to 1 or Centor 0 to 2: no antibiotic. FeverPAIN 2 to 3: no antibiotic or back-up prescription (use if no improvement in 3 to 5 days). FeverPAIN 4 to 5 or Centor 3 to 4: immediate or back-up antibiotic. Systemically very unwell or high risk: immediate antibiotic. Refer to hospital for severe systemic infection or suppurative complications (quinsy, parapharyngeal or retropharyngeal abscess, Lemierre syndrome). Rapid strep A tests are not for routine use. Adults: phenoxymethylpenicillin 5 to 10 days; clarithromycin 5 days if allergic (erythromycin in pregnancy). Paracetamol or ibuprofen, fluids, medicated lozenges for some adults.", source: "nice-ng84", locator: "Recommendations 1.1.3 to 1.1.13, 1.2.1 to 1.2.3, 1.3.1 (table 1)", review: "unreviewed" },
    { id: "ENT-PT-020", text: "Airway assessment; glandular fever tests; agranulocytosis on carbimazole or clozapine; deep neck imaging; scarlet fever notification; tonsillectomy criteria (SIGN); unilateral tonsil referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
