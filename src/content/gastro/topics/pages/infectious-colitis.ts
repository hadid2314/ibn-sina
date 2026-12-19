import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Infectious colitis, including Clostridioides difficile. Teaching draft, not clinically reviewed.
 * NICE NG199 read on 2026-12-17. Non-C. difficile organisms rest on textbook teaching (pending).
 */
export const infectiousColitis: TopicPage = {
  slug: "infectious-colitis",
  vignette: {
    text:
      "An 81-year-old woman on a medical ward has had 6 watery, foul-smelling stools today. Ten days ago she finished a course of co-amoxiclav for pneumonia; she also takes omeprazole. Her temperature is 38.7°C, white cell count 19 x 10^9/L and creatinine has risen from 80 to 140 micromol/L.",
    question: "Why does an antibiotic for the chest cause inflammation of the colon?",
    reveal:
      "Clostridioides difficile infection. Antibiotics wipe out the normal colonic bacteria that keep C. difficile in check; it multiplies and releases toxins that inflame the colon. Her WCC above 15, temperature above 38.5°C and creatinine rise over 50% make this severe. Stop unnecessary antibiotics, review the PPI, and give oral vancomycin.",
  },
  summary: {
    beginner:
      "Infectious colitis is inflammation of the large bowel caused by germs. After antibiotics, a germ called C. difficile can take over and cause severe diarrhoea, especially in older people in hospital.",
    student:
      "Infective colitis can be caused by Campylobacter, Shigella, Salmonella, Shiga toxin-producing E. coli (such as O157) and, after antibiotics, Clostridioides difficile. C. difficile infection is diarrhoea with a positive toxin test (or a pending test with clinical suspicion). Assess episode (first, relapse or recurrence), severity and risk factors. Stop unnecessary antibiotics, review PPIs and medicines risky in dehydration, give oral vancomycin first line, and never use loperamide. Severe disease can progress to toxic megacolon.",
    advanced:
      "C. difficile spores survive in the environment and on hands; germination needs bile acids such as taurocholate, while secondary bile acids made by commensal bacteria inhibit growth. Antibiotics remove those commensals, which is why faecal microbiota transplant can prevent further recurrence.",
  },
  normal: {
    beginner: "Trillions of friendly bacteria live in the bowel and crowd out harmful germs.",
    student:
      "The colonic microbiota resists colonisation by competing for nutrients and converting primary to secondary bile acids. The epithelium absorbs water; tight junctions keep toxins out.",
    advanced: "Colonisation resistance is partly chemical: commensal 7-alpha-dehydroxylation produces deoxycholate and lithocholate, which inhibit C. difficile growth.",
  },
  keyPoints: [
    "Recent antibiotics plus diarrhoea in hospital: think C. difficile.",
    "Stop unnecessary antibiotics; review PPIs, laxatives, NSAIDs, ACE inhibitors, diuretics.",
    "First episode: oral vancomycin 125 mg four times daily for 10 days; fidaxomicin second line.",
    "Do not give loperamide or other antimotility drugs.",
    "Severe: WCC above 15 x 10^9/L, creatinine up over 50%, temperature above 38.5°C or severe colitis.",
  ],
  mechanism: [
    {
      id: "antibiotics",
      kind: "trigger",
      label: "Antibiotics disrupt the normal colonic flora",
      why: {
        beginner: "Antibiotics kill the good bacteria in the bowel as well as the bad ones.",
        student: "Broad-spectrum antibiotics reduce colonisation resistance. PPIs, older age and hospital stay add risk; NICE asks to review antibiotics and PPIs.",
      },
      claims: ["GI-IC-001", "GI-IC-010"],
    },
    {
      id: "overgrowth",
      kind: "process",
      label: "C. difficile spores germinate and multiply",
      from: [{ id: "antibiotics", verb: "removes competition for", type: "causes" }],
      predict: "If the problem is lost competition from friendly bacteria, what might restore it after repeated episodes?",
      why: "Spores picked up from hands and surfaces germinate in a colon with fewer competitors.",
      claims: ["GI-IC-010"],
    },
    {
      id: "toxins",
      kind: "process",
      label: "Toxins A and B damage colonic cells",
      from: [{ id: "overgrowth", verb: "releases", type: "causes" }],
      why: "Toxins disrupt the cytoskeleton, open tight junctions and trigger inflammation; the diagnosis rests on detecting toxin.",
      claims: ["GI-IC-002", "GI-IC-010"],
    },
    {
      id: "diarrhoea",
      kind: "symptom",
      label: "Watery diarrhoea",
      from: [{ id: "toxins", verb: "causes fluid loss and inflammation", type: "causes" }],
      why: "Damaged mucosa leaks fluid and cannot absorb water.",
      claims: ["GI-IC-002"],
    },
    {
      id: "dehydration",
      kind: "complication",
      label: "Dehydration and acute kidney injury",
      from: [{ id: "diarrhoea", verb: "depletes fluid", type: "causes" }],
      why: "A creatinine rise of more than 50% above baseline marks severe infection; NICE asks to review medicines risky in dehydration.",
      claims: ["GI-IC-001", "GI-IC-002"],
    },
    {
      id: "pseudomembranes",
      kind: "process",
      label: "Severe colitis with pseudomembranes",
      from: [{ id: "toxins", verb: "progresses to", type: "worsens" }],
      why: "Plaques of fibrin, mucus and dead cells form on the mucosa; fever and a high white cell count follow.",
      claims: ["GI-IC-002", "GI-IC-010"],
    },
    {
      id: "megacolon",
      kind: "complication",
      label: "Ileus, toxic megacolon, perforation",
      from: [{ id: "pseudomembranes", verb: "paralyses and dilates the colon", type: "risk" }],
      why: "Life-threatening infection: hypotension, ileus, toxic megacolon. Seek urgent specialist advice, which may include surgery.",
      claims: ["GI-IC-003"],
    },
    {
      id: "other",
      kind: "trigger",
      label: "Invasive or toxin-producing gut pathogens",
      why: "Campylobacter, Shigella, Salmonella and Shiga toxin-producing E. coli invade or damage the colonic mucosa, causing bloody diarrhoea. E. coli O157 can cause haemolytic uraemic syndrome.",
      claims: ["GI-IC-010"],
    },
    {
      id: "bloody",
      kind: "symptom",
      label: "Bloody diarrhoea, cramps and fever",
      from: [{ id: "other", verb: "ulcerates the mucosa", type: "causes" }],
      why: "Invasion causes inflammation and bleeding; this overlaps with a first presentation of IBD.",
      claims: ["GI-IC-010"],
    },
  ],
  mindMap: [
    { label: "C. difficile risks", items: ["Recent antibiotics", "PPIs", "Older age", "Hospital or care home", "Previous episode"] },
    { label: "Other organisms", items: ["Campylobacter", "Shigella", "Salmonella", "E. coli O157 (HUS)"] },
    { label: "Severity", items: ["WCC above 15", "Creatinine up over 50%", "Temp above 38.5°C", "Severe colitis", "Life-threatening: hypotension, ileus, megacolon"] },
    { label: "Treatment", items: ["Stop unneeded antibiotics", "Review PPI", "Oral vancomycin", "Fidaxomicin", "No loperamide", "Fluids", "FMT after 2 or more episodes"] },
    { label: "Prevention", items: ["Antimicrobial stewardship", "Hand washing with soap", "Isolation", "Record the diagnosis", "No probiotics for prevention"] },
  ],
  presentation: {
    symptoms: [
      { text: "Watery diarrhoea after antibiotics", node: "diarrhoea", presents: ["diarrhoea"], claims: ["GI-IC-002"] },
      { text: "Bloody diarrhoea with cramps", node: "bloody", presents: ["bleeding-per-rectum", "diarrhoea"] },
      { text: "Abdominal pain and distension", node: "pseudomembranes", presents: ["abdominal-pain", "abdominal-distension"] },
    ],
    signs: [
      { text: "Fever above 38.5°C", node: "pseudomembranes", claims: ["GI-IC-002"] },
      { text: "Hypotension, distended silent abdomen", node: "megacolon", claims: ["GI-IC-003"] },
    ],
    labs: [
      { text: "Positive C. difficile toxin test", node: "toxins", claims: ["GI-IC-002"] },
      { text: "WCC above 15 x 10^9/L", node: "pseudomembranes", claims: ["GI-IC-002"] },
      { text: "Creatinine more than 50% above baseline", node: "dehydration", claims: ["GI-IC-002"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Stool sample for C. difficile toxin and culture",
        shows: {
          beginner: "A stool sample checks which germ is causing the diarrhoea.",
          student: "C. difficile infection is diarrhoea with a positive toxin test, or a pending test with suspicion. Culture finds other pathogens. Testing follows UKHSA (formerly PHE) guidance.",
        },
        node: "toxins",
        claims: ["GI-IC-002"],
      },
      { test: "FBC, U&E, CRP", shows: "White cell count and creatinine define severity.", node: "dehydration", claims: ["GI-IC-002"] },
    ],
    confirmatory: [
      { test: "Abdominal X-ray or CT", shows: "Colonic dilatation, ileus or severe colitis in life-threatening disease.", node: "megacolon", claims: ["GI-IC-002"] },
    ],
    definitive: [
      { test: "Flexible sigmoidoscopy (specialist)", shows: "Pseudomembranes, or features suggesting IBD when cultures are negative.", node: "pseudomembranes" },
    ],
  },
  management: {
    immediate: [
      { action: "Assess first or further episode, severity and individual risk; review and stop antibiotics unless essential", claims: ["GI-IC-001"] },
      { action: "Review PPIs, laxatives, NSAIDs, ACE inhibitors, angiotensin-2 receptor antagonists and diuretics", claims: ["GI-IC-001"] },
      { action: "Manage fluids as for acute gastroenteritis; do not offer loperamide", claims: ["GI-IC-001"] },
    ],
    firstLine: [
      { action: "First episode (mild, moderate or severe): oral vancomycin 125 mg four times daily for 10 days", claims: ["GI-IC-003"] },
      { action: "If vancomycin ineffective: fidaxomicin 200 mg twice daily for 10 days; judge response usually from day 7", claims: ["GI-IC-003"] },
    ],
    definitive: [
      { action: "Relapse within 12 weeks: fidaxomicin; recurrence after 12 weeks: vancomycin or fidaxomicin", claims: ["GI-IC-003"] },
      { action: "Consider faecal microbiota transplant after 2 or more previous episodes", claims: ["GI-IC-001"] },
    ],
    escalation: [
      { action: "Life-threatening: urgent specialist advice (may include surgery); oral vancomycin 500 mg four times daily with IV metronidazole", claims: ["GI-IC-003"] },
      { action: "Hospital care from a multidisciplinary team; refer from community if severely unwell or worsening", claims: ["GI-IC-001"] },
    ],
  },
  reasoning: [
    { answer: "Commensal bacteria resist colonisation by competing and converting bile acids." },
    { answer: "Antibiotics remove commensals; C. difficile multiplies and releases toxins that inflame the colon." },
    { answer: "Toxin damage causes watery diarrhoea, fever, a high white count and, with fluid loss, kidney injury." },
    { answer: "Diarrhoea after antibiotics, in hospital, older age, on a PPI, positive toxin test." },
    { answer: "Other infective colitis, IBD, ischaemic colitis, antibiotic-associated diarrhoea without C. difficile, overflow." },
    { answer: "WCC above 15, creatinine up over 50%, temperature above 38.5°C or severe colitis means severe; ileus or hypotension means life-threatening." },
    { answer: "Stop culprit antibiotics, review PPI, fluids, oral vancomycin, fidaxomicin second line, specialist help if severe." },
    { answer: "No loperamide; do not use probiotics or antibiotics to prevent it; record the diagnosis." },
  ],
  twist: {
    change: "Same woman, 3 weeks after her diarrhoea settled, has another bout of watery diarrhoea and a positive toxin test.",
    consequence: "A further episode within 12 weeks of resolution counts as a relapse in NG199: offer fidaxomicin 200 mg twice daily for 10 days.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why faecal microbiota transplant can stop recurrent C. difficile infection when more antibiotics fail.",
      prompt: "What did the original antibiotics take away?",
      keyPoints: ["Antibiotics destroyed commensal bacteria", "Commensals normally resist C. difficile", "Anti-C. difficile antibiotics also keep the flora depleted", "FMT restores the community and colonisation resistance"],
      model: "Recurrent infection happens because the normal flora that resists C. difficile has not recovered, and each antibiotic course keeps it depleted. A faecal microbiota transplant restores a diverse community that competes with C. difficile and restores bile acid conversion, so spores cannot re-establish.",
      rule: "Replace the defenders, not just kill the invader.",
    },
    q2: {
      kind: "recognition",
      stem: "A 74-year-old man on day 6 of IV antibiotics develops 4 loose stools a day. WCC is 12 x 10^9/L, creatinine unchanged, temperature 37.6°C. Toxin test is positive.",
      prompt: "How severe is this, and what do you give?",
      keyPoints: ["C. difficile infection", "Raised WCC under 15 and 3 to 5 stools", "Moderate", "Oral vancomycin 125 mg four times daily for 10 days; review antibiotics"],
      model: "Moderate C. difficile infection: raised WCC under 15 x 10^9/L with 3 to 5 loose stools. Stop or change the antibiotic if possible, review PPIs, and start oral vancomycin 125 mg four times daily for 10 days.",
      answerLabel: "Moderate C. difficile infection; oral vancomycin",
      rule: "Count WCC, creatinine and temperature to grade it.",
    },
    q3: {
      kind: "investigation",
      stem: "Which finding defines severe C. difficile infection under the PHE definitions used by NICE?",
      lead: "Choose one.",
      options: [
        { text: "WCC greater than 15 x 10^9/L", why: "Correct." },
        { text: "More than 3 stools per day", why: "Stool number is a less reliable indicator and fits mild to moderate.", errorType: "threshold" },
        { text: "Temperature 37.8°C", why: "Severe needs a temperature above 38.5°C.", errorType: "threshold" },
        { text: "Creatinine 20% above baseline", why: "Severe needs more than 50% above baseline.", errorType: "threshold" },
        { text: "Positive toxin test alone", why: "Confirms infection, not severity.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Severe: WCC above 15, creatinine up more than 50%, temperature above 38.5°C or severe colitis.",
      rule: "15, 50%, 38.5.",
    },
    q4: {
      kind: "management",
      stem: "A woman with confirmed C. difficile infection asks for something to slow her diarrhoea.",
      lead: "What is the right response?",
      options: [
        { text: "Do not give loperamide; manage fluids and treat the infection", why: "Correct. NG199 1.1.8." },
        { text: "Loperamide after each loose stool", why: "Antimotility drugs are not offered.", errorType: "knowledge" },
        { text: "Codeine phosphate", why: "Also slows the gut and risks toxin retention.", errorType: "mechanism" },
        { text: "Probiotics", why: "Not advised for prevention; not treatment.", errorType: "knowledge" },
        { text: "Stop all fluids to reduce stool volume", why: "Dangerous; she needs fluids.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Slowing the gut may keep toxin in contact with the colon and mask deterioration (mechanism point, textbook check pending).",
      rule: "Never stop C. difficile diarrhoea with loperamide.",
    },
    q5: {
      kind: "discrimination",
      stem: "A man with C. difficile infection becomes hypotensive with a distended, silent abdomen. X-ray shows colonic dilatation.",
      lead: "What should happen?",
      options: [
        { text: "Urgent specialist advice including surgery; vancomycin 500 mg orally four times daily with IV metronidazole", why: "Correct. Life-threatening infection." },
        { text: "Continue vancomycin 125 mg and review in 7 days", why: "Too little, too late for life-threatening disease.", errorType: "threshold" },
        { text: "Oral fidaxomicin at home", why: "He needs hospital and surgical input.", errorType: "application" },
        { text: "Loperamide to settle the bowel", why: "Contraindicated.", errorType: "knowledge" },
        { text: "Colonoscopy to confirm", why: "Risk of perforation in toxic megacolon.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Hypotension, ileus and toxic megacolon define life-threatening infection. If ileus is present, specialists may give vancomycin rectally.",
      rule: "Megacolon: call surgeons now.",
    },
  },
  levels: {
    "Antibiotics disrupt the normal colonic flora": { beginner: "Antibiotics kill the friendly gut bacteria" },
    "C. difficile spores germinate and multiply": { beginner: "A harmful germ takes over" },
    "Toxins A and B damage colonic cells": { beginner: "The germ makes poisons that harm the bowel" },
    "Watery diarrhoea": { beginner: "Watery poo" },
    "Dehydration and acute kidney injury": { beginner: "Dehydration that strains the kidneys" },
    "Severe colitis with pseudomembranes": { beginner: "Badly inflamed bowel" },
    "Ileus, toxic megacolon, perforation": { beginner: "The bowel stops working and swells dangerously" },
    "Invasive or toxin-producing gut pathogens": { beginner: "Other germs from food or water" },
    "Bloody diarrhoea, cramps and fever": { beginner: "Bloody poo, cramps and a temperature" },
  },
  enquiry: {
    opening: "The cure for recurrent C. difficile came from an unexpected place: other people's stool. It changed how we think about the gut.",
    questions: [
      {
        question: "Which bacteria in a faecal transplant actually do the work?",
        status: "emerging",
        answer: {
          beginner: "Scientists are trying to find the few helpful bacteria, so people can have a pill instead.",
          student: "Bacteria that convert bile acids and compete for nutrients seem important; defined bacterial products are being developed.",
          advanced: "Purified spore-based products and defined consortia have been tested in trials; which strains are necessary and sufficient remains under study.",
        },
        discriminate: "Would a mixture lacking bile acid-converting bacteria still prevent recurrence?",
        limits: "Donor stool varies, and the recipient's own bacteria and diet change the outcome.",
        claims: ["GI-IC-001"],
      },
    ],
  },
  sources: [S.ng199, S.textbook],
  claims: [
    { id: "GI-IC-001", text: "Assess episode, severity and individual factors; stop antibiotics unless essential; review PPIs, laxatives and medicines risky in dehydration; oral antibiotic for adults; fluids as for gastroenteritis; no antimotility medicines; consider FMT after 2 or more previous episodes; MDT in hospital; refer if severely unwell; no prophylactic antibiotics or probiotics.", source: "nice-ng199", locator: "Recommendations 1.1.2 to 1.1.5, 1.1.8, 1.1.10, 1.1.14, 1.1.16, 1.3.3, 1.3.4", review: "unreviewed" },
    { id: "GI-IC-002", text: "Definition: diarrhoea with positive toxin test or pending test with suspicion. Severity (PHE 2013): mild normal WCC, under 3 stools; moderate raised WCC under 15, 3 to 5 stools; severe WCC above 15 x 10^9/L, creatinine more than 50% above baseline, temperature above 38.5°C or severe colitis; life-threatening hypotension, ileus, toxic megacolon or severe CT changes.", source: "nice-ng199", locator: "Terms used in the guideline", review: "unreviewed" },
    { id: "GI-IC-003", text: "First episode: vancomycin 125 mg orally four times daily for 10 days; fidaxomicin 200 mg twice daily if ineffective; relapse within 12 weeks fidaxomicin; recurrence after 12 weeks vancomycin or fidaxomicin; life-threatening: urgent specialist advice, may include surgery, vancomycin 500 mg orally four times daily with IV metronidazole 500 mg three times daily; judge effect usually from day 7.", source: "nice-ng199", locator: "Recommendations 1.2.1, 1.2.3 and table 1", review: "unreviewed" },
    { id: "GI-IC-010", text: "Mechanism: colonisation resistance, spore germination with bile acids, toxins A and B, pseudomembranes; Campylobacter, Shigella, Salmonella and STEC (O157, HUS) as invasive or toxin-mediated colitis.", source: "physiology-text", review: "unreviewed" },
  ],
};
