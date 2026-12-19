import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Puerperium: the weeks after birth, when the uterus involutes, lactation is established and the circulation,
 * clotting and mood return towards the non-pregnant state, and how to tell normal recovery from sepsis, secondary
 * haemorrhage, venous thromboembolism and postpartum psychosis. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const puerperium: TopicPage = {
  slug: "puerperium",
  vignette: {
    text:
      "A 32-year-old woman is visited at home by her community midwife 6 days after a caesarean section for slow progress in labour. She is breastfeeding. Since yesterday she has had worsening lower abdominal pain and shivers, and her vaginal loss, which had become lighter, is now heavier and smells offensive. Temperature 38.6 °C, heart rate 118 per minute, blood pressure 98/60 mmHg, respiratory rate 24 per minute. Her uterus is tender and larger than expected; the wound looks clean. Her calves are soft and her breasts are not red.",
    question: "What is the most likely cause, and what must happen in the next hour?",
    reveal:
      "This is likely puerperal sepsis from endometritis (infection of the uterine lining), favoured by caesarean section and a long labour, with retained products possible. Her observations show sepsis with early shock. She needs emergency transfer to hospital, an ABCDE assessment and the sepsis bundle within the hour: blood cultures, lactate and bloods, intravenous broad-spectrum antibiotics, intravenous fluids, oxygen if hypoxic and urine output monitoring, with early senior obstetric and critical care review. Group A streptococcus can cause rapidly fatal sepsis after birth. An ultrasound looks for retained products, which may need evacuation.",
  },
  summary: {
    beginner:
      "The puerperium is the six weeks or so after birth while the body recovers from pregnancy. The womb shrinks back down, bleeding from the womb (lochia) slowly fades, breast milk comes in and mood can be up and down for a few days. Most of this is normal, but infection, heavy bleeding, blood clots in the legs or lungs and severe mental illness can appear in this time and need urgent help.",
    student:
      "After delivery of the placenta, oestrogen and progesterone fall, allowing prolactin to drive lactation. The uterus involutes and is usually no longer palpable abdominally by about two weeks; lochia changes from red to pale over several weeks. The hypercoagulable state persists, so the risk of venous thromboembolism (VTE) is highest in the early postnatal weeks. The 'baby blues' (tearfulness and lability in the first days, settling within about two weeks) are common and self-limiting; postnatal depression is more persistent, and postpartum psychosis is a psychiatric emergency. Red flags: fever and tachycardia (sepsis), heavy or offensive loss (secondary postpartum haemorrhage, endometritis, retained products), one-sided leg swelling or breathlessness (VTE), severe headache or raised blood pressure (postpartum pre-eclampsia), and abrupt confusion or psychotic symptoms.",
    advanced:
      "Maternal deaths in the UK cluster in the postnatal period, from thromboembolism, sepsis, cardiac disease and suicide, which is why the six weeks after birth are not a time to stop looking. Normal postnatal tachycardia, mild fever from engorgement and a raised white cell count after labour blur the early signs of sepsis, so trends and the whole picture matter more than a single value. Pre-eclampsia and eclampsia can present for the first time after birth.",
  },
  normal: {
    beginner: "After the birth, the body stops making pregnancy hormones. The womb shrinks, the breasts start making milk, and the blood slowly returns to how it was before pregnancy.",
    student:
      "Placental delivery removes placental steroids and lactogen. Prolactin then initiates milk synthesis (lactogenesis) and suckling-induced oxytocin causes milk ejection and uterine contraction. Myometrial cells shrink by autolysis, and the placental site regenerates endometrium from the basal layer.",
    advanced: "Plasma volume and cardiac output take weeks to normalise, and clotting factors and platelet activation stay raised for several weeks, which explains the late timing of some postnatal thromboses and cardiac decompensations.",
  },
  keyPoints: [
    "The puerperium lasts about six weeks after birth.",
    "Fever, tachycardia, offensive lochia or a tender uterus: think endometritis and puerperal sepsis.",
    "VTE risk is highest in the early postnatal weeks; assess risk and give prophylaxis where indicated.",
    "Baby blues settle within about two weeks; postpartum psychosis is an emergency.",
    "Pre-eclampsia can first appear after birth: headache and raised blood pressure need review.",
  ],
  mechanism: [
    {
      id: "fall",
      kind: "trigger",
      label: "Delivery of the placenta removes pregnancy hormones",
      why: {
        beginner: "Once the afterbirth is out, the pregnancy hormones fall quickly and the body starts to return to normal.",
        student: "Oestrogen, progesterone and human placental lactogen fall within days, removing the inhibition of milk production and reversing many adaptations of pregnancy.",
      },
      claims: ["OBP-PUE-010"],
    },
    {
      id: "involution",
      kind: "process",
      label: "Uterus involutes and the placental site heals, draining lochia",
      from: [{ id: "fall", verb: "allows", type: "causes" }],
      why: {
        beginner: "The womb shrinks back down and the raw area where the afterbirth was attached heals, producing a discharge that fades over weeks.",
        student: "Myometrial autolysis shrinks the uterus; lochia passes from red (rubra) to pinkish-brown (serosa) to pale (alba). Retained placental tissue or infection delays involution and causes heavier or offensive loss.",
      },
      claims: ["OBP-PUE-010"],
    },
    {
      id: "lactation",
      kind: "process",
      label: "Prolactin and oxytocin establish lactation",
      from: [{ id: "fall", verb: "releases", type: "causes" }],
      why: {
        beginner: "Hormones make the breasts produce milk, and the baby feeding releases a hormone that lets milk flow and also tightens the womb.",
        student: "Prolactin drives milk synthesis once placental steroids fall; suckling triggers oxytocin release, causing milk ejection and after-pains. Milk stasis can lead to engorgement and mastitis.",
      },
      claims: ["OBP-PUE-010"],
    },
    {
      id: "clot",
      kind: "process",
      label: "Clotting stays high while mobility and vessel injury add risk",
      from: [{ id: "fall", verb: "is not immediately reversed after", type: "risk" }],
      predict: "Why is the risk of a clot higher in the weeks after birth than during pregnancy itself?",
      why: {
        beginner: "The blood stays more likely to clot for weeks, and moving less after a caesarean or a hard birth adds to this.",
        student: "Persisting hypercoagulability adds to pelvic vein injury at delivery, reduced mobility, dehydration, caesarean section, infection and obesity (Virchow's triad).",
      },
      claims: ["OBP-PUE-010"],
    },
    {
      id: "mood",
      kind: "process",
      label: "Hormonal fall, sleep loss and adjustment affect mood",
      from: [{ id: "fall", verb: "with sleep loss contributes to", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Many new mothers feel weepy and up and down for a few days; a few develop more serious illness.",
        student: "The biopsychosocial model: rapid hormonal change, sleep deprivation, birth experience, social support and previous mental illness interact. A personal or family history of bipolar disorder sharply raises the risk of postpartum psychosis.",
      },
      claims: ["OBP-PUE-010"],
    },
    {
      id: "normalfx",
      kind: "symptom",
      label: "Fading lochia, after-pains, breast fullness and brief tearfulness",
      from: [
        { id: "involution", verb: "is felt as", type: "causes" },
        { id: "lactation", verb: "is felt as", type: "causes" },
      ],
      why: {
        beginner: "These are normal parts of recovery and usually settle without treatment.",
        student: "Lochia lightens over the weeks; after-pains are worse during feeds; engorgement peaks as milk comes in; baby blues settle within about two weeks.",
      },
      claims: ["OBP-PUE-010"],
    },
    {
      id: "flags",
      kind: "sign",
      label: "Fever, tachycardia, offensive or heavy loss, tender uterus or a hot breast",
      from: [
        { id: "involution", verb: "if infected or retained shows", type: "reveals" },
        { id: "lactation", verb: "if blocked or infected shows", type: "reveals" },
      ],
      why: "Endometritis gives fever, uterine tenderness and offensive lochia; retained products give heavy or prolonged bleeding; mastitis gives a hot, red, tender wedge of breast; wound and urinary infections are other sources.",
      claims: ["OBP-PUE-010", "OBP-PUE-020"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Raised lactate and positive cultures; imaging confirms clot",
      from: [
        { id: "flags", verb: "is assessed with", type: "reveals" },
        { id: "clot", verb: "is confirmed by", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests and swabs show how serious an infection is and which germ causes it; scans show clots.",
        student: "Blood cultures, lactate, full blood count, C-reactive protein and vaginal and wound swabs in suspected sepsis; compression duplex ultrasound for deep vein thrombosis and CT pulmonary angiography or ventilation-perfusion scanning for pulmonary embolism. D-dimer is unhelpful after birth.",
      },
      claims: ["OBP-PUE-020"],
    },
    {
      id: "danger",
      kind: "complication",
      label: "Sepsis, secondary haemorrhage, pulmonary embolism or postpartum psychosis",
      from: [
        { id: "flags", verb: "can progress to", type: "risk" },
        { id: "clot", verb: "can cause", type: "risk" },
        { id: "mood", verb: "rarely becomes", type: "risk" },
      ],
      why: "Puerperal sepsis (including group A streptococcus) can kill within hours; secondary postpartum haemorrhage follows retained tissue or infection; pulmonary embolism is a leading cause of maternal death; postpartum psychosis carries risk to mother and baby.",
      claims: ["OBP-PUE-010"],
    },
  ],
  mindMap: [
    { label: "Normal changes", items: ["Uterine involution", "Lochia", "Lactation and after-pains", "Baby blues", "Perineal healing"] },
    { label: "Infection", items: ["Endometritis", "Wound infection", "Mastitis and breast abscess", "Urinary tract infection", "Group A streptococcal sepsis"] },
    { label: "Bleeding and clotting", items: ["Secondary postpartum haemorrhage", "Retained products", "Deep vein thrombosis", "Pulmonary embolism"] },
    { label: "Mental health", items: ["Baby blues", "Postnatal depression", "Anxiety", "Postpartum psychosis"] },
    { label: "Red flags", items: ["Fever with tachycardia", "Heavy or offensive loss", "Calf swelling or breathlessness", "Severe headache or raised blood pressure", "Confusion or thoughts of harm"] },
    { label: "Key tests", items: ["Observations and early warning score", "Blood cultures and lactate", "Pelvic ultrasound", "Doppler ultrasound of the leg", "CT pulmonary angiography"] },
  ],
  presentation: {
    symptoms: [
      { text: "Vaginal loss that becomes heavier, returns to fresh red or smells offensive", node: "flags", presents: ["bleeding-postpartum", "vaginal-discharge"], claims: ["OBP-PUE-020"] },
      { text: "Fever, shivering, abdominal pain, feeling very unwell", node: "danger", presents: ["fever", "abdominal-pain"] },
      { text: "Painful, red, hot area of one breast, or feeding difficulties", node: "lactation", presents: ["breast-tenderness-pain", "infant-feeding-problems"] },
      { text: "One swollen, painful calf, or sudden breathlessness or chest pain", node: "clot", presents: ["swollen-limb-s", "breathlessness", "chest-pain"] },
      { text: "Persistent low mood, anxiety, or abrupt confusion, mania or delusions", node: "mood", presents: ["mental-health-problems-in-pregnancy-or-postpartum", "altered-mood"] },
      { text: "Severe headache or visual disturbance", node: "danger", presents: ["headache", "high-blood-pressure"] },
    ],
    signs: [
      { text: "Uterus larger or more tender than expected for the day after birth", node: "involution" },
      { text: "Fever, tachycardia, tachypnoea, hypotension (sepsis)", node: "flags", presents: ["shock-presentation"], claims: ["OBP-PUE-020"] },
      { text: "Wound erythema or discharge after caesarean section; perineal breakdown", node: "flags" },
      { text: "Raised blood pressure with proteinuria after birth", node: "danger" },
    ],
    labs: [
      { text: "Raised lactate, white cell count and C-reactive protein; positive blood or vaginal cultures", node: "tests", claims: ["OBP-PUE-020"] },
      { text: "Retained products on pelvic ultrasound", node: "involution" },
      { text: "Thrombus on compression ultrasound or CT pulmonary angiography", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Postnatal observations with an obstetric early warning score; uterine palpation; inspection of lochia, wound, perineum, breasts and legs",
        shows: {
          beginner: "Checks temperature, pulse and blood pressure and looks for where an infection or clot might be.",
          student: "Trends in heart rate, temperature, respiratory rate and blood pressure flag sepsis and pre-eclampsia; examination finds the source.",
        },
        node: "flags",
        claims: ["OBP-PUE-001", "OBP-PUE-020"],
      },
      { test: "Suspected sepsis: blood cultures, lactate, full blood count, C-reactive protein, renal and liver function, clotting, vaginal and wound swabs, urine culture", shows: "Severity of sepsis and the organism; group A streptococcus needs urgent action.", node: "tests", claims: ["OBP-PUE-020"] },
      { test: "Mental state assessment and enquiry about mood, sleep, thoughts of harm and previous mental illness", shows: "Distinguishes baby blues, depression and psychosis; identifies risk.", node: "mood", claims: ["OBP-PUE-001", "OBP-PUE-020"] },
    ],
    confirmatory: [
      { test: "Pelvic ultrasound for heavy or offensive loss", shows: "Retained products of conception or collections.", node: "involution", claims: ["OBP-PUE-020"] },
      { test: "Compression duplex ultrasound for suspected deep vein thrombosis; CT pulmonary angiography or ventilation-perfusion scan for suspected pulmonary embolism", shows: "Confirms VTE; D-dimer is not reliable in the puerperium.", node: "tests", claims: ["OBP-PUE-020"] },
    ],
    definitive: [
      { test: "Senior obstetric, microbiology, perinatal psychiatry or medical review depending on the cause", shows: "Source control, antibiotic choice, and the right setting for care.", node: "danger", claims: ["OBP-PUE-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected puerperal sepsis: ABCDE, sepsis bundle within the hour (cultures, lactate, intravenous broad-spectrum antibiotics, fluids, urine output), early senior and critical care input", claims: ["OBP-PUE-001", "OBP-PUE-020"] },
      { action: "Heavy secondary bleeding: resuscitate, uterotonics and antibiotics, and evacuation of retained products if present", claims: ["OBP-PUE-001", "OBP-PUE-020"] },
    ],
    firstLine: [
      { action: "Routine postnatal care: check bleeding, wound and perineal healing, bladder and bowel function, feeding, mood and blood pressure; give anti-D if indicated and advice on contraception and pelvic floor exercises", claims: ["OBP-PUE-001", "OBP-PUE-020"] },
      { action: "Mastitis: continue feeding or expressing, analgesia, and antibiotics if symptoms persist or infection is likely", claims: ["OBP-PUE-003", "OBP-PUE-020"] },
    ],
    definitive: [
      { action: "VTE: risk assessment after birth with low molecular weight heparin prophylaxis when indicated; treatment-dose anticoagulation for confirmed VTE (compatible with breastfeeding)", claims: ["OBP-PUE-001", "OBP-PUE-020"] },
      { action: "Postnatal depression: psychological therapy and support, with antidepressants chosen for compatibility with breastfeeding when needed", claims: ["OBP-PUE-002", "OBP-PUE-020"] },
    ],
    escalation: [
      { action: "Suspected postpartum psychosis: perinatal psychiatric assessment within 4 hours, usually admission to a mother and baby unit; safeguarding where there is risk to the baby", claims: ["OBP-PUE-001", "OBP-PUE-002", "OBP-PUE-020"] },
      { action: "Postnatal pre-eclampsia (raised blood pressure with headache or proteinuria): same-day obstetric review", claims: ["OBP-PUE-001", "OBP-PUE-020"] },
    ],
  },
  reasoning: [
    { answer: "After the placenta is delivered, pregnancy hormones fall; the uterus involutes, lactation starts, and circulation, clotting and mood readjust over about six weeks." },
    { answer: "Infection of the uterus, wound, breast or urine; retained tissue; persisting hypercoagulability; and vulnerability to mood disorder can turn recovery into illness." },
    { answer: "Sepsis, secondary haemorrhage, thromboembolism and psychosis are leading causes of maternal death after birth." },
    { answer: "Changes in lochia, fever, pain, breast symptoms, leg swelling or breathlessness, headache, and changes in mood or behaviour." },
    { answer: "Most likely: normal recovery, baby blues, mastitis, wound or urinary infection. Dangerous: puerperal sepsis, secondary postpartum haemorrhage, pulmonary embolism, postpartum pre-eclampsia, postpartum psychosis." },
    { answer: "Fever with tachycardia or hypotension, heavy or offensive loss, one-sided leg swelling, sudden breathlessness, severe headache, confusion, psychotic symptoms or thoughts of harm." },
    { answer: "Support normal recovery, assess risk early, treat sepsis within the hour, prevent and treat clots, and get mental illness specialist help quickly." },
    { answer: "Caesarean section, prolonged labour, previous mental illness, obesity and immobility raise risk; breastfeeding guides the choice of medicines." },
  ],
  twist: {
    change: "Instead, on day 8 the same woman is afebrile, with normal lochia, but her partner reports she has barely slept for three days, is talking rapidly, believes the baby has been swapped and is frightened of the midwife.",
    consequence: "This suggests postpartum psychosis. She needs perinatal psychiatric assessment within 4 hours, likely admission to a mother and baby unit, an organic screen including infection and thyroid function, and attention to the safety of mother and baby.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why breastfeeding is associated with cramping lower abdominal pain in the first days after birth.",
      prompt: "Which hormone does suckling release, and where else does it act?",
      keyPoints: ["Suckling stimulates nipple afferents", "Posterior pituitary releases oxytocin", "Oxytocin contracts breast myoepithelial cells (milk ejection)", "Oxytocin also contracts the myometrium", "Hence after-pains and faster involution"],
      model: "Suckling sends afferent signals to the hypothalamus, which releases oxytocin from the posterior pituitary. Oxytocin contracts the myoepithelial cells around the alveoli to eject milk, and also contracts the uterine muscle, causing after-pains. These contractions help the uterus involute and reduce bleeding.",
      rule: "One hormone, two targets: breast and womb.",
    },
    q2: {
      kind: "recognition",
      stem: "A 28-year-old woman, 3 days after a vaginal birth, has a sore throat, diarrhoea and severe abdominal pain out of proportion to the findings. Heart rate 130 per minute, blood pressure 88/50 mmHg, temperature 39.2 °C. Her daughter has tonsillitis.",
      prompt: "What is the most dangerous likely cause and what is the response?",
      keyPoints: ["Postnatal sepsis with shock", "Contact with a sore throat suggests group A streptococcus", "Pain out of proportion and diarrhoea are warning features", "Sepsis bundle within the hour with intravenous antibiotics", "Early critical care and senior obstetric involvement"],
      model: "Puerperal sepsis, likely invasive group A streptococcal infection, with septic shock. She needs immediate resuscitation, blood cultures and lactate, intravenous broad-spectrum antibiotics within the hour, fluids, and urgent critical care and senior obstetric review.",
      answerLabel: "Group A streptococcal puerperal sepsis",
      rule: "Sick after birth with a sore throat at home: think group A strep.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old woman is 4 days after the birth of her first baby. She cries easily, feels overwhelmed and anxious about feeding, but sleeps when the baby sleeps, enjoys holding her baby and has no abnormal beliefs. Her mood lifts when her mother visits.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Baby blues", why: "Correct. Brief tearfulness and lability peaking in the first days, with preserved enjoyment and no psychotic features." },
        { text: "Postpartum psychosis", why: "Needs psychotic features such as delusions, hallucinations or severe confusion.", errorType: "discrimination" },
        { text: "Postnatal depression", why: "Needs persistent low mood or loss of interest for at least two weeks.", errorType: "threshold" },
        { text: "Puerperal sepsis", why: "No fever or physical features of infection.", errorType: "discrimination" },
        { text: "Postnatal hypothyroidism", why: "Usually later in the first year, with physical features.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Baby blues are common, brief and self-limiting; review if symptoms persist beyond about two weeks or any severe features appear.",
      rule: "Day 3 to 5 tears that pass: blues; beliefs that are not real: psychosis.",
    },
    q4: {
      kind: "investigation",
      stem: "A 34-year-old woman 10 days after caesarean section has a swollen, tender left calf. She is breathing comfortably with normal saturations.",
      lead: "What is the most appropriate investigation?",
      options: [
        { text: "Compression duplex ultrasound of the leg", why: "Correct. Confirms deep vein thrombosis; start anticoagulation while waiting if there is a delay." },
        { text: "D-dimer to decide whether to scan", why: "D-dimer is raised after birth and cannot rule out VTE here.", errorType: "reading" },
        { text: "CT pulmonary angiography", why: "For suspected pulmonary embolism; her symptoms are in the leg.", errorType: "application" },
        { text: "Plain radiograph of the leg", why: "Does not show venous thrombus.", errorType: "knowledge" },
        { text: "Reassurance; calf swelling is normal after caesarean section", why: "One-sided painful swelling is a red flag for DVT.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Postnatal VTE is common and dangerous; image directly rather than relying on D-dimer.",
      rule: "Postnatal swollen calf: scan it, do not D-dimer it.",
    },
    q5: {
      kind: "management",
      stem: "A 26-year-old woman is breastfeeding 2 weeks after birth. She has a hot, red, tender wedge on the right breast, temperature 38.1 °C, and is otherwise well. There is no fluctuant mass.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Continue breastfeeding or expressing from the affected side, analgesia, and antibiotics if not improving or infection is likely", why: "Correct. Emptying the breast treats milk stasis; antibiotics cover likely staphylococcal infection." },
        { text: "Stop breastfeeding on the affected side", why: "Stasis worsens mastitis and raises abscess risk.", errorType: "mechanism" },
        { text: "Urgent incision and drainage", why: "Only for an abscess, which needs a fluctuant mass and ultrasound confirmation.", errorType: "sequencing" },
        { text: "Admit for intravenous antibiotics", why: "She is systemically well; oral treatment suits her.", errorType: "threshold" },
        { text: "Urgent breast cancer referral", why: "A short history with fever in a breastfeeding woman points to mastitis; review if it does not settle.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Mastitis is treated by continuing milk removal, analgesia and antibiotics when needed; escalate for abscess or sepsis.",
      rule: "Mastitis: keep the milk moving.",
      safetyCritical: true,
    },
  },
  levels: {
    "Delivery of the placenta removes pregnancy hormones": { beginner: "Pregnancy hormones fall after birth" },
    "Uterus involutes and the placental site heals, draining lochia": { beginner: "The womb shrinks and heals" },
    "Prolactin and oxytocin establish lactation": { beginner: "Milk comes in" },
    "Clotting stays high while mobility and vessel injury add risk": { beginner: "Blood clots more easily" },
    "Hormonal fall, sleep loss and adjustment affect mood": { beginner: "Mood can change" },
    "Fading lochia, after-pains, breast fullness and brief tearfulness": { beginner: "Normal recovery symptoms" },
    "Fever, tachycardia, offensive or heavy loss, tender uterus or a hot breast": { beginner: "Signs of infection or bleeding" },
    "Raised lactate and positive cultures; imaging confirms clot": { beginner: "Tests show infection or clot" },
    "Sepsis, secondary haemorrhage, pulmonary embolism or postpartum psychosis": { beginner: "Serious illness after birth" },
  },
  enquiry: {
    opening: "Postpartum psychosis can appear within days in a woman who has never been unwell, yet her risk can often be predicted before birth.",
    questions: [
      {
        question: "Why does the period after birth trigger psychosis in some women, especially those with bipolar disorder?",
        status: "emerging",
        answer: {
          beginner: "Nobody knows fully. The sudden drop in hormones, lack of sleep and immune changes after birth may tip a brain that is already vulnerable into illness.",
          student: "Strong links with bipolar disorder and family history suggest genetic vulnerability. Candidate triggers include the rapid fall in oestrogen and progesterone, sleep disruption and immune and inflammatory changes after delivery; first episodes are more common after a first birth.",
          advanced: "Attempts to prevent it with oestrogen have not given consistent results, and evidence for immune and thyroid autoimmune contributions is still accumulating. Why some women at high risk stay well is unknown.",
        },
        discriminate: "Does sleep protection after birth in women with bipolar disorder lower the rate of postpartum psychosis?",
        limits: "Cases are rare and onset is abrupt, so prospective studies are small; most data come from cohorts of women already known to be at high risk.",
        claims: ["OBP-PUE-010"],
      },
    ],
  },
  sources: [S.cksMastitis, S.cg192, S.cksPostnatal, S.ukGuidance, S.textbook],
  claims: [
    { id: "OBP-PUE-010", text: "Hormonal changes after placental delivery; uterine involution and lochia; physiology of lactation and oxytocin; persisting hypercoagulability and postnatal VTE risk; biopsychosocial basis of postnatal mood change, baby blues, depression and psychosis; endometritis, mastitis and other postnatal infections; secondary postpartum haemorrhage; group A streptococcal sepsis; causes of postnatal maternal death; hypotheses for postpartum psychosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OBP-PUE-001", text: "NICE CKS Postnatal care (revised February 2026): covers the first eight weeks after birth. Complications include iron deficiency anaemia, perineal pain, secondary postpartum haemorrhage, mastitis, maternal sepsis, postnatal depression and postpartum psychosis; leading causes of maternal death include thrombosis, cardiac disease, mental health conditions, epilepsy and stroke. Assess the birth, support, mood, sleep, attachment, feeding, lochia, bladder and bowel, perineal or wound healing, and symptoms of sepsis or venous thromboembolism; examine blood pressure, BMI, mental state and wound or perineum as appropriate. Give vitamin D advice for breastfeeding women, contraception and lifestyle advice. Arrange emergency admission for features of postpartum haemorrhage, sepsis, postpartum pre-eclampsia or eclampsia, venous thromboembolism or postpartum psychosis; refer urgently for suspected perineal wound breakdown.", source: "nice-cks-postnatal-care", locator: "CKS Postnatal care: Summary", review: "unreviewed" },
    { id: "OBP-PUE-002", text: "NICE CG192: at booking and in the early postnatal period, and at later contacts in the first year, consider asking the 2 depression identification questions and the GAD-2; if positive, at risk or of concern, consider the EPDS or PHQ-9 as part of a full assessment or refer to the GP (or to mental health services if severe illness is suspected); refer all women with suspected or past severe mental illness to secondary (preferably perinatal) mental health services; refer suspected postpartum psychosis for assessment within 4 hours; for persistent subthreshold or mild to moderate depression consider facilitated self-help; for moderate or severe depression consider a high-intensity psychological intervention such as CBT and/or a TCA, SSRI or SNRI, weighing breastfeeding and medicine risks with specialist advice; no valproate or carbamazepine for mental health problems in women planning pregnancy, pregnant or breastfeeding; inpatient care within 12 months of childbirth should normally be in a specialist mother and baby unit.", source: "nice-cg192", locator: "Recommendations 1.4.2-1.4.36, 1.5.4-1.5.12, 1.8.1-1.8.8, 1.10.1", review: "unreviewed" },
    { id: "OBP-PUE-003", text: "Lactational mastitis is usually caused by milk stasis, with or without infection (most often Staphylococcus aureus); non-lactational mastitis is usually infective (S aureus, enterococci, anaerobes), central from periductal mastitis or peripheral. Suspect mastitis with a painful, tender, red, hard, often wedge-shaped area with fever or malaise. Infection is more likely with an infected nipple fissure, no improvement after 24 hours of self-care, or positive milk culture. Suspect an abscess with recent mastitis and a painful swollen lump with overlying redness and fever: refer urgently to a general surgeon. Use a suspected cancer referral for an underlying mass. First line: reassurance, simple analgesia and a cold compress, continue breastfeeding including from the affected side, manage predisposing factors (attachment, nipple damage, smoking), oral antibiotics if indicated, and advice to prevent recurrence.", source: "nice-cks-mastitis-breast-abscess", locator: "CKS Mastitis and breast abscess: Summary", review: "unreviewed" },
    { id: "OBP-PUE-020", text: "Postnatal observations with an early warning score; sepsis assessment and bundle within the hour with cultures, lactate and intravenous antibiotics; pelvic ultrasound for retained products; compression ultrasound and CT pulmonary angiography or ventilation-perfusion scanning for VTE, D-dimer unhelpful; postnatal VTE risk assessment and low molecular weight heparin; routine postnatal checks including anti-D, contraception and pelvic floor advice; mastitis management; treatment of postnatal depression compatible with breastfeeding; perinatal psychiatry assessment within 4 hours and mother and baby unit for postpartum psychosis; same-day review for postnatal pre-eclampsia. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
