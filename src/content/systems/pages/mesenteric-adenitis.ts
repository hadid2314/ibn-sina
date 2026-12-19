import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Mesenteric adenitis in children: the main mimic of appendicitis. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management are not yet checked against
 * NICE or other UK guidance.
 */
export const mesentericAdenitis: TopicPage = {
  slug: "mesenteric-adenitis",
  vignette: {
    text:
      "A 7-year-old girl has had central tummy pain for a day, which she now points to low on the right. She had a sore throat and runny nose earlier in the week. Her temperature is 38.6 °C, her cheeks are flushed and she has tender glands in her neck. She is hungry, asks for toast and hops across the room when asked. The abdomen is soft with mild tenderness around the umbilicus and right iliac fossa, without guarding or rebound, and the tender spot moves when she rolls onto her left side.",
    question: "What explains pain in the right lower abdomen without the signs of peritoneal irritation?",
    reveal:
      "Mesenteric adenitis. A viral infection has made the lymph nodes in the mesentery near the end of the small bowel swell, in the same way as the glands in her neck. Swollen nodes ache and are tender to deep pressure, but they lie in the mobile mesentery and do not inflame the lining of the abdominal wall, so there is no guarding, movement is comfortable and appetite is kept. It is a diagnosis of exclusion: appendicitis must be considered first, and she needs simple analgesia, fluids, review and clear safety-net advice.",
  },
  summary: {
    beginner:
      "When a child has a cold or tummy bug, the glands inside the abdomen can swell just like the glands in the neck. This causes tummy pain and a temperature that can look like appendicitis. The child is usually fairly well, still wants to eat and has a soft tummy. It settles by itself in days with pain relief and fluids. Because appendicitis can look similar, the child is examined carefully and brought back if the pain gets worse.",
    student:
      "Mesenteric adenitis is self-limiting inflammation of the mesenteric lymph nodes, mostly ileocaecal, usually following a viral upper respiratory tract infection (URTI) or gastroenteritis in a child. It causes central or right iliac fossa (RIF) pain, often a high fever, and sometimes cervical lymphadenopathy, in a child who is otherwise well with a soft abdomen and no peritonism. It is a diagnosis of exclusion and the chief mimic of appendicitis; other differentials include urinary tract infection, intussusception, testicular or ovarian torsion and, with Yersinia infection, terminal ileitis. Urinalysis is done in all; ultrasound may show enlarged mesenteric nodes with a normal appendix. Management is analgesia, fluids, reassurance and safety-netting, with surgical review and observation when appendicitis cannot be excluded.",
    advanced:
      "The entity is less tidy than the name suggests. Enlarged mesenteric nodes are a common incidental finding in healthy children and also accompany appendicitis itself, so nodes on ultrasound support the diagnosis only when the appendix is seen to be normal. Primary (no other cause found) and secondary adenitis (reacting to appendicitis, inflammatory bowel disease, Yersinia or, rarely, tuberculosis or lymphoma) are distinguished. Clinical features overlap enough that serial examination outperforms any single assessment.",
  },
  normal: {
    beginner: "Lymph nodes are small filters for germs. There are many in the fold of tissue that holds the bowel, and they stay small and painless when all is well.",
    student:
      "Lymph from the gut drains through nodes in the mesentery, most densely around the terminal ileum where gut-associated lymphoid tissue (Peyer's patches) is concentrated. Lymphoid tissue is proportionally largest in childhood.",
    advanced: "Visceral afferents from midgut structures refer pain to the periumbilical region; localised pain needs parietal peritoneal irritation, which mobile mesenteric nodes rarely cause.",
  },
  keyPoints: [
    "A child with abdominal pain and fever after a recent cold or tummy bug, who looks well.",
    "Soft abdomen, no guarding or rebound; tenderness is less localised than appendicitis and may shift with position.",
    "High fever, cervical nodes and preserved appetite favour adenitis; anorexia, migration and peritonism favour appendicitis.",
    "A diagnosis of exclusion: dip the urine and have a low threshold for surgical review.",
    "Self-limiting: analgesia, fluids and clear safety-net advice.",
  ],
  mechanism: [
    {
      id: "infection",
      kind: "trigger",
      label: "Viral respiratory or gut infection in a child",
      why: {
        beginner: "A cold, sore throat or tummy bug comes first.",
        student: "Usually a viral URTI or gastroenteritis (adenovirus and enteroviruses are typical); bacterial causes include Yersinia enterocolitica.",
      },
      claims: ["PAED-MAD-010"],
    },
    {
      id: "nodes",
      kind: "process",
      label: "Mesenteric lymph nodes enlarge",
      from: [{ id: "infection", verb: "drains to the gut lymphoid tissue, so", type: "causes" }],
      why: {
        beginner: "The glands that filter the gut swell as they fight the germ, like neck glands in a sore throat.",
        student: "Swallowed or enteric antigen is sampled at Peyer's patches and drains to ileocaecal nodes, which undergo reactive hyperplasia.",
      },
      claims: ["PAED-MAD-010"],
    },
    {
      id: "stretch",
      kind: "process",
      label: "Node capsules stretch without peritoneal irritation",
      from: [{ id: "nodes", verb: "swell, so", type: "causes" }],
      predict: "The nodes lie in the mobile mesentery, away from the abdominal wall. Would you expect guarding and rebound?",
      why: {
        beginner: "Swollen glands ache, but they do not rub on the sensitive lining of the tummy wall.",
        student: "Capsular stretch and local inflammation stimulate visceral afferents; the parietal peritoneum is not inflamed.",
      },
      claims: ["PAED-MAD-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Central or right iliac fossa pain",
      from: [{ id: "stretch", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "A dull tummy ache around the belly button or low on the right.",
        student: "Visceral midgut pain is periumbilical; the ileocaecal position of the nodes gives RIF discomfort. Pain is often colicky and less severe than appendicitis.",
      },
      claims: ["PAED-MAD-010"],
    },
    {
      id: "fever",
      kind: "sign",
      label: "Fever, flushed face and neck glands",
      from: [{ id: "infection", verb: "also causes", type: "causes" }],
      why: {
        beginner: "The same infection gives a temperature and swollen neck glands.",
        student: "Systemic viral illness: fever is often higher than in early appendicitis, with pharyngitis and cervical lymphadenopathy.",
      },
      claims: ["PAED-MAD-010"],
    },
    {
      id: "softabdo",
      kind: "sign",
      label: "Soft abdomen with shifting tenderness",
      from: [{ id: "stretch", verb: "is found on examination as", type: "reveals" }],
      why: {
        beginner: "The tummy stays soft, and the sore spot moves when the child rolls over because the glands move with the bowel.",
        student: "No guarding, rebound or percussion tenderness; the point of maximal tenderness may shift medially when the child lies on the left side as the mesentery falls away.",
      },
      claims: ["PAED-MAD-010"],
    },
    {
      id: "scan",
      kind: "lab",
      label: "Enlarged nodes and a normal appendix on ultrasound",
      from: [{ id: "nodes", verb: "are shown by", type: "reveals" }],
      why: {
        beginner: "A scan can show the swollen glands and a healthy appendix.",
        student: "A cluster of enlarged RIF nodes with a normal, compressible appendix. Inflammatory markers are normal or mildly raised; a marked neutrophilia points elsewhere.",
      },
      claims: ["PAED-MAD-010", "PAED-MAD-020"],
    },
    {
      id: "missed",
      kind: "complication",
      label: "Appendicitis missed or a normal appendix removed",
      from: [{ id: "pain", verb: "overlaps with appendicitis, risking", type: "risk" }],
      why: {
        beginner: "The danger is not the swollen glands but confusing them with appendicitis, in either direction.",
        student: "Mislabelling appendicitis as adenitis delays surgery and risks perforation; the reverse leads to a negative appendicectomy.",
      },
      claims: ["PAED-MAD-010"],
    },
    {
      id: "intuss",
      kind: "complication",
      label: "Intussusception from enlarged lymphoid tissue",
      from: [{ id: "nodes", verb: "and swollen Peyer's patches can act as a lead point for", type: "risk" }],
      uncertain: true,
      why: {
        beginner: "Rarely, in young children, swollen gut lymph tissue lets one piece of bowel slide into the next.",
        student: "Lymphoid hyperplasia after viral infection is thought to be the usual lead point for ileocolic intussusception in infants and toddlers.",
      },
      claims: ["PAED-MAD-010"],
    },
  ],
  mindMap: [
    { label: "Triggers", items: ["Viral upper respiratory infection", "Gastroenteritis", "Adenovirus", "Yersinia enterocolitica"] },
    { label: "Favour adenitis", items: ["Recent cold or sore throat", "High fever", "Neck glands", "Hungry", "Soft abdomen", "Shifting tenderness"] },
    { label: "Favour appendicitis", items: ["Pain migrates to right iliac fossa", "Anorexia", "Vomiting after pain", "Pain on movement", "Guarding and rebound", "Raised neutrophils"] },
    { label: "Other differentials", items: ["Urinary tract infection", "Intussusception", "Constipation", "Testicular torsion", "Ovarian torsion", "Diabetic ketoacidosis", "Lower lobe pneumonia", "IgA vasculitis (Henoch-Schönlein purpura)", "Crohn's disease"] },
    { label: "Management", items: ["Analgesia", "Fluids", "Observation and re-examination", "Safety-net advice", "Surgical review if unsure"] },
  ],
  presentation: {
    symptoms: [
      { text: "Central or right-sided abdominal pain, often colicky, in a child after a recent cold or sore throat", node: "pain", presents: ["abdominal-pain", "worried-parent"], claims: ["PAED-MAD-010"] },
      { text: "Fever, sometimes high", node: "fever", presents: ["fever"] },
      { text: "Sore throat or coryzal symptoms", node: "infection", presents: ["sore-throat"] },
      { text: "Nausea or loose stools, but appetite usually kept", node: "infection", presents: ["nausea", "diarrhoea"] },
    ],
    signs: [
      { text: "Well-looking, flushed child who moves comfortably", node: "fever" },
      { text: "Soft abdomen; mild periumbilical or right iliac fossa tenderness that may shift with position; no guarding or rebound", node: "softabdo" },
      { text: "Cervical lymphadenopathy and an inflamed throat", node: "fever", presents: ["lymphadenopathy"] },
      { text: "Becoming more unwell, with localising tenderness or guarding: reassess for appendicitis", node: "missed", presents: ["the-sick-child"] },
    ],
    labs: [
      { text: "Normal urinalysis", node: "pain" },
      { text: "White cell count and C-reactive protein normal or mildly raised", node: "scan" },
      { text: "Ultrasound: enlarged mesenteric nodes with a normal appendix", node: "scan", claims: ["PAED-MAD-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, examination (including throat, chest, hernial orifices and testes) and urinalysis",
        shows: {
          beginner: "How well the child is, whether the tummy is soft, and whether the urine suggests an infection or diabetes.",
          student: "Looks for peritonism and for mimics: urinary tract infection, diabetic ketoacidosis (glucose and ketones), lower lobe pneumonia, torsion and hernia. Pregnancy test in girls of reproductive age.",
        },
        node: "softabdo",
        claims: ["PAED-MAD-020"],
      },
    ],
    confirmatory: [
      { test: "Full blood count and C-reactive protein when the diagnosis is uncertain", shows: "Normal or mildly raised in adenitis; a clear neutrophilia with rising inflammatory markers makes appendicitis more likely. Neither rules it in or out alone.", node: "scan", claims: ["PAED-MAD-020"] },
      { test: "Abdominal ultrasound", shows: "Enlarged mesenteric nodes with a normal appendix supports adenitis; also looks for appendicitis, intussusception and ovarian pathology. Nodes are also seen with appendicitis, so a non-visualised appendix does not reassure.", node: "scan", claims: ["PAED-MAD-020"] },
    ],
    definitive: [
      { test: "Active observation with repeated examination by the same clinician; diagnostic laparoscopy if appendicitis cannot be excluded", shows: "Adenitis improves over hours to days whereas appendicitis progresses. At laparoscopy the appendix is normal and enlarged nodes are seen in the ileocaecal mesentery.", node: "missed", claims: ["PAED-MAD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess for peritonism and sepsis first; if appendicitis or another surgical cause is possible, keep nil by mouth and ask for surgical review", claims: ["PAED-MAD-001", "PAED-MAD-020"] },
      { action: "Give analgesia: pain relief does not mask the signs of a surgical abdomen", claims: ["PAED-MAD-020"] },
    ],
    firstLine: [
      { action: "Simple analgesia (paracetamol or ibuprofen), oral fluids and rest; no antibiotics for the usual viral illness", claims: ["PAED-MAD-020"] },
      { action: "Explain the diagnosis and its expected course of improvement over a few days", claims: ["PAED-MAD-020"] },
    ],
    definitive: [
      { action: "Safety-net: return if pain worsens or localises, with persistent vomiting, a rigid or swollen abdomen, pain on walking or coughing, blood in the stool, or if the child becomes drowsy or stops drinking", claims: ["PAED-MAD-020"] },
    ],
    escalation: [
      { action: "Persisting or worsening pain, new peritonism or rising inflammatory markers: admit under the surgical team for observation, imaging and possible laparoscopy", claims: ["PAED-MAD-020"] },
      { action: "Symptoms beyond the expected course, weight loss or night sweats: look for a secondary cause such as inflammatory bowel disease, Yersinia infection, tuberculosis or lymphoma", claims: ["PAED-MAD-020"] },
    ],
  },
  reasoning: [
    { answer: "Mesenteric lymph nodes filter lymph from the gut and are most numerous around the terminal ileum." },
    { answer: "A viral infection makes these nodes enlarge reactively." },
    { answer: "Stretched, inflamed nodes cause visceral pain and deep tenderness but do not irritate the parietal peritoneum." },
    { answer: "A well-looking child with central or right iliac fossa pain, fever, a recent cold, neck glands and a soft abdomen." },
    { answer: "Appendicitis above all; also urinary tract infection, intussusception, constipation, torsion, diabetic ketoacidosis, pneumonia and Crohn's disease." },
    { answer: "Guarding, rebound, pain on movement, bilious vomiting, redcurrant jelly stool, a tender scrotum or a child who looks unwell point to a surgical cause." },
    { answer: "Exclude the dangerous mimics, then treat symptoms and let the illness run its short course with a clear plan for review." },
    { answer: "Progression instead of improvement, or localising peritonism, changes the working diagnosis to appendicitis and the plan to surgical care." },
  ],
  twist: {
    change: "Twelve hours later the same girl refuses food, has vomited twice, lies still with her knees drawn up and has guarding in the right iliac fossa.",
    consequence: "This is no longer consistent with mesenteric adenitis. Progression with anorexia and peritonism means appendicitis until proven otherwise: nil by mouth, intravenous fluids, analgesia and urgent surgical review.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why mesenteric adenitis causes right iliac fossa pain but not guarding or rebound tenderness.",
      prompt: "Where are the nodes, and which nerves carry the pain?",
      keyPoints: ["Reactive enlargement of ileocaecal nodes after viral infection", "Capsular stretch stimulates visceral afferents", "Nodes lie in mobile mesentery", "Parietal peritoneum not inflamed", "Tenderness can shift with position"],
      model: "After a viral infection the ileocaecal mesenteric nodes enlarge. Stretch of their capsules gives a dull visceral pain felt centrally or in the right iliac fossa and tenderness on deep palpation. Because the nodes sit in the mobile mesentery and do not inflame the parietal peritoneum, the somatic reflexes of guarding and rebound are absent and the tender point can move when the child changes position.",
      rule: "Visceral pain without parietal signs.",
    },
    q2: {
      kind: "recognition",
      stem: "A 6-year-old boy has had a cold for three days and now has central abdominal pain and a temperature of 39 °C. He is playing on a tablet, asks for a snack and has palpable neck glands. The abdomen is soft with mild periumbilical tenderness. Urinalysis is normal.",
      prompt: "What is the most likely diagnosis, and what must the family be told?",
      keyPoints: ["Recent viral illness", "High fever with well appearance", "Cervical lymphadenopathy", "Soft abdomen and preserved appetite", "Safety-net for appendicitis"],
      model: "Mesenteric adenitis. Treat with paracetamol or ibuprofen and fluids, and explain that it should improve over a few days. The family should return promptly if the pain worsens or settles low on the right, if he vomits repeatedly, will not walk or jump, or becomes more unwell, because appendicitis can look similar early on.",
      answerLabel: "Mesenteric adenitis",
      rule: "Well child, recent cold, soft tummy: adenitis, with a safety net.",
    },
    q3: {
      kind: "discrimination",
      stem: "Two 8-year-olds have right iliac fossa pain and fever. The surgical registrar wants to know which feature best supports appendicitis over mesenteric adenitis.",
      lead: "Which finding is it?",
      options: [
        { text: "Localised guarding with pain on coughing and hopping", why: "Correct. These are signs of parietal peritoneal irritation, which adenitis does not cause." },
        { text: "Temperature of 39.5 °C at onset", why: "A high early fever is more typical of a viral illness with adenitis; early appendicitis is usually low grade.", errorType: "discrimination" },
        { text: "Tender cervical lymph nodes", why: "Suggest a generalised reactive lymphadenopathy.", errorType: "discrimination" },
        { text: "Coryza for the preceding four days", why: "A preceding upper respiratory infection favours adenitis.", errorType: "reading" },
        { text: "Tenderness that moves when the child lies on the left side", why: "Shifting tenderness is the classical sign of adenitis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Peritonism separates the two. Fever height, neck nodes and a recent cold all point towards adenitis.",
      rule: "Peritonism means appendicitis until proven otherwise.",
    },
    q4: {
      kind: "investigation",
      stem: "A 9-year-old girl has two days of central abdominal pain and fever after a sore throat. She is well, with a soft abdomen and mild right-sided tenderness.",
      lead: "Which test should be done in every such child before the diagnosis is accepted?",
      options: [
        { text: "Urinalysis", why: "Correct. Quick and non-invasive; looks for urinary tract infection and for glucose and ketones." },
        { text: "CT of the abdomen and pelvis", why: "Avoided where possible in children because of radiation; not a routine first test.", errorType: "sequencing" },
        { text: "Abdominal X-ray", why: "Rarely helps in this picture and adds radiation.", errorType: "application" },
        { text: "Blood cultures", why: "For a child with suspected sepsis, not a well child.", errorType: "application" },
        { text: "Diagnostic laparoscopy", why: "Reserved for when appendicitis cannot be excluded after observation and imaging.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Urinary tract infection and diabetic ketoacidosis are common, treatable mimics of the acute abdomen in children.",
      rule: "Every child with abdominal pain gets a urine dip.",
    },
    q5: {
      kind: "management",
      stem: "A 7-year-old with a recent cold has central abdominal pain, a fever and a soft, non-tender abdomen apart from mild periumbilical discomfort. Urinalysis is normal and she is drinking well. Mesenteric adenitis is diagnosed.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Simple analgesia, fluids and safety-net advice", why: "Correct. The condition is self-limiting; the family needs to know what should prompt return." },
        { text: "Oral co-amoxiclav for seven days", why: "The usual cause is viral; antibiotics do not help.", errorType: "mechanism" },
        { text: "Withhold analgesia so that signs are not masked", why: "Analgesia does not hide a surgical abdomen and withholding it is unkind.", errorType: "knowledge" },
        { text: "Admission for intravenous fluids and nil by mouth", why: "For a child in whom appendicitis is a real possibility, not a well child with a soft abdomen.", errorType: "application" },
        { text: "Laparoscopic appendicectomy", why: "No signs of appendicitis.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Supportive care and a clear plan for reassessment if the picture changes.",
      rule: "Treat the symptoms and safety-net.",
    },
  },
  levels: {
    "Viral respiratory or gut infection in a child": { beginner: "A cold or tummy bug" },
    "Mesenteric lymph nodes enlarge": { beginner: "Tummy glands swell" },
    "Node capsules stretch without peritoneal irritation": { beginner: "Swollen glands ache but the tummy lining is not inflamed" },
    "Central or right iliac fossa pain": { beginner: "Tummy ache, middle or low right" },
    "Fever, flushed face and neck glands": { beginner: "Temperature and neck glands" },
    "Soft abdomen with shifting tenderness": { beginner: "Soft tummy; the sore spot moves" },
    "Enlarged nodes and a normal appendix on ultrasound": { beginner: "Scan shows big glands, healthy appendix" },
    "Appendicitis missed or a normal appendix removed": { beginner: "Risk of confusing it with appendicitis" },
    "Intussusception from enlarged lymphoid tissue": { beginner: "Rarely, bowel slides into itself" },
  },
  enquiry: {
    opening: "Enlarged mesenteric nodes are found on scans of many children who have no pain at all.",
    questions: [
      {
        question: "If healthy children often have enlarged mesenteric nodes, is mesenteric adenitis a real disease or a label for unexplained pain?",
        status: "debated",
        answer: {
          beginner: "Children's glands are naturally large and busy, so seeing big glands on a scan does not prove they are the cause of pain. Doctors use the name when the story fits and nothing more serious is found.",
          student: "Imaging studies report enlarged mesenteric nodes in a substantial proportion of asymptomatic children, and nodes also enlarge in appendicitis. The diagnosis therefore rests on the clinical pattern and the exclusion of other causes, not on the scan alone.",
          advanced: "There is no agreed size threshold that separates normal from pathological nodes in children, and no histological confirmation in most cases because nobody biopsies a self-limiting illness. The label probably covers true viral adenitis, mild ileitis and non-specific abdominal pain. Its practical value is as a working diagnosis that still requires reassessment.",
        },
        discriminate: "Do node size and number on ultrasound differ between children with acute pain and age-matched children scanned for unrelated reasons, and do the nodes shrink as symptoms resolve?",
        limits: "Published thresholds vary, ultrasound is operator dependent, and there is no reference standard to test the diagnosis against.",
        claims: ["PAED-MAD-010"],
      },
    ],
  },
  sources: [S.cksAbdoPainAcute, S.ukGuidance, S.textbook],
  claims: [
    { id: "PAED-MAD-010", text: "Reactive enlargement of ileocaecal mesenteric nodes after viral (or Yersinia) infection; visceral versus parietal pain; clinical features that separate adenitis from appendicitis (recent upper respiratory infection, higher fever, cervical nodes, preserved appetite, soft abdomen, shifting tenderness); ultrasound appearance and the frequency of enlarged nodes in asymptomatic children; lymphoid hyperplasia as a lead point for intussusception; primary and secondary adenitis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PAED-MAD-001", text: "CKS acute abdominal pain (under 7 days): causes are gastrointestinal, genitourinary, gynaecological or obstetric, hepatobiliary and pancreatic, or other; most common in primary care are gastroenteritis, IBS, urological causes and gastritis; appendicitis is among the commonest emergencies (lifetime risk 7 to 8%); non-specific abdominal pain makes up 13 to 40% of surgical admissions with abdominal pain; up to 10% in emergency departments have a severe cause or need surgery. Assess history, vital signs and examination guided by site (rectal, pelvic or testicular examination as appropriate) with appropriate investigations. Emergency admission for suspected life-threatening causes or severe illness; urgent referral for red flags; other referral by clinical judgement.", source: "nice-cks-abdominal-pain-acute", locator: "Summary", review: "unreviewed" },
    { id: "PAED-MAD-020", text: "Assessment of the child with acute abdominal pain including urinalysis; selective use of blood tests and ultrasound; active observation and laparoscopy when appendicitis cannot be excluded; analgesia not withheld; supportive treatment without antibiotics; safety-net advice; surgical admission for progression and investigation of secondary causes when symptoms persist. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
