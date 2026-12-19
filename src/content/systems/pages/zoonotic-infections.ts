import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Zoonotic infections, centred on Lyme disease with the other UK-relevant zoonoses in outline.
 * Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const zoonoticInfections: TopicPage = {
  slug: "zoonotic-infections",
  vignette: {
    text:
      "A 45-year-old woman returned three weeks ago from a walking holiday in the Scottish Highlands. For ten days she has had a red patch behind her left knee that has slowly widened to about 12 cm across, paler in the centre, and neither itchy nor sore. She feels tired and achy. She does not remember being bitten by anything, and she asks for a blood test to find out what it is.",
    question: "What is spreading outwards in the skin, and why would a blood test now be more likely to mislead than to help?",
    reveal:
      "An expanding ring of this kind after outdoor exposure in a tick area is the skin sign of a spirochaete infection passed on by a tick bite, which often goes unnoticed. The rash itself is enough for the diagnosis. Antibodies take weeks to appear, so early blood tests are often negative. She is treated straight away with a course of oral doxycycline, without testing.",
  },
  summary: {
    beginner:
      "Zoonotic infections are caught from animals, directly or through bites, insects, ticks, food or contaminated water. In the UK the best known is Lyme disease, caused by bacteria passed on by tick bites in grassy and wooded areas. It usually starts with a slowly spreading red ring on the skin and is cured with antibiotics. Left untreated it can later affect nerves, the heart and joints. The key to recognising any zoonosis is asking about animals, work, travel and outdoor activities.",
    student:
      "A zoonosis is an infection naturally transmitted from vertebrate animals to humans. Lyme disease: Borrelia burgdorferi sensu lato, carried by Ixodes ticks. Early localised disease is erythema migrans (EM), an expanding erythematous patch, often with central clearing, appearing days to weeks after the bite; diagnose clinically and treat without serology. Disseminated disease: facial nerve palsy (may be bilateral), lymphocytic meningitis, painful radiculopathy, carditis with atrioventricular block, later large-joint arthritis and acrodermatitis chronica atrophicans. Without EM, test with enzyme-linked immunosorbent assay (ELISA) serology confirmed by immunoblot; repeat if negative early. Treat with oral doxycycline (amoxicillin if unsuitable); intravenous ceftriaxone for central nervous system disease or carditis with haemodynamic instability. Other zoonoses to recognise: leptospirosis (rat urine, fresh water), Q fever (livestock birth products), brucellosis (unpasteurised dairy), toxoplasmosis (cats, undercooked meat), cat scratch disease, psittacosis (birds), bite wound infections, and rabies after bites abroad or bat contact.",
    advanced:
      "Borrelia has no classical toxins; disease reflects spirochaete dissemination and the host inflammatory response, and organisms are sparse in tissue, so direct detection is poor and diagnosis rests on antibody. Serology cannot separate past from active infection, IgM gives false positives, and seropositivity is common in exposed populations without disease. Persisting symptoms after treatment are not clearly due to persistent infection and prolonged antibiotics have not shown benefit. For zoonoses in general, exposure history sets the pre-test probability that makes specialised tests interpretable.",
  },
  normal: {
    beginner: "Intact skin keeps germs out. Many germs live harmlessly in animals; people are infected only when something carries the germ across, such as a bite, a tick, raw milk or dirty water.",
    student:
      "Skin and mucosal barriers, innate immunity and then antibody and T-cell responses control invading organisms. Antibody takes two or more weeks to become detectable after a new infection, which sets the window in which serology is negative.",
    advanced: "Tick saliva contains immunomodulatory and anticoagulant proteins that blunt local host responses and help the spirochaete establish itself during a long feed.",
  },
  keyPoints: [
    "Ask every patient with unexplained fever or rash about animals, occupation, travel, outdoor pursuits and unpasteurised food.",
    "Erythema migrans is diagnosed clinically and treated without a blood test.",
    "Early serology in Lyme disease is often negative; repeat it if suspicion remains.",
    "Facial palsy (especially bilateral or in a child), heart block or radicular pain after tick exposure: think Lyme disease.",
    "Jaundice, kidney injury and red eyes after fresh water or rat exposure: think leptospirosis.",
  ],
  mechanism: [
    {
      id: "tick",
      kind: "trigger",
      label: "Bite from an infected Ixodes tick in woodland, heath or long grass",
      why: {
        beginner: "Ticks pick the bacteria up from small animals and birds, then pass them on when they feed on a person. The bite is painless and often missed.",
        student: "Reservoirs are small mammals and birds; deer maintain tick numbers. Risk is highest from spring to autumn in the Scottish Highlands, southern England and much of Europe and North America. Many patients recall no bite.",
      },
      claims: ["INF-ZOO-010"],
    },
    {
      id: "inoculation",
      kind: "process",
      label: "Spirochaetes pass from tick gut to skin during a prolonged feed",
      from: [{ id: "tick", verb: "after many hours of attachment allows", type: "causes" }],
      why: {
        beginner: "The bacteria take time to travel from the tick into the skin, so removing a tick promptly lowers the risk.",
        student: "Transmission becomes more likely the longer the tick is attached, the basis for prompt removal with fine-tipped tweezers or a tick tool.",
      },
      claims: ["INF-ZOO-010"],
    },
    {
      id: "em",
      kind: "sign",
      label: "Erythema migrans: slowly expanding red patch",
      from: [{ id: "inoculation", verb: "is followed by outward migration through the dermis, seen as", type: "causes" }],
      why: {
        beginner: "The bacteria move outwards through the skin and the redness follows them, making a growing ring.",
        student: "Appears days to weeks after the bite, enlarges over days, usually more than 5 cm, often with central clearing, usually not itchy, hot or painful. A small red mark that appears within hours and fades is a bite reaction.",
      },
      claims: ["INF-ZOO-010"],
    },
    {
      id: "serology",
      kind: "lab",
      label: "Antibodies appear only after several weeks",
      from: [{ id: "inoculation", verb: "slowly provokes a response detected by", type: "reveals" }],
      predict: "If antibody takes weeks to develop and the rash appears within days, what result would you expect from serology taken when the rash is first seen?",
      why: {
        beginner: "The blood test looks for the body's response, which takes weeks to build. Early on the test can be negative even though the infection is there.",
        student: "Two-tier testing: ELISA, then immunoblot if positive or equivocal. A negative test within about 4 weeks of onset is repeated a few weeks later if suspicion remains.",
      },
      claims: ["INF-ZOO-020"],
    },
    {
      id: "disseminate",
      kind: "process",
      label: "Spread through blood and tissue to nerves, heart and joints",
      from: [{ id: "em", verb: "if untreated is followed by", type: "causes" }],
      why: {
        beginner: "Without treatment the bacteria travel round the body and settle in certain tissues.",
        student: "Weeks to months after infection, with flu-like symptoms and sometimes multiple EM lesions. Damage is largely inflammatory.",
      },
      claims: ["INF-ZOO-010"],
    },
    {
      id: "neuro",
      kind: "symptom",
      label: "Facial palsy, radicular pain, headache (neuroborreliosis)",
      from: [{ id: "disseminate", verb: "inflames meninges, cranial nerves and nerve roots, causing", type: "causes" }],
      why: {
        beginner: "Inflamed nerves cause a drooping face, shooting pains or headache.",
        student: "Lower motor neurone facial palsy, sometimes bilateral; lymphocytic meningitis; painful radiculopathy worse at night. CSF shows a lymphocytosis with intrathecal antibody.",
      },
      claims: ["INF-ZOO-010"],
    },
    {
      id: "carditis",
      kind: "complication",
      label: "Lyme carditis: atrioventricular block",
      from: [{ id: "disseminate", verb: "inflames conducting tissue, risking", type: "risk" }],
      why: "Varying degrees of heart block that can progress rapidly to complete block, with syncope or palpitations; usually reversible with antibiotics, sometimes needing temporary pacing.",
      claims: ["INF-ZOO-010"],
    },
    {
      id: "arthritis",
      kind: "complication",
      label: "Late arthritis and chronic skin change",
      from: [{ id: "disseminate", verb: "months later leads to", type: "risk" }],
      why: "Intermittent or persistent swelling of one or a few large joints, classically the knee; acrodermatitis chronica atrophicans is a bluish-red thinning of skin on the limbs.",
      claims: ["INF-ZOO-010"],
    },
  ],
  mindMap: [
    { label: "Tick-borne", items: ["Lyme disease", "Tick-borne encephalitis", "Rickettsial spotted fevers (travel)"] },
    { label: "Water, soil and farm", items: ["Leptospirosis: rat urine, fresh water", "Q fever: sheep, cattle, goats", "Brucellosis: unpasteurised dairy", "Orf: sheep", "Anthrax: hides (rare)"] },
    { label: "Pets and birds", items: ["Toxoplasmosis: cats", "Cat scratch disease: Bartonella", "Toxocariasis: dog and cat faeces", "Psittacosis: parrots and other birds", "Bite wounds: Pasteurella"] },
    { label: "Food-borne from animals", items: ["Campylobacter", "Non-typhoidal Salmonella", "E. coli O157", "Listeria"] },
    { label: "Never miss", items: ["Rabies exposure abroad or from bats", "Weil disease", "Lyme carditis", "Zoonosis in pregnancy (toxoplasmosis, listeria, Q fever)"] },
  ],
  presentation: {
    symptoms: [
      { text: "Slowly enlarging red patch, days to weeks after outdoor exposure", node: "em", presents: ["skin-rash-acute-and-chronic", "bites-and-stings"], claims: ["INF-ZOO-010"] },
      { text: "Fever, fatigue, headache, muscle and joint aches", node: "disseminate", presents: ["fever", "fatigue", "muscle-pain-myalgia"] },
      { text: "Facial droop on one or both sides", node: "neuro", presents: ["facial-weakness"] },
      { text: "Shooting limb or trunk pain, numbness or tingling", node: "neuro", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Palpitations, dizziness or collapse", node: "carditis", presents: ["palpitations", "blackouts-and-faints"] },
      { text: "Swollen knee", node: "arthritis", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
    ],
    signs: [
      { text: "Erythematous patch over 5 cm, often with central clearing, at a tick bite site (groin, axilla, behind the knee, scalp in children)", node: "em" },
      { text: "Lower motor neurone facial weakness", node: "neuro" },
      { text: "Bradycardia or irregular pulse", node: "carditis" },
      { text: "Clues to other zoonoses: conjunctival suffusion and jaundice (leptospirosis), regional lymphadenopathy after a cat scratch, hepatosplenomegaly (brucellosis, Q fever)", node: "tick", presents: ["jaundice", "lymphadenopathy"] },
    ],
    labs: [
      { text: "Serology often negative in the first weeks; ELISA then immunoblot later", node: "serology", claims: ["INF-ZOO-020"] },
      { text: "ECG: prolonged PR interval or higher-degree atrioventricular block", node: "carditis" },
      { text: "CSF lymphocytosis in neuroborreliosis", node: "neuro" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Exposure history and skin examination",
        shows: {
          beginner: "Where the person has been and what they have touched narrows the list. A typical spreading ring needs no test.",
          student: "Erythema migrans with possible tick exposure is diagnosed clinically. For any suspected zoonosis record animals, occupation, water sports, travel, bites and unpasteurised food, with dates.",
        },
        node: "em",
        claims: ["INF-ZOO-020"],
      },
      {
        test: "ECG if palpitations, syncope, breathlessness or chest pain",
        shows: "Atrioventricular block in Lyme carditis.",
        node: "carditis",
        claims: ["INF-ZOO-020"],
      },
    ],
    confirmatory: [
      {
        test: "Lyme serology (ELISA) when there is no erythema migrans but compatible symptoms and exposure",
        shows: "If negative and taken within about 4 weeks of symptom onset, repeat 4 to 6 weeks later. If it is still negative but symptoms have lasted 12 weeks or more and suspicion remains, do an immunoblot. A positive or equivocal ELISA is followed by an immunoblot.",
        node: "serology",
        claims: ["INF-ZOO-001"],
      },
    ],
    definitive: [
      {
        test: "Immunoblot to confirm a positive or equivocal ELISA",
        shows: "Improves specificity. Positive serology shows exposure at some time, not necessarily active disease.",
        node: "serology",
        claims: ["INF-ZOO-020"],
      },
      {
        test: "Lumbar puncture when neurological involvement is suspected",
        shows: "Lymphocytic CSF with locally produced antibody.",
        node: "neuro",
        claims: ["INF-ZOO-020"],
      },
      {
        test: "For other zoonoses: blood cultures, renal and liver function, and targeted serology or PCR after discussion with microbiology",
        shows: "For example leptospiral PCR or serology with raised creatinine, bilirubin and creatine kinase and low platelets; prolonged-incubation cultures and serology for Brucella (warn the laboratory); Coxiella serology in culture-negative endocarditis.",
        node: "tick",
        claims: ["INF-ZOO-020"],
      },
    ],
  },
  management: {
    immediate: [
      { action: "Remove an attached tick promptly with fine-tipped tweezers or a tick tool, gripping close to the skin and pulling steadily; clean the skin; advise what rash and symptoms to watch for. Antibiotic prophylaxis after a bite is not routine in the UK", claims: ["INF-ZOO-020"] },
      { action: "Animal bite: irrigate thoroughly, assess tetanus status, give prophylactic antibiotics (co-amoxiclav) for higher-risk wounds, and for any bite abroad or bat contact seek urgent advice on rabies post-exposure vaccine and immunoglobulin", claims: ["INF-ZOO-020"] },
    ],
    firstLine: [
      { action: "Erythema migrans: oral doxycycline for three weeks without waiting for or requesting serology; amoxicillin if doxycycline is unsuitable (for example pregnancy), azithromycin as a further alternative", claims: ["INF-ZOO-001"] },
      { action: "Warn about a Jarisch-Herxheimer reaction (fever and worse symptoms in the first day or so of treatment), which is not an allergy, and that symptoms may take weeks to months to settle", claims: ["INF-ZOO-020"] },
    ],
    definitive: [
      { action: "Lyme disease with cranial nerve or peripheral nerve involvement, arthritis or stable carditis: oral antibiotics, with longer courses for arthritis", claims: ["INF-ZOO-001"] },
      { action: "Leptospirosis: doxycycline for mild disease and intravenous benzylpenicillin or a cephalosporin with organ support for severe disease; other zoonoses treated on specialist advice; notify notifiable infections", claims: ["INF-ZOO-020"] },
      { action: "Prevention: cover skin and use repellent in tick areas, check for ticks daily; avoid unpasteurised dairy; protective clothing for farm, abattoir and sewer work; hand washing after animal contact", claims: ["INF-ZOO-020"] },
    ],
    escalation: [
      { action: "Central nervous system Lyme disease, or carditis with haemodynamic instability: intravenous ceftriaxone, cardiac monitoring and cardiology input (temporary pacing may be needed)", claims: ["INF-ZOO-001", "INF-ZOO-020"] },
      { action: "Persisting symptoms after treatment: look for another diagnosis, reinfection or treatment failure; a second course with a different antibiotic may be considered, but not prolonged or repeated courses beyond that; discuss with a specialist", claims: ["INF-ZOO-020"] },
      { action: "Children, pregnancy, focal neurological signs or uncertain diagnosis: discuss with an infection specialist", claims: ["INF-ZOO-020"] },
    ],
  },
  reasoning: [
    { answer: "Skin and mucosa keep animal organisms out, and antibody appears only weeks after a new infection." },
    { answer: "An organism crosses from an animal reservoir by a vector, bite, inhalation, ingestion or contaminated water. In Lyme disease a tick inoculates spirochaetes that spread outward in the skin." },
    { answer: "Untreated, the spirochaete disseminates and provokes inflammation in nerves, heart conduction tissue and joints. Other zoonoses target liver and kidney (leptospirosis), heart valves (Q fever) or bone and joints (brucellosis)." },
    { answer: "An expanding red patch after outdoor exposure; later facial palsy, radicular pain, heart block or a swollen knee. Other zoonoses present as fever with an exposure clue." },
    { answer: "Erythema migrans: bite reaction, cellulitis, ringworm, erythema multiforme. Facial palsy: Bell palsy, Ramsay Hunt syndrome, stroke. Fever with exposure: influenza, viral hepatitis, travel infections." },
    { answer: "Syncope or heart block, meningism or focal neurology, jaundice with kidney injury or bleeding (Weil disease), and any possible rabies exposure." },
    { answer: "Treat on clinical grounds when the picture is typical, because early tests are insensitive; test with two-tier serology when it is not; give intravenous treatment for central nervous system or unstable cardiac disease." },
    { answer: "Absence of the rash, timing of the test, organ involvement, pregnancy and age, and a different exposure pointing to another zoonosis." },
  ],
  twist: {
    change: "She does not attend. Five weeks later she is brought to the emergency department after fainting twice. Her pulse is 38 beats per minute and the ECG shows complete heart block.",
    consequence: "Lyme carditis from untreated disseminated infection. She needs cardiac monitoring, intravenous ceftriaxone and cardiology review; temporary pacing may be needed, but the block usually resolves with antibiotics, so a permanent pacemaker is generally avoidable.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with erythema migrans is treated without a blood test, and why a test at that stage could mislead.",
      prompt: "What does the test measure, and when does it appear?",
      keyPoints: ["Serology detects the antibody response, not the organism", "Antibody takes several weeks to become detectable", "The rash appears within days to weeks, so early serology is often negative", "The rash with exposure is specific enough for a clinical diagnosis"],
      model: "Lyme serology measures the host antibody response. The rash appears days to weeks after the bite, before antibody has reached detectable levels, so a test at that point is frequently negative and could falsely reassure. Because an expanding erythematous patch with plausible tick exposure is characteristic, the diagnosis is clinical and treatment starts at once.",
      rule: "See the ring, treat; do not test.",
    },
    q2: {
      kind: "recognition",
      stem: "A 34-year-old triathlete trained in a lake two weeks ago. He has four days of high fever, severe calf pain and headache. His eyes are red without discharge, he is mildly jaundiced and his creatinine is raised.",
      prompt: "What is the likely diagnosis?",
      keyPoints: ["Fresh water exposure (rodent urine)", "Fever with marked calf myalgia", "Conjunctival suffusion", "Jaundice with acute kidney injury"],
      model: "Leptospirosis, with features of severe (icteric) disease. He needs admission, antibiotics and renal support, with confirmation by PCR or serology.",
      answerLabel: "Leptospirosis",
      rule: "Water, red eyes, sore calves, yellow, kidneys.",
    },
    q3: {
      kind: "investigation",
      stem: "A forestry worker has had fatigue, headaches and migratory joint pains for three weeks. He has had many tick bites but noticed no rash. Lyme ELISA is negative.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Repeat the ELISA in 4 to 6 weeks", why: "Correct. A test taken early may precede antibody production; repeat if suspicion remains." },
        { text: "Tell him Lyme disease is excluded", why: "A negative test this early does not exclude infection.", errorType: "threshold" },
        { text: "Request an immunoblot on the same sample", why: "The immunoblot confirms a positive or equivocal ELISA; it is not the routine next step after an early negative result.", errorType: "sequencing" },
        { text: "Send a blood culture for Borrelia", why: "The organism is not grown by routine culture.", errorType: "knowledge" },
        { text: "Send the removed tick for testing", why: "Infection in a tick does not show whether the person is infected.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Timing governs interpretation of serology: early negatives are repeated; a negative after 12 weeks of symptoms makes the diagnosis unlikely.",
      rule: "Early negative: repeat.",
    },
    q4: {
      kind: "management",
      stem: "A 50-year-old man has a 10 cm expanding erythematous patch with central clearing on his thigh two weeks after camping in the New Forest. He is otherwise well and has no allergies.",
      lead: "Which is the most appropriate management?",
      options: [
        { text: "Oral doxycycline for three weeks, without serology", why: "Correct. Erythema migrans is a clinical diagnosis and doxycycline is first line in adults." },
        { text: "Lyme serology and treat only if positive", why: "Early serology is often negative; waiting risks dissemination.", errorType: "sequencing" },
        { text: "Oral flucloxacillin for 5 days", why: "Treats cellulitis, which is hot, tender and spreads faster; it is not active against Borrelia.", errorType: "discrimination" },
        { text: "Topical clotrimazole", why: "Treats ringworm, which is scaly and itchy at its edge.", errorType: "discrimination" },
        { text: "Intravenous ceftriaxone", why: "Reserved for central nervous system disease or unstable carditis.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Treat early localised Lyme disease promptly with an oral antibiotic.",
      rule: "Erythema migrans: doxycycline now.",
    },
    q5: {
      kind: "discrimination",
      stem: "A sheep farmer has had fever, dry cough and headache for a week during lambing. Chest X-ray shows patchy consolidation and his liver enzymes are raised. Routine sputum and blood cultures are negative.",
      lead: "Which organism is the most likely cause?",
      options: [
        { text: "Coxiella burnetii", why: "Correct. Q fever is acquired by inhaling aerosols from birth products of sheep, cattle and goats and causes atypical pneumonia with hepatitis." },
        { text: "Chlamydia psittaci", why: "An atypical pneumonia from birds, not sheep.", errorType: "discrimination" },
        { text: "Leptospira interrogans", why: "Acquired from water or rodent urine; myalgia, conjunctival suffusion, jaundice and kidney injury dominate.", errorType: "discrimination" },
        { text: "Borrelia burgdorferi", why: "Tick borne; does not cause pneumonia.", errorType: "knowledge" },
        { text: "Brucella melitensis", why: "From unpasteurised dairy or infected animals; undulant fever with sweats and joint or back pain, without pneumonia as the usual presentation.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Match the exposure to the organism: lambing and culture-negative atypical pneumonia with hepatitis points to Q fever.",
      rule: "The exposure names the zoonosis.",
    },
  },
  levels: {
    "Bite from an infected Ixodes tick in woodland, heath or long grass": { beginner: "A tick bite outdoors" },
    "Spirochaetes pass from tick gut to skin during a prolonged feed": { beginner: "Bacteria pass into the skin as the tick feeds" },
    "Erythema migrans: slowly expanding red patch": { beginner: "A slowly growing red ring" },
    "Antibodies appear only after several weeks": { beginner: "Blood tests turn positive only after weeks" },
    "Spread through blood and tissue to nerves, heart and joints": { beginner: "Bacteria spread round the body" },
    "Facial palsy, radicular pain, headache (neuroborreliosis)": { beginner: "Drooping face, shooting pains, headache" },
    "Lyme carditis: atrioventricular block": { beginner: "The heart's wiring is blocked" },
    "Late arthritis and chronic skin change": { beginner: "Swollen joints months later" },
  },
  enquiry: {
    opening: "Some people still feel tired, achy and foggy months after a properly treated infection, and want to know whether the bacteria are still there.",
    questions: [
      {
        question: "Why do some people have lasting symptoms after treated Lyme disease?",
        status: "debated",
        answer: {
          beginner: "Nobody is sure. The symptoms are real, but longer antibiotic courses have not been shown to help and can cause harm. Other causes should be looked for and the symptoms managed.",
          student: "Fatigue, pain and cognitive symptoms can persist after standard treatment. There is no good evidence of ongoing active infection in most cases, and trials of prolonged antibiotics have not shown lasting benefit. Slow resolution of tissue inflammation, another diagnosis, or reinfection should be considered.",
          advanced: "Proposed mechanisms include persistent immune activation, residual non-viable bacterial antigen, tissue damage and central sensitisation; none is established. There is no validated test of cure, because antibody can remain positive for years after successful treatment.",
        },
        discriminate: "Is there a biomarker that separates persisting viable organisms from a post-infectious state, and does it predict response to treatment?",
        limits: "Case definitions differ between studies, and symptoms such as fatigue are common in the general population.",
        claims: ["INF-ZOO-010"],
      },
    ],
  },
  sources: [S.ng95, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-ZOO-010", text: "Definition and routes of zoonotic infection; Borrelia burgdorferi transmission by Ixodes ticks with risk rising with duration of attachment; erythema migrans and its timing and appearance; disseminated disease affecting nerves, heart and joints and late skin change; delayed antibody response; features and exposures of leptospirosis, Q fever, brucellosis, psittacosis, cat scratch disease, toxoplasmosis and bite infections; uncertainty about the cause of persisting symptoms after treated Lyme disease. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-ZOO-001", text: "NICE NG95: diagnose Lyme disease clinically from erythema migrans (an enlarging, usually non-itchy, non-painful red rash, appearing 1 to 4 weeks, range 3 days to 3 months, after a tick bite) without testing. Without erythema migrans but with clinical suspicion, offer an IgM and IgG ELISA and consider treating while waiting if suspicion is high; follow a positive or equivocal ELISA with an immunoblot; if negative within 4 weeks of onset and suspicion remains, repeat 4 to 6 weeks later; if negative with symptoms for 12 weeks or more, do an immunoblot. Do not rule out Lyme disease on negative tests when suspicion is high. Adults and young people 12 and over: erythema migrans or non-focal symptoms, oral doxycycline for 21 days (amoxicillin 21 days, or azithromycin 17 days, as alternatives; no azithromycin with cardiac involvement); cranial or peripheral nerve involvement, doxycycline 21 days; central nervous system involvement, intravenous ceftriaxone 21 days; arthritis or acrodermatitis, 28 days; carditis, doxycycline 21 days, or intravenous ceftriaxone if haemodynamically unstable.", source: "nice-ng95", locator: "Recommendations 1.2.1 to 1.2.20 and table 1", review: "unreviewed" },
    { id: "INF-ZOO-020", text: "Clinical diagnosis and treatment of erythema migrans without serology; two-tier ELISA and immunoblot testing with repeat at 4 to 6 weeks if an early test is negative and the significance of a negative test after 12 weeks; ECG and lumbar puncture for organ involvement; tick removal and no routine prophylaxis; oral doxycycline for three weeks first line with amoxicillin or azithromycin as alternatives; intravenous ceftriaxone for central nervous system disease or unstable carditis; Jarisch-Herxheimer reaction; no prolonged repeated antibiotic courses for persisting symptoms; bite wound care with co-amoxiclav, tetanus and rabies post-exposure assessment; antibiotics for leptospirosis; investigation of other zoonoses with microbiology advice; prevention and notification. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
