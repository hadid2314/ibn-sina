import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Phimosis and paraphimosis. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against NICE.
 */
export const phimosisParaphimosis: TopicPage = {
  slug: "phimosis-paraphimosis",
  vignette: {
    text:
      "An 81-year-old man on a medical ward had a urinary catheter inserted yesterday evening. This morning he is distressed and pulling at the catheter. The head of his penis is swollen, dusky red and very tender, and just behind it there is a tight ring of skin with a puffy collar of oedema beyond it. The foreskin cannot be seen covering the glans.",
    question: "What was left undone last night, and why does the swelling keep getting worse on its own?",
    reveal:
      "Paraphimosis. The foreskin was drawn back for catheterisation and not replaced. Its narrowest ring now sits behind the glans and acts as a tourniquet: veins and lymphatics are blocked first, the glans and inner foreskin swell, the swelling tightens the ring further, and eventually arterial flow fails. It is an emergency. Give analgesia, squeeze the oedema out with firm sustained pressure and reduce the foreskin over the glans; call urology at once if that fails.",
  },
  summary: {
    beginner:
      "Phimosis means the foreskin is too tight to pull back over the head of the penis. In young boys this is normal and loosens with time. In older boys and men it is usually from scarring. Paraphimosis is different and urgent: the foreskin has been pulled back, has got stuck behind the head of the penis and is squeezing it like a tight band, so the tip swells and its blood supply is at risk.",
    student:
      "Phimosis is a non-retractile foreskin. Physiological phimosis is normal in young boys, whose foreskin is adherent to the glans and separates gradually through childhood; it needs reassurance and no forced retraction. Pathological phimosis is due to scarring of the preputial opening, most often lichen sclerosus (balanitis xerotica obliterans, BXO), and also recurrent balanoposthitis or forced retraction; in adults check for diabetes. It causes poor stream with spraying, painful erections and recurrent infection, and is treated with a topical corticosteroid or circumcision. Paraphimosis is a retracted foreskin that cannot be returned: a constricting band behind the corona causes oedema and then ischaemia of the glans. It is commonly iatrogenic after catheterisation or examination. Treat urgently with analgesia, compression and manual reduction; a dorsal slit if that fails.",
    advanced:
      "Ballooning of the foreskin on voiding is common in physiological phimosis and is not by itself an indication for surgery; a white, scarred, inelastic preputial ring is what marks pathology. Lichen sclerosus is a chronic inflammatory dermatosis of uncertain cause that can also involve the meatus and urethra and carries a small risk of squamous cell carcinoma, so circumcision specimens are sent for histology. In paraphimosis the sequence of venous then arterial compromise is the same as in any closed constriction, and time to reduction determines outcome.",
  },
  normal: {
    beginner: "The foreskin is a sleeve of skin that covers and protects the head of the penis. In adults it slides back and forwards freely.",
    student:
      "At birth the inner prepuce is fused to the glans. The two separate gradually during childhood, and most foreskins are fully retractile by adolescence. The preputial opening must be wide and elastic enough to pass over the glans in both directions, including when the penis is erect.",
    advanced: "The age at which the foreskin becomes retractile varies widely, and a non-retractile foreskin without scarring in a boy with no symptoms is a normal variant.",
  },
  keyPoints: [
    "A non-retractile foreskin in a young boy with no scarring is normal: reassure and never force it back.",
    "White scarred ring at the tip of the foreskin: lichen sclerosus, which needs urological referral.",
    "New phimosis in an adult: think diabetes, lichen sclerosus and a tumour beneath.",
    "Paraphimosis is an emergency: reduce it promptly before the glans becomes ischaemic.",
    "Always replace the foreskin after catheterisation, cleaning or examination.",
  ],
  mechanism: [
    {
      id: "scar",
      kind: "trigger",
      label: "Scarring or narrowness of the foreskin opening",
      why: {
        beginner: "The opening of the foreskin is naturally narrow in small boys. Later in life, inflammation or tearing can leave a tight scarred ring.",
        student: "Physiological adherence in childhood; or acquired fibrosis from lichen sclerosus, recurrent balanoposthitis (commoner with diabetes and poor hygiene) or tears from forced retraction.",
      },
      claims: ["MH-PHI-010"],
    },
    {
      id: "phimosis",
      kind: "process",
      label: "Phimosis: the foreskin will not retract",
      from: [{ id: "scar", verb: "produces", type: "causes" }],
      why: {
        beginner: "The ring is too tight to pass back over the head of the penis.",
        student: "In pathological phimosis the opening is white, thickened and inelastic and does not pout open when the foreskin is gently drawn back, unlike the supple, healthy opening of a physiological phimosis.",
      },
      claims: ["MH-PHI-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Spraying stream, ballooning, painful erections",
      from: [{ id: "phimosis", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Urine has to squeeze through a small opening, so the foreskin fills like a balloon and the stream sprays. Erections stretch the tight ring and hurt.",
        student: "A pinhole opening obstructs the stream; in adults a tight ring causes pain or tearing during erection and intercourse.",
      },
      claims: ["MH-PHI-010"],
    },
    {
      id: "infection",
      kind: "complication",
      label: "Recurrent balanoposthitis and hidden disease",
      from: [{ id: "phimosis", verb: "prevents cleaning, leading to", type: "risk" }],
      why: "Retained smegma and moisture promote bacterial and candidal infection of the glans and foreskin, which scars the ring further. The glans cannot be inspected, so lichen sclerosus or a carcinoma beneath may go unseen.",
      claims: ["MH-PHI-010"],
    },
    {
      id: "glucose",
      kind: "lab",
      label: "Raised glucose or HbA1c in adult-onset cases",
      from: [{ id: "infection", verb: "in an adult should prompt a test that may show", type: "reveals" }],
      why: "Glycosuria favours candidal balanitis, so recurrent balanitis or a newly tight foreskin can be the first sign of diabetes. Sodium-glucose co-transporter 2 inhibitors have the same effect.",
      claims: ["MH-PHI-010"],
    },
    {
      id: "stuck",
      kind: "process",
      label: "Paraphimosis: a tight foreskin is left retracted",
      from: [{ id: "phimosis", verb: "when pulled back and not replaced, becomes", type: "causes" }],
      why: {
        beginner: "A tight foreskin is pulled back, for a catheter or for washing, and is not put forward again. The tight ring ends up behind the head of the penis.",
        student: "Retraction for catheterisation, cystoscopy, cleaning or intercourse leaves the narrow preputial ring in the coronal sulcus. Patients who are confused, sedated or dependent on carers are most at risk because they cannot report it.",
      },
      claims: ["MH-PHI-010"],
    },
    {
      id: "band",
      kind: "process",
      label: "Constricting band blocks venous and lymphatic return",
      from: [{ id: "stuck", verb: "acts as a tourniquet, so a", type: "causes" }],
      predict: "The band is tight enough to stop veins but not arteries. What happens to the tissue beyond it, and what does that do to the band?",
      why: {
        beginner: "Blood can still get in but cannot get out, so the tip swells. The swelling makes the band even tighter.",
        student: "Low-pressure venous and lymphatic outflow is occluded while arterial inflow continues, so the glans and distal prepuce become oedematous. Swelling increases the constriction: a vicious circle.",
      },
      claims: ["MH-PHI-010"],
    },
    {
      id: "swollen",
      kind: "sign",
      label: "Swollen painful glans with a tight ring behind it",
      from: [{ id: "band", verb: "is seen as", type: "causes" }],
      why: "An oedematous glans and a collar of swollen inner foreskin distal to a tight band in the coronal sulcus; the shaft proximal to the band is soft and normal.",
      claims: ["MH-PHI-010"],
    },
    {
      id: "necrosis",
      kind: "complication",
      label: "Glans ischaemia and necrosis",
      from: [{ id: "band", verb: "if not relieved, causes", type: "worsens" }],
      why: {
        beginner: "If the squeeze goes on, fresh blood can no longer get in and the tip can die.",
        student: "Tissue pressure eventually exceeds arterial pressure. The glans turns from pink to dusky blue and then black and firm. Infection and partial loss of the glans can follow.",
      },
      claims: ["MH-PHI-010"],
    },
  ],
  mindMap: [
    { label: "Causes of phimosis", items: ["Physiological in childhood", "Lichen sclerosus", "Recurrent balanoposthitis", "Forced retraction", "Diabetes"] },
    { label: "Effects of phimosis", items: ["Spraying stream", "Ballooning", "Painful erections", "Recurrent infection", "Urinary retention (rare)"] },
    { label: "Causes of paraphimosis", items: ["Catheterisation", "Cystoscopy", "Cleaning by carers", "Intercourse", "Piercings"] },
    { label: "Reduction", items: ["Analgesia or penile block", "Sustained manual compression", "Ice or osmotic agents", "Manual reduction", "Dorsal slit"] },
    { label: "Definitive treatment", items: ["Topical corticosteroid", "Circumcision", "Preputioplasty"] },
  ],
  presentation: {
    symptoms: [
      { text: "Foreskin that cannot be drawn back; spraying or thin stream; ballooning on passing urine", node: "symptoms", presents: ["phimosis-paraphimosis-presentation", "urinary-symptoms"] },
      { text: "Pain or tearing of the foreskin with erection or intercourse", node: "symptoms", presents: ["painful-sexual-intercourse"] },
      { text: "Recurrent soreness, redness and discharge under the foreskin", node: "infection" },
      { text: "Painful swollen tip of the penis after the foreskin has been pulled back", node: "swollen", presents: ["phimosis-paraphimosis-presentation"] },
    ],
    signs: [
      { text: "White, scarred, inelastic ring at the preputial opening", node: "phimosis" },
      { text: "Supple, pouting foreskin that simply does not yet retract (physiological)", node: "scar" },
      { text: "Oedematous glans and distal foreskin with a tight band in the coronal sulcus", node: "swollen" },
      { text: "Dusky, blue or black glans that feels firm", node: "necrosis" },
    ],
    labs: [
      { text: "Raised capillary glucose or HbA1c in an adult with recurrent balanitis or new phimosis", node: "glucose" },
      { text: "Histology of the excised foreskin: lichen sclerosus", node: "scar" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination: both diagnoses are clinical",
        shows: {
          beginner: "Looking is enough. In phimosis, the question is whether the opening is healthy or scarred. In paraphimosis, the question is the colour of the tip.",
          student: "Phimosis: gently draw the foreskin back to see whether the opening is supple or scarred; never force it. Paraphimosis: identify the band, assess colour, sensation and firmness of the glans, and check for a catheter or foreign body.",
        },
        node: "phimosis",
        claims: ["MH-PHI-020"],
      },
    ],
    confirmatory: [
      { test: "Glucose or HbA1c in adults with new phimosis or recurrent balanitis", shows: "Undiagnosed diabetes.", node: "glucose", claims: ["MH-PHI-001"] },
      { test: "Swab of any discharge when balanoposthitis is present", shows: "Candida or bacterial infection to guide treatment.", node: "infection", claims: ["MH-PHI-001"] },
    ],
    definitive: [
      { test: "Histology of the foreskin after circumcision", shows: "Confirms lichen sclerosus and excludes dysplasia or carcinoma.", node: "scar", claims: ["MH-PHI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Paraphimosis: treat as an emergency. Give analgesia (topical anaesthetic gel or a penile nerve block), apply firm sustained circumferential compression to the swollen glans and foreskin for several minutes, then push the glans back through the ring while drawing the foreskin forward", claims: ["MH-PHI-020"] },
      { action: "Adjuncts to reduce oedema when compression alone is not enough: ice or an osmotic agent applied to the swelling", claims: ["MH-PHI-020"] },
    ],
    firstLine: [
      { action: "Physiological phimosis in a boy: reassure, advise normal washing and no forced retraction, and review if symptoms develop", claims: ["MH-PHI-020"] },
      { action: "Symptomatic phimosis without marked scarring: a course of topical corticosteroid to the tight ring with gentle stretching; treat balanoposthitis and optimise diabetes control", claims: ["MH-PHI-020"] },
    ],
    definitive: [
      { action: "Circumcision for pathological phimosis from lichen sclerosus, recurrent balanoposthitis or failure of topical treatment; preputioplasty is an alternative when there is no lichen sclerosus", claims: ["MH-PHI-001", "MH-PHI-020"] },
      { action: "After a paraphimosis has settled: refer to consider elective circumcision, because it tends to recur", claims: ["MH-PHI-020"] },
    ],
    escalation: [
      { action: "Paraphimosis that cannot be reduced, or a glans that looks ischaemic: immediate urology review for needle decompression or an emergency dorsal slit", claims: ["MH-PHI-020"] },
      { action: "Adult phimosis with a palpable lump, bleeding or persistent discharge beneath: urgent suspected cancer referral", claims: ["MH-PHI-001", "MH-PHI-020"] },
    ],
  },
  reasoning: [
    { answer: "The foreskin covers the glans and, once it has separated in childhood, slides freely over it in both directions." },
    { answer: "A narrow or scarred preputial ring will not retract (phimosis); if it is pulled back and left, it traps the glans (paraphimosis)." },
    { answer: "Phimosis leads to poor hygiene, infection and painful erections; paraphimosis causes oedema, then ischaemia and necrosis of the glans." },
    { answer: "Phimosis: a foreskin that will not go back, with spraying or ballooning. Paraphimosis: an acutely swollen, painful glans with a tight band behind it, often after catheterisation." },
    { answer: "Balanoposthitis, lichen sclerosus, penile cancer beneath a tight foreskin, angioedema or insect bite, hair or thread tourniquet in infants, and penile fracture or trauma." },
    { answer: "Paraphimosis itself, any colour change of the glans, urinary retention, and bleeding or a mass beneath an adult's tight foreskin." },
    { answer: "Phimosis: decide normal from scarred, then reassure, use topical steroid or operate. Paraphimosis: relieve pain, reduce the oedema, reduce the foreskin, and prevent recurrence." },
    { answer: "Scarring changes reassurance to referral; failure of manual reduction or ischaemia changes bedside treatment to emergency surgery." },
  ],
  twist: {
    change: "A 3-year-old boy is brought in because his foreskin does not retract. It balloons a little when he passes urine, the opening is soft and pink, and he has had no infections.",
    consequence: "This is physiological phimosis, not disease. He needs reassurance and advice not to force the foreskin back. Referral and circumcision are not indicated.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the swelling in paraphimosis gets progressively worse and why the glans is eventually at risk.",
      prompt: "Which vessels does a constricting band close first?",
      keyPoints: ["Tight preputial ring sits behind the corona", "Venous and lymphatic outflow blocked before arterial inflow", "Oedema of glans and distal foreskin tightens the ring", "Tissue pressure finally exceeds arterial pressure: ischaemia and necrosis"],
      model: "The narrow ring of a retracted foreskin lies in the coronal sulcus and compresses the low-pressure veins and lymphatics while arterial blood still enters. The glans and distal foreskin swell, which tightens the ring and increases the obstruction. When tissue pressure exceeds arterial pressure, the glans becomes ischaemic and can necrose.",
      rule: "Veins close first, arteries last.",
    },
    q2: {
      kind: "recognition",
      stem: "A 9-year-old boy has a foreskin that used to retract and now does not. The tip of the foreskin is white, thickened and scarred, and his stream is thin.",
      prompt: "What is the likely cause and how is it managed?",
      keyPoints: ["Previously retractile", "White scarred preputial ring", "Lichen sclerosus (BXO)", "Refer to urology; circumcision is usual"],
      model: "Pathological phimosis from lichen sclerosus (balanitis xerotica obliterans). Refer to a urologist; circumcision is the usual treatment, with the foreskin sent for histology and the meatus checked for narrowing.",
      answerLabel: "Lichen sclerosus (BXO)",
      rule: "White scarred ring: pathological.",
    },
    q3: {
      kind: "management",
      stem: "A 72-year-old man with a catheter has a swollen, pink, painful glans with a tight band of foreskin behind it. It has been present for a few hours.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Analgesia, sustained manual compression and manual reduction", why: "Correct. Squeezing out the oedema usually allows the foreskin to be brought forward." },
        { text: "Oral antibiotics and review tomorrow", why: "This is a mechanical constriction, not an infection; delay risks ischaemia.", errorType: "mechanism" },
        { text: "Elective circumcision listing", why: "Appropriate later, but the emergency must be reduced now.", errorType: "sequencing" },
        { text: "Topical corticosteroid cream", why: "A treatment for phimosis, not for paraphimosis.", errorType: "discrimination" },
        { text: "Remove the catheter and observe", why: "The band remains; removing the catheter does not reduce the foreskin.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Paraphimosis is reduced at the bedside in most cases; surgery is for failure or ischaemia.",
      rule: "Squeeze, then reduce.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A 55-year-old man has had three episodes of itchy red balanitis in six months, and his foreskin has become tight and fissured. He is overweight and reports thirst.",
      lead: "Which test is most useful?",
      options: [
        { text: "HbA1c", why: "Correct. Recurrent candidal balanitis and acquired phimosis are a recognised first presentation of diabetes." },
        { text: "PSA", why: "The prostate does not explain balanitis.", errorType: "guessing" },
        { text: "Testicular ultrasound", why: "The scrotum is not involved.", errorType: "guessing" },
        { text: "Serum testosterone", why: "Not relevant to preputial infection.", errorType: "knowledge" },
        { text: "Urine cytology", why: "Looks for urothelial cancer, which is not suggested.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Glycosuria feeds Candida under the foreskin; repeated inflammation scars the ring.",
      rule: "Adult balanitis or new phimosis: test for diabetes.",
    },
    q5: {
      kind: "management",
      stem: "A healthcare assistant has just finished cleaning around the catheter of an uncircumcised man with dementia.",
      lead: "Which action prevents the most important avoidable complication?",
      options: [
        { text: "Return the foreskin over the glans", why: "Correct. Leaving it retracted is the commonest cause of paraphimosis in hospital." },
        { text: "Leave the foreskin retracted to keep the area dry", why: "This is how paraphimosis happens.", errorType: "mechanism" },
        { text: "Apply antibiotic ointment to the glans", why: "Does not prevent constriction.", errorType: "knowledge" },
        { text: "Clamp the catheter", why: "Unrelated to the foreskin and may cause retention.", errorType: "application" },
        { text: "Tape the catheter to the abdomen", why: "Securing the catheter is sensible but does not prevent paraphimosis.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Patients who cannot report pain depend on staff to replace the foreskin every time.",
      rule: "Foreskin back, every time.",
    },
  },
  levels: {
    "Scarring or narrowness of the foreskin opening": { beginner: "The foreskin opening is narrow or scarred" },
    "Phimosis: the foreskin will not retract": { beginner: "Phimosis: the foreskin will not pull back" },
    "Spraying stream, ballooning, painful erections": { beginner: "Spraying urine, ballooning, painful erections" },
    "Recurrent balanoposthitis and hidden disease": { beginner: "Repeated infections under the foreskin" },
    "Raised glucose or HbA1c in adult-onset cases": { beginner: "A blood test may show diabetes" },
    "Paraphimosis: a tight foreskin is left retracted": { beginner: "Paraphimosis: the foreskin is stuck behind the tip" },
    "Constricting band blocks venous and lymphatic return": { beginner: "A tight band stops blood draining away" },
    "Swollen painful glans with a tight ring behind it": { beginner: "A swollen, painful tip with a tight ring" },
    "Glans ischaemia and necrosis": { beginner: "The tip loses its blood supply" },
  },
  enquiry: {
    opening: "Parents are often told different things about when a boy's foreskin should retract, and a scarring skin condition accounts for much of the true disease.",
    questions: [
      {
        question: "What causes lichen sclerosus of the foreskin?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows for certain. It is a long-term inflammation of the skin that leaves it white and tight. It is not an infection and is not caught from anyone.",
          student: "The cause is not established. It is thought to be an immune-mediated dermatosis; an association with autoimmune disease is described, and chronic exposure of susceptible skin to urine trapped under the foreskin has been proposed, which would explain why circumcision is usually curative on the penis.",
          advanced: "Evidence for each proposed mechanism (autoimmunity to extracellular matrix proteins, occluded exposure to urine, genetic susceptibility) is incomplete, and none explains all cases. The small risk of squamous cell carcinoma in affected skin supports histology of excised foreskin and follow-up of residual disease at the meatus.",
        },
        discriminate: "If occluded urine exposure is the driver, disease should rarely arise in men circumcised in infancy and should settle on the glans once the foreskin is removed; an autoimmune cause would predict activity regardless.",
        limits: "Most data come from case series in specialist clinics, so the true frequency in boys with a tight foreskin is uncertain.",
        claims: ["MH-PHI-010"],
      },
    ],
  },
  sources: [S.cksBalanitis, S.ukGuidance, S.textbook],
  claims: [
    { id: "MH-PHI-010", text: "Development of the foreskin and physiological phimosis, causes of pathological phimosis (lichen sclerosus, recurrent balanoposthitis, forced retraction), the link with diabetes and glycosuria, clinical distinction between a supple and a scarred preputial ring, the mechanism of paraphimosis as a constriction with venous then arterial compromise, its iatrogenic causes, and what is and is not known about the cause of lichen sclerosus. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MH-PHI-001", text: "CKS balanitis: inflammation of the glans (posthitis: foreskin); causes include non-specific dermatitis with Candida or bacteria, STIs, irritant or allergic dermatitis, psoriasis, lichen sclerosus or planus, Zoon's balanitis, poor hygiene and penile intraepithelial neoplasia; affects about 4% of uncircumcised boys aged 2 to 5; complications include phimosis and paraphimosis, meatal stenosis and malignancy. Take sub-preputial swabs for Candida and bacterial culture if severe or infection suspected; STI screen if indicated; HbA1c and HIV test if severe or persistent. Hygiene advice and treatment by cause (topical steroid or imidazole; antifungal for Candida; antibiotic for bacterial). Refer for diagnostic uncertainty, persistent or recurrent balanitis, persistent phimosis, suspected allergic dermatitis, lichen sclerosus or Zoon's, or a suspected pre-malignant or malignant lesion.", source: "nice-cks-balanitis", locator: "Summary", review: "unreviewed" },
    { id: "MH-PHI-020", text: "Clinical diagnosis of both conditions; glucose testing in adults; swabs in balanoposthitis; reassurance and no forced retraction for physiological phimosis; topical corticosteroid for symptomatic phimosis; circumcision or preputioplasty for pathological phimosis with histology of the foreskin; emergency treatment of paraphimosis with analgesia, compression, osmotic or cold adjuncts and manual reduction; urological review for needle decompression or dorsal slit when reduction fails or the glans is ischaemic; later circumcision; suspected cancer referral for a mass beneath an adult phimosis. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
