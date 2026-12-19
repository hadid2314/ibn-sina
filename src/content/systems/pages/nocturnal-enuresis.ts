import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Nocturnal enuresis: bedwetting in a child old enough to be expected to be dry at night. Built on the three-part
 * model (night-time urine production, bladder capacity and arousal from sleep), with the secondary causes that must
 * not be missed (urinary infection, constipation, diabetes, psychosocial stress and safeguarding). Teaching draft,
 * not clinically reviewed. Investigation and management points come from general UK teaching and have not yet been
 * checked against UK guidance.
 */
export const nocturnalEnuresis: TopicPage = {
  slug: "nocturnal-enuresis",
  vignette: {
    text:
      "An 8-year-old girl has started wetting the bed again most nights for the last three weeks, after being dry at night since she was four. She is drinking a lot, gets up to drink at night and her mother thinks she has lost weight. She seems more tired than usual and is not doing as well at school.",
    question: "What is the most important cause to exclude, and what test should be done today?",
    reveal:
      "This is secondary enuresis (wetting after a long dry period) with thirst, polyuria and weight loss, which points to new type 1 diabetes. Glucose in the urine pulls water with it (osmotic diuresis), so the bladder fills faster than usual overnight. She needs a capillary blood glucose and urine dipstick for glucose and ketones today; if the glucose is raised she must be referred the same day to the paediatric diabetes team, because diabetic ketoacidosis can develop quickly.",
  },
  summary: {
    beginner:
      "Bedwetting is common in young children and usually stops by itself. It happens when the body makes more urine at night than the bladder can hold and the child does not wake up when the bladder is full. It runs in families and is not the child's fault. Starting to wet again after being dry for a long time can be a sign of something else, such as an infection, constipation, diabetes or worry at home or school.",
    student:
      "Nocturnal enuresis is involuntary wetting during sleep, usually not treated as a problem under about 5 years. Primary enuresis means the child has never had a sustained dry period; secondary means wetting after at least 6 months dry. Three overlapping mechanisms: nocturnal polyuria (too little overnight rise in antidiuretic hormone (ADH, vasopressin)), reduced functional bladder capacity or overactivity, and failure to arouse to bladder signals. Assess daytime symptoms, fluid intake, bowel habit, sleep and snoring, family history, and psychosocial and safeguarding concerns; dipstick the urine. Treatment: reassurance and advice on regular daytime fluids and toileting, reward systems for agreed behaviours (not for dry nights), an enuresis alarm as first-line treatment for a motivated family, and desmopressin when rapid or short-term control is needed or an alarm is unsuitable.",
    advanced:
      "The groups respond differently: children with nocturnal polyuria and normal bladder capacity respond better to desmopressin, while those with small or overactive bladders do better with an alarm and bladder treatment. Children with enuresis sleep normally on studies but have a high arousal threshold to bladder distension, which may relate to brainstem (locus coeruleus) signalling; in some, chronic bladder signalling seems to fragment rather than deepen sleep. Constipation reduces bladder capacity by rectal pressure and treating it alone can resolve wetting.",
  },
  normal: {
    beginner: "At night the body makes less urine, the bladder stretches to hold it, and a full bladder either stays quiet or wakes the child up.",
    student:
      "Night-time dryness develops through early childhood as three things mature: a circadian rise in ADH that concentrates urine overnight, a bladder capacity that grows with age and stays relaxed during filling, and the ability to wake (or inhibit voiding) in response to bladder fullness.",
    advanced: "Bladder storage depends on sympathetic relaxation of the detrusor, a closed sphincter and cortical inhibition of the pontine micturition centre, which continues during sleep in continent children.",
  },
  keyPoints: [
    "Bedwetting is common, often familial and usually resolves; it is not the child's fault.",
    "Secondary enuresis (after 6 months dry) needs a search for a cause: infection, constipation, diabetes, stress or safeguarding.",
    "New thirst, weight loss and wetting: check glucose the same day.",
    "Ask about daytime symptoms and bowel habit; treat constipation first.",
    "Alarm first line for a motivated family; desmopressin for quick or short-term control.",
  ],
  mechanism: [
    {
      id: "dry",
      kind: "trigger",
      label: "Night dryness needs low urine output, a large calm bladder and arousal",
      why: {
        beginner: "Staying dry at night needs the body to make less urine, the bladder to hold it, and the child to wake if it gets full.",
        student: "A night-time rise in ADH reduces urine volume; bladder capacity and detrusor stability allow storage; arousal or central inhibition prevents voiding during sleep.",
      },
      claims: ["PDP-NOC-010"],
    },
    {
      id: "polyuria",
      kind: "process",
      label: "Too much urine overnight (low night ADH, late fluids)",
      from: [{ id: "dry", verb: "fails when", type: "causes" }],
      predict: "Why does desmopressin work well for some bedwetting children but not others?",
      why: {
        beginner: "Some children's bodies do not switch to making less urine at night, so the bladder overfills.",
        student: "A blunted nocturnal ADH rise or high evening fluid intake produces more urine than the bladder can hold.",
      },
      claims: ["PDP-NOC-010"],
    },
    {
      id: "bladder",
      kind: "process",
      label: "Small or overactive bladder (often with constipation)",
      from: [{ id: "dry", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Some bladders hold less or squeeze too early; a full bowel pressing on the bladder makes this worse.",
        student: "Reduced functional bladder capacity or detrusor overactivity, often with daytime urgency, frequency or wetting. A loaded rectum reduces bladder capacity and promotes overactivity.",
      },
      claims: ["PDP-NOC-010"],
    },
    {
      id: "arousal",
      kind: "process",
      label: "The child does not wake to a full bladder",
      from: [{ id: "dry", verb: "fails when", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The child sleeps through the signal that the bladder is full. This often runs in families.",
        student: "A high arousal threshold to bladder distension is common in enuretic children; a strong family history suggests a genetic contribution.",
      },
      claims: ["PDP-NOC-010"],
    },
    {
      id: "secondary",
      kind: "process",
      label: "A new cause appears (infection, diabetes, stress, sleep apnoea)",
      from: [{ id: "dry", verb: "is overwhelmed when", type: "causes" }],
      why: {
        beginner: "An illness or a big worry can make a child who was dry start wetting again.",
        student: "Urinary tract infection irritates the bladder; diabetes mellitus (and rarely diabetes insipidus) causes polyuria; obstructive sleep apnoea, emotional stress, bullying or abuse can all trigger secondary enuresis.",
      },
      claims: ["PDP-NOC-010"],
    },
    {
      id: "wet",
      kind: "symptom",
      label: "Wetting during sleep, with or without daytime symptoms",
      from: [
        { id: "polyuria", verb: "overfills the bladder, causing", type: "causes" },
        { id: "bladder", verb: "empties early, causing", type: "causes" },
        { id: "arousal", verb: "allows", type: "causes" },
      ],
      why: {
        beginner: "The bladder empties while the child is asleep.",
        student: "Large single wet patches early in the night suggest polyuria; several smaller wettings and daytime urgency suggest a bladder problem.",
      },
      claims: ["PDP-NOC-010"],
    },
    {
      id: "dipstick",
      kind: "lab",
      label: "Urine dipstick: glucose, leucocytes and nitrites",
      from: [{ id: "secondary", verb: "is uncovered by", type: "reveals" }],
      why: {
        beginner: "A quick urine test looks for sugar (diabetes) or infection.",
        student: "Glycosuria (with ketones) points to diabetes and needs a same-day capillary glucose; leucocytes and nitrites suggest infection and need culture. Primary enuresis without other symptoms usually has a normal dipstick.",
      },
      claims: ["PDP-NOC-010", "PDP-NOC-020"],
    },
    {
      id: "redflag",
      kind: "sign",
      label: "Thirst, weight loss, daytime wetting or neurological signs",
      from: [{ id: "secondary", verb: "is suggested by", type: "reveals" }],
      why: "Polydipsia and weight loss suggest diabetes; constant dribbling or abnormal lower limb neurology or spinal stigmata suggest a structural or neurological cause; signs of distress or abuse raise safeguarding concerns.",
      claims: ["PDP-NOC-010", "PDP-NOC-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Distress and low self-esteem, punishment, or a missed serious cause",
      from: [
        { id: "wet", verb: "can lead to", type: "risk" },
        { id: "secondary", verb: "if missed can lead to", type: "risk" },
      ],
      why: "Bedwetting can harm self-esteem, friendships and family relationships, and children are sometimes punished for it; a missed diabetes can present as diabetic ketoacidosis.",
      claims: ["PDP-NOC-010"],
    },
  ],
  mindMap: [
    { label: "Primary mechanisms", items: ["Nocturnal polyuria", "Small or overactive bladder", "High arousal threshold", "Family history"] },
    { label: "Secondary causes", items: ["Urinary tract infection", "Constipation", "Type 1 diabetes", "Diabetes insipidus (rare)", "Obstructive sleep apnoea", "Emotional stress", "Abuse or neglect"] },
    { label: "Structural and neurological", items: ["Spinal dysraphism", "Ectopic ureter (constant dribbling in girls)", "Posterior urethral valves (boys)"] },
    { label: "Red flags", items: ["Weight loss and thirst", "Constant daytime wetting", "Abnormal neurology or spine", "Signs of maltreatment", "Systemically unwell"] },
    { label: "Key tests", items: ["Urine dipstick", "Capillary glucose if glycosuria or thirst", "Urine culture if infection suspected", "Bladder diary"] },
    { label: "Treatment", items: ["Reassurance and education", "Daytime fluids and toileting", "Reward systems", "Enuresis alarm", "Desmopressin"] },
  ],
  presentation: {
    symptoms: [
      { text: "Wetting most nights, never dry for 6 months, otherwise well", node: "wet" },
      { text: "Daytime urgency, frequency or wetting", node: "bladder", presents: ["urinary-symptoms"] },
      { text: "Hard or infrequent stools, soiling", node: "bladder", presents: ["constipation-presentation"] },
      { text: "New thirst, drinking at night, weight loss, tiredness", node: "redflag", presents: ["polydipsia-thirst", "weight-loss"], claims: ["PDP-NOC-020"] },
      { text: "Loud snoring with pauses in breathing", node: "secondary", presents: ["snoring"] },
      { text: "New worries, bullying or changed behaviour", node: "secondary", presents: ["behavioural-difficulties-in-childhood"] },
    ],
    signs: [
      { text: "Palpable faecal loading in the abdomen", node: "bladder" },
      { text: "Spinal stigmata, abnormal leg reflexes or gait", node: "redflag", presents: ["abnormal-gait"] },
      { text: "Faltering growth or weight loss on the chart", node: "redflag", presents: ["faltering-growth-failure-to-thrive-presentation"] },
    ],
    labs: [
      { text: "Glycosuria with or without ketones", node: "dipstick", presents: ["abnormal-urinalysis"], claims: ["PDP-NOC-020"] },
      { text: "Leucocytes and nitrites", node: "dipstick" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of the wetting pattern, daytime symptoms, fluids, bowels, sleep, family history and psychosocial factors",
        shows: {
          beginner: "Whether the child has ever been dry, and whether anything else is going on.",
          student: "Primary or secondary; nights per week and times; daytime symptoms; fluid and caffeine intake; constipation; snoring; family history; stresses at home or school; any safeguarding concerns; how the family responds to wetting.",
        },
        node: "wet",
        claims: ["PDP-NOC-001"],
      },
      { test: "Urine dipstick, and urine culture if infection is suspected", shows: "Glycosuria points to diabetes; leucocytes and nitrites to infection.", node: "dipstick", claims: ["PDP-NOC-020"] },
    ],
    confirmatory: [
      { test: "Same-day capillary blood glucose if glycosuria, thirst or weight loss", shows: "A high glucose means likely diabetes and needs same-day paediatric referral.", node: "dipstick", claims: ["PDP-NOC-020"] },
      { test: "Bladder and fluid diary (frequency-volume chart) for a few days", shows: "Voided volumes and night-time output, separating polyuria from a small bladder.", node: "polyuria", claims: ["PDP-NOC-020"] },
    ],
    definitive: [
      { test: "Specialist assessment (renal tract ultrasound, flow studies, spinal imaging) only for daytime symptoms, red flags or failed treatment", shows: "Structural, obstructive or neurological causes.", node: "redflag", claims: ["PDP-NOC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Red flags (glycosuria, weight loss and thirst, neurological signs, systemically unwell): same-day assessment; safeguarding concerns: follow local child protection procedures", claims: ["PDP-NOC-020"] },
    ],
    firstLine: [
      { action: "Explain that bedwetting is common and not the child's fault; advise against punishment; regular daytime drinks, avoid caffeinated drinks, toilet before bed and easy access to a toilet at night", claims: ["PDP-NOC-001"] },
      { action: "Treat constipation or urinary infection first if present", claims: ["PDP-NOC-001"] },
      { action: "Reward systems for agreed behaviours such as drinking well and using the toilet before bed, not for dry nights", claims: ["PDP-NOC-001"] },
    ],
    definitive: [
      { action: "Enuresis alarm as first-line treatment for a motivated family, continued until a sustained run of dry nights, with regular review", claims: ["PDP-NOC-001"] },
      { action: "Desmopressin at bedtime when rapid or short-term control is needed (for example sleepovers) or an alarm is unsuitable; restrict fluids around the dose because of the risk of water retention and hyponatraemia", claims: ["PDP-NOC-001", "PDP-NOC-020"] },
    ],
    escalation: [
      { action: "Refer to a specialist enuresis or paediatric continence service if first-line treatments fail or daytime symptoms suggest bladder dysfunction", claims: ["PDP-NOC-001"] },
    ],
  },
  reasoning: [
    { answer: "Night dryness needs a night-time rise in ADH, an adequate stable bladder and arousal or inhibition in response to fullness." },
    { answer: "Excess night urine, a small or overactive bladder, or failure to wake, alone or together; or a new cause such as infection, diabetes or stress." },
    { answer: "Wetting during sleep, with distress and family strain; a missed cause such as diabetes can become dangerous." },
    { answer: "Wetting during sleep in a child over about 5; daytime symptoms, thirst, bowel habit and psychosocial history point to the cause." },
    { answer: "Most likely: primary monosymptomatic enuresis with a family history. Also constipation, urinary infection, bladder overactivity, stress. Dangerous: new diabetes, abuse, neurological or structural disease." },
    { answer: "Secondary onset with thirst or weight loss, constant daytime wetting, abnormal neurology or spine, systemic illness, or signs of maltreatment." },
    { answer: "Exclude secondary causes, reassure and support the family, then alarm or desmopressin according to goals and the pattern of wetting." },
    { answer: "Glycosuria means same-day diabetes referral; constipation is treated first; daytime symptoms or treatment failure lead to specialist referral." },
  ],
  twist: {
    change: "A 7-year-old boy has wet the bed most nights all his life. His father wet the bed until he was 10. He has no daytime symptoms, normal bowels and a normal dipstick, and he is upset because he cannot go on a school trip.",
    consequence: "Primary monosymptomatic enuresis: reassure, give fluid and toileting advice, and offer an alarm for long-term treatment, with desmopressin to cover the trip.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a lack of the normal night-time rise in antidiuretic hormone can cause bedwetting, and why desmopressin helps some children.",
      prompt: "What does ADH do in the collecting duct, and what happens to urine volume without it?",
      keyPoints: ["ADH normally rises at night", "It inserts aquaporin-2 channels in collecting ducts", "Water is reabsorbed and urine concentrated", "Without it, night urine volume exceeds bladder capacity", "Desmopressin replaces the effect, reducing night urine"],
      model: "ADH normally rises at night and inserts aquaporin-2 water channels into collecting duct cells, so water is reabsorbed and a small volume of concentrated urine is produced. If the rise is blunted, night-time urine volume exceeds what the bladder can hold and, if the child does not wake, the bladder empties. Desmopressin, a synthetic analogue, restores the effect, so it works best in children whose main problem is nocturnal polyuria.",
      rule: "Too much night urine: desmopressin; too small a bladder or deep sleep: alarm.",
    },
    q2: {
      kind: "recognition",
      stem: "A 9-year-old boy who was dry at night from age 4 has wet the bed every night for two weeks. He is always thirsty and has lost 2 kg. Urine dipstick shows glucose 3+ and ketones 2+.",
      prompt: "What is the most dangerous likely cause, and what should happen now?",
      keyPoints: ["Secondary enuresis", "Polydipsia and weight loss", "Glycosuria and ketonuria", "New type 1 diabetes", "Same-day referral to the paediatric team"],
      model: "New-onset type 1 diabetes with ketosis. Check capillary glucose and refer the same day to the paediatric diabetes team, because he is at risk of diabetic ketoacidosis.",
      answerLabel: "Type 1 diabetes",
      rule: "Wet again, thirsty and thinner: check the sugar today.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 6-year-old girl wets the bed several times a night and also has daytime urgency and damp pants. She opens her bowels every 4 days with hard stools. Dipstick is normal.",
      lead: "Which is the most likely main contributor to her wetting?",
      options: [
        { text: "Constipation reducing bladder capacity", why: "Correct. A loaded rectum compresses the bladder and promotes overactivity; treat it first." },
        { text: "Nocturnal polyuria", why: "Polyuria gives large single wettings without daytime symptoms.", errorType: "discrimination" },
        { text: "Type 1 diabetes", why: "The dipstick is normal and there is no thirst or weight loss.", errorType: "reading" },
        { text: "Urinary tract infection", why: "The dipstick shows no leucocytes or nitrites.", errorType: "reading" },
        { text: "Deliberate wetting from behavioural problems", why: "Wetting is involuntary; blaming the child is harmful and wrong.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Daytime symptoms with constipation point to a bladder-bowel problem; treating constipation often resolves the wetting.",
      rule: "Wet and constipated: treat the bowel first.",
    },
    q4: {
      kind: "investigation",
      stem: "A 7-year-old boy has never been dry at night. He has no daytime symptoms, normal growth and no concerns at home or school.",
      lead: "Which investigation should be done?",
      options: [
        { text: "Urine dipstick", why: "Correct. A simple screen for glucose and infection; nothing more is usually needed." },
        { text: "Renal tract ultrasound", why: "Not needed without daytime symptoms or red flags.", errorType: "threshold" },
        { text: "Urodynamic studies", why: "A specialist test for complex or resistant cases.", errorType: "sequencing" },
        { text: "MRI of the spine", why: "Only with neurological signs or spinal stigmata.", errorType: "threshold" },
        { text: "Serum ADH level", why: "Not a clinical test for enuresis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Primary monosymptomatic enuresis needs a careful history and a dipstick; imaging is for red flags.",
      rule: "Simple bedwetting: history and dipstick.",
    },
    q5: {
      kind: "management",
      stem: "An 8-year-old girl with primary bedwetting most nights is keen to be dry, and her parents are happy to help at night. Dipstick and examination are normal. Advice on fluids and toileting has not helped.",
      lead: "What is the most appropriate next treatment?",
      options: [
        { text: "Enuresis alarm", why: "Correct. First-line for a motivated child and family, with good long-term results." },
        { text: "Restrict all fluids after school", why: "Daytime and evening fluids should be regular; severe restriction does not help.", errorType: "application" },
        { text: "Oxybutynin alone", why: "Antimuscarinics are not used alone for monosymptomatic enuresis.", errorType: "knowledge" },
        { text: "Reward chart for dry nights", why: "Rewards should be for agreed behaviours, not dry nights, which the child cannot control.", errorType: "mechanism" },
        { text: "Wait until she is 12", why: "She is distressed and motivated; treatment is appropriate now.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "An alarm conditions waking to bladder fullness and is first-line when the family is motivated; desmopressin suits short-term or rapid control.",
      rule: "Motivated family: alarm first.",
      safetyCritical: false,
    },
  },
  levels: {
    "Night dryness needs low urine output, a large calm bladder and arousal": { beginner: "Staying dry needs three things to work" },
    "Too much urine overnight (low night ADH, late fluids)": { beginner: "Too much urine at night" },
    "Small or overactive bladder (often with constipation)": { beginner: "A bladder that holds too little" },
    "The child does not wake to a full bladder": { beginner: "Sleeping through the signal" },
    "A new cause appears (infection, diabetes, stress, sleep apnoea)": { beginner: "Something new causes wetting" },
    "Wetting during sleep, with or without daytime symptoms": { beginner: "Wetting the bed" },
    "Urine dipstick: glucose, leucocytes and nitrites": { beginner: "A urine test for sugar or infection" },
    "Thirst, weight loss, daytime wetting or neurological signs": { beginner: "Warning signs" },
    "Distress and low self-esteem, punishment, or a missed serious cause": { beginner: "Upset, or a missed illness" },
  },
  enquiry: {
    opening: "Children who wet the bed are often described as deep sleepers, yet sleep studies do not show that they simply sleep more deeply than other children.",
    questions: [
      {
        question: "Why do some children fail to wake when their bladder is full?",
        status: "emerging",
        answer: {
          beginner: "Their brain does not seem to notice the full-bladder signal at night, but the reason is still being worked out.",
          student: "A high arousal threshold to bladder distension is well described, and a strong family tendency suggests genetic factors. Brainstem centres that link bladder signals to waking, such as the locus coeruleus, are thought to be involved.",
          advanced: "Some studies find more fragmented sleep, not deeper sleep, in children with enuresis, possibly because repeated bladder signals raise the arousal threshold over time. Links with sleep-disordered breathing add a further pathway.",
        },
        discriminate: "Would treating sleep-disordered breathing, or reducing bladder overactivity, lower the arousal threshold measured in sleep studies?",
        limits: "Sleep studies are small, done in unfamiliar settings, and define arousal in different ways.",
        claims: ["PDP-NOC-010"],
      },
    ],
  },
  sources: [S.cksEnuresis, S.ukGuidance, S.textbook],
  claims: [
    { id: "PDP-NOC-010", text: "Development of night-time continence; the three-part model of nocturnal polyuria, reduced bladder capacity or overactivity and impaired arousal; ADH action and nocturnal rise; primary and secondary enuresis; secondary causes including urinary infection, constipation, diabetes, sleep apnoea, stress and maltreatment; psychological effects; and research on arousal in enuresis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PDP-NOC-001", text: "Bedwetting is classed as primary without daytime symptoms, primary with daytime symptoms, or secondary (wet again after more than 6 months dry, usually with a cause such as diabetes, UTI, constipation or psychological or family problems). Risk factors: family history, male sex (2:1), delayed bladder control, obesity, ADHD, autism and emotional disorders. Under 5: reassure. From 5 with infrequent wetting (under twice a week): reassurance and a wait-and-see option. Treatment: enuresis alarm with positive rewards first line, or desmopressin; specialist review if initial courses fail. Primary bedwetting with daytime symptoms: refer to secondary care or an enuresis clinic. Secondary bedwetting: manage the cause, or refer if it cannot be managed or found.", source: "nice-cks-bedwetting-enuresis", locator: "Summary", review: "unreviewed" },
    { id: "PDP-NOC-020", text: "Urine dipstick and culture when indicated; same-day capillary glucose and referral for suspected diabetes; bladder diary; specialist imaging only for red flags or treatment failure; fluid restriction around desmopressin because of hyponatraemia risk; constipation and UTI treated first. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
