import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Autonomic neuropathy, centred on the diabetic form. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const autonomicNeuropathy: TopicPage = {
  slug: "autonomic-neuropathy",
  vignette: {
    text:
      "A 57-year-old woman who has had type 1 diabetes for 31 years feels light-headed every time she gets out of bed and has twice blacked out in the bathroom. She feels full after a few mouthfuls, sometimes vomits food eaten the day before, and has watery diarrhoea at night. Her glucose readings have become erratic. Lying, her blood pressure is 142/86 mmHg with a pulse of 98 beats per minute; after three minutes of standing it is 104/62 mmHg and her pulse is 100.",
    question: "Why does her pulse barely change when her blood pressure falls so far, and what links the dizziness to the vomiting?",
    reveal:
      "Autonomic neuropathy. Long-standing diabetes has damaged the small nerve fibres that run the automatic functions of the body. Without sympathetic vasoconstriction her blood pressure drops on standing, and without working vagal and sympathetic nerves to the heart the pulse cannot respond. The same nerve damage slows stomach emptying, which also makes glucose control unpredictable. Treatment is a medicines review, simple physical measures and symptom-directed drugs for each organ affected.",
  },
  summary: {
    beginner:
      "Some nerves work without us thinking: they keep blood pressure steady when we stand, move food through the gut, empty the bladder and control sweating. When these nerves are damaged, most often by long-standing diabetes, a person may feel faint on standing, feel sick and full after small meals, have bowel and bladder trouble and lose normal sexual function. Treatment eases each problem in turn and protects against falls.",
    student:
      "Autonomic neuropathy is damage to the peripheral autonomic nervous system (ANS). Diabetes is the commonest cause; others include amyloidosis, alcohol excess, Guillain-Barré syndrome, vitamin B12 deficiency, medicines and chemotherapy. Features: orthostatic hypotension (a sustained fall of at least 20 mmHg systolic or 10 mmHg diastolic within 3 minutes of standing) without a compensatory rise in pulse, resting tachycardia, gastroparesis, nocturnal diarrhoea or constipation, urinary retention with overflow, erectile dysfunction, abnormal sweating and loss of warning symptoms of hypoglycaemia. Diagnosis is clinical, supported by lying and standing blood pressure and tests of heart rate variability. Management: treat the cause, stop aggravating medicines, physical measures, then fludrocortisone or midodrine for orthostatic hypotension and organ-specific treatment.",
    advanced:
      "The simple picture of a symmetrical, length-dependent loss of small fibres explains why the long vagus fails early, but it does not explain everything. Supine hypertension often coexists with orthostatic hypotension, so treating one worsens the other. Symptoms correlate poorly with test results, gastric emptying correlates poorly with upper gut symptoms, and central disorders (multiple system atrophy, Parkinson disease) produce the same bedside picture through preganglionic or central failure and must be told apart.",
  },
  normal: {
    beginner:
      "When you stand, blood tends to pool in the legs. Sensors in the neck arteries notice the drop in pressure and, within a heartbeat or two, nerves tighten the blood vessels and speed the heart. Similar automatic nerves squeeze the stomach, empty the bladder and switch on sweating.",
    student:
      "Baroreceptors in the carotid sinus and aortic arch signal to the brainstem; on standing, sympathetic outflow rises (vasoconstriction through alpha-1 receptors, tachycardia through beta-1 receptors) and vagal tone falls. Parasympathetic fibres in the vagus drive gastric emptying; sacral parasympathetic fibres contract the detrusor and produce erection; sympathetic cholinergic fibres drive sweating.",
    advanced:
      "Autonomic efferents are two-neurone chains with thinly myelinated preganglionic and unmyelinated postganglionic fibres. Beat-to-beat heart rate variability is mostly vagal, which is why its loss is an early, measurable sign of autonomic damage.",
  },
  keyPoints: [
    "Orthostatic hypotension with no rise in pulse points to autonomic failure rather than volume depletion.",
    "Diabetes is the commonest cause; always review medicines first.",
    "Gastroparesis: early satiety, vomiting of old food and erratic glucose.",
    "Measure blood pressure lying and then standing for at least 3 minutes.",
    "Acute autonomic failure with limb weakness suggests Guillain-Barré syndrome and needs cardiac monitoring.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Long-standing diabetes or another cause of nerve damage",
      why: {
        beginner: "Years of high sugar, heavy drinking or abnormal proteins slowly injure fine nerves.",
        student: "Diabetes (duration and glycaemic control), amyloidosis, alcohol, vitamin B12 deficiency, Guillain-Barré syndrome, paraneoplastic and autoimmune ganglionopathy, chemotherapy.",
      },
      claims: ["PNS-AN-010"],
    },
    {
      id: "fibres",
      kind: "process",
      label: "Loss of small autonomic nerve fibres",
      from: [{ id: "cause", verb: "damages", type: "causes" }],
      why: {
        beginner: "The thinnest nerves, which carry automatic signals, are damaged first, and the longest ones suffer most.",
        student: "Thinly myelinated and unmyelinated fibres are lost in a length-dependent pattern; the vagus is long, so parasympathetic cardiac and gastric function fails early.",
      },
      claims: ["PNS-AN-010"],
    },
    {
      id: "baroreflex",
      kind: "process",
      label: "Failed vasoconstriction and heart rate response on standing",
      from: [{ id: "fibres", verb: "interrupts the baroreflex, causing", type: "causes" }],
      predict: "In dehydration the pulse rises as blood pressure falls on standing. What would you expect when the nerves to the heart and vessels are damaged?",
      why: {
        beginner: "The body notices the pressure drop but the message to tighten the vessels and speed the heart does not get through.",
        student: "Sympathetic efferent failure prevents the rise in peripheral resistance; cardiac denervation fixes the heart rate, often as a resting tachycardia from early vagal loss.",
      },
      claims: ["PNS-AN-010"],
    },
    {
      id: "oh",
      kind: "sign",
      label: "Orthostatic hypotension without a rise in pulse",
      from: [{ id: "baroreflex", verb: "is measured as", type: "reveals" }],
      why: {
        beginner: "Blood pressure falls on standing and the pulse stays the same.",
        student: "A sustained fall of at least 20 mmHg systolic or 10 mmHg diastolic within 3 minutes of standing, with a blunted heart rate response.",
      },
      claims: ["PNS-AN-010"],
    },
    {
      id: "dizzy",
      kind: "symptom",
      label: "Light-headedness, faints and falls on standing",
      from: [{ id: "oh", verb: "reduces brain blood flow, felt as", type: "causes" }],
      why: "Cerebral hypoperfusion; worse in the morning, after meals, in heat and after exertion. Some people describe an ache across the neck and shoulders (coat-hanger pain).",
      claims: ["PNS-AN-010"],
    },
    {
      id: "gut",
      kind: "symptom",
      label: "Gastroparesis, nocturnal diarrhoea or constipation",
      from: [{ id: "fibres", verb: "in the vagus and gut plexuses causes", type: "causes" }],
      why: {
        beginner: "The stomach empties slowly, so food sits there and causes fullness and vomiting. The bowel may move too slowly or too fast.",
        student: "Vagal denervation delays gastric emptying (early satiety, bloating, vomiting of undigested food, mismatched insulin and absorption). Disordered small bowel motility allows bacterial overgrowth and diarrhoea, typically at night.",
      },
      claims: ["PNS-AN-010"],
    },
    {
      id: "pelvic",
      kind: "symptom",
      label: "Bladder and sexual dysfunction, abnormal sweating",
      from: [{ id: "fibres", verb: "in pelvic and sudomotor nerves causes", type: "causes" }],
      why: "Reduced bladder sensation and detrusor contraction give incomplete emptying, overflow and recurrent infection. Erectile dysfunction is often the earliest symptom in men. Sweating is lost in the feet, sometimes with compensatory or gustatory sweating of the face and trunk.",
      claims: ["PNS-AN-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Reduced heart rate variability on autonomic testing",
      from: [{ id: "fibres", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A healthy heart speeds and slows with each breath. On a heart tracing this variation is lost.",
        student: "Loss of heart rate variation with deep breathing, on standing and during the Valsalva manoeuvre; abnormal blood pressure response on tilt testing.",
      },
      claims: ["PNS-AN-010"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Injury from falls, silent ischaemia, hypoglycaemia unawareness",
      from: [
        { id: "dizzy", verb: "leads to", type: "risk" },
        { id: "fibres", verb: "removes warning symptoms, risking", type: "risk" },
      ],
      why: "Syncope causes fractures and head injury. Cardiac denervation is associated with painless myocardial ischaemia, arrhythmia and higher mortality, and loss of adrenergic warning symptoms makes severe hypoglycaemia more likely.",
      claims: ["PNS-AN-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Diabetes", "Amyloidosis", "Alcohol excess", "Vitamin B12 deficiency", "Guillain-Barré syndrome", "Chemotherapy", "Paraneoplastic or autoimmune"] },
    { label: "Cardiovascular", items: ["Orthostatic hypotension", "Resting tachycardia", "Fixed heart rate", "Silent ischaemia"] },
    { label: "Gut", items: ["Gastroparesis", "Nocturnal diarrhoea", "Constipation"] },
    { label: "Urogenital and skin", items: ["Urinary retention with overflow", "Erectile dysfunction", "Dry feet", "Gustatory sweating"] },
    { label: "Mimics", items: ["Volume depletion", "Antihypertensives and other medicines", "Adrenal insufficiency", "Multiple system atrophy", "Parkinson disease"] },
  ],
  presentation: {
    symptoms: [
      { text: "Light-headedness or blackouts on standing, worse in the morning and after meals", node: "dizzy", presents: ["dizziness", "blackouts-and-faints", "falls"], claims: ["PNS-AN-010"] },
      { text: "Early satiety, bloating and vomiting of undigested food", node: "gut", presents: ["vomiting", "nausea"] },
      { text: "Diarrhoea at night, or constipation", node: "gut", presents: ["diarrhoea", "constipation-presentation"] },
      { text: "Poor urinary stream, incomplete emptying, overflow incontinence", node: "pelvic", presents: ["urinary-symptoms"] },
      { text: "Erectile dysfunction or reduced vaginal lubrication", node: "pelvic", presents: ["sexual-dysfunction"] },
      { text: "Sweating of the face while eating; dry, cracked feet", node: "pelvic" },
    ],
    signs: [
      { text: "Postural fall in blood pressure with little or no rise in pulse", node: "oh", presents: ["low-blood-pressure"], claims: ["PNS-AN-010"] },
      { text: "Resting tachycardia", node: "baroreflex", presents: ["palpitations"] },
      { text: "Palpable bladder after voiding", node: "pelvic" },
      { text: "Signs of a peripheral sensory neuropathy (glove and stocking loss, absent ankle reflexes)", node: "fibres", presents: ["altered-sensation-numbness-and-tingling"] },
    ],
    labs: [
      { text: "ECG: loss of normal variation in heart rate with breathing", node: "tests" },
      { text: "HbA1c, vitamin B12, renal function and serum protein electrophoresis to look for the cause", node: "cause" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Lying and standing blood pressure and pulse (measure after lying for several minutes, then at 1 and 3 minutes of standing)",
        shows: {
          beginner: "A fall in blood pressure on standing without the pulse speeding up.",
          student: "Orthostatic hypotension with a blunted heart rate response suggests neurogenic failure; a brisk tachycardia suggests volume depletion or medicines.",
        },
        node: "oh",
        claims: ["PNS-AN-020"],
      },
      { test: "Medicines review and blood tests: glucose and HbA1c, urea and electrolytes, full blood count, vitamin B12, thyroid function, morning cortisol if adrenal insufficiency is possible", shows: "Reversible causes and mimics of orthostatic hypotension, and the underlying cause of neuropathy.", node: "cause", claims: ["PNS-AN-020"] },
      { test: "12-lead ECG", shows: "Resting tachycardia, arrhythmia or evidence of silent ischaemia.", node: "tests", claims: ["PNS-AN-020"] },
    ],
    confirmatory: [
      { test: "Cardiovascular autonomic function tests (heart rate response to deep breathing, standing and Valsalva; blood pressure response to standing or tilt)", shows: "Reduced heart rate variability and failure of blood pressure control confirm autonomic dysfunction.", node: "tests", claims: ["PNS-AN-020"] },
      { test: "Post-void bladder scan", shows: "A large residual volume shows incomplete emptying.", node: "pelvic", claims: ["PNS-AN-020"] },
    ],
    definitive: [
      { test: "Gastric emptying study (scintigraphy) after upper gastrointestinal endoscopy has excluded obstruction", shows: "Delayed emptying of a labelled meal confirms gastroparesis.", node: "gut", claims: ["PNS-AN-020"] },
      { test: "Specialist tests when the cause is unclear (for example tissue biopsy for amyloid, autonomic laboratory testing, brain imaging for central causes)", shows: "The underlying cause when diabetes does not explain the picture.", node: "cause", claims: ["PNS-AN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "After a faint: lie the person flat with legs raised, check glucose, ECG and for injury", claims: ["PNS-AN-020"] },
      { action: "Acute autonomic failure with limb weakness (possible Guillain-Barré syndrome): admit for cardiac and respiratory monitoring", claims: ["PNS-AN-020"] },
    ],
    firstLine: [
      { action: "Review and reduce medicines that lower blood pressure (antihypertensives, diuretics, nitrates, alpha-blockers, tricyclic antidepressants)", claims: ["PNS-AN-001", "PNS-AN-020"] },
      { action: "Physical measures: rise in stages, adequate fluid and salt intake, smaller meals, avoid alcohol and heat, raise the head of the bed, compression garments, counter-pressure manoeuvres", claims: ["PNS-AN-020"] },
      { action: "Treat the cause: optimise glycaemic control, replace vitamin B12, stop alcohol", claims: ["PNS-AN-020"] },
    ],
    definitive: [
      { action: "Persistent symptomatic orthostatic hypotension: fludrocortisone or midodrine, watching for supine hypertension, oedema and hypokalaemia", claims: ["PNS-AN-020"] },
      { action: "Gastroparesis: a small-particle (mashed or pureed) diet and small, frequent meals; no antiemetic has strong evidence, but domperidone (strongest evidence), erythromycin or metoclopramide help some people, with attention to their cardiac and neurological cautions; consider an insulin pump in type 1 diabetes", claims: ["PNS-AN-001", "PNS-AN-020"] },
      { action: "Erectile dysfunction: a phosphodiesterase-5 inhibitor if not contraindicated. Bladder: timed voiding or intermittent self-catheterisation", claims: ["PNS-AN-001", "PNS-AN-020"] },
    ],
    escalation: [
      { action: "Refer to a specialist service for refractory syncope, intractable vomiting with weight loss (nutritional support, gastric electrical stimulation in selected cases), or features of a central cause", claims: ["PNS-AN-020"] },
    ],
  },
  reasoning: [
    { answer: "Autonomic nerves hold blood pressure steady on standing and drive the gut, bladder, sexual function and sweating." },
    { answer: "Diabetes or another cause destroys small autonomic fibres, the longest first." },
    { answer: "Blood pressure falls on standing without a pulse response, the stomach empties slowly, the bladder fails to empty and warning symptoms are lost." },
    { answer: "Postural dizziness and faints, early satiety and vomiting, nocturnal diarrhoea, urinary and sexual symptoms, usually with a sensory neuropathy." },
    { answer: "Volume depletion, medicines, adrenal insufficiency, cardiac syncope, multiple system atrophy and Parkinson disease." },
    { answer: "Syncope with injury, rapid onset with weakness (Guillain-Barré syndrome), chest symptoms without pain, and severe hypoglycaemia without warning." },
    { answer: "Remove aggravating medicines, use physical measures, treat the cause, then add drugs for the blood pressure and for each organ affected." },
    { answer: "Supine hypertension limits pressor drugs; a rapid course, weight loss or heart failure suggests amyloidosis or a paraneoplastic cause and needs a different work-up." },
  ],
  twist: {
    change: "The same symptoms develop over six months in a 66-year-old man without diabetes who has also lost weight, has carpal tunnel syndrome in both hands and has ankle swelling with heavy proteinuria.",
    consequence: "Diabetes cannot be blamed. Rapidly progressive autonomic failure with nephrotic-range proteinuria and carpal tunnel syndrome suggests amyloidosis, which needs serum and urine tests for a monoclonal protein and tissue diagnosis rather than symptomatic treatment alone.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why blood pressure falls on standing in autonomic neuropathy and why the pulse does not rise.",
      prompt: "Trace the baroreflex from sensor to effector.",
      keyPoints: ["Standing pools blood in the legs and lowers venous return", "Baroreceptors detect the fall", "Sympathetic efferents cannot constrict vessels", "Cardiac denervation prevents the rise in heart rate"],
      model: "On standing, venous return and stroke volume fall. Baroreceptors signal the fall, but damaged sympathetic efferent fibres cannot raise peripheral resistance, so pressure keeps falling. The vagal and sympathetic supply to the heart is also damaged, so heart rate stays fixed instead of rising.",
      rule: "Pressure falls, pulse does not answer: think nerves, not volume.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with type 2 diabetes for 20 years has unpredictable hypoglycaemia after meals, feels full quickly and vomits food eaten many hours earlier. Endoscopy is normal.",
      prompt: "What is the likely explanation?",
      keyPoints: ["Delayed gastric emptying", "Vagal autonomic neuropathy", "Mismatch between insulin action and food absorption", "Obstruction excluded by endoscopy"],
      model: "Diabetic gastroparesis from vagal autonomic neuropathy. Food leaves the stomach late, so mealtime insulin acts before glucose is absorbed.",
      answerLabel: "Diabetic gastroparesis",
      rule: "Old food in the vomit with a normal endoscopy: the stomach is not emptying.",
    },
    q3: {
      kind: "investigation",
      stem: "A 60-year-old woman with long-standing diabetes reports dizziness on standing. Her seated blood pressure in clinic is normal.",
      lead: "Which is the most appropriate next step?",
      options: [
        { text: "Measure blood pressure and pulse lying and then after standing for 3 minutes", why: "Correct. This is the bedside test that defines orthostatic hypotension and shows whether the pulse responds." },
        { text: "CT head", why: "Postural light-headedness is not a focal neurological presentation.", errorType: "application" },
        { text: "Gastric emptying study", why: "Tests the stomach, not the cause of postural dizziness.", errorType: "discrimination" },
        { text: "Start fludrocortisone", why: "Treatment comes after the diagnosis is shown and medicines are reviewed.", errorType: "sequencing" },
        { text: "Nerve conduction studies", why: "These test large fibres and are usually normal in pure autonomic damage.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "A single seated reading misses orthostatic hypotension. Lying and standing measurements with pulse are simple and diagnostic.",
      rule: "Postural symptoms need postural measurements.",
    },
    q4: {
      kind: "management",
      stem: "A 70-year-old man with diabetic autonomic neuropathy has symptomatic orthostatic hypotension. He takes doxazosin, amlodipine and bendroflumethiazide.",
      lead: "What is the best first action?",
      options: [
        { text: "Review and reduce the medicines that lower blood pressure", why: "Correct. Removing aggravating medicines comes before adding new ones." },
        { text: "Start midodrine", why: "A pressor is considered only after medicines review and physical measures.", errorType: "sequencing" },
        { text: "Advise fluid restriction", why: "Adequate fluid and salt help; restriction makes it worse.", errorType: "mechanism" },
        { text: "Add a beta-blocker for the tachycardia", why: "The tachycardia reflects vagal loss; a beta-blocker may worsen hypotension.", errorType: "application" },
        { text: "Advise bed rest", why: "Deconditioning worsens orthostatic intolerance.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Alpha-blockers, diuretics and vasodilators commonly unmask autonomic failure. Reduce them first, then add physical measures.",
      rule: "Stop the offenders before adding a drug.",
    },
    q5: {
      kind: "discrimination",
      stem: "Two patients have a 30 mmHg postural fall in systolic pressure. In one the pulse rises from 78 to 118 beats per minute; in the other it rises from 96 to 98.",
      lead: "What does the second pattern most suggest?",
      options: [
        { text: "Neurogenic orthostatic hypotension from autonomic failure", why: "Correct. A blunted heart rate response means the efferent reflex arc has failed." },
        { text: "Volume depletion", why: "An intact reflex produces a brisk tachycardia.", errorType: "discrimination" },
        { text: "Vasovagal syncope", why: "This is episodic with a trigger and bradycardia, not a fixed postural fall.", errorType: "discrimination" },
        { text: "Anxiety", why: "Does not cause a sustained postural fall in pressure.", errorType: "guessing" },
        { text: "Acute blood loss", why: "Causes a compensatory tachycardia.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "The pulse response separates a failed reflex from a working reflex facing low volume.",
      rule: "Fixed pulse with a postural drop: autonomic failure.",
    },
  },
  levels: {
    "Long-standing diabetes or another cause of nerve damage": { beginner: "Years of diabetes or another cause" },
    "Loss of small autonomic nerve fibres": { beginner: "The automatic nerves are damaged" },
    "Failed vasoconstriction and heart rate response on standing": { beginner: "Vessels and heart do not respond on standing" },
    "Orthostatic hypotension without a rise in pulse": { beginner: "Blood pressure drops on standing, pulse stays the same" },
    "Light-headedness, faints and falls on standing": { beginner: "Dizzy or fainting on standing" },
    "Gastroparesis, nocturnal diarrhoea or constipation": { beginner: "Slow stomach and upset bowels" },
    "Bladder and sexual dysfunction, abnormal sweating": { beginner: "Bladder, sex and sweating problems" },
    "Reduced heart rate variability on autonomic testing": { beginner: "The heart rate no longer varies with breathing" },
    "Injury from falls, silent ischaemia, hypoglycaemia unawareness": { beginner: "Falls, painless heart trouble, low sugars without warning" },
  },
  enquiry: {
    opening: "Many people whose blood pressure collapses on standing have high blood pressure when they lie down. One disease seems to push pressure in both directions.",
    questions: [
      {
        question: "Why does supine hypertension so often accompany orthostatic hypotension in autonomic failure?",
        status: "debated",
        answer: {
          beginner: "The nerves normally act like a thermostat for blood pressure. When they fail, pressure simply follows gravity and fluid: too low standing up, too high lying down.",
          student: "The baroreflex buffers pressure in both directions. Without it, pressure depends on posture and volume. Proposed contributors include loss of baroreflex restraint, denervation supersensitivity of vessels to circulating catecholamines, residual sympathetic tone and nocturnal fluid shifts, with pressor drugs adding to it.",
          advanced: "The relative weight of these mechanisms probably differs between central and peripheral autonomic failure, and it is not settled how far supine hypertension itself causes organ damage in this group or how aggressively it should be treated, given that lowering it worsens morning orthostatic hypotension.",
        },
        discriminate: "Ambulatory blood pressure monitoring with posture diaries shows whether high readings are confined to lying down and whether they follow pressor doses.",
        limits: "Evidence on outcomes of treating supine hypertension in autonomic failure is limited; practice relies on physical measures such as head-up sleeping and timing of medicines.",
        claims: ["PNS-AN-010"],
      },
    ],
  },
  sources: [S.ng17, S.ukGuidance, S.textbook],
  claims: [
    { id: "PNS-AN-010", text: "Organisation of the autonomic nervous system and the baroreflex; causes of autonomic neuropathy; length-dependent small fibre loss with early vagal involvement; definition and mechanism of neurogenic orthostatic hypotension; gastroparesis, enteropathy, bladder, sexual and sudomotor dysfunction; loss of heart rate variability; silent ischaemia and hypoglycaemia unawareness; supine hypertension; amyloidosis and central causes as differentials. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PNS-AN-001", text: "NICE NG17 (type 1 diabetes in adults): think of gut autonomic neuropathy with unexplained diarrhoea, particularly at night, and investigate bladder emptying problems for autonomic neuropathy unless another cause is found. Take care that antihypertensives do not worsen orthostatic hypotension, and treat specific manifestations such as abnormal sweating and postural hypotension; anaesthetists should be aware of cardiac autonomic neuropathy. Gastroparesis can only be diagnosed when glucose is not high at the time of testing; advise a small-particle-size (mashed or pureed) diet, consider insulin pump therapy, and explain that no antiemetic has strong evidence, though domperidone (strongest evidence, with cardiac risks), erythromycin or metoclopramide help some people.", source: "nice-ng17", locator: "Recommendations 1.14.14 to 1.14.22", review: "unreviewed" },
    { id: "PNS-AN-020", text: "Lying and standing blood pressure at 1 and 3 minutes; blood tests and ECG; autonomic function tests, bladder scan and gastric emptying study; medicines review and physical measures first; fludrocortisone or midodrine for persistent orthostatic hypotension; dietary measures and short-course prokinetics for gastroparesis; phosphodiesterase-5 inhibitors and intermittent self-catheterisation; monitoring in acute autonomic failure; specialist referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
