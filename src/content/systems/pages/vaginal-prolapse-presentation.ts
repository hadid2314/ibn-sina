import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Vaginal prolapse (presentation): how pelvic organ support works and fails, how anterior, posterior and apical
 * prolapse present, how to tell prolapse from other vaginal lumps, and the conservative, pessary and surgical options.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching and have
 * not yet been checked against UK guidance.
 */
export const vaginalProlapsePresentation: TopicPage = {
  slug: "vaginal-prolapse-presentation",
  vignette: {
    text:
      "A 68-year-old woman tells her GP she has felt 'something coming down' in the vagina for six months. It is worse at the end of the day and after standing for long, and better when she lies down. She sometimes has to push the bulge back to empty her bladder fully, and she leaks urine when she coughs. She had three vaginal births, one with forceps, and has a chronic cough from COPD. Her body mass index is 33 kg/m².",
    question: "What is causing her symptoms, and what should be done first?",
    reveal:
      "Pelvic organ prolapse, most likely an anterior wall prolapse (cystocele) given the voiding difficulty and need to reduce the bulge to void. Childbirth injury to the levator ani and fascial supports, postmenopausal oestrogen loss, obesity and chronic coughing all strain the pelvic floor. First steps: examine with a Sims speculum in the left lateral position (and standing if needed) to grade each compartment, check a urine dipstick and post-void residual, and exclude a pelvic mass. Treatment ranges from pelvic floor muscle training and weight loss to a vaginal pessary or surgery.",
  },
  summary: {
    beginner:
      "A prolapse is when the bladder, womb or bowel drops down into the vagina because the muscles and tissues holding them up have been stretched or weakened, often by childbirth and the menopause. It feels like a bulge or dragging, and can cause problems passing urine or opening the bowels. It is common, not dangerous in most cases, and can be helped with exercises, a support ring or an operation.",
    student:
      "Pelvic organ prolapse (POP) is descent of one or more of the anterior vaginal wall (cystocele, urethrocele), posterior wall (rectocele, enterocele) or apex (uterus or post-hysterectomy vault). Risk factors: vaginal birth (especially large babies, prolonged second stage, instrumental delivery), age, menopause, obesity, chronic cough, constipation, heavy lifting, connective tissue disorders and previous hysterectomy. Symptoms: bulge, dragging, urinary (incomplete emptying, frequency, stress incontinence), bowel (incomplete evacuation, need to splint) and sexual symptoms. Examine with a Sims speculum; grade with the Pelvic Organ Prolapse Quantification (POP-Q) system or a simpler grade 1 to 4. Manage with lifestyle change, supervised pelvic floor muscle training, vaginal oestrogen where atrophic, pessaries, or surgery.",
    advanced:
      "Symptoms correlate poorly with anatomical grade: many women have descent on examination without symptoms and need no treatment. Correcting an anterior prolapse can unmask stress incontinence previously hidden by urethral kinking. Transvaginal mesh for prolapse caused serious complications in some women, and its use in the UK became tightly restricted; native tissue repair and apical suspension remain the mainstay.",
  },
  normal: {
    beginner: "A hammock of muscle across the bottom of the pelvis and strong bands of tissue hold the bladder, womb and bowel in place.",
    student:
      "Support has three levels: level I (apex) uterosacral and cardinal ligaments; level II (mid-vagina) attachment of the paravaginal fascia to the arcus tendineus; level III (distal) fusion with the perineal body and urogenital diaphragm. The levator ani maintains tone, closes the urogenital hiatus and takes load during rises in abdominal pressure.",
    advanced: "When levator ani is avulsed or denervated (pudendal nerve stretch in labour), the hiatus widens and load shifts to the connective tissue, which stretches over years, especially once oestrogen falls and collagen weakens.",
  },
  keyPoints: [
    "Prolapse is common and usually not dangerous; treat according to symptoms, not grade.",
    "Examine with a Sims speculum in the left lateral position; ask her to bear down.",
    "Check for voiding difficulty and a raised post-void residual; exclude a pelvic mass.",
    "First-line: weight loss, treat cough and constipation, supervised pelvic floor muscle training.",
    "Pessary or surgery for bothersome symptoms; ulcerated procidentia or retention needs urgent review.",
  ],
  mechanism: [
    {
      id: "support",
      kind: "trigger",
      label: "Levator ani and fascial ligaments support the pelvic organs",
      why: {
        beginner: "Muscles and tough bands of tissue hold the bladder, womb and bowel up inside the pelvis.",
        student: "Level I uterosacral and cardinal ligaments, level II paravaginal fascia, level III perineal body; the levator ani closes the urogenital hiatus and takes the load of raised abdominal pressure.",
      },
      claims: ["GYP-VPP-010"],
    },
    {
      id: "damage",
      kind: "process",
      label: "Childbirth, menopause and raised abdominal pressure weaken support",
      from: [{ id: "support", verb: "is weakened when", type: "causes" }],
      predict: "Why might a prolapse first appear many years after the births that caused the damage?",
      why: {
        beginner: "Having babies stretches the muscles, the menopause thins the tissues, and coughing, straining or extra weight push down on them.",
        student: "Vaginal birth avulses or denervates levator ani and tears fascia; oestrogen loss reduces collagen; obesity, chronic cough, constipation and lifting raise intra-abdominal pressure; connective tissue disorders weaken collagen.",
      },
      claims: ["GYP-VPP-010"],
    },
    {
      id: "anterior",
      kind: "process",
      label: "Anterior wall descends, carrying the bladder (cystocele)",
      from: [{ id: "damage", verb: "allows", type: "causes" }],
      why: {
        beginner: "The front wall of the vagina sags and the bladder drops with it.",
        student: "Level II failure on the anterior wall: cystocele or cystourethrocele. Kinking of the urethra causes incomplete emptying; urethral hypermobility causes stress incontinence.",
      },
      claims: ["GYP-VPP-010"],
    },
    {
      id: "apical",
      kind: "process",
      label: "Uterus or vault descends (apical prolapse)",
      from: [{ id: "damage", verb: "allows", type: "causes" }],
      why: {
        beginner: "The womb, or the top of the vagina after a hysterectomy, drops down; in the most severe form it comes completely outside.",
        student: "Level I failure: uterine descent graded by the cervix's position relative to the hymen; procidentia is complete eversion. Vault prolapse follows hysterectomy, often with an enterocele.",
      },
      claims: ["GYP-VPP-010"],
    },
    {
      id: "posterior",
      kind: "process",
      label: "Posterior wall bulges with the rectum or small bowel",
      from: [{ id: "damage", verb: "allows", type: "causes" }],
      why: {
        beginner: "The back wall of the vagina sags and the bowel pushes into it.",
        student: "Rectocele from a defect in the rectovaginal septum and perineal body: incomplete evacuation and the need to press on the vagina or perineum to defaecate (splinting). Enterocele contains small bowel, usually high posteriorly.",
      },
      claims: ["GYP-VPP-010"],
    },
    {
      id: "bulge",
      kind: "symptom",
      label: "Bulge and dragging, worse on standing, eased lying down",
      from: [
        { id: "anterior", verb: "is felt as", type: "causes" },
        { id: "apical", verb: "is felt as", type: "causes" },
        { id: "posterior", verb: "is felt as", type: "causes" },
      ],
      why: {
        beginner: "A feeling of something coming down, or a lump that can be seen or felt, worse at the end of the day.",
        student: "Gravity and abdominal pressure increase descent through the day. Associated urinary, bowel and sexual symptoms point to the compartment involved.",
      },
      claims: ["GYP-VPP-010"],
    },
    {
      id: "exam",
      kind: "lab",
      label: "Sims speculum, POP-Q grading and post-void residual",
      from: [{ id: "bulge", verb: "is graded by", type: "reveals" }],
      why: {
        beginner: "The doctor looks with a special speculum while she bears down to see which wall is dropping and how far.",
        student: "Left lateral with a Sims speculum: retract each wall in turn while the patient bears down. POP-Q or a grade 1 to 4 system relative to the hymen. Bladder scan for post-void residual; urinalysis for infection; urodynamics before surgery if incontinence coexists.",
      },
      claims: ["GYP-VPP-020"],
    },
    {
      id: "retention",
      kind: "complication",
      label: "Urinary retention, hydronephrosis and recurrent infection",
      from: [{ id: "anterior", verb: "if severe, causes", type: "risk" }],
      why: "A large cystocele or procidentia kinks the urethra or ureters, causing chronic retention, recurrent urinary infection and, rarely, hydronephrosis and renal impairment.",
      claims: ["GYP-VPP-010"],
    },
    {
      id: "ulcer",
      kind: "complication",
      label: "Ulceration and bleeding of exposed tissue",
      from: [{ id: "apical", verb: "if exposed, leads to", type: "risk" }],
      why: "Tissue outside the introitus dries, thickens and ulcerates from friction, causing bleeding and discharge; persistent ulceration needs assessment to exclude malignancy.",
      claims: ["GYP-VPP-010"],
    },
  ],
  mindMap: [
    { label: "Anterior compartment", items: ["Cystocele", "Urethrocele", "Cystourethrocele"] },
    { label: "Apical compartment", items: ["Uterine prolapse", "Procidentia", "Vault prolapse", "Enterocele"] },
    { label: "Posterior compartment", items: ["Rectocele", "Perineal body deficiency"] },
    { label: "Mimics", items: ["Cervical or endometrial polyp", "Bartholin's cyst", "Vaginal wall cyst", "Urethral diverticulum", "Vaginal or vulval tumour"] },
    { label: "Red flags", items: ["Urinary retention", "Ulceration or bleeding", "Recurrent urinary infection", "Rising creatinine", "Pelvic mass pushing organs down"] },
    { label: "Key tests", items: ["Sims speculum examination", "POP-Q grading", "Post-void residual", "Urinalysis", "Pelvic ultrasound if a mass is suspected", "Urodynamics before surgery"] },
  ],
  presentation: {
    symptoms: [
      { text: "Feeling of a lump or something coming down, worse on standing", node: "bulge", presents: ["vulval-vaginal-lump"] },
      { text: "Incomplete bladder emptying, needing to reduce the bulge to void, frequency, stress leakage", node: "anterior", presents: ["urinary-symptoms"] },
      { text: "Incomplete bowel emptying, needing to press on the vagina or perineum to open bowels", node: "posterior", presents: ["constipation-presentation"] },
      { text: "Discomfort or difficulty with intercourse", node: "bulge", presents: ["painful-sexual-intercourse", "sexual-dysfunction"] },
      { text: "Bleeding or discharge from an exposed bulge", node: "ulcer", presents: ["abnormal-vaginal-bleeding", "vaginal-discharge"] },
    ],
    signs: [
      { text: "Descent of the anterior, apical or posterior wall on straining with a Sims speculum", node: "exam" },
      { text: "Cervix at or beyond the introitus; complete eversion in procidentia", node: "apical" },
      { text: "Thickened, ulcerated exposed epithelium", node: "ulcer" },
      { text: "Palpable bladder after voiding", node: "retention" },
      { text: "Atrophic vaginal mucosa", node: "damage" },
    ],
    labs: [
      { text: "Raised post-void residual volume on bladder scan", node: "retention", claims: ["GYP-VPP-020"] },
      { text: "Positive urine dipstick and culture in infection", node: "retention", claims: ["GYP-VPP-020"] },
      { text: "Raised creatinine or hydronephrosis in severe prolapse", node: "retention", claims: ["GYP-VPP-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Abdominal and pelvic examination including a Sims speculum in the left lateral position",
        shows: {
          beginner: "Shows which part of the vagina is dropping and how far.",
          student: "Assess each compartment on straining; examine standing if the history is stronger than the findings; check pelvic floor contraction and exclude a mass.",
        },
        node: "exam",
        claims: ["GYP-VPP-001"],
      },
      { test: "Urine dipstick and culture; bladder scan for post-void residual", shows: "Infection and voiding dysfunction.", node: "retention", claims: ["GYP-VPP-020"] },
      { test: "Bladder and bowel symptom questionnaires and impact on quality of life", shows: "Defines what bothers her and so the target of treatment.", node: "bulge", claims: ["GYP-VPP-001"] },
    ],
    confirmatory: [
      { test: "POP-Q or grade 1 to 4 classification", shows: "Standardised stage of each compartment, for planning and follow-up.", node: "exam", claims: ["GYP-VPP-001", "GYP-VPP-020"] },
      { test: "Pelvic ultrasound if a mass is suspected; renal function and renal ultrasound in severe prolapse with retention", shows: "Excludes a pelvic mass pushing organs down; detects hydronephrosis.", node: "retention", claims: ["GYP-VPP-001", "GYP-VPP-020"] },
    ],
    definitive: [
      { test: "Urodynamics before surgery when incontinence or voiding dysfunction coexists", shows: "Detects occult stress incontinence and detrusor problems that affect surgical choice.", node: "anterior", claims: ["GYP-VPP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute urinary retention: catheterise and reduce the prolapse; ulcerated procidentia: reduce, start vaginal oestrogen and arrange prompt gynaecology review", claims: ["GYP-VPP-020"] },
    ],
    firstLine: [
      { action: "Asymptomatic or mild: reassurance and watchful waiting", claims: ["GYP-VPP-002"] },
      { action: "Lifestyle: weight loss if body mass index is over 30 kg/m2, treat chronic cough and constipation, avoid heavy lifting; supervised pelvic floor muscle training for at least 16 weeks", claims: ["GYP-VPP-002", "GYP-VPP-020"] },
      { action: "Vaginal oestrogen for postmenopausal women with atrophy, alongside other treatment", claims: ["GYP-VPP-002"] },
    ],
    definitive: [
      { action: "Vaginal pessary (ring, shelf or cube) fitted (more than one fitting may be needed) and removed at least every 6 months, for women who prefer to avoid or are unfit for surgery", claims: ["GYP-VPP-002", "GYP-VPP-020"] },
      { action: "Surgery after shared decision-making: anterior or posterior repair, vaginal hysterectomy with apical support, sacrospinous fixation or sacrocolpopexy, or colpocleisis for women who are not sexually active; no mesh for anterior or posterior wall repair outside research", claims: ["GYP-VPP-003"] },
    ],
    escalation: [
      { action: "Refer to gynaecology or urogynaecology for bothersome symptoms not helped by conservative care, voiding dysfunction, recurrent infection, ulceration or suspected hydronephrosis", claims: ["GYP-VPP-020"] },
    ],
  },
  reasoning: [
    { answer: "Pelvic organs are held up by the levator ani and by connective tissue at three levels: apical ligaments, mid-vaginal fascia and the perineal body." },
    { answer: "Childbirth injury, oestrogen loss, ageing and chronically raised abdominal pressure weaken that support, so anterior, apical or posterior walls descend." },
    { answer: "Bulge and dragging; voiding and defaecation difficulty; incontinence; sexual problems; rarely retention, hydronephrosis and ulceration." },
    { answer: "A lump or dragging worse at the end of the day, eased lying down, with compartment-specific bladder or bowel symptoms." },
    { answer: "Most likely: cystocele, uterine prolapse, rectocele. Mimics: cervical polyp, Bartholin's or vaginal wall cyst, urethral diverticulum. Dangerous: a pelvic mass pushing organs down, vulval or vaginal cancer presenting as a lump." },
    { answer: "Urinary retention, recurrent infection, rising creatinine, ulceration or bleeding, an irreducible prolapse." },
    { answer: "Treat according to symptoms: lifestyle and pelvic floor training first, vaginal oestrogen if atrophic, pessary or surgery for bothersome prolapse." },
    { answer: "Symptom burden, wish for future pregnancy, sexual activity, fitness for surgery, coexisting incontinence and previous surgery decide between pessary and the type of operation." },
  ],
  twist: {
    change: "Her bulge has become irreducible and is now outside the introitus all the time; it is ulcerated and bleeding, and she has not passed urine for 12 hours.",
    consequence: "She has procidentia with acute urinary retention. Catheterise, gently reduce the prolapse, check renal function, start vaginal oestrogen for the ulceration and arrange urgent gynaecology review; persistent ulceration needs assessment to exclude malignancy.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a woman damaged in childbirth in her twenties may develop a prolapse only after the menopause.",
      prompt: "What happens to the load on the pelvic connective tissue when the levator ani is damaged, and what does oestrogen do to collagen?",
      keyPoints: ["Birth can avulse or denervate levator ani", "Widened hiatus shifts load onto connective tissue", "Ligaments and fascia stretch slowly over years", "Oestrogen loss weakens collagen and thins tissue", "Ageing and raised abdominal pressure add load until support fails"],
      model: "Vaginal birth can avulse or denervate the levator ani, widening the urogenital hiatus so that the ligaments and fascia carry more of the load. These stretch slowly over years. After the menopause, oestrogen loss weakens collagen and thins the vaginal tissues, and with age, weight gain or chronic coughing the combined support finally fails, so prolapse appears decades after the injury.",
      rule: "Damage in labour, failure after menopause.",
    },
    q2: {
      kind: "recognition",
      stem: "An 82-year-old woman with known uterine prolapse has not passed urine for 14 hours and has lower abdominal pain. The cervix and uterus lie entirely outside the introitus, with an ulcer on the cervix.",
      prompt: "What complication must be recognised and treated first?",
      keyPoints: ["Complete uterine prolapse (procidentia)", "Urethral kinking", "Acute urinary retention", "Ulcerated exposed tissue", "Catheterise and reduce"],
      model: "Acute urinary retention from procidentia kinking the urethra. Catheterise, reduce the prolapse, check renal function, treat the ulcer with vaginal oestrogen and arrange urgent gynaecology review; persistent ulceration needs assessment to exclude malignancy.",
      answerLabel: "Urinary retention from procidentia",
      rule: "Big prolapse, no urine: catheterise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 60-year-old woman feels a vaginal bulge and has to press on the back wall of her vagina to open her bowels completely. Bladder function is normal.",
      lead: "Which compartment is most likely affected?",
      options: [
        { text: "Posterior wall (rectocele)", why: "Correct. Incomplete evacuation and vaginal splinting point to rectocele." },
        { text: "Anterior wall (cystocele)", why: "Causes urinary rather than bowel symptoms.", errorType: "discrimination" },
        { text: "Uterine prolapse", why: "Bulge and dragging, but not specifically splinting to defaecate.", errorType: "discrimination" },
        { text: "Urethral diverticulum", why: "A tender anterior lump with dribbling, not bowel symptoms.", errorType: "knowledge" },
        { text: "Rectal prolapse", why: "Rectal mucosa protrudes from the anus, not into the vagina.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Bowel symptoms with the need to splint the posterior vaginal wall localise the defect to the rectovaginal septum.",
      rule: "Splints to open bowels: posterior wall.",
    },
    q4: {
      kind: "investigation",
      stem: "A 55-year-old woman describes a vaginal bulge worse at the end of the day. Speculum examination lying on her back is unremarkable.",
      lead: "What is the most appropriate next step in examination?",
      options: [
        { text: "Sims speculum in the left lateral position with straining, and standing if needed", why: "Correct. Shows each compartment on straining; prolapse may be missed supine with a bivalve speculum." },
        { text: "Reassure her that there is no prolapse", why: "A normal supine bivalve examination does not exclude prolapse.", errorType: "threshold" },
        { text: "CT abdomen and pelvis", why: "Not needed to diagnose prolapse.", errorType: "application" },
        { text: "Urodynamics", why: "Used before surgery, not to make the diagnosis.", errorType: "sequencing" },
        { text: "Cervical screening test", why: "Does not assess pelvic support.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Prolapse is a clinical diagnosis made by examining each wall while the patient bears down, ideally with a Sims speculum.",
      rule: "Prolapse: Sims, side-lying, strain.",
    },
    q5: {
      kind: "management",
      stem: "A 64-year-old woman has a symptomatic grade 2 anterior wall prolapse. Her BMI is 34 kg/m² and she is constipated. She would like to avoid surgery if possible.",
      lead: "What is the most appropriate first-line management?",
      options: [
        { text: "Weight loss, treat constipation and supervised pelvic floor muscle training", why: "Correct. First-line conservative treatment for symptomatic mild to moderate prolapse." },
        { text: "Anterior colporrhaphy now", why: "Surgery is offered after conservative options, or if she chooses it after discussion.", errorType: "sequencing" },
        { text: "Transvaginal mesh repair", why: "Mesh for prolapse is restricted and not first-line.", errorType: "knowledge" },
        { text: "No treatment needed because prolapse is not dangerous", why: "Symptoms affect quality of life and respond to treatment.", errorType: "application" },
        { text: "Long-term antibiotics", why: "Treats infection, not prolapse.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Reduce load on the pelvic floor and strengthen it first; offer a pessary or surgery if symptoms persist.",
      rule: "Prolapse: lighten the load, train the floor.",
    },
  },
  levels: {
    "Levator ani and fascial ligaments support the pelvic organs": { beginner: "Muscles hold the pelvic organs up" },
    "Childbirth, menopause and raised abdominal pressure weaken support": { beginner: "Birth, menopause and straining weaken it" },
    "Anterior wall descends, carrying the bladder (cystocele)": { beginner: "The bladder drops" },
    "Uterus or vault descends (apical prolapse)": { beginner: "The womb drops" },
    "Posterior wall bulges with the rectum or small bowel": { beginner: "The bowel bulges in" },
    "Bulge and dragging, worse on standing, eased lying down": { beginner: "A dragging lump" },
    "Sims speculum, POP-Q grading and post-void residual": { beginner: "Examination shows how far it drops" },
    "Urinary retention, hydronephrosis and recurrent infection": { beginner: "Trouble passing urine" },
    "Ulceration and bleeding of exposed tissue": { beginner: "Sore, bleeding skin outside" },
  },
  enquiry: {
    opening: "Many women with prolapse on examination have no symptoms at all.",
    questions: [
      {
        question: "Can pelvic floor muscle training prevent prolapse after childbirth?",
        status: "debated",
        answer: {
          beginner: "Exercises can help women who already have symptoms, but whether they stop prolapse developing in the first place is less clear.",
          student: "Supervised pelvic floor muscle training improves symptoms and may reduce progression in women with early prolapse. Evidence that antenatal or postnatal training prevents later prolapse is less consistent, partly because prolapse develops over decades.",
          advanced: "If levator avulsion is the key injury, strengthening the remaining muscle may not restore the hiatus; trials with long enough follow-up and imaging of the levator are needed to separate prevention from symptom relief.",
        },
        discriminate: "Do women who train after birth have less prolapse on examination and imaging ten or more years later?",
        limits: "Long follow-up, varying adherence and different outcome measures make trials hard to compare.",
        claims: ["GYP-VPP-010"],
      },
    ],
  },
  sources: [S.ng123, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYP-VPP-010", text: "Levels of pelvic organ support and the role of levator ani; effects of vaginal birth, menopause, ageing, obesity, chronic cough, constipation and connective tissue disorders; anterior, apical and posterior prolapse and their symptoms; retention, hydronephrosis, infection and ulceration; poor correlation of grade with symptoms; occult stress incontinence; prevention debate on pelvic floor training. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYP-VPP-001", text: "For women with symptoms or an incidental finding of vaginal prolapse in primary care, take a history of prolapse, urinary, bowel and sexual symptoms, examine to rule out a pelvic mass or other pathology and document the prolapse, discuss preferences and refer if needed. Specialists record each compartment with POP-Q, assess pelvic floor activity and vaginal atrophy; consider a validated symptom questionnaire; do not routinely image a prolapse found on examination; consider re-examining standing or squatting if symptoms are unexplained; consider investigating bothersome urinary symptoms when surgery is an option, obstructed defaecation or faecal incontinence, and pain.", source: "nice-ng123", locator: "Recommendations 1.6.1 to 1.6.7", review: "unreviewed" },
    { id: "GYP-VPP-002", text: "Discuss no treatment, non-surgical and surgical options. Consider lifestyle advice (weight loss if body mass index over 30 kg/m2, minimise heavy lifting, prevent or treat constipation); consider vaginal oestrogen for genitourinary symptoms of menopause; consider supervised pelvic floor muscle training for at least 16 weeks first for symptomatic POP-Q stage 1 or 2 prolapse; consider a vaginal pessary alone or with training, explaining that more than one fitting may be needed and that it should be removed at least every 6 months, with 6-monthly pessary clinic review for women at risk of complications.", source: "nice-ng123", locator: "Recommendations 1.7.1 to 1.7.9", review: "unreviewed" },
    { id: "GYP-VPP-003", text: "Offer surgery when symptoms have not improved with, or the woman has declined, non-surgical treatment, using a decision aid. Uterine prolapse: vaginal hysterectomy with or without sacrospinous fixation, sacrospinous hysteropexy, Manchester repair or sacrohysteropexy with mesh. Vault prolapse: sacrospinous fixation or sacrocolpopexy with mesh. Consider colpocleisis for women not intending penetrative vaginal sex who are at higher operative risk. Anterior and posterior repair without mesh; transvaginal mesh for wall prolapse only in research (IPG599). Do not add continence surgery for women without incontinence. Review 6 months after surgery with vaginal examination.", source: "nice-ng123", locator: "Recommendations 1.8.1 to 1.8.24", review: "unreviewed" },
    { id: "GYP-VPP-020", text: "Examination with a Sims speculum in the left lateral position and on standing; urinalysis and post-void residual; symptom questionnaires; POP-Q or grade 1 to 4 classification; ultrasound for a suspected mass, renal function and renal ultrasound in severe prolapse; urodynamics before surgery; catheterisation and reduction for retention; vaginal oestrogen; watchful waiting; lifestyle change and supervised pelvic floor muscle training; pessaries; surgical options including repair, hysterectomy with apical support, sacrospinous fixation, sacrocolpopexy and colpocleisis; restricted use of mesh; referral criteria. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
