import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Bleeding per rectum (presentation). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const bleedingPerRectum: TopicPage = {
  slug: "bleeding-per-rectum",
  vignette: {
    text:
      "An 81-year-old woman on apixaban for atrial fibrillation passes a large amount of dark red blood and clots without pain, then feels faint on the toilet. In the emergency department her heart rate is 118 per minute and blood pressure 92/60 mmHg. Her abdomen is soft and non-tender. Rectal examination shows fresh and clotted blood but no mass.",
    question: "Where is the bleeding likely to be coming from, and what are the first steps?",
    reveal:
      "Painless, large-volume bleeding in an older person suggests a colonic source, most often diverticular disease or angiodysplasia, made worse by anticoagulation. She is haemodynamically unstable, so a brisk upper gastrointestinal source must also be considered. Resuscitate with two large-bore cannulae, crossmatch, transfuse as needed, withhold and consider reversing the apixaban, and arrange CT angiography to locate the bleed for radiological or endoscopic treatment.",
  },
  summary: {
    beginner:
      "Blood from the back passage can come from piles, a small tear, the large bowel or, if very heavy, from higher up in the gut. Small amounts of bright blood on the paper are usually from piles, but bleeding with a change in bowel habit, weight loss or tiredness needs checking for bowel cancer. Heavy bleeding with dizziness is an emergency.",
    student:
      "Bleeding per rectum: colour and mixing suggest the level. Bright red on the paper or dripping: anorectal (haemorrhoids painless, fissure painful). Dark red mixed with stool: colonic (cancer, colitis, diverticular disease, angiodysplasia). Blood and mucus with diarrhoea: colitis. Melaena: upper GI, but a brisk upper GI bleed can present as fresh red blood with shock. Acute: assess stability with observations and shock index; resuscitate, group and crossmatch; stable minor bleeds can be risk-scored for outpatient investigation; unstable bleeds need CT angiography then embolisation or endoscopy, and an upper GI source excluded. Chronic or outpatient: examine the abdomen, rectum and anus, FBC and ferritin, faecal immunochemical test (FIT), and colonoscopy or suspected-cancer referral when indicated.",
    advanced:
      "A raised urea relative to creatinine suggests blood digested in the small bowel, so points upstream. Diverticular bleeding is arterial (vasa recta stretched over the dome of a diverticulum) and usually stops spontaneously, which is why many unstable bleeds are no longer active at colonoscopy and why CT angiography, which detects active extravasation, is preferred in unstable patients.",
  },
  normal: {
    beginner: "Normally stool has no visible blood. The lining of the bowel and the cushions in the back passage have a rich blood supply.",
    student:
      "The colon is supplied by the superior and inferior mesenteric arteries; the anal canal has vascular cushions that aid continence. Blood is altered (darkened) by transit and digestion: the further from the anus, the darker it becomes.",
    advanced: "The dentate line separates somatically innervated anoderm (painful lesions) from viscerally innervated mucosa (painless internal haemorrhoids).",
  },
  keyPoints: [
    "Bright red on paper: anorectal. Dark and mixed: colonic. Melaena: upper GI.",
    "Painful bright bleeding after a hard stool: fissure. Painless dripping: haemorrhoids.",
    "Shock with fresh red blood: think of a brisk upper GI bleed too.",
    "Change in bowel habit, weight loss or iron deficiency anaemia: suspected-cancer pathway.",
    "Unstable: resuscitate, crossmatch, CT angiography.",
  ],
  mechanism: [
    {
      id: "vessels",
      kind: "trigger",
      label: "Richly supplied bowel wall and anal cushions",
      why: {
        beginner: "The bowel lining and back passage have many small blood vessels that can bleed.",
        student: "Mucosal capillaries, submucosal vessels and anal vascular cushions; blood darkens with transit time.",
      },
      claims: ["GIP-BPR-010"],
    },
    {
      id: "anorectal",
      kind: "process",
      label: "Anal cushions engorge or anoderm tears",
      from: [{ id: "vessels", verb: "with straining and hard stool,", type: "causes" }],
      why: {
        beginner: "Piles swell and bleed; a tear in the skin of the back passage bleeds and hurts.",
        student: "Haemorrhoids: painless bright blood on paper or dripping. Fissure: sharp pain on defecation with a streak of blood, usually posterior midline.",
      },
      claims: ["GIP-BPR-010"],
    },
    {
      id: "diverticular",
      kind: "process",
      label: "Vessel ruptures at a diverticulum or angiodysplasia",
      from: [{ id: "vessels", verb: "with age, stretched vessels can", type: "causes" }],
      predict: "Why is diverticular bleeding usually painless, while diverticulitis hurts?",
      why: {
        beginner: "A small artery in a pouch or a fragile vessel bursts, causing sudden heavy painless bleeding.",
        student: "Vasa recta stretched over a diverticulum rupture without inflammation; angiodysplasia gives recurrent painless bleeding in older people.",
      },
      claims: ["GIP-BPR-010"],
    },
    {
      id: "neoplasm",
      kind: "process",
      label: "Tumour surface ulcerates and oozes",
      from: [{ id: "vessels", verb: "in a fragile tumour,", type: "causes" }],
      why: {
        beginner: "A bowel cancer or polyp bleeds slowly, often unseen, causing low blood count.",
        student: "Left-sided tumours: visible dark blood mixed with stool and change in habit. Right-sided: occult loss and iron deficiency anaemia.",
      },
      claims: ["GIP-BPR-010"],
    },
    {
      id: "colitis",
      kind: "process",
      label: "Inflamed mucosa bleeds",
      from: [{ id: "vessels", verb: "when the lining is inflamed,", type: "causes" }],
      why: {
        beginner: "Infection, inflammatory bowel disease or poor blood supply makes the lining raw and bleed.",
        student: "Ulcerative colitis, Crohn's colitis, infective colitis, ischaemic colitis (sudden crampy left-sided pain then bloody stool in older vascular patients). Blood with mucus and diarrhoea.",
      },
      claims: ["GIP-BPR-010"],
    },
    {
      id: "pattern",
      kind: "symptom",
      label: "Colour, mixing, pain and bowel habit",
      from: [
        { id: "anorectal", verb: "gives bright blood on paper in", type: "reveals" },
        { id: "neoplasm", verb: "gives dark mixed blood in", type: "reveals" },
        { id: "colitis", verb: "gives bloody diarrhoea in", type: "reveals" },
      ],
      why: {
        beginner: "What the blood looks like and what comes with it points to where it is from.",
        student: "Bright, separate and on paper: anorectal. Dark and mixed: colonic. With mucus and urgency: colitis. With change in habit or weight loss: cancer.",
      },
      claims: ["GIP-BPR-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Haemoglobin, ferritin, urea and FIT",
      from: [
        { id: "neoplasm", verb: "shows iron deficiency in", type: "reveals" },
        { id: "diverticular", verb: "shows falling haemoglobin in", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests show how much blood has been lost and a stool test looks for hidden blood.",
        student: "Microcytic anaemia and low ferritin suggest chronic loss; raised urea relative to creatinine suggests an upper source; FIT detects occult blood for cancer triage.",
      },
      claims: ["GIP-BPR-010", "GIP-BPR-020"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Haemorrhagic shock",
      from: [{ id: "diverticular", verb: "if brisk leads to", type: "risk" }],
      why: {
        beginner: "Heavy bleeding drops blood pressure and starves organs of oxygen.",
        student: "Tachycardia, hypotension, shock index above 1; anticoagulants and antiplatelets make bleeding heavier and longer.",
      },
      claims: ["GIP-BPR-010", "GIP-BPR-020"],
    },
    {
      id: "anaemia",
      kind: "complication",
      label: "Iron deficiency anaemia and late cancer diagnosis",
      from: [{ id: "neoplasm", verb: "if missed leads to", type: "risk" }],
      why: "Attributing bleeding to haemorrhoids without examination or risk assessment can delay a colorectal cancer diagnosis.",
      claims: ["GIP-BPR-010"],
    },
  ],
  mindMap: [
    { label: "Anorectal", items: ["Haemorrhoids", "Anal fissure", "Anal cancer", "Rectal prolapse"] },
    { label: "Colonic", items: ["Diverticular bleed", "Angiodysplasia", "Colorectal cancer and polyps", "Post-polypectomy bleed"] },
    { label: "Inflammatory and ischaemic", items: ["Ulcerative colitis", "Crohn's disease", "Infective colitis", "Ischaemic colitis", "Radiation proctitis"] },
    { label: "Upper GI", items: ["Brisk peptic ulcer bleed", "Varices"] },
    { label: "Red flags", items: ["Shock or syncope", "Anticoagulant use", "Change in bowel habit", "Weight loss", "Iron deficiency anaemia", "Rectal or abdominal mass"] },
    { label: "Key tests", items: ["Observations and shock index", "FBC, U&E, clotting, crossmatch", "Digital rectal examination", "FIT", "CT angiography", "Colonoscopy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Bright red blood on the paper or dripping into the pan, painless", node: "anorectal", presents: ["perianal-symptoms"], claims: ["GIP-BPR-010"] },
      { text: "Sharp pain on opening bowels with a streak of blood", node: "anorectal", presents: ["perianal-symptoms"] },
      { text: "Dark blood mixed with stool and change in bowel habit", node: "neoplasm", presents: ["bowel-habit-change", "stool-colour-change"] },
      { text: "Bloody diarrhoea with mucus and urgency", node: "colitis", presents: ["diarrhoea"] },
      { text: "Large painless bleed with dizziness or collapse", node: "shock", presents: ["blackouts-and-faints", "massive-haemorrhage"] },
      { text: "Black, tarry stool", node: "vessels", presents: ["melaena"] },
      { text: "Weight loss and tiredness", node: "neoplasm", presents: ["weight-loss", "fatigue"] },
    ],
    signs: [
      { text: "Tachycardia, hypotension, pallor", node: "shock", presents: ["shock-presentation", "pallor-of-the-skin-and-conjunctiva"] },
      { text: "Rectal mass or abdominal mass", node: "neoplasm", presents: ["abdominal-mass"] },
      { text: "Visible fissure, prolapsing haemorrhoids or prolapse", node: "anorectal", presents: ["rectal-prolapse-presentation"] },
      { text: "Abdominal tenderness and fever", node: "colitis" },
    ],
    labs: [
      { text: "Microcytic anaemia with low ferritin", node: "labs", presents: ["anaemia-presentation"] },
      { text: "Raised urea out of proportion to creatinine", node: "labs" },
      { text: "Positive faecal immunochemical test", node: "labs", claims: ["GIP-BPR-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Observations, shock index, abdominal, anal and digital rectal examination",
        shows: {
          beginner: "Checks how unwell the person is and looks for piles, tears or a lump.",
          student: "Shock index above 1 indicates instability. Rectal examination confirms blood, colour and any mass; proctoscopy shows haemorrhoids.",
        },
        node: "pattern",
        claims: ["GIP-BPR-020"],
      },
      { test: "FBC, ferritin, U&E, LFT, clotting, group and crossmatch", shows: "Blood loss, chronicity, upper GI clue from urea, liver disease and coagulopathy.", node: "labs", claims: ["GIP-BPR-020"] },
    ],
    confirmatory: [
      { test: "Faecal immunochemical test (FIT) in primary care when cancer is possible", shows: "Occult blood; a positive result (at or above 10 micrograms of haemoglobin per gram of faeces) supports suspected-cancer referral.", node: "labs", claims: ["GIP-BPR-001"] },
      { test: "CT angiography in an unstable patient", shows: "Locates active bleeding for embolisation.", node: "diverticular", claims: ["GIP-BPR-020"] },
    ],
    definitive: [
      { test: "Colonoscopy (flexible sigmoidoscopy for distal symptoms); upper GI endoscopy if an upper source is possible", shows: "Identifies and may treat the source; tissue for cancer or colitis.", node: "neoplasm", claims: ["GIP-BPR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Unstable: ABCDE, two large-bore cannulae, crossmatch, restrictive blood transfusion, major haemorrhage protocol if massive; senior review", claims: ["GIP-BPR-020"] },
      { action: "Withhold anticoagulants and antiplatelets as appropriate; reverse anticoagulation in life-threatening bleeding with specialist advice", claims: ["GIP-BPR-020"] },
    ],
    firstLine: [
      { action: "Stable minor bleed: risk score; low risk can be discharged for outpatient investigation, higher risk admitted for colonoscopy", claims: ["GIP-BPR-020"] },
      { action: "Haemorrhoids and fissure: fibre, fluids and stool softeners; topical treatments; fissure can be treated with topical glyceryl trinitrate or diltiazem", claims: ["GIP-BPR-020"] },
    ],
    definitive: [
      { action: "Treat the source: radiological embolisation, endoscopic therapy, banding of haemorrhoids, colitis treatment, or cancer pathway", claims: ["GIP-BPR-020"] },
    ],
    escalation: [
      { action: "Ongoing bleeding despite embolisation or endoscopy: surgery; suspected cancer features: urgent suspected-cancer referral", claims: ["GIP-BPR-001", "GIP-BPR-020"] },
    ],
  },
  reasoning: [
    { answer: "The bowel wall and anal cushions are richly supplied; blood darkens the further it travels." },
    { answer: "Cushions engorge or the anus tears, a vessel ruptures, a tumour oozes, or inflamed mucosa bleeds." },
    { answer: "Small losses cause iron deficiency; brisk losses cause shock; missed tumours progress." },
    { answer: "Colour, mixing with stool, pain, bowel habit and haemodynamic state point to level and cause." },
    { answer: "Most likely: haemorrhoids, fissure, diverticular bleed. Most dangerous: brisk upper GI or diverticular haemorrhage with shock, colorectal cancer, severe colitis, ischaemic colitis." },
    { answer: "Shock or syncope, anticoagulation, change in bowel habit, weight loss, anaemia, a mass, or bloody diarrhoea with systemic upset." },
    { answer: "Resuscitate the unstable, locate and stop the bleeding, and investigate the stable patient for cancer." },
    { answer: "Instability moves the patient to CT angiography and intervention; cancer features move them to urgent referral." },
  ],
  twist: {
    change: "Instead, a 34-year-old has fresh blood on the paper and pain like passing glass after a constipated stool. Observations are normal.",
    consequence: "An anal fissure is most likely: examine gently, treat constipation and give topical treatment; no emergency investigation is needed if there are no red flags.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why bleeding from a fissure hurts but bleeding from internal haemorrhoids does not.",
      prompt: "Where is the dentate line and what supplies each side?",
      keyPoints: ["Fissures lie below the dentate line", "Anoderm has somatic sensory nerves", "Internal haemorrhoids arise above the dentate line", "Mucosa above it has visceral innervation insensitive to cutting"],
      model: "A fissure is a tear in the anoderm below the dentate line, which is supplied by somatic nerves and very sensitive; sphincter spasm adds pain. Internal haemorrhoids arise above the dentate line, where visceral nerves do not sense tearing, so they bleed painlessly.",
      rule: "Below the line hurts.",
    },
    q2: {
      kind: "recognition",
      stem: "A 65-year-old man has a heart rate of 125 per minute and blood pressure of 85/50 mmHg after passing a large volume of fresh red blood. His urea is markedly raised.",
      prompt: "What important source must be considered and what are the priorities?",
      keyPoints: ["Brisk upper GI bleed can present with fresh red blood", "Raised urea suggests upper source", "Resuscitate with blood", "Upper GI endoscopy or CT angiography", "Major haemorrhage protocol if needed"],
      model: "A brisk upper gastrointestinal bleed, for example a duodenal ulcer, can present as fresh rectal blood with shock, and a raised urea supports it. Resuscitate, activate the major haemorrhage protocol if needed, and arrange urgent upper GI endoscopy or CT angiography.",
      answerLabel: "Brisk upper GI bleed",
      rule: "Shock plus fresh blood: think upper too.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old has six weeks of bloody diarrhoea with mucus and urgency, eight times a day. Stool cultures are negative.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Ulcerative colitis", why: "Correct. Bloody diarrhoea with mucus and urgency, culture negative." },
        { text: "Haemorrhoids", why: "Do not cause diarrhoea with mucus and urgency.", errorType: "discrimination" },
        { text: "Diverticular bleed", why: "Painless large bleeds in older people.", errorType: "discrimination" },
        { text: "Angiodysplasia", why: "Painless bleeding in older people without diarrhoea.", errorType: "knowledge" },
        { text: "Anal fissure", why: "Painful bright blood with hard stool.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Blood with mucus and diarrhoea suggests colitis; negative cultures over weeks favour inflammatory bowel disease.",
      rule: "Blood plus mucus plus diarrhoea: colitis.",
    },
    q4: {
      kind: "investigation",
      stem: "A 66-year-old man has had intermittent rectal bleeding and looser stools for two months. He is well and examination is normal.",
      lead: "What is the most appropriate next step in primary care?",
      options: [
        { text: "FBC and a faecal immunochemical test, with urgent suspected-cancer referral if positive or other red flags", why: "Correct. FIT triages risk of colorectal cancer." },
        { text: "Reassure that it is likely haemorrhoids", why: "Change in bowel habit at his age needs assessment.", errorType: "application" },
        { text: "CT angiography", why: "For active brisk bleeding, not stable intermittent bleeding.", errorType: "threshold" },
        { text: "Stool culture only", why: "Does not address cancer risk.", errorType: "knowledge" },
        { text: "Upper GI endoscopy", why: "Symptoms point to a lower GI source.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Rectal bleeding with change in bowel habit in an older adult is a cancer red flag; FIT and blood count guide referral.",
      rule: "Bleeding plus habit change: FIT and refer.",
    },
    q5: {
      kind: "management",
      stem: "An 80-year-old on a direct oral anticoagulant has a large painless rectal bleed. Heart rate 120 per minute, blood pressure 88/55 mmHg.",
      lead: "What is the first step?",
      options: [
        { text: "Resuscitate with large-bore access, crossmatch and blood, and withhold the anticoagulant", why: "Correct. Stabilise first." },
        { text: "Urgent colonoscopy before resuscitation", why: "Unsafe in an unstable patient; resuscitate first.", errorType: "sequencing" },
        { text: "Start a proton pump inhibitor and observe", why: "Does not address shock.", errorType: "application" },
        { text: "Discharge with outpatient colonoscopy", why: "Unstable patients need admission.", errorType: "threshold" },
        { text: "Give tranexamic acid alone", why: "Does not replace resuscitation.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Resuscitation and anticoagulant management come before locating the source with CT angiography.",
      rule: "Shock: resuscitate first.",
      safetyCritical: true,
    },
  },
  levels: {
    "Richly supplied bowel wall and anal cushions": { beginner: "The bowel has lots of small blood vessels" },
    "Anal cushions engorge or anoderm tears": { beginner: "Piles or a small tear bleed" },
    "Vessel ruptures at a diverticulum or angiodysplasia": { beginner: "A vessel in the bowel bursts" },
    "Tumour surface ulcerates and oozes": { beginner: "A growth bleeds slowly" },
    "Inflamed mucosa bleeds": { beginner: "An inflamed lining bleeds" },
    "Colour, mixing, pain and bowel habit": { beginner: "What the blood looks like" },
    "Haemoglobin, ferritin, urea and FIT": { beginner: "Blood and stool tests" },
    "Haemorrhagic shock": { beginner: "Blood pressure falls" },
    "Iron deficiency anaemia and late cancer diagnosis": { beginner: "Hidden bleeding and missed cancer" },
  },
  enquiry: {
    opening: "Most diverticular bleeds stop on their own, yet some return again and again.",
    questions: [
      {
        question: "Why does diverticular bleeding usually stop by itself, and why does it recur in some people?",
        status: "debated",
        answer: {
          beginner: "The burst vessel often seals itself, but the weak spot can stay and bleed again.",
          student: "The ruptured vasa recta contracts and clots; recurrence is linked to the same weakened segment and to anticoagulant or antiplatelet use.",
          advanced: "The relative contribution of medicines, hypertension and vessel structure to recurrence is uncertain, and whether routine colonoscopy after a self-limiting bleed changes outcomes is debated.",
        },
        discriminate: "Follow patients after a first bleed comparing those who stop and continue antithrombotic medicines.",
        limits: "Bleeding sources are often not confirmed because the bleed has stopped by the time of colonoscopy.",
        claims: ["GIP-BPR-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-BPR-010", text: "Blood supply of the colon and anal canal; the dentate line and pain; mechanisms and patterns of haemorrhoidal, fissure, diverticular, angiodysplasia, neoplastic, inflammatory and ischaemic bleeding; colour of blood by level; raised urea with upper GI bleeding; shock and the effect of anticoagulants; diverticular bleeding recurrence. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-BPR-001", text: "NICE NG12 (read 2026-12-19): offer quantitative FIT to guide referral for suspected colorectal cancer in adults with an abdominal mass, change in bowel habit, iron-deficiency anaemia, age 40 and over with unexplained weight loss and abdominal pain, under 50 with rectal bleeding and unexplained abdominal pain or weight loss, 50 and over with unexplained rectal bleeding, abdominal pain or weight loss, or 60 and over with anaemia even without iron deficiency, even after a previous negative screening FIT. Refer on a suspected cancer pathway if FIT is at least 10 micrograms haemoglobin per gram of faeces; safety-net below 10 and do not delay referral if concern persists. Consider referral for a rectal mass, and for an unexplained anal mass or ulceration, without FIT.", source: "nice-ng12", locator: "Recommendations 1.3.1 to 1.3.6", review: "unreviewed" },
    { id: "GIP-BPR-020", text: "Observations and shock index; examination including digital rectal examination; FBC, ferritin, U&E, clotting and crossmatch; FIT with a positive result at or above 10 micrograms of haemoglobin per gram of faeces supporting suspected-cancer referral; risk scoring of stable bleeds; CT angiography for unstable bleeding; colonoscopy and upper GI endoscopy; restrictive transfusion and major haemorrhage protocol; withholding and reversing anticoagulation; conservative and topical treatment of haemorrhoids and fissure; embolisation, endoscopic therapy and surgery. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
