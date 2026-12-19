import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Perianal abscess and fistula-in-ano. Teaching draft, not clinically reviewed.
 * NICE NG129 (Crohn disease, infliximab for fistulising disease) read 2026-12-17.
 * Cryptoglandular mechanism, classification and surgical management are textbook teaching (check pending).
 */
export const perianalAbscessFistula: TopicPage = {
  slug: "perianal-abscess-fistula",
  vignette: {
    text:
      "A 32-year-old man has had 3 days of worsening, throbbing pain beside his anus. He cannot sit down and has a temperature of 38.1°C. There is a hot, tender, red swelling 3 cm from the anal margin. Six weeks after it was drained, he notices a small opening in the skin there that keeps leaking a little pus onto his underwear.",
    question: "Why can an abscess near the anus leave a tunnel that keeps leaking after it has been drained?",
    reveal:
      "Perianal abscess followed by a fistula-in-ano. Most start in an infected anal gland that opens into the anal canal at the dentate line. Pus tracks through the tissues to the skin. After drainage, the track between the gland's internal opening and the skin can stay lined and open, leaking pus or stool. Treat the abscess by incision and drainage; a fistula needs surgical assessment, and recurrent or complex fistulae raise the question of Crohn disease.",
  },
  summary: {
    beginner:
      "A perianal abscess is a painful pocket of pus beside the anus. It needs to be drained. Sometimes a small tunnel (a fistula) is left between the inside of the back passage and the skin, which keeps leaking.",
    student:
      "Most anorectal abscesses are cryptoglandular: infection of an anal gland at the dentate line spreads into perianal, ischiorectal, intersphincteric or supralevator spaces. Presents with severe throbbing pain, swelling and fever; deeper abscesses may show few external signs. Treatment is prompt incision and drainage; antibiotics alone are not enough. Up to a substantial minority develop a fistula-in-ano. Fistulae are classified by relation to the sphincters (Parks); simple low fistulae may be laid open (fistulotomy), complex ones need sphincter-sparing approaches (setons, flaps). Consider Crohn disease, TB, HIV, malignancy and diabetes.",
    advanced:
      "Goodsall's rule relates the external opening position to the internal opening, but is less reliable for anterior openings far from the anus. MRI defines complex tracks. In Crohn perianal fistulas, combined surgical drainage with seton and anti-TNF therapy is used.",
  },
  normal: {
    beginner: "The anus has small glands in its lining that release mucus.",
    student:
      "Anal glands open into the anal crypts at the dentate line and extend into the internal sphincter and intersphincteric space. The internal and external sphincters maintain continence.",
    advanced: "Surgery that divides too much external sphincter risks incontinence, which drives fistula management choices.",
  },
  keyPoints: [
    "Throbbing perianal pain, swelling, fever: abscess.",
    "Treatment is incision and drainage, not antibiotics alone.",
    "A persistent discharging opening afterwards suggests a fistula.",
    "Complex or recurrent fistulae: MRI and think of Crohn disease.",
    "Protect the sphincters to preserve continence.",
  ],
  mechanism: [
    {
      id: "gland",
      kind: "trigger",
      label: "Anal gland blocked and infected",
      why: {
        beginner: "A tiny gland in the anal lining gets blocked and infected.",
        student: "Cryptoglandular infection at the dentate line; other causes include Crohn disease, trauma, TB and malignancy.",
      },
      claims: ["GI-PAF-010"],
    },
    {
      id: "abscess",
      kind: "process",
      label: "Pus collects in a perianal space",
      from: [{ id: "gland", verb: "spreads through tissue planes forming", type: "causes" }],
      predict: "Which space would give a hot visible lump, and which would give deep pain with little to see?",
      why: "Perianal, ischiorectal, intersphincteric or supralevator.",
      claims: ["GI-PAF-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Throbbing pain, swelling, fever",
      from: [{ id: "abscess", verb: "raises tissue pressure and inflammation causing", type: "causes" }],
      why: "Pain on sitting and defaecation.",
      claims: ["GI-PAF-010"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Spreading infection and sepsis",
      from: [{ id: "abscess", verb: "if undrained can cause", type: "worsens" }],
      why: "Higher risk in diabetes and immunosuppression; necrotising infection is rare but serious.",
      claims: ["GI-PAF-010"],
    },
    {
      id: "fistula",
      kind: "complication",
      label: "Fistula: track from anal canal to skin",
      from: [{ id: "abscess", verb: "can leave an epithelialised track called", type: "risk" }],
      why: "Persistent discharge, recurrent abscesses.",
      claims: ["GI-PAF-010"],
    },
    {
      id: "crohn",
      kind: "trigger",
      label: "Crohn disease",
      why: "Transmural inflammation causes complex, recurrent perianal fistulae.",
      claims: ["GI-PAF-001", "GI-PAF-010"],
    },
    {
      id: "complex",
      kind: "complication",
      label: "Complex, recurrent fistulae",
      from: [
        { id: "crohn", verb: "produces", type: "causes" },
        { id: "fistula", verb: "can become", type: "worsens" },
      ],
      why: "Need MRI, setons and specialist care.",
      claims: ["GI-PAF-001"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Cryptoglandular", "Crohn disease", "Diabetes", "Immunosuppression", "TB", "Trauma", "Malignancy"] },
    { label: "Abscess sites", items: ["Perianal", "Ischiorectal", "Intersphincteric", "Supralevator"] },
    { label: "Fistula types", items: ["Intersphincteric", "Transsphincteric", "Suprasphincteric", "Extrasphincteric"] },
    { label: "Treatment", items: ["Incision and drainage", "Fistulotomy", "Seton", "Advancement flap", "Anti-TNF in Crohn"] },
  ],
  presentation: {
    symptoms: [
      { text: "Severe throbbing perianal pain, worse sitting", node: "pain", presents: ["perianal-symptoms"], claims: ["GI-PAF-010"] },
      { text: "Persistent discharge of pus or stool from a skin opening", node: "fistula", presents: ["perianal-symptoms"] },
      { text: "Fever and malaise", node: "sepsis" },
    ],
    signs: [
      { text: "Hot, red, fluctuant tender swelling", node: "abscess", claims: ["GI-PAF-010"] },
      { text: "External opening near the anus", node: "fistula" },
    ],
    labs: [
      { text: "Raised white cells and CRP; check glucose", node: "sepsis" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination; glucose",
        shows: {
          beginner: "The doctor looks at and feels the area; a sugar test checks for diabetes.",
          student: "Superficial abscesses are clinically obvious; deep ones may need imaging or examination under anaesthesia.",
        },
        node: "abscess",
        claims: ["GI-PAF-010"],
      },
    ],
    confirmatory: [
      { test: "Pelvic MRI", shows: "Maps complex or recurrent fistula tracks and deep collections.", node: "complex", claims: ["GI-PAF-010"] },
    ],
    definitive: [
      { test: "Examination under anaesthesia", shows: "Defines the track and relation to the sphincters.", node: "fistula" },
    ],
  },
  management: {
    immediate: [
      { action: "Prompt incision and drainage of the abscess; analgesia", claims: ["GI-PAF-010"] },
    ],
    firstLine: [
      { action: "Antibiotics as an adjunct for cellulitis, immunosuppression or systemic illness, not instead of drainage", claims: ["GI-PAF-010"] },
      { action: "Simple low fistula: fistulotomy by a colorectal surgeon", claims: ["GI-PAF-010"] },
    ],
    definitive: [
      { action: "Complex fistula: seton, advancement flap or other sphincter-sparing procedure", claims: ["GI-PAF-010"] },
    ],
    escalation: [
      { action: "Crohn perianal fistula: specialist care; infliximab for active fistulising Crohn disease per NICE", claims: ["GI-PAF-001"] },
    ],
  },
  reasoning: [
    { answer: "Anal glands drain into crypts at the dentate line; sphincters provide continence." },
    { answer: "A blocked gland becomes infected and pus tracks through tissue planes." },
    { answer: "Abscess, then possibly a persistent fistula." },
    { answer: "Throbbing pain, hot swelling, fever; later a discharging opening." },
    { answer: "Thrombosed haemorrhoid, pilonidal sinus, hidradenitis, Crohn disease, cancer." },
    { answer: "Sepsis, diabetes, immunosuppression and spreading cellulitis are red flags." },
    { answer: "Drain the pus; treat fistulae surgically while protecting the sphincters." },
    { answer: "Recurrent or complex fistulae should prompt investigation for Crohn disease." },
  ],
  twist: {
    change: "A 22-year-old with weight loss and diarrhoea has a third perianal abscess and two external openings.",
    consequence: "Suspect Crohn disease: MRI pelvis, ileocolonoscopy and joint medical and surgical care.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a perianal abscess can become a fistula.",
      prompt: "Think of where the infection started.",
      keyPoints: ["Infection starts in an anal gland at the dentate line", "Pus tracks to the skin", "Drainage leaves internal opening and track", "Track epithelialises and persists"],
      model: "The infection begins in an anal gland that opens at the dentate line. Pus tracks outwards to the skin. After drainage the internal opening and track remain and can become lined, forming a fistula that leaks.",
      rule: "Gland inside, opening outside, tunnel between.",
    },
    q2: {
      kind: "recognition",
      stem: "A man has a hot, fluctuant, very tender lump beside the anus and a fever.",
      prompt: "Diagnosis and treatment?",
      keyPoints: ["Perianal abscess", "Incision and drainage", "Analgesia", "Check glucose"],
      model: "Perianal abscess. Arrange prompt incision and drainage.",
      answerLabel: "Perianal abscess",
      rule: "Pus needs draining.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman has recurrent fistulae with several external openings.",
      lead: "Best imaging?",
      options: [
        { text: "Pelvic MRI", why: "Correct." },
        { text: "Abdominal X-ray", why: "Does not show tracks.", errorType: "knowledge" },
        { text: "Chest X-ray", why: "Not relevant.", errorType: "knowledge" },
        { text: "Barium swallow", why: "Wrong end.", errorType: "knowledge" },
        { text: "No imaging needed", why: "Complex tracks need mapping.", errorType: "application" },
      ],
      correct: 0,
      explanation: "MRI maps tracks and their relation to the sphincters.",
      rule: "Complex fistula: MRI.",
    },
    q4: {
      kind: "management",
      stem: "A perianal abscess is diagnosed in an otherwise well patient.",
      lead: "Which is correct?",
      options: [
        { text: "Incision and drainage", why: "Correct." },
        { text: "Oral antibiotics alone", why: "Does not drain pus.", errorType: "application" },
        { text: "Topical steroid", why: "Not relevant.", errorType: "knowledge" },
        { text: "Rubber band ligation", why: "For haemorrhoids.", errorType: "discrimination" },
        { text: "Wait 2 weeks", why: "Risk of spread.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "An abscess needs draining.",
      rule: "Drain it.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which finding most suggests Crohn disease behind a perianal fistula?",
      lead: "Choose one.",
      options: [
        { text: "Multiple, recurrent, complex tracks with weight loss and diarrhoea", why: "Correct." },
        { text: "Single simple low track in a well adult", why: "Typical cryptoglandular.", errorType: "discrimination" },
        { text: "Bright red blood on paper", why: "Suggests haemorrhoids or fissure.", errorType: "discrimination" },
        { text: "Itching only", why: "Non-specific.", errorType: "reading" },
        { text: "Pain only during defaecation", why: "Suggests fissure.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Complex recurrent disease with systemic features points to Crohn disease.",
      rule: "Complex and recurrent: think Crohn.",
    },
  },
  levels: {
    "Anal gland blocked and infected": { beginner: "A small gland gets infected" },
    "Pus collects in a perianal space": { beginner: "Pus builds up beside the anus" },
    "Throbbing pain, swelling, fever": { beginner: "Throbbing pain and fever" },
    "Spreading infection and sepsis": { beginner: "Infection spreads" },
    "Fistula: track from anal canal to skin": { beginner: "A tunnel to the skin forms" },
    "Crohn disease": { beginner: "Crohn disease (long-term gut inflammation)" },
    "Complex, recurrent fistulae": { beginner: "Several tunnels that keep coming back" },
  },
  enquiry: {
    opening: "Not everyone whose abscess is drained goes on to develop a fistula. Why?",
    questions: [
      {
        question: "Can we predict who will develop a fistula after drainage of a perianal abscess?",
        status: "emerging",
        answer: {
          beginner: "Doctors are still working out who is likely to get a tunnel afterwards.",
          student: "Studies suggest factors such as abscess site and underlying disease matter, but there is no reliable predictor.",
          advanced: "Whether to search for and treat a fistula at the first drainage is debated because of the risk to the sphincters.",
        },
        discriminate: "Would MRI after drainage identify tracks in people who later present with a fistula?",
        limits: "Follow-up varies and fistulae may appear years later.",
        claims: ["GI-PAF-010"],
      },
    ],
  },
  sources: [S.ng129, S.textbook],
  claims: [
    { id: "GI-PAF-001", text: "Crohn: no budesonide or aminosalicylate for severe flares; no thiopurine or methotrexate monotherapy for induction; add thiopurine after TPMT check if 2 or more flares or steroids cannot be tapered; infliximab or adalimumab for severe active disease after conventional therapy, infliximab for fistulising disease; reassess at least every 12 months.", source: "nice-ng129", locator: "Recommendations 1.2.5 to 1.2.8, 1.2.12, 1.2.15, 1.2.16", review: "unreviewed" },
    { id: "GI-PAF-010", text: "Cryptoglandular origin, abscess spaces, fistula formation and Parks classification, incision and drainage, role of antibiotics, fistulotomy, seton and flap, MRI, associated conditions. No NICE guideline covers perianal abscess or cryptoglandular fistula; textbook verification pending.", source: "physiology-text", review: "unreviewed" },
  ],
};
