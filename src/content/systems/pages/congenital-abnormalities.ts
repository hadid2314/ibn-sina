import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Congenital abnormalities: how errors of embryonic development arise (chromosomal and single-gene, teratogenic,
 * multifactorial and mechanical), how they are found antenatally and at the newborn examination, and which need
 * emergency care. Teaching draft, not clinically reviewed. Investigation and management points come from general UK
 * teaching and have not yet been checked against UK guidance.
 */
export const congenitalAbnormalities: TopicPage = {
  slug: "congenital-abnormalities",
  vignette: {
    text:
      "A baby boy born at term a few hours ago is drooling large amounts of frothy saliva. At his first feed he coughed, choked and briefly went blue. His mother did not attend her mid-pregnancy scan; polyhydramnios was noted late in pregnancy. A nasogastric tube passed by the midwife stops at about 10 cm and the chest radiograph shows it coiled in the upper chest, with gas in the stomach. He also has an absent anus with a small perineal opening.",
    question: "What is the problem, and what should be done first?",
    reveal:
      "Oesophageal atresia with a distal tracheo-oesophageal fistula (gas in the stomach shows air reaching it through the trachea), together with an anorectal malformation. Two or more such defects suggest the VACTERL association (vertebral, anorectal, cardiac, tracheo-oesophageal, renal and limb anomalies). Stop oral feeds, keep him nil by mouth with continuous suction of the upper pouch through a dedicated tube, nurse him to protect the airway, give intravenous fluids and transfer to a neonatal surgical centre. Look for the other components with an echocardiogram, renal ultrasound and spinal and limb examination and imaging.",
  },
  summary: {
    beginner:
      "A congenital abnormality is a difference in how the body formed before birth. Some come from a change in the baby's genes or chromosomes, some from something the mother was exposed to in early pregnancy, and many from a mix of genes and environment. Many are found on pregnancy scans or at the newborn check. Some need urgent treatment in the first hours of life; others need planning and family support.",
    student:
      "Structural anomalies arise mostly during organogenesis (roughly weeks 3 to 8 after conception). Mechanisms: chromosomal (aneuploidy such as trisomies 21, 18 and 13; microdeletions such as 22q11.2), single-gene, teratogenic (alcohol, valproate and other anti-seizure medicines, isotretinoin, poorly controlled maternal diabetes, congenital infection), multifactorial (neural tube defects, cleft lip and palate, many congenital heart defects) and mechanical deformation (oligohydramnios, breech). Classify as malformation, deformation, disruption or dysplasia, and as isolated, a sequence or a syndrome. Detection relies on the antenatal screening programme and the newborn physical examination. Emergencies include airway and feeding obstruction, duct-dependent heart disease and open neural tube defects.",
    advanced:
      "One primary defect can cascade into a sequence (for example, oligohydramnios from renal agenesis causing pulmonary hypoplasia and limb deformities). Associations such as VACTERL are non-random clusters without a single known cause. Chromosomal microarray and exome or genome sequencing have increased the proportion of anomalies with a genetic diagnosis, but many isolated anomalies remain unexplained.",
  },
  normal: {
    beginner: "In the first weeks of pregnancy, a tiny group of cells folds, grows and shapes every organ in a precise order.",
    student:
      "After implantation, gastrulation forms three germ layers; neural tube closure, heart looping and septation, limb bud growth and facial process fusion follow in the embryonic period. Each process depends on correctly dosed genes, signalling pathways and a stable environment.",
    advanced: "Because organs form in a timed sequence, the timing of an insult largely decides which organs are affected; exposures before organogenesis tend to cause loss of the pregnancy or no effect, and later exposures affect growth and function more than structure.",
  },
  keyPoints: [
    "Mechanisms: chromosomal or single-gene, teratogenic, multifactorial and mechanical.",
    "One anomaly prompts a search for others: think sequences, syndromes and associations such as VACTERL.",
    "Emergencies at birth: airway, feeding obstruction, duct-dependent heart disease, open neural tube defect, abdominal wall defects.",
    "Antenatal screening and the newborn physical examination detect many anomalies; neither finds all.",
    "Prevention: folic acid before conception and in early pregnancy, review of teratogenic medicines, and good diabetes control.",
  ],
  mechanism: [
    {
      id: "embryo",
      kind: "trigger",
      label: "Organs form in a timed sequence during the embryonic period",
      why: {
        beginner: "Each organ forms at a set time early in pregnancy, so something going wrong then can change its shape.",
        student: "Organogenesis is most vulnerable roughly in weeks 3 to 8 after conception; the gene programme, signalling and environment must all be right for normal structure.",
      },
      claims: ["GEP-CON-010"],
    },
    {
      id: "genetic",
      kind: "process",
      label: "Chromosomal or single-gene changes alter the developmental programme",
      from: [{ id: "embryo", verb: "is disturbed when", type: "causes" }],
      why: {
        beginner: "Extra, missing or altered genetic material changes the instructions for building organs.",
        student: "Aneuploidy (trisomies 21, 18, 13; monosomy X), microdeletions (22q11.2) and single-gene variants cause patterns of anomalies, often multiple, often with dysmorphic features and later developmental effects.",
      },
      claims: ["GEP-CON-010"],
    },
    {
      id: "terato",
      kind: "process",
      label: "Teratogens damage developing tissues (medicines, alcohol, diabetes, infection)",
      from: [{ id: "embryo", verb: "is disturbed when", type: "causes" }],
      predict: "Why does the same medicine cause different anomalies depending on when in pregnancy it was taken?",
      why: {
        beginner: "Some medicines, alcohol, high blood sugar and certain infections can harm the baby's forming organs.",
        student: "Valproate (neural tube defects and other anomalies, with later developmental effects), isotretinoin, warfarin, alcohol (fetal alcohol spectrum disorder), poorly controlled pre-existing diabetes (cardiac, neural tube and caudal anomalies), and congenital rubella, cytomegalovirus and Zika infection.",
      },
      claims: ["GEP-CON-010"],
    },
    {
      id: "multi",
      kind: "process",
      label: "Many genes plus environment tip development past a threshold (multifactorial)",
      from: [{ id: "embryo", verb: "is disturbed when", type: "causes" }],
      why: {
        beginner: "Often there is no single cause: several small genetic and environmental effects add up.",
        student: "Neural tube defects, cleft lip and palate, pyloric stenosis, developmental dysplasia of the hip and many congenital heart defects follow a liability-threshold model; folate deficiency adds to neural tube defect risk.",
      },
      claims: ["GEP-CON-010"],
    },
    {
      id: "mech",
      kind: "process",
      label: "Mechanical constraint deforms normally formed parts (deformation)",
      from: [{ id: "embryo", verb: "is altered later when", type: "causes" }],
      why: {
        beginner: "Being squashed in the womb, for example with too little fluid, can bend feet, hips or the face.",
        student: "Oligohydramnios, breech position and uterine anomalies cause positional talipes, hip instability and facial asymmetry; severe oligohydramnios from absent fetal urine output also causes pulmonary hypoplasia.",
      },
      claims: ["GEP-CON-010"],
    },
    {
      id: "found",
      kind: "sign",
      label: "Visible or examined anomaly at the newborn check",
      from: [
        { id: "genetic", verb: "is seen as", type: "causes" },
        { id: "multi", verb: "is seen as", type: "causes" },
        { id: "mech", verb: "is seen as", type: "causes" },
      ],
      why: {
        beginner: "Doctors and midwives check the whole baby from head to toe after birth.",
        student: "The newborn physical examination screens eyes (red reflex), heart, hips and testes, and a head-to-toe check finds clefts, spinal lesions, limb and genital anomalies, an imperforate anus and dysmorphic features.",
      },
      claims: ["GEP-CON-020"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Anomaly scan, echocardiogram and genetic testing define the pattern",
      from: [
        { id: "genetic", verb: "is confirmed by", type: "reveals" },
        { id: "found", verb: "is defined by", type: "reveals" },
      ],
      why: {
        beginner: "Scans look for other hidden differences and a blood test can look at the baby's genes.",
        student: "Antenatal ultrasound screening and fetal medicine assessment; postnatally echocardiography, renal and cranial ultrasound, skeletal radiographs; genetic testing by rapid aneuploidy testing, chromosomal microarray or exome or genome sequencing through clinical genetics.",
      },
      claims: ["GEP-CON-020"],
    },
    {
      id: "emerg",
      kind: "complication",
      label: "Airway, feeding or circulatory compromise in the first days",
      from: [
        { id: "found", verb: "can come with", type: "risk" },
        { id: "terato", verb: "can cause", type: "risk" },
      ],
      why: "Oesophageal atresia risks aspiration; bowel atresia, malrotation and Hirschsprung disease cause bilious vomiting or obstruction; duct-dependent heart lesions cause collapse or cyanosis as the arterial duct closes; congenital diaphragmatic hernia causes respiratory failure; open neural tube and abdominal wall defects risk infection and fluid and heat loss.",
      claims: ["GEP-CON-010"],
    },
  ],
  mindMap: [
    { label: "Chromosomal and genetic", items: ["Trisomy 21, 18, 13", "Turner syndrome", "22q11.2 deletion", "Single-gene syndromes"] },
    { label: "Teratogenic", items: ["Valproate and other anti-seizure medicines", "Isotretinoin", "Warfarin", "Alcohol", "Maternal diabetes", "Rubella, cytomegalovirus, Zika"] },
    { label: "Multifactorial", items: ["Neural tube defects", "Cleft lip and palate", "Congenital heart disease", "Pyloric stenosis", "Developmental dysplasia of the hip"] },
    { label: "Mechanical and disruptive", items: ["Positional talipes", "Oligohydramnios sequence", "Amniotic band disruption"] },
    { label: "Emergencies", items: ["Oesophageal atresia", "Bowel atresia or malrotation", "Duct-dependent heart disease", "Diaphragmatic hernia", "Open neural tube defect", "Gastroschisis"] },
    { label: "Key tests", items: ["Antenatal anomaly scan", "Newborn physical examination", "Pulse oximetry and echocardiogram", "Renal and spinal ultrasound", "Chromosomal microarray or genome sequencing"] },
  ],
  presentation: {
    symptoms: [
      { text: "Antenatal scan findings, polyhydramnios or oligohydramnios, and screening results", node: "tests", presents: ["normal-pregnancy-and-antenatal-care"] },
      { text: "Maternal medicines (especially anti-seizure medicines), alcohol, diabetes, infections and folic acid use", node: "terato" },
      { text: "Family history of anomalies, consanguinity, previous affected pregnancies or miscarriages", node: "genetic", presents: ["family-history-of-possible-genetic-disorder"] },
      { text: "Choking, drooling or cyanosis with feeds; bilious vomiting; failure to pass meconium", node: "emerg", presents: ["infant-feeding-problems", "vomiting", "cyanosis"] },
    ],
    signs: [
      { text: "Cleft lip or palate, spinal lesion, limb or digit anomaly, abnormal genitalia, imperforate anus", node: "found", presents: ["musculoskeletal-deformities"] },
      { text: "Several minor anomalies or unusual facial features", node: "genetic", presents: ["dysmorphic-child"] },
      { text: "Murmur, cyanosis, weak femoral pulses or low pre- and post-ductal saturations", node: "emerg", presents: ["heart-murmurs"] },
      { text: "Absent red reflex, unstable hip or undescended testes", node: "found", presents: ["loss-of-red-reflex"] },
      { text: "Positional talipes that corrects passively", node: "mech" },
    ],
    labs: [
      { text: "Echocardiogram showing a structural heart defect", node: "tests", claims: ["GEP-CON-020"] },
      { text: "Aneuploidy, microdeletion or a pathogenic variant on genetic testing", node: "tests", claims: ["GEP-CON-020"] },
      { text: "Radiograph with a coiled feeding tube; or a double bubble sign in duodenal atresia", node: "emerg" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full newborn examination with ABC assessment, pulse oximetry and a search for further anomalies",
        shows: {
          beginner: "Checks the baby is breathing and feeding safely and looks for other differences.",
          student: "One anomaly prompts a systematic search, because multiple anomalies change the likely cause, the prognosis and the tests.",
        },
        node: "found",
        claims: ["GEP-CON-020"],
      },
      { test: "Targeted bedside tests: passing a feeding tube, abdominal and chest radiograph, blood glucose", shows: "Oesophageal atresia, bowel obstruction, diaphragmatic hernia.", node: "emerg", claims: ["GEP-CON-020"] },
    ],
    confirmatory: [
      { test: "Echocardiogram, renal ultrasound, cranial and spinal ultrasound, skeletal radiographs as indicated", shows: "Associated cardiac, renal, neural and skeletal anomalies.", node: "tests", claims: ["GEP-CON-020"] },
    ],
    definitive: [
      { test: "Genetic testing through clinical genetics (rapid aneuploidy testing, chromosomal microarray, exome or genome sequencing)", shows: "A genetic diagnosis that informs prognosis, management and recurrence risk.", node: "tests", claims: ["GEP-CON-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stabilise airway, breathing and circulation; keep nil by mouth with upper pouch or gastric decompression if obstruction or atresia is suspected; cover open defects to reduce fluid and heat loss; involve the neonatal team", claims: ["GEP-CON-020"] },
      { action: "Suspected duct-dependent heart disease: urgent neonatal and cardiology advice; a prostaglandin infusion keeps the arterial duct open", claims: ["GEP-CON-020"] },
    ],
    firstLine: [
      { action: "Transfer to a neonatal surgical or cardiac centre for anomalies needing early surgery; plan feeding support for clefts", claims: ["GEP-CON-020"] },
    ],
    definitive: [
      { action: "Specialist surgical repair where needed, multidisciplinary follow-up (paediatrics, surgery, therapies) and early developmental support", claims: ["GEP-CON-020"] },
      { action: "Clinical genetics referral for multiple anomalies or a suspected syndrome: diagnosis, recurrence risk and options in future pregnancies", claims: ["GEP-CON-001", "GEP-CON-020"] },
    ],
    escalation: [
      { action: "Prevention and counselling for future pregnancies: folic acid before conception (higher dose for those at higher risk), review of teratogenic medicines, preconception diabetes care; sensitive communication and support for parents", claims: ["GEP-CON-020"] },
    ],
  },
  reasoning: [
    { answer: "Organs form in a precise, timed sequence in the embryonic period under genetic control and environmental influence." },
    { answer: "Chromosomal or single-gene changes, teratogens, multifactorial liability or mechanical constraint disturb that sequence." },
    { answer: "Structural defects can impair breathing, feeding, circulation or later development, and multiple anomalies often share a cause." },
    { answer: "Through antenatal screening, the newborn physical examination, or later as feeding problems, cyanosis, murmurs, developmental delay or dysmorphism." },
    { answer: "Common: congenital heart defects, cleft lip and palate, talipes, hip dysplasia, hypospadias, trisomy 21. Dangerous in the first days: oesophageal or bowel atresia, malrotation, duct-dependent heart disease, diaphragmatic hernia, open neural tube defect." },
    { answer: "Choking or cyanosis with feeds, bilious vomiting, respiratory distress, low or discrepant oxygen saturations, collapse, an open defect, failure to pass meconium." },
    { answer: "Stabilise and protect the baby, define the full pattern of anomalies, involve specialists early, seek a genetic diagnosis, and support the family." },
    { answer: "Multiple anomalies, a genetic diagnosis, the severity of the main defect and the family's wishes change the plan and recurrence counselling." },
  ],
  twist: {
    change: "The baby instead looks well at birth but becomes grey, breathless and floppy on day 3, with weak femoral pulses.",
    consequence: "Duct-dependent systemic circulation (for example coarctation or a hypoplastic left heart) is likely as the arterial duct closes. Resuscitate, seek urgent neonatal and cardiology advice, start a prostaglandin infusion to reopen the duct, and arrange echocardiography and transfer.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why exposure to a teratogen in weeks 3 to 8 after conception is more likely to cause a structural anomaly than the same exposure late in pregnancy.",
      prompt: "What is happening to the organs during those weeks?",
      keyPoints: ["Embryonic period is organogenesis", "Cells proliferate, migrate and fold in a timed sequence", "Disruption alters structure permanently", "Earlier: all-or-none effect", "Later: growth and function affected rather than structure"],
      model: "Weeks 3 to 8 are the embryonic period, when the neural tube, heart, limbs and face form through timed proliferation, migration and fusion. A teratogen that disrupts these steps leaves a permanent structural defect in the organs forming at that moment. Before this, damage tends to be all or none; later, organs are already formed and exposures mainly affect growth and function.",
      rule: "Timing decides the target.",
    },
    q2: {
      kind: "recognition",
      stem: "A term baby is pink at birth but at 48 hours is breathless and grey with an oxygen saturation of 80% in the right hand and lower in the foot. Femoral pulses are hard to feel.",
      prompt: "What dangerous congenital problem is most likely?",
      keyPoints: ["Well at birth", "Deterioration at 1 to 3 days", "Weak femorals", "Duct-dependent systemic circulation", "Prostaglandin to reopen the duct"],
      model: "Duct-dependent congenital heart disease presenting as the arterial duct closes. Start resuscitation, seek urgent neonatal and cardiology advice, and give prostaglandin to keep the duct open pending echocardiography.",
      answerLabel: "Duct-dependent congenital heart disease",
      rule: "Collapse at day 2 to 3 with weak femorals: think the duct.",
    },
    q3: {
      kind: "discrimination",
      stem: "A newborn has a foot turned inward and downward that can be gently moved fully into a normal position. Pregnancy was complicated by breech presentation and reduced liquor. There are no other findings.",
      lead: "Which mechanism best explains the finding?",
      options: [
        { text: "Deformation from intrauterine constraint", why: "Correct. A normally formed foot moulded by pressure; it corrects passively." },
        { text: "Malformation from abnormal limb bud development", why: "Structural talipes is rigid and does not correct passively.", errorType: "discrimination" },
        { text: "Teratogenic exposure", why: "No exposure, and the foot is structurally normal.", errorType: "reading" },
        { text: "Chromosomal aneuploidy", why: "An isolated, correctable positional deformity does not suggest aneuploidy.", errorType: "threshold" },
        { text: "Disruption by amniotic bands", why: "Bands cause constriction rings or amputations.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Positional talipes is a deformation and corrects; rigid talipes is a malformation needing orthopaedic treatment.",
      rule: "Corrects by hand: squashed, not misformed.",
    },
    q4: {
      kind: "investigation",
      stem: "A newborn with an imperforate anus is found also to have a missing thumb on one hand.",
      lead: "Which investigation is most important next to look for associated anomalies?",
      options: [
        { text: "Echocardiogram, with renal and spinal ultrasound", why: "Correct. Two VACTERL features: look for cardiac, renal and vertebral anomalies." },
        { text: "Thyroid function tests", why: "Not related to this pattern.", errorType: "knowledge" },
        { text: "Cranial MRI", why: "Not the priority for this association.", errorType: "application" },
        { text: "Hearing test", why: "Routine newborn screening, but not the key investigation here.", errorType: "sequencing" },
        { text: "No further tests until the anus is repaired", why: "Associated cardiac and renal anomalies affect anaesthesia and surgery.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "One anomaly prompts a search; two features of VACTERL make cardiac, renal and spinal imaging essential before surgery.",
      rule: "Two VACTERL features: look for the rest.",
    },
    q5: {
      kind: "management",
      stem: "A newborn drools frothy saliva and chokes at the first feed. A feeding tube will not pass beyond the upper chest.",
      lead: "What is the most appropriate immediate step?",
      options: [
        { text: "Stop feeds, keep nil by mouth with continuous suction of the upper pouch, and arrange neonatal surgical transfer", why: "Correct. Prevents aspiration while awaiting repair." },
        { text: "Try smaller, more frequent feeds", why: "Feeding will be aspirated.", errorType: "mechanism" },
        { text: "Thicken feeds and sit upright", why: "Treats reflux, not atresia.", errorType: "discrimination" },
        { text: "Barium swallow before any other step", why: "Risks aspiration; a radiograph with the tube in place is enough.", errorType: "sequencing" },
        { text: "Discharge with follow-up", why: "This is a surgical emergency.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Suspected oesophageal atresia: protect the airway, decompress the pouch and transfer for surgery.",
      rule: "Frothy and choking: nothing by mouth, suction the pouch.",
      safetyCritical: true,
    },
  },
  levels: {
    "Organs form in a timed sequence during the embryonic period": { beginner: "Organs form early in pregnancy" },
    "Chromosomal or single-gene changes alter the developmental programme": { beginner: "Changed genetic instructions" },
    "Teratogens damage developing tissues (medicines, alcohol, diabetes, infection)": { beginner: "Harmful exposures in pregnancy" },
    "Many genes plus environment tip development past a threshold (multifactorial)": { beginner: "Genes and environment together" },
    "Mechanical constraint deforms normally formed parts (deformation)": { beginner: "Squashed in the womb" },
    "Visible or examined anomaly at the newborn check": { beginner: "Found at the baby check" },
    "Anomaly scan, echocardiogram and genetic testing define the pattern": { beginner: "Scans and gene tests" },
    "Airway, feeding or circulatory compromise in the first days": { beginner: "Breathing, feeding or heart emergency" },
  },
  enquiry: {
    opening: "Many babies with a single structural anomaly have no identifiable cause, even after extensive genetic testing.",
    questions: [
      {
        question: "Why do most isolated congenital anomalies still have no known cause?",
        status: "unknown",
        answer: {
          beginner: "Many small genetic and environmental effects probably add up, and we cannot yet measure them all.",
          student: "Multifactorial anomalies reflect many genetic variants of small effect, environmental exposures that are hard to measure, and chance events in development. Genome sequencing finds a cause more often in multiple anomalies than in isolated ones.",
          advanced: "Mosaic variants confined to some tissues, non-coding regulatory variants, epigenetic effects and gene-environment interactions are all candidates; separating them requires very large cohorts with good exposure data, which are only beginning to exist.",
        },
        discriminate: "Does sequencing of affected tissue rather than blood increase the diagnostic yield in isolated anomalies?",
        limits: "Affected tissue is rarely available, and many variants found are of uncertain significance.",
        claims: ["GEP-CON-010"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "GEP-CON-010", text: "Timing of organogenesis in the embryonic period; chromosomal, single-gene, teratogenic, multifactorial and mechanical mechanisms of congenital anomalies; malformation, deformation, disruption, sequence, syndrome and association including VACTERL; specific teratogens and their effects; neonatal emergencies from structural anomalies including oesophageal atresia and duct-dependent heart disease; reasons many anomalies are unexplained. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GEP-CON-001", text: "NICE NG127: refer urgently to paediatric services children with dysmorphic features and developmental delay.", source: "nice-ng127", locator: "Recommendation 1.22.1", review: "unreviewed" },
    { id: "GEP-CON-020", text: "Newborn physical examination and search for further anomalies; pulse oximetry; feeding tube, radiographs and glucose; echocardiogram, renal, cranial and spinal ultrasound; genetic testing through clinical genetics; airway stabilisation, nil by mouth and pouch suction, covering open defects; prostaglandin for duct-dependent heart disease; transfer to specialist centres; multidisciplinary follow-up; genetics referral and recurrence counselling; folic acid, medicine review and diabetes control before conception. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
