import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Ovarian (adnexal) torsion. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 * Ovarian cysts have their own page.
 */
export const ovarianTorsion: TopicPage = {
  slug: "ovarian-torsion",
  vignette: {
    text:
      "A 24-year-old woman is woken by sudden, severe pain low on the right side of her abdomen that spreads to her loin and groin. She has vomited four times. She had two shorter episodes of the same pain last month that went away by themselves. Her last period was two weeks ago and a urine pregnancy test is negative. Her pulse is 108 beats per minute and her temperature is normal. The right iliac fossa is very tender with guarding, and a tender mass is felt beside the uterus.",
    question: "What could cause sudden one-sided pain with vomiting that has come and gone before, and why does it matter how fast she is treated?",
    reveal:
      "Ovarian torsion. An ovary, usually made heavy by a cyst, has twisted on the ligaments that carry its blood vessels. The veins are squeezed shut first, so the ovary swells; then the arterial supply fails and the ovary dies. Earlier episodes were partial twists that undid themselves. This is a surgical emergency: an ultrasound with Doppler supports the diagnosis but a normal result does not exclude it, and she needs urgent laparoscopy to untwist and save the ovary.",
  },
  summary: {
    beginner:
      "Ovarian torsion is when an ovary twists on the stalk that carries its blood supply. Blood cannot get out and then cannot get in, so the ovary swells, becomes very painful and can die within hours. It usually happens when a cyst has made the ovary heavier. It causes sudden, severe pain on one side of the lower tummy, often with vomiting. It needs an emergency keyhole operation to untwist the ovary.",
    student:
      "Ovarian torsion is rotation of the ovary, usually with the fallopian tube (adnexal torsion), around the infundibulopelvic and utero-ovarian ligaments. Most cases have a lead point: an ovarian cyst or benign tumour, classically larger than about 5 cm, such as a dermoid. Other risks are pregnancy, ovarian stimulation, and long ligaments in girls. Venous and lymphatic outflow obstruct first, then arterial inflow, causing ischaemia and necrosis. It presents with sudden, severe, unilateral pelvic pain with nausea and vomiting, sometimes after intermittent episodes. Do a pregnancy test and transvaginal ultrasound (TVUS) with Doppler; the diagnosis is confirmed at laparoscopy. Treat by urgent laparoscopic detorsion with ovarian conservation where possible.",
    advanced:
      "The ovary has a dual blood supply from the ovarian artery and the ovarian branch of the uterine artery, and the thick-walled arteries resist compression longer than the veins. This is why Doppler flow can be present in a twisted ovary and why a dusky, enlarged ovary often recovers after detorsion. Appearance at operation predicts viability poorly, so conservation is favoured in premenopausal women. Malignant and endometriotic masses twist less often because adhesions fix them.",
  },
  normal: {
    beginner:
      "Each ovary hangs beside the womb on two bands of tissue. Blood vessels run through these bands to feed the ovary. Normally the ovary can move a little but does not turn right round.",
    student:
      "The ovary is suspended by the infundibulopelvic (suspensory) ligament, which carries the ovarian vessels from the aorta and vena cava region, and the utero-ovarian ligament, which carries the anastomosis with the uterine artery. The mesovarium attaches it to the broad ligament.",
    advanced:
      "Venous drainage is low pressure through the pampiniform plexus to the ovarian vein, so it is the first to collapse when the pedicle is twisted.",
  },
  keyPoints: [
    "Sudden, severe, one-sided pelvic pain with vomiting in a woman or girl: think torsion.",
    "Usually an enlarged ovary acts as the lead point; a cyst over about 5 cm is the classic risk.",
    "Veins obstruct before arteries, so the ovary swells before it dies.",
    "Normal Doppler flow does not exclude torsion.",
    "Urgent laparoscopy: untwist and conserve the ovary.",
  ],
  mechanism: [
    {
      id: "lead",
      kind: "trigger",
      label: "Enlarged, mobile ovary: cyst, dermoid, pregnancy, stimulation",
      why: {
        beginner: "A cyst makes the ovary heavier, so it can swing round on its stalk.",
        student: "A mass acts as a fulcrum. Dermoid cysts are classic. Ovarian stimulation and early pregnancy (corpus luteum) enlarge the ovary. Girls can twist a normal ovary on long ligaments. The right side is affected more often, perhaps because the sigmoid colon limits movement on the left.",
      },
      claims: ["GYN-OT-010"],
    },
    {
      id: "twist",
      kind: "process",
      label: "Ovary and tube rotate on the vascular pedicle",
      from: [{ id: "lead", verb: "allows", type: "causes" }],
      why: {
        beginner: "The ovary turns over and winds up the band that carries its blood vessels.",
        student: "Rotation around the infundibulopelvic and utero-ovarian ligaments. Twisting can be partial or intermittent, which explains earlier self-limiting episodes.",
      },
      claims: ["GYN-OT-010"],
    },
    {
      id: "venous",
      kind: "process",
      label: "Venous and lymphatic outflow blocked: congestion and oedema",
      from: [{ id: "twist", verb: "first compresses thin-walled veins, causing", type: "causes" }],
      predict: "Veins have thin walls and low pressure; arteries have thick walls and high pressure. When the stalk twists, which is shut off first, and what happens to the ovary?",
      why: {
        beginner: "Blood can still get in but cannot get out, so the ovary swells up.",
        student: "Arterial inflow continues against obstructed outflow. The ovary becomes congested, oedematous and enlarged, and may bleed into itself.",
      },
      claims: ["GYN-OT-010"],
    },
    {
      id: "ischaemia",
      kind: "process",
      label: "Arterial inflow fails: ischaemia",
      from: [{ id: "venous", verb: "raises pressure until", type: "causes" }],
      why: {
        beginner: "The swelling and the twist finally stop blood getting in, and the ovary is starved of oxygen.",
        student: "Rising tissue pressure and further twisting occlude the arteries. The dual supply delays this, which gives a window for salvage.",
      },
      claims: ["GYN-OT-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Sudden severe unilateral pelvic pain with vomiting",
      from: [{ id: "twist", verb: "stretches the pedicle and", type: "causes" }, { id: "ischaemia", verb: "adds ischaemic pain, felt as", type: "causes" }],
      why: {
        beginner: "A twisted, swollen, starved ovary hurts suddenly and severely, and the body reacts by vomiting.",
        student: "Visceral pain from the stretched pedicle and ischaemic ovary, often colicky at first and radiating to loin, groin or thigh. Nausea and vomiting are a reflex response and are common from the onset.",
      },
      claims: ["GYN-OT-010"],
    },
    {
      id: "mass",
      kind: "sign",
      label: "Tender adnexal mass, later guarding and fever",
      from: [{ id: "venous", verb: "is felt as", type: "reveals" }],
      why: "The swollen ovary and its cyst are palpable and very tender. Peritonism and low-grade fever appear as the ovary infarcts.",
      claims: ["GYN-OT-010"],
    },
    {
      id: "doppler",
      kind: "lab",
      label: "Ultrasound: enlarged oedematous ovary, twisted pedicle, reduced flow",
      from: [{ id: "venous", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A scan shows a big, swollen ovary, often with a cyst, and may show little or no blood flowing in it.",
        student: "An enlarged ovary with peripherally displaced follicles, a mass, free fluid and a twisted pedicle (whirlpool sign). Doppler flow may be reduced or absent, but can be preserved in partial or intermittent torsion.",
      },
      claims: ["GYN-OT-020"],
    },
    {
      id: "necrosis",
      kind: "complication",
      label: "Infarction and loss of the ovary",
      from: [{ id: "ischaemia", verb: "if not relieved leads to", type: "risk" }],
      why: {
        beginner: "Without blood the ovary dies and has to be removed. Dead tissue can become infected.",
        student: "Haemorrhagic infarction and necrosis, with a risk of peritonitis and sepsis. Loss of one ovary rarely affects fertility if the other is healthy, but torsion can recur or affect the other side.",
      },
      claims: ["GYN-OT-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Ovarian cyst or benign tumour", "Dermoid cyst", "Pregnancy", "Ovarian stimulation", "Previous torsion", "Childhood (long ligaments)"] },
    { label: "Symptoms", items: ["Sudden unilateral pelvic pain", "Radiation to loin, groin or thigh", "Nausea and vomiting", "Previous similar episodes"] },
    { label: "Signs", items: ["Tachycardia", "Iliac fossa tenderness", "Tender adnexal mass", "Guarding", "Low-grade fever (late)"] },
    { label: "Differentials", items: ["Ectopic pregnancy", "Appendicitis", "Ruptured or haemorrhagic cyst", "Pelvic inflammatory disease", "Renal colic", "Degenerating fibroid"] },
    { label: "Management", items: ["Analgesia, antiemetic, nil by mouth", "Pregnancy test", "Ultrasound with Doppler", "Urgent laparoscopy", "Detorsion and cystectomy", "Oophorectomy if necrotic"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden, severe pain low on one side of the abdomen or pelvis", node: "pain", presents: ["pelvic-pain", "abdominal-pain"], claims: ["GYN-OT-010"] },
      { text: "Nausea and vomiting from the onset", node: "pain", presents: ["vomiting", "nausea"] },
      { text: "Pain radiating to the loin, groin or thigh", node: "pain", presents: ["loin-pain"] },
      { text: "Earlier episodes of similar pain that settled", node: "twist" },
    ],
    signs: [
      { text: "Tachycardia; distress out of proportion to early abdominal signs", node: "pain" },
      { text: "Unilateral lower abdominal tenderness, with guarding as it progresses", node: "mass" },
      { text: "Tender adnexal mass on bimanual examination", node: "mass", presents: ["pelvic-mass"] },
      { text: "Low-grade fever, a late sign suggesting necrosis", node: "necrosis", presents: ["fever"] },
    ],
    labs: [
      { text: "Negative pregnancy test (excludes ectopic pregnancy as the cause)", node: "pain" },
      { text: "White cell count and C-reactive protein normal or mildly raised", node: "necrosis" },
      { text: "Ultrasound: enlarged ovary with a cyst, free fluid, reduced or absent Doppler flow", node: "doppler", claims: ["GYN-OT-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urine or serum pregnancy test",
        shows: {
          beginner: "Every woman of childbearing age with tummy pain has a pregnancy test, to look for a pregnancy outside the womb.",
          student: "Ectopic pregnancy is the first diagnosis to exclude. A positive test does not rule out torsion, which is more common in early pregnancy.",
        },
        node: "pain",
        claims: ["GYN-OT-020"],
      },
      { test: "Full blood count, C-reactive protein, urinalysis, group and save", shows: "Often near normal; help with the differential (appendicitis, urinary tract causes) and prepare for theatre.", node: "necrosis", claims: ["GYN-OT-020"] },
    ],
    confirmatory: [
      {
        test: "Transvaginal ultrasound with colour Doppler (transabdominal in girls and those who have not been sexually active)",
        shows: {
          beginner: "Looks for a swollen ovary with a cyst and checks blood flow. A normal-looking flow does not rule torsion out.",
          student: "Enlarged oedematous ovary, lead mass, whirlpool sign and free fluid. Absent flow is specific but not sensitive: preserved flow does not exclude torsion, so the decision to operate is clinical.",
        },
        node: "doppler",
        claims: ["GYN-OT-020"],
      },
    ],
    definitive: [
      { test: "Diagnostic laparoscopy", shows: "Direct view of the twisted pedicle; the definitive test and the treatment. Do not delay it for further imaging when suspicion is high.", node: "twist", claims: ["GYN-OT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Analgesia, antiemetic, intravenous access and fluids, nil by mouth; pregnancy test", claims: ["GYN-OT-020"] },
      { action: "Urgent senior gynaecology review; treat as a time-critical surgical emergency", claims: ["GYN-OT-001", "GYN-OT-020"] },
    ],
    firstLine: [
      { action: "Urgent laparoscopy with detorsion of the ovary and tube", claims: ["GYN-OT-020"] },
    ],
    definitive: [
      { action: "Conserve the ovary in premenopausal women even if it looks dusky, with cystectomy or drainage of the lead cyst then or at a later operation", claims: ["GYN-OT-020"] },
      { action: "Salpingo-oophorectomy if the ovary is clearly necrotic, if malignancy is suspected or in postmenopausal women", claims: ["GYN-OT-020"] },
    ],
    escalation: [
      { action: "Signs of peritonitis or sepsis: resuscitate, give antibiotics and operate without delay", claims: ["GYN-OT-020"] },
      { action: "Recurrent torsion or torsion of a normal ovary: specialist decision about fixing the ovary (oophoropexy); follow-up scan for a cyst left in place", claims: ["GYN-OT-020"] },
    ],
  },
  reasoning: [
    { answer: "The ovary hangs on two ligaments that carry a dual arterial supply and low-pressure venous drainage." },
    { answer: "An enlarged ovary rotates on these ligaments and twists its own vessels." },
    { answer: "Venous obstruction causes swelling, then arterial failure causes ischaemia and, within hours, infarction." },
    { answer: "Sudden severe unilateral pelvic pain with vomiting, a tender adnexal mass, and sometimes earlier self-limiting episodes." },
    { answer: "Ectopic pregnancy, appendicitis, ruptured or haemorrhagic ovarian cyst, pelvic inflammatory disease, renal colic and degenerating fibroid." },
    { answer: "Severe pain with vomiting and a known cyst, peritonism, fever or shock; and never forget a positive pregnancy test." },
    { answer: "Relieve pain, exclude pregnancy, image without delaying, and operate early to untwist and keep the ovary." },
    { answer: "Preserved Doppler flow does not cancel surgery; a necrotic ovary, suspected malignancy or the menopause moves the plan to removal." },
  ],
  twist: {
    change: "The same sudden right-sided pain and vomiting occur in a woman whose period is two weeks late and whose pregnancy test is positive, and she feels faint with shoulder-tip pain.",
    consequence: "Ruptured ectopic pregnancy becomes the leading diagnosis: resuscitate and arrange urgent surgery. The pregnancy test is the single result that reorders the differential, though torsion can also occur in early pregnancy.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a twisted ovary becomes enlarged and oedematous before it infarcts.",
      prompt: "Compare what happens to veins and arteries in the twisted pedicle.",
      keyPoints: ["Thin-walled, low-pressure veins and lymphatics occlude first", "Arterial inflow continues, so the ovary congests and swells", "Rising pressure and further twisting stop arterial flow", "Ischaemia then haemorrhagic infarction"],
      model: "Twisting compresses the thin-walled, low-pressure veins and lymphatics before the thick-walled arteries. Blood continues to enter but cannot leave, so the ovary becomes congested, oedematous and enlarged. As tissue pressure rises and the twist tightens, arterial inflow is cut off, causing ischaemia and then haemorrhagic infarction.",
      rule: "Veins first, arteries later.",
    },
    q2: {
      kind: "recognition",
      stem: "A 14-year-old girl has six hours of sudden left-sided lower abdominal pain and repeated vomiting. She is afebrile. Transabdominal ultrasound shows a 7 cm cystic mass containing fat and calcification in the left ovary.",
      prompt: "What is the likely diagnosis and what should happen next?",
      keyPoints: ["Ovarian torsion", "Dermoid cyst as lead point", "Surgical emergency", "Urgent laparoscopy with detorsion and ovarian conservation"],
      model: "Ovarian torsion with a dermoid cyst as the lead point. She needs urgent laparoscopy to untwist the ovary, preserving it and removing the cyst.",
      answerLabel: "Ovarian torsion",
      rule: "Sudden pain, vomiting and an ovarian mass: torsion.",
    },
    q3: {
      kind: "management",
      stem: "A 28-year-old woman has sudden severe right iliac fossa pain and vomiting. Her pregnancy test is negative. Ultrasound shows an enlarged right ovary with a 6 cm cyst; Doppler flow is present. She remains in severe pain despite morphine.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent diagnostic laparoscopy", why: "Correct. Clinical suspicion is high, and preserved Doppler flow does not exclude torsion." },
        { text: "Discharge with analgesia and a repeat scan in six weeks", why: "Appropriate for an uncomplicated simple cyst, not for severe ongoing pain.", errorType: "application" },
        { text: "Admit for observation and repeat the ultrasound tomorrow", why: "Loses the window for saving the ovary.", errorType: "sequencing" },
        { text: "Intravenous antibiotics for pelvic inflammatory disease", why: "Sudden onset with vomiting and a cyst does not fit infection.", errorType: "discrimination" },
        { text: "Serum CA125", why: "Does not help in an emergency and is non-specific in premenopausal women.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The dual blood supply and intermittent twisting mean flow can be seen in a torted ovary. The decision to operate is clinical.",
      rule: "Doppler flow present does not exclude torsion.",
    },
    q4: {
      kind: "management",
      stem: "At laparoscopy in a 22-year-old woman the right ovary is twisted three times on its pedicle, enlarged and blue-black.",
      lead: "What is the standard approach?",
      options: [
        { text: "Untwist the ovary and conserve it", why: "Correct. Colour predicts viability poorly, and most ovaries recover function after detorsion." },
        { text: "Remove the ovary because it looks non-viable", why: "Appearance is unreliable; removal is for clearly necrotic tissue or suspected malignancy.", errorType: "application" },
        { text: "Remove both ovaries to prevent recurrence", why: "Causes surgical menopause and is never indicated for this.", errorType: "reading" },
        { text: "Close and start anticoagulation", why: "The problem is mechanical and is not treated medically.", errorType: "mechanism" },
        { text: "Aspirate the cyst without untwisting", why: "Leaves the blood supply obstructed.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Ovarian conservation is favoured in premenopausal women; the lead cyst is dealt with at the time or later.",
      rule: "Untwist and keep the ovary.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 26-year-old woman has lower abdominal pain. Her pregnancy test is negative.",
      lead: "Which feature most favours ovarian torsion over acute appendicitis?",
      options: [
        { text: "Pain that was sudden and severe from the start, with vomiting at onset", why: "Correct. Torsion is abrupt; appendicitis evolves over hours." },
        { text: "Central pain that moved to the right iliac fossa over 12 hours", why: "The classic migration of appendicitis.", errorType: "discrimination" },
        { text: "Fever and a raised white cell count on presentation", why: "Inflammatory markers are usually normal early in torsion.", errorType: "discrimination" },
        { text: "Loss of appetite for a day before the pain", why: "Typical of appendicitis.", errorType: "discrimination" },
        { text: "Bilateral adnexal tenderness with discharge", why: "Suggests pelvic inflammatory disease.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Onset is the most useful discriminator: twisting is instant, inflammation builds.",
      rule: "Sudden onset with early vomiting: something has twisted.",
    },
  },
  levels: {
    "Enlarged, mobile ovary: cyst, dermoid, pregnancy, stimulation": { beginner: "An ovary made heavy by a cyst" },
    "Ovary and tube rotate on the vascular pedicle": { beginner: "The ovary twists on its stalk" },
    "Venous and lymphatic outflow blocked: congestion and oedema": { beginner: "Blood cannot leave, so the ovary swells" },
    "Arterial inflow fails: ischaemia": { beginner: "Blood cannot get in; the ovary is starved" },
    "Sudden severe unilateral pelvic pain with vomiting": { beginner: "Sudden severe one-sided pain with vomiting" },
    "Tender adnexal mass, later guarding and fever": { beginner: "A tender lump beside the womb" },
    "Ultrasound: enlarged oedematous ovary, twisted pedicle, reduced flow": { beginner: "Scan shows a swollen ovary with poor blood flow" },
    "Infarction and loss of the ovary": { beginner: "The ovary dies if not untwisted" },
  },
  enquiry: {
    opening: "An ovary that looks black at operation would seem to be dead, yet many recover once untwisted.",
    questions: [
      {
        question: "Why do twisted ovaries that look non-viable so often recover after detorsion?",
        status: "emerging",
        answer: {
          beginner: "The dark colour is mostly trapped blood from blocked veins, not dead tissue. The ovary has two blood supplies, so some blood often still reaches it. Once it is untwisted the trapped blood drains and many ovaries work again.",
          student: "Venous congestion and haemorrhage cause the blue-black appearance before arterial ischaemia is complete, and the dual supply keeps some perfusion. Follow-up studies after detorsion report follicles and normal size on ultrasound in most conserved ovaries, which has moved practice from removal towards conservation.",
          advanced: "Neither colour, duration of symptoms nor Doppler findings reliably predicts recovery, and there is no agreed intra-operative test of viability. The older fear that untwisting releases clot from the ovarian vein has not been supported by reported cases. How long ischaemia can last before function is lost in humans is not well defined.",
        },
        discriminate: "Does follicular activity on follow-up ultrasound differ between ovaries judged viable and non-viable at operation?",
        limits: "Evidence is from case series and follow-up scans, not randomised comparison, and ovarian function is hard to measure for one ovary alone.",
        claims: ["GYN-OT-010"],
      },
    ],
  },
  sources: [S.cksAbdoPainAcute, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYN-OT-010", text: "Ovarian ligaments and dual blood supply, lead points and risk factors for torsion, the sequence of venous then arterial obstruction, the clinical features and their mechanisms, intermittent torsion, differential diagnosis of acute pelvic pain, consequences of infarction, and the reasoning behind ovarian conservation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYN-OT-001", text: "CKS acute abdominal pain (under 7 days): causes are gastrointestinal, genitourinary, gynaecological or obstetric, hepatobiliary and pancreatic, or other; most common in primary care are gastroenteritis, IBS, urological causes and gastritis; appendicitis is among the commonest emergencies (lifetime risk 7 to 8%); non-specific abdominal pain makes up 13 to 40% of surgical admissions with abdominal pain; up to 10% in emergency departments have a severe cause or need surgery. Assess history, vital signs and examination guided by site (rectal, pelvic or testicular examination as appropriate) with appropriate investigations. Emergency admission for suspected life-threatening causes or severe illness; urgent referral for red flags; other referral by clinical judgement.", source: "nice-cks-abdominal-pain-acute", locator: "Summary", review: "unreviewed" },
    { id: "GYN-OT-020", text: "Pregnancy test in all women of reproductive age with acute pelvic pain; baseline bloods and urinalysis; transvaginal or transabdominal ultrasound with Doppler, with preserved flow not excluding torsion; a cyst over about 5 cm as the classic risk; diagnostic laparoscopy as the definitive test; analgesia and urgent senior review; laparoscopic detorsion with ovarian conservation and cystectomy; salpingo-oophorectomy for necrosis, suspected malignancy or after the menopause; management of sepsis; oophoropexy as a specialist decision. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
