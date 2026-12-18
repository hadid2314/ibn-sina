import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Rectal prolapse as a presentation (a lump protruding from the anus). Presentation page.
 * Teaching draft from general UK teaching, not checked against NICE or other UK guidance and not clinically reviewed.
 */
export const rectalProlapsePresentation: TopicPage = {
  slug: "rectal-prolapse-presentation",
  vignette: {
    text:
      "An 81-year-old woman says that for a year 'something comes down' from her back passage when she strains on the toilet. At first it went back by itself; now she has to push it back with her fingers. She has mucus on her underwear and sometimes cannot hold her stool. She has had lifelong constipation and three vaginal deliveries. Asked to strain, a red, moist cylinder with circular folds protrudes several centimetres from the anus.",
    question: "What is coming down, how do you tell it from other anal lumps, and what should be done?",
    reveal:
      "Full-thickness rectal prolapse: the whole wall of the rectum turns inside out through the anus. Concentric (circular) folds distinguish it from prolapsing haemorrhoids or mucosal prolapse, which show radial folds. Treat constipation and avoid straining, assess continence and fitness, and refer to a colorectal surgeon; an irreducible, dusky prolapse is an emergency.",
  },
  summary: {
    beginner:
      "The rectum is the last part of the bowel. Normally muscles and tissues hold it in place. If they weaken, usually with age, childbirth and years of straining, the rectum can slide out through the back passage. People notice a lump, mucus, bleeding or leakage. Most need an operation, and a prolapse that will not go back in needs urgent help.",
    student:
      "A lump protruding from the anus may be full-thickness rectal prolapse (concentric folds, often several centimetres, most often in older women with pelvic floor weakness and chronic straining), mucosal prolapse or prolapsing haemorrhoids (radial folds, shorter), or a prolapsing polyp or tumour. Associated: faecal incontinence (stretched sphincters), constipation, mucus discharge, bleeding and solitary rectal ulcer. In children, prolapse is usually mucosal and linked to constipation, diarrhoea or cystic fibrosis. Assess by examination while straining, DRE for sphincter tone and endoscopy to exclude a lead point. Treatment: manage constipation, then surgery: abdominal rectopexy for fitter patients or a perineal procedure (Delorme or Altemeier) for frailer ones. Irreducible or ischaemic prolapse needs urgent surgical review.",
    advanced:
      "Prolapse is thought to begin as an internal intussusception of the rectal wall that progresses outwards. Pelvic floor descent, a deep pouch of Douglas, a redundant sigmoid and a lax mesorectum are frequent associations, and coexisting uterovaginal prolapse is common, so a multidisciplinary pelvic floor assessment is sensible. Abdominal repairs recur less often but carry the risks of abdominal surgery; perineal repairs suit frail patients at the cost of higher recurrence.",
  },
  normal: {
    beginner: "The rectum is held in place by the muscles of the pelvic floor and the tissues around it, and the anal muscles keep the exit closed.",
    student:
      "The rectum is fixed by the mesorectum, lateral ligaments and its sacral attachment; the levator ani and puborectalis support it from below, and the internal and external anal sphincters maintain continence.",
    advanced: "Straining raises intra-abdominal pressure while the pelvic floor relaxes; normally the anorectal angle and fixation prevent the wall from telescoping.",
  },
  keyPoints: [
    "Concentric folds: full-thickness rectal prolapse. Radial folds: mucosal prolapse or haemorrhoids.",
    "Typical patient: older woman, chronic straining, pelvic floor weakness, multiple vaginal births.",
    "Faecal incontinence is common because the prolapse stretches the sphincters.",
    "Examine while the patient strains, and use endoscopy to exclude a lead point such as a tumour.",
    "Child with rectal prolapse: consider cystic fibrosis.",
  ],
  mechanism: [
    {
      id: "support",
      kind: "trigger",
      label: "Rectum held by mesorectum, pelvic floor and sphincters",
      why: {
        beginner: "Tissues and muscles hold the rectum in place, like guy ropes and a sling.",
        student: "Fixation by mesorectum and sacral attachment, support from levator ani, closure by the sphincters.",
      },
      claims: ["GIP-RPRO-010"],
    },
    {
      id: "telescope",
      kind: "process",
      label: "Weak support and straining let the whole rectal wall telescope out",
      from: [{ id: "support", verb: "with age, childbirth and chronic straining,", type: "causes" }],
      predict: "If the full thickness of the rectum turns inside out, what pattern of folds would you expect to see?",
      why: {
        beginner: "Years of pushing and weak muscles let the rectum slide down and turn inside out.",
        student: "Internal intussusception progresses to external, full-thickness prolapse.",
      },
      claims: ["GIP-RPRO-010"],
    },
    {
      id: "concentric",
      kind: "sign",
      label: "Long protrusion with concentric folds",
      from: [{ id: "telescope", verb: "is seen as", type: "reveals" }],
      why: {
        beginner: "A red tube with rings around it comes out, often several centimetres long.",
        student: "The whole wall is everted, so the mucosa forms circular folds; a double wall can be felt between finger and thumb.",
      },
      claims: ["GIP-RPRO-010"],
    },
    {
      id: "incontinence",
      kind: "symptom",
      label: "Faecal incontinence, mucus and bleeding",
      from: [{ id: "telescope", verb: "stretches the sphincters, causing", type: "causes" }],
      why: {
        beginner: "The stretched muscles leak stool and the exposed lining makes mucus and bleeds.",
        student: "Repeated prolapse dilates the anal canal and damages the pudendal nerves; exposed mucosa secretes mucus and ulcerates.",
      },
      claims: ["GIP-RPRO-010"],
    },
    {
      id: "mucosal",
      kind: "process",
      label: "Only the lining or the anal cushions slide down",
      from: [{ id: "support", verb: "if only the mucosa is loose,", type: "causes" }],
      why: {
        beginner: "Sometimes only the inner lining or the piles come down, not the whole wall.",
        student: "Mucosal prolapse and prolapsing haemorrhoids; common in children, where the rectum is straighter and less fixed.",
      },
      claims: ["GIP-RPRO-010"],
    },
    {
      id: "radial",
      kind: "sign",
      label: "Short protrusion with radial folds",
      from: [{ id: "mucosal", verb: "is seen as", type: "reveals" }],
      why: {
        beginner: "A smaller lump with grooves running outwards like spokes.",
        student: "Radial folds and a short protrusion; haemorrhoids appear as separate cushions.",
      },
      claims: ["GIP-RPRO-010"],
    },
    {
      id: "leadpoint",
      kind: "process",
      label: "A polyp or tumour drags the wall down",
      from: [{ id: "support", verb: "if a mass acts as a lead point,", type: "causes" }],
      why: {
        beginner: "A growth can pull the bowel lining down with it.",
        student: "A pedunculated polyp or rectal cancer can prolapse or act as the lead point of an intussusception.",
      },
      claims: ["GIP-RPRO-010"],
    },
    {
      id: "scope",
      kind: "lab",
      label: "Endoscopy: polyp, tumour or solitary rectal ulcer",
      from: [{ id: "leadpoint", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A camera test looks inside for a growth or ulcer.",
        student: "Flexible sigmoidoscopy or colonoscopy before surgery excludes a neoplastic lead point; biopsy ulcers.",
      },
      claims: ["GIP-RPRO-010", "GIP-RPRO-020"],
    },
    {
      id: "strangulation",
      kind: "complication",
      label: "Incarceration and strangulation",
      from: [{ id: "telescope", verb: "if it cannot be reduced, leads to", type: "risk" }],
      why: {
        beginner: "If it gets stuck outside, it swells, loses its blood supply and can die.",
        student: "Oedema prevents reduction; venous congestion progresses to ischaemia and necrosis (dusky or black mucosa).",
      },
      claims: ["GIP-RPRO-010", "GIP-RPRO-020"],
    },
  ],
  mindMap: [
    { label: "Full-thickness prolapse", items: ["Older women", "Chronic straining", "Multiparity", "Pelvic floor weakness", "Psychiatric illness or learning disability (association)"] },
    { label: "Mucosal or haemorrhoidal", items: ["Prolapsing haemorrhoids", "Mucosal prolapse", "Children"] },
    { label: "Lead point", items: ["Polyp", "Rectal cancer"] },
    { label: "In children", items: ["Constipation", "Diarrhoea", "Cystic fibrosis", "Malnutrition"] },
    { label: "Red flags", items: ["Irreducible", "Dusky or black mucosa", "Severe pain", "Weight loss or anaemia", "Mass on DRE"] },
    { label: "Key tests", items: ["Examine while straining", "DRE", "Flexible endoscopy", "Sweat test in a child", "Defecating proctogram if internal"] },
  ],
  presentation: {
    symptoms: [
      { text: "Lump protruding from the anus on straining; may need manual reduction", node: "telescope" },
      { text: "Faecal incontinence or soiling", node: "incontinence", presents: ["faecal-incontinence"] },
      { text: "Mucus discharge and bright red bleeding", node: "incontinence", presents: ["bleeding-per-rectum"] },
      { text: "Constipation and a feeling of incomplete emptying", node: "telescope", presents: ["constipation-presentation"] },
      { text: "Ask about vaginal or bladder prolapse symptoms", node: "support", presents: ["vaginal-prolapse-presentation"] },
    ],
    signs: [
      { text: "Concentric folds, long protrusion", node: "concentric" },
      { text: "Radial folds, short protrusion or separate cushions", node: "radial" },
      { text: "Patulous anus and weak squeeze on DRE", node: "incontinence" },
      { text: "Oedematous, dusky or black prolapse that will not reduce", node: "strangulation" },
    ],
    labs: [
      { text: "Endoscopy for lead point or ulcer; FBC if bleeding", node: "scope" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Examination including on straining (seated or squatting) and DRE",
        shows: {
          beginner: "Seeing the prolapse come down shows what it is.",
          student: "Concentric versus radial folds, length of protrusion, sphincter tone and squeeze, and any mass.",
        },
        node: "concentric",
        claims: ["GIP-RPRO-020"],
      },
      { test: "FBC", shows: "Anaemia from bleeding or a hidden tumour.", node: "incontinence", claims: ["GIP-RPRO-020"] },
    ],
    confirmatory: [
      { test: "Flexible sigmoidoscopy or colonoscopy", shows: "Excludes a polyp or cancer acting as a lead point; shows solitary rectal ulcer.", node: "scope", claims: ["GIP-RPRO-020"] },
      { test: "Sweat test in a child with rectal prolapse", shows: "Screens for cystic fibrosis.", node: "mucosal", claims: ["GIP-RPRO-020"] },
    ],
    definitive: [
      { test: "Defecating proctography and anorectal physiology", shows: "Internal intussusception when the history suggests prolapse that cannot be shown; sphincter function before surgery.", node: "telescope", claims: ["GIP-RPRO-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Irreducible prolapse: urgent surgical review; gentle manual reduction with analgesia; reducing oedema (for example with sugar) is a traditional aid", claims: ["GIP-RPRO-020"] },
      { action: "Dusky, black or ulcerated prolapse that will not reduce: treat as strangulation; emergency surgery", claims: ["GIP-RPRO-020"] },
    ],
    firstLine: [
      { action: "Treat constipation and avoid straining: fibre, fluids, laxatives, toileting posture", claims: ["GIP-RPRO-020"] },
      { action: "Children: treat constipation or diarrhoea; most mucosal prolapse resolves; screen for cystic fibrosis", claims: ["GIP-RPRO-020"] },
    ],
    definitive: [
      { action: "Full-thickness prolapse: colorectal surgical referral; abdominal (often laparoscopic) rectopexy for fitter patients", claims: ["GIP-RPRO-020"] },
      { action: "Frail patients: perineal procedure (Delorme or Altemeier), accepting a higher recurrence", claims: ["GIP-RPRO-020"] },
    ],
    escalation: [
      { action: "Mass, weight loss or anaemia: suspected cancer pathway", claims: ["GIP-RPRO-020"] },
      { action: "Coexisting vaginal or urinary prolapse or incontinence: pelvic floor multidisciplinary assessment", claims: ["GIP-RPRO-020"] },
    ],
  },
  reasoning: [
    { answer: "The rectum is fixed and supported by the mesorectum and pelvic floor; the sphincters keep the canal closed." },
    { answer: "Weak support and straining let the wall telescope, or only the mucosa or cushions slide, or a mass drags the wall." },
    { answer: "The prolapse stretches the sphincters, causing incontinence; exposed mucosa bleeds and secretes mucus; a stuck prolapse can strangulate." },
    { answer: "A lump on straining, often needing manual reduction, with mucus, bleeding, soiling and constipation." },
    { answer: "Most likely: prolapsing haemorrhoids, full-thickness rectal prolapse, mucosal prolapse. Do not miss: prolapsing tumour or polyp, strangulated prolapse." },
    { answer: "Irreducible, dusky or black prolapse; severe pain; mass, weight loss or anaemia." },
    { answer: "Reduce and relieve constipation now; repair the support surgically, choosing the approach by fitness." },
    { answer: "Strangulation, a tumour on endoscopy, a child (cystic fibrosis) or coexisting pelvic organ prolapse change the plan." },
  ],
  twist: {
    change: "The prolapse in the same woman has been out for twelve hours, will not go back and has turned dark purple.",
    consequence: "This is an incarcerated prolapse at risk of strangulation: she needs urgent surgical assessment, analgesia and an attempt at reduction, with emergency resection if the bowel is not viable.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why full-thickness rectal prolapse often causes faecal incontinence.",
      prompt: "Think about what the prolapse does to the sphincters and nerves.",
      keyPoints: ["Repeated eversion stretches the anal canal", "Internal sphincter tone falls", "Traction injures the pudendal nerves", "Mucus and stool leak past a patulous anus"],
      model: "Each time the rectum prolapses it dilates the anal canal, lowering resting tone, and the traction can injure the pudendal nerves that supply the external sphincter. The patulous anus leaks mucus and stool. Continence may improve after repair but does not always recover.",
      rule: "Stretched sphincter, leaky anus.",
    },
    q2: {
      kind: "recognition",
      stem: "A 75-year-old man has had a prolapse out for a day. It is swollen, purple-black and cannot be reduced. He is in severe pain.",
      prompt: "What is happening and what is needed?",
      keyPoints: ["Incarcerated prolapse", "Venous congestion to ischaemia", "Strangulation", "Emergency surgical review"],
      model: "An incarcerated rectal prolapse becoming strangulated. He needs emergency surgical review, analgesia and fluids; non-viable bowel needs resection.",
      answerLabel: "Strangulated prolapse",
      rule: "Black and stuck: theatre.",
    },
    q3: {
      kind: "discrimination",
      stem: "On straining, a 70-year-old woman's anus shows a protrusion of several centimetres with circular folds.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Full-thickness rectal prolapse", why: "Correct. Concentric folds and a long protrusion." },
        { text: "Prolapsing internal haemorrhoids", why: "Show radial folds or separate cushions and are shorter.", errorType: "discrimination" },
        { text: "Mucosal prolapse", why: "Radial folds and a short protrusion.", errorType: "discrimination" },
        { text: "Anal skin tag", why: "A fixed fold of skin that does not protrude on straining.", errorType: "knowledge" },
        { text: "Perianal abscess", why: "A tender swelling, not a protrusion.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Concentric folds mean the whole wall has everted.",
      rule: "Circles: full thickness. Spokes: mucosa.",
    },
    q4: {
      kind: "investigation",
      stem: "A 4-year-old has a second episode of rectal prolapse. He has had poor weight gain and frequent chest infections.",
      lead: "Which test is most important?",
      options: [
        { text: "Sweat test", why: "Correct. Cystic fibrosis is an important cause of rectal prolapse in children." },
        { text: "Colonoscopy", why: "Not the first test in a child with this history.", errorType: "sequencing" },
        { text: "Anorectal manometry", why: "Does not address the likely underlying cause.", errorType: "application" },
        { text: "Coeliac serology alone", why: "Malabsorption fits, but recurrent chest infections point to cystic fibrosis.", errorType: "discrimination" },
        { text: "No test; reassure", why: "Recurrent prolapse with poor growth and chest infections needs investigation.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Prolapse, faltering growth and chest infections together suggest cystic fibrosis.",
      rule: "Child with prolapse: think CF.",
    },
    q5: {
      kind: "management",
      stem: "An 88-year-old frail woman with heart failure has a symptomatic full-thickness rectal prolapse.",
      lead: "Which operation is most appropriate?",
      options: [
        { text: "Perineal procedure such as Delorme", why: "Correct. Avoids an abdominal operation in a frail patient." },
        { text: "Open abdominal rectopexy with sigmoid resection", why: "Lower recurrence, but higher operative risk in a frail patient.", errorType: "application" },
        { text: "Rubber band ligation", why: "A treatment for haemorrhoids.", errorType: "knowledge" },
        { text: "Lateral internal sphincterotomy", why: "Treats fissures and would worsen continence.", errorType: "mechanism" },
        { text: "Pelvic floor exercises as definitive treatment", why: "Supportive only; they do not correct full-thickness prolapse.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Match the operation to fitness: abdominal repair for the fit, perineal for the frail.",
      rule: "Frail: from below.",
    },
  },
  levels: {
    "Rectum held by mesorectum, pelvic floor and sphincters": { beginner: "Tissues and muscles hold the rectum in" },
    "Weak support and straining let the whole rectal wall telescope out": { beginner: "The rectum slides out" },
    "Long protrusion with concentric folds": { beginner: "A long lump with rings" },
    "Faecal incontinence, mucus and bleeding": { beginner: "Leaking, mucus and blood" },
    "Only the lining or the anal cushions slide down": { beginner: "Only the lining comes down" },
    "Short protrusion with radial folds": { beginner: "A short lump with spokes" },
    "A polyp or tumour drags the wall down": { beginner: "A growth pulls it down" },
    "Endoscopy: polyp, tumour or solitary rectal ulcer": { beginner: "A camera looks for a growth" },
    "Incarceration and strangulation": { beginner: "It gets stuck and loses blood supply" },
  },
  enquiry: {
    opening: "Rectal prolapse is far more common in older women than in men, yet childbirth does not explain all of it.",
    questions: [
      {
        question: "Is internal intussusception the first stage of every external rectal prolapse?",
        status: "debated",
        answer: {
          beginner: "Doctors think the bowel first folds inside itself and only later comes out, but not everyone with an inside fold goes on to a full prolapse.",
          student: "Imaging shows internal intussusception in many people with external prolapse, supporting a progression model; but internal intussusception is also seen in people without symptoms and often does not progress.",
          advanced: "Why some intussusceptions progress, and how much pelvic floor neuropathy, connective tissue and straining each contribute, is unresolved; prolapse in nulliparous women and in men points to factors beyond obstetric injury.",
        },
        discriminate: "Following people with internal intussusception on imaging over years would show who progresses and what predicts it.",
        limits: "Imaging studies are small, selected from symptomatic clinics and use differing definitions.",
        claims: ["GIP-RPRO-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-RPRO-010", text: "Rectal support anatomy, full-thickness versus mucosal prolapse and their fold patterns, internal intussusception as a precursor, sphincter stretch and pudendal neuropathy causing incontinence, lead points, strangulation, and the association with cystic fibrosis in children. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-RPRO-020", text: "Examination on straining and DRE, endoscopy to exclude a lead point, sweat test in children, proctography and physiology before surgery; manage constipation; abdominal rectopexy for fit patients and perineal procedures (Delorme, Altemeier) for frail patients; urgent review and reduction for irreducible prolapse and emergency surgery for strangulation; suspected cancer pathway for red flags. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
