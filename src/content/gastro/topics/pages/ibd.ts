import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Inflammatory bowel disease (ulcerative colitis and Crohn disease).
 * Teaching draft, not clinically reviewed. NICE NG130 and NG129 read on 2026-12-17.
 */
export const ibd: TopicPage = {
  slug: "ibd",
  vignette: {
    text:
      "A 24-year-old woman has had bloody diarrhoea 6 to 7 times a day for 3 weeks, with urgency and cramping before she opens her bowels. She wakes at night to go. Stool cultures are negative. Her friend, also 24, has right lower abdominal pain, weight loss and painful ulcers in her mouth; she smokes.",
    question: "Two young women, two kinds of bowel inflammation. What decides which part of the gut is affected?",
    reveal:
      "The first likely has ulcerative colitis: continuous mucosal inflammation spreading up from the rectum, so blood and urgency dominate. The second suggests Crohn disease: patchy, full-thickness inflammation anywhere from mouth to anus, often the terminal ileum, so pain, weight loss and strictures or fistulae follow. Smoking worsens Crohn disease.",
  },
  summary: {
    beginner:
      "Inflammatory bowel disease is when the immune system keeps attacking the lining of the gut. Ulcerative colitis affects only the large bowel, starting at the bottom. Crohn disease can affect any part of the gut in patches.",
    student:
      "Ulcerative colitis (UC) is continuous mucosal inflammation from the rectum proximally (proctitis, left-sided, extensive). Crohn disease is patchy transmural inflammation anywhere in the gut, commonly ileocaecal, with skip lesions, granulomas, strictures and fistulae. Both cause diarrhoea and systemic upset with extra-intestinal features (joints, eyes, skin, liver). UC is treated first with aminosalicylates (topical for distal disease); Crohn flares with corticosteroids. Thiopurines maintain remission; biologics treat moderate-to-severe disease. Acute severe UC needs admission and IV corticosteroids.",
    advanced:
      "Both reflect a dysregulated immune response to gut microbes in genetically susceptible people (for example NOD2 variants in ileal Crohn disease). Transmural inflammation explains fistulae and strictures in Crohn disease; mucosal-only inflammation explains why UC can be cured by colectomy.",
  },
  normal: {
    beginner: "The gut lining is a thin wall that lets food in but keeps billions of bacteria out, while the immune system stays calm.",
    student:
      "A single epithelial layer with tight junctions and a mucus barrier separates the lumen from the lamina propria. Regulatory T cells and IL-10 keep tolerance to commensal bacteria. The colon reabsorbs water and sodium.",
    advanced: "Tolerance depends on balance between regulatory and effector (Th1, Th17) responses; TNF-alpha, IL-12/23 and integrin-mediated lymphocyte homing are the targets of current biologics.",
  },
  keyPoints: [
    "UC: continuous, from the rectum, mucosal. Crohn: patchy, anywhere, transmural.",
    "Mild-to-moderate proctitis or left-sided UC: topical aminosalicylate first.",
    "Crohn flare: conventional glucocorticosteroid monotherapy first.",
    "Check TPMT before azathioprine or mercaptopurine.",
    "Acute severe UC: admit, IV corticosteroids, assess daily for surgery.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Genetic susceptibility meets gut microbes",
      why: {
        beginner: "Genes and gut bacteria together push the immune system to attack the gut.",
        student: "Barrier defects and genetic variants lead to an inappropriate immune response to commensal flora. Smoking worsens Crohn disease.",
      },
      claims: ["GI-IBD-010", "GI-IBD-003"],
    },
    {
      id: "immune",
      kind: "process",
      label: "Persistent immune inflammation",
      from: [{ id: "trigger", verb: "switches on", type: "causes" }],
      why: "Effector T cells release cytokines such as TNF-alpha; tolerance fails.",
      claims: ["GI-IBD-010"],
    },
    {
      id: "uc",
      kind: "process",
      label: "UC: continuous mucosal inflammation from the rectum",
      from: [{ id: "immune", verb: "inflames the colonic mucosa in", type: "causes" }],
      predict: "If only the mucosa of the rectum is inflamed, what will the patient notice first?",
      why: "Crypt abscesses and ulcers in the mucosa, starting in the rectum and extending proximally without gaps.",
      claims: ["GI-IBD-010"],
    },
    {
      id: "crohn",
      kind: "process",
      label: "Crohn: patchy transmural inflammation anywhere",
      from: [{ id: "immune", verb: "inflames the full wall in", type: "causes" }],
      why: "Skip lesions, granulomas and full-thickness inflammation, most often in the terminal ileum.",
      claims: ["GI-IBD-010"],
    },
    {
      id: "bloody",
      kind: "symptom",
      label: "Bloody diarrhoea, urgency, tenesmus",
      from: [{ id: "uc", verb: "ulcerates the rectal lining", type: "causes" }],
      why: "An inflamed rectum bleeds, cannot store stool and signals urgency.",
      claims: ["GI-IBD-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Abdominal pain, weight loss, diarrhoea",
      from: [{ id: "crohn", verb: "inflames and narrows the ileum", type: "causes" }],
      why: "Ileal inflammation causes pain and malabsorption (including B12 and bile acids). NICE lists weight loss, pain and diarrhoea as relapse symptoms.",
      claims: ["GI-IBD-003"],
    },
    {
      id: "fistula",
      kind: "complication",
      label: "Strictures, fistulae and perianal disease",
      from: [{ id: "crohn", verb: "penetrates the wall", type: "risk" }],
      why: "Transmural inflammation tunnels into neighbouring structures or scars into strictures.",
      claims: ["GI-IBD-010", "GI-IBD-004"],
    },
    {
      id: "systemic",
      kind: "sign",
      label: "Extra-intestinal features",
      from: [{ id: "immune", verb: "spills over into", type: "causes" }],
      why: "Arthritis, uveitis or episcleritis, erythema nodosum, pyoderma gangrenosum, mouth ulcers; primary sclerosing cholangitis especially with UC.",
      claims: ["GI-IBD-010"],
    },
    {
      id: "severe",
      kind: "complication",
      label: "Acute severe colitis and toxic dilatation",
      from: [{ id: "uc", verb: "can escalate to", type: "worsens" }],
      why: "More than 8 stools a day, fever, tachycardia, colonic dilatation, low albumin or CRP above 45 mg/L raise the likelihood of needing surgery (NICE).",
      claims: ["GI-IBD-002"],
    },
    {
      id: "cancer",
      kind: "complication",
      label: "Colorectal cancer risk",
      from: [{ id: "uc", verb: "raises over years", type: "risk" }],
      why: "Long-standing colitis raises colorectal cancer risk; NICE asks for information and colonoscopic surveillance.",
      claims: ["GI-IBD-001"],
    },
  ],
  mindMap: [
    { label: "Ulcerative colitis", items: ["Rectum upwards", "Continuous", "Mucosal", "Bloody diarrhoea", "PSC link", "Colectomy removes the disease"] },
    { label: "Crohn disease", items: ["Mouth to anus", "Skip lesions", "Transmural", "Granulomas", "Fistulae and strictures", "Smoking worsens"] },
    { label: "Tests", items: ["Stool culture, C. difficile", "Faecal calprotectin", "Colonoscopy and biopsy", "MRI small bowel", "CRP, albumin, Hb"] },
    { label: "UC treatment", items: ["Topical aminosalicylate", "Oral aminosalicylate", "Corticosteroids", "Thiopurines", "Biologics, JAK inhibitors", "Colectomy"] },
    { label: "Crohn treatment", items: ["Glucocorticosteroid", "Budesonide", "Azathioprine after TPMT", "Methotrexate", "Infliximab, adalimumab", "Stop smoking", "Surgery"] },
  ],
  presentation: {
    symptoms: [
      { text: "Bloody diarrhoea with urgency", node: "bloody", presents: ["diarrhoea", "bleeding-per-rectum"] },
      { text: "Change in bowel habit, waking at night", node: "bloody", presents: ["bowel-habit-change"] },
      { text: "Abdominal pain and weight loss", node: "pain", presents: ["abdominal-pain", "weight-loss"], claims: ["GI-IBD-003"] },
      { text: "Perianal pain or discharge", node: "fistula", presents: ["perianal-symptoms"] },
    ],
    signs: [
      { text: "Fever and tachycardia in a severe flare", node: "severe", claims: ["GI-IBD-002"] },
      { text: "Right iliac fossa mass (Crohn)", node: "crohn", presents: ["abdominal-mass"] },
      { text: "Mouth ulcers, red eye, swollen joints, erythema nodosum", node: "systemic" },
    ],
    labs: [
      { text: "Raised CRP, low albumin, low Hb, high platelets", node: "severe", claims: ["GI-IBD-002"] },
      { text: "Raised faecal calprotectin (gut inflammation)", node: "immune" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Stool culture and C. difficile testing",
        shows: {
          beginner: "Checks the diarrhoea is not caused by an infection.",
          student: "Infection must be excluded before calling a flare; infection can also trigger a flare.",
        },
        node: "trigger",
      },
      { test: "Bloods: FBC, CRP, albumin, LFTs", shows: "Activity and severity; abnormal LFTs may suggest PSC.", node: "severe", claims: ["GI-IBD-002"] },
      { test: "Faecal calprotectin", shows: "Raised in gut inflammation; helps separate IBD from IBS (threshold not checked here).", node: "immune" },
    ],
    confirmatory: [
      { test: "Colonoscopy with biopsies", shows: "Continuous mucosal disease from the rectum (UC) or patchy ulcers, skip lesions and granulomas (Crohn).", node: "uc" },
    ],
    definitive: [
      { test: "MRI small bowel or pelvis", shows: "Small bowel extent, strictures and perianal fistulae in Crohn disease.", node: "fistula" },
      { test: "Abdominal X-ray in acute severe colitis", shows: "Colonic dilatation predicts need for surgery.", node: "severe", claims: ["GI-IBD-002"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute severe UC: admit, IV corticosteroids, gastroenterologist and colorectal surgeon together; assess surgery likelihood on admission and daily", claims: ["GI-IBD-002"] },
      { action: "No improvement within 72 hours of IV corticosteroids: consider adding IV ciclosporin or surgery", claims: ["GI-IBD-002"] },
    ],
    firstLine: [
      { action: "UC proctitis or left-sided, mild to moderate: topical aminosalicylate; add oral aminosalicylate if no remission in 4 weeks", claims: ["GI-IBD-001"] },
      { action: "UC extensive, mild to moderate: topical plus high-dose oral aminosalicylate", claims: ["GI-IBD-001"] },
      { action: "Crohn first presentation or single flare in 12 months: conventional glucocorticosteroid monotherapy; budesonide for ileocaecal disease if steroids unsuitable", claims: ["GI-IBD-003"] },
      { action: "Crohn: advise and support stopping smoking", claims: ["GI-IBD-003"] },
    ],
    definitive: [
      { action: "Maintain UC remission: oral aminosalicylate; azathioprine or mercaptopurine after 2 or more steroid-treated flares in 12 months", claims: ["GI-IBD-001"] },
      { action: "Crohn add-on: azathioprine or mercaptopurine after TPMT check (not if deficient); methotrexate if intolerant", claims: ["GI-IBD-004"] },
      { action: "Do not use azathioprine, mercaptopurine or methotrexate alone to induce Crohn remission", claims: ["GI-IBD-004"] },
    ],
    escalation: [
      { action: "Severe active Crohn not responding to conventional therapy: infliximab or adalimumab, reassessed at least every 12 months", claims: ["GI-IBD-004"] },
      { action: "Moderate-to-severe UC after conventional failure: biologics or small molecules per NICE appraisals (MHRA JAK inhibitor advice)", claims: ["GI-IBD-001"] },
    ],
  },
  reasoning: [
    { answer: "The gut lining is a barrier; immune tolerance keeps the response to gut bacteria quiet." },
    { answer: "Tolerance fails: persistent immune inflammation, mucosal in UC, transmural and patchy in Crohn disease." },
    { answer: "Rectal inflammation gives blood and urgency; ileal transmural inflammation gives pain, weight loss, strictures and fistulae." },
    { answer: "Young adult, chronic diarrhoea (bloody in UC), nocturnal symptoms, weight loss, extra-intestinal features." },
    { answer: "Infective colitis (including C. difficile), IBS, coeliac disease, colorectal cancer, ischaemic colitis." },
    { answer: "Fever, tachycardia, more than 8 stools a day or colonic dilatation means acute severe colitis." },
    { answer: "UC: aminosalicylates by extent, steroids, thiopurines, biologics. Crohn: steroids, then thiopurines after TPMT, biologics, stop smoking." },
    { answer: "Exclude infection; check TPMT; do not give budesonide or aminosalicylates for severe Crohn flares." },
  ],
  twist: {
    change: "The first woman now has 10 bloody stools a day, temperature 38.4°C, pulse 112 and a CRP of 90 mg/L.",
    consequence: "Acute severe UC. Admit, IV corticosteroids, joint gastroenterology and surgical care, abdominal X-ray, and daily assessment of surgery likelihood; if little improvement in 72 hours, consider ciclosporin or surgery.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why Crohn disease causes fistulae but ulcerative colitis usually does not.",
      prompt: "Think about how deep the inflammation goes.",
      keyPoints: ["Crohn inflammation is transmural", "Full-thickness ulcers can tunnel through the wall", "They connect to skin, bladder, vagina or other loops", "UC is limited to the mucosa"],
      model: "Crohn inflammation goes through the full thickness of the bowel wall, so deep fissuring ulcers can tunnel into neighbouring structures and form fistulae. UC inflammation stays in the mucosa, so it bleeds but rarely penetrates.",
      rule: "Depth decides fistulae.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old has had 6 weeks of bloody diarrhoea with urgency. Sigmoidoscopy shows continuous inflammation from the anal verge to 20 cm with no normal mucosa in between.",
      prompt: "What is the likely diagnosis and extent?",
      keyPoints: ["Continuous from the rectum", "Mucosal inflammation", "Ulcerative colitis", "Proctosigmoiditis or left-sided extent"],
      model: "Ulcerative colitis involving the rectum and sigmoid (proctosigmoiditis): continuous inflammation starting at the rectum. Infection should still be excluded with stool tests.",
      answerLabel: "Ulcerative colitis, proctosigmoiditis",
      rule: "Starts at the rectum, no gaps: UC.",
    },
    q3: {
      kind: "investigation",
      stem: "A man with Crohn disease needs a second steroid course this year. Azathioprine is planned.",
      lead: "What must be checked first?",
      options: [
        { text: "Thiopurine methyltransferase (TPMT) activity", why: "Correct. NG129 1.2.8." },
        { text: "Faecal calprotectin", why: "Measures inflammation, not drug safety.", errorType: "knowledge" },
        { text: "Serum amylase", why: "Not the pre-treatment check.", errorType: "knowledge" },
        { text: "HLA-B27", why: "Not relevant to thiopurine dosing.", errorType: "discrimination" },
        { text: "Nothing: start the full dose", why: "Deficient TPMT risks severe bone marrow suppression.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Do not offer azathioprine or mercaptopurine if TPMT is deficient; lower dose if below normal. Monitor for neutropenia even with normal TPMT.",
      rule: "TPMT before thiopurines.",
    },
    q4: {
      kind: "management",
      stem: "A woman has a mild-to-moderate first flare of proctitis.",
      lead: "What is first-line treatment?",
      options: [
        { text: "Topical aminosalicylate", why: "Correct. NG130 1.2.1." },
        { text: "Oral prednisolone", why: "Corticosteroids come later or if aminosalicylates are not tolerated.", errorType: "sequencing" },
        { text: "Infliximab", why: "For moderate-to-severe disease after conventional treatment.", errorType: "threshold" },
        { text: "Azathioprine", why: "A maintenance drug, not first-line induction.", errorType: "knowledge" },
        { text: "Oral aminosalicylate alone", why: "Less effective than topical for proctitis; used if topical declined.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Topical first; add oral aminosalicylate if no remission within 4 weeks.",
      rule: "Distal disease: treat from below.",
    },
    q5: {
      kind: "discrimination",
      stem: "A man with Crohn disease has a severe flare: fever, weight loss, severe pain and 6 loose stools a day.",
      lead: "Which induction treatment should NOT be offered?",
      options: [
        { text: "Budesonide", why: "Correct. NG129 1.2.5: not for severe presentations." },
        { text: "Intravenous hydrocortisone", why: "A conventional glucocorticosteroid; appropriate.", errorType: "knowledge" },
        { text: "Prednisolone", why: "A conventional glucocorticosteroid; appropriate.", errorType: "knowledge" },
        { text: "Methylprednisolone", why: "A conventional glucocorticosteroid; appropriate.", errorType: "knowledge" },
        { text: "Assessment for infliximab if conventional therapy fails", why: "Appropriate escalation.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Do not offer budesonide or aminosalicylates for severe presentations or exacerbations.",
      rule: "Severe Crohn: conventional steroids, not budesonide.",
    },
  },
  levels: {
    "Genetic susceptibility meets gut microbes": { beginner: "Genes and gut bacteria" },
    "Persistent immune inflammation": { beginner: "The immune system keeps attacking" },
    "UC: continuous mucosal inflammation from the rectum": { beginner: "Ulcerative colitis: lining inflamed from the bottom up" },
    "Crohn: patchy transmural inflammation anywhere": { beginner: "Crohn disease: deep patches anywhere in the gut" },
    "Bloody diarrhoea, urgency, tenesmus": { beginner: "Bloody runny poo and rushing to the toilet" },
    "Abdominal pain, weight loss, diarrhoea": { beginner: "Tummy pain, weight loss, runny poo" },
    "Strictures, fistulae and perianal disease": { beginner: "Narrowing, tunnels and bottom problems" },
    "Extra-intestinal features": { beginner: "Problems outside the gut" },
    "Acute severe colitis and toxic dilatation": { beginner: "A dangerous, severe flare" },
    "Colorectal cancer risk": { beginner: "Higher bowel cancer risk" },
  },
  enquiry: {
    opening: "Inflammatory bowel disease has become much more common in countries as they industrialise. Something in modern life matters.",
    questions: [
      {
        question: "Why does smoking worsen Crohn disease but seem to lower the risk of ulcerative colitis?",
        status: "debated",
        answer: {
          beginner: "Nobody fully knows. Smoking affects the gut lining and immune system differently in the two diseases.",
          student: "Proposed explanations involve nicotine effects on colonic mucus and smooth muscle, and different immune pathways in the small bowel and colon.",
          advanced: "Epidemiology is consistent, but mechanisms remain uncertain; nicotine patches have been tried in UC with limited benefit and side effects. Smoking is never recommended.",
        },
        discriminate: "If nicotine itself protects the colon, would nicotine without tobacco reduce UC flares?",
        limits: "Smokers differ from non-smokers in many ways, and people who stop smoking may change other habits.",
        claims: ["GI-IBD-003"],
      },
    ],
  },
  sources: [S.ng130, S.ng129, S.textbook],
  claims: [
    { id: "GI-IBD-001", text: "UC: topical aminosalicylate first for mild-to-moderate proctitis and left-sided disease, add oral if no remission in 4 weeks; extensive: topical plus high-dose oral; maintain with oral aminosalicylate; thiopurines after 2 or more steroid-treated flares in 12 months; biologics and small molecules per appraisals; give information on cancer risk and surveillance.", source: "nice-ng130", locator: "Recommendations 1.1.3, 1.2.1, 1.2.2, 1.2.6, 1.2.11, 1.2.15, 1.4.2, 1.4.4", review: "unreviewed" },
    { id: "GI-IBD-002", text: "Acute severe UC: gastroenterologist and colorectal surgeon; IV corticosteroids; ciclosporin or surgery if little improvement in 72 hours; assess surgery likelihood daily; risk features include more than 8 stools a day, pyrexia, tachycardia, colonic dilatation, low albumin, low Hb, high platelets, CRP above 45 mg/L.", source: "nice-ng130", locator: "Recommendations 1.2.21, 1.2.22, 1.2.24, 1.2.26, 1.2.27", review: "unreviewed" },
    { id: "GI-IBD-003", text: "Crohn: conventional glucocorticosteroid monotherapy for first presentation or single flare in 12 months; budesonide for distal ileal, ileocaecal or right colonic disease if steroids unsuitable; smoking cessation advice; relapse symptoms include weight loss, pain, diarrhoea.", source: "nice-ng129", locator: "Recommendations 1.1.4, 1.2.1, 1.2.3, 1.3.3", review: "unreviewed" },
    { id: "GI-IBD-004", text: "Crohn: no budesonide or aminosalicylate for severe flares; no thiopurine or methotrexate monotherapy for induction; add thiopurine after TPMT check if 2 or more flares or steroids cannot be tapered; infliximab or adalimumab for severe active disease after conventional therapy, infliximab for fistulising disease; reassess at least every 12 months.", source: "nice-ng129", locator: "Recommendations 1.2.5 to 1.2.8, 1.2.12, 1.2.15, 1.2.16", review: "unreviewed" },
    { id: "GI-IBD-010", text: "Mechanism: barrier and immune dysregulation to commensal microbes, mucosal continuous UC versus transmural patchy Crohn, fistulae, extra-intestinal manifestations, PSC association.", source: "physiology-text", review: "unreviewed" },
  ],
};
