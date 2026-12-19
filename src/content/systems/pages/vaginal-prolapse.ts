import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Vaginal (pelvic organ) prolapse. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management are not yet checked
 * against NICE or other UK guidance.
 */
export const vaginalProlapse: TopicPage = {
  slug: "vaginal-prolapse",
  vignette: {
    text:
      "A 68-year-old woman describes a heavy, dragging feeling in her vagina and a lump she can feel when she washes. It is hardly there in the morning and worst by evening or after a day in the garden. She has to lean forward to finish passing urine and sometimes pushes the lump back to empty her bladder. She had three vaginal births, one with forceps, has a long-standing smoker's cough and a body mass index of 31 kg/m2. On examination in the left lateral position with a Sims speculum, the front wall of the vagina bulges to the introitus when she coughs.",
    question: "Why is the lump worse at the end of the day, and why does pushing it back help her pass urine?",
    reveal:
      "Anterior vaginal wall prolapse (a cystocele). The muscles and ligaments that hold the bladder up were weakened by childbirth and age, so the bladder sags into the vagina whenever abdominal pressure rises and gravity acts, which is all day while upright. The sagging bladder kinks the urethra, so reducing the bulge straightens the outflow. Options are lifestyle measures and pelvic floor training, a vaginal pessary, or surgical repair, chosen by how much it bothers her.",
  },
  summary: {
    beginner:
      "The bladder, womb and bowel sit on a hammock of muscle and are held by ligaments. If these weaken, usually after childbirth and with age, one or more organs can drop and bulge into the vagina. Women feel a lump or dragging, and may have trouble passing urine or opening the bowels. It is not dangerous in most cases. Exercises, a supporting device called a pessary, or an operation can help.",
    student:
      "Pelvic organ prolapse is descent of the anterior vaginal wall (cystocele, urethrocele), posterior wall (rectocele, enterocele) or apex (uterus, or vault after hysterectomy) from loss of levator ani and endopelvic fascial support. Risk factors: vaginal and instrumental birth, age and menopause, obesity, chronic cough, constipation, heavy lifting, hysterectomy and connective tissue disorders. Symptoms: a vaginal bulge or dragging that is worse on standing and at the end of the day, voiding or defaecatory difficulty (sometimes needing digital reduction) and sexual problems. Examine with a Sims speculum on straining and stage it, for example with the Pelvic Organ Prolapse Quantification (POP-Q) system. Treat only if symptomatic: lifestyle change, supervised pelvic floor muscle training, vaginal oestrogen for atrophy, a pessary, or surgery matched to the compartment.",
    advanced:
      "Anatomical stage correlates poorly with symptoms: only the sensation of a bulge tracks descent reliably, and it appears as the leading edge nears the hymen. Compartments rarely fail alone, because apical support carries much of the anterior wall, so an isolated anterior repair without addressing the apex tends to recur. Reducing a large prolapse can unmask stress incontinence that urethral kinking had been hiding.",
  },
  normal: {
    beginner:
      "A sheet of muscle across the bottom of the pelvis holds the organs up and tightens when you cough. Strong bands of tissue also tie the womb and top of the vagina to the pelvic bones.",
    student:
      "Levator ani closes the urogenital hiatus and forms a shelf on which the organs rest. Endopelvic fascia provides three levels of support: uterosacral and cardinal ligaments suspend the cervix and upper vagina, lateral attachments to the arcus tendineus hold the mid-vagina, and the perineal body and membrane anchor the lower vagina.",
    advanced:
      "Muscle carries the load at rest and during strain; fascia is a secondary restraint that stretches and fails if the levator shelf is lost. Levator avulsion from the pubic bone and pudendal neuropathy at delivery are the main routes to loss of muscular support.",
  },
  keyPoints: [
    "A bulge or dragging that is worse when upright and by evening.",
    "Name the compartment: anterior, posterior or apical.",
    "Ask about bladder, bowel and sexual function, and about having to push the bulge back.",
    "Treat symptoms, not the stage: many mild prolapses need no treatment.",
    "Pelvic floor muscle training, pessary and surgery are all valid choices.",
    "Complete prolapse can ulcerate and can obstruct the ureters.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Vaginal birth, ageing, menopause, raised abdominal pressure",
      why: {
        beginner: "Childbirth stretches and can tear the supports. Later, lower oestrogen, extra weight, coughing and straining add to the load.",
        student: "Parity and instrumental delivery are the strongest risk factors; obesity, chronic cough, constipation and heavy lifting raise intra-abdominal pressure; hysterectomy removes apical attachments; collagen disorders weaken fascia.",
      },
      claims: ["GYN-POP-010"],
    },
    {
      id: "levator",
      kind: "process",
      label: "Levator ani injury and denervation",
      from: [{ id: "risk", verb: "stretch, tear or denervate the pelvic floor, causing", type: "causes" }],
      why: {
        beginner: "The muscle hammock becomes weak and the gap in it widens.",
        student: "Avulsion or pudendal nerve damage widens the urogenital hiatus, so the organs lose their shelf and hang on their ligaments.",
      },
      claims: ["GYN-POP-010"],
    },
    {
      id: "fascia",
      kind: "process",
      label: "Endopelvic fascia stretches and fails",
      from: [{ id: "levator", verb: "transfers the load to ligaments, so", type: "causes" }],
      predict: "Which organ comes down if the uterosacral and cardinal ligaments fail, and which if the tissue between bladder and vagina fails?",
      why: {
        beginner: "The bands of tissue now take all the weight and gradually give way.",
        student: "Apical failure lets the uterus or vault descend; failure of anterior support gives a cystocele; failure of the rectovaginal septum gives a rectocele; a peritoneal sac with small bowel is an enterocele.",
      },
      claims: ["GYN-POP-010"],
    },
    {
      id: "descent",
      kind: "process",
      label: "Organs descend into the vagina on standing and straining",
      from: [{ id: "fascia", verb: "under gravity and abdominal pressure allows", type: "causes" }],
      why: {
        beginner: "When upright or pushing, the bladder, womb or bowel slide down into the vagina; lying down lets them go back.",
        student: "Descent is dynamic, so the prolapse is examined on Valsalva or coughing and may need standing examination to show its full extent.",
      },
      claims: ["GYN-POP-010"],
    },
    {
      id: "bulge",
      kind: "symptom",
      label: "Vaginal bulge and dragging, worse by evening",
      from: [{ id: "descent", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "A lump or heaviness that builds up through the day and eases on lying down.",
        student: "The most specific symptom. Backache and pelvic heaviness are common but less specific.",
      },
      claims: ["GYN-POP-010"],
    },
    {
      id: "speculum",
      kind: "sign",
      label: "Wall or cervix descends on straining with a Sims speculum",
      from: [{ id: "descent", verb: "is demonstrated by", type: "reveals" }],
      why: {
        beginner: "The examiner holds back one wall of the vagina and watches the other bulge when the woman coughs.",
        student: "In the left lateral position the speculum retracts each wall in turn. Stage is recorded by the position of the leading edge relative to the hymen.",
      },
      claims: ["GYN-POP-010"],
    },
    {
      id: "voiding",
      kind: "symptom",
      label: "Voiding and defaecatory difficulty",
      from: [{ id: "descent", verb: "kinks the urethra or pouches the rectum, causing", type: "causes" }],
      why: {
        beginner: "A sagging bladder bends its outlet, and a bulging rectum traps stool, so emptying is hard unless the bulge is pushed back.",
        student: "Hesitancy, poor stream, incomplete emptying and recurrent infection with a cystocele; incomplete evacuation and the need to splint or digitate with a rectocele.",
      },
      claims: ["GYN-POP-010"],
    },
    {
      id: "residual",
      kind: "lab",
      label: "Raised post-void residual volume",
      from: [{ id: "voiding", verb: "is measured by bladder scan as", type: "reveals" }],
      why: {
        beginner: "A scan after passing urine shows that urine is left behind.",
        student: "Incomplete emptying predisposes to urinary tract infection; a high residual in complete prolapse should prompt a check of renal function and upper tracts.",
      },
      claims: ["GYN-POP-020"],
    },
    {
      id: "complications",
      kind: "complication",
      label: "Ulceration, retention and hydronephrosis in complete prolapse",
      from: [{ id: "descent", verb: "when complete (procidentia) leads to", type: "risk" }],
      why: {
        beginner: "Skin that hangs outside dries, rubs and can ulcerate, and the tubes from the kidneys can be kinked.",
        student: "Exposed epithelium keratinises and forms decubitus ulcers that bleed; ureteric kinking and outflow obstruction cause hydronephrosis and renal impairment; rarely the prolapse becomes irreducible.",
      },
      claims: ["GYN-POP-010"],
    },
  ],
  mindMap: [
    { label: "Compartments", items: ["Anterior: cystocele, urethrocele", "Posterior: rectocele, enterocele", "Apical: uterine or vault prolapse", "Procidentia: complete eversion"] },
    { label: "Risk factors", items: ["Vaginal and instrumental birth", "Age and menopause", "Obesity", "Chronic cough", "Constipation", "Heavy lifting", "Hysterectomy", "Connective tissue disorder"] },
    { label: "Symptoms", items: ["Bulge or dragging", "Voiding difficulty", "Urinary incontinence", "Incomplete bowel emptying", "Digitation", "Sexual difficulty"] },
    { label: "Conservative", items: ["Weight loss", "Treat cough and constipation", "Pelvic floor muscle training", "Vaginal oestrogen", "Pessary"] },
    { label: "Surgery", items: ["Anterior or posterior repair", "Vaginal hysterectomy", "Sacrospinous fixation", "Sacrocolpopexy or sacrohysteropexy", "Colpocleisis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Feeling or seeing a lump in the vagina; heaviness or dragging, worse on standing and by evening", node: "bulge", presents: ["vaginal-prolapse-presentation", "vulval-vaginal-lump"] },
      { text: "Hesitancy, poor stream, incomplete emptying, frequency, recurrent urinary infection, incontinence", node: "voiding", presents: ["urinary-symptoms"] },
      { text: "Incomplete bowel emptying, straining, or pressing on the vagina or perineum to defaecate", node: "voiding", presents: ["constipation-presentation"] },
      { text: "Discomfort or obstruction during intercourse, reduced sensation, avoidance", node: "bulge", presents: ["painful-sexual-intercourse", "sexual-dysfunction"] },
      { text: "Bleeding or discharge from an ulcerated exposed prolapse", node: "complications", presents: ["abnormal-vaginal-bleeding"] },
    ],
    signs: [
      { text: "Descent of the anterior wall, posterior wall or cervix on coughing or straining", node: "speculum" },
      { text: "Atrophic vaginal epithelium after the menopause", node: "risk" },
      { text: "Stress leakage on coughing, sometimes only once the prolapse is reduced", node: "voiding" },
      { text: "Keratinised, ulcerated tissue outside the introitus in procidentia", node: "complications" },
      { text: "Abdominal or pelvic mass must be excluded as a cause of downward pressure", node: "risk", presents: ["pelvic-mass"] },
    ],
    labs: [
      { text: "Raised post-void residual on bladder scan", node: "residual", claims: ["GYN-POP-020"] },
      { text: "Urinalysis positive for infection in some", node: "residual" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of bulge, bladder, bowel and sexual symptoms, then examination with a Sims speculum at rest and on straining",
        shows: {
          beginner: "Shows which organ is coming down and how far.",
          student: "The diagnosis is clinical. Record the compartment and stage, the state of the epithelium and pelvic floor muscle strength, and examine the abdomen for a mass.",
        },
        node: "speculum",
        claims: ["GYN-POP-001"],
      },
      { test: "Urinalysis and post-void residual volume when there are urinary symptoms", shows: "Infection and incomplete emptying.", node: "residual", claims: ["GYN-POP-001", "GYN-POP-020"] },
    ],
    confirmatory: [
      { test: "Staging with POP-Q; validated symptom questionnaire", shows: "A reproducible baseline to judge treatment and plan surgery.", node: "speculum", claims: ["GYN-POP-001", "GYN-POP-020"] },
      { test: "Renal function and renal tract ultrasound in complete prolapse or a high residual", shows: "Hydronephrosis from ureteric kinking.", node: "complications", claims: ["GYN-POP-020"] },
    ],
    definitive: [
      { test: "Urodynamic studies in selected women with troublesome urinary symptoms before surgery; imaging of defaecation for complex posterior symptoms", shows: "Detrusor overactivity, voiding dysfunction or stress incontinence hidden by the prolapse, which changes surgical planning.", node: "voiding", claims: ["GYN-POP-001", "GYN-POP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Reassure that prolapse is common and not dangerous in most women, and that treatment depends on how much it bothers her; no treatment is needed for an asymptomatic mild prolapse", claims: ["GYN-POP-002"] },
      { action: "Irreducible or ulcerated complete prolapse, urinary retention or renal impairment: urgent gynaecology review, reduction, catheterisation if needed and vaginal oestrogen to heal the epithelium", claims: ["GYN-POP-020"] },
    ],
    firstLine: [
      { action: "Lifestyle: weight loss if body mass index is over 30 kg/m2, treat constipation and chronic cough, stop smoking, avoid heavy lifting", claims: ["GYN-POP-002", "GYN-POP-020"] },
      { action: "Supervised pelvic floor muscle training for symptomatic mild to moderate prolapse, for at least 16 weeks (POP-Q stage 1 or 2), continued afterwards if it helps", claims: ["GYN-POP-002"] },
      { action: "Vaginal oestrogen for women with atrophy", claims: ["GYN-POP-002"] },
    ],
    definitive: [
      {
        action: "Vaginal pessary (ring first, then shelf or Gellhorn types if a ring is not retained), fitted alone or with pelvic floor training",
        detail: "More than one fitting may be needed; remove it at least every 6 months, with 6-monthly clinic review if she may struggle to manage it. Complications are discharge, bleeding, ulceration and, if neglected, fistula. Treat atrophy first.",
        claims: ["GYN-POP-002", "GYN-POP-020"],
      },
      { action: "Surgery if symptoms persist or the woman prefers it: anterior or posterior colporrhaphy for the walls; vaginal hysterectomy, sacrospinous fixation, sacrohysteropexy or sacrocolpopexy for the apex", claims: ["GYN-POP-003"] },
    ],
    escalation: [
      { action: "Recurrent or complex prolapse: discussion at a specialist urogynaecology multidisciplinary team; transvaginal mesh repair of the vaginal walls is used only in research", claims: ["GYN-POP-003", "GYN-POP-020"] },
      { action: "Frail women who do not wish to keep vaginal intercourse: colpocleisis (closing the vagina) is an option", claims: ["GYN-POP-003"] },
    ],
  },
  reasoning: [
    { answer: "Levator ani forms a shelf and closes the hiatus; ligaments and fascia suspend the apex and attach the vaginal walls." },
    { answer: "Childbirth, ageing and chronic strain damage muscle and nerve, so fascia takes the load and stretches." },
    { answer: "Bladder, uterus or bowel descend into the vagina, distorting the urethra and rectum; exposed tissue can ulcerate." },
    { answer: "A bulge and dragging that worsen when upright, with difficulty emptying bladder or bowel that improves on reducing it." },
    { answer: "Vaginal wall cyst, urethral diverticulum, cervical polyp or elongation, a pelvic mass or ascites pushing down, rectal prolapse." },
    { answer: "Irreducible prolapse, ulceration or bleeding, retention, renal impairment, or a pelvic mass." },
    { answer: "Reduce the load, strengthen the muscle, support with a pessary or restore anatomy surgically, according to symptoms and preference." },
    { answer: "Wish for future pregnancy, sexual activity, frailty, coexisting incontinence and previous surgery change the choice between pessary and each operation." },
  ],
  twist: {
    change: "The same woman's prolapse now lies completely outside the vagina, cannot be pushed back, and her creatinine has risen.",
    consequence: "Complete prolapse can kink the ureters and obstruct the bladder. She needs urgent reduction, a catheter if retaining, renal tract ultrasound and prompt specialist treatment, not routine referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a woman with a large cystocele may have difficulty passing urine and yet leak when the prolapse is repaired.",
      prompt: "What does the descending bladder do to the urethra?",
      keyPoints: ["Loss of anterior support lets the bladder base descend", "The urethra is kinked or compressed", "Outflow is obstructed, masking a weak sphincter", "Reducing the prolapse removes the kink and reveals stress incontinence"],
      model: "When anterior support fails the bladder base drops below the urethra, which is kinked at the junction. This obstructs flow, so she strains and empties incompletely, and it also hides any weakness of urethral closure. Once the bladder is lifted back the kink is gone, and stress incontinence that was masked becomes apparent.",
      rule: "A kinked urethra hides a leak.",
    },
    q2: {
      kind: "recognition",
      stem: "A 62-year-old must press a finger against the back wall of her vagina to finish opening her bowels. She feels a lump at the introitus when straining. On examination the posterior wall bulges forward on Valsalva.",
      prompt: "What is this and which structure has failed?",
      keyPoints: ["Posterior compartment prolapse", "Rectocele", "Rectovaginal septum and perineal body", "Splinting to defaecate"],
      model: "A rectocele: the rectum bulges into the vagina through a weakened rectovaginal septum, so stool pouches forward on straining and she has to splint the wall to empty.",
      answerLabel: "Rectocele",
      rule: "Splinting to defaecate: posterior wall.",
    },
    q3: {
      kind: "management",
      stem: "A 55-year-old has a mild anterior wall prolapse that reaches halfway down the vagina on straining. It bothers her a little after long walks. She has no bladder or bowel symptoms and wants to avoid devices and surgery.",
      lead: "What is the most appropriate first treatment?",
      options: [
        { text: "Supervised pelvic floor muscle training with lifestyle advice", why: "Correct. First line for symptomatic mild to moderate prolapse." },
        { text: "Anterior colporrhaphy", why: "Surgery is for persistent symptoms after conservative options, or by preference.", errorType: "sequencing" },
        { text: "Urodynamic studies", why: "She has no urinary symptoms.", errorType: "application" },
        { text: "Oral hormone replacement therapy to treat the prolapse", why: "Systemic oestrogen does not correct prolapse.", errorType: "knowledge" },
        { text: "Colpocleisis", why: "An obliterative procedure for frail women with advanced prolapse.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Match treatment to symptoms and preference, starting with the least invasive effective option.",
      rule: "Mild and bothersome: train the floor first.",
    },
    q4: {
      kind: "management",
      stem: "An 84-year-old with heart failure has a uterine prolapse reaching the introitus that makes walking uncomfortable. She does not want an operation. The vaginal epithelium is thin and dry.",
      lead: "Which is the most appropriate plan?",
      options: [
        { text: "Vaginal oestrogen and fitting of a ring pessary", why: "Correct. A pessary gives support without surgery, and oestrogen reduces erosion." },
        { text: "Vaginal hysterectomy", why: "She declines surgery and is high risk.", errorType: "application" },
        { text: "Pelvic floor muscle training alone", why: "Unlikely to control prolapse at this stage on its own.", errorType: "threshold" },
        { text: "Reassure and discharge", why: "She is symptomatic and effective treatment exists.", errorType: "application" },
        { text: "Long-term urinary catheter", why: "Does not treat prolapse and adds infection risk.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Pessaries suit women who prefer not to have or are unfit for surgery; treat atrophy and review regularly.",
      rule: "Unfit or unwilling for surgery: pessary.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 70-year-old who had a hysterectomy 15 years ago has a bulge at the introitus. On examination the top of the vagina, with its hysterectomy scar, descends to the hymen; the anterior and posterior walls follow it.",
      lead: "What type of prolapse is this?",
      options: [
        { text: "Vault prolapse", why: "Correct. Apical descent after hysterectomy from failure of the uterosacral and cardinal support." },
        { text: "Uterine prolapse", why: "The uterus has been removed.", errorType: "reading" },
        { text: "Isolated cystocele", why: "The leading point is the apex, with the walls pulled down secondarily.", errorType: "discrimination" },
        { text: "Rectal prolapse", why: "That protrudes through the anus, not the vagina.", errorType: "discrimination" },
        { text: "Urethral diverticulum", why: "A suburethral swelling, not apical descent.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Identify the leading edge: after hysterectomy an apical prolapse is the vault, and repair must restore apical support.",
      rule: "After hysterectomy the apex is the vault.",
    },
  },
  levels: {
    "Vaginal birth, ageing, menopause, raised abdominal pressure": { beginner: "Childbirth, age, weight, coughing and straining" },
    "Levator ani injury and denervation": { beginner: "The muscle hammock weakens" },
    "Endopelvic fascia stretches and fails": { beginner: "Supporting bands give way" },
    "Organs descend into the vagina on standing and straining": { beginner: "Organs slide down when upright" },
    "Vaginal bulge and dragging, worse by evening": { beginner: "A lump and heaviness, worse later in the day" },
    "Wall or cervix descends on straining with a Sims speculum": { beginner: "The bulge is seen on coughing" },
    "Voiding and defaecatory difficulty": { beginner: "Hard to empty bladder or bowel" },
    "Raised post-void residual volume": { beginner: "Urine left behind after passing water" },
    "Ulceration, retention and hydronephrosis in complete prolapse": { beginner: "Sores and blocked urine flow if it hangs outside" },
  },
  enquiry: {
    opening: "Two women with the same degree of descent on examination can report completely different levels of trouble.",
    questions: [
      {
        question: "Why do symptoms match the measured stage of prolapse so poorly?",
        status: "emerging",
        answer: {
          beginner: "How far something has dropped is only part of the story. What a woman notices depends on whether it reaches the opening, how her bladder and bowel work, and how she lives day to day.",
          student: "Only the sensation of a bulge relates consistently to descent, appearing as the leading edge approaches the hymen. Bladder, bowel and sexual symptoms are common in older women with and without prolapse and have several causes, so they do not track stage.",
          advanced: "Examination captures one moment, usually lying down, while descent varies with posture, time of day and bladder filling. Pelvic floor muscle function, nerve injury and central processing of visceral sensation probably all modify symptoms, which is why patient-reported outcomes, not anatomy alone, are used to judge treatment.",
        },
        discriminate: "If anatomy were the cause, restoring it surgically should resolve a symptom in proportion; symptoms that persist after a good anatomical result have another origin.",
        limits: "Studies use different staging systems and questionnaires, and few follow untreated women over time.",
        claims: ["GYN-POP-010"],
      },
    ],
  },
  sources: [S.ng123, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYN-POP-010", text: "Levator ani and endopelvic fascial support in three levels; risk factors; mechanisms of anterior, posterior and apical prolapse; symptoms and their dependence on posture; urethral kinking and masked stress incontinence; ulceration and upper tract obstruction in procidentia; poor correlation of stage and symptoms. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYN-POP-001", text: "For women with symptoms or an incidental finding of vaginal prolapse in primary care, take a history of prolapse, urinary, bowel and sexual symptoms, examine to rule out a pelvic mass or other pathology and document the prolapse, discuss preferences and refer if needed. Specialists record each compartment with POP-Q, assess pelvic floor activity and vaginal atrophy; consider a validated symptom questionnaire; do not routinely image a prolapse found on examination; consider re-examining standing or squatting if symptoms are unexplained; consider investigating bothersome urinary symptoms when surgery is an option, obstructed defaecation or faecal incontinence, and pain.", source: "nice-ng123", locator: "Recommendations 1.6.1 to 1.6.7", review: "unreviewed" },
    { id: "GYN-POP-002", text: "Discuss no treatment, non-surgical and surgical options. Consider lifestyle advice (weight loss if body mass index over 30 kg/m2, minimise heavy lifting, prevent or treat constipation); consider vaginal oestrogen for genitourinary symptoms of menopause; consider supervised pelvic floor muscle training for at least 16 weeks first for symptomatic POP-Q stage 1 or 2 prolapse; consider a vaginal pessary alone or with training, explaining that more than one fitting may be needed and that it should be removed at least every 6 months, with 6-monthly pessary clinic review for women at risk of complications.", source: "nice-ng123", locator: "Recommendations 1.7.1 to 1.7.9", review: "unreviewed" },
    { id: "GYN-POP-003", text: "Offer surgery when symptoms have not improved with, or the woman has declined, non-surgical treatment, using a decision aid. Uterine prolapse: vaginal hysterectomy with or without sacrospinous fixation, sacrospinous hysteropexy, Manchester repair or sacrohysteropexy with mesh. Vault prolapse: sacrospinous fixation or sacrocolpopexy with mesh. Consider colpocleisis for women not intending penetrative vaginal sex who are at higher operative risk. Anterior and posterior repair without mesh; transvaginal mesh for wall prolapse only in research (IPG599). Do not add continence surgery for women without incontinence. Review 6 months after surgery with vaginal examination.", source: "nice-ng123", locator: "Recommendations 1.8.1 to 1.8.24", review: "unreviewed" },
    { id: "GYN-POP-020", text: "Renal function and ultrasound in complete prolapse or a high residual; urodynamic studies before surgery; ring, shelf and Gellhorn pessary types; urgent care of irreducible, ulcerated or obstructing prolapse; regional multidisciplinary review for recurrent or complex prolapse. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
