import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Facial and periorbital swelling: how fluid collects in the loose tissues of the face and lids, and how to separate
 * infection (preseptal and orbital cellulitis, dental and salivary infection), allergic and bradykinin angioedema,
 * low-protein or fluid-overload states (nephrotic syndrome) and venous or orbital congestion (superior vena cava
 * obstruction, thyroid eye disease). Teaching draft, not clinically reviewed. Investigation and management points come
 * from general UK teaching and have not yet been checked against UK guidance.
 */
export const facialPeriorbitalSwelling: TopicPage = {
  slug: "facial-periorbital-swelling",
  vignette: {
    text:
      "A 7-year-old boy has had a blocked nose and a cold for 5 days. Since yesterday his left upper and lower lids have become red, hot and swollen so that the eye is almost closed. Today he has a temperature of 39.1 °C. When the lids are parted, the left eye is pushed slightly forward, it hurts him to look around, and he cannot look fully to the left or up. He says things look blurry on that side.",
    question: "What is causing the swelling, and what should happen first?",
    reveal:
      "Orbital (post-septal) cellulitis, most often spreading from the ethmoid sinuses in children. Lid swelling alone could be preseptal cellulitis, but proptosis, painful and restricted eye movements and reduced vision mean the infection is behind the orbital septum. He needs admission, intravenous antibiotics, assessment of visual acuity, colour vision and pupils, contrast CT of the orbits and sinuses to look for an abscess, and joint ophthalmology, ENT and paediatric care.",
  },
  summary: {
    beginner:
      "The skin around the eyes and face is loose, so fluid builds up there easily and the swelling shows quickly. Infection, allergy, kidney or heart problems, and blocked veins can all cause it. A swollen eye that bulges, hurts to move or sees less well, or a swelling of the lips and tongue that affects breathing, needs emergency care.",
    student:
      "Group the causes by mechanism: infection (preseptal cellulitis, orbital cellulitis, dental abscess, parotitis, insect bite with secondary infection, shingles), increased capillary permeability (allergic reaction, anaphylaxis, histamine angioedema), bradykinin angioedema (angiotensin-converting enzyme (ACE) inhibitor, hereditary angioedema), low plasma oncotic pressure or fluid overload (nephrotic syndrome, renal or heart failure), venous obstruction (superior vena cava (SVC) obstruction, cavernous sinus thrombosis) and orbital disease (thyroid eye disease, tumour). Morning puffiness of both eyes suggests a systemic cause; a hot, tender one-sided swelling suggests infection. Dip the urine in every child with puffy eyes.",
    advanced:
      "Bradykinin-mediated angioedema has no urticaria or itch, evolves over hours and responds poorly to adrenaline, antihistamines and steroids, so recognising ACE-inhibitor or hereditary angioedema changes treatment. Orbital cellulitis can look preseptal in a child who will not open the eye; when the eye cannot be examined properly, image.",
  },
  normal: {
    beginner: "Fluid normally leaks a little out of small blood vessels and is carried back by the veins and lymph channels.",
    student:
      "Starling forces balance capillary hydrostatic pressure against plasma oncotic pressure, and lymphatics return the small net filtrate. Periorbital skin is thin with loose subcutaneous tissue, so small rises in filtration show first there, especially after lying flat. The orbital septum separates the lids (preseptal) from the orbit (post-septal).",
    advanced: "Facial veins have few or no effective valves and connect with the cavernous sinus through the ophthalmic veins, which is why infection in the 'danger triangle' of the face can spread intracranially.",
  },
  keyPoints: [
    "Proptosis, painful or restricted eye movements, reduced vision or colour vision, or an RAPD: orbital cellulitis, not preseptal.",
    "Swelling of lips, tongue or throat with stridor, wheeze or low blood pressure: anaphylaxis; give intramuscular adrenaline.",
    "Angioedema without urticaria in someone taking an ACE inhibitor: bradykinin-mediated; stop the drug and protect the airway.",
    "Puffy eyes in a child: dip the urine for protein (nephrotic syndrome).",
    "Facial swelling with distended neck and chest veins: think superior vena cava obstruction.",
  ],
  mechanism: [
    {
      id: "fluid",
      kind: "trigger",
      label: "Loose facial and lid tissue fills easily when filtration exceeds drainage",
      why: {
        beginner: "Thin, loose skin around the eyes swells as soon as a little extra fluid collects.",
        student: "Oedema forms when capillary hydrostatic pressure or permeability rises, plasma oncotic pressure falls, or venous or lymphatic drainage is blocked. The lids and face show it early because the tissue is loose.",
      },
      claims: ["EYP-FPS-010"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Infection spreads into the lids, orbit or face (cellulitis, abscess)",
      from: [{ id: "fluid", verb: "is produced when", type: "causes" }],
      predict: "Why is a child with sinusitis at risk of orbital rather than just lid infection?",
      why: {
        beginner: "Germs from a sinus, tooth, scratch or bite cause a hot, red, painful swelling.",
        student: "Preseptal cellulitis follows skin breaks, bites or styes and stays in front of the septum. Orbital cellulitis usually spreads from the ethmoid sinus through the thin lamina papyracea. Dental abscess and parotitis (for example mumps) swell the lower face.",
      },
      claims: ["EYP-FPS-010"],
    },
    {
      id: "allergy",
      kind: "process",
      label: "Histamine or bradykinin makes capillaries leaky (allergy, angioedema)",
      from: [{ id: "fluid", verb: "is produced when", type: "causes" }],
      why: {
        beginner: "An allergy or certain medicines make blood vessels leak, so the lips, eyes or tongue puff up.",
        student: "Mast cell release of histamine gives rapid, itchy swelling with urticaria (allergic reactions, anaphylaxis). Bradykinin excess gives slower, non-itchy angioedema without urticaria: ACE inhibitors block bradykinin breakdown; hereditary angioedema is C1 esterase inhibitor deficiency.",
      },
      claims: ["EYP-FPS-010"],
    },
    {
      id: "oncotic",
      kind: "process",
      label: "Low plasma protein or salt and water retention (nephrotic syndrome, renal or heart failure)",
      from: [{ id: "fluid", verb: "is produced when", type: "causes" }],
      why: {
        beginner: "When the kidneys leak protein or the body holds on to water, fluid gathers around both eyes, especially in the morning.",
        student: "Heavy proteinuria lowers albumin and oncotic pressure, and the kidney retains sodium. Periorbital oedema is often the first sign of nephrotic syndrome in children (usually minimal change disease). Renal failure, heart failure and hypothyroidism also cause facial puffiness.",
      },
      claims: ["EYP-FPS-010"],
    },
    {
      id: "venous",
      kind: "process",
      label: "Venous or orbital congestion (SVC obstruction, thyroid eye disease, tumour)",
      from: [{ id: "fluid", verb: "is produced when", type: "causes" }],
      why: {
        beginner: "A blocked vein in the chest or swelling inside the eye socket backs fluid up into the face and lids.",
        student: "SVC obstruction (usually lung cancer or lymphoma, or a central line thrombus) raises venous pressure in the head, neck and arms. Thyroid eye disease swells orbital fat and muscle, causing lid oedema and proptosis. Cavernous sinus thrombosis gives bilateral proptosis with cranial nerve palsies.",
      },
      claims: ["EYP-FPS-010"],
    },
    {
      id: "septal",
      kind: "sign",
      label: "Proptosis, painful restricted eye movements and reduced vision",
      from: [{ id: "infect", verb: "shows behind the septum as", type: "reveals" }],
      why: {
        beginner: "The eye is pushed forward, hurts to move and may not see as well, showing infection behind the eye.",
        student: "These orbital signs, with reduced colour vision and an RAPD, separate orbital from preseptal cellulitis, where the eye itself is white, moves freely and sees normally.",
      },
      claims: ["EYP-FPS-010"],
    },
    {
      id: "urine",
      kind: "lab",
      label: "Heavy proteinuria with low serum albumin",
      from: [{ id: "oncotic", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A urine dipstick shows lots of protein, and a blood test shows the protein level in the blood is low.",
        student: "Dipstick heavy proteinuria, a high urine protein to creatinine ratio, low albumin and raised cholesterol define nephrotic syndrome. Renal function, thyroid function and NT-proBNP look for other systemic causes.",
      },
      claims: ["EYP-FPS-020"],
    },
    {
      id: "airway",
      kind: "complication",
      label: "Airway obstruction and shock",
      from: [{ id: "allergy", verb: "can cause", type: "risk" }],
      why: "Swelling of the tongue, pharynx and larynx obstructs the airway; anaphylaxis adds bronchospasm and vasodilatory shock. Bradykinin angioedema can close the airway without any rash.",
      claims: ["EYP-FPS-010"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Orbital abscess, cavernous sinus thrombosis, meningitis or sight loss",
      from: [{ id: "infect", verb: "can progress to", type: "risk" }],
      why: "Orbital infection can form a subperiosteal or orbital abscess, compress the optic nerve, or spread through valveless veins to the cavernous sinus and meninges.",
      claims: ["EYP-FPS-010"],
    },
  ],
  mindMap: [
    { label: "Infection", items: ["Preseptal cellulitis", "Orbital cellulitis", "Dental abscess", "Parotitis (including mumps)", "Infected bite or stye", "Herpes zoster ophthalmicus"] },
    { label: "Allergic and bradykinin", items: ["Allergic reaction", "Anaphylaxis", "ACE inhibitor angioedema", "Hereditary angioedema", "Contact dermatitis"] },
    { label: "Systemic fluid", items: ["Nephrotic syndrome", "Acute nephritis", "Renal failure", "Heart failure", "Hypothyroidism"] },
    { label: "Venous and orbital", items: ["Superior vena cava obstruction", "Cavernous sinus thrombosis", "Thyroid eye disease", "Orbital tumour"] },
    { label: "Trauma and other", items: ["Facial or orbital trauma", "Long-term corticosteroid (moon face)", "Insect bite"] },
    { label: "Red flags", items: ["Proptosis or reduced vision", "Painful restricted eye movements", "Stridor, wheeze or hypotension", "Tongue or throat swelling", "Distended neck veins", "Fever with headache or cranial nerve palsy"] },
    { label: "Key tests", items: ["Visual acuity, colour vision, pupils", "Urine dipstick", "Albumin and renal function", "CT orbits and sinuses", "Mast cell tryptase", "C4 level", "CT chest"] },
  ],
  presentation: {
    symptoms: [
      { text: "Red, hot, tender swelling of one eye's lids after a cold or a scratch", node: "infect", presents: ["fever"] },
      { text: "Blurred vision or pain on moving the eye", node: "septal", presents: ["eye-pain-discomfort"] },
      { text: "Rapid itchy swelling with hives after a food, sting or drug", node: "allergy", presents: ["allergy-allergic-reaction"] },
      { text: "Noisy breathing, wheeze or feeling faint with the swelling", node: "airway", presents: ["anaphylaxis-presentation", "stridor"] },
      { text: "Puffy eyes on waking, frothy urine and ankle swelling", node: "oncotic", presents: ["peripheral-oedema-and-ankle-swelling"] },
      { text: "Swollen face and arms, worse on bending, with breathlessness", node: "venous", presents: ["breathlessness"] },
    ],
    signs: [
      { text: "Proptosis, painful or restricted eye movements, reduced acuity or colour vision, RAPD", node: "septal" },
      { text: "Urticaria with lip and lid swelling; or non-itchy swelling without rash", node: "allergy" },
      { text: "Bilateral soft periorbital oedema with pitting oedema elsewhere", node: "oncotic" },
      { text: "Dilated neck and chest wall veins with facial plethora", node: "venous" },
      { text: "Bilateral proptosis with cranial nerve palsies and a very unwell patient", node: "spread" },
    ],
    labs: [
      { text: "Heavy proteinuria and low albumin", node: "urine", claims: ["EYP-FPS-020"] },
      { text: "Raised inflammatory markers; abscess or sinus disease on CT", node: "spread", claims: ["EYP-FPS-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Airway and observations; then visual acuity, colour vision, pupils and eye movements in a swollen eye",
        shows: {
          beginner: "Makes sure breathing is safe, then checks whether the eye itself is affected.",
          student: "Stridor, wheeze or hypotension mean anaphylaxis or airway angioedema. Any orbital sign (proptosis, restricted or painful movement, reduced acuity or colour vision, RAPD) means orbital cellulitis.",
        },
        node: "septal",
        claims: ["EYP-FPS-020"],
      },
      { test: "Urine dipstick, with albumin, renal function and urine protein to creatinine ratio if positive", shows: "Nephrotic or nephritic syndrome.", node: "urine", claims: ["EYP-FPS-020"] },
      { test: "Full blood count, CRP and blood cultures in suspected cellulitis", shows: "Inflammatory response; bacteraemia.", node: "infect", claims: ["EYP-FPS-020"] },
    ],
    confirmatory: [
      { test: "Contrast CT of orbits and sinuses for suspected orbital cellulitis or when the eye cannot be examined", shows: "Post-septal inflammation, subperiosteal or orbital abscess, sinus disease; cavernous sinus thrombosis on venous phase.", node: "spread", claims: ["EYP-FPS-020"] },
      { test: "Mast cell tryptase after suspected anaphylaxis; C4 (with C1 inhibitor level and function) for recurrent angioedema without urticaria", shows: "Supports anaphylaxis; low C4 suggests hereditary angioedema.", node: "allergy", claims: ["EYP-FPS-020"] },
    ],
    definitive: [
      { test: "CT chest for suspected SVC obstruction; thyroid function and orbital imaging for thyroid eye disease", shows: "Mediastinal mass or thrombus; enlarged extraocular muscles.", node: "venous", claims: ["EYP-FPS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Anaphylaxis: call for help, lie flat (or sit if breathing is difficult), intramuscular adrenaline 500 micrograms in an adult (repeat after 5 minutes if needed), oxygen and fluids", claims: ["EYP-FPS-002", "EYP-FPS-020"] },
      { action: "Bradykinin angioedema with airway involvement: early senior airway support; specific treatment (C1 esterase inhibitor concentrate or a bradykinin receptor antagonist) under specialist advice; stop any ACE inhibitor", claims: ["EYP-FPS-020"] },
      { action: "Orbital cellulitis: admit, intravenous antibiotics, monitor vision and pupils regularly, urgent CT and joint ophthalmology and ENT review", claims: ["EYP-FPS-003", "EYP-FPS-020"] },
    ],
    firstLine: [
      { action: "Preseptal cellulitis with a normal eye and a well patient: oral antibiotics with clear safety-netting and early review; admit young children or anyone who cannot be examined", claims: ["EYP-FPS-020"] },
      { action: "Allergic swelling without airway or circulatory compromise: non-sedating antihistamine and avoidance of the trigger", claims: ["EYP-FPS-001"] },
      { action: "Dental abscess: drainage and dental treatment, antibiotics if spreading or systemically unwell", claims: ["EYP-FPS-020"] },
    ],
    definitive: [
      { action: "Nephrotic syndrome: paediatric or renal referral, corticosteroid for likely minimal change disease in children, fluid and salt restriction, and attention to infection and clot risk", claims: ["EYP-FPS-020"] },
      { action: "SVC obstruction: urgent oncology assessment, tissue diagnosis, and treatment of the cause, with stenting for severe symptoms", claims: ["EYP-FPS-020"] },
      { action: "Abscess drainage by ENT or ophthalmology when CT shows a collection or vision is threatened", claims: ["EYP-FPS-020"] },
    ],
    escalation: [
      { action: "Airway compromise: anaesthetics and ENT immediately; orbital signs: emergency ophthalmology; bilateral proptosis with cranial nerve palsies: suspect cavernous sinus thrombosis and involve neurology and critical care; refer anaphylaxis and recurrent angioedema to an allergy or immunology clinic", claims: ["EYP-FPS-020"] },
    ],
  },
  reasoning: [
    { answer: "Starling forces and lymphatic drainage normally balance; loose facial and lid tissue swells as soon as that balance tips." },
    { answer: "Infection, leaky capillaries from histamine or bradykinin, low oncotic pressure or salt retention, and venous or orbital congestion tip the balance." },
    { answer: "Swelling, with the cause's own dangers: airway obstruction, shock, orbital abscess, optic nerve compression and intracranial spread." },
    { answer: "Onset and speed, one side or both, heat and pain, itch and urticaria, vision and eye movements, medicines, urine changes and breathing." },
    { answer: "Common: allergic swelling, preseptal cellulitis, dental abscess, insect bites. Dangerous: anaphylaxis, airway angioedema, orbital cellulitis, cavernous sinus thrombosis, SVC obstruction; systemic: nephrotic syndrome, renal or heart failure, hypothyroidism." },
    { answer: "Stridor, wheeze or hypotension; tongue or throat swelling; proptosis, painful or restricted eye movements, reduced vision; distended neck veins; fever with cranial nerve palsy." },
    { answer: "Secure the airway, treat anaphylaxis, decide preseptal versus orbital on eye signs, dip the urine, image the orbit or chest when indicated, and treat the cause." },
    { answer: "Eye signs move a lid infection to emergency orbital care; urticaria or its absence and the drug history decide allergic versus bradykinin treatment; proteinuria redirects to renal care." },
  ],
  twist: {
    change: "Instead, a 63-year-old woman who started ramipril 3 months ago wakes with a swollen lower lip and tongue. There is no rash or itch, and her voice is becoming muffled.",
    consequence: "ACE inhibitor angioedema, mediated by bradykinin. Call for senior airway support early, stop ramipril permanently, and seek specialist advice on bradykinin-directed treatment; adrenaline and antihistamines are often ineffective but may be given if anaphylaxis cannot be excluded.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a child with nephrotic syndrome often first presents with puffy eyes in the morning.",
      prompt: "Which Starling force has changed, and what does lying flat do?",
      keyPoints: ["Glomerular protein leak", "Low albumin lowers oncotic pressure", "Renal sodium retention adds volume", "Fluid leaves capillaries into loose tissue", "Lying flat redistributes fluid to the face"],
      model: "Damaged glomeruli leak albumin, so plasma oncotic pressure falls and the kidney retains sodium and water. Net filtration rises and fluid gathers where tissue is loosest. Lying flat overnight lets it collect around the eyes; during the day it shifts to the legs.",
      rule: "Puffy eyes in a child: dip the urine.",
    },
    q2: {
      kind: "recognition",
      stem: "A 9-year-old girl has a swollen, red left upper lid after sinusitis. The eye is pushed forward and she has pain and double vision on looking up.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Sinusitis source", "Lid swelling", "Proptosis", "Painful restricted movement", "Orbital cellulitis"],
      model: "Orbital (post-septal) cellulitis. Admit for intravenous antibiotics, monitor vision and pupils, arrange contrast CT for an abscess, and involve ophthalmology and ENT.",
      answerLabel: "Orbital cellulitis",
      rule: "Lid swelling plus eye signs: orbital, not preseptal.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 35-year-old man has had several episodes of non-itchy swelling of his face and hands lasting 2 to 3 days, and attacks of abdominal pain. There is never a rash. His father had similar episodes. He takes no medicines.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Hereditary angioedema", why: "Correct. Recurrent non-itchy angioedema without urticaria, abdominal attacks and a family history." },
        { text: "Allergic angioedema", why: "Usually itchy, with urticaria and a clear trigger.", errorType: "discrimination" },
        { text: "ACE inhibitor angioedema", why: "He takes no medicines.", errorType: "reading" },
        { text: "Nephrotic syndrome", why: "Causes persistent, gravitational oedema, not episodic attacks.", errorType: "discrimination" },
        { text: "Superior vena cava obstruction", why: "Persistent and progressive, with distended veins.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Bradykinin excess from C1 esterase inhibitor deficiency causes episodic swelling of skin and bowel wall without urticaria; C4 is low.",
      rule: "Swelling without hives plus family history: hereditary angioedema.",
    },
    q4: {
      kind: "investigation",
      stem: "A 4-year-old boy has had puffy eyes for a week, worse in the mornings, and now swollen ankles. He is well otherwise.",
      lead: "What is the most useful first test?",
      options: [
        { text: "Urine dipstick for protein", why: "Correct. Heavy proteinuria points to nephrotic syndrome." },
        { text: "Skin prick allergy tests", why: "Allergy does not cause progressive gravitational oedema.", errorType: "discrimination" },
        { text: "CT orbits", why: "No orbital signs; the swelling is bilateral and systemic.", errorType: "application" },
        { text: "Echocardiogram", why: "Heart failure is rare at this age and the urine is quicker and more likely to help.", errorType: "sequencing" },
        { text: "Thyroid function tests", why: "Less likely, and the dipstick comes first.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "A bedside dipstick confirms proteinuria in minutes; albumin and urine protein to creatinine ratio follow.",
      rule: "Puffy child: dip the urine.",
    },
    q5: {
      kind: "management",
      stem: "A 24-year-old woman develops swollen lips and lids, generalised hives, wheeze and a blood pressure of 78/40 mmHg minutes after eating a cake containing nuts.",
      lead: "What is the first drug to give?",
      options: [
        { text: "Intramuscular adrenaline 500 micrograms", why: "Correct. Anaphylaxis with airway and circulatory involvement." },
        { text: "Oral antihistamine", why: "Too slow and does not treat shock or bronchospasm.", errorType: "sequencing" },
        { text: "Intravenous hydrocortisone", why: "Not a first-line emergency treatment; adrenaline comes first.", errorType: "sequencing" },
        { text: "Nebulised salbutamol alone", why: "Treats wheeze only, not the whole reaction.", errorType: "application" },
        { text: "Intravenous adrenaline bolus by a junior doctor", why: "IV adrenaline is for specialist use; IM is the first route.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Intramuscular adrenaline into the anterolateral thigh reverses vasodilatation, bronchospasm and mucosal swelling; repeat after 5 minutes if no improvement.",
      rule: "Anaphylaxis: IM adrenaline first.",
      safetyCritical: true,
    },
  },
  levels: {
    "Loose facial and lid tissue fills easily when filtration exceeds drainage": { beginner: "Loose skin swells easily" },
    "Infection spreads into the lids, orbit or face (cellulitis, abscess)": { beginner: "Infection causes swelling" },
    "Histamine or bradykinin makes capillaries leaky (allergy, angioedema)": { beginner: "Allergy makes vessels leak" },
    "Low plasma protein or salt and water retention (nephrotic syndrome, renal or heart failure)": { beginner: "Kidneys leak protein or hold water" },
    "Venous or orbital congestion (SVC obstruction, thyroid eye disease, tumour)": { beginner: "Blocked veins back fluid up" },
    "Proptosis, painful restricted eye movements and reduced vision": { beginner: "Bulging eye that hurts to move" },
    "Heavy proteinuria with low serum albumin": { beginner: "Protein in the urine" },
    "Airway obstruction and shock": { beginner: "Breathing can be blocked" },
    "Orbital abscess, cavernous sinus thrombosis, meningitis or sight loss": { beginner: "Infection can spread to the brain" },
  },
  enquiry: {
    opening: "Two swellings can look identical on the face yet come from entirely different chemical messengers, one answering to adrenaline and one not.",
    questions: [
      {
        question: "Why do only a small minority of people taking ACE inhibitors develop angioedema?",
        status: "debated",
        answer: {
          beginner: "Everyone on these tablets breaks down a swelling chemical more slowly, but only some people have other weak spots that let it build up enough to cause swelling.",
          student: "ACE inhibitors slow bradykinin breakdown in everyone; angioedema seems to need additional reductions in other bradykinin-degrading enzymes, and risk is higher in people of Black African or Caribbean heritage, smokers and those with previous drug-related angioedema.",
          advanced: "Candidate explanations include genetic variation in aminopeptidase P and neprilysin activity and concurrent drugs (for example gliptins or mTOR inhibitors) that block other breakdown routes; why attacks can start after years of uneventful use is not explained.",
        },
        discriminate: "Does measured activity of other bradykinin-degrading enzymes predict who will develop angioedema on an ACE inhibitor?",
        limits: "Cases are uncommon and unpredictable, so most evidence is from case-control studies.",
        claims: ["EYP-FPS-010"],
      },
    ],
  },
  sources: [S.ng79, S.rcukAnaphylaxis, S.cksAngioOedema, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYP-FPS-010", text: "Starling forces and the loose periorbital tissue; the orbital septum and valveless facial veins; preseptal versus orbital cellulitis and ethmoid spread; histamine versus bradykinin angioedema (ACE inhibitor, hereditary C1 esterase inhibitor deficiency); nephrotic syndrome and other fluid-retaining states; superior vena cava obstruction, thyroid eye disease and cavernous sinus thrombosis; airway and intracranial complications; risk factors for ACE inhibitor angioedema. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYP-FPS-001", text: "CKS angio-oedema: swelling of deep dermis, subcutaneous or submucosal tissue (lips, tongue, eyelids, genitals, hands, feet; less often bowel or airway); allergic, ACE-inhibitor induced, hereditary, acquired (lymphoma, connective tissue disease) or idiopathic; histamine and/or bradykinin mediated. Rapidly developing angio-oedema without anaphylaxis: slow IV or IM chlorphenamine and hydrocortisone and emergency admission. Stable: remove the cause, a non-sedating antihistamine, plus a short oral corticosteroid course if severe; refer to immunology or dermatology if the cause cannot be found or avoided. Anaphylaxis: ABCDE, IM adrenaline repeated after 5 minutes if no improvement, then every 5 minutes; afterwards refer to an allergy service and give two adrenaline auto-injectors.", source: "nice-cks-angio-oedema-anaphylaxis", locator: "Summary", review: "unreviewed" },
    { id: "EYP-FPS-002", text: "Recognition by sudden airway, breathing or circulation problems usually with skin changes; call for help, remove trigger, lie flat (sit if breathing easier, left side if pregnant); IM adrenaline 1 mg/mL into the anterolateral thigh: over 12 years 500 micrograms, 6 to 12 years 300, 6 months to 6 years 150, under 6 months 100 to 150; airway, high-flow oxygen, pulse oximetry, ECG and BP monitoring; repeat IM adrenaline after 5 minutes and give a crystalloid bolus (adults 500 to 1,000 mL, children 10 mL/kg); refractory algorithm if no improvement after two doses; IV adrenaline only by experienced specialists.", source: "rcuk-anaphylaxis-2021", locator: "Anaphylaxis algorithm 2021 (one-page algorithm and its footnotes 1 to 3)", review: "unreviewed" },
    { id: "EYP-FPS-003", text: "NG79 (acute sinusitis): usual course 2 to 3 weeks; no antibiotic for symptoms of 10 days or less. Around 10 days or more without improvement: consider a high-dose nasal corticosteroid for 14 days (12 and over) and no antibiotic or a back-up antibiotic (use if no improvement within 7 days or worse). Systemically very unwell or high risk: immediate antibiotic; refer to hospital for severe systemic infection or intraorbital, periorbital or intracranial complications. Adults: phenoxymethylpenicillin 5 days first choice; co-amoxiclav if very unwell or high risk; doxycycline or clarithromycin if allergic (erythromycin in pregnancy). Paracetamol or ibuprofen; little evidence for saline or decongestants.", source: "nice-ng79", locator: "Recommendations 1.1.1 to 1.1.9, 1.2.1 (table 1), 1.3.1 to 1.3.3", review: "unreviewed" },
    { id: "EYP-FPS-020", text: "Airway assessment; acuity, colour vision, pupils and eye movements; urine dipstick, albumin, renal function and protein to creatinine ratio; blood count, CRP and cultures; contrast CT orbits and sinuses; mast cell tryptase; C4 and C1 inhibitor studies; CT chest and thyroid function; intramuscular adrenaline 500 micrograms in adults with repeat after 5 minutes for anaphylaxis; bradykinin-directed treatment under specialist advice and stopping ACE inhibitors; admission and IV antibiotics for orbital cellulitis; oral antibiotics and safety-netting for preseptal cellulitis; antihistamine for mild allergy; dental drainage; corticosteroid for childhood nephrotic syndrome; oncology and stenting for SVC obstruction; abscess drainage; escalation and allergy referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
