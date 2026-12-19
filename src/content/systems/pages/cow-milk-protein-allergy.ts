import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cow milk protein allergy in infancy (IgE-mediated and non-IgE-mediated). Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management are not yet checked against
 * NICE or other UK guidance.
 */
export const cowMilkProteinAllergy: TopicPage = {
  slug: "cow-milk-protein-allergy",
  vignette: {
    text:
      "A 4-month-old boy was breastfed until three weeks ago, when formula top-ups were started. Since then he has been unsettled after feeds, vomits several times a day and passes loose stools streaked with mucus and a little blood. His eczema has flared and he has dropped from the 50th to the 25th weight centile. He is alert, well hydrated and has never had hives or swelling. His older sister has asthma.",
    question: "Why did the symptoms begin when formula was introduced, and why are they slow and gut-centred rather than sudden?",
    reveal:
      "Non-IgE-mediated cow milk protein allergy. The formula delivered a large load of cow milk protein to an atopic infant whose gut immune system reacted to it instead of tolerating it. A T cell-driven inflammation of the gut lining develops over hours to days, giving vomiting, loose stools with mucus and blood, worse eczema and poor weight gain, without the hives and swelling of an immediate reaction. The test is a trial of strict cow milk exclusion (an extensively hydrolysed formula here) followed by planned reintroduction to confirm the diagnosis.",
  },
  summary: {
    beginner:
      "Some babies' immune systems treat the proteins in cow's milk as a threat. In some the reaction is fast: hives, swelling or vomiting within minutes of a feed. In others it is slow: tummy upset, loose or bloody stools, eczema and poor weight gain over days. Treatment is to remove cow's milk protein from the baby's diet with a special formula (or from the mother's diet if breastfeeding), with a dietitian's help, and to try it again later because most children grow out of it.",
    student:
      "Cow milk protein allergy (CMPA) is an immune reaction to casein or whey proteins, usually presenting in the first months of life, often when formula is introduced. Immunoglobulin E (IgE)-mediated disease causes urticaria, angioedema, vomiting, wheeze or anaphylaxis within minutes to two hours; it is supported by a skin-prick test or serum specific IgE. Non-IgE-mediated disease causes delayed symptoms (hours to days): vomiting and reflux, loose stools with blood or mucus, colic, eczema and faltering growth; it is diagnosed by an elimination diet for a few weeks followed by reintroduction. Management: breastfed infants continue breastfeeding with maternal cow milk exclusion (plus maternal calcium and vitamin D); formula-fed infants have an extensively hydrolysed formula (eHF), with an amino acid formula (AAF) for severe disease or failure of eHF. Reintroduce stepwise (the milk ladder) at home in mild non-IgE disease, under specialist supervision in IgE-mediated disease. Most children become tolerant in early childhood.",
    advanced:
      "The IgE and non-IgE split is a teaching simplification: mixed pictures occur (atopic eczema, eosinophilic oesophagitis), and food protein-induced enterocolitis syndrome (FPIES) is a non-IgE disease that nonetheless presents acutely, with profuse vomiting, pallor and floppiness a few hours after ingestion and can cause shock. Sensitisation (a positive test) is not allergy without a compatible history, and a negative IgE test does not exclude non-IgE disease. Heating and baking milk within a wheat matrix reduce allergenicity of conformational epitopes, which is why baked milk is tolerated first and forms the bottom of the milk ladder.",
  },
  normal: {
    beginner:
      "A baby's gut meets new food proteins every day. Normally the immune system in the gut wall learns that food is harmless and stays quiet.",
    student:
      "Oral tolerance: food antigens sampled by gut dendritic cells in a non-inflammatory setting induce regulatory T cells and IgA rather than effector responses. An intact mucosal barrier, the microbiome and breast milk factors support this.",
    advanced:
      "Tolerance is active and antigen-specific, shaped by the timing, dose and route of exposure. Exposure through inflamed skin tends to sensitise, whereas early oral exposure tends to tolerise (the dual allergen exposure hypothesis).",
  },
  keyPoints: [
    "Two patterns: IgE-mediated (minutes to two hours, hives, swelling, anaphylaxis) and non-IgE-mediated (hours to days, gut symptoms and eczema).",
    "Often appears when formula is introduced; can occur in exclusively breastfed babies through milk protein in breast milk.",
    "IgE-mediated: skin-prick test or specific IgE. Non-IgE: exclusion for a few weeks, then reintroduction.",
    "Breastfed: mother excludes cow's milk. Formula-fed: extensively hydrolysed formula; amino acid formula if severe or eHF fails.",
    "It is not lactose intolerance: the problem is protein and the immune system, not sugar and an enzyme.",
    "Most children outgrow it; reintroduce with the milk ladder, under specialist supervision if IgE-mediated.",
  ],
  mechanism: [
    {
      id: "exposure",
      kind: "trigger",
      label: "Cow milk protein exposure in a predisposed infant",
      why: {
        beginner: "Formula, weaning foods or traces in breast milk bring cow's milk protein to a baby who is prone to allergy.",
        student: "Casein and whey proteins (such as beta-lactoglobulin) reach the gut via formula, solids or breast milk. Risk is higher with personal or family atopy, especially early-onset eczema.",
      },
      claims: ["PAED-CMPA-010"],
    },
    {
      id: "tolerance",
      kind: "process",
      label: "Oral tolerance fails",
      from: [{ id: "exposure", verb: "meets an immune system that does not tolerate it, so", type: "causes" }],
      why: {
        beginner: "Instead of learning that milk is harmless, the immune system marks it as an enemy.",
        student: "Regulatory T cell responses are inadequate and a type 2 (Th2) or other effector response to milk protein develops.",
      },
      claims: ["PAED-CMPA-010"],
    },
    {
      id: "ige",
      kind: "process",
      label: "IgE sensitisation arms mast cells",
      from: [{ id: "tolerance", verb: "in some infants leads to", type: "causes" }],
      why: {
        beginner: "The body makes allergy antibodies that sit on alarm cells in the skin, gut and airways.",
        student: "Th2 cytokines drive B cell class switching to milk-specific IgE, which binds high-affinity receptors on mast cells and basophils.",
      },
      claims: ["PAED-CMPA-010"],
    },
    {
      id: "nonige",
      kind: "process",
      label: "T cell-mediated inflammation of the gut lining",
      from: [{ id: "tolerance", verb: "in other infants leads to", type: "causes" }],
      why: {
        beginner: "Other immune cells slowly inflame the gut lining each time milk arrives.",
        student: "A delayed, cell-mediated response causes mucosal inflammation (proctocolitis, enteropathy or enterocolitis) without IgE.",
      },
      claims: ["PAED-CMPA-010"],
    },
    {
      id: "immediate",
      kind: "symptom",
      label: "Immediate reaction: hives, swelling, vomiting, wheeze",
      from: [{ id: "ige", verb: "on re-exposure triggers", type: "causes" }],
      predict: "Mast cells release their contents within minutes. How quickly after a feed would you expect symptoms, and in which organs?",
      why: {
        beginner: "The alarm cells burst within minutes, making the skin come up in hives, the lips swell and the baby vomit or wheeze.",
        student: "Allergen cross-links IgE; mast cell degranulation releases histamine and other mediators, giving urticaria, angioedema, vomiting and bronchospasm within minutes to two hours.",
      },
      claims: ["PAED-CMPA-010"],
    },
    {
      id: "delayed",
      kind: "symptom",
      label: "Delayed symptoms: vomiting, loose stools with blood or mucus, eczema",
      from: [{ id: "nonige", verb: "over hours to days produces", type: "causes" }],
      why: {
        beginner: "An inflamed gut is sore, leaky and bleeds a little, so the baby is unsettled, sick and has loose or bloody nappies.",
        student: "Mucosal inflammation causes reflux-like vomiting, colic, diarrhoea or occasionally constipation, and rectal bleeding in proctocolitis; eczema may flare.",
      },
      claims: ["PAED-CMPA-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Positive skin-prick test or milk-specific IgE",
      from: [{ id: "ige", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A skin or blood test can show the allergy antibodies, but only for the fast type.",
        student: "Tests detect sensitisation and must be read with the history. They are negative in non-IgE disease, where the test is exclusion and reintroduction.",
      },
      claims: ["PAED-CMPA-010", "PAED-CMPA-020"],
    },
    {
      id: "anaphylaxis",
      kind: "complication",
      label: "Anaphylaxis",
      from: [{ id: "immediate", verb: "can progress to", type: "risk" }],
      why: {
        beginner: "Rarely the fast reaction affects breathing or the circulation and becomes life-threatening.",
        student: "Systemic mediator release causes airway oedema, bronchospasm and distributive shock. A feature of IgE-mediated disease only.",
      },
      claims: ["PAED-CMPA-010"],
    },
    {
      id: "growth",
      kind: "complication",
      label: "Faltering growth and iron deficiency",
      from: [{ id: "delayed", verb: "if it continues leads to", type: "risk" }],
      why: {
        beginner: "A baby who feeds poorly, loses food through vomiting and diarrhoea and bleeds a little each day stops growing well and can become anaemic.",
        student: "Feed aversion, malabsorption from enteropathy and chronic occult blood loss cause faltering growth, iron deficiency anaemia and sometimes hypoalbuminaemia. Over-restricted diets cause the same harm.",
      },
      claims: ["PAED-CMPA-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Atopic eczema", "Family history of atopy", "Other food allergy", "Formula introduction"] },
    { label: "IgE-mediated", items: ["Minutes to two hours", "Urticaria", "Angioedema", "Vomiting", "Wheeze", "Anaphylaxis"] },
    { label: "Non-IgE-mediated", items: ["Hours to days", "Reflux and vomiting", "Loose stools", "Blood or mucus in stool", "Colic", "Eczema", "Faltering growth"] },
    { label: "Diagnosis", items: ["Allergy-focused history", "Skin-prick test", "Specific IgE", "Exclusion then reintroduction"] },
    { label: "Feeds", items: ["Maternal milk exclusion", "Extensively hydrolysed formula", "Amino acid formula", "Milk ladder"] },
    { label: "Differentials", items: ["Lactose intolerance", "Gastro-oesophageal reflux", "Infective gastroenteritis", "Infant colic", "Pyloric stenosis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Hives, lip or facial swelling, or vomiting within minutes of a feed", node: "immediate", presents: ["allergy-allergic-reaction", "food-allergy-intolerance", "facial-periorbital-swelling"], claims: ["PAED-CMPA-010"] },
      { text: "Persistent vomiting or reflux, feed refusal and an unsettled, crying baby", node: "delayed", presents: ["vomiting", "crying-baby", "infant-feeding-problems"] },
      { text: "Loose stools, sometimes with blood or mucus; occasionally constipation", node: "delayed", presents: ["diarrhoea", "bleeding-per-rectum"] },
      { text: "Stridor, wheeze, pallor or floppiness after milk", node: "anaphylaxis", presents: ["anaphylaxis-presentation", "wheeze"] },
    ],
    signs: [
      { text: "Urticaria or angioedema after exposure", node: "immediate", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Atopic eczema, often early and hard to control", node: "delayed", presents: ["pruritus"] },
      { text: "Weight crossing centiles downwards", node: "growth", presents: ["faltering-growth-failure-to-thrive-presentation"] },
      { text: "Otherwise well, thriving infant with flecks of blood in the stool (proctocolitis)", node: "nonige" },
    ],
    labs: [
      { text: "Positive skin-prick test or milk-specific IgE in IgE-mediated disease; negative in non-IgE disease", node: "tests", claims: ["PAED-CMPA-020"] },
      { text: "Iron deficiency anaemia or low albumin in prolonged disease", node: "growth", presents: ["anaemia-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Allergy-focused history and examination with growth chart",
        shows: {
          beginner: "What was eaten, how soon the reaction came, what it looked like and whether the baby is growing. This usually tells the fast type from the slow type.",
          student: "Timing after ingestion, reproducibility, organ systems involved, feeding history, atopy in the child and family, and growth. This separates IgE-mediated from non-IgE-mediated disease and decides the next test.",
        },
        node: "tolerance",
        claims: ["PAED-CMPA-001"],
      },
    ],
    confirmatory: [
      { test: "Skin-prick test or serum specific IgE to cow's milk (suspected IgE-mediated disease)", shows: "Sensitisation that supports the diagnosis when the history fits. A positive test alone is not allergy, and the tests are not useful in non-IgE disease.", node: "tests", claims: ["PAED-CMPA-001"] },
      { test: "Trial of strict cow milk protein exclusion for 2 to 6 weeks, then reintroduction (suspected non-IgE disease)", shows: "Symptoms settle on exclusion and return on reintroduction. Without the reintroduction step many infants are labelled allergic unnecessarily.", node: "delayed", claims: ["PAED-CMPA-001"] },
    ],
    definitive: [
      { test: "Supervised oral food challenge in a specialist allergy service", shows: "The reference test when the diagnosis is uncertain or to prove tolerance in IgE-mediated disease, done where anaphylaxis can be treated.", node: "ige", claims: ["PAED-CMPA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Anaphylaxis: call for help, intramuscular adrenaline into the anterolateral thigh, airway and breathing support, then admit and refer to allergy services", claims: ["PAED-CMPA-020"] },
      { action: "Stop the suspected feed while the infant is assessed; do not change repeatedly between standard formulas", claims: ["PAED-CMPA-001", "PAED-CMPA-020"] },
    ],
    firstLine: [
      { action: "Breastfed infant: continue breastfeeding; mother excludes cow milk protein from her own diet and takes calcium and vitamin D supplements", claims: ["PAED-CMPA-001", "PAED-CMPA-020"] },
      { action: "Formula-fed infant: extensively hydrolysed formula; dietitian referral to keep the diet nutritionally complete, including milk-free weaning", claims: ["PAED-CMPA-001", "PAED-CMPA-020"] },
    ],
    definitive: [
      { action: "Planned reintroduction after a period of exclusion using the milk ladder (baked milk first, fresh milk last): at home in mild non-IgE disease, under specialist supervision in IgE-mediated disease", claims: ["PAED-CMPA-020"] },
    ],
    escalation: [
      { action: "Amino acid formula if symptoms persist on extensively hydrolysed formula, or from the start in anaphylaxis or severe disease with faltering growth", claims: ["PAED-CMPA-020"] },
      { action: "Refer to secondary care for IgE-mediated disease, any severe or acute systemic reaction, faltering growth, multiple food allergies, or no response to exclusion", claims: ["PAED-CMPA-001", "PAED-CMPA-020"] },
    ],
  },
  reasoning: [
    { answer: "The gut immune system normally learns to tolerate food proteins through regulatory T cells and IgA." },
    { answer: "In a predisposed infant tolerance to cow milk protein fails, giving either IgE sensitisation or a delayed T cell-mediated gut inflammation." },
    { answer: "IgE on mast cells causes rapid histamine-driven reactions and a risk of anaphylaxis; gut inflammation causes vomiting, loose or bloody stools, eczema and faltering growth." },
    { answer: "An infant, often atopic and recently started on formula, with hives or vomiting soon after feeds, or with chronic gut upset, blood in the stool, eczema and poor weight gain." },
    { answer: "Lactose intolerance, gastro-oesophageal reflux, infant colic, gastroenteritis, pyloric stenosis, intussusception or anal fissure for rectal bleeding, and other food allergies." },
    { answer: "Anaphylaxis, acute pallor and floppiness after milk (enterocolitis), bilious or projectile vomiting, heavy rectal bleeding and faltering growth need urgent or specialist assessment." },
    { answer: "Remove the protein completely while keeping nutrition complete, confirm the diagnosis by reintroduction, then retest tolerance at intervals because most children outgrow it." },
    { answer: "An immediate reaction, severe disease or failure of hydrolysed formula moves care to specialists, amino acid formula and supervised challenge instead of a home milk ladder." },
  ],
  twist: {
    change: "The same infant instead develops widespread hives and a swollen face ten minutes after his first bottle of formula, then becomes hoarse and wheezy.",
    consequence: "This is IgE-mediated allergy with anaphylaxis: give intramuscular adrenaline, admit, confirm with specific IgE or skin-prick testing, refer to an allergy clinic, and never reintroduce milk at home.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why one infant with cow milk protein allergy has hives within minutes of a feed while another has bloody loose stools that build up over days.",
      prompt: "Which arm of the immune system is acting in each?",
      keyPoints: ["Failure of oral tolerance to milk protein in both", "IgE on mast cells: degranulation within minutes", "Histamine causes urticaria, angioedema, vomiting, wheeze", "T cell-mediated mucosal inflammation is delayed", "Gut inflammation causes blood, mucus and poor growth"],
      model: "Both infants have lost tolerance to cow milk protein. In the first, milk-specific IgE sits on mast cells, so exposure cross-links it and releases histamine within minutes, giving hives, swelling, vomiting and sometimes anaphylaxis. In the second there is no IgE; T cells drive a slower inflammation of the gut lining that takes hours to days to show as vomiting, loose stools with blood or mucus, eczema and faltering growth.",
      rule: "Fast is IgE and mast cells; slow is T cells and the gut wall.",
    },
    q2: {
      kind: "recognition",
      stem: "A thriving, exclusively breastfed 8-week-old has flecks of fresh blood and mucus in otherwise normal stools. Examination, including the anus, is normal. Her mother drinks milk daily.",
      prompt: "What is the likely diagnosis and how would you confirm it?",
      keyPoints: ["Well infant with rectal bleeding", "Cow milk protein passes into breast milk", "Non-IgE-mediated proctocolitis", "Maternal exclusion then reintroduction", "Continue breastfeeding"],
      model: "Non-IgE-mediated cow milk protein allergy presenting as allergic proctocolitis, from milk protein in the mother's diet reaching the baby in breast milk. Continue breastfeeding while the mother excludes cow's milk for a few weeks with calcium and vitamin D supplements, then reintroduce to confirm.",
      answerLabel: "Allergic proctocolitis (non-IgE cow milk protein allergy)",
      rule: "A well baby with bloody stools: think milk protein before stopping breastfeeding.",
    },
    q3: {
      kind: "management",
      stem: "A formula-fed 3-month-old has vomiting, loose stools with mucus, eczema and slowing weight gain since birth. There have been no immediate reactions. Non-IgE-mediated cow milk protein allergy is suspected.",
      lead: "Which feed is the most appropriate first step?",
      options: [
        { text: "Extensively hydrolysed formula", why: "Correct. The proteins are broken into small peptides that most allergic infants tolerate; first choice in mild to moderate disease." },
        { text: "Lactose-free formula", why: "Still contains intact cow milk protein; treats a sugar problem, not an immune one.", errorType: "mechanism" },
        { text: "Soya formula", why: "Not used as first choice in young infants, and some infants react to soya as well.", errorType: "knowledge" },
        { text: "Amino acid formula", why: "Reserved for severe disease, anaphylaxis or failure of hydrolysed formula.", errorType: "sequencing" },
        { text: "Goat's milk formula", why: "Goat and sheep milk proteins cross-react with cow milk protein.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Extensively hydrolysed formula first; amino acid formula if that fails or disease is severe. Lactose-free, goat and partially hydrolysed feeds are not treatments.",
      rule: "Hydrolysed first, amino acid if severe or failing.",
    },
    q4: {
      kind: "investigation",
      stem: "A 6-month-old has persistent reflux, loose stools and eczema that began after formula was introduced. Symptoms never come on within two hours of a feed.",
      lead: "Which is the best way to confirm the diagnosis?",
      options: [
        { text: "Cow milk exclusion for a few weeks, then reintroduction", why: "Correct. Improvement on exclusion and relapse on reintroduction is the diagnostic test for non-IgE disease." },
        { text: "Skin-prick test to cow's milk", why: "Detects IgE sensitisation; expected to be negative in non-IgE disease.", errorType: "discrimination" },
        { text: "Serum milk-specific IgE", why: "As for skin-prick testing: not useful when the mechanism is not IgE.", errorType: "discrimination" },
        { text: "Hydrogen breath test", why: "A test of carbohydrate malabsorption, not allergy.", errorType: "mechanism" },
        { text: "Serum total IgE", why: "Non-specific and does not diagnose a food allergy.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "IgE tests answer only the IgE question. Delayed disease is diagnosed clinically by exclusion and reintroduction.",
      rule: "Delayed symptoms: exclude, then reintroduce.",
    },
    q5: {
      kind: "discrimination",
      stem: "A previously well 10-month-old has had watery, frothy stools, bloating and a sore nappy rash for ten days since a bout of viral gastroenteritis. She is thriving, has no rash elsewhere, no blood in the stool and tolerated milk before the illness.",
      lead: "Which is the most likely explanation?",
      options: [
        { text: "Transient secondary lactose intolerance", why: "Correct. Viral damage to the brush border lowers lactase for a time; unabsorbed lactose causes osmotic, acidic stools. It is not immune-mediated." },
        { text: "IgE-mediated cow milk protein allergy", why: "Would give hives, swelling or vomiting within minutes of milk, and she tolerated milk before.", errorType: "discrimination" },
        { text: "Non-IgE-mediated cow milk protein allergy", why: "Usually begins in early infancy with first exposure, often with blood or mucus, eczema or poor growth.", errorType: "discrimination" },
        { text: "Coeliac disease", why: "A chronic gluten-driven enteropathy with faltering growth, not a ten-day illness after gastroenteritis.", errorType: "application" },
        { text: "Toddler diarrhoea", why: "A motility pattern in older toddlers with undigested food in stools, not triggered by infection.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Lactose intolerance is an enzyme problem with osmotic diarrhoea and no allergic features; milk allergy is an immune reaction to protein.",
      rule: "Protein and immunity is allergy; sugar and enzyme is intolerance.",
    },
  },
  levels: {
    "Cow milk protein exposure in a predisposed infant": { beginner: "Cow's milk protein reaches an allergy-prone baby" },
    "Oral tolerance fails": { beginner: "The immune system treats milk as a threat" },
    "IgE sensitisation arms mast cells": { beginner: "Allergy antibodies load the alarm cells" },
    "T cell-mediated inflammation of the gut lining": { beginner: "Immune cells slowly inflame the gut" },
    "Immediate reaction: hives, swelling, vomiting, wheeze": { beginner: "Fast reaction: hives, swelling, sickness" },
    "Delayed symptoms: vomiting, loose stools with blood or mucus, eczema": { beginner: "Slow reaction: tummy upset, bloody nappies, eczema" },
    "Positive skin-prick test or milk-specific IgE": { beginner: "Skin or blood test shows the fast type" },
    "Anaphylaxis": { beginner: "A severe, dangerous reaction" },
    "Faltering growth and iron deficiency": { beginner: "Poor weight gain and low iron" },
  },
  enquiry: {
    opening: "For years parents of allergy-prone babies were told to keep allergenic foods away. The thinking has since turned around.",
    questions: [
      {
        question: "Why might avoiding a food in early life make allergy to it more likely rather than less?",
        status: "emerging",
        answer: {
          beginner: "The gut seems to teach the immune system that a food is safe, while broken, inflamed skin can teach it the opposite. A baby who meets a food only through eczema-affected skin, and never by mouth, may be more likely to become allergic.",
          student: "The dual allergen exposure hypothesis: cutaneous exposure through an impaired skin barrier promotes Th2 sensitisation, whereas early oral exposure promotes tolerance. This explains the strong link between early eczema and food allergy and underlies advice not to delay allergenic foods at weaning. The evidence is strongest for peanut and egg; for cow's milk it is less complete.",
          advanced: "Trial evidence for early introduction is robust for peanut, supportive for egg and limited for milk. Whether early, continued formula exposure prevents CMPA is unresolved and has to be weighed against support for breastfeeding; observational data are confounded by reverse causation, because symptomatic infants have their feeds changed.",
        },
        discriminate: "Do infants with eczema who are randomly assigned to early, sustained oral milk exposure develop less milk allergy than those with delayed exposure, independent of how severe their eczema is?",
        limits: "Milk-specific trial data are sparse, adherence in feeding trials is poor, and non-IgE disease has no biomarker, so outcomes rest on challenge and clinical judgement.",
        claims: ["PAED-CMPA-010"],
      },
    ],
  },
  sources: [S.cg116, S.ukGuidance, S.textbook],
  claims: [
    { id: "PAED-CMPA-010", text: "Oral tolerance and its failure; IgE-mediated (mast cell, immediate) and non-IgE-mediated (T cell, delayed) mechanisms of cow milk protein allergy and their clinical features; allergic proctocolitis and enterocolitis; anaphylaxis; faltering growth and iron deficiency; distinction from lactose intolerance; cross-reactivity of other mammalian milks; baked milk tolerance; the dual allergen exposure hypothesis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PAED-CMPA-001", text: "NICE CG116: take an allergy-focused clinical history (atopy, family history, feeding history, timing and reproducibility of reactions, maternal diet if breastfed) and examine for growth and malnutrition before any testing. If IgE-mediated allergy is suspected, offer a skin prick test and/or specific IgE blood test, done only by competent staff and skin prick only where anaphylaxis can be managed; do not use atopy patch tests or oral food challenges in primary care. If non-IgE-mediated allergy is suspected, trial elimination of the allergen, normally for 2 to 6 weeks, then reintroduce, with dietitian advice. For suspected cows' milk allergy, offer food avoidance advice to breastfeeding mothers and advice on the most appropriate hypoallergenic formula for formula-fed babies. Refer to secondary or specialist care for faltering growth with gastrointestinal symptoms, no response to single-allergen elimination, acute systemic or severe delayed reactions, confirmed IgE-mediated allergy with asthma, significant eczema with suspected multiple allergies, persisting parental suspicion, or strong suspicion despite negative tests. Do not use vega testing, applied kinesiology, hair analysis or serum-specific IgG.", source: "nice-cg116", locator: "Recommendations 1.1.1 to 1.1.19", review: "unreviewed" },
    { id: "PAED-CMPA-020", text: "Stopping repeated formula changes; intramuscular adrenaline for anaphylaxis; maternal calcium and vitamin D while breastfeeding; extensively hydrolysed formula first, amino acid formula for severe disease or failure; supervised oral food challenge; milk ladder reintroduction at home in mild non-IgE disease and under supervision in IgE-mediated disease. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
