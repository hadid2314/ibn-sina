import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Vasa praevia. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass. Screening, timing of corticosteroids, admission and
 * planned caesarean are not yet checked against NICE, RCOG or other UK guidance.
 */
export const vasaPraevia: TopicPage = {
  slug: "vasa-praevia",
  vignette: {
    text:
      "A 33-year-old woman who conceived by in vitro fertilisation is in early labour at 38 weeks. Her placenta was noted to be low at 20 weeks but clear of the cervix on a later scan. The midwife ruptures her membranes; the fluid is immediately bloodstained with a small fresh bleed. The woman has no pain between contractions, her pulse is 84 per minute and her blood pressure is normal, but within two minutes the fetal heart rate falls to 60 per minute and stays there.",
    question: "The mother has lost little blood and is well. Whose blood is it, and why is the baby in such danger?",
    reveal:
      "Vasa praevia. Some of the baby's own blood vessels were running through the membranes across the opening of the cervix, without the protection of the cord or placenta. Rupturing the membranes tore one of them. The blood is the baby's, and a baby has so little blood that a small loss is life-threatening. The only treatment is immediate caesarean birth with a neonatal team ready to give blood.",
  },
  summary: {
    beginner:
      "The baby's blood vessels normally travel safely inside the umbilical cord and the placenta. In vasa praevia some of them run bare through the thin bag of membranes, right across the neck of the womb. When the waters break these vessels can tear. The blood lost is the baby's, not the mother's, so the baby can become very ill within minutes although the mother feels fine.",
    student:
      "Vasa praevia: fetal vessels, unsupported by Wharton's jelly or placental tissue, run through the membranes over or close to the internal cervical os, below the presenting part. Type 1 follows a velamentous cord insertion; type 2 vessels connect a bilobed placenta or a succenturiate (accessory) lobe. Risk factors: low-lying placenta in the second trimester, in vitro fertilisation, multiple pregnancy, velamentous insertion, bilobed or succenturiate placenta. Classic triad: rupture of membranes, painless vaginal bleeding, and fetal bradycardia or a sinusoidal trace, with a well mother. Antenatal diagnosis is by transvaginal ultrasound with colour Doppler; diagnosed cases have planned caesarean before labour. An acute bleed needs immediate caesarean and neonatal resuscitation with blood.",
    advanced:
      "The fetoplacental blood volume at term is only a few hundred millilitres, so loss that would be trivial for the mother is exsanguinating for the fetus. Vessels may also be compressed by the presenting part without rupture, giving decelerations. The condition is thought to arise when a low placenta atrophies over the os and regrows towards the fundus, leaving its vessels behind, which fits its link with second-trimester low placenta. Outcome depends almost entirely on whether it was known before labour, which is the argument for targeted screening of women with risk factors; universal screening is not standard UK practice.",
  },
  normal: {
    beginner: "The cord joins the middle of the placenta. Inside the cord a jelly-like padding protects the baby's vessels from being squashed or torn, and the vessels fan out across the placenta itself.",
    student:
      "The umbilical cord normally inserts centrally or slightly off-centre into the placental disc. The two arteries and one vein are cushioned by Wharton's jelly up to the chorionic plate, where they branch over placental tissue. The membranes over the cervix contain no vessels, so membrane rupture is bloodless.",
    advanced: "Cord insertion site is set by the orientation of the embryo at implantation and by later remodelling of the placenta, which grows where perfusion is best and regresses elsewhere.",
  },
  keyPoints: [
    "Bleeding at membrane rupture plus sudden fetal bradycardia, mother well: vasa praevia.",
    "The blood is fetal. A small visible loss can exsanguinate the baby.",
    "Do not wait for tests of fetal blood: immediate caesarean and neonatal team with blood.",
    "Risk factors: velamentous cord insertion, bilobed or succenturiate placenta, low placenta at 20 weeks, IVF, multiple pregnancy.",
    "If found on scan before labour: planned caesarean before the membranes rupture.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Velamentous cord insertion, bilobed or succenturiate placenta, low placenta, IVF, twins",
      why: {
        beginner: "In these situations the cord or part of the placenta is attached in an unusual place, so vessels have to cross the membranes to reach it.",
        student: "Velamentous insertion: the cord inserts into the membranes and its vessels travel unprotected to the placental edge. An accessory lobe is joined to the main placenta by vessels crossing membranes. Both are commoner after assisted conception, in multiple pregnancy and with a low placenta in mid-pregnancy.",
      },
      claims: ["OB-VP-010"],
    },
    {
      id: "vessels",
      kind: "process",
      label: "Unprotected fetal vessels cross the membranes over the internal os",
      from: [{ id: "risk", verb: "can leave", type: "causes" }],
      why: {
        beginner: "Bare vessels carrying the baby's blood lie in the bag of waters, directly over the way out.",
        student: "No Wharton's jelly or placental tissue supports them, and they lie between the presenting part and the cervix.",
      },
      claims: ["OB-VP-010"],
    },
    {
      id: "scan",
      kind: "lab",
      label: "Transvaginal colour Doppler: vessels over the os with a fetal pulse rate",
      from: [{ id: "vessels", verb: "can be shown before labour by", type: "reveals" }],
      why: {
        beginner: "A scan with colour flow can show the vessels over the neck of the womb and that they beat at the baby's fast heart rate.",
        student: "Linear structures over the os with flow on colour Doppler and an arterial waveform at the fetal heart rate. Looked for in women with risk factors; findings in mid-pregnancy are rechecked in the third trimester because some resolve.",
      },
      claims: ["OB-VP-020"],
    },
    {
      id: "tear",
      kind: "process",
      label: "Membranes rupture and a fetal vessel tears",
      from: [{ id: "vessels", verb: "at spontaneous or artificial rupture of membranes leads to", type: "causes" }],
      predict: "The vessel is torn and a modest amount of blood appears. The mother's pulse and blood pressure do not change. What does that tell you about whose blood it is?",
      why: {
        beginner: "When the bag breaks, a vessel lying in it breaks too.",
        student: "Rupture may be spontaneous or caused by amniotomy. The vessels can also be compressed by the descending head without tearing.",
      },
      claims: ["OB-VP-010"],
    },
    {
      id: "bleed",
      kind: "symptom",
      label: "Painless fresh vaginal bleeding at membrane rupture",
      from: [{ id: "tear", verb: "causes", type: "causes" }],
      why: {
        beginner: "Fresh blood comes with the waters. There is no pain from it and the mother feels well.",
        student: "Usually a small to moderate loss, coinciding exactly with membrane rupture. The uterus is soft and the mother haemodynamically normal because the blood is not hers.",
      },
      claims: ["OB-VP-010"],
    },
    {
      id: "anaemia",
      kind: "process",
      label: "Rapid fetal blood loss and hypovolaemia",
      from: [{ id: "tear", verb: "drains the small fetal circulation, causing", type: "causes" }],
      why: {
        beginner: "A baby has very little blood, so even a cupful lost is a large share of it.",
        student: "The fetoplacental blood volume at term is only a few hundred millilitres. Loss of a fraction of this causes acute fetal hypovolaemia and anaemia within minutes.",
      },
      claims: ["OB-VP-010"],
    },
    {
      id: "ctg",
      kind: "sign",
      label: "Fetal bradycardia, decelerations or a sinusoidal trace",
      from: [{ id: "anaemia", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "The baby's heartbeat slows or takes on a smooth wave-like pattern, a sign of severe blood loss.",
        student: "Acute hypovolaemia and hypoxia cause prolonged decelerations or bradycardia; a sinusoidal pattern is a marker of severe fetal anaemia.",
      },
      claims: ["OB-VP-010"],
    },
    {
      id: "death",
      kind: "complication",
      label: "Fetal exsanguination: death or hypoxic brain injury",
      from: [{ id: "anaemia", verb: "within minutes leads to", type: "risk" }],
      why: {
        beginner: "Without very fast delivery and a blood transfusion the baby may die or suffer brain damage.",
        student: "Mortality is high when vasa praevia is first recognised at vessel rupture and low when it is diagnosed antenatally and delivered electively. Survivors of an acute bleed may have hypoxic-ischaemic encephalopathy. Maternal risk is that of emergency caesarean.",
      },
      claims: ["OB-VP-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Type 1: velamentous cord insertion", "Type 2: vessels to a bilobed or succenturiate lobe"] },
    { label: "Risk factors", items: ["Low placenta in second trimester", "In vitro fertilisation", "Multiple pregnancy", "Velamentous insertion", "Bilobed or succenturiate placenta"] },
    { label: "Classic triad", items: ["Rupture of membranes", "Painless vaginal bleeding", "Fetal bradycardia"] },
    { label: "Compared with other causes", items: ["Praevia: maternal blood, baby well at first", "Abruption: pain, woody uterus", "Vasa praevia: mother well, baby collapses"] },
    { label: "Known before labour", items: ["Confirm in third trimester", "Antenatal corticosteroids", "Consider admission", "Planned caesarean before labour"] },
    { label: "Acute bleed", items: ["Emergency caesarean", "Neonatal team", "Emergency blood for the baby"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painless fresh bleeding at the moment the membranes rupture", node: "bleed", presents: ["bleeding-antepartum"], claims: ["OB-VP-010"] },
      { text: "No symptoms: found on a scan in a woman with risk factors", node: "scan" },
      { text: "Mother feels well", node: "bleed" },
    ],
    signs: [
      { text: "Fetal bradycardia, prolonged decelerations or sinusoidal trace soon after the bleed", node: "ctg", presents: ["complicated-labour"] },
      { text: "Normal maternal pulse and blood pressure, soft non-tender uterus", node: "bleed" },
      { text: "Rarely, pulsating vessels felt through the membranes on vaginal examination before rupture", node: "vessels" },
      { text: "Pale, shocked newborn at delivery", node: "death", presents: ["pallor-of-the-skin-and-conjunctiva"] },
    ],
    labs: [
      { text: "Colour Doppler: vessels crossing the internal os at fetal heart rate", node: "scan", claims: ["OB-VP-020"] },
      { text: "Low haemoglobin in the newborn", node: "anaemia" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Cardiotocography (CTG) and maternal observations in any bleed at membrane rupture",
        shows: {
          beginner: "A well mother with a baby whose heartbeat has suddenly slowed points to the baby's blood being lost.",
          student: "The mismatch between maternal stability and acute fetal compromise is the diagnostic clue. The diagnosis is clinical and delivery is not delayed for confirmation.",
        },
        node: "ctg",
        claims: ["OB-VP-020"],
      },
    ],
    confirmatory: [
      { test: "Transvaginal ultrasound with colour Doppler in women with risk factors, repeated in the third trimester if positive", shows: "Fetal vessels over or near the internal os, and whether they persist as the lower segment forms.", node: "scan", claims: ["OB-VP-020"] },
      { test: "Bedside tests that distinguish fetal from maternal haemoglobin in vaginal blood", shows: "Fetal blood. They exist, but are rarely practical and must never delay delivery when the trace is abnormal.", node: "bleed", claims: ["OB-VP-020"] },
    ],
    definitive: [
      { test: "Examination of the placenta, cord and membranes after birth", shows: "A velamentous insertion or accessory lobe with a torn vessel in the membranes confirms the diagnosis.", node: "vessels", claims: ["OB-VP-010"] },
      { test: "Newborn haemoglobin and blood gas", shows: "The degree of anaemia and acidosis, guiding transfusion and neonatal care.", node: "anaemia", claims: ["OB-VP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Bleeding at membrane rupture with an abnormal fetal heart rate: emergency call, immediate (category 1) caesarean section; do not wait for tests", claims: ["OB-VP-001", "OB-VP-020"] },
      { action: "Neonatal team present at birth with emergency uncrossmatched blood ready for immediate transfusion of the baby", claims: ["OB-VP-020"] },
    ],
    firstLine: [
      { action: "Vasa praevia found on scan: confirm in the third trimester; counsel the woman to come in at once with any bleeding, fluid loss or contractions", claims: ["OB-VP-020"] },
      { action: "Antenatal corticosteroids in the early third trimester in anticipation of preterm birth; consider hospital admission from then, individualised to her risk of early labour", claims: ["OB-VP-020"] },
    ],
    definitive: [
      { action: "Planned caesarean section before labour and before the membranes rupture, usually taught as around 34 to 36 weeks", claims: ["OB-VP-001", "OB-VP-020"] },
      { action: "Never perform artificial rupture of membranes when vasa praevia is known or suspected", claims: ["OB-VP-001", "OB-VP-020"] },
    ],
    escalation: [
      { action: "Preterm rupture of membranes, labour or bleeding in a woman with known vasa praevia: emergency caesarean", claims: ["OB-VP-020"] },
      { action: "After an acute event: neonatal intensive care for the baby, anti-D if the mother is RhD negative, and a debrief for the family", claims: ["OB-VP-020"] },
    ],
  },
  reasoning: [
    { answer: "Fetal vessels run inside the cord, cushioned by Wharton's jelly, and branch over the placenta; the membranes over the cervix are avascular." },
    { answer: "Fetal vessels run unprotected through the membranes across the internal os because of a velamentous cord insertion or an accessory placental lobe." },
    { answer: "When the membranes rupture a vessel tears and the fetus bleeds from a circulation of only a few hundred millilitres; hypovolaemia and death can follow in minutes." },
    { answer: "Painless bleeding at membrane rupture with fetal bradycardia or a sinusoidal trace, in a mother who is haemodynamically normal; or a finding on Doppler scan." },
    { answer: "Placenta praevia (maternal bleeding, fetus affected late), placental abruption (pain, tense uterus), a heavy show, cord prolapse as another cause of bradycardia at membrane rupture." },
    { answer: "Any bleeding with membrane rupture accompanied by a fetal heart rate change. The absence of maternal compromise is not reassuring; it is the clue." },
    { answer: "The fetus cannot be transfused in the uterus in time, so the treatment is the fastest possible birth plus blood for the newborn; when known in advance, deliver before the membranes can rupture." },
    { answer: "An antenatal diagnosis changes everything: planned preterm caesarean replaces emergency rescue. Resolution on a third-trimester scan allows normal care." },
  ],
  twist: {
    change: "The same bleed at membrane rupture is followed by a normal fetal heart trace for the next thirty minutes, and the mother's pulse begins to rise.",
    consequence: "A well fetus and a mother who is becoming compromised points to maternal bleeding, such as a placental edge bleed or placenta praevia, rather than fetal vessel rupture. Resuscitate the mother and locate the placenta before any further vaginal examination.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a small vaginal bleed in vasa praevia can be fatal for the fetus while leaving the mother unaffected.",
      prompt: "Whose circulation is losing blood, and how big is it?",
      keyPoints: ["Vessels in the membranes are fetal", "They lack Wharton's jelly and tear at membrane rupture", "Fetoplacental blood volume is only a few hundred millilitres", "Maternal circulation loses nothing"],
      model: "The vessels crossing the os belong to the fetal circulation and have no supporting tissue, so they tear when the membranes rupture. The fetus and placenta together hold only a few hundred millilitres of blood, so a loss that looks small is a large fraction of the fetal volume and causes rapid hypovolaemia. The mother's own circulation is untouched, so her observations stay normal.",
      rule: "Small bleed, small patient.",
    },
    q2: {
      kind: "recognition",
      stem: "Immediately after artificial rupture of membranes there is fresh painless bleeding and the CTG becomes sinusoidal. The mother's observations are normal and her uterus is soft.",
      prompt: "What is the diagnosis and what should happen next?",
      keyPoints: ["Bleeding at membrane rupture", "Sinusoidal trace means fetal anaemia", "Mother well", "Immediate caesarean with neonatal team and blood"],
      model: "Ruptured vasa praevia. Deliver by immediate caesarean section with the neonatal team present and emergency blood ready for the baby.",
      answerLabel: "Vasa praevia",
      rule: "Membranes, blood, bradycardia: deliver now.",
    },
    q3: {
      kind: "management",
      stem: "A woman in labour at term has spontaneous rupture of membranes with fresh bleeding. The fetal heart rate is 70 per minute and not recovering. She is comfortable; pulse 80 per minute, blood pressure 118/72 mmHg.",
      lead: "What is the most appropriate action?",
      options: [
        { text: "Immediate caesarean section", why: "Correct. Suspected fetal haemorrhage; only birth and neonatal transfusion can save the baby." },
        { text: "Send vaginal blood for a test of fetal haemoglobin and await the result", why: "Minutes matter; testing must not delay delivery.", errorType: "sequencing" },
        { text: "Arrange a departmental ultrasound to locate the placenta", why: "Appropriate for a stable antepartum bleed, not for a fetal bradycardia.", errorType: "application" },
        { text: "Start an oxytocin infusion to speed labour", why: "Vaginal birth is too slow and contractions worsen fetal compromise.", errorType: "mechanism" },
        { text: "Reassure, as the mother is stable", why: "Maternal stability with fetal collapse is the hallmark of fetal bleeding.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "The combination of bleeding at membrane rupture and acute fetal compromise is treated as vasa praevia without waiting for proof.",
      rule: "Do not test, deliver.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "At a 20-week scan a woman who conceived by IVF has a low-lying placenta with a succenturiate lobe on the opposite uterine wall.",
      lead: "Which additional assessment is most relevant?",
      options: [
        { text: "Transvaginal ultrasound with colour Doppler of the internal os", why: "Correct. Vessels joining the lobes may cross the os; Doppler can show them." },
        { text: "Maternal oral glucose tolerance test", why: "Screens for diabetes; unrelated to the placental finding.", errorType: "knowledge" },
        { text: "Amniocentesis", why: "No indication from placental shape, and it carries risk.", errorType: "application" },
        { text: "Kleihauer test", why: "Measures fetal cells in maternal blood after a bleed; not a screening test.", errorType: "discrimination" },
        { text: "No further assessment until labour", why: "Loses the chance of antenatal diagnosis, on which survival depends.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Risk factors are the prompt to look for vasa praevia with colour Doppler and to recheck later in pregnancy.",
      rule: "Odd placenta or cord insertion: look over the os with Doppler.",
    },
    q5: {
      kind: "discrimination",
      stem: "Three women have bleeding in late pregnancy.",
      lead: "Which pattern best fits vasa praevia rather than placenta praevia or abruption?",
      options: [
        { text: "Painless bleed at membrane rupture, mother stable, sudden fetal bradycardia", why: "Correct. Fetal blood loss with an unaffected mother." },
        { text: "Painless recurrent bright red bleeds, soft uterus, transverse lie, normal CTG", why: "Placenta praevia: maternal blood, fetus well at first.", errorType: "discrimination" },
        { text: "Constant pain, woody uterus, maternal tachycardia, late decelerations", why: "Placental abruption.", errorType: "discrimination" },
        { text: "Bloodstained mucus with regular contractions and a normal CTG", why: "A show at the onset of labour.", errorType: "reading" },
        { text: "Bleeding after intercourse with a normal CTG and a friable cervix", why: "A local cervical cause such as ectropion.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Ask who is compromised. In vasa praevia it is the fetus alone, and at once.",
      rule: "Mother well, baby collapsing: fetal blood.",
    },
  },
  levels: {
    "Velamentous cord insertion, bilobed or succenturiate placenta, low placenta, IVF, twins": { beginner: "An unusually attached cord or a placenta in two parts" },
    "Unprotected fetal vessels cross the membranes over the internal os": { beginner: "The baby's bare blood vessels lie across the way out" },
    "Transvaginal colour Doppler: vessels over the os with a fetal pulse rate": { beginner: "A colour scan can show the vessels before labour" },
    "Membranes rupture and a fetal vessel tears": { beginner: "The waters break and a vessel tears" },
    "Painless fresh vaginal bleeding at membrane rupture": { beginner: "Fresh bleeding with the waters, no pain" },
    "Rapid fetal blood loss and hypovolaemia": { beginner: "The baby loses much of its blood" },
    "Fetal bradycardia, decelerations or a sinusoidal trace": { beginner: "The baby's heartbeat slows" },
    "Fetal exsanguination: death or hypoxic brain injury": { beginner: "The baby may die or be brain injured" },
  },
  enquiry: {
    opening: "Babies whose vasa praevia is known before labour nearly all survive; many of those found only when the vessel tears do not. Yet not every pregnant woman is scanned for it.",
    questions: [
      {
        question: "Should every pregnancy be screened for vasa praevia at the anomaly scan?",
        status: "debated",
        answer: {
          beginner: "It is argued both ways. Finding it early saves babies, but it is rare, and checking everyone would also worry and treat some women whose babies were never at risk.",
          student: "Antenatal diagnosis with planned caesarean greatly improves survival, and colour Doppler can detect most cases. Against universal screening: the condition is uncommon, the number of scans needed is large, some early findings resolve, and a positive result leads to admission, corticosteroids and planned preterm birth, which carry their own harms. Current UK practice is to look in women with risk factors, not everyone.",
          advanced: "The balance depends on true prevalence, the false-positive rate in routine hands, and how many cases targeted screening misses because they have no recorded risk factor. Routinely documenting the placental cord insertion at the anomaly scan is a proposed middle path. Good prospective data on the performance and harms of screening in an unselected population are limited, so the question is not settled.",
        },
        discriminate: "A large prospective cohort recording cord insertion and Doppler of the os in all women, with outcomes including false positives and iatrogenic preterm birth, would settle the balance.",
        limits: "Most survival figures come from retrospective series, which over-represent severe undiagnosed cases and may flatter antenatal diagnosis.",
        claims: ["OB-VP-010", "OB-VP-020"],
      },
    ],
  },
  sources: [S.rcogVasaPraevia, S.ukGuidance, S.textbook],
  claims: [
    { id: "OB-VP-010", text: "Normal cord insertion and Wharton's jelly; velamentous insertion and accessory placental lobes; types 1 and 2 vasa praevia and risk factors; vessel rupture at membrane rupture; small fetoplacental blood volume and rapid fetal hypovolaemia; bradycardia and sinusoidal trace; contrast with maternal bleeding in praevia and abruption; better survival with antenatal diagnosis; placental findings after birth. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OB-VP-001", text: "RCOG GTG 27b summary: vasa praevia means fetal vessels running through the free membranes, unprotected by placenta or cord, so they are likely to rupture in labour or at amniotomy, especially over or near the cervix (type I with a velamentous cord, type II joining a succenturiate or accessory lobe). Diagnosed in labour (pulsating vessels at the os, or dark-red bleeding with acute fetal compromise after membrane rupture), fetal mortality is at least 60% despite urgent caesarean; with antenatal ultrasound diagnosis and planned caesarean, survival over 95% is reported. Prevalence is about 1 in 1200 to 1 in 5000 pregnancies.", source: "rcog-gtg27b-vasa-praevia", locator: "Summary page", review: "unreviewed" },
    { id: "OB-VP-020", text: "Targeted (not universal) antenatal detection by transvaginal colour Doppler in women with risk factors, with third-trimester confirmation; antenatal corticosteroids and consideration of admission in the early third trimester; planned caesarean before labour at about 34 to 36 weeks; avoidance of amniotomy; immediate caesarean for bleeding with fetal compromise without waiting for tests of fetal haemoglobin; neonatal resuscitation with emergency blood. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
