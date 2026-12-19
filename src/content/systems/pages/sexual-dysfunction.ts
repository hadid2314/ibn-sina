import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Sexual dysfunction as a presentation: erectile dysfunction, ejaculatory problems, low desire and arousal or pain
 * problems in women. Builds on the physiology of the sexual response and branches into vascular, neurological,
 * hormonal, medication and psychological causes. Teaching draft, not clinically reviewed. Investigation and management
 * points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const sexualDysfunction: TopicPage = {
  slug: "sexual-dysfunction",
  vignette: {
    text:
      "A 56-year-old man who smokes and has type 2 diabetes and hypertension says that over the past year he has gradually found it harder to get and keep an erection. He no longer wakes with erections. His desire is unchanged and his relationship is good. He takes metformin and bendroflumethiazide. Blood pressure 152/94 mmHg. Genital examination is normal.",
    question: "What is the most likely mechanism, and what else must you assess?",
    reveal:
      "Erectile dysfunction with a gradual onset and loss of morning erections suggests an organic, mainly vascular cause: endothelial dysfunction and atherosclerosis in the penile arteries, with diabetic neuropathy and a thiazide possibly contributing. Erectile dysfunction shares risk factors with coronary disease and can precede it, so assess cardiovascular risk (blood pressure, lipids, HbA1c, smoking) as well as treating the symptom. Check a morning testosterone. A phosphodiesterase-5 inhibitor is reasonable once he is not taking nitrates.",
  },
  summary: {
    beginner:
      "Sexual problems include difficulty getting or keeping an erection, coming too early or not at all, losing interest in sex, and in women difficulty becoming aroused or pain during sex. They are common and often have more than one cause: blood vessels, nerves, hormones, medicines, mood and relationships. Erection problems can be an early warning of heart disease.",
    student:
      "Erectile dysfunction (ED) is the commonest male presentation. Organic causes (vascular, neurogenic, endocrine, drugs) usually have a gradual onset with loss of nocturnal and morning erections; psychogenic causes have a sudden, situational onset with preserved morning erections. Assess cardiovascular risk (blood pressure, lipids, glucose or HbA1c), check morning testosterone, and review medicines (thiazides, beta-blockers, selective serotonin reuptake inhibitors, antipsychotics, antiandrogens). First-line treatment is lifestyle change and a phosphodiesterase-5 (PDE5) inhibitor such as sildenafil or tadalafil, contraindicated with nitrates. In women, assess desire, arousal, orgasm and pain, including genitourinary syndrome of the menopause. Psychosexual therapy helps across all types.",
    advanced:
      "The organic versus psychogenic split is a useful start but most dysfunction is mixed: an organic problem causes performance anxiety, which worsens it. Low desire is more often driven by mood, relationship and medicines than by hormones, and testosterone replacement only helps when deficiency is confirmed. Female sexual response is less linear than the classical desire, arousal, orgasm model, and responsive desire is normal.",
  },
  normal: {
    beginner: "Sex needs interest, a body that responds with blood flow and nerve signals, and a mind that feels safe and relaxed.",
    student:
      "Desire depends on testosterone, dopamine and context. Arousal is parasympathetic: nitric oxide from nerves and endothelium raises cyclic GMP, relaxing smooth muscle so the corpora cavernosa fill and compress their own venous outflow (erection) or the clitoris and vagina engorge and lubricate. Emission is sympathetic; ejaculation and orgasm involve somatic pelvic floor contraction.",
    advanced: "PDE5 breaks down cyclic GMP; inhibiting it amplifies the nitric oxide signal, which is why PDE5 inhibitors need sexual stimulation to work and why they add to the vasodilator effect of nitrates.",
  },
  keyPoints: [
    "Gradual onset with loss of morning erections suggests organic ED; sudden, situational onset with preserved morning erections suggests psychogenic.",
    "ED is a marker of cardiovascular risk: check blood pressure, lipids, HbA1c and smoking.",
    "Check morning testosterone; review medicines that impair sexual function.",
    "PDE5 inhibitors are first line for ED and must not be combined with nitrates.",
    "Priapism (a painful erection lasting hours) is a urological emergency.",
  ],
  mechanism: [
    {
      id: "response",
      kind: "trigger",
      label: "Sexual response needs desire, nerve signals, blood flow and smooth muscle relaxation",
      why: {
        beginner: "Interest, nerves and blood flow all have to work together.",
        student: "Desire (hormones, mood), parasympathetic nitric oxide release, cyclic GMP-mediated smooth muscle relaxation and inflow into erectile tissue, then sympathetic emission and somatic ejaculation.",
      },
      claims: ["MHP-SXD-010"],
    },
    {
      id: "vascular",
      kind: "process",
      label: "Endothelial dysfunction and atherosclerosis limit inflow (vascular)",
      from: [{ id: "response", verb: "fails when", type: "causes" }],
      predict: "Why might erectile dysfunction appear a few years before angina in the same man?",
      why: {
        beginner: "Furred or stiff blood vessels cannot let enough blood in.",
        student: "Smoking, diabetes, hypertension, dyslipidaemia and obesity reduce endothelial nitric oxide and narrow penile arteries; venous leak can follow loss of smooth muscle.",
      },
      claims: ["MHP-SXD-010"],
    },
    {
      id: "neuro",
      kind: "process",
      label: "Autonomic or pelvic nerve damage interrupts the signal (neurogenic)",
      from: [{ id: "response", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Damaged nerves cannot carry the message from the brain and spinal cord.",
        student: "Diabetic autonomic neuropathy, multiple sclerosis, spinal cord injury, cauda equina syndrome and pelvic surgery or radiotherapy (for example radical prostatectomy) interrupt the pathway. Retrograde ejaculation follows bladder neck surgery or alpha-blockers.",
      },
      claims: ["MHP-SXD-010"],
    },
    {
      id: "hormonal",
      kind: "process",
      label: "Low testosterone, raised prolactin or low oestrogen dampen the response (hormonal)",
      from: [{ id: "response", verb: "is dampened when", type: "causes" }],
      why: {
        beginner: "Low levels of sex hormones reduce interest and response.",
        student: "Hypogonadism reduces libido more than erections; hyperprolactinaemia suppresses gonadotrophins; low oestrogen after the menopause thins the vaginal epithelium and reduces lubrication, causing pain.",
      },
      claims: ["MHP-SXD-010"],
    },
    {
      id: "psych",
      kind: "process",
      label: "Anxiety, low mood, relationship strain and medicines inhibit arousal",
      from: [{ id: "response", verb: "is inhibited when", type: "causes" }],
      why: {
        beginner: "Worry, sadness, stress between partners and some medicines can switch the response off.",
        student: "Sympathetic overactivity in performance anxiety opposes erection; depression lowers desire; SSRIs delay orgasm; thiazides, beta-blockers, antipsychotics, antiandrogens, opioids and alcohol impair function. Past trauma matters.",
      },
      claims: ["MHP-SXD-010"],
    },
    {
      id: "gradual",
      kind: "symptom",
      label: "Gradual onset in all situations, no morning erections",
      from: [
        { id: "vascular", verb: "presents as", type: "causes" },
        { id: "neuro", verb: "presents as", type: "causes" },
      ],
      why: {
        beginner: "The problem creeps up and happens every time, even when alone or asleep.",
        student: "Organic ED is consistent across partners and masturbation, with loss of nocturnal and early morning erections; libido is usually preserved.",
      },
      claims: ["MHP-SXD-010"],
    },
    {
      id: "situational",
      kind: "symptom",
      label: "Sudden onset, situational, morning erections preserved",
      from: [{ id: "psych", verb: "presents as", type: "causes" }],
      why: {
        beginner: "It started suddenly and only happens in some situations.",
        student: "Psychogenic ED typically starts abruptly around a stressor, is partner or situation specific, and spares nocturnal erections. Mixed causes are common.",
      },
      uncertain: true,
      claims: ["MHP-SXD-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Low morning testosterone, raised HbA1c or lipids",
      from: [
        { id: "hormonal", verb: "is shown by", type: "reveals" },
        { id: "vascular", verb: "is suggested by", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests look for low hormone levels, diabetes and high cholesterol.",
        student: "Morning total testosterone, repeated if low with LH, FSH and prolactin; HbA1c or glucose and a lipid profile for cardiovascular risk; thyroid function if indicated.",
      },
      claims: ["MHP-SXD-020"],
    },
    {
      id: "cvd",
      kind: "complication",
      label: "Unrecognised cardiovascular disease; relationship and mental health harm",
      from: [{ id: "vascular", verb: "signals a risk of", type: "risk" }],
      why: "Penile arteries are small, so atherosclerosis can cause ED before coronary symptoms. Untreated dysfunction affects mood, self-esteem and relationships.",
      claims: ["MHP-SXD-010"],
    },
  ],
  mindMap: [
    { label: "Vascular", items: ["Atherosclerosis", "Diabetes", "Hypertension", "Smoking", "Venous leak", "Peyronie disease"] },
    { label: "Neurological", items: ["Diabetic neuropathy", "Multiple sclerosis", "Spinal cord injury", "Pelvic surgery or radiotherapy"] },
    { label: "Hormonal", items: ["Hypogonadism", "Hyperprolactinaemia", "Thyroid disease", "Menopause (genitourinary syndrome)"] },
    { label: "Medicines and substances", items: ["Thiazides", "Beta-blockers", "SSRIs", "Antipsychotics", "Antiandrogens", "Alcohol and recreational drugs"] },
    { label: "Psychological", items: ["Performance anxiety", "Depression", "Relationship difficulties", "Past sexual trauma"] },
    { label: "Red flags", items: ["Priapism", "Sudden loss with leg weakness or saddle numbness", "Penile curvature or plaque", "Chest pain on exertion", "Signs of pituitary tumour"] },
    { label: "Key tests", items: ["Blood pressure and cardiovascular risk", "HbA1c and lipids", "Morning testosterone", "LH, FSH, prolactin if low"] },
  ],
  presentation: {
    symptoms: [
      { text: "Gradual difficulty getting or keeping an erection, no morning erections", node: "gradual" },
      { text: "Sudden, situational difficulty with preserved morning erections", node: "situational", presents: ["feeling-anxious", "altered-mood"] },
      { text: "Low desire, fatigue, loss of body hair", node: "hormonal", presents: ["fatigue"] },
      { text: "Vaginal dryness and pain on intercourse after the menopause", node: "hormonal", presents: ["painful-sexual-intercourse", "menopause-perimenopause-presentation"] },
      { text: "Early, delayed, absent or dry ejaculation", node: "neuro" },
      { text: "Exertional chest pain or leg claudication", node: "cvd", presents: ["chest-pain", "limb-claudication"] },
    ],
    signs: [
      { text: "Raised blood pressure, high BMI, absent peripheral pulses", node: "vascular", presents: ["high-blood-pressure"] },
      { text: "Small testes, gynaecomastia, reduced secondary sexual hair", node: "hormonal", presents: ["gynaecomastia"] },
      { text: "Reduced perineal sensation, absent reflexes, peripheral neuropathy", node: "neuro", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Palpable penile plaque or curvature", node: "vascular" },
    ],
    labs: [
      { text: "Raised HbA1c, dyslipidaemia", node: "labs", claims: ["MHP-SXD-020"] },
      { text: "Low morning testosterone; raised prolactin", node: "labs", claims: ["MHP-SXD-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Sexual, medical, medication and psychosocial history; examination including blood pressure, pulses, genitals and secondary sexual characteristics",
        shows: {
          beginner: "Talking it through and a check-up point towards the cause.",
          student: "Separates organic from psychogenic patterns, identifies medicines and cardiovascular risk, and finds penile or testicular abnormalities.",
        },
        node: "gradual",
        claims: ["MHP-SXD-001", "MHP-SXD-020"],
      },
      { test: "HbA1c or fasting glucose, lipid profile and cardiovascular risk assessment", shows: "Undiagnosed diabetes and vascular risk factors.", node: "labs", claims: ["MHP-SXD-001"] },
    ],
    confirmatory: [
      { test: "Morning total testosterone, repeated if low, with LH, FSH and prolactin", shows: "Primary or secondary hypogonadism; hyperprolactinaemia suggesting a pituitary cause.", node: "labs", claims: ["MHP-SXD-001", "MHP-SXD-020"] },
    ],
    definitive: [
      { test: "Specialist assessment where indicated: penile Doppler ultrasound, pituitary MRI for raised prolactin, nocturnal erection testing", shows: "Vascular cause, pituitary lesion, or confirmation that the erectile mechanism is intact.", node: "vascular", claims: ["MHP-SXD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Priapism: urgent urology referral the same day; sudden dysfunction with leg weakness, saddle anaesthesia or bladder change: emergency assessment for cauda equina or cord compression", claims: ["MHP-SXD-001", "MHP-SXD-020"] },
    ],
    firstLine: [
      { action: "Address lifestyle and cardiovascular risk: stop smoking, weight loss, exercise, reduce alcohol, optimise diabetes and blood pressure control; review and where possible change implicated medicines", claims: ["MHP-SXD-001", "MHP-SXD-020"] },
      { action: "Erectile dysfunction: a PDE5 inhibitor (for example sildenafil or tadalafil) taken with sexual stimulation, unless taking nitrates or nicorandil or sexual activity is inadvisable", claims: ["MHP-SXD-001", "MHP-SXD-020"] },
      { action: "Psychosexual counselling or couples therapy for psychogenic, mixed or desire problems; vaginal oestrogen or lubricants for genitourinary syndrome of the menopause", claims: ["MHP-SXD-020"] },
    ],
    definitive: [
      { action: "Testosterone replacement only for confirmed hypogonadism; treat the cause of hyperprolactinaemia", claims: ["MHP-SXD-020"] },
      { action: "If PDE5 inhibitors fail: vacuum erection devices, intraurethral or intracavernosal alprostadil, or penile prosthesis via urology", claims: ["MHP-SXD-020"] },
    ],
    escalation: [
      { action: "Refer to urology for failed first-line treatment, Peyronie disease, priapism or after pelvic surgery; endocrinology for hypogonadism or raised prolactin; cardiology if symptoms suggest coronary disease", claims: ["MHP-SXD-001", "MHP-SXD-020"] },
    ],
  },
  reasoning: [
    { answer: "Desire, parasympathetic nitric oxide release, smooth muscle relaxation and inflow into erectile tissue, then sympathetic emission and somatic ejaculation." },
    { answer: "Vascular disease limits inflow, nerve damage interrupts signals, hormones fall, or anxiety, mood and medicines inhibit the response." },
    { answer: "Distress and relationship strain; ED can be the first sign of cardiovascular disease." },
    { answer: "Onset, consistency across situations, morning erections, desire, ejaculation, pain, medicines, mood, relationships and cardiovascular risk." },
    { answer: "Common: vascular (diabetes, hypertension, smoking), medicines, psychogenic, mixed. Less common: hypogonadism, neurological disease, Peyronie disease. Dangerous: underlying coronary disease, cauda equina, pituitary tumour." },
    { answer: "Priapism, sudden loss with neurological symptoms, exertional chest pain, signs of a pituitary mass." },
    { answer: "Treat reversible causes and cardiovascular risk, give a PDE5 inhibitor for ED unless on nitrates, add psychosexual therapy, and step up to devices or injections." },
    { answer: "Nitrate use, confirmed hypogonadism, failure of oral treatment, neurological red flags or cardiac symptoms change the plan." },
  ],
  twist: {
    change: "The same man also takes isosorbide mononitrate for angina diagnosed last month.",
    consequence: "PDE5 inhibitors are contraindicated with nitrates because both raise cyclic GMP-mediated vasodilatation and can cause profound hypotension. Discuss with cardiology and consider non-oral options such as a vacuum device.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a PDE5 inhibitor improves erections and why it needs sexual stimulation to work.",
      prompt: "What does nitric oxide do in cavernosal smooth muscle?",
      keyPoints: ["Stimulation releases nitric oxide from nerves and endothelium", "Nitric oxide raises cyclic GMP", "Cyclic GMP relaxes cavernosal smooth muscle", "PDE5 breaks down cyclic GMP", "Inhibitor amplifies but cannot start the signal"],
      model: "Sexual stimulation releases nitric oxide, which raises cyclic GMP in cavernosal smooth muscle, causing relaxation, arterial inflow and veno-occlusion. PDE5 breaks down cyclic GMP. A PDE5 inhibitor prolongs the signal but does not create it, so without stimulation there is little nitric oxide and no erection.",
      rule: "PDE5 inhibitors turn up the volume, not the switch.",
    },
    q2: {
      kind: "recognition",
      stem: "A 34-year-old man with sickle cell disease has had a painful erection for 5 hours that is not related to sexual arousal.",
      prompt: "What is this, and how urgent is it?",
      keyPoints: ["Prolonged painful erection", "Not related to arousal", "Sickle cell disease is a risk factor", "Ischaemic priapism", "Urological emergency"],
      model: "Ischaemic priapism: venous outflow is blocked and the corpora become hypoxic and acidotic, risking fibrosis and permanent ED. It needs same-day urological treatment, usually aspiration of the corpora and intracavernosal phenylephrine.",
      answerLabel: "Priapism",
      rule: "Erection over hours with pain: emergency.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 29-year-old man has had difficulty maintaining erections with his new partner for 2 months since losing his job. He wakes with normal erections and masturbation is unaffected.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Psychogenic erectile dysfunction", why: "Correct. Sudden, situational onset around a stressor with preserved morning erections." },
        { text: "Vascular erectile dysfunction", why: "Usually gradual and present in all situations, with loss of morning erections.", errorType: "discrimination" },
        { text: "Hypogonadism", why: "Mainly reduces desire, and morning erections are often reduced.", errorType: "discrimination" },
        { text: "Diabetic autonomic neuropathy", why: "Gives gradual, consistent dysfunction; no diabetes here.", errorType: "reading" },
        { text: "Peyronie disease", why: "Causes curvature and a palpable plaque, not situational dysfunction.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Preserved morning erections and situational onset point to a psychogenic cause; psychosexual support helps, and a PDE5 inhibitor can break the anxiety cycle.",
      rule: "Morning erections present: the plumbing works.",
    },
    q4: {
      kind: "investigation",
      stem: "A 50-year-old man has gradual erectile dysfunction. He has no known medical problems and takes no medicines.",
      lead: "Which tests are most useful first?",
      options: [
        { text: "HbA1c, lipids and morning testosterone with a cardiovascular risk assessment", why: "Correct. Look for diabetes, vascular risk and hypogonadism." },
        { text: "Penile Doppler ultrasound", why: "Specialist test, not first line.", errorType: "sequencing" },
        { text: "Pituitary MRI", why: "Only if prolactin is raised or other pituitary features are present.", errorType: "sequencing" },
        { text: "Prostate-specific antigen alone", why: "Does not explain ED and misses vascular risk.", errorType: "knowledge" },
        { text: "No tests: start a PDE5 inhibitor", why: "Misses the chance to find diabetes and cardiovascular risk.", errorType: "application" },
      ],
      correct: 0,
      explanation: "New ED is a cue to look for diabetes, dyslipidaemia and hypogonadism and to assess cardiovascular risk.",
      rule: "New ED: check sugar, lipids, testosterone, risk.",
    },
    q5: {
      kind: "management",
      stem: "A 62-year-old man with stable angina asks for sildenafil. He uses a glyceryl trinitrate spray several times a week.",
      lead: "What is the most appropriate response?",
      options: [
        { text: "Do not prescribe a PDE5 inhibitor while he uses nitrates; discuss alternatives and review his angina", why: "Correct. The combination can cause profound hypotension." },
        { text: "Prescribe sildenafil and advise avoiding nitrates on the same day", why: "Unsafe advice for someone who needs nitrates for angina.", errorType: "application" },
        { text: "Prescribe tadalafil instead", why: "All PDE5 inhibitors interact with nitrates.", errorType: "knowledge" },
        { text: "Start testosterone", why: "Not indicated without confirmed hypogonadism.", errorType: "knowledge" },
        { text: "Stop his nitrates", why: "Angina treatment should not be stopped to allow ED treatment.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Nitrates and PDE5 inhibitors both increase cyclic GMP-mediated vasodilatation; together they can cause dangerous hypotension.",
      rule: "Nitrates and PDE5: never together.",
      safetyCritical: true,
    },
  },
  levels: {
    "Sexual response needs desire, nerve signals, blood flow and smooth muscle relaxation": { beginner: "Interest, nerves and blood flow" },
    "Endothelial dysfunction and atherosclerosis limit inflow (vascular)": { beginner: "Blood vessels cannot fill" },
    "Autonomic or pelvic nerve damage interrupts the signal (neurogenic)": { beginner: "Nerves are damaged" },
    "Low testosterone, raised prolactin or low oestrogen dampen the response (hormonal)": { beginner: "Hormone levels are low" },
    "Anxiety, low mood, relationship strain and medicines inhibit arousal": { beginner: "Mind and medicines switch it off" },
    "Gradual onset in all situations, no morning erections": { beginner: "Slow onset, every time" },
    "Sudden onset, situational, morning erections preserved": { beginner: "Sudden, only sometimes" },
    "Low morning testosterone, raised HbA1c or lipids": { beginner: "Blood tests show the cause" },
    "Unrecognised cardiovascular disease; relationship and mental health harm": { beginner: "Heart disease may be hidden" },
  },
  enquiry: {
    opening: "Two men with the same arterial disease can have very different sexual function, and the gap is not explained by the arteries alone.",
    questions: [
      {
        question: "Does treating erectile dysfunction as a cardiovascular warning sign prevent heart attacks?",
        status: "unknown",
        answer: {
          beginner: "Erection problems often come before heart problems, but we do not yet know for sure whether acting on them early prevents heart attacks.",
          student: "ED is associated with later cardiovascular events independently of traditional risk factors, so it is used as a prompt for risk assessment. Whether systematic screening triggered by ED improves outcomes has not been clearly shown.",
          advanced: "The association may reflect shared endothelial dysfunction, and the 'artery size' explanation is plausible but not proven; trials testing an ED-triggered screening strategy against usual care are lacking.",
        },
        discriminate: "Does a structured cardiovascular work-up triggered by new ED reduce events compared with usual primary care?",
        limits: "Observational associations; risk factor treatment is already recommended on its own merits.",
        claims: ["MHP-SXD-010"],
      },
    ],
  },
  sources: [S.cksErectile, S.ukGuidance, S.textbook],
  claims: [
    { id: "MHP-SXD-010", text: "Physiology of desire, arousal, erection, emission and ejaculation including nitric oxide and cyclic GMP; vascular, neurogenic, hormonal, medication and psychological causes of male and female sexual dysfunction; features separating organic from psychogenic erectile dysfunction; erectile dysfunction as a marker of cardiovascular disease; mechanism of priapism; uncertainty about ED-triggered cardiovascular screening. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MHP-SXD-001", text: "CKS erectile dysfunction: a symptom, usually of mixed organic and psychogenic cause, and a marker of cardiovascular risk. Assess sexual, relationship, mental health and medical history and cardiac risk of sexual activity; examine cardiovascular risk factors, signs of testosterone deficiency, genitals and prostate as judged. Check HbA1c, lipid profile and fasting morning total testosterone in all men. Manage with information, lifestyle change, optimising underlying conditions and a PDE-5 inhibitor if appropriate, with follow-up at 6 to 8 weeks for dose change or switching. Emergency admission for priapism (painful erection over 4 hours); urology if lifelong, young, trauma, genital abnormality or no response to at least two PDE-5 inhibitors at maximum tolerated dose; endocrinology for suspected hypogonadism; cardiology for high or intermediate cardiac risk; psychosexual or mental health services for psychogenic or relationship causes.", source: "nice-cks-erectile-dysfunction", locator: "Summary", review: "unreviewed" },
    { id: "MHP-SXD-020", text: "History and examination; HbA1c, lipids and cardiovascular risk assessment; morning testosterone repeated with LH, FSH and prolactin; specialist tests such as penile Doppler and pituitary MRI; lifestyle and medicine review; PDE5 inhibitors first line and contraindicated with nitrates or nicorandil; psychosexual therapy; vaginal oestrogen or lubricants for genitourinary syndrome of the menopause; testosterone only for confirmed hypogonadism; vacuum devices, alprostadil and prostheses; same-day urology for priapism; emergency assessment for neurological red flags; specialist referral routes. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
