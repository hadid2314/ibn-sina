import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Toxic megacolon. Teaching draft, not clinically reviewed.
 * NICE NG130 (1.2.21 to 1.2.27) and NG199 (life-threatening infection) read on 2026-12-17.
 * Diameter thresholds and diagnostic criteria rest on textbook teaching (check pending).
 */
export const toxicMegacolon: TopicPage = {
  slug: "toxic-megacolon",
  vignette: {
    text:
      "A 29-year-old woman with ulcerative colitis was admitted 4 days ago with a severe flare and started on IV hydrocortisone. Today her diarrhoea has suddenly lessened, but she looks worse: temperature 39°C, pulse 128, blood pressure 92/58, and her abdomen is distended and tender with quiet bowel sounds. An abdominal X-ray shows a dilated transverse colon.",
    question: "Her diarrhoea is improving. Why is that a bad sign?",
    reveal:
      "Toxic megacolon. Inflammation has spread through the full thickness of the colon wall and paralysed its muscle, so stool and gas build up instead of passing. The thin, dilated colon can perforate. She needs urgent joint care from a gastroenterologist and colorectal surgeon, and likely colectomy.",
  },
  summary: {
    beginner:
      "Toxic megacolon is a dangerous complication when a badly inflamed large bowel stops moving, swells up and makes the person very unwell. It can burst. It needs emergency hospital care and often an operation.",
    student:
      "Toxic megacolon is non-obstructive colonic dilatation with systemic toxicity, usually complicating severe inflammatory colitis: acute severe ulcerative colitis, Crohn colitis or infective colitis, especially C. difficile. Triggers include opioids, antimotility drugs, anticholinergics and hypokalaemia. Features: fever, tachycardia, hypotension, distension and tenderness, sometimes reduced stool frequency. Abdominal X-ray shows dilatation. Manage with resuscitation, stopping precipitating drugs, treating the cause (IV corticosteroids in UC; vancomycin with metronidazole and surgical advice in C. difficile) and early surgery.",
    advanced:
      "Transmural inflammation releases nitric oxide and cytokines that inhibit smooth muscle and the myenteric plexus. Laplace's law means a wider colon has higher wall tension for the same pressure, so dilatation feeds on itself towards ischaemia and perforation.",
  },
  normal: {
    beginner: "The bowel wall has muscle that squeezes waste along.",
    student:
      "Colonic smooth muscle under myenteric plexus control produces segmental and propulsive contractions. Inflammation in colitis is normally limited to the mucosa in UC.",
    advanced: "Wall tension equals pressure times radius divided by wall thickness, so a thin, dilated colon is at greatest risk of rupture.",
  },
  keyPoints: [
    "Severe colitis plus dilatation plus systemic toxicity.",
    "Less diarrhoea with a worsening patient is a warning sign.",
    "Colonic dilatation on X-ray raises the likelihood of needing surgery in acute severe UC.",
    "Stop opioids, antimotility and anticholinergic drugs; correct potassium.",
    "Gastroenterologist and colorectal surgeon together; early surgery.",
  ],
  mechanism: [
    {
      id: "colitis",
      kind: "trigger",
      label: "Severe colitis: ulcerative colitis, Crohn colitis or C. difficile",
      why: {
        beginner: "A very inflamed large bowel from IBD or infection.",
        student: "Acute severe UC and life-threatening C. difficile infection both list toxic megacolon as a feature of severe disease.",
      },
      claims: ["GI-TMC-001", "GI-TMC-002"],
    },
    {
      id: "transmural",
      kind: "process",
      label: "Inflammation spreads through the whole wall",
      from: [{ id: "colitis", verb: "extends into the muscle layer", type: "worsens" }],
      why: "Cytokines and nitric oxide paralyse smooth muscle and the myenteric plexus.",
      claims: ["GI-TMC-010"],
    },
    {
      id: "precipitants",
      kind: "process",
      label: "Opioids, antimotility drugs, low potassium",
      from: [{ id: "colitis", verb: "is worsened by", type: "worsens" }],
      why: "Drugs that slow the gut and hypokalaemia reduce motility further; NICE says not to give loperamide in C. difficile infection.",
      claims: ["GI-TMC-002", "GI-TMC-010"],
    },
    {
      id: "dilatation",
      kind: "process",
      label: "Colon dilates and stops moving",
      from: [
        { id: "transmural", verb: "paralyses", type: "causes" },
        { id: "precipitants", verb: "adds to", type: "worsens" },
      ],
      predict: "If the colon stops propelling, what happens to stool frequency, and why can that mislead you?",
      why: "Gas and fluid accumulate; stool frequency may fall even as the patient deteriorates.",
      claims: ["GI-TMC-001", "GI-TMC-010"],
    },
    {
      id: "toxicity",
      kind: "sign",
      label: "Fever, tachycardia, hypotension, distension",
      from: [{ id: "dilatation", verb: "with bacterial translocation causes", type: "causes" }],
      why: "Pyrexia, tachycardia and colonic dilatation are listed by NICE as raising the likelihood of surgery in acute severe UC.",
      claims: ["GI-TMC-001"],
    },
    {
      id: "perforation",
      kind: "complication",
      label: "Perforation and faecal peritonitis",
      from: [{ id: "dilatation", verb: "thins and stretches the wall until", type: "risk" }],
      why: "High wall tension causes ischaemia; perforation carries a high mortality.",
      claims: ["GI-TMC-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Acute severe ulcerative colitis", "Crohn colitis", "C. difficile", "Other infective colitis"] },
    { label: "Precipitants", items: ["Opioids", "Loperamide", "Anticholinergics", "Hypokalaemia", "Colonoscopy in severe colitis"] },
    { label: "Features", items: ["Fever", "Tachycardia", "Hypotension", "Distension", "Fewer stools", "Dilated colon on X-ray"] },
    { label: "Management", items: ["Resuscitate", "Stop culprit drugs", "Correct potassium", "Treat the cause", "Joint medical-surgical care", "Colectomy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Severe bloody diarrhoea that suddenly lessens", node: "dilatation", presents: ["diarrhoea", "bleeding-per-rectum"], claims: ["GI-TMC-001"] },
      { text: "Abdominal pain and swelling", node: "dilatation", presents: ["abdominal-pain", "abdominal-distension"] },
    ],
    signs: [
      { text: "Fever, tachycardia, hypotension", node: "toxicity", claims: ["GI-TMC-001", "GI-TMC-002"] },
      { text: "Distended, tender abdomen with reduced bowel sounds", node: "dilatation" },
      { text: "Rigidity and guarding if perforated", node: "perforation" },
    ],
    labs: [
      { text: "High CRP, low albumin, low potassium, high white cell count", node: "toxicity", claims: ["GI-TMC-001"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Abdominal X-ray",
        shows: {
          beginner: "An X-ray shows the large bowel blown up with gas.",
          student: "Colonic dilatation (diameter thresholds not checked here); repeat to monitor. NICE lists dilatation as a surgical risk marker in acute severe UC.",
        },
        node: "dilatation",
        claims: ["GI-TMC-001"],
      },
      { test: "FBC, U&E including potassium, CRP, albumin, lactate", shows: "Severity, electrolyte triggers and sepsis.", node: "toxicity", claims: ["GI-TMC-001"] },
    ],
    confirmatory: [
      { test: "Stool C. difficile toxin and culture", shows: "Identifies infective causes.", node: "colitis", claims: ["GI-TMC-002"] },
    ],
    definitive: [
      { test: "CT abdomen", shows: "Perforation, abscess or severity of colitis.", node: "perforation", claims: ["GI-TMC-002"] },
    ],
  },
  management: {
    immediate: [
      { action: "Resuscitate; joint care by gastroenterologist and colorectal surgeon; assess daily for surgery", claims: ["GI-TMC-001"] },
      { action: "Stop opioids, antimotility and anticholinergic drugs; correct potassium", claims: ["GI-TMC-002", "GI-TMC-010"] },
    ],
    firstLine: [
      { action: "Acute severe UC: IV corticosteroids; ciclosporin or surgery if little improvement within 72 hours or worsening", claims: ["GI-TMC-001"] },
      { action: "C. difficile: urgent specialist advice including surgery; oral vancomycin 500 mg four times daily with IV metronidazole (rectal vancomycin if ileus, by specialists)", claims: ["GI-TMC-002"] },
    ],
    definitive: [
      { action: "Colectomy for perforation, failure to improve, or worsening despite medical treatment", claims: ["GI-TMC-001", "GI-TMC-010"] },
    ],
    escalation: [
      { action: "Sepsis care and critical care support", claims: ["GI-TMC-010"] },
    ],
  },
  reasoning: [
    { answer: "Colonic muscle propels contents; in UC inflammation normally stays in the mucosa." },
    { answer: "Transmural inflammation paralyses the muscle; the colon dilates and wall tension rises." },
    { answer: "Fewer stools despite worse illness; fever, tachycardia, distension; risk of perforation." },
    { answer: "Known severe colitis, systemic toxicity, dilated colon on X-ray." },
    { answer: "Mechanical obstruction, pseudo-obstruction (no toxicity), volvulus." },
    { answer: "Hypotension, peritonism or rising lactate suggests perforation or ischaemia." },
    { answer: "Resuscitate, stop culprit drugs, treat the cause, early surgical decision." },
    { answer: "Do not be reassured by fewer stools; avoid loperamide and opioids; no colonoscopy." },
  ],
  twist: {
    change: "An 80-year-old man on antibiotics for pneumonia becomes hypotensive with a distended, silent abdomen; stool toxin test is positive.",
    consequence: "Life-threatening C. difficile infection with toxic megacolon: urgent specialist and surgical advice, high-dose oral vancomycin with IV metronidazole.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why stool frequency may fall as toxic megacolon develops.",
      prompt: "What has happened to the colonic muscle?",
      keyPoints: ["Inflammation becomes transmural", "Smooth muscle is paralysed", "Contents are no longer propelled", "So stool output falls while the colon fills"],
      model: "Transmural inflammation paralyses colonic smooth muscle, so contents are no longer propelled. Stool output falls while gas and fluid accumulate, making the colon dilate. Fewer stools here reflect paralysis, not recovery.",
      rule: "Quiet colon, sick patient: danger.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with acute severe UC on day 3 of IV steroids has a pulse of 120, temperature 38.8°C and a dilated transverse colon on X-ray.",
      prompt: "What is happening and who must be involved?",
      keyPoints: ["Toxic megacolon", "Tachycardia, fever and colonic dilatation raise likelihood of surgery", "Gastroenterologist and colorectal surgeon together", "Consider rescue therapy or colectomy"],
      model: "Toxic megacolon complicating acute severe UC. NICE lists tachycardia, pyrexia and colonic dilatation as raising the likelihood of surgery; the gastroenterologist and colorectal surgeon must manage him together and decide on rescue therapy or colectomy.",
      answerLabel: "Toxic megacolon: urgent joint medical-surgical care",
      rule: "Dilated colon in colitis: call the surgeon.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman with a severe UC flare becomes distended.",
      lead: "Which test should be avoided?",
      options: [
        { text: "Full colonoscopy", why: "Correct. Risk of perforation in severe colitis (textbook point)." },
        { text: "Abdominal X-ray", why: "Appropriate to look for dilatation.", errorType: "knowledge" },
        { text: "Serum potassium", why: "Appropriate; hypokalaemia worsens dilatation.", errorType: "knowledge" },
        { text: "Stool C. difficile test", why: "Appropriate.", errorType: "knowledge" },
        { text: "CRP and albumin", why: "Appropriate markers of severity.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Air insufflation and instrumentation can perforate a thin, dilated colon.",
      rule: "No scope in a swollen colon.",
    },
    q4: {
      kind: "management",
      stem: "A man with C. difficile colitis and early colonic dilatation is taking codeine and loperamide.",
      lead: "What should be done with these drugs?",
      options: [
        { text: "Stop both", why: "Correct. Antimotility drugs are not offered in C. difficile; they worsen stasis." },
        { text: "Increase loperamide", why: "Worsens dilatation.", errorType: "mechanism" },
        { text: "Switch codeine to morphine", why: "Still slows the gut.", errorType: "mechanism" },
        { text: "Continue: they control diarrhoea", why: "Diarrhoea control is not the goal.", errorType: "application" },
        { text: "Add an anticholinergic", why: "Worsens motility.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "NG199 1.1.8: do not offer antimotility medicines such as loperamide.",
      rule: "Stop what stops the gut.",
    },
    q5: {
      kind: "discrimination",
      stem: "An older man after hip surgery has a massively dilated colon but no fever, normal pulse, normal CRP and no colitis.",
      lead: "What is the more likely diagnosis?",
      options: [
        { text: "Acute colonic pseudo-obstruction", why: "Correct. Dilatation without colitis or toxicity." },
        { text: "Toxic megacolon", why: "Needs colitis and systemic toxicity.", errorType: "discrimination" },
        { text: "Acute severe UC", why: "No colitis.", errorType: "discrimination" },
        { text: "Perforated diverticulitis", why: "Would cause peritonitis and fever.", errorType: "discrimination" },
        { text: "Appendicitis", why: "Does not cause massive colonic dilatation.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Toxic megacolon is defined by inflammation plus systemic toxicity.",
      rule: "No colitis, no toxicity: not toxic megacolon.",
    },
  },
  levels: {
    "Severe colitis: ulcerative colitis, Crohn colitis or C. difficile": { beginner: "A badly inflamed large bowel" },
    "Inflammation spreads through the whole wall": { beginner: "Inflammation goes deep into the wall" },
    "Opioids, antimotility drugs, low potassium": { beginner: "Medicines that slow the gut, low potassium" },
    "Colon dilates and stops moving": { beginner: "The bowel stops moving and swells" },
    "Fever, tachycardia, hypotension, distension": { beginner: "High temperature, fast pulse, low blood pressure" },
    "Perforation and faecal peritonitis": { beginner: "The bowel bursts" },
  },
  enquiry: {
    opening: "Toxic megacolon became rarer as acute severe colitis was managed earlier and more aggressively. How early is early enough remains a judgement.",
    questions: [
      {
        question: "Can a score predict which people with acute severe colitis will need colectomy?",
        status: "emerging",
        answer: {
          beginner: "Doctors use signs like pulse, temperature and blood tests to guess, but no score is perfect.",
          student: "NICE lists features that raise the likelihood of surgery, such as more than 8 stools a day, fever, tachycardia, colonic dilatation and CRP above 45 mg/L.",
          advanced: "Day-3 indices combining stool frequency and CRP predict colectomy in cohorts; they guide but do not replace joint clinical judgement.",
        },
        discriminate: "Would people above a day-3 threshold who had early surgery do better than those who waited?",
        limits: "Randomising timing of surgery is ethically difficult.",
        claims: ["GI-TMC-001"],
      },
    ],
  },
  sources: [S.ng130, S.ng199, S.textbook],
  claims: [
    { id: "GI-TMC-001", text: "Acute severe UC: gastroenterologist and colorectal surgeon together; IV corticosteroids; ciclosporin or surgery if little improvement within 72 hours or worsening; assess surgery likelihood daily; increased likelihood with more than 8 stools a day, pyrexia, tachycardia, colonic dilatation on X-ray, low albumin, low Hb, high platelets, CRP above 45 mg/L.", source: "nice-ng130", locator: "Recommendations 1.2.21, 1.2.22, 1.2.24, 1.2.26, 1.2.27", review: "unreviewed" },
    { id: "GI-TMC-002", text: "C. difficile: no antimotility medicines; life-threatening infection includes hypotension, ileus, toxic megacolon; seek urgent specialist advice which may include surgery; vancomycin 500 mg orally four times daily with IV metronidazole; rectal vancomycin if ileus.", source: "nice-ng199", locator: "Recommendation 1.1.8, table 1 and terms", review: "unreviewed" },
    { id: "GI-TMC-010", text: "Mechanism and supportive care: transmural inflammation, nitric oxide-mediated muscle paralysis, hypokalaemia and anticholinergic precipitants, Laplace's law and perforation, colectomy indications, avoidance of colonoscopy.", source: "physiology-text", review: "unreviewed" },
  ],
};
