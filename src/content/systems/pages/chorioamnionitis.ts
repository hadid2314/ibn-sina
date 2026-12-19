import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Chorioamnionitis (intrauterine infection). Teaching draft, not clinically reviewed. Written from general UK
 * teaching; investigation and management not yet checked against NICE or RCOG guidance.
 */
export const chorioamnionitis: TopicPage = {
  slug: "chorioamnionitis",
  vignette: {
    text:
      "A 27-year-old woman is 31 weeks pregnant. Her waters broke four days ago and she has been monitored as an inpatient. This morning she feels shivery and has a constant ache low in her abdomen. Her temperature is 38.4 °C and her pulse 112 beats per minute. The uterus is tender between tightenings, the fluid on her pad smells offensive and the baby's heart rate is 180 beats per minute.",
    question: "What has changed since her waters broke, and why can antibiotics alone not solve it?",
    reveal:
      "Chorioamnionitis. With the membranes open, bacteria from the vagina have climbed into the uterus and infected the membranes and the fluid around the baby. The source of infection is inside the uterus, poorly reached by antibiotics, so it persists until the baby and placenta are delivered. She needs sepsis care with intravenous broad-spectrum antibiotics and delivery, whatever the gestation.",
  },
  summary: {
    beginner:
      "Chorioamnionitis is an infection of the bag of membranes and the fluid around the baby. It usually happens when germs travel up from the vagina after the waters have broken. The mother gets a fever, a fast pulse and a sore womb, and the baby's heart races. It is treated with antibiotics into a vein and by delivering the baby.",
    student:
      "Chorioamnionitis is acute infection and inflammation of the chorion, amnion, amniotic fluid and placenta, usually ascending and polymicrobial. The main risk factor is prolonged rupture of membranes, especially preterm prelabour rupture of membranes (PPROM); others are prolonged labour, repeated vaginal examinations, internal fetal monitoring, group B streptococcus (GBS) carriage and bacterial vaginosis. Diagnosis is clinical: maternal fever with maternal or fetal tachycardia, uterine tenderness, offensive liquor, and raised white cell count or C-reactive protein (CRP). Treat as maternal sepsis: senior review, blood cultures, lactate, intravenous broad-spectrum antibiotics and fluids, continuous cardiotocography (CTG), and expedite birth regardless of gestation. Antibiotics do not replace delivery. Tell the neonatal team, because the baby needs assessment for early-onset infection.",
    advanced:
      "Clinical signs are insensitive: histological chorioamnionitis is far commoner than the clinical syndrome, particularly in very preterm birth, where subclinical infection is thought to trigger labour through prostaglandins and matrix metalloproteinases. Fever in labour also has non-infective causes, notably epidural analgesia, so the cluster of features matters. The fetal inflammatory response (funisitis, raised cord interleukin-6) is linked with cerebral palsy and chronic lung disease independently of gestational age.",
  },
  normal: {
    beginner: "The baby lives in a closed bag of fluid. A plug of mucus in the neck of the womb and the intact bag keep vaginal germs out.",
    student:
      "The amniotic cavity is protected by the cervical mucus plug, the intact chorioamniotic membranes and antimicrobial peptides in amniotic fluid. The lower genital tract is colonised; the upper tract is not.",
    advanced: "Maternal immune adaptation in pregnancy tolerates the fetus but still mounts a brisk innate response to bacterial products at the maternal-fetal interface.",
  },
  keyPoints: [
    "Fever plus maternal or fetal tachycardia after membrane rupture: think chorioamnionitis.",
    "Uterine tenderness and offensive liquor are specific but late.",
    "Treat as sepsis: intravenous broad-spectrum antibiotics without delay.",
    "Delivery is the definitive treatment at any gestation; antibiotics alone are not enough.",
    "After PPROM, prophylactic erythromycin is given to lower the risk.",
  ],
  mechanism: [
    {
      id: "barrier",
      kind: "trigger",
      label: "Prolonged rupture of membranes and other breaches of the barrier",
      why: {
        beginner: "Once the waters have broken, the longer the wait, the more time germs have to climb up.",
        student: "PPROM, prolonged rupture at term, long labour, repeated vaginal examinations, fetal scalp electrode, cervical cerclage, GBS carriage, bacterial vaginosis, meconium-stained liquor.",
      },
      claims: ["OB-CHO-010"],
    },
    {
      id: "ascend",
      kind: "process",
      label: "Vaginal bacteria ascend into the amniotic cavity",
      from: [{ id: "barrier", verb: "allows", type: "causes" }],
      why: {
        beginner: "Germs that live harmlessly in the vagina reach the membranes and fluid.",
        student: "Usually polymicrobial: GBS, Escherichia coli, anaerobes, genital mycoplasmas. Blood-borne spread (for example Listeria) and spread after invasive procedures are rarer routes.",
      },
      claims: ["OB-CHO-010"],
    },
    {
      id: "inflame",
      kind: "process",
      label: "Inflammation of membranes, placenta and amniotic fluid",
      from: [{ id: "ascend", verb: "provokes", type: "causes" }],
      predict: "Inflammatory cells release cytokines and prostaglandins next to the myometrium and cervix. What might the uterus do?",
      why: {
        beginner: "The mother's defences flood the area and release chemicals that cause fever and tightenings.",
        student: "Neutrophils infiltrate the chorion and amnion; cytokines (interleukin-1, interleukin-6, tumour necrosis factor) and prostaglandins are released locally and systemically.",
      },
      claims: ["OB-CHO-010"],
    },
    {
      id: "fever",
      kind: "sign",
      label: "Maternal fever and tachycardia",
      from: [{ id: "inflame", verb: "systemically causes", type: "causes" }],
      why: "Cytokines reset the hypothalamic set point and raise heart rate. Fever is the most consistent sign.",
      claims: ["OB-CHO-010"],
    },
    {
      id: "uterus",
      kind: "symptom",
      label: "Uterine pain and tenderness, offensive vaginal loss",
      from: [{ id: "inflame", verb: "locally causes", type: "causes" }],
      why: {
        beginner: "The infected womb is sore to touch and the fluid coming away may smell or look like pus.",
        student: "Myometrial and decidual inflammation; purulent or foul-smelling liquor suggests anaerobes.",
      },
      claims: ["OB-CHO-010"],
    },
    {
      id: "ctg",
      kind: "lab",
      label: "Fetal tachycardia on CTG; raised white cells, CRP and lactate",
      from: [{ id: "inflame", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "The baby's heart speeds up with the mother's fever and with its own infection. Blood tests show inflammation.",
        student: "Fetal tachycardia reflects maternal pyrexia and fetal infection. White cell count is harder to interpret in labour and after corticosteroids, so trends and the whole picture matter.",
      },
      claims: ["OB-CHO-010"],
    },
    {
      id: "labour",
      kind: "complication",
      label: "Preterm labour and poor uterine contraction after birth",
      from: [{ id: "inflame", verb: "through prostaglandins triggers", type: "risk" }],
      why: {
        beginner: "The irritated womb may start labour early, and afterwards may not clamp down well, so bleeding is more likely.",
        student: "Prostaglandins and proteases ripen the cervix and start contractions; an infected myometrium contracts inefficiently, with dysfunctional labour and postpartum haemorrhage from atony.",
      },
      claims: ["OB-CHO-010"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Maternal sepsis, endometritis",
      from: [{ id: "fever", verb: "if untreated progresses to", type: "risk" }],
      why: "Bacteraemia and organ dysfunction; pelvic abscess and wound infection after caesarean birth. Maternal sepsis remains an important cause of maternal death.",
      claims: ["OB-CHO-010"],
    },
    {
      id: "neonate",
      kind: "complication",
      label: "Early-onset neonatal sepsis and brain injury",
      from: [{ id: "ascend", verb: "exposes the fetus, risking", type: "risk" }],
      why: {
        beginner: "The baby swallows and breathes the infected fluid and can become very ill soon after birth.",
        student: "Pneumonia, sepsis and meningitis; the fetal inflammatory response is associated with cerebral palsy and chronic lung disease.",
      },
      claims: ["OB-CHO-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["PPROM", "Prolonged rupture of membranes", "Prolonged labour", "Repeated vaginal examinations", "Internal fetal monitoring", "GBS carriage", "Bacterial vaginosis", "Cervical cerclage"] },
    { label: "Features", items: ["Fever", "Maternal tachycardia", "Fetal tachycardia", "Uterine tenderness", "Offensive or purulent liquor", "Raised white cells and CRP"] },
    { label: "Organisms", items: ["Group B streptococcus", "Escherichia coli", "Anaerobes", "Mycoplasma and Ureaplasma", "Listeria (blood-borne)"] },
    { label: "Treatment", items: ["Sepsis bundle", "Intravenous broad-spectrum antibiotics", "Expedite birth", "Paracetamol and fluids", "Continuous CTG", "Neonatal team"] },
    { label: "Complications", items: ["Maternal sepsis", "Postpartum haemorrhage", "Endometritis", "Preterm birth", "Neonatal sepsis", "Cerebral palsy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fever, shivering, feeling unwell", node: "fever", presents: ["fever"] },
      { text: "Constant lower abdominal pain", node: "uterus", presents: ["abdominal-pain"] },
      { text: "Offensive, discoloured or purulent vaginal loss after the waters have broken", node: "uterus", presents: ["vaginal-discharge"] },
      { text: "Reduced fetal movements or preterm contractions", node: "labour", presents: ["reduced-change-in-foetal-movements"] },
    ],
    signs: [
      { text: "Pyrexia and maternal tachycardia", node: "fever" },
      { text: "Uterine tenderness between contractions", node: "uterus" },
      { text: "Hypotension, tachypnoea or confusion: sepsis", node: "sepsis", presents: ["shock-presentation"] },
    ],
    labs: [
      { text: "Fetal tachycardia or reduced variability on CTG", node: "ctg" },
      { text: "Raised white cell count and CRP; raised lactate in sepsis", node: "ctg" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Observations on a maternity early warning chart, abdominal examination and continuous CTG",
        shows: {
          beginner: "Whether mother and baby show the pattern of infection and how sick the mother is.",
          student: "The diagnosis is clinical. Look for other sources of fever (urine, chest, breast, wound) and remember epidural-related fever.",
        },
        node: "fever",
        claims: ["OB-CHO-020"],
      },
      { test: "Full blood count, CRP, lactate, urea and electrolytes, clotting, blood cultures", shows: "Inflammatory response, organ dysfunction and the organism. Do not wait for results before treating.", node: "ctg", claims: ["OB-CHO-020"] },
    ],
    confirmatory: [
      { test: "High vaginal swab and midstream urine; sterile speculum examination if membrane rupture is uncertain", shows: "Organisms including GBS, an alternative urinary source, and pooling of liquor. Avoid digital examination in PPROM unless labour is suspected.", node: "ascend", claims: ["OB-CHO-020"] },
    ],
    definitive: [
      { test: "After birth: placental swabs and histology; neonatal assessment and cultures", shows: "Neutrophil infiltration of the membranes and cord confirms the diagnosis in retrospect and guides neonatal care.", node: "inflame", claims: ["OB-CHO-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat as maternal sepsis: senior obstetric and anaesthetic review, oxygen if needed, cultures, lactate, intravenous fluids, urine output monitoring and intravenous antibiotics within the hour (NICE regimen for chorioamnionitis in labour: benzylpenicillin plus gentamicin once daily plus metronidazole)", claims: ["OB-CHO-001", "OB-CHO-020"] },
      { action: "Continuous CTG and paracetamol to lower the temperature", claims: ["OB-CHO-020"] },
    ],
    firstLine: [
      { action: "Expedite birth whatever the gestation; antibiotics are not a substitute for delivery. Do not use tocolysis", claims: ["OB-CHO-020"] },
      { action: "Mode of birth by obstetric indication: induction or augmentation is appropriate if birth is expected soon and mother and fetus are stable; caesarean section for the usual indications or if deteriorating", claims: ["OB-CHO-020"] },
    ],
    definitive: [
      { action: "Inform the neonatal team; the baby is assessed and treated for suspected early-onset infection. Continue maternal antibiotics after birth and review with culture results", claims: ["OB-CHO-001", "OB-CHO-020"] },
      { action: "Prevention after PPROM: prophylactic erythromycin (taught as 10 days or until labour), observation for infection, and avoidance of co-amoxiclav because of an association with neonatal necrotising enterocolitis", claims: ["OB-CHO-020"] },
    ],
    escalation: [
      { action: "Septic shock or organ dysfunction: critical care and microbiology input; anticipate postpartum haemorrhage; consider venous thromboembolism prophylaxis after birth", claims: ["OB-CHO-020"] },
    ],
  },
  reasoning: [
    { answer: "The mucus plug and intact membranes keep the amniotic cavity sterile above a colonised vagina." },
    { answer: "Once the barrier is breached, usually by ruptured membranes, bacteria ascend and infect the membranes, fluid and placenta." },
    { answer: "Local and systemic inflammation causes fever and tachycardia, an irritable tender uterus, early labour, and infection of the fetus." },
    { answer: "Fever with maternal or fetal tachycardia, uterine tenderness and offensive liquor in a woman whose membranes have ruptured." },
    { answer: "Urinary tract infection or pyelonephritis, epidural-related fever, placental abruption (tender uterus without fever), appendicitis, chest infection, influenza or COVID-19." },
    { answer: "Signs of sepsis (hypotension, tachypnoea, confusion, raised lactate), an abnormal CTG, and rapid deterioration, particularly with group A streptococcus." },
    { answer: "Treat the mother as septic at once, monitor the fetus, and remove the infected focus by delivering baby and placenta; then treat the newborn." },
    { answer: "Maternal and fetal condition and how close birth is decide the mode of delivery; gestation does not justify waiting once infection is diagnosed." },
  ],
  twist: {
    change: "The same woman with ruptured membranes at 31 weeks has no fever, a normal pulse, a non-tender uterus, clear liquor and a normal CTG.",
    consequence: "There is no evidence of infection, so the aim is to prolong the pregnancy safely: prophylactic erythromycin, antenatal corticosteroids, regular observation for signs of chorioamnionitis, and planned birth later rather than immediate delivery.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how infection of the membranes can bring on preterm labour.",
      prompt: "Follow the chain from bacteria to contractions.",
      keyPoints: ["Ascending bacteria reach the decidua and membranes", "Neutrophils and cytokines", "Prostaglandin release", "Cervical ripening and membrane weakening by proteases", "Uterine contractions"],
      model: "Bacterial products activate innate immunity in the decidua and membranes. Cytokines stimulate prostaglandin production, which ripens the cervix and stimulates myometrial contraction, while proteases weaken the membranes. The result is membrane rupture and labour, often before clinical signs of infection.",
      rule: "Inflammation is a trigger for labour.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman in labour at term, 30 hours after her waters broke, has a temperature of 38.6 °C, pulse 118 beats per minute, a tender uterus and a fetal heart rate of 175 beats per minute. She has no epidural.",
      prompt: "What is the diagnosis and what two things does she need?",
      keyPoints: ["Prolonged rupture of membranes", "Fever with maternal and fetal tachycardia", "Uterine tenderness", "Intravenous broad-spectrum antibiotics", "Expedited birth"],
      model: "Chorioamnionitis. She needs sepsis care with intravenous broad-spectrum antibiotics and her birth expedited, with the neonatal team informed.",
      answerLabel: "Chorioamnionitis",
      rule: "Fever plus two tachycardias after ruptured membranes.",
    },
    q3: {
      kind: "management",
      stem: "A woman at 29 weeks with PPROM develops fever, uterine tenderness and fetal tachycardia. Intravenous antibiotics have been started. She has had one dose of corticosteroids.",
      lead: "Which is the most appropriate next step?",
      options: [
        { text: "Expedite delivery", why: "Correct. The infected focus must be removed whatever the gestation." },
        { text: "Tocolysis to complete the corticosteroid course", why: "Prolonging pregnancy in the presence of intrauterine infection harms mother and baby.", errorType: "application" },
        { text: "Continue antibiotics and reassess in 48 hours", why: "Antibiotics do not sterilise the uterine cavity.", errorType: "sequencing" },
        { text: "Amniocentesis to confirm infection", why: "The diagnosis is clinical here; this only delays treatment.", errorType: "sequencing" },
        { text: "Switch to oral erythromycin", why: "That is prophylaxis for PPROM without infection.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Once chorioamnionitis is diagnosed, prematurity is a lesser risk than continuing infection.",
      rule: "Infected uterus: deliver.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A woman at 34 weeks has sudden constant abdominal pain and a hard, tender uterus. Her temperature is 36.8 °C, pulse 115 beats per minute and membranes are intact. The CTG shows late decelerations.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Placental abruption", why: "Correct. A woody tender uterus without fever and with intact membranes." },
        { text: "Chorioamnionitis", why: "Expected with fever and usually ruptured membranes; tenderness is less rigid.", errorType: "discrimination" },
        { text: "Pyelonephritis", why: "Causes loin pain, fever and urinary symptoms.", errorType: "discrimination" },
        { text: "Preterm labour", why: "Pain is intermittent and the uterus relaxes between contractions.", errorType: "reading" },
        { text: "Appendicitis", why: "Would not explain a rigid uterus and fetal compromise.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Both cause a tender uterus and tachycardia; fever and ruptured membranes point to infection, a rigid uterus and sudden onset to abruption.",
      rule: "Tender uterus: check the temperature and the membranes.",
    },
    q5: {
      kind: "management",
      stem: "A woman has confirmed PPROM at 30 weeks. She is well with no signs of infection.",
      lead: "Which antibiotic is given as prophylaxis?",
      options: [
        { text: "Erythromycin", why: "Correct. Standard UK teaching for PPROM prophylaxis." },
        { text: "Co-amoxiclav", why: "Avoided because of an association with neonatal necrotising enterocolitis.", errorType: "knowledge" },
        { text: "Gentamicin", why: "Used intravenously for established sepsis, not as oral prophylaxis.", errorType: "application" },
        { text: "Doxycycline", why: "Tetracyclines are avoided in pregnancy.", errorType: "knowledge" },
        { text: "No antibiotic until fever develops", why: "Prophylaxis reduces infection and prolongs the latent period.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Prophylaxis is for women without infection; established chorioamnionitis needs intravenous broad-spectrum treatment and delivery.",
      rule: "PPROM: erythromycin, not co-amoxiclav.",
    },
  },
  levels: {
    "Prolonged rupture of membranes and other breaches of the barrier": { beginner: "Waters broken for a long time" },
    "Vaginal bacteria ascend into the amniotic cavity": { beginner: "Germs climb up into the womb" },
    "Inflammation of membranes, placenta and amniotic fluid": { beginner: "The bag and fluid become infected and inflamed" },
    "Maternal fever and tachycardia": { beginner: "Mother has a fever and fast pulse" },
    "Uterine pain and tenderness, offensive vaginal loss": { beginner: "Sore womb and smelly fluid" },
    "Fetal tachycardia on CTG; raised white cells, CRP and lactate": { beginner: "Baby's heart races; blood tests show infection" },
    "Preterm labour and poor uterine contraction after birth": { beginner: "Early labour and more bleeding after birth" },
    "Maternal sepsis, endometritis": { beginner: "Infection spreads through the mother's body" },
    "Early-onset neonatal sepsis and brain injury": { beginner: "Baby can be born with a serious infection" },
  },
  enquiry: {
    opening: "Many placentas from very preterm births show infection under the microscope although the mother never had a fever.",
    questions: [
      {
        question: "Is silent infection inside the uterus a cause of preterm labour, or a bystander?",
        status: "emerging",
        answer: {
          beginner: "Germs in the womb can set off labour without making the mother feel ill. It looks like an important cause of very early births, but treating it with antibiotics has not reliably prevented them.",
          student: "Histological chorioamnionitis is common in very preterm birth, and inflammation plausibly triggers labour through prostaglandins. This supports a causal role, yet antibiotics for threatened preterm labour with intact membranes have not been shown to help, which complicates the story.",
          advanced: "Possible explanations are that inflammation is established before symptoms, that organisms such as genital mycoplasmas are not covered by usual regimens, or that sterile inflammation (without live bacteria) accounts for a share of cases. The fetal inflammatory response may be more closely tied to neonatal outcome than the maternal one.",
        },
        discriminate: "Molecular detection of organisms and cytokines in amniotic fluid before labour, compared between women who do and do not deliver early, separates infection from sterile inflammation.",
        limits: "Sampling amniotic fluid is invasive, so most data come from selected groups, and histology is only available after birth.",
        claims: ["OB-CHO-010"],
      },
    ],
  },
  sources: [S.ng195, S.ukGuidance, S.textbook],
  claims: [
    { id: "OB-CHO-010", text: "Barriers to ascending infection; risk factors and organisms; inflammatory mechanism of fever, uterine tenderness, fetal tachycardia and preterm labour; maternal and neonatal complications; relation between histological chorioamnionitis, the fetal inflammatory response and preterm birth. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OB-CHO-001", text: "NICE NG195: offer antibiotics during labour to anyone with a clinical diagnosis of chorioamnionitis, starting as soon as infection is suspected and continuing until the baby is born. Without penicillin allergy use benzylpenicillin plus gentamicin plus metronidazole; with non-severe penicillin allergy a cephalosporin active against group B streptococcus (for example cefotaxime) plus metronidazole; with severe allergy consider vancomycin (or another agent active against group B streptococcus) plus gentamicin plus metronidazole. Give gentamicin once daily and be aware that drug monitoring may be needed.", source: "nice-ng195", locator: "Chapter Prevention and risk reduction, recommendations 1.6.1 to 1.6.5 and table 1", review: "unreviewed" },
    { id: "OB-CHO-020", text: "Maternal sepsis care with cultures, lactate, fluids and senior review; continuous CTG; expediting birth at any gestation without tocolysis; mode of birth by obstetric indication; placental swabs and histology; neonatal assessment and treatment pathway for the baby; erythromycin prophylaxis after PPROM and avoidance of co-amoxiclav. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
