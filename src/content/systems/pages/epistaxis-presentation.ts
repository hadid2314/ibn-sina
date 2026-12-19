import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Epistaxis (presentation): why the nose bleeds so readily, how anterior and posterior bleeds differ, what bleeding
 * tendency and tumours add, and the stepwise first-hour approach from first aid to packing and ENT. Teaching draft,
 * not clinically reviewed. Investigation and management points come from general UK teaching and have not yet been
 * checked against UK guidance.
 */
export const epistaxisPresentation: TopicPage = {
  slug: "epistaxis-presentation",
  vignette: {
    text:
      "A 78-year-old man taking warfarin for atrial fibrillation has had a nosebleed for 50 minutes that has not stopped with pressure at home. Blood is coming from both nostrils and he keeps spitting blood from his throat. He is pale and anxious. Heart rate 112 per minute, blood pressure 104/62 mmHg. No bleeding point can be seen at the front of either side of his nose.",
    question: "Where is the bleeding most likely coming from, and what are the first steps?",
    reveal:
      "A posterior bleed, probably from branches of the sphenopalatine artery far back in the nose: blood runs into the throat and both nostrils and no anterior source is visible. Anticoagulation makes it harder to stop. He is tachycardic, so treat him as a bleeding patient: ABCDE, sit him up leaning forward, large-bore IV access, full blood count, clotting including INR, group and save or crossmatch, fluids. Firm pressure has failed, so he needs nasal packing and urgent ENT involvement, with a decision about reversing anticoagulation made with the team that manages his atrial fibrillation.",
  },
  summary: {
    beginner:
      "Nosebleeds are common because the front of the nose has many small blood vessels under a thin lining. Most come from the front, are minor and stop with firm pinching of the soft part of the nose while leaning forward. Bleeds from the back of the nose, in older people or people on blood thinners, can be heavy and need hospital care.",
    student:
      "About nine in ten bleeds are anterior, from Little's area (Kiesselbach's plexus) on the anterior septum, caused by nose picking, drying, infection or trauma. Posterior bleeds from the sphenopalatine artery are commoner in older people, with hypertension, atherosclerosis or anticoagulants, and are heavier. Systemic contributors include anticoagulants, antiplatelets, thrombocytopenia, liver disease, inherited bleeding disorders and hereditary haemorrhagic telangiectasia (HHT). Recurrent unilateral bleeding with obstruction in an adolescent boy suggests juvenile nasopharyngeal angiofibroma; in an adult, a sinonasal tumour. First aid: sit forward, pinch the cartilaginous nose firmly without release for at least 10 to 15 minutes. Then cautery of a visible vessel, then packing, then ENT for posterior bleeds.",
    advanced:
      "Hypertension is often recorded during a nosebleed, but its causal role is debated: anxiety and pain raise pressure, and persistent hypertension may matter more through vessel wall change than by acutely driving bleeding. Anticoagulation does not usually need reversal for a controlled anterior bleed, and the thrombotic risk of stopping it has to be weighed. Epistaxis in an infant under about 2 years is unusual and should prompt consideration of a bleeding disorder or non-accidental injury.",
  },
  normal: {
    beginner: "The inside of the nose has lots of blood vessels close to the surface to warm and moisten the air we breathe.",
    student:
      "The anterior septum receives anastomosing branches of the anterior ethmoidal, sphenopalatine, greater palatine and superior labial (facial) arteries, forming Kiesselbach's plexus in Little's area. The posterior nose is supplied mainly by the sphenopalatine artery, a branch of the maxillary artery (external carotid). The anterior and posterior ethmoidal arteries come from the ophthalmic artery (internal carotid).",
    advanced: "Thin mucosa over cartilage, exposure to inspired air and a dense anastomosis make Little's area the commonest site; the internal carotid contribution via the ethmoidal arteries explains why external carotid ligation alone may not control some bleeds.",
  },
  keyPoints: [
    "Most bleeds are anterior from Little's area and stop with correct first aid.",
    "First aid: sit up, lean forward, pinch the soft part of the nose firmly for at least 10 to 15 minutes without letting go.",
    "Posterior bleed: older, anticoagulated, both nostrils, blood down the throat, no visible point; needs packing and ENT.",
    "Assess for shock: ABCDE, IV access, full blood count, clotting, group and save.",
    "Recurrent unilateral bleeding with obstruction: tumour (angiofibroma in adolescent boys, sinonasal cancer in adults).",
  ],
  mechanism: [
    {
      id: "plexus",
      kind: "trigger",
      label: "Rich arterial plexus under thin mucosa in the nose",
      why: {
        beginner: "The nose lining is thin and full of blood vessels, so it bleeds easily.",
        student: "Kiesselbach's plexus on the anterior septum, and the sphenopalatine artery posteriorly, lie just beneath thin mucosa exposed to dry inspired air.",
      },
      claims: ["ENP-EPX-010"],
    },
    {
      id: "local",
      kind: "process",
      label: "Picking, drying or infection breaks the anterior septal mucosa",
      from: [{ id: "plexus", verb: "bleeds when", type: "causes" }],
      why: {
        beginner: "Picking the nose, dry heated air, colds and knocks damage the thin lining at the front of the nose.",
        student: "Digital trauma, crusting, upper respiratory infection, intranasal steroid sprays, septal deviation and facial trauma injure the anterior mucosa over Little's area.",
      },
      claims: ["ENP-EPX-010"],
    },
    {
      id: "posterior",
      kind: "process",
      label: "Fragile sphenopalatine branches rupture far back in the nose",
      from: [{ id: "plexus", verb: "bleeds when", type: "causes" }],
      predict: "Why does a posterior bleed often appear in both nostrils and the throat?",
      why: {
        beginner: "In older people, blood vessels at the back of the nose can burst and bleed heavily.",
        student: "Posterior bleeds arise from sphenopalatine branches in older people with atherosclerosis, hypertension or anticoagulation. Blood drains into the nasopharynx and around the septum to both sides.",
      },
      claims: ["ENP-EPX-010"],
    },
    {
      id: "clotting",
      kind: "process",
      label: "Anticoagulants, antiplatelets or a bleeding disorder stop clots forming",
      from: [{ id: "plexus", verb: "keeps bleeding when", type: "causes" }],
      why: {
        beginner: "Blood thinners or a problem with clotting make a small bleed hard to stop.",
        student: "Warfarin, direct oral anticoagulants, antiplatelets, thrombocytopenia, liver disease, alcohol, von Willebrand disease and haemophilia prolong bleeding. HHT causes fragile telangiectasia that bleed repeatedly.",
      },
      claims: ["ENP-EPX-010"],
    },
    {
      id: "tumour",
      kind: "process",
      label: "A vascular tumour or malignancy erodes the nasal lining",
      from: [{ id: "plexus", verb: "bleeds when", type: "causes" }],
      why: {
        beginner: "Rarely a growth in the nose causes repeated one-sided bleeding and blockage.",
        student: "Juvenile nasopharyngeal angiofibroma (adolescent boys) and sinonasal or nasopharyngeal carcinoma cause recurrent unilateral bleeding with obstruction.",
      },
      claims: ["ENP-EPX-010"],
    },
    {
      id: "anterior",
      kind: "sign",
      label: "Visible bleeding point on the anterior septum",
      from: [{ id: "local", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "The doctor can usually see the bleeding spot just inside the nostril.",
        student: "After clearing clot (by blowing or suction) a prominent vessel or erosion is seen on Little's area with a headlight and speculum; it can be cauterised.",
      },
      claims: ["ENP-EPX-010"],
    },
    {
      id: "throat",
      kind: "symptom",
      label: "Bleeding from both nostrils and down the throat with no visible source",
      from: [{ id: "posterior", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Blood runs into the throat and from both sides, and nothing can be seen at the front.",
        student: "Persistent bleeding despite correct pressure, blood in the oropharynx, bilateral bleeding and no anterior source suggest a posterior bleed.",
      },
      claims: ["ENP-EPX-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Low haemoglobin, prolonged clotting or high INR, low platelets",
      from: [{ id: "clotting", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Blood tests show how much blood has been lost and whether it is clotting properly.",
        student: "Full blood count (haemoglobin may lag behind acute loss), platelets, clotting screen and INR in those taking warfarin; group and save or crossmatch for heavy bleeds.",
      },
      claims: ["ENP-EPX-020"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Hypovolaemic shock, aspiration of blood or airway compromise",
      from: [
        { id: "posterior", verb: "can cause", type: "risk" },
        { id: "clotting", verb: "worsens, causing", type: "risk" },
      ],
      why: "Heavy posterior bleeding in an older, anticoagulated person can cause hypovolaemia, myocardial ischaemia, aspiration and airway compromise. Swallowed blood can cause vomiting and may be mistaken for haematemesis.",
      claims: ["ENP-EPX-010"],
    },
  ],
  mindMap: [
    { label: "Local", items: ["Nose picking", "Dry air and crusting", "Upper respiratory infection", "Trauma or nasal fracture", "Septal deviation or perforation", "Intranasal steroid or drug use"] },
    { label: "Systemic", items: ["Anticoagulants", "Antiplatelets", "Thrombocytopenia", "Liver disease and alcohol", "Von Willebrand disease, haemophilia", "Hereditary haemorrhagic telangiectasia"] },
    { label: "Tumours", items: ["Juvenile nasopharyngeal angiofibroma", "Sinonasal carcinoma", "Nasopharyngeal carcinoma"] },
    { label: "Red flags", items: ["Shock or tachycardia", "Bleeding not controlled by pressure", "Posterior bleed", "Recurrent unilateral bleeding with obstruction", "Infant under 2 years", "Unexplained bruising"] },
    { label: "Key tests", items: ["Anterior rhinoscopy", "Full blood count", "Clotting and INR", "Group and save", "Nasendoscopy", "Imaging if tumour suspected"] },
  ],
  presentation: {
    symptoms: [
      { text: "Short bleed from one nostril after picking or a cold, stops with pressure", node: "local" },
      { text: "Heavy bleeding from both nostrils and the throat in an older person", node: "throat", presents: ["haematemesis"] },
      { text: "Taking anticoagulants or antiplatelets; easy bruising or bleeding gums", node: "clotting", presents: ["patient-on-anti-coagulant-therapy", "patient-on-anti-platelet-therapy", "bruising"] },
      { text: "Recurrent one-sided bleeding with a blocked nose", node: "tumour", presents: ["nasal-obstruction"] },
      { text: "Dizziness, fainting or breathlessness during the bleed", node: "shock", presents: ["blackouts-and-faints", "shock-presentation"] },
    ],
    signs: [
      { text: "Visible vessel or erosion on the anterior septum", node: "anterior" },
      { text: "Blood in the oropharynx with no anterior source", node: "throat" },
      { text: "Tachycardia, hypotension, pallor", node: "shock", presents: ["pallor-of-the-skin-and-conjunctiva", "low-blood-pressure"] },
      { text: "Telangiectasia on lips, tongue or fingertips", node: "clotting" },
    ],
    labs: [
      { text: "Low haemoglobin or platelets", node: "bloods", claims: ["ENP-EPX-020"] },
      { text: "Raised INR or prolonged clotting times", node: "bloods", claims: ["ENP-EPX-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment with observations, then anterior rhinoscopy with a headlight after clearing clot",
        shows: {
          beginner: "Checks how unwell the person is and looks for the bleeding spot.",
          student: "Haemodynamic state and airway; anterior versus posterior source; a cauterisable vessel on Little's area.",
        },
        node: "anterior",
        claims: ["ENP-EPX-020"],
      },
      { test: "Full blood count, clotting screen and INR, group and save (crossmatch if heavy)", shows: "Blood loss, platelets and coagulation; needed for all but trivial bleeds, and always if anticoagulated or shocked.", node: "bloods", claims: ["ENP-EPX-020"] },
    ],
    confirmatory: [
      { test: "Nasendoscopy (ENT)", shows: "Posterior bleeding site, a mass or telangiectasia.", node: "throat", claims: ["ENP-EPX-020"] },
    ],
    definitive: [
      { test: "CT or MRI, or angiography when a tumour or intractable bleeding is suspected", shows: "Extent of a tumour; vessel to embolise.", node: "tumour", claims: ["ENP-EPX-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "First aid: sit up and lean forward, pinch the soft part of the nose firmly for at least 10 to 15 minutes without releasing, spit out blood; ice to the mouth or neck may help", claims: ["ENP-EPX-001"] },
      { action: "If shocked or heavy: ABCDE, large-bore IV access, bloods including group and save, fluids and blood as needed, senior and ENT help", claims: ["ENP-EPX-001", "ENP-EPX-020"] },
    ],
    firstLine: [
      { action: "Bleeding stopped or slowed with a visible anterior vessel: topical anaesthetic and vasoconstrictor, then silver nitrate cautery (one side of the septum at a time)", claims: ["ENP-EPX-001", "ENP-EPX-020"] },
      { action: "After cautery or a minor bleed: antiseptic nasal cream (check for peanut or other allergy to its ingredients), avoid nose blowing, picking, heavy lifting and hot drinks for a few days", claims: ["ENP-EPX-001"] },
    ],
    definitive: [
      { action: "Bleeding continues despite pressure or cautery: anterior nasal packing with a nasal tampon or inflatable pack, then ENT admission", claims: ["ENP-EPX-001", "ENP-EPX-020"] },
      { action: "Posterior or refractory bleeding: ENT for posterior packing or balloon, endoscopic sphenopalatine artery ligation, or interventional radiology embolisation", claims: ["ENP-EPX-020"] },
    ],
    escalation: [
      { action: "Anticoagulated with uncontrolled bleeding: discuss withholding or reversal with haematology and the prescribing team. Recurrent unilateral bleeding with obstruction: ENT for nasendoscopy and imaging. Infant with epistaxis: consider bleeding disorder and safeguarding", claims: ["ENP-EPX-020"] },
    ],
  },
  reasoning: [
    { answer: "The nose has a rich arterial supply under thin mucosa: Kiesselbach's plexus anteriorly and the sphenopalatine artery posteriorly." },
    { answer: "Local mucosal injury, fragile posterior vessels, failure of clotting or an eroding tumour lets the vessels bleed." },
    { answer: "Blood loss, anaemia, swallowed blood with vomiting, aspiration and, in heavy bleeds, shock." },
    { answer: "Side, duration, volume, blood in the throat, recurrence, drugs, bleeding history, obstruction, and whether a source is visible." },
    { answer: "Common: anterior bleeds from local trauma, drying or infection. Dangerous: posterior bleeds in older or anticoagulated people, coagulopathy, tumours (angiofibroma, sinonasal carcinoma), HHT, and trauma with facial fractures." },
    { answer: "Haemodynamic instability, bleeding that continues despite pressure, posterior bleeding, recurrent unilateral bleeding with obstruction, infant age, signs of a bleeding disorder." },
    { answer: "Resuscitate if needed, apply correct first aid, cauterise a visible vessel, pack if bleeding persists and involve ENT for posterior bleeds." },
    { answer: "Shock changes the priority to resuscitation; anticoagulation adds a reversal decision; recurrence with obstruction adds endoscopy and imaging for tumour." },
  ],
  twist: {
    change: "A 15-year-old boy has had several heavy nosebleeds from the left side over three months, and the left nostril has become blocked.",
    consequence: "Juvenile nasopharyngeal angiofibroma must be excluded. He needs ENT nasendoscopy and imaging. Biopsy is avoided in the clinic because of the risk of severe bleeding.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why most nosebleeds come from the front of the nasal septum.",
      prompt: "Which arteries meet there, and what covers them?",
      keyPoints: ["Little's area on anterior septum", "Kiesselbach's plexus: several arteries anastomose", "Thin mucosa over cartilage", "Exposed to dry inspired air and fingers", "Easily traumatised"],
      model: "Branches of the anterior ethmoidal, sphenopalatine, greater palatine and superior labial arteries anastomose on the anterior septum (Little's area), under thin mucosa exposed to drying air and digital trauma. Small injuries there bleed readily, which is also why first aid pressure on the soft nose works.",
      rule: "Front of the septum, many arteries, thin lining.",
    },
    q2: {
      kind: "recognition",
      stem: "An 81-year-old woman taking apixaban has a nosebleed for an hour. Blood is coming from both nostrils and the back of her throat. Heart rate 118 per minute, blood pressure 92/58 mmHg.",
      prompt: "What is the most dangerous situation here?",
      keyPoints: ["Older and anticoagulated", "Bilateral bleeding with blood in the throat", "No response to pressure", "Tachycardia and hypotension", "Posterior bleed with hypovolaemic shock"],
      model: "A posterior bleed causing hypovolaemic shock. Resuscitate with ABCDE, large-bore access, bloods including crossmatch, fluids and blood, involve ENT urgently for packing, and discuss anticoagulant reversal.",
      answerLabel: "Posterior epistaxis with shock",
      rule: "Old, thinned, both sides, throat: posterior and dangerous.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 40-year-old woman has frequent nosebleeds from both sides since childhood. Her father had the same. There are small red spots on her lips and tongue, and she has iron deficiency anaemia.",
      lead: "Which is the most likely underlying cause?",
      options: [
        { text: "Hereditary haemorrhagic telangiectasia", why: "Correct. Recurrent epistaxis, mucocutaneous telangiectasia and an affected first-degree relative." },
        { text: "Von Willebrand disease", why: "Causes mucosal bleeding but not visible telangiectasia.", errorType: "discrimination" },
        { text: "Nose picking", why: "Does not explain the family history or telangiectasia.", errorType: "discrimination" },
        { text: "Juvenile nasopharyngeal angiofibroma", why: "Occurs in adolescent boys with unilateral obstruction.", errorType: "knowledge" },
        { text: "Hypertension", why: "Does not cause telangiectasia or lifelong bleeding.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Epistaxis, telangiectasia and a family history are the core features of HHT, an autosomal dominant vascular disorder.",
      rule: "Nosebleeds, red spots, affected parent: HHT.",
    },
    q4: {
      kind: "investigation",
      stem: "A 72-year-old man taking warfarin has an anterior nosebleed that stopped with pressure after 20 minutes. He is haemodynamically stable.",
      lead: "Which blood test is most important?",
      options: [
        { text: "INR", why: "Correct. Shows whether over-anticoagulation contributed and guides any change to warfarin." },
        { text: "D-dimer", why: "Not relevant to bleeding.", errorType: "knowledge" },
        { text: "Troponin", why: "Only if he has ischaemic symptoms.", errorType: "application" },
        { text: "Liver function tests alone", why: "May help later, but INR answers the immediate question.", errorType: "sequencing" },
        { text: "No blood tests needed", why: "Anticoagulated patients need their INR checked.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "In a patient on warfarin, the INR shows whether anticoagulation is excessive and informs the dose plan; full blood count is also sensible.",
      rule: "Warfarin and a nosebleed: check the INR.",
    },
    q5: {
      kind: "management",
      stem: "A 19-year-old woman has had a nosebleed from the left nostril for 10 minutes. She is well, observations are normal, and she has been tilting her head back.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Sit forward and pinch the soft part of the nose firmly for 10 to 15 minutes", why: "Correct. Compresses Little's area and stops most anterior bleeds." },
        { text: "Tilt the head back and pinch the bridge of the nose", why: "Tilting back sends blood into the throat; pressure on bone does not compress Little's area.", errorType: "knowledge" },
        { text: "Immediate nasal packing", why: "Packing is for bleeding that persists after first aid and cautery.", errorType: "sequencing" },
        { text: "Silver nitrate cautery of both sides of the septum", why: "Cautery is for a visible vessel after bleeding slows, and both sides at once risks septal perforation.", errorType: "sequencing" },
        { text: "IV tranexamic acid", why: "Not first-line for a minor anterior bleed in a well patient.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Correct first aid stops most anterior bleeds; cautery and packing follow only if it fails.",
      rule: "Lean forward, pinch the soft part, wait.",
      safetyCritical: true,
    },
  },
  levels: {
    "Rich arterial plexus under thin mucosa in the nose": { beginner: "Lots of blood vessels in the nose lining" },
    "Picking, drying or infection breaks the anterior septal mucosa": { beginner: "The front of the nose lining gets damaged" },
    "Fragile sphenopalatine branches rupture far back in the nose": { beginner: "A vessel at the back of the nose bursts" },
    "Anticoagulants, antiplatelets or a bleeding disorder stop clots forming": { beginner: "Blood thinners stop clotting" },
    "A vascular tumour or malignancy erodes the nasal lining": { beginner: "A growth in the nose bleeds" },
    "Visible bleeding point on the anterior septum": { beginner: "A bleeding spot you can see" },
    "Bleeding from both nostrils and down the throat with no visible source": { beginner: "Blood from both sides and down the throat" },
    "Low haemoglobin, prolonged clotting or high INR, low platelets": { beginner: "Blood tests show loss or poor clotting" },
    "Hypovolaemic shock, aspiration of blood or airway compromise": { beginner: "Losing too much blood" },
  },
  enquiry: {
    opening: "High blood pressure is often found in people with nosebleeds, but it is not clear which causes which.",
    questions: [
      {
        question: "Does high blood pressure cause nosebleeds?",
        status: "debated",
        answer: {
          beginner: "Blood pressure is often high during a nosebleed, but worry and pain push it up, so it is hard to know if it caused the bleed.",
          student: "Observational studies report associations between hypertension and epistaxis, especially severe or posterior bleeds, but acute stress raises pressure during the bleed, and confounders such as age, atherosclerosis and anticoagulant use are common.",
          advanced: "Long-standing hypertension may weaken vessel walls rather than acutely drive bleeding; whether treating blood pressure reduces recurrence has not been clearly shown.",
        },
        discriminate: "Does blood pressure measured before a first nosebleed (for example in primary care records) predict later epistaxis after adjusting for age and anticoagulation?",
        limits: "Most studies measure blood pressure during or after the bleed, and severity of bleeding is recorded inconsistently.",
        claims: ["ENP-EPX-010"],
      },
    ],
  },
  sources: [S.cksEpistaxis, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENP-EPX-010", text: "Arterial supply of the nose, Kiesselbach's plexus and the sphenopalatine artery; mechanisms of anterior and posterior epistaxis; local causes, anticoagulants, antiplatelets, bleeding disorders, liver disease and hereditary haemorrhagic telangiectasia; juvenile nasopharyngeal angiofibroma and sinonasal tumours; complications including shock and aspiration; debate on hypertension. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENP-EPX-001", text: "Manage epistaxis with haemodynamic compromise as an emergency with immediate transfer, using first aid meanwhile: sit leaning forward with the mouth open and pinch the soft part of the nose firmly for 10 to 15 minutes. Admit suspected posterior bleeds (profuse, both nostrils, no site seen). If bleeding stops, a topical antiseptic such as chlorhexidine with neomycin cream may prevent re-bleeding, with self-care advice such as avoiding nose picking and heavy lifting for 24 hours. If bleeding persists after 10 to 15 minutes of pressure, nasal cautery or packing if expertise is available, otherwise immediate transfer. Full blood count if heavy or recurrent bleeding or anaemia suspected; coagulation studies if a clotting disorder is suspected or on warfarin. Consider referral in children under 2 or with a likely underlying cause; refer recurrent epistaxis despite treatment to ENT.", source: "nice-cks-epistaxis-nosebleeds", locator: "CKS Epistaxis: Summary, Management", review: "unreviewed" },
    { id: "ENP-EPX-020", text: "ABCDE and anterior rhinoscopy; full blood count, clotting, INR and group and save; nasendoscopy; imaging or angiography for tumour or intractable bleeding; first aid with sustained pressure on the soft nose while leaning forward; resuscitation for heavy bleeding; silver nitrate cautery one side at a time; antiseptic nasal cream with allergy check; nasal packing and ENT admission; posterior packing, sphenopalatine artery ligation or embolisation; anticoagulant reversal discussion; referral for recurrent unilateral bleeding; safeguarding consideration in infants. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
