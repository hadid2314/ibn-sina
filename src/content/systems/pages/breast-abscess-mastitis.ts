import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Mastitis and breast abscess. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE or other UK guidance.
 */
export const breastAbscessMastitis: TopicPage = {
  slug: "breast-abscess-mastitis",
  vignette: {
    text:
      "A 31-year-old woman is breastfeeding her three-week-old son. For two days the outer part of her left breast has been hot, red and very sore, and she feels shivery and achy. Her temperature is 38.4 °C. Feeding on that side hurts and her nipple is cracked, so she has been offering mostly the right breast. The left breast has a firm, tender, wedge-shaped red area but no soft or fluctuant swelling.",
    question: "What started the inflammation, and why would stopping feeds on that side make it worse?",
    reveal:
      "Lactational mastitis. Milk that is not removed builds up in part of the breast, leaks into the surrounding tissue and inflames it, and bacteria from the skin can enter through the cracked nipple and grow in the trapped milk. Emptying the breast is the treatment, so she should keep feeding or expressing from the left side, take simple analgesia, have help with positioning, and start an antibiotic because the nipple is cracked and she is unwell. A fluctuant lump or failure to improve would suggest an abscess.",
  },
  summary: {
    beginner:
      "Mastitis is a sore, red, swollen area of the breast. It is most common in women who are breastfeeding, when milk gets stuck in part of the breast and sometimes becomes infected. Carrying on feeding from that breast helps it clear, and some women need antibiotics. An abscess is a pocket of pus that can follow; it has to be drained, usually with a needle guided by a scan.",
    student:
      "Mastitis is inflammation of the breast, with or without infection. Lactational mastitis follows milk stasis from poor attachment, infrequent feeds or a blocked duct; infection is usually with Staphylococcus aureus entering through a damaged nipple. Non-lactational mastitis is mostly periductal mastitis in younger women who smoke, often with mixed organisms including anaerobes, and in older women is associated with duct ectasia. It presents with a painful, red, hot, swollen segment of breast, fever and malaise. Lactational mastitis is treated by continued milk removal, analgesia and, if there is a nipple fissure, no improvement after 24 hours of appropriate self-care and effective milk removal or a positive culture, an antibiotic (flucloxacillin first line). Non-lactational mastitis is treated with a broader antibiotic such as co-amoxiclav. A breast abscess is a localised collection of pus: a fluctuant, tender lump, often with fever. It needs same-day surgical referral, ultrasound, and needle aspiration (repeated as needed) or incision and drainage, with pus sent for culture. Inflammation that does not settle needs assessment to exclude inflammatory breast cancer.",
    advanced:
      "The boundary between non-infective and infective mastitis is not sharp: bacteria are found in the milk of healthy women, and symptoms do not reliably tell the two apart, which is why milk removal comes first and antibiotics are added on clinical grounds. Periductal mastitis is a separate disease driven by squamous metaplasia of the lactiferous ducts and smoking; its abscesses recur and can form a mammary duct fistula unless the affected duct is excised. Granulomatous mastitis and tuberculosis are rare mimics.",
  },
  normal: {
    beginner: "A breastfeeding breast makes milk in small glands and carries it along ducts to the nipple. Regular feeding keeps the milk moving.",
    student:
      "Each breast has 15 to 20 lobes of milk-producing lobules draining through lactiferous ducts to the nipple. Prolactin drives milk production and oxytocin causes let-down by contracting myoepithelial cells. Milk removal regulates supply and keeps ducts clear. Intact nipple skin and milk flow are the main defences against infection.",
    advanced: "Milk left in the alveoli raises pressure and opens the tight junctions between lactocytes, letting milk components pass into the interstitium and blood, where they provoke an inflammatory response without any infection.",
  },
  keyPoints: [
    "Lactational mastitis starts with milk stasis; emptying the breast is the treatment.",
    "Keep breastfeeding or expressing from the affected side.",
    "Antibiotic if the nipple is cracked, symptoms persist after 24 hours of appropriate self-care and effective milk removal, or culture is positive: flucloxacillin first line.",
    "Fluctuant lump or no response to antibiotics: abscess, same-day referral, ultrasound and drainage.",
    "Non-lactational mastitis: think smoking and periductal disease; cover anaerobes.",
    "Inflammation that does not resolve: exclude inflammatory breast cancer.",
  ],
  mechanism: [
    {
      id: "stasis",
      kind: "trigger",
      label: "Milk stasis: poor attachment, missed feeds, blocked duct",
      why: {
        beginner: "If the baby does not latch well or feeds are missed, milk is left behind in part of the breast.",
        student: "Poor attachment, infrequent or shortened feeds, favouring one breast, pressure from tight clothing, abrupt weaning and oversupply all leave a segment undrained. In non-lactating women the equivalent trigger is duct damage from smoking.",
      },
      claims: ["BR-MAS-010"],
    },
    {
      id: "inflam",
      kind: "process",
      label: "Milk leaks into breast tissue and inflames it",
      from: [{ id: "stasis", verb: "raises duct pressure, so", type: "causes" }],
      why: {
        beginner: "Trapped milk is forced out of the ducts into the surrounding breast, which reacts by becoming swollen and sore.",
        student: "Raised alveolar pressure opens paracellular pathways; milk proteins and cytokines enter the interstitium and bloodstream and cause local inflammation and systemic symptoms, even without infection.",
      },
      claims: ["BR-MAS-010"],
    },
    {
      id: "nipple",
      kind: "process",
      label: "Bacteria enter through a cracked nipple",
      from: [{ id: "stasis", verb: "with nipple damage allows", type: "risk" }],
      why: {
        beginner: "A sore, cracked nipple lets skin bacteria into the ducts, where pooled milk feeds them.",
        student: "Staphylococcus aureus from the mother's skin or the infant's nose and mouth is the usual organism. Stagnant milk is a good culture medium. In periductal mastitis the organisms are mixed, including anaerobes.",
      },
      claims: ["BR-MAS-010"],
    },
    {
      id: "mastitis",
      kind: "sign",
      label: "Red, hot, tender wedge of breast",
      from: [{ id: "inflam", verb: "is seen as", type: "causes" }, { id: "nipple", verb: "adds infection to", type: "worsens" }],
      why: {
        beginner: "The affected part of the breast is red, warm, hard and painful, usually in a wedge shape following one group of ducts.",
        student: "A segmental distribution reflects the lobe drained by the affected duct. It is usually unilateral.",
      },
      claims: ["BR-MAS-010"],
    },
    {
      id: "fever",
      kind: "symptom",
      label: "Fever, aches and malaise",
      from: [{ id: "inflam", verb: "releases cytokines, causing", type: "causes" }],
      why: {
        beginner: "The body reacts as it would to flu: shivers, aching and a high temperature.",
        student: "Systemic symptoms occur in both non-infective and infective mastitis, so fever alone does not prove infection.",
      },
      claims: ["BR-MAS-010"],
    },
    {
      id: "abscess",
      kind: "complication",
      label: "Breast abscess: a walled-off collection of pus",
      from: [{ id: "mastitis", verb: "if infection is not controlled forms", type: "causes" }],
      predict: "Antibiotics travel in the blood. Why do they fail once pus has collected?",
      why: {
        beginner: "If the infection is not cleared, pus gathers in a pocket. Antibiotics cannot reach inside it well, so it has to be drained.",
        student: "Neutrophils liquefy tissue and a fibrous wall forms. The cavity has no blood supply, so antibiotic penetration is poor and drainage is needed. It presents as a fluctuant, tender lump, sometimes with shiny or thinned overlying skin.",
      },
      claims: ["BR-MAS-010"],
    },
    {
      id: "us",
      kind: "lab",
      label: "Ultrasound shows a fluid collection; pus grows S. aureus",
      from: [{ id: "abscess", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A scan shows the pocket of fluid, and the pus is sent to the laboratory to find the germ and the right antibiotic.",
        student: "Ultrasound separates an abscess from mastitis without a collection and guides aspiration. Culture identifies resistant organisms such as meticillin-resistant S. aureus.",
      },
      claims: ["BR-MAS-010"],
    },
    {
      id: "fistula",
      kind: "complication",
      label: "Recurrence, mammary duct fistula, early end to breastfeeding",
      from: [{ id: "abscess", verb: "can lead to", type: "risk" }],
      why: {
        beginner: "Abscesses can come back or leave a small track that leaks at the edge of the nipple area. Pain makes many women stop breastfeeding sooner than they wanted.",
        student: "A mammary duct fistula between a duct and periareolar skin follows periductal abscesses or their drainage, mainly in smokers. Sepsis is rare.",
      },
      claims: ["BR-MAS-010"],
    },
  ],
  mindMap: [
    { label: "Lactational causes", items: ["Poor attachment", "Infrequent feeds", "Blocked duct", "Nipple fissure", "Sudden weaning"] },
    { label: "Non-lactational causes", items: ["Smoking", "Periductal mastitis", "Duct ectasia", "Diabetes", "Nipple piercing"] },
    { label: "Organisms", items: ["Staphylococcus aureus", "Streptococci", "Anaerobes in non-lactational disease"] },
    { label: "Abscess clues", items: ["Fluctuant lump", "Persistent fever", "No response to antibiotics"] },
    { label: "Mimics", items: ["Engorgement", "Inflammatory breast cancer", "Granulomatous mastitis", "Cellulitis"] },
    { label: "Treatment", items: ["Continue milk removal", "Analgesia", "Antibiotics", "Aspiration", "Incision and drainage"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painful, swollen area in one breast", node: "mastitis", presents: ["breast-tenderness-pain"] },
      { text: "Fever, shivers, aching and tiredness", node: "fever", presents: ["fever"] },
      { text: "Pain on feeding, cracked or sore nipple, baby struggling to latch", node: "nipple", presents: ["infant-feeding-problems"] },
      { text: "Non-lactational: periareolar pain, nipple discharge or retraction in a smoker", node: "nipple", presents: ["nipple-discharge"] },
      { text: "Painful lump that persists or enlarges", node: "abscess", presents: ["breast-lump"] },
    ],
    signs: [
      { text: "Wedge-shaped area of redness, warmth, firmness and tenderness", node: "mastitis" },
      { text: "Fluctuant, tender mass with tense or discoloured overlying skin", node: "abscess", presents: ["breast-lump"] },
      { text: "Tender axillary nodes", node: "mastitis", presents: ["lymphadenopathy"] },
      { text: "Discharging sinus at the areolar edge", node: "fistula" },
    ],
    labs: [
      { text: "Ultrasound: fluid collection with a thick wall", node: "us" },
      { text: "Pus or milk culture: usually Staphylococcus aureus", node: "us" },
      { text: "Raised white cell count and C-reactive protein in more severe illness", node: "fever" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment, including observation of a feed and examination for fluctuance",
        shows: {
          beginner: "The diagnosis is made from the story and examination. Watching a feed shows whether the baby is latching well.",
          student: "Mastitis is a clinical diagnosis. Look for attachment problems, nipple damage, a fluctuant mass and signs of sepsis.",
        },
        node: "mastitis",
        claims: ["BR-MAS-001"],
      },
      { test: "Breast milk culture in selected cases", shows: "Considered when mastitis is severe, recurrent, hospital acquired or not responding to the first antibiotic.", node: "us", claims: ["BR-MAS-020"] },
    ],
    confirmatory: [
      { test: "Breast ultrasound", shows: "Confirms or excludes an abscess when there is a lump, fluctuance or no improvement, and guides needle aspiration.", node: "us", claims: ["BR-MAS-020"] },
    ],
    definitive: [
      { test: "Aspiration of pus for microscopy, culture and sensitivities", shows: "Proves the abscess and directs antibiotic choice.", node: "us", claims: ["BR-MAS-020"] },
      { test: "Imaging and biopsy if inflammation or a mass persists after treatment", shows: "Excludes inflammatory breast cancer, which can look like mastitis that does not respond.", node: "mastitis", claims: ["BR-MAS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected breast abscess: same-day referral to the surgical or breast team", claims: ["BR-MAS-001"] },
      { action: "Signs of sepsis or rapidly spreading infection: admit for intravenous antibiotics", claims: ["BR-MAS-020"] },
    ],
    firstLine: [
      { action: "Lactational mastitis: continue breastfeeding or expressing from the affected breast, with help on positioning and attachment", detail: "Milk from the affected breast is safe for a healthy term baby. Stopping suddenly worsens stasis and raises the risk of abscess.", claims: ["BR-MAS-001"] },
      { action: "Simple analgesia (paracetamol or ibuprofen) and a cold compress to the breast; manage predisposing factors such as poor attachment, nipple damage and smoking", claims: ["BR-MAS-001"] },
      { action: "Add an oral antibiotic if there is an infected nipple fissure, no improvement after 24 hours of appropriate self-care and effective milk removal, or a positive milk culture: flucloxacillin, or a macrolide such as erythromycin or clarithromycin in penicillin allergy", claims: ["BR-MAS-001", "BR-MAS-020"] },
      { action: "Non-lactational mastitis: an oral antibiotic that covers anaerobes, such as co-amoxiclav, and support to stop smoking", claims: ["BR-MAS-001", "BR-MAS-020"] },
    ],
    definitive: [
      { action: "Abscess: ultrasound-guided needle aspiration under local anaesthetic, repeated every few days until no pus re-collects, with antibiotics guided by culture", claims: ["BR-MAS-020"] },
      { action: "Incision and drainage when the overlying skin is thin or necrotic, or aspiration fails", claims: ["BR-MAS-020"] },
    ],
    escalation: [
      { action: "No response to antibiotics: reassess for an abscess, send cultures and consider a resistant organism", claims: ["BR-MAS-020"] },
      { action: "Recurrent periductal abscess or mammary duct fistula: excision of the diseased duct and fistula track by a breast surgeon", claims: ["BR-MAS-020"] },
      { action: "Inflammation or a lump that persists after treatment: urgent breast clinic assessment", claims: ["BR-MAS-001", "BR-MAS-020"] },
    ],
  },
  reasoning: [
    { answer: "Milk is made in lobules and flows along ducts to the nipple. Regular, complete emptying and intact nipple skin keep the breast healthy." },
    { answer: "Milk is left in a segment of breast and leaks into the tissue; bacteria may enter through a cracked nipple. In women who are not lactating, smoking damages the ducts behind the nipple." },
    { answer: "Local inflammation with systemic symptoms, then infection, and if uncontrolled a walled-off abscess that antibiotics alone cannot clear." },
    { answer: "A breastfeeding woman with a painful, red, hot wedge of breast and a flu-like illness; a fluctuant lump if an abscess has formed." },
    { answer: "Engorgement (bilateral, whole breast), a blocked duct (small tender lump, no fever), abscess, cellulitis, and inflammatory breast cancer." },
    { answer: "Fluctuance, sepsis, spreading skin changes, and any inflammation that does not settle with treatment or occurs in a woman who is not lactating and is older." },
    { answer: "Remove the milk, relieve pain, add an antibiotic when infection is likely, and drain pus. Match the antibiotic to the setting: Staphylococcus aureus in lactation, mixed organisms otherwise." },
    { answer: "Lactating or not, nipple fissure, response at 24 hours, presence of a collection on ultrasound, penicillin allergy, culture results, and persistence that raises the question of cancer." },
  ],
  twist: {
    change: "A 58-year-old woman who is not breastfeeding has three weeks of a red, swollen, heavy breast with pitted skin. She has no fever and a course of antibiotics has made no difference.",
    consequence: "This is not simple mastitis. Inflammatory breast cancer blocks dermal lymphatics and mimics infection. She needs an urgent suspected cancer referral for imaging and biopsy, not a second antibiotic.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how missed feeds can lead to a breast abscess.",
      prompt: "Follow the milk.",
      keyPoints: ["Milk stasis raises pressure in ducts and alveoli", "Milk leaks into the tissue and causes inflammation", "Bacteria enter through a damaged nipple and grow in static milk", "Infective mastitis develops", "Pus collects and is walled off as an abscess"],
      model: "Milk that is not removed raises pressure in the alveoli and leaks into the surrounding tissue, causing inflammation. Skin bacteria, usually Staphylococcus aureus, enter through a cracked nipple and multiply in the stagnant milk. If the infection is not controlled, tissue liquefies and pus is walled off as an abscess.",
      rule: "Stasis, inflammation, infection, abscess.",
    },
    q2: {
      kind: "recognition",
      stem: "A breastfeeding woman treated for mastitis for four days with flucloxacillin still has a fever. There is now a tender, fluctuant swelling beneath an area of shiny red skin.",
      prompt: "What has developed and what does she need?",
      keyPoints: ["Failure to improve on antibiotics", "Fluctuant swelling", "Breast abscess", "Same-day referral and ultrasound", "Drainage by aspiration or incision"],
      model: "A breast abscess. She needs same-day referral, an ultrasound to confirm the collection, and drainage by needle aspiration or incision, with pus sent for culture. She can continue to feed or express.",
      answerLabel: "Breast abscess",
      rule: "Fluctuant or not settling: scan and drain.",
    },
    q3: {
      kind: "management",
      stem: "A woman who is breastfeeding a four-week-old baby has had a tender, red segment of the right breast for 12 hours with a temperature of 37.9 °C. Her nipples are intact and she is otherwise well.",
      lead: "What is the most appropriate initial management?",
      options: [
        { text: "Continue feeding from the right breast, analgesia and review of attachment", why: "Correct. Effective milk removal is the first treatment; antibiotics are added if she does not improve." },
        { text: "Stop breastfeeding from the right breast", why: "Worsens stasis and increases the risk of abscess.", errorType: "mechanism" },
        { text: "Immediate oral flucloxacillin and stop feeding", why: "An antibiotic is not yet indicated and feeding should continue.", errorType: "sequencing" },
        { text: "Urgent incision and drainage", why: "There is no abscess.", errorType: "application" },
        { text: "Bromocriptine to suppress lactation", why: "Not a treatment for mastitis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Early lactational mastitis without a nipple fissure is managed with continued milk removal and analgesia, with antibiotics if symptoms do not improve after 12 to 24 hours.",
      rule: "Empty the breast first.",
    },
    q4: {
      kind: "management",
      stem: "A breastfeeding woman has mastitis with a cracked, crusted nipple and has not improved after a day of frequent, effective feeding. She has no drug allergies.",
      lead: "Which antibiotic is first line?",
      options: [
        { text: "Flucloxacillin", why: "Correct. Active against Staphylococcus aureus and suitable in breastfeeding." },
        { text: "Amoxicillin", why: "Most S. aureus produce penicillinase.", errorType: "mechanism" },
        { text: "Metronidazole alone", why: "Covers anaerobes only.", errorType: "knowledge" },
        { text: "Ciprofloxacin", why: "Not a first choice for staphylococcal infection or in breastfeeding.", errorType: "knowledge" },
        { text: "Trimethoprim", why: "A urinary antibiotic, not used here.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Lactational mastitis is usually staphylococcal. A macrolide is the alternative in penicillin allergy.",
      rule: "Lactational: flucloxacillin.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 34-year-old woman who smokes and has never been pregnant has her third episode of a tender red swelling at the edge of the areola, with a retracted nipple and a little thick discharge.",
      lead: "What is the most likely underlying condition?",
      options: [
        { text: "Periductal mastitis", why: "Correct. Recurrent periareolar infection in a young smoker." },
        { text: "Lactational mastitis", why: "She is not breastfeeding.", errorType: "reading" },
        { text: "Fibroadenoma", why: "A painless, mobile lump without inflammation.", errorType: "discrimination" },
        { text: "Breast cyst", why: "A smooth lump in a perimenopausal woman, not recurrent periareolar infection.", errorType: "discrimination" },
        { text: "Fat necrosis", why: "Follows trauma or surgery and forms a firm lump.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Smoking damages the subareolar ducts. Infection is often mixed with anaerobes, recurs, and can form a mammary duct fistula.",
      rule: "Smoker, periareolar, recurrent: periductal mastitis.",
    },
  },
  levels: {
    "Milk stasis: poor attachment, missed feeds, blocked duct": { beginner: "Milk gets stuck in the breast" },
    "Milk leaks into breast tissue and inflames it": { beginner: "Trapped milk irritates the breast" },
    "Bacteria enter through a cracked nipple": { beginner: "Germs get in through a cracked nipple" },
    "Red, hot, tender wedge of breast": { beginner: "A red, hot, sore patch" },
    "Fever, aches and malaise": { beginner: "Fever and feeling like flu" },
    "Breast abscess: a walled-off collection of pus": { beginner: "A pocket of pus forms" },
    "Ultrasound shows a fluid collection; pus grows S. aureus": { beginner: "A scan finds the pus; the lab finds the germ" },
    "Recurrence, mammary duct fistula, early end to breastfeeding": { beginner: "It can come back or leave a leaking track" },
  },
  enquiry: {
    opening: "Many women with mastitis recover without antibiotics, and bacteria can be grown from the milk of women with no symptoms at all.",
    questions: [
      {
        question: "Is lactational mastitis mainly an infection or mainly an inflammatory response to trapped milk?",
        status: "debated",
        answer: {
          beginner: "Probably both, in different women and at different stages. Often it starts as irritation from trapped milk and only sometimes becomes a true infection. That is why emptying the breast comes first.",
          student: "Milk stasis alone can produce fever and a red, tender breast. Bacterial counts in milk overlap between women with and without symptoms, so culture does not cleanly separate infective from non-infective mastitis. Antibiotics are therefore given on clinical grounds.",
          advanced: "Some researchers describe mastitis as a spectrum driven by ductal narrowing and a disturbed milk microbiome, and question older advice on vigorous emptying and massage. Trial evidence comparing antibiotics with milk removal alone is sparse and of low quality.",
        },
        discriminate: "A trial randomising women with early mastitis and intact nipples to milk removal with or without an antibiotic, measuring recovery time and abscess rates.",
        limits: "Few trials, small numbers and differing definitions of mastitis. Who can safely avoid antibiotics is not well defined.",
        claims: ["BR-MAS-010"],
      },
    ],
  },
  sources: [S.cksMastitis, S.ukGuidance, S.textbook],
  claims: [
    { id: "BR-MAS-010", text: "Breast anatomy and lactation physiology; milk stasis as the start of lactational mastitis; non-infective and infective inflammation; Staphylococcus aureus and nipple damage; periductal mastitis, smoking and duct ectasia; abscess formation and why drainage is needed; clinical features; mammary duct fistula; inflammatory breast cancer as a mimic; uncertainty over the role of infection. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "BR-MAS-001", text: "Lactational mastitis is usually caused by milk stasis, with or without infection (most often Staphylococcus aureus); non-lactational mastitis is usually infective (S aureus, enterococci, anaerobes), central from periductal mastitis or peripheral. Suspect mastitis with a painful, tender, red, hard, often wedge-shaped area with fever or malaise. Infection is more likely with an infected nipple fissure, no improvement after 24 hours of self-care, or positive milk culture. Suspect an abscess with recent mastitis and a painful swollen lump with overlying redness and fever: refer urgently to a general surgeon. Use a suspected cancer referral for an underlying mass. First line: reassurance, simple analgesia and a cold compress, continue breastfeeding including from the affected side, manage predisposing factors (attachment, nipple damage, smoking), oral antibiotics if indicated, and advice to prevent recurrence.", source: "nice-cks-mastitis-breast-abscess", locator: "CKS Mastitis and breast abscess: Summary", review: "unreviewed" },
    { id: "BR-MAS-020", text: "Milk culture and ultrasound; aspiration and incision and drainage; admission for sepsis; specific antibiotic choices (flucloxacillin, macrolide, co-amoxiclav) not read on the summary; management of non-response, periductal fistula and persistent masses. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
