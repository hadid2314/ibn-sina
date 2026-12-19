import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Necrotising enterocolitis in the preterm neonate. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management are not yet checked against
 * NICE or other UK guidance.
 */
export const necrotisingEnterocolitis: TopicPage = {
  slug: "necrotising-enterocolitis",
  vignette: {
    text:
      "A boy born at 27 weeks' gestation is now 16 days old on the neonatal unit. His formula feeds were increased over the past few days. Overnight he has had larger, green-stained gastric aspirates, three apnoeas with bradycardia and an unstable temperature. His abdomen is distended, shiny and tender, and there is fresh blood in the nappy. Platelets have fallen and a blood gas shows a metabolic acidosis with raised lactate. The abdominal X-ray shows dilated bowel loops with a bubbly, linear lucency running along the bowel wall.",
    question: "What is the gas doing inside the wall of the bowel, and why has this happened to a preterm baby who was starting to feed?",
    reveal:
      "Necrotising enterocolitis. The preterm gut has a thin barrier, poor motility, an immature blood supply and an exaggerated inflammatory response. Milk provides substrate for an abnormal bacterial population, bacteria breach the injured mucosa, and the inflammation and ischaemia that follow kill segments of bowel wall. Gas made by bacteria tracks within the wall (pneumatosis intestinalis). The first steps are to stop feeds, decompress the stomach, take cultures and start broad-spectrum intravenous antibiotics, support circulation and breathing, and involve the paediatric surgeons early.",
  },
  summary: {
    beginner:
      "Necrotising enterocolitis is a serious bowel illness of premature babies. Part of the bowel wall becomes inflamed, is invaded by bacteria and can die. The baby stops tolerating milk, the tummy swells, there may be blood in the nappy and the baby becomes generally unwell. Treatment is to rest the bowel, feed through a vein, give antibiotics and, if the bowel has perforated or died, operate. Breast milk lowers the risk.",
    student:
      "Necrotising enterocolitis (NEC) is acute inflammatory necrosis of the bowel, mainly in preterm and very low birthweight infants, typically in the second or third week of life after enteral feeds have begun. Risk factors: prematurity, low birthweight, formula feeding, intrauterine growth restriction, perinatal hypoxia, sepsis and congenital heart disease. Features: feed intolerance, bilious aspirates or vomiting, abdominal distension and tenderness, bloody stools, and systemic signs (apnoea, bradycardia, temperature instability, shock). Abdominal X-ray: dilated loops, bowel wall oedema, pneumatosis intestinalis (gas in the wall, the hallmark), portal venous gas, and pneumoperitoneum if perforated. Bloods: thrombocytopenia, metabolic acidosis, raised lactate and C-reactive protein (CRP). Management: nil by mouth, nasogastric decompression, intravenous fluids and total parenteral nutrition (TPN), broad-spectrum intravenous antibiotics, cardiorespiratory support and serial examination and X-rays; surgery for perforation or failure of medical treatment. Complications: perforation, sepsis, strictures, short bowel syndrome and neurodevelopmental impairment.",
    advanced:
      "No single cause explains NEC. Current models combine intestinal immaturity, dysbiosis with a relative excess of Gram-negative organisms, and an exaggerated innate response through Toll-like receptor 4, which also impairs mucosal perfusion. Term infants who develop NEC usually have an identifiable perfusion problem such as congenital heart disease. Spontaneous intestinal perforation (an isolated ileal perforation in the first days of life, without pneumatosis) is a separate entity that is often confused with it. Staging systems (modified Bell) describe severity but early stages are non-specific, which makes both diagnosis and research definitions unreliable.",
  },
  normal: {
    beginner: "A healthy bowel lining is a tight, mucus-covered barrier with a good blood supply. It lets food through and keeps gut bacteria out.",
    student:
      "The mucosal barrier (tight junctions, mucus, secretory IgA, antimicrobial peptides), coordinated motility, a regulated splanchnic circulation and a balanced microbiome let the newborn gut absorb milk while tolerating colonising bacteria. Human milk supplies IgA, oligosaccharides and growth factors.",
    advanced: "These defences mature in the third trimester. Before then, motility is disorganised, the barrier is leaky, and epithelial innate immune signalling is geared for a sterile womb and responds excessively to bacterial products.",
  },
  keyPoints: [
    "A preterm baby in the second or third week who stops tolerating feeds, with a distended abdomen and bloody stools.",
    "Biggest risk factors: prematurity and low birthweight; formula increases risk, breast milk protects.",
    "X-ray hallmark: pneumatosis intestinalis. Portal venous gas is ominous; free air means perforation.",
    "Stop feeds, decompress, cultures and broad-spectrum intravenous antibiotics, parenteral nutrition, serial X-rays.",
    "Surgery for perforation or deterioration despite medical treatment.",
    "Survivors risk strictures, short bowel syndrome and neurodevelopmental impairment.",
  ],
  mechanism: [
    {
      id: "preterm",
      kind: "trigger",
      label: "Prematurity with enteral feeding and abnormal gut colonisation",
      why: {
        beginner: "A baby born too early has an unfinished gut. Milk feeds and hospital bacteria arrive before it is ready.",
        student: "Immature barrier, motility and immunity; formula more than breast milk; antibiotic exposure and the unit environment favour dysbiosis. Hypoxia, growth restriction and congenital heart disease add a perfusion insult.",
      },
      claims: ["PAED-NEC-010"],
    },
    {
      id: "injury",
      kind: "process",
      label: "Mucosal injury and bacterial invasion",
      from: [{ id: "preterm", verb: "allows", type: "causes" }],
      why: {
        beginner: "Bacteria feed on the milk, multiply and get through the weak lining.",
        student: "Stasis and substrate promote bacterial overgrowth; organisms and their products cross the leaky epithelium.",
      },
      claims: ["PAED-NEC-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Excessive inflammation and bowel wall ischaemia",
      from: [{ id: "injury", verb: "provokes", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The immature immune system overreacts. Swelling and poor blood flow starve the bowel wall of oxygen.",
        student: "An exaggerated innate response (Toll-like receptor 4 signalling, cytokines, platelet-activating factor) damages enterocytes and constricts the mesenteric microcirculation, giving a self-reinforcing cycle of inflammation and ischaemia. The relative contributions are not settled.",
      },
      claims: ["PAED-NEC-010"],
    },
    {
      id: "necrosis",
      kind: "process",
      label: "Coagulative necrosis of the bowel wall",
      from: [{ id: "inflammation", verb: "progresses to", type: "causes" }],
      why: {
        beginner: "Patches of bowel wall die, most often at the end of the small bowel and the start of the large bowel.",
        student: "Mucosal then transmural necrosis, typically of the terminal ileum and proximal colon, in patchy or extensive distribution.",
      },
      claims: ["PAED-NEC-010"],
    },
    {
      id: "feeds",
      kind: "symptom",
      label: "Feed intolerance, distension, bilious aspirates and bloody stools",
      from: [{ id: "injury", verb: "stops the bowel working, causing", type: "causes" }],
      why: {
        beginner: "The sick bowel stops moving milk along, so green fluid comes back up the feeding tube, gas and fluid swell the tummy, and the damaged lining bleeds.",
        student: "Ileus causes increasing or bilious gastric residuals, vomiting and abdominal distension; mucosal sloughing causes occult or frank rectal bleeding. A red, shiny or dusky abdominal wall suggests peritonitis or established necrosis.",
      },
      claims: ["PAED-NEC-010"],
    },
    {
      id: "pneumatosis",
      kind: "lab",
      label: "Pneumatosis intestinalis and portal venous gas on X-ray",
      from: [{ id: "necrosis", verb: "lets bacterial gas into the wall, seen as", type: "reveals" }],
      predict: "Gas-forming bacteria are now inside the bowel wall. What would an abdominal X-ray show, and where might that gas travel next?",
      why: {
        beginner: "Bacteria make gas inside the bowel wall. On X-ray it shows as bubbles or a thin dark line along the bowel.",
        student: "Intramural gas (bubbly or linear) is the radiological hallmark; it can track through mesenteric veins to the liver as portal venous gas. Fixed dilated loops and wall thickening are earlier, less specific signs.",
      },
      claims: ["PAED-NEC-010"],
    },
    {
      id: "systemic",
      kind: "lab",
      label: "Thrombocytopenia, metabolic acidosis and raised lactate",
      from: [{ id: "inflammation", verb: "spills over as sepsis, shown by", type: "reveals" }],
      why: {
        beginner: "Blood tests show the body is struggling: clotting cells are used up and acid builds up.",
        student: "Platelet consumption, hypoperfusion and bacteraemia give thrombocytopenia, metabolic (lactic) acidosis, neutropenia or neutrophilia, raised CRP, unstable glucose and sometimes disseminated intravascular coagulation. Clinically: apnoea, bradycardia, temperature instability and shock.",
      },
      claims: ["PAED-NEC-010"],
    },
    {
      id: "perforation",
      kind: "complication",
      label: "Perforation, peritonitis and septic shock",
      from: [{ id: "necrosis", verb: "through the full wall thickness causes", type: "risk" }],
      why: {
        beginner: "Dead bowel can burst, spilling its contents into the tummy. This is life-threatening and needs an operation.",
        student: "Transmural necrosis perforates, giving pneumoperitoneum (best seen on a lateral decubitus or cross-table lateral film), peritonitis and multi-organ failure.",
      },
      claims: ["PAED-NEC-010"],
    },
    {
      id: "late",
      kind: "complication",
      label: "Strictures, short bowel syndrome and neurodevelopmental impairment",
      from: [{ id: "necrosis", verb: "in survivors heals with or leaves", type: "risk" }],
      why: {
        beginner: "Healed bowel can scar and narrow. If a lot is removed, the baby may not absorb enough food. Severe illness can also affect brain development.",
        student: "Fibrotic healing causes strictures (often colonic) weeks later; extensive resection causes short bowel syndrome with dependence on parenteral nutrition and its liver disease; systemic inflammation and instability are associated with poorer neurodevelopmental outcome.",
      },
      claims: ["PAED-NEC-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Prematurity", "Very low birthweight", "Formula feeding", "Growth restriction", "Perinatal hypoxia", "Sepsis", "Congenital heart disease"] },
    { label: "Gut features", items: ["Feed intolerance", "Bilious aspirates", "Distension", "Tenderness", "Bloody stools", "Abdominal wall discolouration"] },
    { label: "Systemic features", items: ["Apnoea", "Bradycardia", "Temperature instability", "Lethargy", "Shock"] },
    { label: "X-ray", items: ["Dilated loops", "Wall thickening", "Pneumatosis intestinalis", "Portal venous gas", "Pneumoperitoneum"] },
    { label: "Treatment", items: ["Nil by mouth", "Nasogastric decompression", "Intravenous antibiotics", "Parenteral nutrition", "Organ support", "Laparotomy"] },
    { label: "Prevention", items: ["Breast milk", "Antenatal corticosteroids", "Cautious feed advancement"] },
  ],
  presentation: {
    symptoms: [
      { text: "A preterm baby who stops tolerating feeds: increasing or green gastric aspirates, vomiting", node: "feeds", presents: ["vomiting", "infant-feeding-problems", "prematurity-presentation"], claims: ["PAED-NEC-010"] },
      { text: "Blood in the stool", node: "feeds", presents: ["bleeding-per-rectum"] },
      { text: "Lethargy, apnoeas and bradycardias, temperature instability", node: "systemic", presents: ["the-sick-child", "deteriorating-patient"] },
    ],
    signs: [
      { text: "Distended, tense, tender abdomen with reduced bowel sounds", node: "feeds", presents: ["abdominal-distension"] },
      { text: "Red, shiny or dusky abdominal wall; palpable mass", node: "necrosis", presents: ["abdominal-mass"] },
      { text: "Poor perfusion, hypotension and rising ventilatory needs", node: "perforation", presents: ["shock-presentation"] },
    ],
    labs: [
      { text: "Abdominal X-ray: dilated loops, pneumatosis intestinalis, portal venous gas, free air", node: "pneumatosis", claims: ["PAED-NEC-020"] },
      { text: "Falling platelets, metabolic acidosis, raised lactate and CRP, abnormal neutrophil count", node: "systemic" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Abdominal X-ray (supine, with a lateral view if perforation is suspected)",
        shows: {
          beginner: "Swollen loops of bowel and, in the typical case, bubbles of gas inside the bowel wall. Air outside the bowel means it has burst.",
          student: "Dilated, sometimes fixed loops; bowel wall thickening; pneumatosis intestinalis; portal venous gas; pneumoperitoneum (free air outlining both sides of the bowel wall or the falciform ligament, or seen on a lateral decubitus film).",
        },
        node: "pneumatosis",
        claims: ["PAED-NEC-020"],
      },
      { test: "Full blood count, CRP, blood gas with lactate, glucose, electrolytes, coagulation screen and blood culture", shows: "Thrombocytopenia, acidosis and raised lactate track severity; cultures guide antibiotics; a cross-match prepares for transfusion or surgery.", node: "systemic", claims: ["PAED-NEC-020"] },
    ],
    confirmatory: [
      { test: "Serial abdominal X-rays and examination over the first days", shows: "Progression (fixed loop, portal gas, free air) or resolution. Trends in platelets, lactate and acidosis matter more than single values.", node: "pneumatosis", claims: ["PAED-NEC-020"] },
      { test: "Abdominal ultrasound where expertise exists", shows: "Bowel wall thickness and perfusion, intramural or portal gas and free fluid; an adjunct to X-ray.", node: "necrosis", claims: ["PAED-NEC-020"] },
    ],
    definitive: [
      { test: "Laparotomy with histology of resected bowel", shows: "Direct view of necrotic or perforated bowel; histology shows coagulative necrosis with inflammation and bacterial overgrowth.", node: "necrosis", claims: ["PAED-NEC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stop enteral feeds and place a large-bore nasogastric or orogastric tube on free drainage to decompress the bowel", claims: ["PAED-NEC-020"] },
      { action: "Take a blood culture and start broad-spectrum intravenous antibiotics covering Gram-positive, Gram-negative and anaerobic organisms, according to local neonatal policy", claims: ["PAED-NEC-020"] },
      { action: "Resuscitate: airway and ventilation as needed, intravenous fluids, inotropes, correction of anaemia, thrombocytopenia and coagulopathy", claims: ["PAED-NEC-020"] },
    ],
    firstLine: [
      { action: "Bowel rest with total parenteral nutrition through central access, continued antibiotics, analgesia, and serial examination, bloods and X-rays", claims: ["PAED-NEC-020"] },
      { action: "Early discussion with a paediatric surgical centre and with the parents", claims: ["PAED-NEC-020"] },
    ],
    definitive: [
      { action: "Surgery for perforation or failure to improve on medical treatment: laparotomy with resection of necrotic bowel and a stoma or primary anastomosis; a peritoneal drain may be used to stabilise the smallest, sickest infants", claims: ["PAED-NEC-020"] },
      { action: "After recovery, restart feeds slowly, with breast milk where possible", claims: ["PAED-NEC-020"] },
    ],
    escalation: [
      { action: "Transfer to a surgical neonatal intensive care unit for deterioration, portal venous gas with instability, a fixed loop or free air", claims: ["PAED-NEC-020"] },
      { action: "Later feed intolerance or obstruction: contrast study for a stricture. After extensive resection: intestinal rehabilitation for short bowel syndrome and long-term neurodevelopmental follow-up", claims: ["PAED-NEC-020"] },
    ],
  },
  reasoning: [
    { answer: "The gut barrier, motility, blood supply and immune regulation let a newborn absorb milk while keeping colonising bacteria in the lumen." },
    { answer: "In the preterm gut these defences are immature, so feeding and abnormal colonisation lead to mucosal injury, bacterial invasion and an excessive inflammatory response." },
    { answer: "Inflammation and ischaemia cause bowel wall necrosis, gas in the wall, ileus, bleeding, sepsis and sometimes perforation." },
    { answer: "A preterm infant a couple of weeks old with new feed intolerance, bilious aspirates, a distended tender abdomen, bloody stools, apnoeas and instability." },
    { answer: "Sepsis with ileus, spontaneous intestinal perforation, malrotation with volvulus, Hirschsprung enterocolitis, intestinal atresia, and simple feed intolerance of prematurity." },
    { answer: "Free air, portal venous gas, a fixed loop, abdominal wall discolouration, falling platelets, worsening acidosis or shock signal necrosis or perforation." },
    { answer: "Rest and decompress the bowel, treat infection, support the circulation and nutrition, watch closely for the point at which surgery is needed." },
    { answer: "Perforation or deterioration despite full medical treatment moves the plan from conservative care to surgery." },
  ],
  twist: {
    change: "The same clinical picture occurs instead in a term baby on day one of life, with bilious vomiting and a rapidly distending abdomen before any feeds have been established.",
    consequence: "NEC is unlikely this early in a term infant. Bilious vomiting in a neonate is malrotation with midgut volvulus until proven otherwise and needs an urgent upper gastrointestinal contrast study and surgical review.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how necrotising enterocolitis produces gas within the bowel wall on X-ray.",
      prompt: "Start with the immature gut and end with the radiograph.",
      keyPoints: ["Immature barrier, motility and immunity", "Feeds and dysbiosis: bacterial overgrowth", "Mucosal injury and bacterial invasion", "Inflammation and ischaemia cause necrosis", "Bacterial gas tracks in the wall and into portal veins"],
      model: "The preterm gut has a leaky barrier, poor motility and an exaggerated inflammatory response. Milk and abnormal colonisation allow bacteria to overgrow and cross the injured mucosa. The resulting inflammation and microvascular ischaemia cause necrosis of the wall. Gas produced by the invading bacteria collects within the wall as pneumatosis intestinalis and can pass along mesenteric veins to appear as portal venous gas.",
      rule: "Immature gut, milk and bacteria: gas in the wall.",
    },
    q2: {
      kind: "recognition",
      stem: "A 3-week-old born at 28 weeks has had two feeds stopped for large green aspirates. She has a tense abdomen, blood-streaked stool and more frequent bradycardias. Platelets have halved since yesterday.",
      prompt: "What is the diagnosis and which investigation will support it?",
      keyPoints: ["Preterm infant on enteral feeds", "Bilious aspirates and distension", "Bloody stool", "Systemic instability and falling platelets", "Abdominal X-ray for pneumatosis"],
      model: "Necrotising enterocolitis. An abdominal X-ray looking for dilated loops, pneumatosis intestinalis, portal venous gas and free air, alongside a blood gas, full blood count and cultures. Feeds are stopped, the stomach is decompressed and antibiotics are started without waiting.",
      answerLabel: "Necrotising enterocolitis",
      rule: "Preterm, feeds failing, bloody stool: X-ray for gas in the wall.",
    },
    q3: {
      kind: "investigation",
      stem: "A preterm infant with abdominal distension and bloody stools has an abdominal X-ray.",
      lead: "Which finding is most characteristic of necrotising enterocolitis?",
      options: [
        { text: "Intramural gas (pneumatosis intestinalis)", why: "Correct. Gas from invading bacteria within the bowel wall is the radiological hallmark." },
        { text: "Double bubble sign", why: "Duodenal atresia: gas in the stomach and proximal duodenum with none beyond.", errorType: "discrimination" },
        { text: "Target sign on ultrasound", why: "Intussusception, in an older infant.", errorType: "discrimination" },
        { text: "Ground-glass lung fields with air bronchograms", why: "Respiratory distress syndrome on a chest film.", errorType: "reading" },
        { text: "Multiple fluid levels with an empty rectum only", why: "Non-specific distal obstruction; seen in Hirschsprung disease and others.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Pneumatosis intestinalis, with or without portal venous gas, confirms NEC in the right setting. Free air indicates perforation.",
      rule: "Gas in the wall is NEC; gas outside the bowel is perforation.",
    },
    q4: {
      kind: "management",
      stem: "A 12-day-old preterm infant has bilious aspirates, a distended abdomen and pneumatosis intestinalis on X-ray without free air. She is breathing spontaneously and has normal blood pressure.",
      lead: "What is the most appropriate initial management?",
      options: [
        { text: "Stop feeds, gastric decompression, blood culture, intravenous broad-spectrum antibiotics and parenteral nutrition", why: "Correct. Medical treatment with close monitoring is first line when there is no perforation." },
        { text: "Immediate laparotomy", why: "Surgery is for perforation or failure of medical treatment.", errorType: "sequencing" },
        { text: "Continue feeds at half volume with expressed breast milk", why: "The bowel must be rested completely.", errorType: "application" },
        { text: "Oral vancomycin alone", why: "Systemic infection needs intravenous broad-spectrum cover, and nothing should be given enterally.", errorType: "mechanism" },
        { text: "Glycerin suppository and review in 12 hours", why: "Treats constipation; delays treatment of a life-threatening condition.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Bowel rest, decompression, antibiotics and support, with serial reassessment for an indication to operate.",
      rule: "Rest, drain, culture, antibiotics, feed by vein.",
    },
    q5: {
      kind: "management",
      stem: "A preterm infant being treated medically for necrotising enterocolitis becomes more distended and hypotensive. A lateral decubitus X-ray shows free intraperitoneal air.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent paediatric surgical intervention", why: "Correct. Pneumoperitoneum means perforation, the clearest indication for surgery." },
        { text: "Add an antifungal and repeat the X-ray in 24 hours", why: "Delays source control of a perforated bowel.", errorType: "sequencing" },
        { text: "Water-soluble contrast enema", why: "Contraindicated with perforation; used later to look for strictures.", errorType: "application" },
        { text: "Restart trophic feeds to stimulate the gut", why: "Feeding a perforated bowel worsens contamination.", errorType: "mechanism" },
        { text: "Increase the rate of parenteral nutrition", why: "Supportive only; does not treat the perforation.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Resuscitate and transfer for laparotomy (or a peritoneal drain as a temporising measure in the smallest infants).",
      rule: "Free air means surgery.",
    },
  },
  levels: {
    "Prematurity with enteral feeding and abnormal gut colonisation": { beginner: "A premature gut meets milk and bacteria" },
    "Mucosal injury and bacterial invasion": { beginner: "Bacteria get through the weak lining" },
    "Excessive inflammation and bowel wall ischaemia": { beginner: "Overreaction and poor blood flow" },
    "Coagulative necrosis of the bowel wall": { beginner: "Patches of bowel wall die" },
    "Feed intolerance, distension, bilious aspirates and bloody stools": { beginner: "Milk comes back green; swollen tummy; blood in the nappy" },
    "Pneumatosis intestinalis and portal venous gas on X-ray": { beginner: "X-ray shows gas inside the bowel wall" },
    "Thrombocytopenia, metabolic acidosis and raised lactate": { beginner: "Blood tests show the body is struggling" },
    "Perforation, peritonitis and septic shock": { beginner: "The bowel can burst" },
    "Strictures, short bowel syndrome and neurodevelopmental impairment": { beginner: "Scarring, too little bowel, effects on development" },
  },
  enquiry: {
    opening: "NEC almost never happens before a baby is fed, and yet the most premature babies develop it later, not sooner, after birth.",
    questions: [
      {
        question: "Can giving preterm babies live bacteria (probiotics) prevent a disease that is partly caused by bacteria?",
        status: "debated",
        answer: {
          beginner: "The idea is to fill the gut with friendly bacteria before harmful ones take over. Many studies suggest fewer babies get NEC, but the products differ, and giving live bacteria to very fragile babies carries its own small risk, so units do not all agree.",
          student: "Pooled trial data suggest probiotics reduce NEC in preterm infants, consistent with the dysbiosis model. Uncertainty remains over which strains and doses work, the benefit in the smallest infants, product quality control, and rare probiotic-associated sepsis. Practice varies between neonatal units. Breast milk remains the best-supported preventive measure.",
          advanced: "Meta-analyses combine heterogeneous strains, doses and populations; some large individual trials were neutral. Effects appear strain-specific, extremely low birthweight infants are under-represented, and cross-colonisation of control infants within units biases results towards the null. The mechanistic link (does a given strain alter Toll-like receptor signalling or simply displace pathogens?) is unproven.",
        },
        discriminate: "A large trial of a single, quality-controlled product in extremely preterm infants, with stool microbiome profiling to show whether colonisation by the given strain, rather than assignment to treatment, predicts protection.",
        limits: "Definitions of NEC vary between studies, early disease is non-specific, and no claim is made here about any particular trial or product.",
        claims: ["PAED-NEC-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "PAED-NEC-010", text: "Risk factors for necrotising enterocolitis; the model of gut immaturity, enteral feeding, dysbiosis, exaggerated inflammation and ischaemia leading to bowel wall necrosis; clinical features; radiological signs (pneumatosis intestinalis, portal venous gas, pneumoperitoneum); laboratory features; complications including perforation, strictures, short bowel syndrome and neurodevelopmental impairment; distinction from spontaneous intestinal perforation and volvulus; protective effect of breast milk; the state of the probiotic evidence. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PAED-NEC-020", text: "Abdominal X-ray, blood tests and cultures as initial investigations with serial reassessment; stopping feeds, gastric decompression, broad-spectrum intravenous antibiotics, resuscitation and parenteral nutrition; early surgical involvement; surgery (laparotomy or peritoneal drain) for perforation or failure of medical treatment; cautious reintroduction of feeds; follow-up for strictures, short bowel and development. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
