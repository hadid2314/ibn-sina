import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Rectal prolapse. Teaching draft, not clinically reviewed.
 * No NICE guideline covers rectal prolapse; all clinical content is textbook teaching awaiting verification.
 */
export const rectalProlapse: TopicPage = {
  slug: "rectal-prolapse",
  vignette: {
    text:
      "An 81-year-old woman with lifelong constipation says that 'something comes down' from her back passage when she strains on the toilet. At first she could push it back; now it comes out when she walks. Her underwear is often soiled with mucus and she leaks stool. On straining in the squatting position, a red mass with concentric rings appears through the anus.",
    question: "Why does the whole wall of the rectum slide out, and why does it make her leak?",
    reveal:
      "Full-thickness rectal prolapse. Weak pelvic floor and loose rectal attachments let the rectum telescope down and out through the anus with straining. Concentric folds show that the whole wall is involved (radial folds suggest mucosal prolapse or haemorrhoids). Repeated stretching of the anal sphincter weakens it, so she leaks. Treatment is surgical in most people fit enough, via the abdomen or the perineum.",
  },
  summary: {
    beginner:
      "Rectal prolapse is when the last part of the bowel slides out through the anus. It often happens in older women who strain a lot. It can cause leaking of mucus and stool. An operation usually fixes it.",
    student:
      "Full-thickness prolapse is circumferential descent of all layers of the rectal wall through the anus (concentric folds); mucosal prolapse involves only mucosa (radial folds). Risks: older women, multiparity, chronic straining and constipation, pelvic floor weakness, neurological disease; in children, cystic fibrosis and diarrhoea. Symptoms: protruding mass, mucus, bleeding, faecal incontinence or obstructed defaecation. Examine squatting and straining. Treat constipation; surgery (abdominal rectopexy or perineal procedures) for most adults. Incarcerated or strangulated prolapse is an emergency.",
    advanced:
      "Prolapse often begins as an internal intussusception. Chronic stretching of the internal sphincter and pudendal nerve injury contribute to incontinence; continence may improve after repair, but constipation can worsen after some procedures.",
  },
  normal: {
    beginner: "The rectum is held in the pelvis by the muscles and tissues of the pelvic floor.",
    student:
      "The rectum is fixed by its mesorectum and lateral attachments, with support from the levator ani; the anal sphincters maintain closure.",
    advanced: "A deep pouch of Douglas, redundant sigmoid and lax attachments are found in many people with prolapse.",
  },
  keyPoints: [
    "Mass from the anus on straining, often older women.",
    "Concentric folds: full thickness. Radial folds: mucosal or haemorrhoids.",
    "Mucus, bleeding and faecal incontinence are common.",
    "Treat constipation; most fit adults have surgery.",
    "Irreducible, dark or painful prolapse: emergency.",
  ],
  mechanism: [
    {
      id: "support",
      kind: "trigger",
      label: "Weak pelvic floor and loose rectal attachments",
      why: {
        beginner: "Age, childbirth and years of straining weaken the muscles holding the rectum in place.",
        student: "Multiparity, chronic straining, neurological disease and connective tissue laxity.",
      },
      claims: ["GI-RP-010"],
    },
    {
      id: "intussusception",
      kind: "process",
      label: "Rectal wall telescopes downward",
      from: [{ id: "support", verb: "allows straining to push the rectum down as", type: "causes" }],
      predict: "If the full wall comes out, what pattern will the folds make?",
      why: "Starts as internal intussusception, then protrudes.",
      claims: ["GI-RP-010"],
    },
    {
      id: "mass",
      kind: "sign",
      label: "Prolapsing red mass with concentric folds",
      from: [{ id: "intussusception", verb: "appears through the anus as", type: "reveals" }],
      why: "Seen on straining in a squatting position.",
      claims: ["GI-RP-010"],
    },
    {
      id: "sphincter",
      kind: "process",
      label: "Sphincter stretched and weakened",
      from: [{ id: "intussusception", verb: "repeatedly dilates the anus, causing", type: "causes" }],
      why: "Anal tone falls.",
      claims: ["GI-RP-010"],
    },
    {
      id: "incontinence",
      kind: "symptom",
      label: "Mucus, soiling and faecal incontinence",
      from: [{ id: "sphincter", verb: "reduces continence, causing", type: "causes" }],
      why: "Exposed mucosa secretes mucus and may bleed.",
      claims: ["GI-RP-010"],
    },
    {
      id: "strangulation",
      kind: "complication",
      label: "Incarceration and strangulation",
      from: [{ id: "mass", verb: "can become trapped, causing", type: "risk" }],
      why: "Oedema, ischaemia and ulceration: emergency.",
      claims: ["GI-RP-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Full thickness", "Mucosal", "Internal intussusception"] },
    { label: "Risks", items: ["Older women", "Childbirth", "Chronic constipation", "Neurological disease", "Cystic fibrosis in children"] },
    { label: "Features", items: ["Mass on straining", "Mucus", "Bleeding", "Faecal incontinence", "Obstructed defaecation"] },
    { label: "Treatment", items: ["Treat constipation", "Pelvic floor therapy", "Abdominal rectopexy", "Perineal procedure", "Emergency reduction or surgery"] },
  ],
  presentation: {
    symptoms: [
      { text: "Something coming down from the back passage", node: "mass", presents: ["rectal-prolapse-presentation"], claims: ["GI-RP-010"] },
      { text: "Faecal incontinence and mucus soiling", node: "incontinence", presents: ["faecal-incontinence", "perianal-symptoms"] },
      { text: "Bleeding from exposed mucosa", node: "incontinence", presents: ["bleeding-per-rectum"] },
      { text: "Straining and constipation", node: "support", presents: ["constipation-presentation"] },
    ],
    signs: [
      { text: "Concentric folds on straining; reduced anal tone", node: "mass", claims: ["GI-RP-010"] },
    ],
    labs: [
      { text: "Usually normal", node: "mass" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Examination squatting and straining",
        shows: {
          beginner: "The doctor asks you to strain so the prolapse can be seen.",
          student: "Distinguishes full-thickness from mucosal prolapse and haemorrhoids; assess anal tone.",
        },
        node: "mass",
        claims: ["GI-RP-010"],
      },
    ],
    confirmatory: [
      { test: "Defaecating proctogram", shows: "Shows internal intussusception if not seen clinically.", node: "intussusception" },
    ],
    definitive: [
      { test: "Colonoscopy before surgery where indicated; anorectal physiology", shows: "Excludes a lead point or other disease; assesses sphincter function.", node: "sphincter", claims: ["GI-RP-010"] },
    ],
  },
  management: {
    immediate: [
      { action: "Incarcerated or strangulated prolapse: emergency surgical assessment", claims: ["GI-RP-010"] },
    ],
    firstLine: [
      { action: "Treat constipation and avoid straining; pelvic floor support", claims: ["GI-RP-010"] },
    ],
    definitive: [
      { action: "Abdominal rectopexy (often laparoscopic) in fit patients", claims: ["GI-RP-010"] },
      { action: "Perineal procedure (Delorme or Altemeier) in frailer patients", claims: ["GI-RP-010"] },
    ],
    escalation: [
      { action: "Children: treat the cause (constipation, diarrhoea) and consider cystic fibrosis", claims: ["GI-RP-010"] },
    ],
  },
  reasoning: [
    { answer: "The rectum is held up by its attachments and the pelvic floor." },
    { answer: "Weak support plus straining lets the rectum telescope out." },
    { answer: "Internal intussusception, then external prolapse; sphincter weakening." },
    { answer: "Older woman, straining, mass on straining with concentric folds." },
    { answer: "Haemorrhoids, mucosal prolapse, polyp, rectal cancer." },
    { answer: "Irreducible, dusky or ulcerated mass is an emergency." },
    { answer: "Treat constipation; abdominal or perineal surgery." },
    { answer: "Concentric versus radial folds separate prolapse from haemorrhoids." },
  ],
  twist: {
    change: "A 3-year-old with poor weight gain and greasy stools has a rectal prolapse.",
    consequence: "Consider cystic fibrosis: test with a sweat test. Treat the underlying cause.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why full-thickness rectal prolapse causes faecal incontinence.",
      prompt: "Think about the sphincter.",
      keyPoints: ["Repeated prolapse stretches the sphincter", "Reduced tone", "Possible nerve stretch injury", "Exposed mucosa produces mucus"],
      model: "Each prolapse stretches the anal sphincter, lowering resting tone, and straining may stretch the pudendal nerves. With weaker closure and mucus from exposed mucosa, stool and mucus leak.",
      rule: "Stretched sphincter leaks.",
    },
    q2: {
      kind: "recognition",
      stem: "On straining, a red mass with concentric rings protrudes from an older woman's anus.",
      prompt: "What is it?",
      keyPoints: ["Full-thickness rectal prolapse", "Concentric folds", "Risk factors: age, straining", "Surgical referral"],
      model: "Full-thickness rectal prolapse. Refer to a colorectal surgeon.",
      answerLabel: "Full-thickness rectal prolapse",
      rule: "Concentric rings: full thickness.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman reports prolapse but nothing is seen on examination lying down.",
      lead: "Next step?",
      options: [
        { text: "Examine squatting and straining", why: "Correct." },
        { text: "Reassure: no prolapse", why: "May be missed lying down.", errorType: "reading" },
        { text: "Chest X-ray", why: "Not relevant.", errorType: "knowledge" },
        { text: "Liver ultrasound", why: "Not relevant.", errorType: "knowledge" },
        { text: "Upper GI endoscopy", why: "Wrong end.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Straining brings the prolapse down.",
      rule: "Look while straining.",
    },
    q4: {
      kind: "management",
      stem: "A frail 92-year-old has full-thickness prolapse.",
      lead: "Which operation is often chosen?",
      options: [
        { text: "Perineal procedure", why: "Correct. Avoids an abdominal operation." },
        { text: "Rubber band ligation", why: "For haemorrhoids.", errorType: "discrimination" },
        { text: "Fundoplication", why: "Wrong organ.", errorType: "knowledge" },
        { text: "Fistulotomy", why: "Wrong condition.", errorType: "discrimination" },
        { text: "Colectomy for everyone", why: "Too radical.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Perineal repairs suit frailer patients.",
      rule: "Frail: perineal route.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which finding suggests prolapsing haemorrhoids rather than full-thickness prolapse?",
      lead: "Choose one.",
      options: [
        { text: "Radial folds in separate cushions", why: "Correct." },
        { text: "Concentric rings", why: "Full thickness.", errorType: "discrimination" },
        { text: "Large mass several centimetres long", why: "Suggests full thickness.", errorType: "reading" },
        { text: "Lax anal tone", why: "Common in full-thickness prolapse.", errorType: "discrimination" },
        { text: "Mucus leakage", why: "Can occur in both.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Haemorrhoids prolapse as separate cushions with radial folds.",
      rule: "Radial: haemorrhoids or mucosa.",
    },
  },
  levels: {
    "Weak pelvic floor and loose rectal attachments": { beginner: "Weak muscles holding the rectum" },
    "Rectal wall telescopes downward": { beginner: "The rectum slides down" },
    "Prolapsing red mass with concentric folds": { beginner: "A red lump comes out" },
    "Sphincter stretched and weakened": { beginner: "The anal muscle is stretched" },
    "Mucus, soiling and faecal incontinence": { beginner: "Leaking mucus and stool" },
    "Incarceration and strangulation": { beginner: "It gets stuck and loses blood supply" },
  },
  enquiry: {
    opening: "Several operations exist for rectal prolapse. Which one is best?",
    questions: [
      {
        question: "Is abdominal rectopexy better than a perineal repair?",
        status: "debated",
        answer: {
          beginner: "Each operation has pros and cons, and the best choice depends on the person.",
          student: "Abdominal repairs are often thought to recur less, while perineal repairs avoid an abdominal operation; trial evidence is limited.",
          advanced: "Trials have been small with differing outcomes; mesh-related complications have shaped practice.",
        },
        discriminate: "Would a large trial in similar patients show different recurrence at 5 years?",
        limits: "Patient choice, frailty and surgeon expertise confound comparisons.",
        claims: ["GI-RP-010"],
      },
    ],
  },
  sources: [S.textbook],
  claims: [
    { id: "GI-RP-010", text: "Pelvic floor support, full-thickness versus mucosal prolapse, internal intussusception, sphincter stretch and incontinence, risk factors including cystic fibrosis in children, examination on straining, proctography, abdominal and perineal repairs, emergency for incarceration. No NICE guideline covers rectal prolapse; textbook verification pending.", source: "physiology-text", review: "unreviewed" },
  ],
};
