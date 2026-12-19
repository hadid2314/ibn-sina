import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Epistaxis (the condition; the presentation has its own page). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; not yet checked against NICE or other UK guidance.
 */
export const epistaxis: TopicPage = {
  slug: "epistaxis",
  vignette: {
    text:
      "A 74-year-old man who takes warfarin for atrial fibrillation has been bleeding from his right nostril for 40 minutes. He has been leaning his head back and holding the bony bridge of his nose. He has swallowed a good deal of blood and feels sick. His pulse is 104 beats per minute and his blood pressure is 152/90 mmHg.",
    question: "What is wrong with his first aid, and what is the order of steps if the bleeding does not stop?",
    reveal:
      "Anterior epistaxis, made worse by anticoagulation. Leaning back sends blood down the throat, and pressure on the bony bridge does not reach the bleeding point. He should sit forward and pinch the soft part of the nose firmly for 10 to 15 minutes. If it continues: examine and cauterise a visible point with silver nitrate, then pack the nose and admit under ear, nose and throat surgeons, while checking his blood count and INR and resuscitating if needed.",
  },
  summary: {
    beginner:
      "A nosebleed usually comes from a patch of small blood vessels at the front of the wall between the nostrils. Most stop with simple first aid: sit up, lean forward and pinch the soft part of the nose for 10 to 15 minutes. If that fails, a doctor can seal the vessel with a chemical stick or put a pack in the nose. Bleeds from further back, in older people or people on blood thinners, can be heavy and need hospital care.",
    student:
      "Epistaxis is bleeding from the nasal cavity. Most is anterior, from Little's area (Kiesselbach's plexus) on the anterior septum, and follows minor trauma, nose picking, dry or inflamed mucosa or a septal deviation. Posterior bleeding, from branches of the sphenopalatine artery, is commoner in older adults, heavier, often bilateral or down the throat, and harder to control. Contributors: anticoagulants and antiplatelets, coagulopathy, hypertension (associated with severity), alcohol, tumours and hereditary haemorrhagic telangiectasia. Management is a ladder: resuscitate (ABCDE) if needed; first aid with firm compression of the soft nose for 10 to 15 minutes leaning forward; nasal cautery with silver nitrate after topical local anaesthetic and vasoconstrictor if a bleeding point is seen; anterior nasal packing and ear, nose and throat (ENT) admission if not; posterior packing or balloon; then sphenopalatine artery ligation or embolisation. Review anticoagulation and check the full blood count (FBC) and clotting in significant bleeds.",
    advanced:
      "Little's area is where branches of the internal carotid (anterior ethmoidal) and external carotid (sphenopalatine, greater palatine, superior labial) systems anastomose under thin mucosa exposed to drying airflow. The simple anterior or posterior division is a clinical convenience: the true site is often not seen, and a failed anterior pack is the usual working definition of posterior bleeding. Raised blood pressure at presentation is often a consequence of anxiety rather than the cause, and acute lowering is not part of routine treatment.",
  },
  normal: {
    beginner: "The inside of the nose has a rich blood supply close to the surface so that it can warm and moisten the air we breathe.",
    student:
      "The nasal mucosa is supplied by the sphenopalatine and greater palatine arteries (maxillary), the superior labial artery (facial) and the anterior and posterior ethmoidal arteries (ophthalmic). They meet on the anterior septum at Little's area.",
    advanced: "The sphenopalatine artery enters behind the middle turbinate through the sphenopalatine foramen, which is where it is clipped endoscopically.",
  },
  keyPoints: [
    "First aid: sit forward, pinch the soft nose for 10 to 15 minutes, breathe through the mouth.",
    "Most bleeds are anterior, from Little's area.",
    "Ladder: first aid, cautery, anterior pack, posterior pack, artery ligation or embolisation.",
    "Assess and resuscitate first if the bleed is heavy; check FBC, clotting and anticoagulants.",
    "Recurrent unilateral bleeding with blockage needs the nose examined for a tumour.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Local trauma or dryness, anticoagulants, bleeding tendency or vessel disease",
      why: {
        beginner: "Picking, a knock, a cold, dry air or blood-thinning medicines make the fragile vessels more likely to break and keep bleeding.",
        student: "Local: digital trauma, nasal fracture, rhinitis, infection, drying, septal deviation or perforation, intranasal steroids or cocaine, tumour. Systemic: anticoagulants, antiplatelets, thrombocytopenia, haemophilia and von Willebrand disease, liver disease, alcohol, hereditary haemorrhagic telangiectasia.",
      },
      claims: ["ENT-EPX-010"],
    },
    {
      id: "rupture",
      kind: "process",
      label: "A mucosal vessel ruptures",
      from: [{ id: "cause", verb: "breaches the thin mucosa, so", type: "causes" }],
      why: {
        beginner: "A small vessel just under the lining of the nose breaks open.",
        student: "Vessels in the nose lie superficially on rigid cartilage and bone, so they cannot retract and constrict well once breached.",
      },
      claims: ["ENT-EPX-010"],
    },
    {
      id: "anterior",
      kind: "symptom",
      label: "Anterior bleed from Little's area: blood from one nostril",
      from: [{ id: "rupture", verb: "on the anterior septum causes", type: "causes" }],
      why: {
        beginner: "Most bleeds come from the front of the middle wall, so blood runs out of one nostril and pressure on the soft nose can reach it.",
        student: "Kiesselbach's plexus on the anterior septum is the site of most epistaxis in children and young adults; it is visible on anterior rhinoscopy and compressible by pinching the alae.",
      },
      claims: ["ENT-EPX-010"],
    },
    {
      id: "posterior",
      kind: "sign",
      label: "Posterior bleed: heavy, from both nostrils and down the throat",
      from: [{ id: "rupture", verb: "of a sphenopalatine branch causes", type: "causes" }],
      predict: "Pinching the soft nose compresses the front of the septum. What happens when the vessel is at the back?",
      why: {
        beginner: "A bleed from the back of the nose cannot be reached by pinching. Blood runs backwards into the throat and out of both nostrils.",
        student: "Larger arteries in older, often atherosclerotic, patients. No bleeding point is seen from the front, and blood is seen running down the posterior pharyngeal wall despite compression.",
      },
      claims: ["ENT-EPX-010"],
    },
    {
      id: "swallowed",
      kind: "symptom",
      label: "Swallowed blood: nausea and vomiting of blood",
      from: [
        { id: "posterior", verb: "runs into the pharynx, causing", type: "causes" },
        { id: "anterior", verb: "with the head tilted back causes", type: "causes" },
      ],
      why: "Blood irritates the stomach. Vomited or altered blood can be mistaken for gastrointestinal bleeding and hides the true volume lost.",
      claims: ["ENT-EPX-010"],
    },
    {
      id: "hypovolaemia",
      kind: "sign",
      label: "Tachycardia, then hypotension",
      from: [{ id: "posterior", verb: "if it continues leads to", type: "causes" }],
      why: {
        beginner: "Losing a lot of blood makes the heart race and then the blood pressure fall.",
        student: "Tachycardia is the early sign; hypotension is late. Beta-blockers and age blunt the response, and frail patients tolerate loss poorly.",
      },
      claims: ["ENT-EPX-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Falling haemoglobin; abnormal clotting or platelets",
      from: [
        { id: "hypovolaemia", verb: "is accompanied by", type: "reveals" },
        { id: "cause", verb: "may be revealed by", type: "reveals" },
      ],
      why: "Haemoglobin may be normal early before haemodilution. A raised INR, low platelets or abnormal clotting screen identifies a correctable contributor.",
      claims: ["ENT-EPX-010"],
    },
    {
      id: "complications",
      kind: "complication",
      label: "Haemorrhagic shock, aspiration and airway compromise",
      from: [{ id: "hypovolaemia", verb: "can progress to", type: "risk" }],
      why: {
        beginner: "A very heavy bleed can be life-threatening through blood loss or blood going into the lungs.",
        student: "Massive bleeding threatens the circulation and the airway. Packing itself can cause hypoxia, sinusitis, pressure necrosis and, rarely, toxic shock syndrome; bilateral cautery can perforate the septum.",
      },
      claims: ["ENT-EPX-010"],
    },
  ],
  mindMap: [
    { label: "Local causes", items: ["Nose picking", "Trauma", "Dry or inflamed mucosa", "Septal deviation or perforation", "Cocaine", "Tumour", "Juvenile angiofibroma"] },
    { label: "Systemic causes", items: ["Anticoagulants", "Antiplatelets", "Thrombocytopenia", "Haemophilia, von Willebrand disease", "Liver disease and alcohol", "Hereditary haemorrhagic telangiectasia"] },
    { label: "Blood supply", items: ["Sphenopalatine", "Greater palatine", "Superior labial", "Anterior ethmoidal", "Posterior ethmoidal"] },
    { label: "Treatment ladder", items: ["First aid", "Silver nitrate cautery", "Anterior pack", "Posterior pack or balloon", "Sphenopalatine artery ligation", "Embolisation"] },
    { label: "Red flags", items: ["Haemodynamic compromise", "Child under 2 years", "Unilateral blockage and bloody discharge", "Adolescent boy with recurrent heavy bleeds", "Bruising or bleeding elsewhere"] },
  ],
  presentation: {
    symptoms: [
      { text: "Bleeding from one nostril, often after picking, blowing or a cold", node: "anterior", presents: ["epistaxis-presentation"], claims: ["ENT-EPX-010"] },
      { text: "Blood in the throat, spitting or vomiting blood", node: "swallowed", presents: ["haematemesis", "vomiting"] },
      { text: "Light-headedness or collapse after a heavy bleed", node: "hypovolaemia", presents: ["blackouts-and-faints"] },
      { text: "On an anticoagulant or antiplatelet, or easy bruising and a family history of bleeding", node: "cause", presents: ["patient-on-anti-coagulant-therapy", "patient-on-anti-platelet-therapy", "bruising"] },
    ],
    signs: [
      { text: "Visible bleeding vessel or scab on the anterior septum", node: "anterior" },
      { text: "Blood running down the posterior pharyngeal wall with no anterior point: posterior source", node: "posterior" },
      { text: "Tachycardia, pallor, hypotension", node: "hypovolaemia", presents: ["low-blood-pressure", "pallor-of-the-skin-and-conjunctiva"] },
      { text: "Telangiectasia on the lips, tongue and fingers", node: "cause" },
      { text: "Unilateral nasal mass or obstruction", node: "cause", presents: ["nasal-obstruction"] },
    ],
    labs: [
      { text: "Haemoglobin may fall only after some hours", node: "bloods" },
      { text: "Raised INR, low platelets or abnormal clotting screen", node: "bloods" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment with pulse, blood pressure and an estimate of blood loss",
        shows: {
          beginner: "The first question is how much blood has been lost and whether the person is coping.",
          student: "Haemodynamic status decides the setting and urgency. Most minor bleeds that stop with first aid need no tests.",
        },
        node: "hypovolaemia",
        claims: ["ENT-EPX-020"],
      },
      { test: "Anterior rhinoscopy with a good light after clearing clots", shows: "A bleeding point on the anterior septum that can be cauterised; if none is seen and bleeding continues, a posterior source is likely.", node: "anterior", claims: ["ENT-EPX-020"] },
    ],
    confirmatory: [
      { test: "FBC, clotting screen (INR if on warfarin) and group and save for heavy, prolonged or recurrent bleeding or when packing is needed", shows: "Anaemia, thrombocytopenia or coagulopathy and readiness for transfusion. Routine clotting tests are not needed for a simple bleed in a well person not on anticoagulants.", node: "bloods", claims: ["ENT-EPX-001", "ENT-EPX-020"] },
    ],
    definitive: [
      { test: "Nasal endoscopy by ENT", shows: "Finds a posterior bleeding point and, once the bleed has settled, excludes a tumour in recurrent or unilateral cases.", node: "posterior", claims: ["ENT-EPX-020"] },
      { test: "CT or MRI of the nose and sinuses, or angiography, in selected cases", shows: "Tumour or juvenile angiofibroma (do not biopsy a suspected angiofibroma in clinic), and the feeding vessel before embolisation.", node: "cause", claims: ["ENT-EPX-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "If heavy bleeding or haemodynamic compromise: protect the airway, high-flow oxygen, two wide-bore cannulae, fluids and blood as needed, and call for senior and ENT help", claims: ["ENT-EPX-001"] },
      { action: "First aid: sit upright leaning forward, pinch the soft cartilaginous part of the nose firmly for 10 to 15 minutes without releasing, breathe through the mouth and spit out blood; ice to the nose or sucked in the mouth may help", claims: ["ENT-EPX-001"] },
    ],
    firstLine: [
      { action: "If bleeding persists and a point is visible: topical local anaesthetic with vasoconstrictor, then silver nitrate cautery to the point, on one side of the septum only", claims: ["ENT-EPX-001", "ENT-EPX-020"] },
      { action: "After a bleed that has stopped: topical antiseptic nasal cream (chlorhexidine with neomycin; avoid in peanut or soya allergy) and advice to avoid picking, blowing, hot drinks, heavy lifting and strenuous exercise for about 24 hours", claims: ["ENT-EPX-001"] },
    ],
    definitive: [
      { action: "Cautery fails or no point is seen: anterior nasal packing with a nasal tampon or inflatable pack, and admit under ENT for observation", claims: ["ENT-EPX-001", "ENT-EPX-020"] },
      { action: "Review anticoagulant and antiplatelet treatment with senior or haematology advice: do not stop routinely, but reverse or correct when bleeding is severe or the INR is above range; consider tranexamic acid", claims: ["ENT-EPX-020"] },
    ],
    escalation: [
      { action: "Bleeding continues despite an anterior pack: posterior packing or a balloon catheter with an anterior pack, in a monitored bed", claims: ["ENT-EPX-020"] },
      { action: "Still bleeding or re-bleeding after pack removal: endoscopic sphenopalatine artery ligation in theatre, or radiological embolisation; anterior ethmoidal artery ligation after trauma", claims: ["ENT-EPX-020"] },
      { action: "Refer recurrent epistaxis for ENT assessment; children under 2 years and people with features of a bleeding disorder or tumour need investigation of the cause", claims: ["ENT-EPX-001"] },
    ],
  },
  reasoning: [
    { answer: "The nasal lining has a dense superficial blood supply from both carotid systems, meeting at Little's area on the anterior septum." },
    { answer: "A superficial vessel is breached by trauma, drying or inflammation, and stops less readily when clotting or platelets are impaired." },
    { answer: "Anterior bleeds are usually small and compressible; posterior bleeds are heavier, run into the throat and can cause hypovolaemia." },
    { answer: "Bleeding from one nostril in a well person, or heavy bilateral bleeding with blood in the throat in an older adult." },
    { answer: "Haemoptysis and haematemesis (swallowed blood confuses the picture); underlying causes include coagulopathy, hereditary haemorrhagic telangiectasia, tumour, juvenile angiofibroma and granulomatous disease." },
    { answer: "Haemodynamic compromise, airway threat, bleeding despite packing, a child under 2 years, anticoagulation above range, or unilateral obstruction with bloody discharge." },
    { answer: "Resuscitate if needed, then use the least invasive measure that stops the bleeding: pressure, cautery, pack, surgery or embolisation, and correct what made it bleed." },
    { answer: "No visible point or failure of an anterior pack implies a posterior source; anticoagulation, a bleeding disorder, recurrence or signs of a mass change the investigations and follow-up." },
  ],
  twist: {
    change: "The patient is a 15-year-old boy with recurrent heavy right-sided nosebleeds and a blocked right nostril for six months.",
    consequence: "Recurrent unilateral epistaxis with obstruction in an adolescent male suggests juvenile nasopharyngeal angiofibroma. He needs ENT assessment and imaging, and the mass must not be biopsied in clinic because it bleeds torrentially.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Pinching the soft part of the nose stops most nosebleeds in children but often fails in a 75-year-old with blood running down the throat.",
      prompt: "Explain the difference using the blood supply of the nose.",
      keyPoints: ["Little's area on the anterior septum", "Compressed by pinching the alae", "Posterior bleeds arise from sphenopalatine branches", "Not reachable by external pressure"],
      model: "Most bleeds in the young come from Kiesselbach's plexus on the anterior septum, which lies directly under the soft nose and is compressed against the septum by pinching. In older adults bleeding more often comes from branches of the sphenopalatine artery at the back of the nasal cavity, behind the bony pyramid, where external pressure cannot reach.",
      rule: "Pressure works only where it can reach.",
    },
    q2: {
      kind: "recognition",
      stem: "A 48-year-old woman has had nosebleeds several times a week since her teens. Her mother and brother have the same problem. She is anaemic and has small red spots on her lips and fingertips that blanch.",
      prompt: "What is the likely underlying diagnosis?",
      keyPoints: ["Recurrent epistaxis", "Family history, dominant pattern", "Mucocutaneous telangiectasia", "Iron deficiency anaemia"],
      model: "Hereditary haemorrhagic telangiectasia: an autosomal dominant disorder of fragile vessels giving recurrent epistaxis, mucocutaneous telangiectasia, iron deficiency and arteriovenous malformations in the lungs, liver, gut and brain.",
      answerLabel: "Hereditary haemorrhagic telangiectasia",
      rule: "Nosebleeds, red spots and relatives: think inherited vessel disease.",
    },
    q3: {
      kind: "management",
      stem: "A 30-year-old man has a nosebleed that started 10 minutes ago. He is well, with normal observations, and is not on any medicines. He is holding a tissue under his nose with his head back.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Sit him forward and pinch the soft part of his nose for 10 to 15 minutes", why: "Correct. Proper first aid stops most anterior bleeds." },
        { text: "Insert an anterior nasal pack", why: "For bleeding that persists after first aid and cautery.", errorType: "sequencing" },
        { text: "Cauterise both sides of the septum with silver nitrate", why: "Cautery follows failed first aid and is never done on both sides at once because of septal perforation.", errorType: "application" },
        { text: "Send a clotting screen", why: "Not needed for a simple bleed in a well person not on anticoagulants.", errorType: "threshold" },
        { text: "Pinch the bony bridge of the nose with the head tilted back", why: "Does not compress Little's area and sends blood down the throat.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Lean forward, compress the soft nose continuously for 10 to 15 minutes and breathe through the mouth. Escalate only if this fails.",
      rule: "Soft part, lean forward, 10 to 15 minutes.",
    },
    q4: {
      kind: "management",
      stem: "A 70-year-old woman is still bleeding briskly from the left nostril after 15 minutes of correct first aid. Anterior rhinoscopy shows a bleeding vessel on the anterior septum. Her observations are stable.",
      lead: "What is the next step?",
      options: [
        { text: "Topical local anaesthetic with vasoconstrictor, then silver nitrate cautery to the vessel", why: "Correct. A visible bleeding point is cauterised before packing is considered." },
        { text: "Posterior balloon catheter", why: "For posterior bleeding that continues despite an anterior pack.", errorType: "sequencing" },
        { text: "Sphenopalatine artery ligation", why: "A theatre procedure for bleeding that packing does not control.", errorType: "sequencing" },
        { text: "Repeat first aid for another hour", why: "First aid has had a fair trial; a treatable point is visible.", errorType: "threshold" },
        { text: "Discharge with antiseptic cream", why: "She is still actively bleeding.", errorType: "application" },
      ],
      correct: 0,
      explanation: "The ladder is first aid, cautery of a visible point, anterior pack, posterior pack, then surgery or embolisation.",
      rule: "See a point: cauterise it.",
    },
    q5: {
      kind: "discrimination",
      stem: "An 80-year-old man has heavy bleeding from both nostrils. No bleeding point is visible anteriorly. A correctly placed anterior pack is in the right nostril, yet blood continues to run down the back of his throat.",
      lead: "What does this indicate?",
      options: [
        { text: "A posterior source needing posterior packing and ENT care in a monitored bed", why: "Correct. Bleeding into the pharynx despite an anterior pack defines a posterior bleed in practice." },
        { text: "An anterior bleed from Little's area that needs silver nitrate", why: "No anterior point is visible and the anterior pack has not controlled it.", errorType: "discrimination" },
        { text: "Haematemesis from a peptic ulcer", why: "The blood is seen coming from the nasopharynx; swallowed blood can be vomited but the source is nasal.", errorType: "reading" },
        { text: "Hypertension that must be lowered before anything else", why: "Raised pressure is often due to anxiety; controlling the bleeding point is the priority.", errorType: "mechanism" },
        { text: "A minor bleed suitable for discharge with advice", why: "Ongoing heavy bleeding in an older adult needs admission.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Failure of an anterior pack with blood in the pharynx means the source is posterior: escalate to posterior packing or a balloon, then sphenopalatine artery ligation if needed.",
      rule: "Still bleeding behind an anterior pack: it is posterior.",
      safetyCritical: true,
    },
  },
  levels: {
    "Local trauma or dryness, anticoagulants, bleeding tendency or vessel disease": { beginner: "Picking, a knock, dry air or blood thinners" },
    "A mucosal vessel ruptures": { beginner: "A small vessel in the nose breaks" },
    "Anterior bleed from Little's area: blood from one nostril": { beginner: "Bleeding from the front of the nose" },
    "Posterior bleed: heavy, from both nostrils and down the throat": { beginner: "Heavy bleeding from the back of the nose" },
    "Swallowed blood: nausea and vomiting of blood": { beginner: "Swallowed blood causes sickness" },
    "Tachycardia, then hypotension": { beginner: "Fast pulse, then low blood pressure" },
    "Falling haemoglobin; abnormal clotting or platelets": { beginner: "Blood tests show loss or a clotting problem" },
    "Haemorrhagic shock, aspiration and airway compromise": { beginner: "Dangerous blood loss or blocked breathing" },
  },
  enquiry: {
    opening: "People with nosebleeds often have a high blood pressure reading. Which came first is still argued over.",
    questions: [
      {
        question: "Does high blood pressure cause nosebleeds, or do nosebleeds raise the blood pressure?",
        status: "debated",
        answer: {
          beginner: "It is not settled. Being frightened and in pain pushes blood pressure up, so a high reading during a nosebleed does not prove that pressure caused it. Long-term high pressure may make bleeds heavier and harder to stop.",
          student: "Blood pressure is frequently raised at presentation, but anxiety explains much of that. Evidence that hypertension starts a bleed is inconsistent; an association with more severe or recurrent bleeding and with the need for intervention is better supported. Acute lowering of blood pressure is not a routine part of treatment.",
          advanced: "Long-standing hypertension causes structural change in small arteries, which could plausibly make posterior vessels more fragile and less able to constrict, but observational studies are confounded by age, anticoagulant use and vascular disease, and readings taken during a bleed overestimate usual pressure.",
        },
        discriminate: "Comparing blood pressure measured before the bleed (from earlier records) or weeks after it, rather than during it, separates long-term hypertension from the stress response.",
        limits: "Most studies are observational and measure pressure at presentation, so cause cannot be separated from effect.",
        claims: ["ENT-EPX-010"],
      },
    ],
  },
  sources: [S.cksEpistaxis, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENT-EPX-010", text: "Arterial supply of the nose and Little's area, local and systemic causes of epistaxis, features distinguishing anterior from posterior bleeding, effects of swallowed blood and hypovolaemia, complications of bleeding and of packing and cautery, hereditary haemorrhagic telangiectasia, juvenile angiofibroma, and the uncertain relation between hypertension and epistaxis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENT-EPX-001", text: "Manage epistaxis with haemodynamic compromise as an emergency with immediate transfer, using first aid meanwhile: sit leaning forward with the mouth open and pinch the soft part of the nose firmly for 10 to 15 minutes. Admit suspected posterior bleeds (profuse, both nostrils, no site seen). If bleeding stops, a topical antiseptic such as chlorhexidine with neomycin cream may prevent re-bleeding, with self-care advice such as avoiding nose picking and heavy lifting for 24 hours. If bleeding persists after 10 to 15 minutes of pressure, nasal cautery or packing if expertise is available, otherwise immediate transfer. Full blood count if heavy or recurrent bleeding or anaemia suspected; coagulation studies if a clotting disorder is suspected or on warfarin. Consider referral in children under 2 or with a likely underlying cause; refer recurrent epistaxis despite treatment to ENT.", source: "nice-cks-epistaxis-nosebleeds", locator: "CKS Epistaxis: Summary, Management", review: "unreviewed" },
    { id: "ENT-EPX-020", text: "Resuscitation detail (airway, oxygen, two cannulae, blood); anterior rhinoscopy; silver nitrate cautery technique after topical anaesthetic and vasoconstrictor; peanut or soya allergy caution with the antiseptic cream; group and save; anterior packing and ENT admission; posterior packing or balloon; sphenopalatine artery ligation or embolisation; nasal endoscopy and imaging; review of anticoagulation and tranexamic acid. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
