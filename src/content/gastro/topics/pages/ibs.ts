import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Irritable bowel syndrome. Teaching draft, not clinically reviewed.
 * NICE CG61 and NG12 1.5.5 read on 2026-12-17.
 */
export const ibs: TopicPage = {
  slug: "ibs",
  vignette: {
    text:
      "A 29-year-old woman has had crampy lower abdominal pain on and off for a year. The pain eases after she opens her bowels. Some weeks her stools are loose and urgent, others hard and she strains. She feels bloated by the evening and passes mucus. She has not lost weight, has no rectal bleeding and does not wake at night with symptoms.",
    question: "The pain is real, but nothing will show on a scan. Where does it come from?",
    reveal:
      "Irritable bowel syndrome: a disorder of gut-brain interaction with visceral hypersensitivity and altered motility, not structural damage. NICE criteria: pain relieved by defecation or linked to altered bowel frequency or form, plus at least 2 of altered passage, bloating, worse with eating, or mucus. Check FBC, ESR or plasma viscosity, CRP and coeliac antibodies; look for red flags.",
  },
  summary: {
    beginner:
      "Irritable bowel syndrome (IBS) is a long-term condition where the gut is extra sensitive and moves in an irregular way. It causes tummy pain, bloating and changes in poo, but it does not damage the bowel.",
    student:
      "IBS is a chronic functional disorder diagnosed on positive criteria after excluding red flags. Subtypes are IBS with diarrhoea, with constipation, or mixed. First-line care is explanation, lifestyle and diet advice, then symptom-targeted drugs: antispasmodics, laxatives (not lactulose), loperamide. Low-dose tricyclic antidepressants are second line. Specialist dietetic advice (for example low FODMAP) and psychological therapies help refractory cases.",
    advanced:
      "Mechanisms include visceral hypersensitivity, altered central pain processing, low-grade mucosal immune activation, altered microbiota and post-infectious changes. Low-dose TCAs act on pain pathways at doses below those used for depression.",
  },
  normal: {
    beginner: "The gut squeezes food along in waves and sends signals to the brain, which mostly ignores them unless something is wrong.",
    student:
      "The enteric nervous system coordinates peristalsis and secretion. Visceral afferents carry stretch and chemical signals through the spinal cord to the brain, which filters most of them out of awareness.",
    advanced: "Descending pathways from the brainstem normally inhibit visceral pain transmission at the dorsal horn; stress and attention can change this gain.",
  },
  keyPoints: [
    "Consider IBS with at least 6 months of pain or discomfort, bloating or bowel habit change.",
    "Look for red flags: cancer features and inflammatory markers for IBD.",
    "Tests: FBC, ESR or plasma viscosity, CRP, coeliac antibodies.",
    "Laxatives but not lactulose; loperamide for diarrhoea; antispasmodics as needed.",
    "Women 50 and over with new IBS-type symptoms: test for ovarian cancer.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Gut infection, stress, diet or microbiome change",
      why: {
        beginner: "A tummy bug, stress or certain foods can set it off.",
        student: "Post-infectious IBS after gastroenteritis is well described; psychological stress and dietary fermentable carbohydrates can provoke symptoms.",
      },
      uncertain: true,
      claims: ["GI-IBS-010"],
    },
    {
      id: "brain-gut",
      kind: "process",
      label: "Altered gut-brain signalling",
      from: [{ id: "trigger", verb: "changes", type: "causes" }],
      why: "Two-way signals between the enteric nervous system and brain are amplified.",
      claims: ["GI-IBS-010"],
    },
    {
      id: "hypersensitivity",
      kind: "process",
      label: "Visceral hypersensitivity",
      from: [{ id: "brain-gut", verb: "turns up the gain on", type: "causes" }],
      predict: "If normal gut stretching now feels painful, what would a meal or gas do?",
      why: "Normal amounts of stretch are felt as pain or bloating.",
      claims: ["GI-IBS-010"],
    },
    {
      id: "motility",
      kind: "process",
      label: "Altered motility and secretion",
      from: [{ id: "brain-gut", verb: "disturbs", type: "causes" }],
      why: "Transit becomes faster (diarrhoea) or slower (constipation), or alternates.",
      claims: ["GI-IBS-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Pain relieved by defecation",
      from: [{ id: "hypersensitivity", verb: "makes distension painful", type: "causes" }],
      why: "Pain eases when stool and gas leave and distension falls. NICE uses this as a core criterion.",
      claims: ["GI-IBS-001"],
    },
    {
      id: "bloating",
      kind: "symptom",
      label: "Bloating, worse after eating",
      from: [{ id: "hypersensitivity", verb: "amplifies gas and stretch", type: "causes" }],
      why: "Fermentation of poorly absorbed carbohydrates adds gas, felt more strongly.",
      claims: ["GI-IBS-001"],
    },
    {
      id: "habit",
      kind: "symptom",
      label: "Diarrhoea, constipation or both; mucus",
      from: [{ id: "motility", verb: "changes stool form", type: "causes" }],
      why: "Altered transit changes stool water content; urgency and incomplete evacuation are common.",
      claims: ["GI-IBS-001"],
    },
  ],
  mindMap: [
    { label: "Criteria", items: ["Pain relieved by defecation", "Altered frequency or form", "Plus 2 of: altered passage, bloating, worse with food, mucus"] },
    { label: "Red flags", items: ["Weight loss", "Rectal bleeding", "Anaemia", "Age-related cancer criteria", "Raised inflammatory markers", "Family history of bowel or ovarian cancer"] },
    { label: "Tests", items: ["FBC", "ESR or plasma viscosity", "CRP", "Coeliac antibodies (EMA or tTG)"] },
    { label: "Treatment", items: ["Explanation and self-help", "Regular meals, fibre review", "Antispasmodics", "Laxatives (not lactulose)", "Loperamide", "Low-dose TCA", "Low FODMAP with a dietitian", "CBT or hypnotherapy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Abdominal pain or discomfort relieved by defecation", node: "pain", presents: ["abdominal-pain"], claims: ["GI-IBS-001"] },
      { text: "Bloating and distension", node: "bloating", presents: ["abdominal-distension"], claims: ["GI-IBS-001"] },
      { text: "Change in bowel habit: diarrhoea, constipation or alternating", node: "habit", presents: ["bowel-habit-change", "diarrhoea", "constipation-presentation"], claims: ["GI-IBS-001"] },
      { text: "Urgency, straining, incomplete evacuation, mucus", node: "habit", claims: ["GI-IBS-001"] },
    ],
    signs: [
      { text: "Usually normal examination", node: "hypersensitivity" },
    ],
    labs: [
      { text: "Normal FBC, ESR, CRP and coeliac antibodies", node: "brain-gut", claims: ["GI-IBS-002"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "FBC, ESR or plasma viscosity, CRP",
        shows: {
          beginner: "Blood tests check for anaemia and inflammation that would point elsewhere.",
          student: "Excludes anaemia and inflammation; raised inflammatory markers are a red flag for IBD.",
        },
        node: "brain-gut",
        claims: ["GI-IBS-002"],
      },
      { test: "Coeliac antibodies (EMA or tTG)", shows: "Coeliac disease can mimic IBS.", node: "brain-gut", claims: ["GI-IBS-002"] },
    ],
    confirmatory: [
      { test: "Positive diagnostic criteria with no red flags", shows: "IBS is a positive diagnosis, not just a diagnosis of exclusion.", node: "pain", claims: ["GI-IBS-001"] },
    ],
    definitive: [
      { test: "Not needed if criteria met: ultrasound, sigmoidoscopy, colonoscopy, thyroid tests, stool ova, faecal occult blood, hydrogen breath test", shows: "NICE lists these as unnecessary to confirm IBS.", node: "brain-gut", claims: ["GI-IBS-002"] },
      { test: "CA125 in women 50 and over with new IBS-type symptoms", shows: "IBS rarely starts at this age; NG12 asks for tests for ovarian cancer.", node: "bloating", claims: ["GI-IBS-004"] },
    ],
  },
  management: {
    immediate: [
      { action: "Explain the diagnosis and the importance of self-help; check for red flags at every review", claims: ["GI-IBS-003"] },
    ],
    firstLine: [
      { action: "Regular meals, fluids, limit tea and coffee to 3 cups, reduce alcohol, fizzy drinks and resistant starch; avoid sorbitol if diarrhoea", claims: ["GI-IBS-003"] },
      { action: "Review fibre: usually reduce; avoid insoluble fibre such as bran; soluble fibre (ispaghula, oats) if increasing", claims: ["GI-IBS-003"] },
      { action: "Antispasmodics as needed; laxatives for constipation but not lactulose; loperamide first for diarrhoea", claims: ["GI-IBS-005"] },
    ],
    definitive: [
      { action: "Second line: low-dose tricyclic antidepressant (5 to 10 mg amitriptyline equivalent at night); SSRI only if TCAs ineffective", claims: ["GI-IBS-005"] },
      { action: "Persistent symptoms: single food avoidance or exclusion diets such as low FODMAP, with an expert dietitian", claims: ["GI-IBS-003"] },
    ],
    escalation: [
      { action: "Refractory after 12 months of drug treatment: consider CBT, hypnotherapy or psychological therapy", claims: ["GI-IBS-005"] },
      { action: "Linaclotide only if laxatives from different classes failed and constipation for at least 12 months", claims: ["GI-IBS-005"] },
    ],
  },
  reasoning: [
    { answer: "The gut moves by coordinated peristalsis and sends sensory signals the brain usually filters out." },
    { answer: "Altered gut-brain signalling causes visceral hypersensitivity and disordered motility." },
    { answer: "Normal stretch feels painful and bloated; transit changes give diarrhoea, constipation or both." },
    { answer: "Pain relieved by defecation, bloating, altered stool, mucus, over at least 6 months, without red flags." },
    { answer: "Coeliac disease, IBD, colorectal cancer, ovarian cancer, bile acid diarrhoea, microscopic colitis." },
    { answer: "Weight loss, rectal bleeding, anaemia, raised inflammatory markers or new symptoms at 50 or over need investigation." },
    { answer: "Explanation, diet and lifestyle, symptom-targeted drugs, then low-dose TCA, dietitian, psychological therapy." },
    { answer: "Do not over-investigate when criteria are met; do not miss coeliac disease or ovarian cancer." },
  ],
  twist: {
    change: "Same symptoms, but she is 56, the bloating began 4 months ago and happens most days.",
    consequence: "IBS rarely starts after 50. NG12 asks for CA125 and, depending on age-specific thresholds, an urgent ultrasound to look for ovarian cancer.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with IBS feels pain from an amount of gas that does not bother others.",
      prompt: "Think about the signal, not the gas.",
      keyPoints: ["The amount of stretch is normal", "Visceral afferents or central processing are more sensitive", "Normal signals are perceived as pain", "So pain occurs without structural disease"],
      model: "In IBS the gut is not over-distended; the nerves and brain have turned up their sensitivity, so ordinary stretch from gas is perceived as pain and bloating. That is visceral hypersensitivity.",
      rule: "Normal input, amplified signal.",
    },
    q2: {
      kind: "recognition",
      stem: "A 34-year-old man has had 9 months of crampy pain eased by opening his bowels, loose stools with urgency, bloating and mucus. FBC, CRP, ESR and tTG are normal.",
      prompt: "What is the diagnosis and the first drug to try for his diarrhoea?",
      keyPoints: ["Meets NICE criteria", "No red flags, normal tests", "IBS with diarrhoea", "Loperamide first-choice antimotility drug"],
      model: "IBS with predominant diarrhoea: pain relieved by defecation plus urgency, bloating and mucus, with normal baseline tests. Loperamide is the first choice for diarrhoea, titrated to a soft formed stool, alongside diet advice.",
      answerLabel: "IBS with diarrhoea; loperamide",
      rule: "Criteria plus normal tests: diagnose IBS.",
    },
    q3: {
      kind: "investigation",
      stem: "A 27-year-old meets IBS criteria with no red flags.",
      lead: "Which test does NICE recommend to exclude other diagnoses?",
      options: [
        { text: "Coeliac antibodies (EMA or tTG)", why: "Correct. CG61 1.1.2.1." },
        { text: "Colonoscopy", why: "Not necessary when criteria are met without red flags.", errorType: "knowledge" },
        { text: "Hydrogen breath test", why: "Listed as unnecessary.", errorType: "knowledge" },
        { text: "Thyroid function test", why: "Listed as unnecessary to confirm IBS.", errorType: "reading" },
        { text: "Abdominal ultrasound", why: "Listed as unnecessary.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "FBC, ESR or plasma viscosity, CRP and coeliac antibodies.",
      rule: "Four tests, then trust the criteria.",
    },
    q4: {
      kind: "management",
      stem: "A woman with IBS and constipation asks for a laxative.",
      lead: "Which laxative should she be discouraged from taking?",
      options: [
        { text: "Lactulose", why: "Correct. CG61 1.2.2.2: fermentation worsens bloating." },
        { text: "Ispaghula", why: "Soluble fibre is suitable.", errorType: "knowledge" },
        { text: "Macrogol", why: "An osmotic laxative that is not discouraged.", errorType: "knowledge" },
        { text: "Senna", why: "A stimulant laxative that may be used.", errorType: "knowledge" },
        { text: "None: laxatives are not used in IBS", why: "Laxatives should be considered for constipation.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Lactulose is fermented by colonic bacteria, producing gas and bloating (mechanism point, textbook check pending).",
      rule: "Not lactulose in IBS.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 31-year-old with presumed IBS has a CRP of 38 mg/L and 4 kg weight loss.",
      lead: "What is the next step?",
      options: [
        { text: "Refer to secondary care to investigate for IBD", why: "Correct. Raised inflammatory markers are a red flag (CG61 1.1.1.2)." },
        { text: "Start a low FODMAP diet", why: "Red flags first.", errorType: "sequencing" },
        { text: "Start amitriptyline", why: "Red flags first.", errorType: "sequencing" },
        { text: "Reassure: IBS can raise CRP", why: "IBS does not explain a raised CRP and weight loss.", errorType: "mechanism" },
        { text: "Repeat CRP in a year", why: "Delays investigation.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "IBS is a positive diagnosis, but only when red flags are absent.",
      rule: "Red flag means not IBS yet.",
    },
  },
  levels: {
    "Gut infection, stress, diet or microbiome change": { beginner: "A tummy bug, stress or food" },
    "Altered gut-brain signalling": { beginner: "Gut and brain talk too loudly" },
    "Visceral hypersensitivity": { beginner: "An extra-sensitive gut" },
    "Altered motility and secretion": { beginner: "The gut moves too fast or too slow" },
    "Pain relieved by defecation": { beginner: "Pain that eases after going to the toilet" },
    "Bloating, worse after eating": { beginner: "Bloating after meals" },
    "Diarrhoea, constipation or both; mucus": { beginner: "Runny poo, hard poo or both" },
  },
  enquiry: {
    opening: "IBS was once dismissed as 'all in the mind'. Research now shows real changes in nerves, immunity and microbes, but no single cause.",
    questions: [
      {
        question: "Is IBS one disease, or several with the same symptoms?",
        status: "debated",
        answer: {
          beginner: "Probably several. Different people may have different causes for similar symptoms.",
          student: "Post-infectious IBS, bile acid diarrhoea misdiagnosed as IBS and food-triggered symptoms suggest different subgroups.",
          advanced: "Biomarker studies (mucosal mast cells, microbiome profiles, bile acid synthesis markers) hint at subtypes, but none is established for routine use.",
        },
        discriminate: "Would a treatment aimed at one mechanism work dramatically in one subgroup and not at all in others?",
        limits: "Symptom-based criteria group people together before mechanisms are known.",
      },
    ],
  },
  sources: [S.cg61, S.ng12, S.textbook],
  claims: [
    { id: "GI-IBS-001", text: "Consider IBS with at least 6 months of pain or discomfort, bloating or bowel habit change; diagnose if pain relieved by defecation or associated with altered frequency or form, plus at least 2 of altered passage, bloating, worse with eating, mucus.", source: "nice-cg61", locator: "Recommendations 1.1.1.1 and 1.1.1.4", review: "unreviewed" },
    { id: "GI-IBS-002", text: "Assess for red flags (cancer, inflammatory markers for IBD); test FBC, ESR or plasma viscosity, CRP and coeliac antibodies; ultrasound, endoscopy, TFTs, stool ova, FOB and hydrogen breath tests are not necessary.", source: "nice-cg61", locator: "Recommendations 1.1.1.2, 1.1.2.1, 1.1.2.2", review: "unreviewed" },
    { id: "GI-IBS-003", text: "Self-help information; diet advice (regular meals, limit tea and coffee to 3 cups, reduce alcohol, fizzy drinks, resistant starch, avoid sorbitol with diarrhoea); reduce insoluble fibre, use soluble fibre; low FODMAP only with an expert.", source: "nice-cg61", locator: "Recommendations 1.2.1.1, 1.2.1.4, 1.2.1.5, 1.2.1.8", review: "unreviewed" },
    { id: "GI-IBS-004", text: "Carry out tests for ovarian cancer in women aged 50 or over with symptoms in the last 12 months suggesting IBS.", source: "nice-ng12", locator: "Recommendation 1.5.5", review: "unreviewed" },
    { id: "GI-IBS-005", text: "Antispasmodics; laxatives but not lactulose; linaclotide only after laxatives fail and 12 months of constipation; loperamide first for diarrhoea; TCA second line at 5 to 10 mg; SSRI if TCA ineffective; psychological therapy if refractory at 12 months.", source: "nice-cg61", locator: "Recommendations 1.2.2.1 to 1.2.2.7 and 1.2.3.1", review: "unreviewed" },
    { id: "GI-IBS-010", text: "Mechanism: gut-brain axis, visceral hypersensitivity, altered motility, post-infectious IBS, fermentation of poorly absorbed carbohydrates.", source: "physiology-text", review: "unreviewed" },
  ],
};
