import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Anal fissure. Teaching draft, not clinically reviewed.
 * NICE CKS Anal fissure summary (revised April 2021) read on 2026-12-17.
 */
export const analFissure: TopicPage = {
  slug: "anal-fissure",
  vignette: {
    text:
      "A 27-year-old woman dreads opening her bowels. For 2 weeks each bowel movement has caused a sharp, tearing pain that lingers for an hour, with a streak of bright red blood on the paper. She has been constipated since a course of codeine for a sprained ankle. Gentle parting of the buttocks shows a small split at the back of the anus.",
    question: "Why does a tiny tear refuse to heal, and why does it hurt for so long afterwards?",
    reveal:
      "Anal fissure. Hard stool tears the anoderm below the dentate line, which has rich pain fibres. Pain drives spasm of the internal anal sphincter, which raises pressure and reduces blood flow to the posterior midline, so the tear struggles to heal. Soften stools, relieve pain and, if no improvement after a week, consider rectal glyceryl trinitrate.",
  },
  summary: {
    beginner:
      "An anal fissure is a small tear in the skin at the opening of the back passage. It makes opening your bowels very painful and can bleed a little.",
    student:
      "An anal fissure is a tear or ulcer in the anal canal lining just inside the anal margin. Acute if under 6 weeks, chronic if 6 weeks or more; primary if no clear cause, secondary if caused by constipation, IBD, sexually transmitted infection or cancer. Pain on defecation with bright red bleeding and anal spasm; most primary fissures are posterior midline. Treat with soft stools, analgesia, warm baths, then rectal GTN for 6 to 8 weeks if not improving after 1 week; refer if unhealed or a serious cause is suspected.",
    advanced:
      "Chronic fissures show raised resting anal pressure from internal sphincter hypertonia. The posterior commissure has relatively poor perfusion, so raised pressure creates a cycle of ischaemia. GTN donates nitric oxide to relax the sphincter; surgical options target the same mechanism.",
  },
  normal: {
    beginner: "The skin lining the last part of the back passage is thin and very sensitive. A ring of muscle keeps it closed.",
    student:
      "Below the dentate line the anoderm has somatic sensory innervation. The internal anal sphincter is smooth muscle with tonic contraction that maintains most resting pressure.",
    advanced: "Branches of the inferior rectal arteries supply the posterior midline sparsely; perfusion falls as sphincter pressure rises.",
  },
  keyPoints: [
    "Pain on defecation, with or without bright red bleeding.",
    "Primary fissures are usually posterior midline; lateral or multiple suggests a secondary cause.",
    "Soft stools, fibre, fluids, analgesia, warm baths.",
    "Symptoms for a week or more without improvement: consider rectal GTN for 6 to 8 weeks.",
    "Unhealed despite treatment, or a serious cause suspected: refer.",
  ],
  mechanism: [
    {
      id: "hard",
      kind: "trigger",
      label: "Hard stool or straining",
      why: {
        beginner: "Passing a hard poo stretches and tears the skin.",
        student: "Constipation is the commonest trigger; secondary causes include IBD, STI and cancer.",
      },
      claims: ["GI-AF-001"],
    },
    {
      id: "tear",
      kind: "process",
      label: "Tear in the anoderm below the dentate line",
      from: [{ id: "hard", verb: "splits", type: "causes" }],
      why: "Usually posterior midline; about 10% anterior, especially in women.",
      claims: ["GI-AF-001"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Sharp pain on defecation, bright red blood",
      from: [{ id: "tear", verb: "exposes somatic pain fibres", type: "causes" }],
      predict: "If pain makes the sphincter clamp down, what happens to blood flow to the tear?",
      why: "Anoderm has rich pain innervation; the raw surface bleeds a little.",
      claims: ["GI-AF-001"],
    },
    {
      id: "spasm",
      kind: "process",
      label: "Internal sphincter spasm",
      from: [{ id: "pain", verb: "reflexly triggers", type: "causes" }],
      why: "Anal spasm is a recognised feature and keeps pain going after defecation.",
      claims: ["GI-AF-001", "GI-AF-010"],
    },
    {
      id: "ischaemia",
      kind: "process",
      label: "Reduced blood flow to the posterior midline",
      from: [{ id: "spasm", verb: "compresses vessels supplying", type: "causes" }],
      why: "Poor perfusion slows healing.",
      uncertain: true,
      claims: ["GI-AF-010"],
    },
    {
      id: "chronic",
      kind: "complication",
      label: "Chronic fissure with skin tag",
      from: [
        { id: "ischaemia", verb: "prevents healing, so", type: "worsens" },
        { id: "hard", verb: "re-tears", type: "worsens" },
      ],
      why: "Six weeks or more: wider and deeper with muscle fibres visible, swollen edges and a sentinel skin tag.",
      claims: ["GI-AF-001"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Acute under 6 weeks", "Chronic 6 weeks or more", "Primary", "Secondary"] },
    { label: "Secondary causes", items: ["Constipation", "Crohn disease", "Sexually transmitted infection", "Anal or rectal cancer"] },
    { label: "Features", items: ["Pain on defecation", "Bright red blood", "Spasm", "Posterior midline split", "Sentinel tag"] },
    { label: "Treatment", items: ["Fibre and fluids", "Paracetamol or ibuprofen", "Warm baths", "Topical anaesthetic short course", "Rectal GTN 6 to 8 weeks", "Surgical referral"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sharp pain on defecation lasting afterwards", node: "pain", presents: ["perianal-symptoms"], claims: ["GI-AF-001"] },
      { text: "Bright red blood on the paper", node: "pain", presents: ["bleeding-per-rectum"], claims: ["GI-AF-001"] },
      { text: "Constipation from fear of pain", node: "hard", presents: ["constipation-presentation"] },
    ],
    signs: [
      { text: "Linear split, usually posterior midline", node: "tear", claims: ["GI-AF-001"] },
      { text: "Anal spasm", node: "spasm", claims: ["GI-AF-001"] },
      { text: "Sentinel skin tag in chronic fissure", node: "chronic", claims: ["GI-AF-001"] },
    ],
    labs: [
      { text: "No routine blood tests needed", node: "tear" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "External inspection by gently parting the buttocks",
        shows: {
          beginner: "A careful look usually shows the small split.",
          student: "Digital examination is often too painful; inspection shows the fissure.",
        },
        node: "tear",
        claims: ["GI-AF-001"],
      },
    ],
    confirmatory: [
      { test: "Look for features of a secondary cause", shows: "Irregular, multiple or lateral fissures suggest IBD, STI or cancer; primary fissures are uncommon in older people.", node: "hard", claims: ["GI-AF-001"] },
    ],
    definitive: [
      { test: "Examination under anaesthesia", shows: "If the diagnosis is unclear or pain and spasm prevent examination.", node: "spasm", claims: ["GI-AF-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Refer to secondary care if a serious underlying cause (rectal cancer, IBD) is suspected", claims: ["GI-AF-002"] },
    ],
    firstLine: [
      { action: "Soft stools: high fibre diet, more fluids; good anal hygiene", claims: ["GI-AF-002"] },
      { action: "Paracetamol or ibuprofen; warm shallow baths; short course of topical anaesthetic for extreme pain in adults", claims: ["GI-AF-002"] },
    ],
    definitive: [
      { action: "Symptoms 1 week or more without improvement: consider rectal GTN ointment for 6 to 8 weeks", claims: ["GI-AF-002"] },
      { action: "Review primary fissure at 6 to 8 weeks; continue diet measures after healing", claims: ["GI-AF-002"] },
    ],
    escalation: [
      { action: "Unhealed despite adherence: refer to a general or colorectal surgeon", claims: ["GI-AF-002"] },
      { action: "Children: seek specialist advice if not healed after 2 weeks or sooner if severe pain", claims: ["GI-AF-002"] },
    ],
  },
  reasoning: [
    { answer: "Anoderm below the dentate line is very sensitive; the internal sphincter keeps tonic pressure." },
    { answer: "Hard stool tears the anoderm; pain triggers spasm, reducing blood flow and healing." },
    { answer: "Sharp pain on defecation lasting afterwards, a streak of blood, fear of opening bowels." },
    { answer: "Posterior midline split, spasm, history of constipation." },
    { answer: "Haemorrhoids, perianal abscess, Crohn disease, STI, anal cancer." },
    { answer: "Lateral, multiple or irregular fissures, or an older person, suggest a secondary cause." },
    { answer: "Soften stools, analgesia, GTN if not improving, surgical referral if unhealed." },
    { answer: "Do not miss Crohn disease or cancer; do not force a painful rectal examination." },
  ],
  twist: {
    change: "A 24-year-old man has two fissures on the side of the anus, a perianal skin tag and 3 months of diarrhoea with weight loss.",
    consequence: "Lateral and multiple fissures with bowel symptoms suggest a secondary cause such as Crohn disease: refer for investigation.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why glyceryl trinitrate helps an anal fissure heal.",
      prompt: "What is stopping healing?",
      keyPoints: ["Pain drives internal sphincter spasm", "Spasm raises pressure and reduces perfusion", "GTN releases nitric oxide", "Sphincter relaxes, blood flow improves, tear heals"],
      model: "Pain from the fissure causes spasm of the internal sphincter, raising pressure and reducing blood flow to the tear. GTN releases nitric oxide, relaxing the smooth muscle sphincter, which lowers pressure, improves perfusion and lets the fissure heal.",
      rule: "Relax the sphincter, feed the tear.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old has had painful defecation for 10 weeks. There is a deep fissure with visible muscle fibres and a skin tag.",
      prompt: "Is this acute or chronic, and why does that matter?",
      keyPoints: ["Present 6 weeks or more", "Visible muscle fibres and sentinel tag", "Chronic fissure", "Less likely to heal without escalation"],
      model: "A chronic anal fissure: present over 6 weeks, deep with muscle fibres and a sentinel tag. If it does not heal with conservative measures and GTN, refer to a surgeon.",
      answerLabel: "Chronic anal fissure",
      rule: "Six weeks makes it chronic.",
    },
    q3: {
      kind: "investigation",
      stem: "A 78-year-old develops a new anal fissure with no history of constipation.",
      lead: "Why is this concerning?",
      options: [
        { text: "Primary fissures are uncommon in older people; look for an underlying cause", why: "Correct. CKS." },
        { text: "Fissures are commonest in older people", why: "Peak is 15 to 40 years.", errorType: "knowledge" },
        { text: "It needs no assessment", why: "Investigation is warranted.", errorType: "application" },
        { text: "It proves haemorrhoids", why: "Different condition.", errorType: "discrimination" },
        { text: "Only a blood test is needed", why: "Examination and investigation for cause needed.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Consider cancer, IBD or other secondary causes.",
      rule: "New fissure in old age: look for a cause.",
    },
    q4: {
      kind: "management",
      stem: "An adult's fissure is no better after 10 days of fibre, fluids and paracetamol.",
      lead: "What should be considered?",
      options: [
        { text: "Rectal GTN ointment for 6 to 8 weeks", why: "Correct. CKS." },
        { text: "Immediate surgery", why: "Medical treatment first.", errorType: "sequencing" },
        { text: "Oral antibiotics", why: "Not an infection.", errorType: "mechanism" },
        { text: "Codeine for pain", why: "Worsens constipation.", errorType: "mechanism" },
        { text: "Rubber band ligation", why: "For haemorrhoids.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Consider GTN if symptoms persist 1 week or more without improvement.",
      rule: "No better in a week: GTN.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which feature suggests a fissure is secondary rather than primary?",
      lead: "Choose one.",
      options: [
        { text: "A lateral position", why: "Correct. Lateral, multiple or irregular fissures suggest a secondary cause." },
        { text: "Posterior midline position", why: "Typical of primary fissures.", errorType: "discrimination" },
        { text: "Pain on defecation", why: "Common to all fissures.", errorType: "reading" },
        { text: "Age 25", why: "Peak age for primary fissure.", errorType: "knowledge" },
        { text: "Bright red blood", why: "Common to all fissures.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Lateral fissures raise concern for Crohn disease, STI or cancer.",
      rule: "Off the midline: look deeper.",
    },
  },
  levels: {
    "Hard stool or straining": { beginner: "Hard poo or straining" },
    "Tear in the anoderm below the dentate line": { beginner: "A small tear in the skin" },
    "Sharp pain on defecation, bright red blood": { beginner: "Sharp pain when pooing, a little blood" },
    "Internal sphincter spasm": { beginner: "The muscle clamps tight" },
    "Reduced blood flow to the posterior midline": { beginner: "Less blood reaches the tear" },
    "Chronic fissure with skin tag": { beginner: "A tear that will not heal" },
  },
  enquiry: {
    opening: "The idea that sphincter spasm starves a fissure of blood changed treatment from cutting to relaxing.",
    questions: [
      {
        question: "Is poor blood flow the main reason chronic fissures do not heal?",
        status: "emerging",
        answer: {
          beginner: "It seems to be an important part, but probably not the whole story.",
          student: "Studies show raised sphincter pressure and reduced flow at the posterior midline; treatments that lower pressure improve healing.",
          advanced: "Not all chronic fissures have high pressure, especially some postpartum fissures, so other mechanisms may contribute.",
        },
        discriminate: "Would fissures in people with normal sphincter pressure respond less to GTN?",
        limits: "Measuring perfusion and pressure in the anal canal is difficult and variable.",
        claims: ["GI-AF-010"],
      },
    ],
  },
  sources: [S.cksFissure, S.textbook],
  claims: [
    { id: "GI-AF-001", text: "Tear or ulcer in the anal canal lining causing pain on defecation; acute under 6 weeks, chronic 6 weeks or more; primary or secondary (constipation, IBD, STI, colorectal cancer); peak 15 to 40 years, primary uncommon in elderly; pain, bright red bleeding, spasm; posterior midline, about 10% anterior; secondary if irregular, multiple or lateral; EUA if unclear.", source: "cks-anal-fissure", locator: "Summary", review: "unreviewed" },
    { id: "GI-AF-002", text: "Refer if serious cause suspected; fibre, fluids, hygiene; paracetamol or ibuprofen, warm baths, short topical anaesthetic; GTN for 6 to 8 weeks if 1 week or more without improvement; review at 6 to 8 weeks; refer if unhealed; children specialist advice at 2 weeks.", source: "cks-anal-fissure", locator: "Summary: management", review: "unreviewed" },
    { id: "GI-AF-010", text: "Mechanism: somatic anoderm innervation, internal sphincter hypertonia, posterior midline ischaemia, nitric oxide relaxation by GTN.", source: "physiology-text", review: "unreviewed" },
  ],
};
