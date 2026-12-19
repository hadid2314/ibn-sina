import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Malaria, centred on imported falciparum malaria in a returning UK traveller, with relapsing species as the contrast.
 * Teaching draft, not clinically reviewed. Investigation and treatment not yet checked against UK guidance.
 */
export const malaria: TopicPage = {
  slug: "malaria",
  vignette: {
    text:
      "A 34-year-old man returned ten days ago from three weeks visiting family in Nigeria. He took no tablets while away because he grew up there. For three days he has had fevers with shaking chills, drenching sweats, headache, aching muscles and loose stools. His temperature is 39.4 °C and heart rate 112 beats per minute. He looks slightly yellow, and the tip of his spleen can be felt. His platelet count is low.",
    question: "Which single piece of the history should decide the first test, and why can this not wait until tomorrow?",
    reveal:
      "Falciparum malaria. Fever in anyone who has returned from a malarial area is malaria until shown otherwise, whatever other symptoms are present. Childhood immunity fades within a few years of living elsewhere, so people visiting friends and relatives are the group most often affected. He needs a same-day blood film and rapid antigen test, assessment for features of severe disease, admission, and prompt treatment with an artemisinin-based medicine.",
  },
  summary: {
    beginner:
      "Malaria is an infection caused by a tiny parasite that is passed on by mosquito bites in hot countries. The parasite hides in the liver for a week or more, then invades red blood cells and bursts them, which causes high fevers, chills and sweats. One type can block small blood vessels in the brain, kidneys and lungs and kill within days. Any traveller with a fever after a trip to a malarial area needs a blood test the same day.",
    student:
      "Malaria is infection with Plasmodium parasites transmitted by the female Anopheles mosquito. Plasmodium falciparum causes nearly all severe disease and deaths; P. vivax and P. ovale leave dormant liver forms (hypnozoites) that cause relapses; P. malariae and P. knowlesi are less common. Features are non-specific: fever, rigors, headache, myalgia, vomiting and diarrhoea, with anaemia, jaundice, splenomegaly and thrombocytopenia. Diagnosis is by thick and thin blood films with a rapid diagnostic test (RDT), repeated if negative. Severe falciparum malaria (impaired consciousness, seizures, hypoglycaemia, acidosis, acute kidney injury, respiratory distress, high parasitaemia) is treated with intravenous (IV) artesunate; uncomplicated falciparum with oral artemisinin combination therapy (ACT). Vivax and ovale also need primaquine to clear hypnozoites, after testing for glucose-6-phosphate dehydrogenase (G6PD) deficiency. Malaria is notifiable.",
    advanced:
      "Falciparum is uniquely dangerous because it invades red cells of all ages, reaching very high parasite densities, and because mature parasites export adhesins (PfEMP1) to the red cell surface that bind endothelial receptors. Sequestration removes mature forms from the circulation, so the peripheral film under-represents the total parasite burden and a patient can deteriorate with a modest count. The simple fever periodicity taught for each species is rarely seen early in non-immune travellers, in whom broods are not synchronised. Anaemia reflects not only rupture of infected cells but also clearance of uninfected cells and marrow suppression.",
  },
  normal: {
    beginner: "Red blood cells carry oxygen and squeeze easily through the smallest blood vessels. The spleen removes old or damaged ones.",
    student:
      "Red cells are deformable and survive about 120 days; the spleen filters out rigid or abnormal cells. The liver takes up material arriving in portal and systemic blood, and capillary endothelium is normally non-adhesive to red cells.",
    advanced:
      "Inherited red cell variants (sickle cell trait, thalassaemias, G6PD deficiency, absence of the Duffy antigen) persist in populations because they reduce the severity of malaria or block invasion, which shows how strongly the parasite depends on normal red cell biology.",
  },
  keyPoints: [
    "Fever in a returning traveller from a malarial area is malaria until proven otherwise.",
    "Same-day thick and thin blood films with a rapid antigen test; one negative film does not exclude it.",
    "Falciparum kills: look for confusion, seizures, hypoglycaemia, acidosis, kidney injury and respiratory distress.",
    "Severe falciparum: IV artesunate. Uncomplicated falciparum: oral artemisinin combination therapy.",
    "Vivax and ovale relapse from the liver: add primaquine after a G6PD test.",
    "Prophylaxis is never fully protective, and a history of taking it does not exclude malaria.",
  ],
  mechanism: [
    {
      id: "bite",
      kind: "trigger",
      label: "Bite of an infected female Anopheles mosquito",
      why: {
        beginner: "The mosquito injects parasites into the skin while it feeds, usually between dusk and dawn.",
        student: "Sporozoites are injected with saliva. Risk is highest in sub-Saharan Africa and in travellers who took no or incomplete chemoprophylaxis, especially those visiting friends and relatives.",
      },
      claims: ["INF-MAL-010"],
    },
    {
      id: "liver",
      kind: "process",
      label: "Silent multiplication in the liver",
      from: [{ id: "bite", verb: "delivers sporozoites to", type: "causes" }],
      why: {
        beginner: "The parasites hide and multiply in liver cells for a week or more. The person feels well during this time.",
        student: "Sporozoites enter hepatocytes and divide into thousands of merozoites. This incubation period is symptom free: at least about a week, and usually within a month for falciparum. P. vivax and P. ovale also leave dormant hypnozoites that can reactivate months later.",
      },
      claims: ["INF-MAL-010"],
    },
    {
      id: "redcell",
      kind: "process",
      label: "Red cell invasion and synchronous rupture",
      from: [{ id: "liver", verb: "releases merozoites that cause", type: "causes" }],
      why: {
        beginner: "The parasites move into red blood cells, multiply, and burst them open to invade more.",
        student: "Each asexual cycle ends with schizont rupture, releasing merozoites, haemozoin and parasite products. Falciparum invades red cells of any age, so parasite counts climb quickly.",
      },
      claims: ["INF-MAL-010"],
    },
    {
      id: "fever",
      kind: "symptom",
      label: "Fever, rigors, sweats, headache and myalgia",
      from: [{ id: "redcell", verb: "triggers cytokine release, felt as", type: "causes" }],
      why: {
        beginner: "Each time red cells burst, the immune system reacts with a high fever, shaking chills and then sweating.",
        student: "Parasite products stimulate macrophages to release tumour necrosis factor and interleukins. Symptoms are non-specific and may include vomiting, diarrhoea and cough, so malaria is easily mistaken for flu or gastroenteritis.",
      },
      claims: ["INF-MAL-010"],
    },
    {
      id: "haemolysis",
      kind: "sign",
      label: "Anaemia, jaundice and splenomegaly",
      from: [{ id: "redcell", verb: "destroys red cells, producing", type: "causes" }],
      why: {
        beginner: "Burst red cells leave the person pale and slightly yellow, and the spleen swells as it clears the debris.",
        student: "Haemolysis of infected cells, splenic clearance of infected and uninfected cells and marrow suppression cause anaemia with unconjugated hyperbilirubinaemia. Dark urine suggests intravascular haemolysis.",
      },
      claims: ["INF-MAL-010"],
    },
    {
      id: "film",
      kind: "lab",
      label: "Parasites on blood film, low platelets",
      from: [{ id: "redcell", verb: "is revealed by", type: "reveals" }],
      why: {
        beginner: "The parasites can be seen inside red cells under the microscope, and the platelet count is usually low.",
        student: "Thick film detects parasites; thin film gives species and percentage parasitaemia. RDTs detect parasite antigen. Thrombocytopenia is very common and is a useful clue in a febrile traveller.",
      },
      claims: ["INF-MAL-010", "INF-MAL-020"],
    },
    {
      id: "sequestration",
      kind: "process",
      label: "Falciparum-infected cells stick in small vessels",
      from: [{ id: "redcell", verb: "in falciparum leads to", type: "causes" }],
      predict: "Mature falciparum parasites are rarely seen on a blood film. Where have those red cells gone?",
      why: {
        beginner: "Red cells carrying this type of parasite become sticky and clog tiny blood vessels in the brain, kidneys, lungs and gut.",
        student: "Parasite proteins on the red cell surface bind endothelium (cytoadherence) and uninfected cells (rosetting). Microvascular obstruction causes tissue hypoxia, lactic acidosis and endothelial activation, and hides parasites from the spleen.",
      },
      claims: ["INF-MAL-010"],
    },
    {
      id: "severe",
      kind: "complication",
      label: "Severe malaria: coma, hypoglycaemia, acidosis, kidney and lung injury",
      from: [{ id: "sequestration", verb: "causes organ failure:", type: "causes" }],
      why: {
        beginner: "Blocked vessels starve organs of oxygen. The person may become confused, fit, stop passing urine or struggle to breathe.",
        student: "Cerebral malaria (impaired consciousness, seizures), hypoglycaemia (parasite glucose use, impaired gluconeogenesis, and quinine if used), metabolic acidosis, acute kidney injury, pulmonary oedema or acute respiratory distress syndrome, severe anaemia, shock and bleeding. Pregnancy, young children and high parasitaemia raise the risk.",
      },
      claims: ["INF-MAL-010"],
    },
    {
      id: "relapse",
      kind: "complication",
      label: "Relapse from dormant liver forms (vivax, ovale)",
      from: [{ id: "liver", verb: "can months later cause", type: "risk" }],
      why: {
        beginner: "Two types of malaria leave sleeping parasites in the liver that wake up and cause the illness again.",
        student: "Hypnozoites are not killed by drugs that treat the blood stage. Primaquine clears them but causes haemolysis in G6PD deficiency, so test first.",
      },
      claims: ["INF-MAL-010", "INF-MAL-001", "INF-MAL-020"],
    },
  ],
  mindMap: [
    { label: "Species", items: ["P. falciparum (severe disease)", "P. vivax (relapses)", "P. ovale (relapses)", "P. malariae", "P. knowlesi"] },
    { label: "Who gets it in the UK", items: ["Visiting friends and relatives", "No or incomplete prophylaxis", "Sub-Saharan Africa travel", "Pregnant women and children at higher risk"] },
    { label: "Severe features", items: ["Impaired consciousness or seizures", "Hypoglycaemia", "Acidosis or raised lactate", "Acute kidney injury", "Respiratory distress", "Severe anaemia", "High parasitaemia", "Shock or bleeding"] },
    { label: "Tests", items: ["Thick and thin films", "Rapid diagnostic test", "FBC and platelets", "Glucose and lactate", "Renal and liver function", "G6PD before primaquine"] },
    { label: "Treatment", items: ["IV artesunate if severe", "Oral ACT if uncomplicated", "Primaquine for vivax and ovale", "Notify public health"] },
    { label: "Prevention", items: ["Awareness of risk", "Bite avoidance", "Chemoprophylaxis", "Prompt diagnosis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fever with rigors and sweats after travel to a malarial area", node: "fever", presents: ["fever"], claims: ["INF-MAL-010"] },
      { text: "Headache, muscle aches and fatigue", node: "fever", presents: ["headache", "muscle-pain-myalgia"] },
      { text: "Vomiting and diarrhoea, which can mislead towards gastroenteritis", node: "fever", presents: ["vomiting", "diarrhoea"] },
      { text: "Drowsiness, confusion or seizures", node: "severe", presents: ["confusion-acute-and-chronic", "fits-seizures"], claims: ["INF-MAL-010"] },
    ],
    signs: [
      { text: "Pyrexia and tachycardia; often no localising signs", node: "fever" },
      { text: "Pallor, jaundice and splenomegaly", node: "haemolysis", presents: ["jaundice", "organomegaly", "pallor-of-the-skin-and-conjunctiva"] },
      { text: "Reduced consciousness, rapid deep breathing, low urine output or dark urine", node: "severe", presents: ["decreased-loss-of-consciousness", "oliguria-anuria"] },
    ],
    labs: [
      { text: "Parasites on thick and thin film; positive rapid antigen test", node: "film", claims: ["INF-MAL-020"] },
      { text: "Thrombocytopenia, anaemia, raised bilirubin and lactate dehydrogenase", node: "haemolysis" },
      { text: "Low glucose, raised lactate, raised creatinine in severe disease", node: "severe" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urgent thick and thin blood films with a rapid diagnostic test, same day",
        shows: {
          beginner: "Shows whether parasites are in the blood, which type, and how many.",
          student: "Thick film for detection, thin film for species and percentage parasitaemia. If negative and suspicion remains, repeat over the following days: three negative films are usually needed before malaria is considered excluded.",
        },
        node: "film",
        claims: ["INF-MAL-020"],
      },
      {
        test: "Full blood count, glucose, urea and electrolytes, liver function tests, lactate or blood gas",
        shows: "Thrombocytopenia and anaemia support the diagnosis; hypoglycaemia, acidosis and kidney injury define severe disease.",
        node: "severe",
        claims: ["INF-MAL-020"],
      },
    ],
    confirmatory: [
      {
        test: "Species identification and parasite count by an experienced laboratory, with reference laboratory confirmation",
        shows: "Falciparum or mixed infection, and a parasitaemia above about 2% of red cells, is treated as higher risk in UK practice even if the patient looks well.",
        node: "film",
        claims: ["INF-MAL-020"],
      },
      { test: "Blood cultures, urinalysis and chest radiograph", shows: "Look for bacterial co-infection and other causes of fever in a traveller, such as enteric fever.", node: "fever", claims: ["INF-MAL-020"] },
    ],
    definitive: [
      { test: "G6PD assay before primaquine", shows: "Primaquine causes oxidative haemolysis in G6PD deficiency; the result decides whether and how it is given.", node: "relapse", claims: ["INF-MAL-020"] },
      { test: "Repeat films during treatment", shows: "A falling parasite count confirms response.", node: "film", claims: ["INF-MAL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess airway, breathing, circulation and conscious level; check capillary glucose and correct hypoglycaemia", claims: ["INF-MAL-001", "INF-MAL-020"] },
      { action: "Severe or complicated falciparum malaria: IV artesunate without delay, in a high-dependency or intensive care setting, with infectious diseases advice", claims: ["INF-MAL-001", "INF-MAL-020"] },
    ],
    firstLine: [
      { action: "Uncomplicated falciparum: admit and give an oral artemisinin combination therapy such as artemether with lumefantrine", claims: ["INF-MAL-001", "INF-MAL-020"] },
      { action: "Non-falciparum malaria: an oral ACT or chloroquine for the blood stage", claims: ["INF-MAL-020"] },
      { action: "Notify the health protection team; malaria is a notifiable disease", claims: ["INF-MAL-001"] },
    ],
    definitive: [
      { action: "P. vivax and P. ovale: primaquine after the blood-stage course to clear hypnozoites, once G6PD status is known; not given in pregnancy", claims: ["INF-MAL-020"] },
      { action: "Advice for future travel: bite avoidance, chemoprophylaxis suited to the destination, and early testing for any fever in the year after return", claims: ["INF-MAL-020"] },
    ],
    escalation: [
      { action: "Careful fluid balance (overload risks pulmonary oedema), frequent glucose monitoring, treatment of seizures, broad-spectrum antibiotics if bacterial sepsis is possible, renal replacement or ventilation if needed", claims: ["INF-MAL-020"] },
      { action: "Pregnant women, children and anyone with high parasitaemia: early specialist advice and a low threshold for parenteral treatment", claims: ["INF-MAL-001", "INF-MAL-020"] },
    ],
  },
  reasoning: [
    { answer: "Red cells are flexible oxygen carriers that pass freely through capillaries; the spleen removes damaged ones." },
    { answer: "Parasites multiply in the liver, then invade and rupture red cells in cycles; falciparum-infected cells also stick to vessel walls." },
    { answer: "Cytokine-driven fever, haemolytic anaemia and jaundice, and in falciparum microvascular obstruction with brain, kidney and lung injury, hypoglycaemia and acidosis." },
    { answer: "A non-specific febrile illness after travel, often with headache, myalgia, vomiting or diarrhoea, low platelets and sometimes a palpable spleen." },
    { answer: "Enteric fever, dengue and other arboviral infections, viral hepatitis, influenza, gastroenteritis, meningitis, acute HIV infection, rickettsial infection and bacterial sepsis." },
    { answer: "Impaired consciousness, seizures, hypoglycaemia, acidosis, respiratory distress, oliguria, jaundice with dark urine, shock, bleeding, high parasitaemia, pregnancy." },
    { answer: "Confirm species and parasite count the same day; kill blood-stage parasites fast with an artemisinin (IV if severe); support failing organs; then clear liver forms in vivax and ovale." },
    { answer: "Any severe feature or inability to take tablets means IV artesunate; vivax or ovale adds primaquine; G6PD deficiency and pregnancy change the choice of drugs." },
  ],
  twist: {
    change: "The species comes back as P. vivax rather than falciparum, in a woman who had the same illness treated four months ago after a trip to India.",
    consequence: "This is a relapse from hypnozoites, not treatment failure or reinfection. The blood stage is treated again, and this time primaquine is added after a G6PD test to clear the liver forms.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why Plasmodium falciparum causes organ failure when the other species rarely do.",
      prompt: "Think about which red cells it invades and what happens to infected cells in small vessels.",
      keyPoints: ["Invades red cells of all ages, so very high parasite counts", "Infected cells adhere to endothelium and to other red cells", "Microvascular obstruction and tissue hypoxia", "Lactic acidosis, cerebral, renal and pulmonary injury", "Sequestered parasites escape the spleen and the blood film"],
      model: "Falciparum can invade red cells of any age, so the parasite burden rises quickly. As the parasite matures it places adhesive proteins on the red cell surface. These cells stick to capillary and venule endothelium and form rosettes with uninfected cells, obstructing the microcirculation. Tissues become hypoxic, lactate rises, and endothelial activation adds inflammation and leak. The brain, kidneys and lungs are affected, producing coma, acute kidney injury and respiratory distress. Sequestration also keeps mature parasites out of the spleen and off the film.",
      rule: "Falciparum sticks; sticking blocks; blocking kills.",
    },
    q2: {
      kind: "recognition",
      stem: "A 27-year-old woman has had fever, headache and diarrhoea for two days. She flew back from Ghana two weeks ago and took her prophylaxis on most days. Her platelet count is low.",
      prompt: "What is the diagnosis to exclude first, and how?",
      keyPoints: ["Travel to an endemic area within the incubation period", "Prophylaxis does not exclude it", "Non-specific symptoms including diarrhoea", "Thrombocytopenia as a clue", "Same-day blood films and rapid test"],
      model: "Malaria, most likely falciparum given travel to West Africa. Prophylaxis reduces but does not remove the risk, particularly if doses were missed. She needs thick and thin blood films and a rapid diagnostic test today, with repeat films if the first is negative.",
      answerLabel: "Malaria: urgent blood films",
      rule: "Fever plus travel equals a malaria film today.",
    },
    q3: {
      kind: "investigation",
      stem: "A 45-year-old man has fever and rigors eight days after returning from Uganda. His first thick and thin blood films and rapid test are negative. He remains febrile.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Repeat the blood films over the next one to two days", why: "Correct. Parasitaemia can be below the detection limit early on; a single negative film does not exclude malaria." },
        { text: "Reassure and discharge: malaria is excluded", why: "One negative film is not enough.", errorType: "threshold" },
        { text: "Request malaria serology", why: "Antibody tests show past exposure and have no role in acute diagnosis.", errorType: "knowledge" },
        { text: "Start primaquine", why: "Primaquine targets liver hypnozoites and is not treatment for an undiagnosed fever.", errorType: "mechanism" },
        { text: "Wait for the fever to show a three-day pattern", why: "Periodicity is unreliable, and waiting risks severe disease.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Films are repeated when suspicion persists; other causes of fever in a traveller are investigated at the same time.",
      rule: "One negative film is not a negative work-up.",
    },
    q4: {
      kind: "management",
      stem: "A 30-year-old woman with falciparum malaria is drowsy, with a Glasgow Coma Scale score of 11, a capillary glucose of 2.8 mmol/L and a parasitaemia of 8%.",
      lead: "After correcting her glucose, which treatment is most appropriate?",
      options: [
        { text: "Intravenous artesunate", why: "Correct. Impaired consciousness, hypoglycaemia and high parasitaemia are all features of severe malaria.", },
        { text: "Oral artemether with lumefantrine", why: "Appropriate for uncomplicated falciparum, not for severe disease or a drowsy patient.", errorType: "threshold" },
        { text: "Oral chloroquine", why: "Falciparum is widely resistant to chloroquine.", errorType: "knowledge" },
        { text: "Oral primaquine", why: "Acts on liver forms of vivax and ovale; it does not treat severe falciparum.", errorType: "mechanism" },
        { text: "Intravenous ceftriaxone alone", why: "Antibiotics may be added if bacterial sepsis is possible but do not treat malaria.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Parenteral artesunate clears parasites faster than quinine and is the treatment of choice for severe falciparum malaria; glucose is monitored closely.",
      rule: "Severe falciparum: IV artesunate.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 23-year-old man is treated for P. vivax malaria with a blood-stage course and recovers. He is to be given a second drug to prevent recurrence.",
      lead: "Which test is needed before that drug is started?",
      options: [
        { text: "Glucose-6-phosphate dehydrogenase assay", why: "Correct. Primaquine can cause severe haemolysis in G6PD deficiency." },
        { text: "Thiopurine methyltransferase level", why: "Relevant before azathioprine, not primaquine.", errorType: "discrimination" },
        { text: "Sickle cell screen", why: "Sickle trait affects malaria severity but does not determine primaquine safety.", errorType: "discrimination" },
        { text: "Liver ultrasound", why: "Hypnozoites cannot be imaged.", errorType: "mechanism" },
        { text: "Duffy antigen typing", why: "Explains resistance to vivax invasion; it does not guide treatment.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Vivax and ovale leave hypnozoites in the liver. Primaquine eradicates them, and G6PD status is checked first.",
      rule: "Vivax or ovale: G6PD, then primaquine.",
    },
  },
  levels: {
    "Bite of an infected female Anopheles mosquito": { beginner: "An infected mosquito bites" },
    "Silent multiplication in the liver": { beginner: "Parasites hide and multiply in the liver" },
    "Red cell invasion and synchronous rupture": { beginner: "Parasites burst red blood cells" },
    "Fever, rigors, sweats, headache and myalgia": { beginner: "High fever, shaking chills and sweats" },
    "Anaemia, jaundice and splenomegaly": { beginner: "Pale, yellow, swollen spleen" },
    "Parasites on blood film, low platelets": { beginner: "Parasites seen in a blood sample" },
    "Falciparum-infected cells stick in small vessels": { beginner: "Sticky red cells block tiny vessels" },
    "Severe malaria: coma, hypoglycaemia, acidosis, kidney and lung injury": { beginner: "Brain, kidneys and lungs start to fail" },
    "Relapse from dormant liver forms (vivax, ovale)": { beginner: "Sleeping parasites wake up later" },
  },
  enquiry: {
    opening: "Two children in the same village carry the same number of parasites. One plays outside; the other is in a coma.",
    questions: [
      {
        question: "Why do only some people with falciparum parasites in their blood develop cerebral malaria?",
        status: "debated",
        answer: {
          beginner: "Nobody is sure. It seems to depend on how sticky that particular parasite is, how strongly the person's immune system reacts, and whether they have met malaria before.",
          student: "Proposed contributors are the parasite's adhesion variants (some bind brain endothelium preferentially), the intensity of the host inflammatory response, and partial immunity from repeated exposure, which limits disease more than it limits infection. Inherited red cell variants such as sickle cell trait also protect.",
          advanced: "Mechanical obstruction by sequestered cells, endothelial activation with loss of barrier function, and brain swelling have each been put forward as the proximate cause of coma and death; they are not mutually exclusive and their relative weight probably differs between African children and non-immune adults. Trials of adjuncts aimed at inflammation or swelling have not so far improved outcome, which leaves the causal chain unresolved.",
        },
        discriminate: "If obstruction alone were sufficient, the density of sequestered parasites in brain vessels should predict coma regardless of the host's inflammatory markers.",
        limits: "Human brain tissue is studied mainly after death, and animal models reproduce sequestration poorly.",
        claims: ["INF-MAL-010"],
      },
    ],
  },
  sources: [S.cksMalaria, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-MAL-010", text: "Plasmodium life cycle (sporozoites, liver stage, hypnozoites in vivax and ovale, erythrocytic cycle), cytokine-mediated fever, haemolysis and splenomegaly, falciparum cytoadherence and sequestration, features of severe malaria, risk groups among UK travellers, protective red cell variants, and uncertainty over the pathogenesis of cerebral malaria. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-MAL-001", text: "Malaria is Plasmodium infection of red cells spread by female Anopheles mosquitoes: falciparum causes most deaths; vivax and ovale have dormant liver stages causing relapse months or years later; malariae can persist; knowlesi can be severe. Suspect malaria in anyone unwell or febrile who has visited an endemic area, whatever their chemoprophylaxis; it is often misdiagnosed as a viral illness, influenza, gastroenteritis or hepatitis, and absence of fever does not exclude it. Severe features: impaired consciousness, seizures, prostration, renal impairment, acidosis, hypoglycaemia, respiratory distress, severe anaemia, bleeding, shock and haemoglobinuria. Admit immediately for suspected severe or complicated malaria, suspected falciparum, pregnancy, children and people over 65; discuss all others urgently with infectious diseases. All cases are notifiable.", source: "nice-cks-malaria", locator: "CKS Malaria: Summary", review: "unreviewed" },
    { id: "INF-MAL-020", text: "Thick and thin films with rapid diagnostic test and repeat films; baseline bloods, cultures and imaging; G6PD testing; IV artesunate for severe falciparum; oral artemisinin combination therapy; chloroquine for non-falciparum; primaquine for hypnozoites; fluid balance and supportive care; travel advice. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
