import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Infective endocarditis. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against guidance.
 * Antibiotic choices are described in outline only; local microbiology policy decides them.
 */
export const infectiveEndocarditis: TopicPage = {
  slug: "infective-endocarditis",
  vignette: {
    text:
      "A 34-year-old man who injects heroin has had three weeks of fevers, drenching night sweats and weight loss, and for five days a cough with sharp right-sided chest pain. Temperature 38.9 °C, pulse 108 beats per minute. There are needle marks in both arms, a pansystolic murmur at the lower left sternal edge that is louder when he breathes in, and large pulsing waves in the neck veins. Chest X-ray shows several round shadows, some with a cavity.",
    question: "What links the fever, the murmur and the shadows in the lungs?",
    reveal:
      "Right-sided infective endocarditis of the tricuspid valve. Bacteria injected with the drug, most often Staphylococcus aureus, have settled on the valve and built infected clumps called vegetations. The valve now leaks, and fragments break off and lodge in the lungs as septic emboli. He needs three sets of blood cultures before antibiotics, an echocardiogram and weeks of intravenous treatment.",
  },
  summary: {
    beginner:
      "Infective endocarditis is an infection of the inner lining of the heart, usually on a valve. Germs that get into the blood stick to a damaged or artificial valve and grow into clumps. The clumps damage the valve so that it leaks, and bits can break off and block blood vessels elsewhere. It causes a long fever and a new heart murmur, and needs weeks of antibiotics into a vein and sometimes an operation.",
    student:
      "Infective endocarditis (IE) is infection of the endocardium, usually a valve, forming vegetations of platelets, fibrin and organisms. Risk factors: prosthetic valves and other intracardiac devices, previous IE, structural or congenital heart disease, injecting drug use, intravascular lines and poor dentition. Common organisms: Staphylococcus aureus, viridans streptococci, enterococci and coagulase-negative staphylococci (prosthetic valves). Presentation: fever with a new or changing murmur, embolic and immune phenomena, or heart failure. Diagnosis uses the modified Duke criteria: positive blood cultures and echocardiographic evidence are the major criteria. Take three sets of blood cultures before antibiotics, then transthoracic echocardiography (TTE), with transoesophageal echocardiography (TOE) if needed. Treat with prolonged intravenous antibiotics guided by microbiology, and with surgery for heart failure, uncontrolled infection or high embolic risk.",
    advanced:
      "Clinical pictures have shifted from subacute streptococcal disease on rheumatic valves towards acute staphylococcal disease related to healthcare, devices and injecting. The classic peripheral signs are now uncommon at presentation. Culture-negative endocarditis usually reflects prior antibiotics, and otherwise fastidious organisms. Sensitivity of TTE is limited, especially for prosthetic valves and abscesses, so a negative scan does not close the question when suspicion is high.",
  },
  normal: {
    beginner: "The heart valves are smooth flaps that open and close with every beat. Their smooth lining gives germs in the blood nothing to hold on to.",
    student:
      "Intact valvular endothelium resists bacterial adhesion and thrombus formation. Transient bacteraemia from brushing teeth or chewing is common and is normally cleared without consequence.",
    advanced: "Valves have no blood supply of their own, so once organisms are established inside a vegetation, host defences and antibiotics reach them poorly.",
  },
  keyPoints: [
    "Fever plus a new murmur is endocarditis until proven otherwise.",
    "Three sets of blood cultures from separate sites before antibiotics.",
    "Staphylococcus aureus is the commonest cause overall.",
    "Injecting drug use: tricuspid valve and septic emboli to the lungs.",
    "A lengthening PR interval suggests an aortic root abscess.",
    "A normal transthoracic echo does not exclude it.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Abnormal valve or device, plus bacteria in the blood",
      why: {
        beginner: "Two things are needed: a rough or artificial surface in the heart, and germs in the bloodstream.",
        student: "Substrate: prosthetic valve, previous endocarditis, degenerative, bicuspid or rheumatic valve, congenital heart disease, pacing leads. Bacteraemia: injecting drug use, lines, dialysis, dental disease, skin infection, invasive procedures. Virulent organisms such as Staphylococcus aureus can infect normal valves.",
      },
      claims: ["CV-IE-010"],
    },
    {
      id: "nbte",
      kind: "process",
      label: "Platelets and fibrin deposit on damaged endothelium",
      from: [{ id: "risk", verb: "turbulent flow injures the lining, so", type: "causes" }],
      why: {
        beginner: "A tiny scab forms on the roughened valve.",
        student: "Jets of blood from high to low pressure denude endothelium on the low-pressure side of a valve, where a sterile platelet-fibrin thrombus forms.",
      },
      claims: ["CV-IE-010"],
    },
    {
      id: "vegetation",
      kind: "process",
      label: "Bacteria adhere and grow into a vegetation",
      from: [{ id: "nbte", verb: "is seeded during bacteraemia, and", type: "causes" }],
      predict: "The bacteria are buried inside a clump with no blood vessels. What does that mean for treatment?",
      why: {
        beginner: "Germs stick to the scab, multiply and are covered by more clot, which hides them.",
        student: "Organisms with surface adhesins bind the thrombus, multiply and are covered by further fibrin. Inside the avascular vegetation they are shielded from phagocytes, so bactericidal antibiotics are needed in high dose for weeks.",
      },
      claims: ["CV-IE-010"],
    },
    {
      id: "fever",
      kind: "symptom",
      label: "Fever, night sweats, malaise and weight loss",
      from: [{ id: "vegetation", verb: "sheds bacteria continuously, causing", type: "causes" }],
      why: {
        beginner: "Germs leak into the blood all the time, so the fever goes on and on.",
        student: "Continuous bacteraemia drives a persistent inflammatory response. Onset is acute with Staphylococcus aureus and subacute with viridans streptococci.",
      },
      claims: ["CV-IE-010"],
    },
    {
      id: "murmur",
      kind: "sign",
      label: "New or changing regurgitant murmur",
      from: [{ id: "vegetation", verb: "destroys the valve, producing a", type: "reveals" }],
      why: {
        beginner: "The infection eats into the valve so that it no longer closes, and leaking blood makes a noise.",
        student: "Leaflet perforation, chordal rupture or failure of coaptation cause regurgitation. Mitral and aortic valves are most often affected; the tricuspid valve in people who inject drugs.",
      },
      claims: ["CV-IE-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Positive blood cultures and a vegetation on echocardiography",
      from: [{ id: "vegetation", verb: "is shown by", type: "reveals" }],
      why: "The same organism in separate cultures shows the continuous bacteraemia typical of an endovascular infection. An oscillating mass on a valve, an abscess or new dehiscence of a prosthetic valve are the echocardiographic major criteria. Inflammatory markers are raised and a normocytic anaemia is common.",
      claims: ["CV-IE-010"],
    },
    {
      id: "peripheral",
      kind: "sign",
      label: "Embolic and immune signs in skin, eyes and urine",
      from: [{ id: "vegetation", verb: "sends out fragments and immune complexes, seen as", type: "causes" }],
      why: {
        beginner: "Small bits of the clump block tiny vessels, and the immune reaction inflames others.",
        student: "Vascular: splinter haemorrhages, Janeway lesions, conjunctival petechiae. Immunological: Osler nodes, Roth spots, glomerulonephritis with haematuria. Splenomegaly and clubbing occur in long-standing disease.",
      },
      claims: ["CV-IE-010"],
    },
    {
      id: "hf",
      kind: "complication",
      label: "Acute heart failure, abscess and heart block",
      from: [{ id: "murmur", verb: "if severe leads to", type: "risk" }],
      why: {
        beginner: "A valve that suddenly leaks badly floods the lungs. Infection can also burrow into the heart wall and its wiring.",
        student: "Acute severe regurgitation gives the ventricle no time to adapt. Spread into the aortic root forms an abscess near the conducting tissue, lengthening the PR interval.",
      },
      claims: ["CV-IE-010"],
    },
    {
      id: "emboli",
      kind: "complication",
      label: "Septic emboli: stroke, infarcts and lung abscesses",
      from: [{ id: "vegetation", verb: "can fragment, causing", type: "risk" }],
      why: {
        beginner: "Larger pieces travel to the brain, spleen, kidneys or limbs from the left side of the heart, and to the lungs from the right.",
        student: "Left-sided emboli cause stroke, mycotic aneurysms and splenic or renal infarcts. Right-sided emboli cause multiple cavitating lung lesions. Risk is greatest with large mobile vegetations and early in treatment.",
      },
      claims: ["CV-IE-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Prosthetic valve", "Previous endocarditis", "Congenital or valvular heart disease", "Injecting drug use", "Intravascular lines and dialysis", "Poor dentition"] },
    { label: "Organisms", items: ["Staphylococcus aureus", "Viridans streptococci", "Enterococci", "Coagulase-negative staphylococci", "HACEK group", "Fungi"] },
    { label: "Peripheral signs", items: ["Splinter haemorrhages", "Janeway lesions", "Osler nodes", "Roth spots", "Clubbing", "Splenomegaly"] },
    { label: "Duke major criteria", items: ["Typical organism in separate blood cultures", "Vegetation, abscess or new prosthetic dehiscence on echo", "New valvular regurgitation"] },
    { label: "Reasons for surgery", items: ["Heart failure", "Uncontrolled infection or abscess", "Large vegetation with emboli", "Prosthetic valve dysfunction"] },
  ],
  presentation: {
    symptoms: [
      { text: "Persistent fever, rigors and night sweats", node: "fever", presents: ["fever", "night-sweats"] },
      { text: "Malaise, weight loss, aching joints and back", node: "fever", presents: ["weight-loss", "fatigue"] },
      { text: "Breathlessness from valve failure", node: "hf", presents: ["breathlessness"] },
      { text: "Sudden weakness, speech disturbance or loss of vision", node: "emboli", presents: ["limb-weakness"] },
      { text: "Pleuritic chest pain and cough in right-sided disease", node: "emboli", presents: ["pain-on-inspiration"] },
    ],
    signs: [
      { text: "New or changed murmur", node: "murmur", presents: ["heart-murmurs"] },
      { text: "Splinter haemorrhages, Janeway lesions, Osler nodes, Roth spots", node: "peripheral", presents: ["nail-abnormalities"] },
      { text: "Splenomegaly; clubbing in long-standing disease", node: "peripheral", presents: ["organomegaly"] },
      { text: "Signs of heart failure", node: "hf" },
      { text: "Needle marks, line sites, poor dentition", node: "risk" },
    ],
    labs: [
      { text: "Positive blood cultures", node: "tests" },
      { text: "Raised CRP and white cell count; normocytic anaemia", node: "tests" },
      { text: "Microscopic haematuria", node: "peripheral", presents: ["abnormal-urinalysis"] },
      { text: "Prolonged PR interval on ECG", node: "hf" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Three sets of blood cultures from separate sites, taken at intervals before antibiotics",
        shows: {
          beginner: "Blood is taken several times to catch the germ and prove that it is in the blood continuously.",
          student: "Identifies the organism and its sensitivities and shows persistent bacteraemia. In a septic patient the cultures are taken quickly and treatment is not delayed.",
        },
        node: "tests",
        claims: ["CV-IE-020"],
      },
      { test: "FBC, CRP, U&E, urinalysis", shows: "Inflammation, anaemia, renal function before nephrotoxic antibiotics, and haematuria from glomerulonephritis or emboli.", node: "tests", claims: ["CV-IE-020"] },
      { test: "ECG, repeated during treatment", shows: "A lengthening PR interval or new block suggests spread into the aortic root.", node: "hf", claims: ["CV-IE-020"] },
    ],
    confirmatory: [
      { test: "Transthoracic echocardiography", shows: "Vegetations, valve regurgitation and ventricular function. First-line imaging, but a normal study does not exclude the diagnosis.", node: "tests", claims: ["CV-IE-020"] },
    ],
    definitive: [
      { test: "Transoesophageal echocardiography", shows: "More sensitive for small vegetations, prosthetic valves and abscesses. Used when the transthoracic study is negative or inadequate and suspicion remains, or to look for complications.", node: "tests", claims: ["CV-IE-020"] },
      { test: "CT or MRI of brain, chest or abdomen when symptoms suggest emboli", shows: "Infarcts, abscesses and mycotic aneurysms, which change the timing of surgery.", node: "emboli", claims: ["CV-IE-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Unwell or septic: take cultures promptly, then start empirical intravenous antibiotics chosen with microbiology according to valve type, onset and risk of resistant organisms", claims: ["CV-IE-020"] },
      { action: "Signs of heart failure, heart block or stroke: urgent cardiology and cardiac surgical discussion", claims: ["CV-IE-020"] },
    ],
    firstLine: [
      { action: "Prolonged intravenous bactericidal antibiotics, narrowed to the organism once cultures and sensitivities are known, typically for several weeks", claims: ["CV-IE-020"] },
      { action: "Care by an endocarditis team (cardiology, microbiology, cardiac surgery); monitor temperature, inflammatory markers, renal function, drug levels and the ECG", claims: ["CV-IE-020"] },
    ],
    definitive: [
      { action: "Valve surgery for heart failure from valve destruction, uncontrolled infection (abscess, persistent bacteraemia, resistant organisms) or prevention of embolism from large vegetations", claims: ["CV-IE-020"] },
      { action: "Remove the source: infected lines or devices; dental assessment; referral to drug services", claims: ["CV-IE-020"] },
    ],
    escalation: [
      { action: "Prosthetic valve endocarditis or an aortic root abscess: early surgical review, as antibiotics alone often fail", claims: ["CV-IE-020"] },
      { action: "Afterwards: advice on dental hygiene, the symptoms of recurrence and the risks of non-medical procedures such as piercing; antibiotic prophylaxis is not given routinely for dental procedures in the UK", claims: ["CV-IE-001"] },
    ],
  },
  reasoning: [
    { answer: "Smooth valve endothelium gives bacteria nothing to adhere to, and brief bacteraemias are cleared." },
    { answer: "Damaged endothelium collects a platelet-fibrin thrombus that is seeded during bacteraemia and grows into a vegetation." },
    { answer: "Continuous bacteraemia, valve destruction with regurgitation, emboli, immune complex disease and local spread." },
    { answer: "Fever with a new murmur; or unexplained fever in someone with a prosthetic valve or who injects drugs; or stroke or heart failure with fever." },
    { answer: "Other causes of prolonged fever: abscess, tuberculosis, lymphoma, vasculitis, lupus (which can cause sterile vegetations) and atrial myxoma." },
    { answer: "Acute heart failure, new conduction block, stroke, and persisting fever or bacteraemia on treatment." },
    { answer: "Identify the organism before treating, give long bactericidal intravenous therapy, and operate when the valve fails or infection is not controlled." },
    { answer: "Prosthetic material, the organism, vegetation size, abscess formation and haemodynamic state." },
  ],
  twist: {
    change: "On day 6 of antibiotics for aortic valve endocarditis, a patient's fever persists and the ECG shows the PR interval has lengthened since admission.",
    consequence: "This suggests an aortic root abscess extending towards the conducting system. It needs urgent transoesophageal echocardiography and surgical review; continuing the same antibiotics and waiting is not enough.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why infective endocarditis needs weeks of high-dose intravenous bactericidal antibiotics when most bacteraemias need far less.",
      prompt: "Where are the bacteria, and what reaches them?",
      keyPoints: ["Vegetation of platelets and fibrin", "Valves are avascular", "Organisms shielded from phagocytes at high density", "Antibiotic must diffuse in and kill without immune help"],
      model: "The organisms live deep inside a vegetation of platelets and fibrin on an avascular valve. Phagocytes cannot enter it, bacterial density is very high and many organisms are dividing slowly. Antibiotic reaches them only by diffusion from the blood, so it must be bactericidal, at high concentration and sustained for weeks to sterilise the vegetation.",
      rule: "Avascular, shielded infection: long, bactericidal, intravenous.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old man had a tissue aortic valve replacement four months ago. He has had low-grade fever and lethargy for three weeks. There is an early diastolic murmur that was not recorded at discharge.",
      prompt: "What must be excluded and what is the first step?",
      keyPoints: ["Prosthetic valve is a major risk factor", "Fever plus new regurgitant murmur", "Prosthetic valve endocarditis", "Blood cultures before antibiotics, then echocardiography"],
      model: "Prosthetic valve endocarditis. A new regurgitant murmur with fever after valve replacement suggests infection with dehiscence or leaflet destruction. Take three sets of blood cultures before any antibiotic, then arrange echocardiography, which will usually need to be transoesophageal.",
      answerLabel: "Prosthetic valve endocarditis",
      rule: "Fever with a prosthetic valve: culture first.",
    },
    q3: {
      kind: "investigation",
      stem: "A 50-year-old woman with a bicuspid aortic valve has had fevers for two weeks. She is haemodynamically stable. Her GP is considering oral antibiotics for a presumed chest infection.",
      lead: "What is the most important investigation before any antibiotic is given?",
      options: [
        { text: "Three sets of blood cultures from separate sites", why: "Correct. Prior antibiotics are the commonest reason for culture-negative endocarditis." },
        { text: "Transthoracic echocardiogram", why: "Needed, but it does not identify the organism and can follow the cultures.", errorType: "sequencing" },
        { text: "Chest X-ray", why: "Does not address the valve.", errorType: "application" },
        { text: "Rheumatoid factor", why: "A minor immunological criterion at most.", errorType: "knowledge" },
        { text: "Single blood culture", why: "One set cannot show persistent bacteraemia or distinguish a contaminant.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "In a stable patient the organism should be secured before treatment. Several sets from different sites over time show sustained bacteraemia.",
      rule: "Stable and febrile with a valve lesion: cultures before antibiotics.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 68-year-old man has endocarditis and blood cultures grow Streptococcus gallolyticus (formerly Streptococcus bovis).",
      lead: "Which further investigation does this organism prompt?",
      options: [
        { text: "Colonoscopy", why: "Correct. This organism is associated with colorectal neoplasia." },
        { text: "Dental radiograph", why: "Prompted by viridans streptococci.", errorType: "discrimination" },
        { text: "HIV test", why: "Not specifically linked to this organism.", errorType: "knowledge" },
        { text: "Cystoscopy", why: "Enterococcal endocarditis is the one linked to the urinary tract.", errorType: "discrimination" },
        { text: "Bronchoscopy", why: "No association.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "The organism points to the portal of entry: mouth for viridans streptococci, skin and lines for staphylococci, bowel for Streptococcus gallolyticus.",
      rule: "Streptococcus gallolyticus: look at the colon.",
    },
    q5: {
      kind: "management",
      stem: "A man with Staphylococcus aureus aortic valve endocarditis on appropriate antibiotics becomes acutely breathless with pulmonary oedema. Echocardiography shows severe aortic regurgitation from a perforated cusp.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Urgent valve surgery", why: "Correct. Heart failure from acute valve destruction is the main indication for surgery." },
        { text: "Complete the antibiotic course, then reassess", why: "Acute severe regurgitation will not improve with antibiotics.", errorType: "sequencing" },
        { text: "Change to a different antibiotic", why: "The problem is mechanical, not antimicrobial.", errorType: "mechanism" },
        { text: "Start anticoagulation", why: "Does not treat the leak and raises the risk of intracranial bleeding.", errorType: "application" },
        { text: "Diuretics alone on the ward", why: "A holding measure only.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "The ventricle cannot adapt to sudden severe regurgitation. Stabilise and operate without waiting for the antibiotic course to finish.",
      rule: "Heart failure in endocarditis: call the surgeons.",
      safetyCritical: true,
    },
  },
  levels: {
    "Abnormal valve or device, plus bacteria in the blood": { beginner: "A rough valve and germs in the blood" },
    "Platelets and fibrin deposit on damaged endothelium": { beginner: "A tiny clot forms on the valve" },
    "Bacteria adhere and grow into a vegetation": { beginner: "Germs stick and grow into a clump" },
    "Fever, night sweats, malaise and weight loss": { beginner: "Fever and sweats that will not go away" },
    "New or changing regurgitant murmur": { beginner: "A new murmur from a leaking valve" },
    "Positive blood cultures and a vegetation on echocardiography": { beginner: "Blood tests grow the germ; a scan shows the clump" },
    "Embolic and immune signs in skin, eyes and urine": { beginner: "Marks on the nails, hands and eyes" },
    "Acute heart failure, abscess and heart block": { beginner: "The heart fails or its wiring is damaged" },
    "Septic emboli: stroke, infarcts and lung abscesses": { beginner: "Infected bits travel to the brain, organs or lungs" },
  },
  enquiry: {
    opening: "Most people have bacteria in the blood for a few minutes after brushing their teeth. Almost none of them get endocarditis.",
    questions: [
      {
        question: "Why does everyday bacteraemia so rarely infect a heart valve?",
        status: "established",
        answer: {
          beginner: "A healthy valve is too smooth for germs to stick to, and the blood clears them in minutes. A valve that is already rough or artificial gives them a foothold.",
          student: "Infection needs both a receptive surface (platelet-fibrin thrombus on damaged endothelium, or prosthetic material) and organisms with adhesins that bind it. Transient low-grade bacteraemia is cleared quickly, and most oral commensals adhere poorly to intact endothelium.",
          advanced: "Staphylococcus aureus is the exception that tests the rule: it binds endothelium directly and can infect structurally normal valves. Cumulative exposure from daily activities is far greater than that from occasional dental procedures, which is part of the reasoning behind restricting antibiotic prophylaxis.",
        },
        discriminate: "If procedures were the main cause, cases would cluster after dental treatment; if daily bacteraemia matters more, oral hygiene would be the better target.",
        limits: "The contribution of individual procedures to risk is hard to measure because the disease is uncommon.",
        claims: ["CV-IE-010"],
      },
      {
        question: "Should people at high risk take antibiotics before dental treatment?",
        status: "debated",
        answer: {
          beginner: "Countries disagree. The UK does not give them routinely; some other countries give them to the highest-risk patients.",
          student: "The argument against is that benefit is unproven and that antibiotics carry their own harms; the argument for is that the disease is severe in those with prosthetic valves or previous endocarditis. UK practice is not to give prophylaxis routinely, while allowing for individual discussion.",
          advanced: "Trend studies after changes in policy have been interpreted in both directions and cannot establish cause. A randomised trial large enough to settle the question has not been done.",
        },
        discriminate: "A randomised comparison in high-risk patients, which would need to be very large.",
        limits: "Stated in outline only. The current wording of UK guidance was not checked for this page.",
        claims: ["CV-IE-020"],
      },
    ],
  },
  sources: [S.cg64, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-IE-010", text: "Pathogenesis from endothelial injury through sterile thrombus to infected vegetation; risk factors; common organisms and their portals of entry; acute and subacute presentations; right-sided disease in people who inject drugs; embolic and immunological signs; valve destruction, abscess and conduction block; septic emboli; structure of the modified Duke criteria; why prolonged bactericidal therapy is needed. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-IE-001", text: "NICE CG64: people at increased risk are those with acquired valve stenosis or regurgitation, valve replacement, structural congenital heart disease (with stated exceptions), hypertrophic cardiomyopathy or previous endocarditis; offer them information on oral health, symptoms of endocarditis, the risks of invasive and non-medical procedures such as piercing and tattooing, and why prophylaxis is not routine; antibiotic prophylaxis is not recommended routinely for dental procedures or for gastrointestinal, genitourinary or respiratory tract procedures; no chlorhexidine mouthwash; investigate and treat infections promptly.", source: "nice-cg64", locator: "Recommendations 1.1.1-1.1.6", review: "unreviewed" },
    { id: "CV-IE-020", text: "Three sets of blood cultures before antibiotics; baseline bloods, urinalysis and serial ECGs; transthoracic then transoesophageal echocardiography; imaging for emboli; empirical then targeted prolonged intravenous antibiotics chosen with microbiology; endocarditis team care and monitoring; indications for surgery (heart failure, uncontrolled infection, prevention of embolism); source removal; early surgical review for prosthetic valve infection and abscess; antibiotic prophylaxis not routine for dental procedures in the UK. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
