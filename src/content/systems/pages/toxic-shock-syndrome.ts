import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Toxic shock syndrome (staphylococcal and streptococcal). Fast-pass teaching draft written from general UK teaching.
 * Not clinically reviewed; management not checked against guidance.
 */
export const toxicShockSyndrome: TopicPage = {
  slug: "toxic-shock-syndrome",
  vignette: {
    text:
      "A 22-year-old woman is brought in on the fourth day of her period with a day of high fever, vomiting, watery diarrhoea and aching muscles. She is confused, her blood pressure is low despite fluids and she has a diffuse red rash like sunburn over her trunk and palms. Her eyes are red. A tampon is found on examination.",
    question: "How can a small local source cause shock and failure of several organs this quickly?",
    reveal:
      "Toxic shock syndrome. Staphylococcus aureus growing on the tampon makes a superantigen toxin that switches on a large fraction of T cells at once, releasing a flood of cytokines that cause capillary leak, shock and multi-organ failure. Remove the source, resuscitate as for septic shock, and give an anti-staphylococcal antibiotic plus clindamycin to switch off toxin production.",
  },
  summary: {
    beginner:
      "Toxic shock syndrome is a rare, life-threatening illness caused by poisons (toxins) made by certain bacteria. The toxins make the immune system overreact, causing high fever, a sunburn-like rash, very low blood pressure and organ failure. It is linked to tampons, wounds and skin infections. Treatment is emergency care, removing the source and antibiotics.",
    student:
      "Toxic shock syndrome (TSS) is a toxin-mediated illness caused by Staphylococcus aureus (TSST-1, enterotoxins) or Streptococcus pyogenes (group A streptococcus, GAS; streptococcal pyrogenic exotoxins). Superantigens cross-link MHC class II and the T-cell receptor outside the antigen groove, activating a large proportion of T cells and causing a cytokine storm. Features: high fever, diffuse macular erythroderma with later desquamation (palms and soles), hypotension, and involvement of three or more organ systems (vomiting and diarrhoea, myalgia with raised CK, AKI, liver dysfunction, thrombocytopenia, confusion, mucosal hyperaemia). Staphylococcal TSS: menstrual (tampons) or non-menstrual (wounds, surgical packing, burns); blood cultures often negative. Streptococcal TSS: often from necrotising soft-tissue infection, severe pain, blood cultures usually positive, higher mortality. Management: sepsis resuscitation, source removal or surgical debridement, IV antibiotics including clindamycin (toxin suppression), IV immunoglobulin in severe cases, critical care.",
    advanced:
      "Disease depends on the host lacking neutralising antibody to the specific toxin, which explains why most people colonised with toxin-producing strains are never ill and why recurrence occurs in those who fail to seroconvert. Clindamycin and linezolid inhibit protein synthesis and so toxin production regardless of growth phase, and are not affected by the inoculum effect that reduces beta-lactam activity in dense, slowly dividing infections.",
  },
  normal: {
    beginner: "The immune system normally switches on only the few defence cells that recognise a particular germ.",
    student:
      "Conventional antigens are processed and presented in the MHC groove and activate only rare antigen-specific T cells (a tiny fraction of the pool), keeping cytokine release proportionate and local.",
    advanced: "Specificity comes from the full TCR-peptide-MHC interaction; superantigens bypass it by binding the TCR V-beta region.",
  },
  keyPoints: [
    "Fever, sunburn-like rash, hypotension and multi-organ involvement: think toxic shock syndrome.",
    "Ask about tampons, wounds, surgical packing, burns and recent skin or soft-tissue infection.",
    "Remove the source: tampon, packing, or surgical debridement of necrotising infection.",
    "Antibiotics include clindamycin to switch off toxin production; consider IV immunoglobulin when severe.",
    "Desquamation of palms and soles follows one to two weeks later.",
  ],
  mechanism: [
    {
      id: "colonisation",
      kind: "trigger",
      label: "Toxin-producing S. aureus or group A streptococcus at a focus",
      why: {
        beginner: "Bacteria grow in a place such as a tampon, wound or skin infection.",
        student: "Menstrual TSS with high-absorbency tampons; non-menstrual with wounds, nasal packing, burns, post-partum or post-surgical infection, and GAS necrotising fasciitis or varicella skin infection in children.",
      },
      claims: ["INF-TSS-010"],
    },
    {
      id: "toxin",
      kind: "process",
      label: "Superantigen exotoxin released into the blood",
      from: [{ id: "colonisation", verb: "in a host without antibody, produces", type: "causes" }],
      why: {
        beginner: "The bacteria release a poison that spreads around the body even if the infection itself stays small.",
        student: "TSST-1 crosses mucosa; enterotoxins and streptococcal pyrogenic exotoxins act similarly. Lack of protective antitoxin antibody determines who becomes ill.",
      },
      claims: ["INF-TSS-010"],
    },
    {
      id: "tcell",
      kind: "process",
      label: "Non-specific activation of a large fraction of T cells",
      from: [{ id: "toxin", verb: "cross-links MHC II and TCR, causing", type: "causes" }],
      predict: "A normal antigen activates very few T cells. What happens if a toxin activates a large share of them at once?",
      why: {
        beginner: "The toxin tricks a huge number of immune cells into switching on together.",
        student: "Binding outside the peptide groove to TCR V-beta regions activates many T-cell clones, releasing IL-2, TNF and interferon-gamma, with macrophage IL-1 and IL-6.",
      },
      claims: ["INF-TSS-010"],
    },
    {
      id: "leak",
      kind: "process",
      label: "Cytokine storm with capillary leak and vasodilatation",
      from: [{ id: "tcell", verb: "releases cytokines that cause", type: "causes" }],
      why: "Endothelial injury and loss of vascular tone cause distributive shock with massive fluid shifts.",
      claims: ["INF-TSS-010"],
    },
    {
      id: "rash",
      kind: "symptom",
      label: "High fever, erythroderma, vomiting, diarrhoea, myalgia",
      from: [{ id: "tcell", verb: "presents with", type: "causes" }],
      why: {
        beginner: "High fever, a sunburn-like red rash and flu-like aching come on suddenly.",
        student: "Diffuse macular erythroderma, conjunctival and mucosal hyperaemia, strawberry tongue; GAS TSS often starts with severe pain at the infection site out of proportion to the signs.",
      },
      claims: ["INF-TSS-010"],
    },
    {
      id: "shock",
      kind: "sign",
      label: "Hypotension, tachycardia, confusion",
      from: [{ id: "leak", verb: "produces", type: "causes" }],
      why: "Distributive shock, often refractory to fluids, with reduced cerebral perfusion.",
      claims: ["INF-TSS-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "AKI, raised CK, deranged LFTs, thrombocytopenia",
      from: [{ id: "shock", verb: "multi-organ injury is shown by", type: "reveals" }],
      why: "Raised creatinine and lactate, raised CK, raised bilirubin and transaminases, low platelets and DIC; blood cultures usually positive in GAS but often negative in staphylococcal TSS.",
      claims: ["INF-TSS-010", "INF-TSS-020"],
    },
    {
      id: "mof",
      kind: "complication",
      label: "Multi-organ failure, ARDS, gangrene, death; later desquamation",
      from: [{ id: "shock", verb: "if not reversed leads to", type: "risk" }],
      why: "Mortality is higher in streptococcal TSS; survivors develop desquamation of palms and soles one to two weeks later.",
      claims: ["INF-TSS-010"],
    },
  ],
  mindMap: [
    { label: "Organisms", items: ["Staphylococcus aureus (TSST-1)", "Group A streptococcus (pyrogenic exotoxins)"] },
    { label: "Sources", items: ["Tampons", "Wounds and surgical sites", "Nasal packing", "Burns", "Necrotising fasciitis", "Post-partum infection"] },
    { label: "Features", items: ["High fever", "Erythroderma", "Hypotension", "Three or more organ systems", "Later desquamation"] },
    { label: "Treatment", items: ["Source removal", "Sepsis bundle", "Anti-staphylococcal or anti-streptococcal antibiotic", "Clindamycin", "IV immunoglobulin", "Critical care"] },
    { label: "Differentials", items: ["Meningococcal sepsis", "Stevens-Johnson syndrome or TEN", "Kawasaki disease", "Scarlet fever", "Staphylococcal scalded skin syndrome"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden high fever, vomiting, diarrhoea and muscle aches", node: "rash", presents: ["fever", "vomiting", "diarrhoea", "muscle-pain-myalgia"], claims: ["INF-TSS-010"] },
      { text: "Severe pain at a wound or skin site (streptococcal)", node: "colonisation" },
      { text: "Confusion or drowsiness", node: "shock", presents: ["confusion-acute-and-chronic"] },
    ],
    signs: [
      { text: "Diffuse sunburn-like erythroderma, including palms; later desquamation", node: "rash", presents: ["skin-rash-acute-and-chronic"], claims: ["INF-TSS-010"] },
      { text: "Hypotension and tachycardia", node: "shock", presents: ["low-blood-pressure", "shock-presentation"] },
      { text: "Conjunctival injection, strawberry tongue", node: "rash", presents: ["red-eye"] },
    ],
    labs: [
      { text: "Raised creatinine and lactate, raised CK", node: "labs", presents: ["acute-kidney-injury-presentation"] },
      { text: "Thrombocytopenia, deranged LFTs, coagulopathy", node: "labs" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Sepsis assessment with full examination for a source (including vaginal examination and wound inspection)",
        shows: {
          beginner: "Finding where the bacteria are growing, such as a forgotten tampon or infected wound.",
          student: "A retained tampon, packing, surgical site or soft-tissue infection must be found and removed.",
        },
        node: "colonisation",
        claims: ["INF-TSS-001", "INF-TSS-020"],
      },
      { test: "Blood cultures, lactate, FBC, U&E, LFTs, CK, clotting, CRP", shows: "Organ dysfunction, DIC and bacteraemia.", node: "labs", claims: ["INF-TSS-020"] },
    ],
    confirmatory: [
      { test: "Swabs and cultures from the focus (vaginal, wound, tissue)", shows: "S. aureus or GAS; isolates can be tested for toxin genes.", node: "toxin", claims: ["INF-TSS-020"] },
    ],
    definitive: [
      { test: "Imaging and surgical exploration if necrotising soft-tissue infection is suspected", shows: "Extent of necrosis needing debridement.", node: "colonisation", claims: ["INF-TSS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE and sepsis resuscitation: oxygen, IV fluids, early vasopressors if shock persists; remove tampon or packing", claims: ["INF-TSS-001", "INF-TSS-020"] },
    ],
    firstLine: [
      { action: "Empirical IV antibiotics covering S. aureus (including MRSA risk) and GAS, plus clindamycin to inhibit toxin production; follow local guidance and microbiology advice", claims: ["INF-TSS-020"] },
    ],
    definitive: [
      { action: "Source control: drainage of collections and urgent surgical debridement of necrotising infection", claims: ["INF-TSS-020"] },
      { action: "Consider IV immunoglobulin in severe or refractory cases, especially streptococcal TSS", claims: ["INF-TSS-020"] },
    ],
    escalation: [
      { action: "Critical care for organ support; public health notification and advice for close contacts in invasive GAS; advice to avoid tampons after menstrual TSS", claims: ["INF-TSS-020"] },
    ],
  },
  reasoning: [
    { answer: "Normal antigens activate only rare, specific T cells, keeping inflammation proportionate." },
    { answer: "A superantigen toxin activates a large fraction of T cells non-specifically." },
    { answer: "Cytokine storm causes capillary leak, vasodilatation, shock and multi-organ failure." },
    { answer: "Sudden fever, erythroderma, vomiting and diarrhoea, hypotension and confusion; later desquamation." },
    { answer: "Meningococcal sepsis, other septic shock, SJS or TEN, Kawasaki disease, scarlet fever, staphylococcal scalded skin." },
    { answer: "Refractory hypotension, pain out of proportion suggesting necrotising fasciitis, rising lactate, DIC." },
    { answer: "Resuscitate, remove the source, kill the organism and switch off toxin production." },
    { answer: "Staphylococcal versus streptococcal cause, need for surgery, MRSA risk and response to treatment." },
  ],
  twist: {
    change: "A 6-year-old recovering from chickenpox develops a hot, rapidly spreading, exquisitely painful area on the thigh, then shock.",
    consequence: "This suggests invasive group A streptococcal infection with necrotising fasciitis and streptococcal TSS: urgent surgical debridement is as important as antibiotics, and close contacts need public health advice.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a small amount of bacterial toxin can cause shock affecting the whole body.",
      prompt: "Compare how a superantigen and a normal antigen activate T cells.",
      keyPoints: ["Normal antigens activate rare specific T cells via peptide in MHC groove", "Superantigen binds outside the groove to TCR V-beta", "Large fraction of T cells activated", "Massive cytokine release", "Capillary leak and vasodilatation cause shock"],
      model: "A superantigen binds MHC class II and the T-cell receptor outside the peptide groove, linking them regardless of specificity. This activates a large fraction of T cells instead of a tiny clone, releasing a flood of cytokines. These cause capillary leak and vasodilatation, giving shock and multi-organ failure.",
      rule: "Superantigen: many T cells, cytokine storm.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman who had nasal surgery three days ago, with packs still in place, develops fever, a diffuse red rash, vomiting and hypotension.",
      prompt: "What is the likely diagnosis and the first source-control step?",
      keyPoints: ["Staphylococcal toxic shock syndrome", "Nasal packing as focus", "Remove packing", "Resuscitate and give antibiotics including clindamycin"],
      model: "Non-menstrual staphylococcal toxic shock syndrome from nasal packing. Remove the packing, resuscitate and start antibiotics including clindamycin.",
      answerLabel: "Toxic shock syndrome from nasal packing",
      rule: "Fever, rash, shock: find and remove the foreign body.",
    },
    q3: {
      kind: "management",
      stem: "A patient with suspected streptococcal toxic shock syndrome is started on IV benzylpenicillin.",
      lead: "Which additional antibiotic is added, and why?",
      options: [
        { text: "Clindamycin, to inhibit toxin production", why: "Correct. A protein synthesis inhibitor that suppresses toxin and is not affected by the inoculum effect." },
        { text: "Gentamicin, for synergy", why: "Does not suppress toxin production.", errorType: "mechanism" },
        { text: "Metronidazole, for anaerobes", why: "Does not address toxin.", errorType: "knowledge" },
        { text: "Ciprofloxacin, for Gram-negatives", why: "Wrong target organisms.", errorType: "knowledge" },
        { text: "No second agent; penicillin alone is sufficient", why: "Penicillin does not switch off toxin production in dense infection.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Clindamycin is added for its antitoxin effect.",
      rule: "Toxin-mediated disease: add clindamycin.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "Which feature is more typical of streptococcal than staphylococcal toxic shock syndrome?",
      lead: "Choose one.",
      options: [
        { text: "Severe local pain and positive blood cultures", why: "Correct. GAS TSS often arises from necrotising soft-tissue infection with bacteraemia." },
        { text: "Association with tampon use", why: "Typical of staphylococcal menstrual TSS.", errorType: "discrimination" },
        { text: "Negative blood cultures", why: "More typical of staphylococcal TSS.", errorType: "discrimination" },
        { text: "TSST-1 toxin", why: "A staphylococcal toxin.", errorType: "knowledge" },
        { text: "Diffuse rash", why: "Occurs in both, though more prominent in staphylococcal TSS.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "GAS TSS: pain, bacteraemia, necrotising infection and higher mortality.",
      rule: "Strep: pain and positive cultures.",
    },
    q5: {
      kind: "investigation",
      stem: "A young woman presents in shock with fever and a diffuse red rash during menstruation.",
      lead: "Which step is most urgent alongside resuscitation?",
      options: [
        { text: "Speculum examination to find and remove a retained tampon", why: "Correct. Source removal is essential." },
        { text: "Skin biopsy of the rash", why: "Delays treatment and does not change initial management.", errorType: "sequencing" },
        { text: "Await blood culture results before antibiotics", why: "Antibiotics must not be delayed in shock.", errorType: "sequencing" },
        { text: "CT head", why: "Confusion here is from shock.", errorType: "application" },
        { text: "Serum toxin assay", why: "Not available in time and not needed to act.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Find and remove the source while resuscitating and starting antibiotics.",
      rule: "Shock with rash in menstruation: check for a tampon.",
      safetyCritical: true,
    },
  },
  levels: {
    "Toxin-producing S. aureus or group A streptococcus at a focus": { beginner: "Bacteria grow at one spot" },
    "Superantigen exotoxin released into the blood": { beginner: "A poison enters the blood" },
    "Non-specific activation of a large fraction of T cells": { beginner: "Huge numbers of immune cells switch on" },
    "Cytokine storm with capillary leak and vasodilatation": { beginner: "Blood vessels leak and widen" },
    "High fever, erythroderma, vomiting, diarrhoea, myalgia": { beginner: "Fever, red rash, sickness, aches" },
    "Hypotension, tachycardia, confusion": { beginner: "Low blood pressure and confusion" },
    "AKI, raised CK, deranged LFTs, thrombocytopenia": { beginner: "Blood tests show organ damage" },
    "Multi-organ failure, ARDS, gangrene, death; later desquamation": { beginner: "Organs fail; skin peels later" },
  },
  enquiry: {
    opening: "Many people carry toxin-producing Staphylococcus aureus, yet toxic shock syndrome is rare.",
    questions: [
      {
        question: "Why do most people colonised with toxin-producing strains never develop toxic shock syndrome?",
        status: "established",
        answer: {
          beginner: "Most adults have already made antibodies that neutralise the toxin, so it does no harm.",
          student: "Protective antibodies to TSST-1 develop in most people by adulthood. Disease occurs mainly in those without antibody, and some patients fail to seroconvert after illness, explaining recurrences.",
          advanced: "Host genetics (HLA class II alleles affecting superantigen binding), local conditions favouring toxin production (oxygen, neutral pH, magnesium binding by absorbent materials) and strain variation also contribute; their relative weight is less certain.",
        },
        discriminate: "Do people without anti-TSST-1 antibody who carry toxin-producing strains have a measurably higher rate of TSS than those with antibody?",
        limits: "TSS is rare, so prospective data linking antibody status to disease are limited.",
        claims: ["INF-TSS-010"],
      },
    ],
  },
  sources: [S.ng253, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-TSS-010", text: "Staphylococcal (TSST-1, enterotoxins) and streptococcal (pyrogenic exotoxins) toxic shock; menstrual and non-menstrual sources; superantigen binding to MHC class II and TCR V-beta; cytokine storm, capillary leak and distributive shock; clinical features including erythroderma and later desquamation; multi-organ involvement; blood culture positivity by organism; higher streptococcal mortality; role of antitoxin antibody and host factors; differentials. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-TSS-001", text: "Adults 16 and over (not pregnant or recently pregnant), hospital settings: grade risk with history, examination and NEWS2 using clinical judgement (7 or more high, 5 to 6 medium, 1 to 4 low, 0 very low); a single parameter scoring 3 needs high-priority review by FY2 or above; mottled or ashen skin, non-blanching rash or cyanosis, or deterioration, raise risk above the score. Recalculate every 30 minutes (high), hourly (medium), 4 to 6 hours (low). Take microbiological and blood samples before antimicrobials. High risk: urgent FY2+ assessment; venous gas with glucose and lactate, blood culture, FBC, CRP, U&E, creatinine, LFTs, clotting, consider procalcitonin; broad-spectrum IV antibiotics within 1 hour of the NEWS2 score; IV fluid bolus within 1 hour unless contraindicated, isotonic crystalloid (balanced such as Hartmann's, or 0.9% saline), 250 mL ideally over 10 to 15 minutes, repeat to 1,000 mL total with reassessment, then senior advice. Vasopressors after discussion with critical care, possibly peripherally. No response within 1 hour: senior decision maker attends, critical care involved. Medium risk with lactate over 2 mmol/L or AKI: treat as high risk; otherwise review within 1 hour and consider deferring antibiotics up to 3 hours (low risk up to 6 hours).", source: "nice-ng253", locator: "Recommendations 1.6.1 to 1.6.5, 1.8.1 to 1.8.9, 1.8.11, 1.8.15 to 1.8.23", review: "unreviewed" },
    { id: "INF-TSS-020", text: "Sepsis assessment and examination for a source including vaginal examination; blood cultures, lactate, FBC, U&E, LFTs, CK, clotting; focus cultures; imaging and surgical exploration for necrotising infection; sepsis resuscitation and vasopressors; removal of tampon or packing; empirical IV antibiotics covering S. aureus and GAS plus clindamycin per local guidance; source control and debridement; IV immunoglobulin in severe cases; critical care; public health notification for invasive GAS. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
