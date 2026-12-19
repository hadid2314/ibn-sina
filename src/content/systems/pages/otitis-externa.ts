import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Otitis externa, including necrotising (malignant) otitis externa. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const otitisExterna: TopicPage = {
  slug: "otitis-externa",
  vignette: {
    text:
      "A 24-year-old woman returned four days ago from a holiday spent swimming in a hotel pool. Her left ear began to itch, and she cleaned it with cotton buds. It is now very painful, feels blocked, and there is a scanty discharge on her pillow. She has no fever. Pressing the small flap in front of the ear canal or pulling the ear upwards makes her wince. The canal is red and swollen with white debris, and only part of the eardrum can be seen; what can be seen looks normal. There is no swelling behind the ear.",
    question: "Which layer is inflamed, why did swimming and cotton buds set it off, and what do you need to know about the eardrum before prescribing drops?",
    reveal:
      "Acute diffuse otitis externa. Water softened the canal skin and washed away its protective acidic wax, and the cotton buds broke the surface, letting bacteria in. Pain on moving the ear localises the problem to the canal. Treatment is pain relief, keeping the ear dry and a topical antibiotic with or without a corticosteroid for about a week. If a perforation cannot be excluded, drops containing an aminoglycoside are avoided. Oral antibiotics are not needed unless infection spreads beyond the canal.",
  },
  summary: {
    beginner:
      "Otitis externa is inflammation of the skin lining the ear canal, the tube that leads from the outside to the eardrum. It is often called swimmer's ear. Water, scratching or cotton buds damage the skin and let germs in. The ear is itchy, then painful, and may discharge and feel blocked. Ear drops, pain relief and keeping the ear dry usually cure it within a week or so. In older people with diabetes a rare severe form can spread into the bone.",
    student:
      "Otitis externa is inflammation of the external auditory canal: acute (under about six weeks, usually bacterial, most often Pseudomonas aeruginosa or Staphylococcus aureus) or chronic (often dermatological or fungal). Risk factors: water exposure, humidity, trauma from cotton buds, hearing aids or earplugs, eczema, psoriasis and seborrhoeic dermatitis. Features: itch, otalgia, discharge and conductive hearing loss, with tragal and pinna tenderness and a red, oedematous canal containing debris. Treat with analgesia, water avoidance and a topical preparation: acetic acid for mild cases, or an antibiotic with or without a corticosteroid for about 7 days. Avoid aminoglycoside drops if the tympanic membrane is perforated or a grommet is present. Clean the canal and insert a wick if it is too swollen for drops to enter. Oral antibiotics are for spreading cellulitis or systemic illness. Necrotising (malignant) otitis externa is skull base osteomyelitis, mostly in older people with diabetes or immunocompromise: severe pain out of proportion, granulation tissue on the canal floor and cranial nerve palsies; it needs urgent ear, nose and throat (ENT) admission.",
    advanced:
      "The canal defends itself with a migrating keratin layer, acidic lipid-rich cerumen and an intact epithelium; maceration raises the pH and favours Gram-negative overgrowth. Topical therapy achieves concentrations far above those reached by oral antibiotics, which is why treatment failure is more often a delivery problem (debris, oedema, poor technique) than resistance. Fungal otitis externa typically follows prolonged antibacterial or corticosteroid drops. In necrotising disease infection leaves the canal at the bone-cartilage junction and through the fissures in the cartilage, spreading along the skull base to the facial nerve at the stylomastoid foramen and then to the lower cranial nerves at the jugular foramen.",
  },
  normal: {
    beginner: "The ear canal is a short skin-lined tube. Its wax is slightly acidic, waterproofs the skin and traps dirt, and the skin slowly moves outwards like a conveyor belt, carrying wax and debris with it. The canal cleans itself.",
    student:
      "The outer third of the canal is cartilaginous with hair follicles and ceruminous and sebaceous glands; the inner two thirds are bony, with thin skin closely applied to periosteum. Cerumen is acidic and hydrophobic, and epithelial migration clears the canal. Sensory supply is from the auriculotemporal nerve, the vagus (auricular branch), the great auricular nerve and the facial nerve.",
    advanced: "Thin skin tightly bound to periosteum explains why modest swelling in the bony canal is disproportionately painful.",
  },
  keyPoints: [
    "Itch, pain and discharge with pain on moving the tragus or pinna.",
    "Usually Pseudomonas aeruginosa or Staphylococcus aureus after water or trauma.",
    "Topical treatment, analgesia and a dry ear; oral antibiotics rarely needed.",
    "No aminoglycoside drops if the eardrum is perforated or has a grommet.",
    "Swollen canal: clean and insert a wick so the drops can reach the skin.",
    "Older person with diabetes and severe unremitting pain: necrotising otitis externa.",
  ],
  mechanism: [
    {
      id: "insult",
      kind: "trigger",
      label: "Water, humidity, cotton buds, hearing aids, or skin disease such as eczema",
      why: {
        beginner: "Anything that keeps the canal wet, scratches it or inflames the skin weakens its defences.",
        student: "Swimming, hot humid climates, instrumentation, occlusion by devices, and eczema, psoriasis or seborrhoeic dermatitis.",
      },
      claims: ["ENT-OE-010"],
    },
    {
      id: "barrier",
      kind: "process",
      label: "Loss of protective wax and acidic pH; canal skin macerated and broken",
      from: [{ id: "insult", verb: "strips the defences, causing", type: "causes" }],
      why: {
        beginner: "The wax is washed or scraped away and the soggy skin cracks.",
        student: "Removal of cerumen raises the pH and removes the lipid barrier; microtrauma breaches the epithelium.",
      },
      claims: ["ENT-OE-010"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Bacterial (or fungal) overgrowth and infection of the canal skin",
      from: [{ id: "barrier", verb: "allows", type: "causes" }],
      why: {
        beginner: "Germs that like warm, wet places multiply and invade the damaged skin.",
        student: "Pseudomonas aeruginosa and Staphylococcus aureus predominate. Aspergillus or Candida follow prolonged antibiotic or corticosteroid drops.",
      },
      claims: ["ENT-OE-010"],
    },
    {
      id: "oedema",
      kind: "process",
      label: "Inflammation and oedema of skin bound tightly to cartilage and bone",
      from: [{ id: "infect", verb: "provokes", type: "causes" }],
      predict: "The canal skin has almost no loose tissue beneath it. What will swelling there feel like, and what will moving the ear do?",
      why: {
        beginner: "The skin swells but has nowhere to go because it is stuck to the firm wall behind it.",
        student: "Tension in skin adherent to perichondrium and periosteum stimulates nociceptors; traction on the cartilaginous canal increases it.",
      },
      claims: ["ENT-OE-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Itch, then ear pain worse on moving the tragus or pinna",
      from: [{ id: "oedema", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Itching comes first. Then the ear hurts, especially when it is touched, pulled or when chewing.",
        student: "Tragal and pinna tenderness distinguish canal disease from otitis media, where moving the ear does not hurt.",
      },
      claims: ["ENT-OE-010"],
    },
    {
      id: "canal",
      kind: "sign",
      label: "Red, swollen canal with debris and discharge; conductive hearing loss",
      from: [{ id: "oedema", verb: "narrows the canal, seen as", type: "reveals" }],
      why: {
        beginner: "The tube is narrowed and filled with flaky debris and pus, so sound is muffled.",
        student: "Debris and oedema occlude the lumen and may hide the tympanic membrane. Fungal infection shows fluffy white debris or black spores.",
      },
      claims: ["ENT-OE-010"],
    },
    {
      id: "swab",
      kind: "lab",
      label: "Ear swab grows Pseudomonas or Staphylococcus (taken if treatment fails)",
      from: [{ id: "infect", verb: "is identified by", type: "reveals" }],
      why: {
        beginner: "If drops have not worked, a swab shows which germ or fungus is responsible.",
        student: "Not needed routinely. Send for bacterial and fungal culture in treatment failure, recurrence or severe disease. Check glucose in recurrent or severe infection.",
      },
      claims: ["ENT-OE-010"],
    },
    {
      id: "necro",
      kind: "complication",
      label: "Spread: cellulitis of the pinna, or necrotising otitis externa of the skull base",
      from: [{ id: "infect", verb: "in diabetes or immunocompromise can invade bone, causing", type: "risk" }],
      why: {
        beginner: "Rarely the infection spreads to the outer ear or face, or, in older people with diabetes or weak immunity, into the bone under the ear and the nerves nearby.",
        student: "Pseudomonal osteomyelitis of the temporal bone and skull base: deep, severe, nocturnal pain, granulation tissue on the floor of the canal at the bone-cartilage junction, then facial and lower cranial nerve palsies. Mortality is significant if missed.",
      },
      claims: ["ENT-OE-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Swimming", "Hot humid climate", "Cotton buds and scratching", "Hearing aids and earplugs", "Eczema, psoriasis, seborrhoeic dermatitis", "Diabetes or immunocompromise", "Narrow canals"] },
    { label: "Types", items: ["Acute diffuse", "Localised (furuncle)", "Chronic", "Fungal (otomycosis)", "Necrotising (malignant)"] },
    { label: "Painful ear: which part?", items: ["Canal: pain on moving pinna or tragus", "Middle ear: red bulging drum, pinna not tender", "Mastoid: swelling behind ear, lost crease", "Referred: normal ear, look at teeth, jaw joint and throat"] },
    { label: "Treatment", items: ["Analgesia", "Keep ear dry, no cotton buds", "Acetic acid spray if mild", "Topical antibiotic with or without corticosteroid", "Microsuction and wick", "Oral antibiotic only if spreading"] },
    { label: "Necrotising disease", items: ["Older, diabetic or immunocompromised", "Severe pain out of proportion, worse at night", "Granulation tissue on canal floor", "Facial nerve palsy", "Urgent ENT, imaging, prolonged antipseudomonal antibiotics"] },
  ],
  presentation: {
    symptoms: [
      { text: "Ear pain, worse on touching or moving the ear and on chewing", node: "pain", presents: ["painful-ear"] },
      { text: "Itching of the canal, often the first symptom and dominant in chronic and fungal disease", node: "pain", presents: ["pruritus"] },
      { text: "Discharge from the ear", node: "canal", presents: ["ear-and-nasal-discharge"] },
      { text: "Blocked feeling and reduced hearing", node: "canal", presents: ["hearing-loss"] },
      { text: "Severe, deep, unremitting pain that disturbs sleep in an older person with diabetes", node: "necro", presents: ["facial-weakness"] },
    ],
    signs: [
      { text: "Tenderness on pressing the tragus or pulling the pinna", node: "pain" },
      { text: "Red, oedematous canal with debris; eardrum normal or not visible", node: "canal" },
      { text: "Tender lymph node in front of or behind the ear with a preserved post-auricular crease", node: "infect", presents: ["lymphadenopathy"] },
      { text: "Spreading redness of the pinna or face, or fever: cellulitis", node: "necro" },
      { text: "Granulation tissue on the floor of the canal, or a cranial nerve palsy: necrotising disease", node: "necro" },
    ],
    labs: [
      { text: "Swab for bacterial and fungal culture when treatment fails or disease is severe", node: "swab" },
      { text: "Blood glucose or HbA1c in recurrent or severe disease", node: "swab" },
      { text: "Raised inflammatory markers and bone erosion on imaging in necrotising disease", node: "necro" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination: pinna, tragus, canal and eardrum on otoscopy, mastoid, facial nerve and local lymph nodes",
        shows: {
          beginner: "Looking in the ear makes the diagnosis. The doctor tries to see the eardrum and checks behind the ear and the movement of the face.",
          student: "A clinical diagnosis. Establish whether the tympanic membrane is intact, since this governs the choice of drops, and exclude mastoiditis and necrotising disease.",
        },
        node: "canal",
        claims: ["ENT-OE-001"],
      },
    ],
    confirmatory: [
      { test: "Ear swab for microscopy, bacterial and fungal culture", shows: "Reserved for failure of first-line treatment, recurrent or chronic disease, suspected fungal infection, or severe or spreading infection.", node: "swab", claims: ["ENT-OE-001"] },
      { test: "Blood glucose or HbA1c", shows: "Undiagnosed diabetes in recurrent, severe or necrotising disease.", node: "swab", claims: ["ENT-OE-020"] },
    ],
    definitive: [
      { test: "Suspected necrotising otitis externa: inflammatory markers and cross-sectional imaging of the temporal bone and skull base (CT, with MRI for soft tissue extent), arranged by ENT", shows: "Bone erosion and soft tissue spread; biopsy of granulation tissue excludes carcinoma and gives culture.", node: "necro", claims: ["ENT-OE-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Pain relief with paracetamol or ibuprofen; this is often undertreated", claims: ["ENT-OE-001", "ENT-OE-020"] },
      { action: "Suspected necrotising otitis externa (severe pain out of proportion, granulation tissue, cranial nerve palsy, in a person with diabetes or immunocompromise): urgent same-day ENT referral", claims: ["ENT-OE-001", "ENT-OE-020"] },
    ],
    firstLine: [
      { action: "Topical treatment for about 7 days: acetic acid spray for mild disease, or an antibiotic with or without a corticosteroid", claims: ["ENT-OE-001", "ENT-OE-020"] },
      { action: "If the eardrum is perforated, has a grommet or cannot be seen: avoid aminoglycoside-containing drops; a quinolone drop is the usual alternative", detail: "Aminoglycosides can reach the inner ear through a perforation and are ototoxic.", claims: ["ENT-OE-020"] },
      { action: "Self-care: keep the ear dry, do not use cotton buds, remove hearing aids or earplugs where possible until it settles, and treat underlying skin disease", claims: ["ENT-OE-001"] },
    ],
    definitive: [
      { action: "If debris or swelling stops drops reaching the skin: clean the canal (ideally microsuction) and insert a wick soaked in the topical preparation", claims: ["ENT-OE-001", "ENT-OE-020"] },
      { action: "Fungal infection: stop antibacterial drops, clean the canal and use a topical antifungal", claims: ["ENT-OE-020"] },
    ],
    escalation: [
      { action: "Oral antibiotic (flucloxacillin is the usual choice, with antipseudomonal cover considered) only for cellulitis spreading beyond the canal, systemic illness or high-risk patients", claims: ["ENT-OE-020"] },
      { action: "No response to treatment, a canal too swollen to treat, or recurrent disease: refer to ENT", claims: ["ENT-OE-020"] },
      { action: "Necrotising otitis externa: hospital care with prolonged antipseudomonal antibiotics (such as ciprofloxacin), control of diabetes and specialist follow-up", claims: ["ENT-OE-020"] },
    ],
  },
  reasoning: [
    { answer: "The canal protects itself with acidic, water-repellent wax, intact skin and outward migration of the surface layer." },
    { answer: "Water, trauma or skin disease break that barrier and bacteria, chiefly Pseudomonas and Staphylococcus, infect the skin." },
    { answer: "Skin tightly bound to cartilage and bone swells painfully, the canal narrows and fills with debris, and hearing is muffled." },
    { answer: "Itch then pain, discharge and blocked hearing, with tragal and pinna tenderness and a red swollen canal." },
    { answer: "Acute otitis media with perforation, furuncle, mastoiditis, Ramsay Hunt syndrome, contact dermatitis, foreign body, cholesteatoma and canal carcinoma." },
    { answer: "Severe pain out of proportion or at night, granulation tissue, cranial nerve palsy, spreading cellulitis, fever, or swelling behind the ear." },
    { answer: "Deliver treatment to the skin: relieve pain, clear the canal, use topical agents and keep the ear dry. Systemic antibiotics add little unless infection has left the canal." },
    { answer: "A perforated or unseen eardrum changes the choice of drops; diabetes or immunocompromise lowers the threshold for referral; failure prompts a swab and a search for fungus." },
  ],
  twist: {
    change: "The patient is a 76-year-old man with poorly controlled type 2 diabetes. He has had six weeks of ear discharge treated with three courses of drops, the pain now keeps him awake, there is granulation tissue on the floor of the canal, and his face droops on that side.",
    consequence: "This is necrotising otitis externa: infection has invaded the skull base and reached the facial nerve. More drops are not the answer. He needs urgent ENT admission, imaging, culture and biopsy, and weeks of antipseudomonal antibiotics with control of his diabetes.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why swimming and the use of cotton buds predispose to otitis externa.",
      prompt: "What normally protects the canal skin?",
      keyPoints: ["Cerumen is acidic and water-repellent", "Water macerates skin and raises pH", "Cotton buds remove wax and breach the epithelium", "Pseudomonas and Staphylococcus invade the damaged skin"],
      model: "The canal is protected by acidic, hydrophobic wax and an intact, self-cleaning epithelium. Prolonged wetting macerates the skin, washes away wax and raises the pH; cotton buds remove more wax and cause small breaks in the skin. Organisms that thrive in moist conditions, especially Pseudomonas aeruginosa, then infect it.",
      rule: "Wet, scratched, wax-free skin gets infected.",
    },
    q2: {
      kind: "recognition",
      stem: "An 80-year-old woman with diabetes has severe right ear pain at night for a month despite ear drops. There is granulation tissue on the floor of the ear canal.",
      prompt: "What diagnosis must be considered, and what should be done?",
      keyPoints: ["Older person with diabetes", "Pain out of proportion and worse at night", "Granulation tissue at the bone-cartilage junction", "Urgent ENT referral"],
      model: "Necrotising (malignant) otitis externa, a Pseudomonas osteomyelitis of the skull base. She needs urgent ENT assessment, imaging and prolonged antipseudomonal antibiotics.",
      answerLabel: "Necrotising otitis externa",
      rule: "Diabetes, night pain, granulations: skull base infection.",
    },
    q3: {
      kind: "management",
      stem: "A 30-year-old swimmer has two days of itch and moderate pain in one ear. The canal is red and mildly swollen with a little debris, and the eardrum is seen and intact. She is afebrile with no cellulitis.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "Topical antibiotic and corticosteroid drops with analgesia and advice to keep the ear dry", why: "Correct. Uncomplicated otitis externa is treated topically." },
        { text: "Oral flucloxacillin", why: "Oral antibiotics are for infection spreading beyond the canal or systemic illness.", errorType: "application" },
        { text: "Oral amoxicillin", why: "This is treatment for some middle ear infection, not canal skin infection.", errorType: "discrimination" },
        { text: "Ear irrigation with water", why: "Wetting an inflamed canal makes it worse.", errorType: "mechanism" },
        { text: "Urgent ENT admission", why: "There are no features of necrotising disease or spreading infection.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Topical treatment delivers high concentrations to the skin. Add analgesia and water avoidance.",
      rule: "Canal infection: treat the canal.",
    },
    q4: {
      kind: "management",
      stem: "A 9-year-old with a grommet in the right ear develops right otitis externa after swimming.",
      lead: "Which ear drop should be avoided?",
      options: [
        { text: "Gentamicin with hydrocortisone", why: "Correct to avoid. Aminoglycosides can pass through the grommet and are ototoxic." },
        { text: "Ciprofloxacin", why: "Quinolone drops are the usual choice when the eardrum is not intact.", errorType: "knowledge" },
        { text: "Ciprofloxacin with dexamethasone", why: "Also a non-ototoxic option.", errorType: "knowledge" },
        { text: "Paracetamol by mouth", why: "Not an ear drop, and analgesia is appropriate.", errorType: "reading" },
        { text: "None; all drops are safe with a grommet", why: "Aminoglycosides carry a risk to the inner ear.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "With a perforation or grommet the middle ear is open to the canal, and aminoglycosides can reach the round window and damage the cochlea.",
      rule: "Hole in the drum: no aminoglycoside drops.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A 35-year-old man with otitis externa has used antibiotic and corticosteroid drops correctly for five days without improvement. The canal is so swollen that the eardrum cannot be seen and it is full of debris. He is otherwise well.",
      lead: "What is the best next step?",
      options: [
        { text: "Clean the canal by microsuction and insert a wick for the drops", why: "Correct. Treatment is failing because the drops cannot reach the skin." },
        { text: "Add oral amoxicillin", why: "Does not solve the delivery problem and covers the wrong organisms.", errorType: "mechanism" },
        { text: "Continue the same drops for a further two weeks", why: "They are not reaching the canal skin, and prolonged use encourages fungal infection.", errorType: "application" },
        { text: "Syringe the ear with warm water", why: "Irrigation worsens active otitis externa.", errorType: "mechanism" },
        { text: "Arrange hearing aids", why: "The conductive loss resolves when the canal clears.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "When oedema and debris block the canal, aural toilet and a wick let the topical treatment work. A swab at the same visit looks for resistant bacteria or fungus.",
      rule: "Drops failing: clear the canal first.",
    },
  },
  levels: {
    "Water, humidity, cotton buds, hearing aids, or skin disease such as eczema": { beginner: "Water, scratching, cotton buds or eczema" },
    "Loss of protective wax and acidic pH; canal skin macerated and broken": { beginner: "The wax is lost and the soggy skin cracks" },
    "Bacterial (or fungal) overgrowth and infection of the canal skin": { beginner: "Germs infect the skin of the ear canal" },
    "Inflammation and oedema of skin bound tightly to cartilage and bone": { beginner: "The skin swells against a firm wall" },
    "Itch, then ear pain worse on moving the tragus or pinna": { beginner: "Itchy, then sore, especially when the ear is touched" },
    "Red, swollen canal with debris and discharge; conductive hearing loss": { beginner: "A red, narrowed, mucky canal and muffled hearing" },
    "Ear swab grows Pseudomonas or Staphylococcus (taken if treatment fails)": { beginner: "A swab finds the germ if drops fail" },
    "Spread: cellulitis of the pinna, or necrotising otitis externa of the skull base": { beginner: "Rarely it spreads to the outer ear or the bone" },
  },
  enquiry: {
    opening: "Every ear canal is colonised by bacteria and many get wet, yet most never become infected.",
    questions: [
      {
        question: "If the common cause is bacterial, why do antiseptic or acidifying drops without an antibiotic often work?",
        status: "emerging",
        answer: {
          beginner: "The germs only take hold because the canal has lost its normal acid, dry conditions. Drops that restore those conditions, and a steroid that calms the swelling, may be enough for the skin to recover by itself.",
          student: "Comparisons of topical treatments generally find similar cure rates for antiseptic, antibiotic and combined preparations in uncomplicated disease, with acetic acid alone doing less well when used for longer than about a week. This suggests that restoring the canal environment and reducing oedema matter as much as killing a specific organism.",
          advanced: "The trials are mostly small and of low quality, with varied definitions of cure, and rarely include severe or occluded canals, where aural toilet is a co-intervention that is hard to standardise. The canal microbiome in health and in disease is incompletely described, so whether infection reflects a new pathogen or overgrowth of residents after barrier failure is not settled.",
        },
        discriminate: "A trial comparing a corticosteroid-only drop, an acidifying drop and an antibiotic drop, with standardised cleaning and a patient-reported pain outcome, would show how much of the benefit is antibacterial.",
        limits: "Mild cases resolve quickly whatever is used, so differences between treatments are hard to detect.",
        claims: ["ENT-OE-010"],
      },
    ],
  },
  sources: [S.cksOtitisExterna, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENT-OE-010", text: "Anatomy and defences of the external auditory canal; risk factors; Pseudomonas aeruginosa and Staphylococcus aureus as the usual organisms and fungal infection after prolonged drops; mechanism of pain and tragal tenderness; clinical features and differential diagnosis; necrotising otitis externa as skull base osteomyelitis in diabetes and immunocompromise with cranial nerve involvement; aminoglycoside ototoxicity through a perforation; comparative evidence on topical treatments. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENT-OE-001", text: "Acute otitis externa (under 6 weeks) is usually bacterial (Pseudomonas aeruginosa or Staphylococcus aureus); chronic (over 3 months) may be fungal; necrotising otitis externa is a life-threatening osteomyelitis of the temporal bone, associated with diabetes, immunocompromise, older age and radiotherapy, with unremitting pain, discharge, granulation tissue and possible facial palsy. Examine the canal, pinna and local nodes. Swab for microscopy, culture and sensitivity if treatment fails, infection is severe, recurrent or chronic, the canal is occluded or cellulitis spreads beyond it. Self-care: avoid ear trauma, keep the ear clean and dry, consider over-the-counter acetic acid 2% drops or spray; analgesia; aural toilet for debris; consider a topical antibiotic or antifungal with or without corticosteroid; follow-up or specialist referral for persistent or severe symptoms, immunocompromise or canal stenosis.", source: "nice-cks-otitis-externa", locator: "CKS Otitis externa: Summary", review: "unreviewed" },
    { id: "ENT-OE-020", text: "Glucose testing; imaging, inflammatory markers and urgent ENT admission for necrotising disease; treatment for about 7 days; avoiding aminoglycoside drops with a perforated or unseen drum; wick insertion; topical antifungal for fungal disease; oral flucloxacillin for spreading cellulitis; ENT referral for failure or recurrence; prolonged antipseudomonal antibiotics for necrotising disease. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
