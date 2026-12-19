import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Perianal symptoms (pain, bleeding, swelling, discharge, itch). Presentation page.
 * Teaching draft from general UK teaching, not checked against NICE or other UK guidance and not clinically reviewed.
 */
export const perianalSymptoms: TopicPage = {
  slug: "perianal-symptoms",
  vignette: {
    text:
      "A 27-year-old woman has had a sharp, tearing pain every time she opens her bowels for three weeks. The pain lasts for an hour or two afterwards, and she sees bright red blood on the toilet paper. She has been constipated since starting a new job. On gentle parting of the buttocks she is very tender at the back of the anal margin, and she cannot tolerate a finger examination.",
    question: "What is most likely causing her symptoms, and what should be done first?",
    reveal:
      "An anal fissure: a split in the lining of the lower anal canal, usually in the posterior midline. Hard stool tears the lining and the internal sphincter goes into spasm, which reduces blood flow and stops it healing. First steps are softening the stool (fibre, fluids, a laxative), simple analgesia and a topical treatment that relaxes the sphincter. A rectal examination can wait; an off-midline or atypical fissure needs a look for an underlying cause.",
  },
  summary: {
    beginner:
      "The back passage has a sensitive skin lining, soft cushions of blood vessels and a ring of muscle. Pain, bleeding, a lump, discharge or itching there usually comes from a small tear, swollen piles, an infected gland or irritated skin. Most causes are minor, but a few need quick treatment, and bleeding with other warning signs needs checking for cancer.",
    student:
      "Perianal symptoms: pain, bright red bleeding, lump, discharge or pruritus. Sharp pain on defecation with blood on the paper: anal fissure (posterior midline; chronic after about 6 weeks). Painless bright red bleeding with or without a prolapsing lump: haemorrhoids (internal cushions above the dentate line are not painful unless thrombosed or strangulated). Constant throbbing pain, swelling and fever: perianal abscess, which needs incision and drainage; recurrent discharge from an opening near the anus suggests a fistula-in-ano. Itch: pruritus ani (hygiene, moisture, threadworm, dermatoses). Red flags: change in bowel habit, weight loss, anaemia, a hard or ulcerated anal mass, or atypical lesions (consider Crohn's disease, sexually transmitted infection or anal cancer). Examination: inspection, digital rectal examination (DRE) and proctoscopy when tolerated.",
    advanced:
      "The dentate line divides somatic from visceral innervation, so lesions below it hurt and those above it usually do not. Chronic fissures behave as ischaemic ulcers: raised resting internal sphincter tone reduces flow in the posterior commissure, which is why sphincter-relaxing treatment heals them. Perianal sepsis follows the planes of the cryptoglandular system, and the relation of the track to the sphincters decides whether a fistula can be laid open without risking continence.",
  },
  normal: {
    beginner: "The anal canal is lined by very sensitive skin in its lower part. Soft cushions of blood vessels and a ring of muscle keep it closed until you open your bowels.",
    student:
      "The anal canal is about 4 cm long. Above the dentate line, columnar mucosa with visceral innervation and the vascular anal cushions; below it, anoderm with somatic (pudendal) sensation. The internal sphincter gives resting tone and the external sphincter voluntary squeeze. Anal glands open into crypts at the dentate line.",
    advanced: "The cushions contribute to fine continence; their supporting connective tissue weakens with age and straining, letting them slide distally.",
  },
  keyPoints: [
    "Sharp pain on defecation with blood on the paper: anal fissure, usually posterior midline.",
    "Painless bright red bleeding with a lump that comes and goes: haemorrhoids.",
    "Constant throbbing pain, swelling and fever: perianal abscess, needs incision and drainage.",
    "Off-midline or multiple fissures: consider Crohn's disease, infection or malignancy.",
    "Rectal bleeding with red flags or an anal mass: refer on a suspected cancer pathway.",
  ],
  mechanism: [
    {
      id: "canal",
      kind: "trigger",
      label: "Anal canal: sensitive anoderm, vascular cushions, sphincters and glands",
      why: {
        beginner: "The lower anal skin feels pain sharply; the cushions and muscle keep it sealed.",
        student: "Somatic innervation below the dentate line; visceral above. Glands drain into crypts at the dentate line.",
      },
      claims: ["GIP-PERI-010"],
    },
    {
      id: "tear",
      kind: "process",
      label: "Hard stool tears the anoderm; sphincter spasm limits healing",
      from: [{ id: "canal", verb: "with straining and hard stool,", type: "causes" }],
      predict: "Why might a small tear in the anal skin fail to heal for weeks?",
      why: {
        beginner: "A hard stool splits the skin. The muscle tightens with the pain, squeezes off the blood supply and the split cannot heal.",
        student: "Raised internal sphincter tone reduces posterior commissure blood flow, so the fissure becomes an ischaemic ulcer.",
      },
      claims: ["GIP-PERI-010"],
    },
    {
      id: "fissurepain",
      kind: "symptom",
      label: "Tearing pain on defecation, blood on the paper",
      from: [{ id: "tear", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Sharp pain when passing a stool that lingers afterwards, with a little bright red blood.",
        student: "Below the dentate line, so painful. Usually posterior midline; a sentinel tag suggests chronicity.",
      },
      claims: ["GIP-PERI-010"],
    },
    {
      id: "cushions",
      kind: "process",
      label: "Vascular cushions engorge and slide down",
      from: [{ id: "canal", verb: "with straining, pregnancy or age,", type: "causes" }],
      why: {
        beginner: "The soft cushions swell and stretch, and can bleed or slip out.",
        student: "Haemorrhoids: weakened supporting tissue lets the cushions prolapse; graded by whether they prolapse and reduce.",
      },
      claims: ["GIP-PERI-010"],
    },
    {
      id: "pilesign",
      kind: "sign",
      label: "Painless bright red bleeding and a prolapsing lump",
      from: [{ id: "cushions", verb: "show as", type: "reveals" }],
      why: {
        beginner: "Blood drips into the pan or on the paper, often without pain, and a soft lump may come down.",
        student: "Internal haemorrhoids are painless unless thrombosed or strangulated; a thrombosed external haemorrhoid is an acutely painful blue lump.",
      },
      claims: ["GIP-PERI-010"],
    },
    {
      id: "gland",
      kind: "process",
      label: "Blocked anal gland becomes infected and tracks outward",
      from: [{ id: "canal", verb: "if a gland is obstructed,", type: "causes" }],
      why: {
        beginner: "A tiny gland inside the canal gets blocked and infected, and pus collects next to the back passage.",
        student: "Cryptoglandular infection forms a perianal, ischiorectal or intersphincteric abscess depending on the plane it tracks in.",
      },
      claims: ["GIP-PERI-010"],
    },
    {
      id: "sepsislab",
      kind: "lab",
      label: "Fever, raised white cells and CRP; check glucose",
      from: [{ id: "gland", verb: "produces", type: "reveals" }],
      why: {
        beginner: "Infection raises the temperature and blood markers.",
        student: "A tender fluctuant swelling with systemic upset. Check capillary glucose: diabetes predisposes and can hide spreading sepsis.",
      },
      claims: ["GIP-PERI-010", "GIP-PERI-020"],
    },
    {
      id: "fistula",
      kind: "complication",
      label: "Fistula-in-ano or spreading perineal sepsis",
      from: [{ id: "gland", verb: "if it drains to the skin or spreads, leaves", type: "risk" }],
      why: {
        beginner: "A tunnel can form that keeps leaking pus, or the infection can spread fast.",
        student: "Recurrent discharge from an external opening. Necrotising perineal infection (Fournier gangrene) is a surgical emergency.",
      },
      claims: ["GIP-PERI-010"],
    },
    {
      id: "cancer",
      kind: "complication",
      label: "Missed anorectal cancer or Crohn's disease",
      from: [{ id: "canal", verb: "can hide behind similar symptoms:", type: "risk" }],
      why: {
        beginner: "Bleeding is often blamed on piles; a serious cause can be missed if nobody examines.",
        student: "Always examine. Atypical fissures, multiple fistulae, a hard or ulcerated mass, or bleeding with red flags need further assessment.",
      },
      claims: ["GIP-PERI-010", "GIP-PERI-020"],
    },
  ],
  mindMap: [
    { label: "Painful", items: ["Anal fissure", "Perianal abscess", "Thrombosed external haemorrhoid", "Proctalgia fugax", "Herpes simplex"] },
    { label: "Bleeding", items: ["Haemorrhoids", "Fissure", "Anorectal cancer", "Proctitis"] },
    { label: "Lump or discharge", items: ["Prolapsing haemorrhoids", "Skin tag", "Anal warts", "Fistula-in-ano", "Pilonidal sinus", "Rectal prolapse"] },
    { label: "Itch", items: ["Pruritus ani", "Threadworm", "Contact dermatitis", "Lichen sclerosus", "Candida"] },
    { label: "Red flags", items: ["Weight loss", "Change in bowel habit", "Anaemia", "Anal mass or ulcer", "Fever with spreading cellulitis", "Off-midline fissure"] },
    { label: "Key tests", items: ["Inspection", "DRE", "Proctoscopy", "Glucose and inflammatory markers if septic", "Flexible endoscopy if red flags", "MRI pelvis for complex fistula"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sharp pain during and after defecation", node: "fissurepain", claims: ["GIP-PERI-010"] },
      { text: "Bright red blood on the paper or dripping into the pan", node: "pilesign", presents: ["bleeding-per-rectum"], claims: ["GIP-PERI-010"] },
      { text: "Constant throbbing pain, worse sitting, with fever", node: "gland", presents: ["fever"] },
      { text: "Persistent discharge or soiling", node: "fistula", presents: ["faecal-incontinence"] },
      { text: "Itching around the anus", node: "canal", presents: ["pruritus"] },
      { text: "Ask: bowel habit, constipation, weight loss, anal intercourse, Crohn's disease, diabetes, family history", node: "cancer", presents: ["constipation-presentation", "bowel-habit-change", "weight-loss"] },
    ],
    signs: [
      { text: "Posterior midline split, sometimes with a sentinel skin tag", node: "fissurepain" },
      { text: "Prolapsing haemorrhoids or a tense blue lump at the margin", node: "pilesign" },
      { text: "Red, tender, fluctuant swelling beside the anus", node: "gland" },
      { text: "External opening with discharge; induration felt towards the canal", node: "fistula" },
      { text: "Hard, irregular or ulcerated mass", node: "cancer", presents: ["abdominal-mass"] },
    ],
    labs: [
      { text: "FBC, CRP and glucose if septic; haemoglobin if bleeding", node: "sepsislab" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, inspection, DRE and proctoscopy",
        shows: {
          beginner: "Looking and feeling finds most causes. If it is too painful to examine, that itself suggests a tear.",
          student: "Inspection with gentle parting of the buttocks shows most fissures; avoid DRE when an acute fissure makes it intolerable. Proctoscopy shows internal haemorrhoids and low rectal lesions.",
        },
        node: "canal",
        claims: ["GIP-PERI-020"],
      },
      { test: "Observations, FBC, CRP, capillary glucose", shows: "Systemic sepsis, anaemia and undiagnosed diabetes.", node: "sepsislab", claims: ["GIP-PERI-020"] },
    ],
    confirmatory: [
      { test: "Flexible sigmoidoscopy or colonoscopy", shows: "Excludes a proximal cause of bleeding when there are red flags, age or a change in bowel habit.", node: "cancer", claims: ["GIP-PERI-020"] },
    ],
    definitive: [
      { test: "Examination under anaesthesia; MRI pelvis for complex or recurrent fistula", shows: "Maps tracks in relation to the sphincters; biopsy of any atypical lesion.", node: "fistula", claims: ["GIP-PERI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Perianal abscess: same-day surgical referral for incision and drainage; antibiotics alone are not enough", claims: ["GIP-PERI-020"] },
      { action: "Spreading cellulitis, crepitus or sepsis around the perineum: treat as necrotising infection; urgent surgical review and resuscitation", claims: ["GIP-PERI-020"] },
    ],
    firstLine: [
      { action: "Fissure: stool softening (fibre, fluids, laxatives), simple analgesia, warm baths, then a topical sphincter relaxant such as glyceryl trinitrate (GTN) or diltiazem", claims: ["GIP-PERI-001", "GIP-PERI-020"] },
      { action: "Haemorrhoids: fibre, fluids, avoid straining; topical preparations for symptom relief", claims: ["GIP-PERI-002", "GIP-PERI-020"] },
      { action: "Pruritus ani: hygiene, keep dry, avoid irritants; treat threadworm or dermatosis if found", claims: ["GIP-PERI-020"] },
    ],
    definitive: [
      { action: "Chronic fissure not healing: botulinum toxin injection or lateral internal sphincterotomy", claims: ["GIP-PERI-020"] },
      { action: "Persistent haemorrhoids: rubber band ligation in clinic; haemorrhoidectomy for large or recurrent prolapse", claims: ["GIP-PERI-020"] },
      { action: "Fistula: fistulotomy if low, seton for complex tracks crossing the sphincter", claims: ["GIP-PERI-020"] },
    ],
    escalation: [
      { action: "Anal mass, unexplained bleeding with red flags or anaemia: refer on a suspected cancer pathway", claims: ["GIP-PERI-020"] },
      { action: "Atypical fissures, multiple fistulae or recurrent abscesses: look for Crohn's disease, sexually transmitted infection or immunosuppression", claims: ["GIP-PERI-020"] },
    ],
  },
  reasoning: [
    { answer: "The anal canal is sealed by sphincters and cushions; its lower lining is sensitive like skin." },
    { answer: "A tear, engorged cushions, gland infection or skin irritation, and occasionally a tumour." },
    { answer: "Pain and spasm stop a tear healing; cushions bleed and prolapse; pus collects and may leave a fistula." },
    { answer: "Pain with defecation, painless bright red bleeding, a lump, throbbing swelling with fever, discharge or itch." },
    { answer: "Most likely: haemorrhoids, fissure, pruritus ani. Do not miss: perianal abscess, necrotising infection, anorectal cancer, Crohn's disease." },
    { answer: "Fever with a tender swelling, spreading perineal redness, an anal mass, weight loss, anaemia or change in bowel habit." },
    { answer: "Drain pus, soften stool and relax the sphincter for fissures, conservative care then banding for haemorrhoids." },
    { answer: "Red flags or an atypical lesion change the plan to endoscopy, biopsy or a suspected cancer referral." },
  ],
  twist: {
    change: "The same woman's tear is found at the side of the anus, she has two others, and she reports months of diarrhoea and weight loss.",
    consequence: "Multiple off-midline fissures with systemic symptoms suggest Crohn's disease (or infection or malignancy), so she needs inflammatory markers, faecal calprotectin and gastroenterology referral rather than routine fissure treatment alone.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a small anal fissure can persist for months.",
      prompt: "Link pain, sphincter tone and blood flow.",
      keyPoints: ["Hard stool tears the anoderm", "Pain causes internal sphincter spasm", "Spasm reduces blood flow to the posterior midline", "Ischaemia prevents healing", "Treatment relaxes the sphincter"],
      model: "The tear is below the dentate line and painful. Pain raises internal sphincter tone, which reduces blood flow to the relatively poorly perfused posterior midline. The fissure behaves as an ischaemic ulcer, and each hard stool reopens it. Softening stool and relaxing the sphincter break the cycle.",
      rule: "Pain, spasm, ischaemia, no healing.",
    },
    q2: {
      kind: "recognition",
      stem: "A 50-year-old man with type 2 diabetes has two days of constant throbbing perianal pain, cannot sit, and has a temperature of 38.4 °C. There is a hot, tender, fluctuant swelling beside the anus.",
      prompt: "What is the diagnosis and the key step?",
      keyPoints: ["Perianal abscess", "Systemic upset", "Diabetes as a risk", "Needs incision and drainage", "Watch for spreading necrotising infection"],
      model: "A perianal abscess. Refer the same day for incision and drainage; antibiotics alone will not cure a collection. Check glucose and look for spreading cellulitis or crepitus.",
      answerLabel: "Perianal abscess: drain it",
      rule: "Pus needs a knife.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 34-year-old has bright red blood dripping into the pan after bowel movements for two months. There is no pain, and a soft lump comes down on straining and goes back by itself.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Internal haemorrhoids", why: "Correct. Painless bright red bleeding and a reducible prolapsing lump." },
        { text: "Anal fissure", why: "Fissures cause sharp pain on defecation.", errorType: "discrimination" },
        { text: "Perianal abscess", why: "Constant throbbing pain and swelling, not painless bleeding.", errorType: "discrimination" },
        { text: "Upper gastrointestinal bleed", why: "Would usually give melaena, not fresh blood on the paper.", errorType: "mechanism" },
        { text: "Pilonidal sinus", why: "In the natal cleft, not the anal canal, and does not bleed with defecation.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Internal haemorrhoids lie above the dentate line, so they bleed painlessly and may prolapse.",
      rule: "Painless red bleed with a lump: piles.",
    },
    q4: {
      kind: "investigation",
      stem: "A 68-year-old man reports bright red blood mixed with his stool, looser stools for two months and weight loss. He thinks it is his piles.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Examine (including DRE) and refer on a suspected lower gastrointestinal cancer pathway", why: "Correct. Age, change in bowel habit and weight loss are red flags." },
        { text: "Prescribe a topical haemorrhoid cream and review in three months", why: "Falsely reassures; red flags need investigation.", errorType: "application" },
        { text: "Proctoscopy alone; if haemorrhoids are seen, no further tests", why: "Visible haemorrhoids do not exclude a proximal cancer.", errorType: "reading" },
        { text: "MRI pelvis", why: "Used to map fistulae, not as the first test for bleeding.", errorType: "sequencing" },
        { text: "Stool culture", why: "Two months of change with weight loss is not an infective picture.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Haemorrhoids are common and can coexist with cancer. Red flags change the plan.",
      rule: "Red flags trump piles.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "The woman in the opening case has a posterior midline fissure for three weeks with no red flags.",
      lead: "What is the best first management?",
      options: [
        { text: "Stool softening, fibre and fluids, analgesia and a topical sphincter relaxant", why: "Correct. Conservative and topical treatment first." },
        { text: "Lateral internal sphincterotomy", why: "Reserved for chronic fissures that fail medical treatment.", errorType: "sequencing" },
        { text: "Incision and drainage", why: "For an abscess, not a fissure.", errorType: "discrimination" },
        { text: "Rubber band ligation", why: "A haemorrhoid treatment.", errorType: "knowledge" },
        { text: "Codeine for pain", why: "Opioids constipate and worsen the fissure.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Soften stool to stop re-tearing and relax the sphincter to restore blood flow.",
      rule: "Soften, then relax.",
    },
  },
  levels: {
    "Anal canal: sensitive anoderm, vascular cushions, sphincters and glands": { beginner: "The back passage: sensitive skin, cushions and muscle" },
    "Hard stool tears the anoderm; sphincter spasm limits healing": { beginner: "A hard stool tears the skin" },
    "Tearing pain on defecation, blood on the paper": { beginner: "Sharp pain and a little blood" },
    "Vascular cushions engorge and slide down": { beginner: "The cushions swell and slip down" },
    "Painless bright red bleeding and a prolapsing lump": { beginner: "Painless bleeding and a lump" },
    "Blocked anal gland becomes infected and tracks outward": { beginner: "A gland gets infected" },
    "Fever, raised white cells and CRP; check glucose": { beginner: "Blood tests show infection" },
    "Fistula-in-ano or spreading perineal sepsis": { beginner: "A leaking tunnel or spreading infection" },
    "Missed anorectal cancer or Crohn's disease": { beginner: "A serious cause can be missed" },
  },
  enquiry: {
    opening: "Haemorrhoidal cushions are present in everyone, yet only some people get symptoms from them.",
    questions: [
      {
        question: "Why do normal vascular cushions become symptomatic haemorrhoids in some people but not others?",
        status: "debated",
        answer: {
          beginner: "Straining, hard stools and pregnancy push on the cushions, and the tissue holding them in place can weaken, but nobody knows exactly why some people are affected and others are not.",
          student: "The sliding-lining theory proposes that supporting connective tissue degenerates, so the cushions prolapse; raised pressure from straining and pregnancy adds to it. Constipation is often blamed, but the association is inconsistent.",
          advanced: "Proposed contributors include connective tissue changes, raised resting anal pressure and altered vascular regulation. Which is cause and which is consequence is not settled.",
        },
        discriminate: "Measuring supporting tissue structure and anal pressures before symptoms begin would separate cause from consequence.",
        limits: "Most data come from people already treated for haemorrhoids, and self-reported constipation is imprecise.",
        claims: ["GIP-PERI-010"],
      },
    ],
  },
  sources: [S.cksHaemorrhoids, S.cksFissure, S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-PERI-010", text: "Anal canal anatomy and dentate line innervation, fissure pathophysiology (sphincter spasm and ischaemia), haemorrhoid formation and grading, cryptoglandular abscess and fistula, pruritus ani causes, and theories of haemorrhoid development. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-PERI-001", text: "Refer if serious cause suspected; fibre, fluids, hygiene; paracetamol or ibuprofen, warm baths, short topical anaesthetic; GTN for 6 to 8 weeks if 1 week or more without improvement; review at 6 to 8 weeks; refer if unhealed; children specialist advice at 2 weeks.", source: "cks-anal-fissure", locator: "Summary: management", review: "unreviewed" },
    { id: "GIP-PERI-002", text: "Soft stools, laxative if constipated, fibre and fluids, minimise straining, anal hygiene, simple analgesia and topical preparations; refer if unclear, serious pathology suspected, severe or refractory; excision of thrombosed external haemorrhoid within 72 hours; outpatient banding, sclerotherapy, coagulation; haemorrhoidectomy.", source: "cks-haemorrhoids", locator: "Summary: management", review: "unreviewed" },
    { id: "GIP-PERI-020", text: "Examination with inspection, DRE and proctoscopy; bloods and glucose in sepsis; endoscopy for red flags; MRI pelvis for complex fistula; incision and drainage of abscess; conservative and topical sphincter-relaxant treatment of fissure, then botulinum toxin or sphincterotomy; conservative care, banding or haemorrhoidectomy for haemorrhoids; suspected cancer referral for red flags; consider Crohn's disease for atypical lesions. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
