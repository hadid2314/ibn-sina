import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Phimosis and paraphimosis as presentations: a tight or stuck foreskin. Separates normal non-retractile foreskin in
 * childhood from pathological scarring, balanoposthitis and the emergency of a trapped retracted foreskin. Teaching
 * draft, not clinically reviewed. Investigation and management points come from general UK teaching and have not yet
 * been checked against UK guidance.
 */
export const phimosisParaphimosisPresentation: TopicPage = {
  slug: "phimosis-paraphimosis-presentation",
  vignette: {
    text:
      "A 74-year-old man on a medical ward had a urinary catheter inserted overnight. Six hours later he complains of a painful, swollen penis. The foreskin is pulled back behind the head of the penis, which is swollen and dusky, with a tight band of tissue just behind it. He is otherwise stable.",
    question: "What has happened, and what needs doing first?",
    reveal:
      "Paraphimosis: the foreskin was retracted for catheterisation and not returned. The tight ring of foreskin behind the glans blocks venous and lymphatic return, so the glans and the trapped foreskin swell, which tightens the ring further. It is a urological emergency because arterial inflow can eventually fail. Give analgesia, reduce the swelling (firm compression, cold) and try manual reduction; if that fails, call urology urgently for a dorsal slit. It is preventable: always replace the foreskin after examination or catheterisation.",
  },
  summary: {
    beginner:
      "Phimosis means the foreskin is too tight to pull back. In young boys this is normal and usually loosens with time. In older boys and men it can be caused by scarring or infection. Paraphimosis is different and urgent: the foreskin has been pulled back and cannot go forward again, so the end of the penis swells and its blood supply is at risk.",
    student:
      "Physiological phimosis is a normal, non-scarred, non-retractile foreskin in young children; it needs no treatment and the foreskin must not be forcibly retracted. Pathological phimosis follows scarring of the preputial opening, most often from lichen sclerosus (balanitis xerotica obliterans, BXO) or recurrent balanoposthitis, and gives a white, fibrous ring. In adults, phimosis and balanitis should prompt a check for diabetes and for a lesion under the foreskin. Paraphimosis is a retracted foreskin trapped behind the glans, often after catheterisation or examination: treat with analgesia, reduction of oedema and manual reduction, with urgent urology if this fails.",
    advanced:
      "The distinction between physiological and pathological phimosis is clinical: a healthy, pouting, unscarred opening that balloons on voiding is normal; a pale, contracted, scarred ring is not. Lichen sclerosus is a chronic inflammatory dermatosis and carries a small risk of penile squamous cell carcinoma, so persistent changes need follow-up. Phimosis itself is a risk factor for penile cancer because smegma and chronic inflammation are retained, and it can hide a tumour.",
  },
  normal: {
    beginner: "The foreskin covers the head of the penis and slides back over it. In babies it is stuck down, and it loosens slowly through childhood.",
    student:
      "At birth the inner foreskin is fused to the glans by physiological adhesions. These separate gradually, helped by intermittent erections and keratin debris (smegma), so most foreskins become retractable during childhood and nearly all by the end of adolescence.",
    advanced: "Normal non-retractility is not a disease. Forced retraction tears the preputial opening and can cause the scarring that leads to true phimosis.",
  },
  keyPoints: [
    "A non-retractile foreskin in a young child is usually physiological: reassure and do not forcibly retract.",
    "A white, scarred, contracted opening suggests lichen sclerosus (BXO), a cause of pathological phimosis.",
    "Adult phimosis or balanitis: check for diabetes and look for a lesion under the foreskin.",
    "Paraphimosis is an emergency: analgesia, reduce oedema, manual reduction, urgent urology if it fails.",
    "Always return the foreskin after examination or catheterisation.",
  ],
  mechanism: [
    {
      id: "foreskin",
      kind: "trigger",
      label: "Foreskin normally separates from the glans and retracts",
      why: {
        beginner: "The foreskin starts stuck to the head of the penis and loosens slowly over childhood.",
        student: "Physiological preputial adhesions separate through childhood; the preputial opening must stretch enough to pass back over the glans and return.",
      },
      claims: ["MHP-PHI-010"],
    },
    {
      id: "physio",
      kind: "process",
      label: "Adhesions persist normally in childhood (physiological phimosis)",
      from: [{ id: "foreskin", verb: "is delayed when", type: "causes" }],
      why: {
        beginner: "In young boys the foreskin is often still stuck down. This is normal.",
        student: "Unscarred, healthy foreskin with a narrow but supple opening; may balloon on voiding. Resolves with time without treatment.",
      },
      claims: ["MHP-PHI-010"],
    },
    {
      id: "scar",
      kind: "process",
      label: "Scarring contracts the preputial opening (pathological phimosis)",
      from: [{ id: "foreskin", verb: "is blocked when", type: "causes" }],
      predict: "Why might forcing back a young child's foreskin make a tight foreskin worse later?",
      why: {
        beginner: "Damage, inflammation or a skin condition scars the opening of the foreskin so it becomes tight and stiff.",
        student: "Lichen sclerosus (BXO), recurrent balanoposthitis or forced retraction cause fibrosis. The opening becomes a white, inelastic ring that may crack and bleed when stretched.",
      },
      claims: ["MHP-PHI-010"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Inflammation under the foreskin (balanoposthitis)",
      from: [{ id: "foreskin", verb: "is narrowed when", type: "worsens" }],
      why: {
        beginner: "Infection or irritation under the foreskin makes it red, sore and swollen.",
        student: "Candida (especially with diabetes), bacterial infection, irritants and poor hygiene inflame the glans and foreskin; oedema and later scarring narrow the opening.",
      },
      claims: ["MHP-PHI-010"],
    },
    {
      id: "trapped",
      kind: "process",
      label: "Retracted foreskin trapped behind the glans (paraphimosis)",
      from: [{ id: "foreskin", verb: "becomes an emergency when", type: "causes" }],
      why: {
        beginner: "If a tight foreskin is pulled back and left there, it acts like a tight band.",
        student: "A relatively tight ring left behind the corona obstructs venous and lymphatic return; the glans and distal foreskin swell, which tightens the ring further in a vicious circle. Common after catheterisation, examination or sexual activity.",
      },
      claims: ["MHP-PHI-010"],
    },
    {
      id: "balloon",
      kind: "symptom",
      label: "Ballooning or spraying on voiding, pain on erection or intercourse",
      from: [
        { id: "scar", verb: "causes", type: "causes" },
        { id: "physio", verb: "can cause", type: "causes" },
      ],
      why: {
        beginner: "Urine collects under the foreskin before it dribbles out; a tight foreskin can hurt during erections.",
        student: "Ballooning alone is common in physiological phimosis; pain, bleeding, splitting, recurrent infection or a poor stream suggest a pathological cause.",
      },
      claims: ["MHP-PHI-010"],
    },
    {
      id: "glucose",
      kind: "lab",
      label: "Glycosuria or raised glucose in adult balanitis or phimosis",
      from: [{ id: "infect", verb: "may reveal", type: "reveals" }],
      why: {
        beginner: "A urine or blood sugar test can show diabetes, which makes infection under the foreskin more likely.",
        student: "Glucose in urine feeds candida; new phimosis or recurrent balanitis in an adult is a common first presentation of type 2 diabetes. Check urinalysis and HbA1c.",
      },
      claims: ["MHP-PHI-020"],
    },
    {
      id: "oedema",
      kind: "sign",
      label: "Swollen glans with a tight constricting band behind it",
      from: [{ id: "trapped", verb: "shows as", type: "reveals" }],
      why: "Oedematous glans and distal foreskin with a tight proximal ring; the penile shaft behind it looks normal. The diagnosis is clinical.",
      claims: ["MHP-PHI-010"],
    },
    {
      id: "ischaemia",
      kind: "complication",
      label: "Ischaemia and necrosis of the glans",
      from: [{ id: "trapped", verb: "if not reduced, can cause", type: "risk" }],
      why: "Rising tissue pressure eventually impairs arterial inflow, with discolouration, ulceration and necrosis of the glans. Scarring of the foreskin and urinary retention can also follow severe phimosis.",
      claims: ["MHP-PHI-010"],
    },
  ],
  mindMap: [
    { label: "Physiological", items: ["Normal non-retractile foreskin in childhood", "Ballooning on voiding"] },
    { label: "Pathological phimosis", items: ["Lichen sclerosus (BXO)", "Recurrent balanoposthitis", "Scarring after forced retraction", "Penile cancer under the foreskin"] },
    { label: "Inflammation", items: ["Candidal balanitis (diabetes)", "Bacterial balanoposthitis", "Irritant or contact dermatitis", "Sexually transmitted infection"] },
    { label: "Paraphimosis", items: ["After catheterisation", "After examination or cleaning", "After sexual activity", "Penile piercing"] },
    { label: "Red flags", items: ["Dusky or black glans", "Urinary retention", "Mass or ulcer under the foreskin", "Bleeding or discharge in an older man"] },
    { label: "Key tests", items: ["Clinical examination", "Urinalysis", "Blood glucose or HbA1c", "Swab if discharge", "Biopsy of suspicious lesion"] },
  ],
  presentation: {
    symptoms: [
      { text: "Young child with a non-retractile foreskin, no pain, normal stream", node: "physio" },
      { text: "Tight foreskin that splits, bleeds or hurts on erection or intercourse", node: "balloon", presents: ["painful-sexual-intercourse"] },
      { text: "Ballooning, spraying or difficulty passing urine", node: "balloon", presents: ["urinary-symptoms"] },
      { text: "Red, itchy, sore glans with discharge under the foreskin", node: "infect", presents: ["urethral-discharge-and-genital-ulcers-warts"] },
      { text: "Painful swollen glans after the foreskin was pulled back (catheter, examination, sex)", node: "trapped" },
    ],
    signs: [
      { text: "White, shiny, scarred ring at the tip of the foreskin", node: "scar" },
      { text: "Erythema and satellite lesions of candida on the glans", node: "infect" },
      { text: "Swollen glans with a tight band behind the corona, foreskin not visible over the glans", node: "oedema" },
      { text: "Dusky or dark discolouration of the glans", node: "ischaemia" },
      { text: "Palpable mass or ulcer under the foreskin in an older man", node: "scar", presents: ["skin-lesion"] },
    ],
    labs: [
      { text: "Glycosuria; raised glucose or HbA1c", node: "glucose", claims: ["MHP-PHI-020"] },
      { text: "Candida or bacteria on swab from under the foreskin", node: "infect", claims: ["MHP-PHI-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Careful examination of the foreskin, glans and stream",
        shows: {
          beginner: "Looking closely tells normal from scarred, infected or trapped.",
          student: "Distinguishes physiological phimosis, lichen sclerosus, balanoposthitis and paraphimosis; check the glans colour in paraphimosis.",
        },
        node: "oedema",
        claims: ["MHP-PHI-020"],
      },
      { test: "Urinalysis and capillary glucose; HbA1c in adults", shows: "Glycosuria or hyperglycaemia suggests undiagnosed or poorly controlled diabetes.", node: "glucose", claims: ["MHP-PHI-001", "MHP-PHI-020"] },
    ],
    confirmatory: [
      { test: "Swab from under the foreskin if discharge, with sexually transmitted infection testing if indicated", shows: "Candida, bacterial or sexually transmitted cause.", node: "infect", claims: ["MHP-PHI-001", "MHP-PHI-020"] },
    ],
    definitive: [
      { test: "Histology of the excised foreskin or biopsy of a suspicious lesion", shows: "Confirms lichen sclerosus and excludes penile intraepithelial neoplasia or carcinoma.", node: "scar", claims: ["MHP-PHI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Paraphimosis: analgesia (local anaesthetic penile block or topical anaesthetic, with systemic analgesia), reduce oedema with firm compression and cold, then manual reduction by pushing the glans back while drawing the foreskin forward", claims: ["MHP-PHI-020"] },
    ],
    firstLine: [
      { action: "Physiological phimosis: reassure, explain normal development, advise against forced retraction; no routine treatment", claims: ["MHP-PHI-020"] },
      { action: "Symptomatic phimosis or mild lichen sclerosus: a course of topical corticosteroid with gentle retraction once it loosens", claims: ["MHP-PHI-020"] },
      { action: "Balanoposthitis: hygiene advice, saline washes, treat the cause (topical antifungal for candida); check and manage diabetes", claims: ["MHP-PHI-001", "MHP-PHI-020"] },
    ],
    definitive: [
      { action: "Circumcision for scarring phimosis that fails topical treatment, established lichen sclerosus, recurrent balanoposthitis or after paraphimosis when appropriate", claims: ["MHP-PHI-020"] },
    ],
    escalation: [
      { action: "Paraphimosis that cannot be reduced or with a discoloured glans: urgent urology for a dorsal slit or emergency circumcision. Mass or non-healing ulcer: urgent suspected cancer referral to urology", claims: ["MHP-PHI-020"] },
    ],
  },
  reasoning: [
    { answer: "The foreskin separates from the glans through childhood and must slide back and return over it." },
    { answer: "Normal adhesions persist, the opening scars (lichen sclerosus, infection, forced retraction), inflammation narrows it, or a retracted ring becomes trapped." },
    { answer: "Pain, poor stream, infection and painful erections; in paraphimosis the glans swells and its blood supply is threatened." },
    { answer: "Age, whether it was ever retractable, pain, bleeding, splitting, discharge, voiding, recent catheterisation, and examination of the opening and glans." },
    { answer: "Child: physiological phimosis most likely; lichen sclerosus less often. Adult: balanoposthitis with diabetes, lichen sclerosus, sexually transmitted infection; dangerous: paraphimosis and penile cancer." },
    { answer: "Paraphimosis, a dusky glans, urinary retention, a mass or ulcer under the foreskin." },
    { answer: "Reduce paraphimosis now; treat inflammation and diabetes; topical steroid for mild scarring; circumcision for scarring that persists." },
    { answer: "Failure of manual reduction, ischaemia, lichen sclerosus on histology or a suspicious lesion changes the plan to urgent surgery or cancer referral." },
  ],
  twist: {
    change: "Instead, a 4-year-old boy is brought by his parents because his foreskin will not pull back. It balloons when he passes urine but he has no pain, his stream is good and the opening looks healthy.",
    consequence: "This is physiological phimosis. Reassure, explain that it usually loosens with time, and advise against forced retraction. No cream or surgery is needed unless scarring, recurrent infection or voiding problems develop.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the glans keeps swelling once a tight foreskin has been left retracted behind it.",
      prompt: "Which vessels are compressed first by a tight ring?",
      keyPoints: ["Tight ring behind the corona", "Low-pressure venous and lymphatic return blocked first", "Glans and distal foreskin become oedematous", "Swelling tightens the ring further", "Eventually arterial inflow fails"],
      model: "The retracted ring compresses the low-pressure veins and lymphatics first, while arterial blood still enters. Fluid accumulates in the glans and the foreskin distal to the ring, making the ring relatively tighter, so the swelling is self-perpetuating until tissue pressure threatens arterial supply.",
      rule: "Veins close before arteries: swelling feeds itself.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old man comes to the emergency department 5 hours after intercourse with a painful, swollen glans. His foreskin is retracted with a tight band behind the corona and he cannot pull it forward.",
      prompt: "What is the diagnosis and why is it urgent?",
      keyPoints: ["Retracted foreskin not returning", "Tight band behind corona", "Oedematous glans", "Paraphimosis", "Risk of glans ischaemia"],
      model: "Paraphimosis. It needs prompt analgesia, reduction of oedema and manual reduction, with urgent urology if reduction fails, because ongoing swelling can compromise blood supply to the glans.",
      answerLabel: "Paraphimosis",
      rule: "Foreskin back and stuck: reduce today.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 58-year-old man has a foreskin that has become progressively tighter over a year. The tip is white, shiny and scarred, and it cracks when he tries to retract it. He has no discharge.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Lichen sclerosus (balanitis xerotica obliterans)", why: "Correct. White, sclerotic, contracting scar at the preputial opening." },
        { text: "Physiological phimosis", why: "Physiological phimosis is a childhood finding with a healthy, unscarred opening.", errorType: "knowledge" },
        { text: "Candidal balanitis", why: "Gives red, itchy, sore glans with satellite lesions, not a white sclerotic ring.", errorType: "discrimination" },
        { text: "Paraphimosis", why: "Paraphimosis is a retracted foreskin that will not return; this foreskin will not retract.", errorType: "reading" },
        { text: "Genital herpes", why: "Causes painful vesicles and ulcers, not progressive scarring.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Progressive tightening with a white scarred ring in an adult is typical of lichen sclerosus, which needs topical steroid, often circumcision, and follow-up.",
      rule: "White, tight and scarred: lichen sclerosus.",
    },
    q4: {
      kind: "investigation",
      stem: "A 62-year-old man presents with a new tight foreskin and recurrent sore red glans with white discharge. He has been thirsty and has lost weight.",
      lead: "Which investigation is most useful first?",
      options: [
        { text: "Urinalysis and blood glucose or HbA1c", why: "Correct. Recurrent candidal balanitis and new phimosis often reveal diabetes." },
        { text: "Ultrasound of the penis", why: "Does not help diagnose balanitis or phimosis.", errorType: "application" },
        { text: "Serum prostate-specific antigen", why: "Not relevant to foreskin inflammation.", errorType: "knowledge" },
        { text: "CT of the abdomen and pelvis", why: "No indication from this history.", errorType: "application" },
        { text: "Testosterone level", why: "Does not explain recurrent balanitis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Thirst, weight loss and candidal balanitis point to diabetes; a simple urine and glucose test is the key first step.",
      rule: "Adult balanitis: check the sugar.",
    },
    q5: {
      kind: "management",
      stem: "An 80-year-old man on a ward has a painful swollen glans 4 hours after catheterisation. The foreskin is trapped behind the glans. The glans is pink.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Analgesia, compression to reduce oedema, then manual reduction", why: "Correct. Most paraphimoses reduce with adequate analgesia and oedema reduction." },
        { text: "Remove the catheter and observe", why: "Removing the catheter does not release the constricting ring.", errorType: "application" },
        { text: "Refer for elective circumcision", why: "This is an emergency; elective surgery delays treatment.", errorType: "sequencing" },
        { text: "Oral antibiotics", why: "Paraphimosis is mechanical, not infective.", errorType: "mechanism" },
        { text: "Topical corticosteroid cream", why: "Used for phimosis, not to reduce an acute paraphimosis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Treat paraphimosis promptly at the bedside; escalate to urology for a dorsal slit if reduction fails or the glans is discoloured.",
      rule: "Analgesia, squeeze, reduce, then call if stuck.",
      safetyCritical: true,
    },
  },
  levels: {
    "Foreskin normally separates from the glans and retracts": { beginner: "The foreskin loosens with age" },
    "Adhesions persist normally in childhood (physiological phimosis)": { beginner: "Normal tight foreskin in young boys" },
    "Scarring contracts the preputial opening (pathological phimosis)": { beginner: "Scarring makes it tight" },
    "Inflammation under the foreskin (balanoposthitis)": { beginner: "Infection under the foreskin" },
    "Retracted foreskin trapped behind the glans (paraphimosis)": { beginner: "Foreskin stuck pulled back" },
    "Ballooning or spraying on voiding, pain on erection or intercourse": { beginner: "Ballooning and pain" },
    "Glycosuria or raised glucose in adult balanitis or phimosis": { beginner: "Sugar in the urine" },
    "Swollen glans with a tight constricting band behind it": { beginner: "Swollen tip with a tight band" },
    "Ischaemia and necrosis of the glans": { beginner: "The tip can lose its blood supply" },
  },
  enquiry: {
    opening: "Two boys can have equally non-retractile foreskins at the same age, yet only one will ever need treatment.",
    questions: [
      {
        question: "What makes lichen sclerosus develop in the foreskin of some men and not others?",
        status: "debated",
        answer: {
          beginner: "Nobody is quite sure. Long contact with urine under a tight foreskin, the immune system and genes may all play a part.",
          student: "Proposed contributors include chronic occlusion and exposure to urine under the foreskin, autoimmune mechanisms and genetic susceptibility. Circumcision usually halts it in men, which supports a role for the occluded environment.",
          advanced: "The relative weight of autoimmunity, microtrauma and occlusion is not settled, and why a minority progress to penile squamous cell carcinoma is not well understood.",
        },
        discriminate: "Does the response to circumcision differ between men with and without markers of autoimmunity?",
        limits: "Studies are mostly small case series from specialist clinics.",
        claims: ["MHP-PHI-010"],
      },
    ],
  },
  sources: [S.cksBalanitis, S.ukGuidance, S.textbook],
  claims: [
    { id: "MHP-PHI-010", text: "Development of the foreskin and physiological adhesions; physiological versus pathological phimosis; lichen sclerosus and balanoposthitis as causes of scarring and inflammation; diabetes as a predisposing factor; mechanism of paraphimosis with venous and lymphatic obstruction, oedema and glans ischaemia; uncertain causes of lichen sclerosus. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MHP-PHI-001", text: "CKS balanitis: inflammation of the glans (posthitis: foreskin); causes include non-specific dermatitis with Candida or bacteria, STIs, irritant or allergic dermatitis, psoriasis, lichen sclerosus or planus, Zoon's balanitis, poor hygiene and penile intraepithelial neoplasia; affects about 4% of uncircumcised boys aged 2 to 5; complications include phimosis and paraphimosis, meatal stenosis and malignancy. Take sub-preputial swabs for Candida and bacterial culture if severe or infection suspected; STI screen if indicated; HbA1c and HIV test if severe or persistent. Hygiene advice and treatment by cause (topical steroid or imidazole; antifungal for Candida; antibiotic for bacterial). Refer for diagnostic uncertainty, persistent or recurrent balanitis, persistent phimosis, suspected allergic dermatitis, lichen sclerosus or Zoon's, or a suspected pre-malignant or malignant lesion.", source: "nice-cks-balanitis", locator: "Summary", review: "unreviewed" },
    { id: "MHP-PHI-020", text: "Clinical examination; urinalysis, glucose and HbA1c in adults; swabs and sexually transmitted infection testing if indicated; histology of excised foreskin or biopsy; analgesia, oedema reduction and manual reduction of paraphimosis with urgent urology for dorsal slit if it fails; reassurance and no forced retraction for physiological phimosis; topical corticosteroid for symptomatic phimosis; hygiene, antifungal treatment and diabetes management for balanoposthitis; circumcision for persisting scarring or recurrent infection; urgent suspected cancer referral for a mass or ulcer. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
