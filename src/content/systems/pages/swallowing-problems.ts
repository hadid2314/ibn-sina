import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Swallowing problems (dysphagia, odynophagia, globus). Presentation page.
 * Teaching draft from general UK teaching, not checked against NICE or other UK guidance and not clinically reviewed.
 */
export const swallowingProblems: TopicPage = {
  slug: "swallowing-problems",
  vignette: {
    text:
      "A 71-year-old man says that over three months food has started to 'stick' behind his lower breastbone. It began with meat and bread; now he struggles with soft food and has to wash it down. He has lost 7 kg. He has had heartburn for years and smokes. There is no difficulty starting a swallow and no coughing when he drinks.",
    question: "What is most likely causing his swallowing problem, and what is the first investigation?",
    reveal:
      "Progressive dysphagia, solids before liquids, with weight loss in an older smoker with long-standing reflux points to a mechanical obstruction, most worryingly oesophageal cancer (adenocarcinoma arising in Barrett's oesophagus is a classic pattern). He needs urgent upper gastrointestinal endoscopy (OGD) with biopsy, a nutritional assessment and, if cancer is confirmed, staging and multidisciplinary team (MDT) care.",
  },
  summary: {
    beginner:
      "Swallowing moves food from the mouth through the throat and down the food pipe. Trouble can come from weak or poorly controlled muscles in the throat (often after a stroke), a narrowing in the food pipe (a growth or scar), or a food pipe that does not squeeze properly. Food sticking with weight loss needs a camera test quickly.",
    student:
      "Dysphagia is difficulty swallowing; odynophagia is pain on swallowing; globus is a lump sensation without true dysphagia. Oropharyngeal dysphagia: difficulty starting a swallow, coughing, choking, nasal regurgitation (stroke, Parkinson's disease, motor neurone disease, myasthenia gravis, pharyngeal pouch). Oesophageal dysphagia: food sticks after the swallow. Mechanical: progressive, solids before liquids (cancer, peptic stricture), intermittent with food bolus (eosinophilic oesophagitis, Schatzki ring). Motility: solids and liquids from the start, regurgitation of undigested food (achalasia). Odynophagia suggests oesophagitis (Candida, herpes, pill injury). Dysphagia at any age warrants urgent direct-access OGD in standard UK teaching. Complications: aspiration pneumonia, malnutrition, dehydration and food bolus obstruction.",
    advanced:
      "Patients localise oesophageal obstruction poorly: a sensation in the neck may come from a distal lesion, but a sensation low in the chest rarely comes from above. Achalasia reflects loss of inhibitory myenteric neurons, so the lower oesophageal sphincter fails to relax and peristalsis is absent; pseudoachalasia from a cardia tumour can mimic it. Eosinophilic oesophagitis is an allergen-driven inflammatory disease that remodels the wall and narrows the lumen.",
  },
  normal: {
    beginner: "The tongue pushes food back, the throat closes off the airway and squeezes it down, and a wave of muscle carries it to the stomach, where a valve opens to let it in.",
    student:
      "Oral phase (voluntary), pharyngeal phase (reflex, brainstem-coordinated, with laryngeal elevation, epiglottic closure and upper oesophageal sphincter opening) and oesophageal phase (peristalsis with lower oesophageal sphincter relaxation).",
    advanced: "Cranial nerves V, VII, IX, X and XII serve the oropharyngeal phase; the oesophageal body is driven by vagal and myenteric (nitric oxide-mediated) control.",
  },
  keyPoints: [
    "Trouble starting a swallow with coughing or nasal regurgitation: oropharyngeal, usually neurological.",
    "Progressive dysphagia, solids then liquids, with weight loss: oesophageal cancer until proven otherwise.",
    "Solids and liquids from the start with regurgitation: achalasia.",
    "Intermittent food bolus impaction in a young man with atopy: eosinophilic oesophagitis.",
    "Dysphagia warrants urgent OGD; inability to swallow saliva is an emergency.",
  ],
  mechanism: [
    {
      id: "swallow",
      kind: "trigger",
      label: "Coordinated oral, pharyngeal and oesophageal phases",
      why: {
        beginner: "Swallowing is a quick sequence: the tongue pushes, the throat squeezes and shields the airway, the food pipe carries food down.",
        student: "Brainstem swallowing centre coordinates cranial nerves; oesophageal peristalsis and sphincter relaxation follow.",
      },
      claims: ["GIP-SWAL-010"],
    },
    {
      id: "neuro",
      kind: "process",
      label: "Weak or uncoordinated pharyngeal phase",
      from: [{ id: "swallow", verb: "fails at the start when nerves or muscles are", type: "causes" }],
      why: {
        beginner: "After a stroke or in nerve and muscle diseases, the throat cannot move food safely.",
        student: "Stroke, Parkinson's disease, motor neurone disease, myasthenia gravis, myopathies; structural: pharyngeal pouch, head and neck cancer.",
      },
      claims: ["GIP-SWAL-010"],
    },
    {
      id: "choke",
      kind: "symptom",
      label: "Coughing, choking and nasal regurgitation on swallowing",
      from: [{ id: "neuro", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Food or drink goes the wrong way, causing coughing or coming back through the nose.",
        student: "Difficulty initiating the swallow, wet voice after drinking, drooling; liquids often worse than solids.",
      },
      claims: ["GIP-SWAL-010"],
    },
    {
      id: "narrow",
      kind: "process",
      label: "Lumen narrowed by a tumour, stricture or inflamed wall",
      from: [{ id: "swallow", verb: "is blocked further down when", type: "causes" }],
      predict: "If the oesophagus is gradually narrowing, which will he struggle with first, solids or liquids?",
      why: {
        beginner: "Something narrows the food pipe, so lumps of food get stuck.",
        student: "Oesophageal cancer, peptic stricture from reflux, eosinophilic oesophagitis, rings or webs, extrinsic compression.",
      },
      claims: ["GIP-SWAL-010"],
    },
    {
      id: "progressive",
      kind: "symptom",
      label: "Progressive dysphagia, solids then liquids, with weight loss",
      from: [{ id: "narrow", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "First bread and meat stick, then softer foods, and weight falls.",
        student: "Rapid progression with weight loss suggests malignancy; a long reflux history suggests stricture or Barrett's-related adenocarcinoma.",
      },
      claims: ["GIP-SWAL-010"],
    },
    {
      id: "motility",
      kind: "process",
      label: "Peristalsis fails and the lower sphincter will not relax",
      from: [{ id: "swallow", verb: "stalls at the bottom when", type: "causes" }],
      why: {
        beginner: "The food pipe stops squeezing and the valve at the bottom stays shut.",
        student: "Achalasia (loss of inhibitory myenteric neurons); also oesophageal spasm and systemic sclerosis (weak sphincter, reflux).",
      },
      claims: ["GIP-SWAL-010"],
    },
    {
      id: "manometry",
      kind: "lab",
      label: "Dilated oesophagus with 'bird's beak'; manometry confirms",
      from: [{ id: "motility", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "An X-ray swallow shows a wide food pipe narrowing to a point; a pressure test proves it.",
        student: "Barium swallow: dilated oesophagus tapering at the gastro-oesophageal junction; high-resolution manometry: failed relaxation and absent peristalsis. OGD first to exclude a tumour at the cardia.",
      },
      claims: ["GIP-SWAL-010", "GIP-SWAL-020"],
    },
    {
      id: "aspiration",
      kind: "complication",
      label: "Aspiration pneumonia and malnutrition",
      from: [
        { id: "choke", verb: "lets food into the lungs, causing", type: "risk" },
        { id: "progressive", verb: "and poor intake leads to", type: "risk" },
      ],
      why: {
        beginner: "Food in the lungs causes chest infection; eating too little causes weight loss and dehydration.",
        student: "Silent aspiration is common after stroke; regurgitation in achalasia also aspirates, especially at night.",
      },
      claims: ["GIP-SWAL-010"],
    },
    {
      id: "bolus",
      kind: "complication",
      label: "Food bolus obstruction",
      from: [{ id: "narrow", verb: "can suddenly cause", type: "risk" }],
      why: {
        beginner: "A lump of food gets completely stuck and even saliva will not go down.",
        student: "Drooling and inability to swallow saliva: emergency endoscopy to remove the bolus; risk of perforation if delayed.",
      },
      claims: ["GIP-SWAL-010", "GIP-SWAL-020"],
    },
  ],
  mindMap: [
    { label: "Oropharyngeal", items: ["Stroke", "Parkinson's disease", "Motor neurone disease", "Myasthenia gravis", "Pharyngeal pouch", "Head and neck cancer"] },
    { label: "Oesophageal mechanical", items: ["Oesophageal cancer", "Peptic stricture", "Eosinophilic oesophagitis", "Schatzki ring", "Extrinsic compression"] },
    { label: "Oesophageal motility", items: ["Achalasia", "Diffuse oesophageal spasm", "Systemic sclerosis"] },
    { label: "Painful swallowing", items: ["Candida oesophagitis", "Herpes oesophagitis", "Pill oesophagitis", "Reflux oesophagitis"] },
    { label: "Red flags", items: ["Weight loss", "Progressive dysphagia", "Unable to swallow saliva", "Haematemesis", "Hoarseness", "Neck mass", "Recurrent chest infections"] },
    { label: "Key tests", items: ["Urgent OGD and biopsy", "Bedside swallow screen", "Videofluoroscopy", "Barium swallow", "High-resolution manometry", "CT staging"] },
  ],
  presentation: {
    symptoms: [
      { text: "Difficulty starting a swallow, coughing or choking, nasal regurgitation", node: "choke", presents: ["choking", "cough"] },
      { text: "Food sticking behind the breastbone, worse with solids, getting worse", node: "progressive" },
      { text: "Solids and liquids difficult from the start, regurgitation of undigested food", node: "motility" },
      { text: "Weight loss and reduced appetite", node: "progressive", presents: ["weight-loss", "appetite-change"] },
      { text: "Pain on swallowing", node: "narrow" },
      { text: "Hoarse voice", node: "narrow", presents: ["hoarseness-and-voice-change"] },
    ],
    signs: [
      { text: "Cachexia, supraclavicular lymph node", node: "progressive", presents: ["lymphadenopathy"] },
      { text: "Wet voice after sips of water on a bedside swallow screen", node: "choke" },
      { text: "Neurological signs: facial weakness, fatigable ptosis, fasciculation, bradykinesia", node: "neuro", presents: ["facial-weakness", "fasciculation"] },
      { text: "Gurgling neck swelling on drinking", node: "neuro", presents: ["neck-lump"] },
    ],
    labs: [
      { text: "Iron deficiency anaemia, low albumin", node: "progressive", presents: ["anaemia-presentation"] },
      { text: "Barium swallow and manometry findings in achalasia", node: "manometry" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History (level, solids versus liquids, progression, intermittency), weight and examination",
        shows: {
          beginner: "The story usually shows whether the problem is in the throat, a narrowing or the muscle of the food pipe.",
          student: "Separates oropharyngeal from oesophageal and mechanical from motility patterns; looks for neurological signs and nodes.",
        },
        node: "swallow",
        claims: ["GIP-SWAL-020"],
      },
      { test: "Bedside swallow screen and speech and language therapy (SALT) assessment", shows: "Aspiration risk in suspected oropharyngeal dysphagia, for example after stroke.", node: "choke", claims: ["GIP-SWAL-020"] },
      { test: "FBC, U&E, LFTs, albumin", shows: "Anaemia, dehydration and nutritional state.", node: "progressive", claims: ["GIP-SWAL-020"] },
    ],
    confirmatory: [
      { test: "Suspected cancer pathway referral for anyone with dysphagia (or aged 55 and over with weight loss plus upper abdominal pain, reflux or dyspepsia): urgent OGD with biopsies", shows: "Tumour, stricture, oesophagitis or eosinophilic infiltrate (biopsies needed even if the mucosa looks normal).", node: "narrow", claims: ["GIP-SWAL-001"] },
    ],
    definitive: [
      { test: "Videofluoroscopy for oropharyngeal dysphagia; barium swallow and high-resolution manometry for motility disorders", shows: "Aspiration and swallow mechanics; achalasia and spasm.", node: "manometry", claims: ["GIP-SWAL-020"] },
      { test: "CT chest and abdomen, endoscopic ultrasound and PET-CT for staging cancer", shows: "Spread and suitability for curative treatment.", node: "progressive", claims: ["GIP-SWAL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Unable to swallow saliva or drooling after food sticks: nil by mouth, IV fluids, emergency endoscopy", claims: ["GIP-SWAL-020"] },
      { action: "Unsafe swallow on screening: nil by mouth until SALT review; alternative hydration and medicine routes", claims: ["GIP-SWAL-020"] },
    ],
    firstLine: [
      { action: "SALT advice: modified food and fluid textures, posture and swallowing techniques", claims: ["GIP-SWAL-020"] },
      { action: "Peptic stricture or oesophagitis: proton pump inhibitor; eosinophilic oesophagitis: proton pump inhibitor, topical steroid and dietary approaches", claims: ["GIP-SWAL-020"] },
      { action: "Dietitian review and nutritional support", claims: ["GIP-SWAL-020"] },
    ],
    definitive: [
      { action: "Strictures: endoscopic dilatation", claims: ["GIP-SWAL-020"] },
      { action: "Achalasia: pneumatic dilatation, laparoscopic Heller myotomy or peroral endoscopic myotomy (POEM); botulinum toxin if unfit", claims: ["GIP-SWAL-020"] },
      { action: "Oesophageal cancer: MDT plan (surgery with chemotherapy or chemoradiotherapy if curable; stent and palliation if not)", claims: ["GIP-SWAL-020"] },
    ],
    escalation: [
      { action: "Prolonged unsafe swallow: nasogastric feeding, then gastrostomy if long term, after discussing goals of care", claims: ["GIP-SWAL-020"] },
      { action: "New neurological dysphagia: neurology referral (for example motor neurone disease or myasthenia gravis)", claims: ["GIP-SWAL-020"] },
    ],
  },
  reasoning: [
    { answer: "A coordinated sequence: tongue, protected pharyngeal reflex, peristalsis and lower sphincter relaxation." },
    { answer: "Neuromuscular failure of the pharynx, a narrowed lumen or failed oesophageal motility." },
    { answer: "Food enters the airway, sticks above a narrowing or pools above a closed sphincter; intake falls." },
    { answer: "Choking and nasal regurgitation; progressive solid dysphagia with weight loss; dysphagia to both from the start with regurgitation." },
    { answer: "Most likely: stroke-related dysphagia, peptic stricture, eosinophilic oesophagitis. Do not miss: oesophageal or head and neck cancer, food bolus obstruction, motor neurone disease." },
    { answer: "Weight loss, progression, inability to swallow saliva, haematemesis, hoarseness and recurrent aspiration." },
    { answer: "Keep the airway safe, scope urgently, then treat the cause: dilate, myotomy, acid suppression or cancer pathway." },
    { answer: "Aspiration risk, cancer stage, frailty and the person's goals change the route of feeding and the intent of treatment." },
  ],
  twist: {
    change: "Instead, a 24-year-old man with asthma and hay fever has had food stick intermittently for years, and tonight a piece of steak will not go down.",
    consequence: "Intermittent dysphagia with food bolus impaction in a young atopic man suggests eosinophilic oesophagitis: emergency endoscopy to clear the bolus, with biopsies to confirm, then treatment of the inflammation.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a growing oesophageal tumour causes difficulty with solids before liquids, while achalasia affects both from the start.",
      prompt: "Compare a fixed narrowing with failed propulsion.",
      keyPoints: ["Narrowing blocks large boluses first", "Liquids pass until the lumen is very narrow", "Achalasia: no peristalsis", "Sphincter fails to relax", "Both solids and liquids hold up"],
      model: "A tumour narrows the lumen progressively; solid boluses are wider than the remaining channel long before liquids are, so solids stick first. In achalasia the problem is propulsion: peristalsis is absent and the lower sphincter will not relax, so solids and liquids both hold up from the outset.",
      rule: "Narrowing: solids first. Motility: both at once.",
    },
    q2: {
      kind: "recognition",
      stem: "A 74-year-old woman has three months of progressive dysphagia to solids, now also to soft foods, and has lost 8 kg.",
      prompt: "What must be excluded and how?",
      keyPoints: ["Oesophageal cancer", "Progressive mechanical dysphagia", "Weight loss", "Urgent OGD with biopsy"],
      model: "Oesophageal cancer. She needs urgent direct-access OGD with biopsy, nutritional assessment, and CT staging and MDT discussion if cancer is confirmed.",
      answerLabel: "Oesophageal cancer",
      rule: "Progressive dysphagia with weight loss: scope urgently.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 40-year-old woman has had difficulty swallowing both solids and liquids for a year, regurgitates undigested food at night and has a cough when lying down. She has lost a little weight.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Achalasia", why: "Correct. Dysphagia to solids and liquids from the start with regurgitation." },
        { text: "Oesophageal cancer", why: "Usually progressive, solids before liquids, older age.", errorType: "discrimination" },
        { text: "Pharyngeal pouch", why: "Regurgitation and gurgling, but the problem is in the pharynx, usually in older people.", errorType: "discrimination" },
        { text: "Globus sensation", why: "No true dysphagia or regurgitation.", errorType: "knowledge" },
        { text: "Myasthenia gravis", why: "Fatigable oropharyngeal weakness, not oesophageal regurgitation.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Achalasia is a motility disorder, so both consistencies are affected; regurgitation at night risks aspiration.",
      rule: "Both from the start: motility.",
    },
    q4: {
      kind: "investigation",
      stem: "The woman in question 3 is referred.",
      lead: "What is the first investigation?",
      options: [
        { text: "OGD", why: "Correct. Excludes a tumour at the cardia (pseudoachalasia) before motility tests." },
        { text: "High-resolution manometry", why: "Confirms achalasia, but a tumour must be excluded first.", errorType: "sequencing" },
        { text: "Chest X-ray only", why: "May show a fluid level but cannot diagnose or exclude cancer.", errorType: "application" },
        { text: "Videofluoroscopy", why: "Assesses oropharyngeal swallow, not oesophageal motility.", errorType: "discrimination" },
        { text: "Anti-acetylcholine receptor antibodies", why: "For myasthenia gravis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Endoscopy first, then barium swallow and manometry.",
      rule: "Scope before pressure studies.",
    },
    q5: {
      kind: "management",
      stem: "A 78-year-old man had a stroke yesterday. He is alert but coughs after a sip of water on the bedside screen.",
      lead: "What is the next step?",
      options: [
        { text: "Keep nil by mouth and arrange SALT assessment; give fluids by another route", why: "Correct. An unsafe swallow risks aspiration pneumonia." },
        { text: "Give thickened fluids without assessment", why: "Texture changes follow specialist assessment.", errorType: "sequencing" },
        { text: "Insert a gastrostomy now", why: "Too early; swallow often recovers.", errorType: "sequencing" },
        { text: "Urgent OGD", why: "The problem is oropharyngeal, not oesophageal.", errorType: "discrimination" },
        { text: "Allow normal diet with supervision", why: "Ignores a failed screen.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Protect the airway, assess properly, maintain hydration and nutrition by a safe route.",
      rule: "Failed screen: nothing by mouth until SALT.",
      safetyCritical: true,
    },
  },
  levels: {
    "Coordinated oral, pharyngeal and oesophageal phases": { beginner: "Swallowing happens in quick stages" },
    "Weak or uncoordinated pharyngeal phase": { beginner: "The throat muscles fail" },
    "Coughing, choking and nasal regurgitation on swallowing": { beginner: "Coughing and choking" },
    "Lumen narrowed by a tumour, stricture or inflamed wall": { beginner: "The food pipe narrows" },
    "Progressive dysphagia, solids then liquids, with weight loss": { beginner: "Food sticks more and more" },
    "Peristalsis fails and the lower sphincter will not relax": { beginner: "The food pipe stops squeezing" },
    "Dilated oesophagus with 'bird's beak'; manometry confirms": { beginner: "Tests show a wide, stuck food pipe" },
    "Aspiration pneumonia and malnutrition": { beginner: "Chest infection and weight loss" },
    "Food bolus obstruction": { beginner: "Food gets completely stuck" },
  },
  enquiry: {
    opening: "Eosinophilic oesophagitis was rarely diagnosed a few decades ago and is now a common cause of food bolus impaction.",
    questions: [
      {
        question: "Is eosinophilic oesophagitis truly becoming more common, or are we just looking for it?",
        status: "debated",
        answer: {
          beginner: "Doctors now take samples more often, which finds more cases, but there may also be a real rise, as with other allergies.",
          student: "Increased biopsy during endoscopy and greater awareness explain part of the rise; a parallel increase in other atopic diseases suggests a real increase as well.",
          advanced: "Proposed environmental contributors include early-life exposures and changes in diet and microbiome; none is established as causal.",
        },
        discriminate: "Re-examining archived oesophageal biopsies from earlier decades for eosinophil counts would separate detection from true incidence.",
        limits: "Diagnostic criteria and biopsy practice have changed over time, making trends hard to compare.",
        claims: ["GIP-SWAL-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-SWAL-010", text: "Phases of swallowing and their innervation, oropharyngeal versus oesophageal dysphagia, mechanical versus motility patterns, achalasia pathophysiology and pseudoachalasia, eosinophilic oesophagitis, aspiration and food bolus obstruction, and trends in eosinophilic oesophagitis diagnosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-SWAL-001", text: "NG12: refer using a suspected cancer pathway referral for oesophageal cancer anyone with dysphagia, or aged 55 and over with weight loss and upper abdominal pain, reflux or dyspepsia.", source: "nice-ng12", locator: "Recommendation 1.2.1 (2015, amended 2025)", review: "unreviewed" },
    { id: "GIP-SWAL-020", text: "History, weight and examination; bedside swallow screen and SALT; bloods; urgent direct-access OGD with biopsies for dysphagia at any age; videofluoroscopy, barium swallow and manometry; cancer staging; emergency endoscopy for food bolus; nil by mouth for unsafe swallow; texture modification; PPI, topical steroid and diet for eosinophilic oesophagitis; dilatation; achalasia treatments; MDT cancer care; nasogastric and gastrostomy feeding; neurology referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
