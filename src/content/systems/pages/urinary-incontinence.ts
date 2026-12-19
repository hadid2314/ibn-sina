import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Urinary incontinence in adults: stress, urgency, mixed, overflow and functional. Teaching draft, not clinically reviewed.
 * No UK guideline was read for this page: investigation and management are general UK teaching and flagged unchecked.
 */
export const urinaryIncontinence: TopicPage = {
  slug: "urinary-incontinence",
  vignette: {
    text:
      "A 52-year-old woman who has had three vaginal deliveries says she has stopped going to her exercise class because she leaks a little urine whenever she jumps, coughs or laughs. She has no sudden urges, passes urine six times a day and sleeps through the night. She drinks four mugs of coffee a day and her body mass index is 31 kg/m². Urine dipstick is normal.",
    question: "Why does she leak only at these moments, and what does that tell you about which treatment will help?",
    reveal:
      "Stress urinary incontinence. Childbirth has weakened the pelvic floor and the support of the urethra, so when abdominal pressure rises suddenly the pressure in the bladder exceeds the closing pressure of the urethra and urine escapes, without any bladder contraction. Because the bladder muscle is behaving normally, bladder-calming medicines will not help: first-line treatment is a supervised programme of pelvic floor muscle training, with weight loss and attention to other contributing factors.",
  },
  summary: {
    beginner:
      "Urinary incontinence means leaking urine when you do not intend to. The two main kinds are leaking with a cough, sneeze or exercise (stress incontinence, from a weak pelvic floor) and leaking with a sudden, desperate need to go (urgency incontinence, from an overactive bladder muscle). It is common, often hidden out of embarrassment, and usually improves with exercises, bladder training or medicines.",
    student:
      "Types: stress urinary incontinence (leak on effort, from urethral sphincter weakness or hypermobility), urgency incontinence (leak with urgency, usually detrusor overactivity; part of overactive bladder syndrome with frequency and nocturia), mixed, overflow (chronic retention from outlet obstruction or an underactive detrusor) and functional (unable to reach the toilet because of mobility or cognition). Assessment: history to classify the type, bladder diary, urine dipstick, examination for prolapse, atrophy and pelvic floor strength, and a post-void residual volume when emptying is in doubt. Management: lifestyle changes for all; supervised pelvic floor muscle training for at least three months for stress incontinence; bladder training for at least six weeks, then an antimuscarinic or mirabegron, for urgency incontinence; surgery or procedures for those who do not respond. Red flags: haematuria, recurrent infection, a pelvic mass, a palpable bladder and new neurological signs.",
    advanced:
      "The stress and urgency categories are symptom labels that map imperfectly to mechanism: urodynamic detrusor overactivity is found in people without urgency and is absent in many with it, and urgency may arise from abnormal afferent signalling from the urothelium as much as from the detrusor muscle. In older people continence is better seen as a geriatric syndrome in which mobility, cognition, medicines and bowel function contribute as much as the lower urinary tract.",
  },
  normal: {
    beginner:
      "The bladder is a muscular bag that relaxes to store urine while a ring of muscle and the pelvic floor keep the outlet shut. When you decide to go, the outlet relaxes and the bladder squeezes.",
    student:
      "Storage: sympathetic (hypogastric, T10 to L2) relaxation of the detrusor and contraction of the bladder neck, with somatic (pudendal, S2 to S4) contraction of the external sphincter. Voiding: parasympathetic (pelvic, S2 to S4) detrusor contraction through muscarinic M3 receptors with sphincter relaxation, coordinated by the pontine micturition centre under inhibitory control from the frontal cortex. Continence requires urethral closure pressure to exceed bladder pressure.",
    advanced:
      "In women the urethra is supported by the anterior vaginal wall and endopelvic fascia, which act as a backstop against which the urethra is compressed when abdominal pressure rises.",
  },
  keyPoints: [
    "Classify by history: leak on effort is stress; leak with urgency is urgency incontinence.",
    "Bladder diary, urine dipstick and examination for everyone.",
    "Stress: supervised pelvic floor muscle training first.",
    "Urgency: bladder training first, then an antimuscarinic or mirabegron.",
    "Continuous dribbling with a palpable bladder is overflow: check the residual volume.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Childbirth, menopause, age, obesity, neurological disease",
      why: {
        beginner: "These weaken the supports of the bladder outlet or disturb the nerves and muscle that control the bladder.",
        student: "Vaginal delivery, oestrogen deficiency, obesity, chronic cough and constipation damage pelvic floor support; ageing, neurological disease, bladder irritants and outlet obstruction disturb detrusor control.",
      },
      claims: ["KID-UI-010"],
    },
    {
      id: "support",
      kind: "process",
      label: "Weak urethral support and sphincter",
      from: [{ id: "risk", verb: "damages pelvic floor and fascia, causing", type: "causes" }],
      why: {
        beginner: "The muscles and tissues that hold the outlet shut are stretched or weak.",
        student: "Urethral hypermobility from loss of fascial support, or intrinsic sphincter deficiency, lowers urethral closure pressure. In men the usual cause is sphincter injury after prostate surgery.",
      },
      claims: ["KID-UI-010"],
    },
    {
      id: "stress",
      kind: "symptom",
      label: "Leak on coughing, sneezing or exertion",
      from: [{ id: "support", verb: "lets abdominal pressure overcome closure, causing", type: "causes" }],
      predict: "The bladder muscle is not contracting when she leaks. Would a medicine that relaxes the bladder muscle help?",
      why: {
        beginner: "A cough squeezes the bladder from outside and the weak outlet cannot hold, so a small amount escapes.",
        student: "A sudden rise in intra-abdominal pressure is transmitted to the bladder but not equally to the poorly supported urethra; small-volume leaks occur without urgency.",
      },
      claims: ["KID-UI-010"],
    },
    {
      id: "detrusor",
      kind: "process",
      label: "Involuntary detrusor contractions",
      from: [{ id: "risk", verb: "disturbs bladder control, causing", type: "causes" }],
      why: {
        beginner: "The bladder muscle squeezes when it should be relaxed, before the bladder is full.",
        student: "Detrusor overactivity is usually idiopathic; neurogenic causes include stroke, multiple sclerosis, Parkinson's disease and spinal cord disease. Infection, stones and tumours irritate the bladder and mimic it.",
      },
      claims: ["KID-UI-010"],
    },
    {
      id: "urge",
      kind: "symptom",
      label: "Urgency, frequency, nocturia and urge leaks",
      from: [{ id: "detrusor", verb: "produce", type: "causes" }],
      why: "A sudden compelling desire to void that is hard to defer, often with larger leaks on the way to the toilet, triggered by running water or arriving home.",
      claims: ["KID-UI-010"],
    },
    {
      id: "overflow",
      kind: "sign",
      label: "Palpable bladder with dribbling (overflow)",
      from: [{ id: "risk", verb: "through obstruction or a weak detrusor leads to", type: "causes" }],
      why: {
        beginner: "The bladder cannot empty, fills to the brim and spills over in a constant dribble.",
        student: "Chronic retention from prostatic obstruction, a large prolapse, constipation, anticholinergic medicines or neuropathy. Pressure in the overfull bladder eventually exceeds outlet resistance.",
      },
      claims: ["KID-UI-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Bladder diary and residual volume findings",
      from: [
        { id: "stress", verb: "is characterised by", type: "reveals" },
        { id: "urge", verb: "is characterised by", type: "reveals" },
        { id: "overflow", verb: "is confirmed by", type: "reveals" },
      ],
      why: "The diary shows frequency, voided volumes, fluid intake and what provokes leaks. A large post-void residual on bladder scan indicates incomplete emptying; urodynamic studies demonstrate leak with raised abdominal pressure or detrusor contractions during filling.",
      claims: ["KID-UI-010"],
    },
    {
      id: "impact",
      kind: "complication",
      label: "Skin damage, falls, isolation and low mood",
      from: [
        { id: "stress", verb: "leads to", type: "risk" },
        { id: "urge", verb: "leads to", type: "risk" },
      ],
      why: {
        beginner: "Wet skin becomes sore, rushing to the toilet at night causes falls, and people stop going out.",
        student: "Incontinence-associated dermatitis, pressure damage and infection; falls and fractures from urgency and nocturia; social withdrawal, depression, sexual dysfunction and carer strain. It is a common reason for moving into residential care.",
      },
      claims: ["KID-UI-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Stress", "Urgency", "Mixed", "Overflow", "Functional", "Continuous (fistula)"] },
    { label: "Reversible contributors", items: ["Urinary tract infection", "Constipation", "Diuretics and other medicines", "Caffeine and alcohol", "Delirium", "Poor mobility", "Atrophic vaginitis"] },
    { label: "Assessment", items: ["History and type", "Bladder diary", "Urine dipstick", "Pelvic and abdominal examination", "Post-void residual", "Urodynamics before surgery if uncertain"] },
    { label: "Treatment", items: ["Lifestyle changes", "Pelvic floor muscle training", "Bladder training", "Antimuscarinic", "Mirabegron", "Surgery or procedures", "Containment products"] },
  ],
  presentation: {
    symptoms: [
      { text: "Small leaks with coughing, laughing, lifting or exercise", node: "stress", presents: ["urinary-symptoms"], claims: ["KID-UI-010"] },
      { text: "Sudden urgency with leaks before reaching the toilet, frequency and nocturia", node: "urge", presents: ["urinary-symptoms"] },
      { text: "Constant dribbling, poor stream, sensation of incomplete emptying", node: "overflow" },
      { text: "Bed-wetting in an older man with chronic retention", node: "overflow", presents: ["nocturnal-enuresis"] },
      { text: "Avoiding going out, low mood, falls at night", node: "impact", presents: ["falls", "struggling-to-cope-with-activities-of-daily-living"] },
    ],
    signs: [
      { text: "Leak seen on coughing with a comfortably full bladder", node: "stress" },
      { text: "Vaginal prolapse, atrophy, or weak pelvic floor contraction on examination", node: "support", presents: ["vaginal-prolapse-presentation"] },
      { text: "Palpable bladder after voiding; enlarged prostate or loaded rectum", node: "overflow", presents: ["constipation-presentation"] },
      { text: "Neurological signs in the legs or reduced perineal sensation", node: "detrusor" },
    ],
    labs: [
      { text: "Urine dipstick: infection, blood or glucose as a contributing cause", node: "detrusor", presents: ["abnormal-urinalysis"] },
      { text: "Bladder diary showing frequent small voids, or leaks tied to exertion", node: "tests" },
      { text: "Raised post-void residual volume on bladder scan", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History to classify the type, with a bladder diary kept for at least three days",
        shows: {
          beginner: "A record of drinks, toilet visits and leaks shows the pattern and often the trigger.",
          student: "Separates stress, urgency and mixed symptoms, quantifies frequency, nocturia and voided volumes, and reveals excessive fluid or caffeine intake. Covers working and leisure days.",
        },
        node: "tests",
        claims: ["KID-UI-001"],
      },
      { test: "Urine dipstick, with culture if positive or symptomatic", shows: "Infection, haematuria or glycosuria that would change the plan.", node: "detrusor", claims: ["KID-UI-001", "KID-UI-020"] },
      { test: "Abdominal and pelvic examination, including pelvic floor contraction, prolapse and a cough test; rectal examination in men", shows: "Palpable bladder, prolapse, atrophy, pelvic mass, prostate size and ability to contract the pelvic floor.", node: "support", claims: ["KID-UI-001", "KID-UI-020"] },
    ],
    confirmatory: [
      { test: "Post-void residual volume by bladder scan", shows: "Incomplete emptying when there are voiding symptoms, recurrent infection or a palpable bladder.", node: "overflow", claims: ["KID-UI-001", "KID-UI-020"] },
    ],
    definitive: [
      { test: "Urodynamic studies (filling and voiding cystometry)", shows: "Used when the diagnosis is unclear or before surgery in selected women: demonstrates urodynamic stress incontinence, detrusor overactivity or voiding dysfunction. Not needed before starting conservative treatment.", node: "tests", claims: ["KID-UI-001", "KID-UI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Look for and treat reversible contributors: infection, constipation, medicines, high caffeine intake, delirium and difficulty reaching the toilet", claims: ["KID-UI-020"] },
      { action: "Refer urgently when there is visible haematuria, a pelvic mass, a palpable bladder after voiding, suspected fistula or new neurological signs", claims: ["KID-UI-001", "KID-UI-020"] },
    ],
    firstLine: [
      { action: "Lifestyle changes for all types: reduce caffeine, adjust fluid intake that is too high or too low, lose weight if body mass index is 30 kg/m² or more, stop smoking", claims: ["KID-UI-001", "KID-UI-020"] },
      { action: "Stress or mixed incontinence: supervised pelvic floor muscle training for at least three months", claims: ["KID-UI-001", "KID-UI-020"] },
      { action: "Urgency or mixed incontinence: bladder training for at least six weeks", claims: ["KID-UI-001"] },
    ],
    definitive: [
      { action: "Overactive bladder not controlled by bladder training: an antimuscarinic (for example solifenacin or tolterodine; immediate-release oxybutynin is avoided in frail older people), or mirabegron if antimuscarinics are unsuitable; review after about four weeks", claims: ["KID-UI-001", "KID-UI-020"] },
      { action: "Vaginal oestrogen for postmenopausal women with overactive bladder symptoms and vaginal atrophy", claims: ["KID-UI-001"] },
      { action: "Overflow incontinence: treat the cause of retention; intermittent or indwelling catheterisation if it cannot be relieved", claims: ["KID-UI-001"] },
    ],
    escalation: [
      { action: "Stress incontinence after failed conservative treatment: shared decision on colposuspension or an autologous rectus fascial sling (a retropubic mid-urethral mesh sling is also an option, as a permanent implant); bulking injections if these are unsuitable; duloxetine never first line and only second line if surgery is not wanted", claims: ["KID-UI-001"] },
      { action: "Refractory overactive bladder: bladder wall injection of botulinum toxin A, percutaneous sacral nerve stimulation, and rarely augmentation or diversion", claims: ["KID-UI-001"] },
    ],
  },
  reasoning: [
    { answer: "The detrusor relaxes to store urine at low pressure while the sphincters and pelvic floor keep urethral pressure higher than bladder pressure." },
    { answer: "Either the outlet is too weak, the detrusor contracts when it should not, or the bladder cannot empty and overflows." },
    { answer: "Leaks on effort, urgency with frequency and nocturia, or constant dribbling, with skin damage, falls and social withdrawal." },
    { answer: "Often after years of silence; the pattern of leakage in the history classifies the type." },
    { answer: "Urinary tract infection, bladder cancer or stone, fistula, chronic retention, diabetes or other polyuria, and neurological disease including cauda equina syndrome." },
    { answer: "Haematuria, recurrent infection, pelvic mass, palpable bladder, continuous leakage after surgery or childbirth, and saddle numbness or leg weakness." },
    { answer: "Fix reversible contributors, then match conservative treatment to the mechanism: strengthen the outlet for stress, retrain and calm the bladder for urgency, drain the bladder for overflow." },
    { answer: "The dominant symptom in mixed incontinence, frailty and cognitive risk from antimuscarinics, a raised residual volume and failure of conservative treatment each change the next step." },
  ],
  twist: {
    change: "An 84-year-old woman with early dementia was started on immediate-release oxybutynin for urgency incontinence. Two weeks later she is more confused, constipated and has a dry mouth.",
    consequence: "The antimuscarinic has crossed into the brain and worsened her cognition, and constipation will make her bladder worse. It should be stopped and replaced by measures that do not add anticholinergic burden: prompted toileting, treating constipation, and if a medicine is still needed, one with less central effect or mirabegron.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why antimuscarinic medicines help urgency incontinence but not pure stress incontinence.",
      prompt: "What is the bladder muscle doing at the moment of each kind of leak?",
      keyPoints: ["Detrusor contracts through M3 muscarinic receptors", "Urgency leaks follow involuntary detrusor contraction", "Antimuscarinics reduce those contractions", "Stress leaks occur with a relaxed detrusor", "The fault in stress incontinence is low urethral closure pressure"],
      model: "The detrusor contracts when acetylcholine acts on M3 receptors. In urgency incontinence the leak follows an involuntary detrusor contraction, which antimuscarinics dampen. In stress incontinence the detrusor is relaxed; the leak happens because a rise in abdominal pressure overcomes a weak urethral closure mechanism, which a bladder relaxant does not change.",
      rule: "Treat the bladder for urgency, the outlet for stress.",
    },
    q2: {
      kind: "recognition",
      stem: "A 78-year-old man has started wetting the bed. He dribbles urine through the day, has a weak stream and has had no pain. His lower abdomen is distended and dull to percussion up to the umbilicus.",
      prompt: "What type of incontinence is this, and what should be checked?",
      keyPoints: ["Painless distended bladder", "Nocturnal enuresis in an older man", "Chronic urinary retention with overflow", "Bladder scan for residual volume", "Renal function and renal tract ultrasound"],
      model: "Overflow incontinence from chronic urinary retention, most likely caused by prostatic obstruction. He needs a bladder scan, renal function tests and renal tract imaging, because back pressure may already be damaging the kidneys.",
      answerLabel: "Overflow from chronic retention",
      rule: "New bed-wetting in an older man: feel for the bladder.",
    },
    q3: {
      kind: "management",
      stem: "A 45-year-old woman leaks urine when she runs and sneezes. She has no urgency. Dipstick is normal and examination shows no prolapse.",
      lead: "What is the most appropriate first-line treatment?",
      options: [
        { text: "Supervised pelvic floor muscle training for at least three months", why: "Correct. It strengthens the urethral closure mechanism." },
        { text: "Bladder training for six weeks", why: "First line for urgency incontinence.", errorType: "discrimination" },
        { text: "Solifenacin", why: "Treats detrusor overactivity, which she does not have.", errorType: "mechanism" },
        { text: "Referral for surgery", why: "Considered only after conservative treatment has failed.", errorType: "sequencing" },
        { text: "Duloxetine", why: "Not first line; kept for those who decline or are unsuitable for surgery.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "The history classifies this as stress incontinence, and conservative treatment aimed at the outlet comes first.",
      rule: "Stress incontinence: pelvic floor first.",
    },
    q4: {
      kind: "management",
      stem: "A 60-year-old woman has urgency, frequency and urge leaks. Dipstick is normal and her residual volume is low. She has reduced caffeine and completed six weeks of bladder training with little benefit.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Start an antimuscarinic such as solifenacin", why: "Correct. Medicine follows bladder training when symptoms persist." },
        { text: "Pelvic floor muscle training alone", why: "First line for stress incontinence.", errorType: "discrimination" },
        { text: "Botulinum toxin A injection into the bladder wall", why: "A specialist option after medicines have failed.", errorType: "sequencing" },
        { text: "A long-term indwelling catheter", why: "A last resort with a high risk of infection.", errorType: "application" },
        { text: "A loop diuretic at night", why: "Would worsen frequency and nocturia.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "The ladder for overactive bladder is lifestyle, bladder training, medicine, then specialist procedures.",
      rule: "Train the bladder, then calm it.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 41-year-old woman has had continuous leakage of urine day and night since a difficult hysterectomy three weeks ago. She has no urgency and the leak is unrelated to coughing.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Vesicovaginal fistula", why: "Correct. Continuous leakage soon after pelvic surgery suggests an abnormal track between bladder and vagina." },
        { text: "Stress urinary incontinence", why: "Leaks are intermittent and provoked by effort.", errorType: "discrimination" },
        { text: "Detrusor overactivity", why: "Causes urgency with intermittent leaks.", errorType: "discrimination" },
        { text: "Functional incontinence", why: "Occurs when someone cannot reach the toilet in time.", errorType: "application" },
        { text: "Urinary tract infection", why: "Gives dysuria and frequency, not continuous leakage.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Continuous, unprovoked leakage does not fit stress or urgency incontinence and needs specialist assessment.",
      rule: "Continuous leak after surgery: think fistula.",
    },
  },
  levels: {
    "Childbirth, menopause, age, obesity, neurological disease": { beginner: "Childbirth, the menopause, ageing, extra weight, nerve problems" },
    "Weak urethral support and sphincter": { beginner: "The bladder outlet is weakly held shut" },
    "Leak on coughing, sneezing or exertion": { beginner: "Leaks with a cough, sneeze or exercise" },
    "Involuntary detrusor contractions": { beginner: "The bladder squeezes at the wrong time" },
    "Urgency, frequency, nocturia and urge leaks": { beginner: "Sudden need to go, going often, leaking on the way" },
    "Palpable bladder with dribbling (overflow)": { beginner: "An overfull bladder spills over" },
    "Bladder diary and residual volume findings": { beginner: "A diary and a bladder scan show the pattern" },
    "Skin damage, falls, isolation and low mood": { beginner: "Sore skin, falls and staying at home" },
  },
  enquiry: {
    opening: "The bladder that 'contracts when it should not' is the standard explanation for urgency, but many people with urgency show no such contractions when tested.",
    questions: [
      {
        question: "Is the overactive bladder a problem of the muscle or of the bladder's sensory signalling?",
        status: "debated",
        answer: {
          beginner: "Possibly both. In some people the muscle squeezes too early. In others the bladder lining seems to send 'full' messages too soon, even though the muscle is quiet.",
          student: "The myogenic view holds that detrusor muscle becomes excitable and contracts spontaneously. The urothelial or afferent view holds that the lining and its sensory nerves release signals that generate urgency at low volumes. Urodynamic detrusor overactivity and the symptom of urgency overlap only partly, which supports more than one mechanism.",
          advanced: "Antimuscarinics at clinical doses reduce urgency during filling without much reducing voiding contraction strength, which suggests an action on afferent pathways as well as on muscle; beta-3 agonists relax the detrusor during storage and may also alter afferent firing. Central changes in the processing of bladder sensation are a further candidate.",
        },
        discriminate: "Recording afferent nerve activity or urothelial mediator release during bladder filling in people with urgency, with and without detrusor overactivity on urodynamics, would show which component is abnormal.",
        limits: "Direct measurement in humans is difficult, animal models differ from human bladders, and symptom scores are subjective.",
        claims: ["KID-UI-010"],
      },
    ],
  },
  sources: [S.ng123, S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-UI-010", text: "Neural control of storage and voiding; urethral support and closure pressure; mechanisms and causes of stress, urgency, overflow and functional incontinence; clinical features that distinguish the types; consequences including skin damage, falls and psychosocial harm; fistula as a cause of continuous leakage; central effects of antimuscarinics in older people; myogenic and afferent theories of overactive bladder. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-UI-001", text: "NICE NG123 (women): bladder diary for at least 3 days; urine dipstick in all, with culture only if symptomatic or dipstick positive for leucocytes or nitrites; digital check of pelvic floor contraction; post-void residual by bladder scan if voiding dysfunction or recurrent UTI; no routine imaging. Lifestyle: caffeine reduction for overactive bladder, adjust high or low fluid intake, weight loss if BMI over 30. Supervised pelvic floor muscle training for at least 3 months first line for stress or mixed incontinence; bladder training for at least 6 weeks first line for urgency or mixed. Anticholinergic with the lowest acquisition cost, considering cognitive load; no immediate-release oxybutynin for frail older women; mirabegron or vibegron if anticholinergics are unsuitable; vaginal oestrogen with menopausal genitourinary symptoms; catheterisation (intermittent preferred) for persistent retention that cannot be corrected. Refractory overactive bladder: urodynamics, then botulinum toxin A 100 units after MDT review (with willingness to self-catheterise), percutaneous sacral nerve stimulation, then augmentation or diversion. Stress incontinence surgery as above; duloxetine not first line.", source: "nice-ng123", locator: "Recommendations 1.3.4, 1.3.5, 1.3.9, 1.3.10, 1.3.13, 1.3.19 to 1.3.21, 1.4.1 to 1.4.4, 1.4.11, 1.4.19, 1.4.20, 1.4.26, 1.4.29 to 1.4.32, 1.4.35, 1.4.37, 1.4.43, 1.4.44, 1.4.48, 1.4.52, 1.4.55, 1.4.56, 1.5.2, 1.5.3", review: "unreviewed" },
    { id: "KID-UI-020", text: "Assessment and treatment in men (rectal and prostate examination); reversible contributors such as constipation, medicines and delirium; referral red flags beyond those in NICE 1.3.20; timing of medicine review; precise role of urodynamics before surgery. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
