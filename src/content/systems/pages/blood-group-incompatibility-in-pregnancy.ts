import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Blood group incompatibility in pregnancy: rhesus D alloimmunisation, other red cell antibodies and ABO
 * incompatibility. Teaching draft, not clinically reviewed. Written from general UK teaching; prophylaxis and
 * management not yet checked against NICE, BSH or RCOG guidance.
 */
export const bloodGroupIncompatibilityInPregnancy: TopicPage = {
  slug: "blood-group-incompatibility-in-pregnancy",
  vignette: {
    text:
      "A 29-year-old woman is 30 weeks into her second pregnancy. Her blood group is O RhD negative. Her first baby was born abroad after a difficult delivery and she does not recall any injections afterwards. Her antibody screen at booking was positive and the level has risen. A Doppler scan now shows unusually fast blood flow in the baby's middle cerebral artery.",
    question: "Why was her first baby well, yet this baby is at risk?",
    reveal:
      "Rhesus D alloimmunisation. At the first birth, RhD positive fetal red cells entered her circulation and she made anti-D antibodies with immune memory. In this pregnancy her IgG anti-D crosses the placenta and destroys the baby's RhD positive red cells. The fast cerebral blood flow is a sign of fetal anaemia. She needs fetal medicine care, with intrauterine transfusion or early delivery if the anaemia is severe.",
  },
  summary: {
    beginner:
      "A baby can inherit a blood group from its father that its mother does not have. If some of the baby's blood leaks into the mother, her immune system may learn to attack that blood group. In a later pregnancy her antibodies can cross to the baby and break down its red blood cells, causing anaemia and jaundice. An injection called anti-D, given to mothers who are rhesus negative, stops this from starting.",
    student:
      "Haemolytic disease of the fetus and newborn (HDFN) occurs when maternal immunoglobulin G (IgG) red cell antibodies cross the placenta and destroy fetal red cells. The classic cause is anti-D in a rhesus D (RhD) negative mother carrying an RhD positive fetus, sensitised by an earlier fetomaternal haemorrhage; anti-c and anti-Kell are the other important antibodies. ABO incompatibility (group O mother, group A or B baby) is common, can affect a first pregnancy and is usually mild. Prevention: blood group and antibody screen at booking and at 28 weeks; routine antenatal anti-D prophylaxis in the third trimester for non-sensitised RhD negative women; anti-D within 72 hours of any potentially sensitising event and after the birth of an RhD positive baby, with a Kleihauer test to check the dose. Once sensitised, anti-D is of no use: monitor antibody levels and the fetal middle cerebral artery (MCA) Doppler, and treat severe anaemia with intrauterine transfusion.",
    advanced:
      "Anti-D immunoglobulin clears or masks fetal D-positive cells before a primary response is mounted; the exact mechanism of antibody-mediated immune suppression is not fully worked out. Anti-Kell also suppresses erythroid progenitors, so anaemia can be severe with little bilirubin and antibody titres predict severity poorly. Cell-free fetal DNA in maternal plasma allows fetal RhD genotyping so that women carrying an RhD negative fetus can avoid anti-D. In utero the placenta clears bilirubin, so the fetal problem is anaemia and the neonatal problem is jaundice.",
  },
  normal: {
    beginner: "The mother's blood and the baby's blood run side by side in the placenta but do not normally mix. Protective antibodies of one type (IgG) are passed across to the baby on purpose.",
    student:
      "Maternal and fetal circulations are separated by the trophoblast. IgG is actively transported to the fetus through the neonatal Fc receptor, mostly in the third trimester; IgM does not cross. Small fetomaternal bleeds are common, especially at birth.",
    advanced: "The D antigen is a protein expressed only on red cells from early gestation; RhD negative people usually have a deletion of the RHD gene, so the whole protein is foreign to them.",
  },
  keyPoints: [
    "RhD negative mother, RhD positive fetus, fetomaternal bleed: risk of making anti-D.",
    "The first pregnancy sensitises; later RhD positive pregnancies are affected.",
    "Anti-D immunoglobulin prevents sensitisation and is pointless once the mother has immune anti-D.",
    "Give anti-D within 72 hours of a sensitising event; Kleihauer test after 20 weeks to check the dose.",
    "Fetal anaemia is detected by a raised MCA peak systolic velocity on Doppler.",
  ],
  mechanism: [
    {
      id: "mismatch",
      kind: "trigger",
      label: "RhD negative mother carries an RhD positive fetus",
      why: {
        beginner: "The baby has inherited a blood group marker from its father that the mother lacks.",
        student: "About 15 per cent of people of European ancestry are RhD negative (less in other populations). The same logic applies to c, Kell and other antigens the mother lacks.",
      },
      claims: ["OB-RHD-010"],
    },
    {
      id: "fmh",
      kind: "process",
      label: "Fetomaternal haemorrhage at a sensitising event",
      from: [{ id: "mismatch", verb: "matters when there is", type: "causes" }],
      why: {
        beginner: "Some of the baby's blood leaks into the mother, most often at birth.",
        student: "Birth, miscarriage with evacuation, termination, ectopic pregnancy, antepartum haemorrhage, abdominal trauma, external cephalic version, amniocentesis and chorionic villus sampling, intrauterine death. Many are silent.",
      },
      claims: ["OB-RHD-010"],
    },
    {
      id: "sensitise",
      kind: "process",
      label: "Mother makes anti-D: IgM first, then IgG with memory",
      from: [{ id: "fmh", verb: "exposes her immune system, so", type: "causes" }],
      predict: "The first response is slow and mostly IgM. Why does that usually spare the first baby?",
      why: {
        beginner: "Her immune system learns to recognise the baby's blood group and remembers it.",
        student: "The primary response is slow and IgM cannot cross the placenta, and the bleed is usually at delivery, so the first baby escapes. Memory B cells then give a fast, high-titre IgG response on re-exposure.",
      },
      claims: ["OB-RHD-010"],
    },
    {
      id: "screen",
      kind: "lab",
      label: "Positive maternal antibody screen (indirect antiglobulin test)",
      from: [{ id: "sensitise", verb: "is detected by", type: "reveals" }],
      why: "Free antibody in maternal plasma coats test red cells. The level is then quantified and followed through pregnancy.",
      claims: ["OB-RHD-010"],
    },
    {
      id: "haemolysis",
      kind: "process",
      label: "Maternal IgG crosses the placenta and destroys fetal red cells",
      from: [{ id: "sensitise", verb: "in the next RhD positive pregnancy means", type: "causes" }],
      why: {
        beginner: "In the next pregnancy the mother's antibodies pass to the baby and stick to its red cells, which are then removed.",
        student: "Antibody-coated red cells are cleared by macrophages in the fetal spleen (extravascular haemolysis). The neonate's direct antiglobulin test is positive.",
      },
      claims: ["OB-RHD-010"],
    },
    {
      id: "anaemia",
      kind: "lab",
      label: "Fetal anaemia: raised MCA peak systolic velocity",
      from: [{ id: "haemolysis", verb: "causes anaemia, shown by", type: "reveals" }],
      why: {
        beginner: "Thin blood flows faster, and a scan can measure that in an artery in the baby's brain.",
        student: "Anaemic blood is less viscous and cardiac output rises, so velocity in the middle cerebral artery increases. Extramedullary haemopoiesis enlarges the liver and spleen.",
      },
      claims: ["OB-RHD-010"],
    },
    {
      id: "hydrops",
      kind: "complication",
      label: "Hydrops fetalis and intrauterine death",
      from: [{ id: "anaemia", verb: "if severe leads to", type: "risk" }],
      why: {
        beginner: "A very anaemic baby's heart struggles and fluid collects in its body.",
        student: "High-output cardiac failure, with low albumin from a liver given over to blood production, causes ascites, effusions and skin oedema; polyhydramnios may be seen.",
      },
      claims: ["OB-RHD-010"],
    },
    {
      id: "jaundice",
      kind: "sign",
      label: "Jaundice in the first 24 hours of life, pallor",
      from: [{ id: "haemolysis", verb: "after birth appears as", type: "causes" }],
      why: {
        beginner: "Before birth the placenta clears the yellow pigment. After birth the baby's own liver cannot keep up.",
        student: "Unconjugated bilirubin was cleared by the placenta in utero; after birth the immature liver is overwhelmed. Jaundice within 24 hours is always pathological.",
      },
      claims: ["OB-RHD-010"],
    },
    {
      id: "kernicterus",
      kind: "complication",
      label: "Bilirubin encephalopathy (kernicterus)",
      from: [{ id: "jaundice", verb: "if untreated risks", type: "risk" }],
      why: "Free unconjugated bilirubin crosses the blood-brain barrier and damages the basal ganglia and auditory pathways.",
      claims: ["OB-RHD-010"],
    },
  ],
  mindMap: [
    { label: "Antibodies that matter", items: ["Anti-D", "Anti-c", "Anti-Kell", "ABO (anti-A, anti-B IgG in group O mothers)"] },
    { label: "Sensitising events", items: ["Birth", "Antepartum haemorrhage", "Abdominal trauma", "External cephalic version", "Amniocentesis", "Ectopic pregnancy", "Termination", "Surgical management of miscarriage", "Intrauterine death"] },
    { label: "Prevention", items: ["Booking group and antibody screen", "Repeat screen at 28 weeks", "Routine antenatal anti-D", "Anti-D within 72 hours of an event", "Kleihauer test", "Fetal RhD genotyping from maternal blood"] },
    { label: "Sensitised pregnancy", items: ["Antibody quantification", "Paternal or fetal genotype", "MCA Doppler", "Intrauterine transfusion", "Timed delivery"] },
    { label: "Newborn", items: ["Cord blood group and direct antiglobulin test", "Bilirubin and haemoglobin", "Phototherapy", "Exchange transfusion", "Intravenous immunoglobulin", "Late anaemia"] },
  ],
  presentation: {
    symptoms: [
      { text: "Mother has no symptoms; the problem is found on screening", node: "screen" },
      { text: "Reduced fetal movements with severe fetal anaemia", node: "hydrops", presents: ["reduced-change-in-foetal-movements"] },
      { text: "History of a bleed, trauma or procedure in an RhD negative woman", node: "fmh", presents: ["bleeding-antepartum"] },
    ],
    signs: [
      { text: "Newborn jaundice within 24 hours of birth", node: "jaundice", presents: ["jaundice"] },
      { text: "Newborn pallor, enlarged liver and spleen", node: "anaemia", presents: ["pallor-of-the-skin-and-conjunctiva"] },
      { text: "Ultrasound: fetal ascites, effusions, skin oedema, polyhydramnios", node: "hydrops" },
    ],
    labs: [
      { text: "Maternal antibody screen positive, with rising antibody level", node: "screen" },
      { text: "Raised MCA peak systolic velocity on fetal Doppler", node: "anaemia" },
      { text: "Neonate: positive direct antiglobulin test, low haemoglobin, raised reticulocytes and unconjugated bilirubin", node: "haemolysis" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Maternal ABO and RhD group with red cell antibody screen at booking, repeated at 28 weeks",
        shows: {
          beginner: "Whether the mother is rhesus negative and whether she already carries antibodies against other blood groups.",
          student: "Identifies RhD negative women who need prophylaxis and any woman with a clinically significant alloantibody. The 28-week sample is taken before routine anti-D is given.",
        },
        node: "screen",
        claims: ["OB-RHD-001"],
      },
      { test: "Kleihauer test after a sensitising event from 20 weeks and after birth", shows: "Estimates the volume of fetal red cells in maternal blood so that enough anti-D is given.", node: "fmh", claims: ["OB-RHD-020"] },
    ],
    confirmatory: [
      { test: "Antibody identification and quantification; fetal genotype from cell-free fetal DNA in maternal blood (or paternal phenotype)", shows: "Which antibody, how much, and whether this fetus carries the antigen at all.", node: "sensitise", claims: ["OB-RHD-020"] },
      { test: "Serial fetal MCA Doppler in a fetal medicine unit", shows: "Non-invasive detection of moderate to severe fetal anaemia.", node: "anaemia", claims: ["OB-RHD-020"] },
    ],
    definitive: [
      { test: "Fetal blood sampling (with transfusion ready); after birth, cord blood for group, direct antiglobulin test, haemoglobin and bilirubin", shows: "Confirms antibody-coated red cells and the degree of anaemia and haemolysis.", node: "haemolysis", claims: ["OB-RHD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "After a potentially sensitising event in a non-sensitised RhD negative woman: anti-D immunoglobulin as soon as possible and within 72 hours, with a Kleihauer test from 20 weeks and more anti-D if the bleed is large", claims: ["OB-RHD-001", "OB-RHD-020"] },
    ],
    firstLine: [
      { action: "Routine antenatal anti-D prophylaxis in the third trimester for non-sensitised RhD negative women (not needed if fetal genotyping shows an RhD negative fetus)", claims: ["OB-RHD-001", "OB-RHD-020"] },
      { action: "After birth: test cord blood; if the baby is RhD positive give the mother anti-D within 72 hours", claims: ["OB-RHD-020"] },
    ],
    definitive: [
      { action: "Sensitised pregnancy: refer to fetal medicine; follow antibody levels and MCA Doppler; intrauterine red cell transfusion for severe anaemia before the fetus is mature enough to deliver; planned delivery with the neonatal team present", claims: ["OB-RHD-020"] },
      { action: "Affected newborn: early bilirubin measurement plotted on a treatment threshold chart, intensive phototherapy, and follow-up for late anaemia", claims: ["OB-RHD-020"] },
    ],
    escalation: [
      { action: "Bilirubin rising rapidly or at exchange level, or severe anaemia: exchange transfusion in a neonatal unit; intravenous immunoglobulin may be used alongside intensive phototherapy", claims: ["OB-RHD-020"] },
    ],
  },
  reasoning: [
    { answer: "Maternal and fetal blood stay separate; maternal IgG is deliberately transported to the fetus, and the mother tolerates red cell antigens she shares with the fetus." },
    { answer: "Fetal red cells carrying an antigen the mother lacks enter her blood and she makes IgG against it." },
    { answer: "In a later antigen-positive pregnancy the IgG crosses the placenta and haemolyses fetal red cells: anaemia before birth, jaundice after." },
    { answer: "Silently in the mother, on an antibody screen. In the fetus as a raised MCA velocity or hydrops; in the newborn as jaundice in the first 24 hours with pallor." },
    { answer: "Other causes of early neonatal jaundice (ABO incompatibility, glucose-6-phosphate dehydrogenase deficiency, hereditary spherocytosis, sepsis) and of hydrops (parvovirus B19, alpha thalassaemia major, cardiac and chromosomal causes)." },
    { answer: "Rising antibody levels, raised MCA velocity, hydrops, reduced fetal movements, jaundice within 24 hours and a rapidly rising bilirubin." },
    { answer: "Prevent sensitisation with anti-D whenever fetal cells may have crossed. If already sensitised, watch for anaemia, transfuse the fetus if needed, deliver at the right time and treat the newborn's bilirubin." },
    { answer: "Whether the mother is already sensitised, the fetal genotype, gestation, the size of the bleed on Kleihauer testing, and which antibody is involved (anti-Kell behaves differently)." },
  ],
  twist: {
    change: "The same RhD negative woman's antibody screen at 28 weeks already shows immune anti-D, not the low-level passive anti-D that follows an injection.",
    consequence: "Anti-D prophylaxis is no longer useful because she is already sensitised. Care shifts from prevention to surveillance: antibody quantification, fetal genotyping, MCA Doppler and fetal medicine referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why rhesus disease typically spares the first RhD positive baby but affects later ones.",
      prompt: "Think about timing, antibody class and memory.",
      keyPoints: ["Fetomaternal haemorrhage is largest at delivery", "Primary response is slow and mainly IgM", "IgM does not cross the placenta", "Memory gives rapid IgG in the next pregnancy", "IgG is transported across the placenta"],
      model: "The mother is usually exposed to fetal red cells at the first birth, too late to harm that baby, and her primary response is slow and mostly IgM, which cannot cross the placenta. Memory B cells persist, so a small exposure in the next RhD positive pregnancy triggers a rapid IgG response that crosses the placenta and haemolyses fetal red cells.",
      rule: "First pregnancy primes, the next one pays.",
    },
    q2: {
      kind: "recognition",
      stem: "A term baby born to a group O RhD positive mother in her first pregnancy is jaundiced at 18 hours. The baby is group A and the direct antiglobulin test is weakly positive. Haemoglobin is slightly low.",
      prompt: "What is the most likely explanation?",
      keyPoints: ["Jaundice under 24 hours is haemolytic until proven otherwise", "Mother group O, baby group A", "First pregnancy affected", "Mother is RhD positive, so not rhesus disease"],
      model: "ABO incompatibility. Group O mothers have naturally occurring IgG anti-A and anti-B that can cross the placenta, so a first baby can be affected. Disease is usually mild because A and B antigens are weakly expressed on fetal red cells and are present on many other tissues.",
      answerLabel: "ABO haemolytic disease",
      rule: "O mother, A or B baby, early jaundice: ABO.",
    },
    q3: {
      kind: "management",
      stem: "A non-sensitised RhD negative woman at 32 weeks falls down stairs onto her abdomen. She has no bleeding and the CTG is normal.",
      lead: "Which is the most appropriate action regarding rhesus prophylaxis?",
      options: [
        { text: "Give anti-D immunoglobulin within 72 hours and send a Kleihauer test", why: "Correct. Abdominal trauma is a sensitising event; the Kleihauer checks whether more is needed." },
        { text: "No action because she has had routine antenatal anti-D", why: "Routine prophylaxis does not cover a new sensitising event.", errorType: "application" },
        { text: "Send a Kleihauer test and give anti-D only if it is positive", why: "The test sizes the dose; it does not decide whether to give it.", errorType: "sequencing" },
        { text: "Wait and give anti-D after delivery", why: "Sensitisation may already have happened by then.", errorType: "sequencing" },
        { text: "Check the antibody screen in two weeks", why: "Detects sensitisation after the chance to prevent it has passed.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Give anti-D promptly after any potentially sensitising event; after 20 weeks add a Kleihauer test.",
      rule: "Event in an RhD negative woman: anti-D within 72 hours.",
    },
    q4: {
      kind: "investigation",
      stem: "A woman with known immune anti-D is 26 weeks pregnant with an RhD positive fetus. Her antibody level has risen sharply.",
      lead: "Which test best assesses whether the fetus is anaemic?",
      options: [
        { text: "Middle cerebral artery Doppler peak systolic velocity", why: "Correct. Non-invasive and sensitive for moderate to severe anaemia." },
        { text: "Kleihauer test", why: "Measures fetal cells in maternal blood, not fetal haemoglobin.", errorType: "knowledge" },
        { text: "Maternal direct antiglobulin test", why: "Tests antibody on the mother's own red cells.", errorType: "mechanism" },
        { text: "Umbilical artery Doppler", why: "Assesses placental resistance in growth restriction.", errorType: "discrimination" },
        { text: "Symphysis-fundal height", why: "Too crude; hydrops is a late finding.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Anaemic blood is thin and cardiac output high, so flow velocity rises in the middle cerebral artery.",
      rule: "Fetal anaemia: MCA Doppler.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which of the following is NOT helped by giving anti-D immunoglobulin?",
      lead: "Choose one.",
      options: [
        { text: "An RhD negative woman who already has immune anti-D", why: "Correct. She is already sensitised; prophylaxis cannot undo memory." },
        { text: "An RhD negative woman after amniocentesis", why: "A sensitising event; anti-D is indicated.", errorType: "knowledge" },
        { text: "An RhD negative woman after external cephalic version", why: "A sensitising event; anti-D is indicated.", errorType: "knowledge" },
        { text: "An RhD negative woman after delivering an RhD positive baby", why: "The most important time to give it.", errorType: "application" },
        { text: "An RhD negative woman after abdominal trauma at 30 weeks", why: "A sensitising event; anti-D is indicated.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Anti-D immunoglobulin prevents a primary response. It does nothing once the mother makes her own anti-D.",
      rule: "Prophylaxis prevents; it does not treat.",
    },
  },
  levels: {
    "RhD negative mother carries an RhD positive fetus": { beginner: "Baby has a blood group the mother lacks" },
    "Fetomaternal haemorrhage at a sensitising event": { beginner: "Some of the baby's blood leaks into the mother" },
    "Mother makes anti-D: IgM first, then IgG with memory": { beginner: "Mother's immune system learns to attack it" },
    "Positive maternal antibody screen (indirect antiglobulin test)": { beginner: "Blood test finds the antibodies" },
    "Maternal IgG crosses the placenta and destroys fetal red cells": { beginner: "Antibodies cross and break down the baby's red cells" },
    "Fetal anaemia: raised MCA peak systolic velocity": { beginner: "Scan shows the baby is anaemic" },
    "Hydrops fetalis and intrauterine death": { beginner: "Baby's heart strains and fluid builds up" },
    "Jaundice in the first 24 hours of life, pallor": { beginner: "Newborn turns yellow early and looks pale" },
    "Bilirubin encephalopathy (kernicterus)": { beginner: "Very high jaundice can damage the brain" },
  },
  enquiry: {
    opening: "Giving a woman the very antibody we are trying to stop her making prevents her from making it.",
    questions: [
      {
        question: "How does a small dose of anti-D stop the mother forming her own anti-D?",
        status: "debated",
        answer: {
          beginner: "The injected antibodies stick to any of the baby's red cells in the mother's blood so they are cleared away quietly before her immune system takes notice. Exactly how that prevents the immune response is still not fully understood.",
          student: "Passive anti-D coats fetal D-positive cells, which are removed by splenic macrophages before a primary response develops. The effectiveness of prophylaxis is established; the mechanism of antibody-mediated immune suppression is not.",
          advanced: "Proposed mechanisms include rapid clearance of antigen, masking of epitopes, inhibitory Fc receptor signalling on B cells and loss of the antigen from the red cell surface. None alone explains all observations, for example suppression at doses too low to coat every antigen site.",
        },
        discriminate: "If clearance alone were the explanation, antibodies that clear cells equally fast should suppress equally well; experimental work suggests this is not always so.",
        limits: "Much of the mechanistic evidence comes from animal models using antigens other than D.",
        claims: ["OB-RHD-010"],
      },
    ],
  },
  sources: [S.ng201, S.ukGuidance, S.textbook],
  claims: [
    { id: "OB-RHD-010", text: "Placental IgG transfer; fetomaternal haemorrhage and sensitising events; primary and secondary antibody responses; extravascular haemolysis of fetal red cells; fetal anaemia, hydrops and neonatal jaundice with kernicterus; ABO and Kell incompatibility; proposed mechanisms of anti-D prophylaxis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OB-RHD-001", text: "NICE NG201: offer a full blood count, blood group and rhesus D status at booking, a scan at 18+0 to 20+6 weeks that includes placental location, and at 28 weeks a repeat blood count, group and antibodies with routine anti-D prophylaxis for rhesus D-negative women not known to be sensitised (TA156). For unexplained vaginal bleeding after 13 weeks: offer anti-D to rhesus D-negative women at risk of isoimmunisation, refer to secondary care, assess whether to admit (considering the risk of abruption and preterm birth, the amount of bleeding and access to emergency care), offer ultrasound placental localisation if the site is unknown, consider corticosteroids if preterm birth within 48 hours is likely, and discuss the raised risk of preterm birth.", source: "nice-ng201", locator: "Recommendations 1.2.12 to 1.2.18 and 1.4.1 to 1.4.21", review: "unreviewed" },
    { id: "OB-RHD-020", text: "Group and antibody screen at booking and 28 weeks; routine antenatal anti-D prophylaxis; anti-D within 72 hours of a sensitising event and after birth of an RhD positive baby; Kleihauer testing from 20 weeks; cell-free fetal DNA genotyping; monitoring of sensitised pregnancies with antibody levels and MCA Doppler; intrauterine transfusion; neonatal phototherapy, exchange transfusion and immunoglobulin. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
