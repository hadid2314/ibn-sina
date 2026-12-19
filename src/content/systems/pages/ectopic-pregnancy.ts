import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Ectopic pregnancy. Teaching draft, not clinically reviewed. Written from general UK teaching; thresholds and
 * management not yet checked against NICE guidance.
 */
export const ectopicPregnancy: TopicPage = {
  slug: "ectopic-pregnancy",
  vignette: {
    text:
      "A 26-year-old woman comes to the emergency department with six hours of worsening pain low on the right side of her abdomen and an ache at the tip of her right shoulder. Her last period was seven weeks ago and she has had brown spotting for two days. She was treated for chlamydia three years ago. She looks pale, her pulse is 124 beats per minute and her blood pressure 88/52 mmHg. Her abdomen is tender with guarding.",
    question: "Which single bedside test must be done at once, and what explains the shoulder pain?",
    reveal:
      "A urine pregnancy test, which is positive: this is a ruptured ectopic pregnancy. The embryo has implanted in the fallopian tube, which cannot stretch or support it, and the tube has burst. Blood in the abdomen irritates the diaphragm, and the brain reads that as pain in the shoulder because both share the same nerve roots. She needs resuscitation and immediate surgery; scans and blood hormone levels must not delay it.",
  },
  summary: {
    beginner:
      "An ectopic pregnancy is one that settles outside the womb, nearly always in a fallopian tube. The tube cannot stretch like the womb, so as the pregnancy grows it causes one-sided pain and light bleeding, and it may burst and bleed heavily inside the abdomen. Any woman of childbearing age with tummy pain or a faint should have a pregnancy test. Treatment is watchful waiting, a medicine (methotrexate) or keyhole surgery, depending on how she is and what the tests show.",
    student:
      "Ectopic pregnancy is implantation outside the uterine cavity, most often in the ampulla of the fallopian tube. Risk factors: previous ectopic, pelvic inflammatory disease, tubal surgery, endometriosis, assisted conception, smoking, and pregnancy despite an intrauterine device or progestogen-only contraception. Typical presentation at 6 to 8 weeks: lower abdominal or pelvic pain, amenorrhoea and scanty dark vaginal bleeding; shoulder-tip pain, collapse and peritonism suggest rupture. Investigate with a pregnancy test and transvaginal ultrasound; if no pregnancy is seen (pregnancy of unknown location), repeat serum human chorionic gonadotrophin (hCG) at 48 hours. Management: expectant, medical (methotrexate) or surgical (laparoscopic salpingectomy, or salpingotomy if the other tube is damaged), chosen by symptoms, hCG level, size of the mass and presence of a fetal heartbeat. Give anti-D immunoglobulin to rhesus D (RhD) negative women who have surgery.",
    advanced:
      "A third or more of women with ectopic pregnancy have no identifiable risk factor, and symptoms may be atypical (diarrhoea, urinary symptoms, dizziness), so the threshold for testing is low. Serial hCG describes the behaviour of a pregnancy, not its site: a normal rise does not exclude ectopic implantation. Non-tubal sites (interstitial, cervical, caesarean scar, ovarian, abdominal) rupture later and bleed more. Heterotopic pregnancy, rare naturally, is much more frequent after assisted conception.",
  },
  normal: {
    beginner: "The egg is fertilised in the fallopian tube and is swept along it over several days to the womb, where the thick lining lets it implant and grow.",
    student:
      "Fertilisation occurs in the ampulla. Ciliary beating and tubal peristalsis carry the embryo to the uterine cavity, where the blastocyst implants about six to seven days after fertilisation. Trophoblast secretes hCG, which maintains the corpus luteum and its progesterone; in a healthy early intrauterine pregnancy hCG rises by well over half every 48 hours.",
    advanced: "The decidualised endometrium both permits and limits trophoblast invasion. The tube has no such layer, so trophoblast invades straight into the muscular wall and its vessels.",
  },
  keyPoints: [
    "Pregnancy test in every woman of reproductive age with abdominal pain, collapse or abnormal bleeding.",
    "Pain, amenorrhoea and light dark bleeding at 6 to 8 weeks: ectopic until proven otherwise.",
    "Shoulder-tip pain or haemodynamic instability means rupture: resuscitate and operate.",
    "Transvaginal ultrasound is the diagnostic test; serial hCG is for pregnancy of unknown location.",
    "Methotrexate needs a well, reliable patient with a small unruptured ectopic, low hCG and no heartbeat.",
  ],
  mechanism: [
    {
      id: "tube",
      kind: "trigger",
      label: "Tubal damage or altered tubal transport",
      why: {
        beginner: "Scarring or poor movement in the tube slows the embryo's journey to the womb.",
        student: "Pelvic inflammatory disease (especially chlamydia), previous ectopic, tubal surgery or sterilisation, endometriosis, smoking (impairs cilia), assisted conception. Intrauterine and progestogen-only contraception lower the overall chance of pregnancy, but a pregnancy that does occur is more likely to be ectopic.",
      },
      claims: ["OB-ECT-010"],
    },
    {
      id: "implant",
      kind: "process",
      label: "Embryo implants in the fallopian tube",
      from: [{ id: "tube", verb: "delays the embryo, so the", type: "causes" }],
      why: {
        beginner: "The embryo attaches where it is when the time for implanting comes, which is still in the tube.",
        student: "Most often the ampulla, then the isthmus; interstitial, ovarian, cervical, caesarean scar and abdominal sites are rare.",
      },
      claims: ["OB-ECT-010"],
    },
    {
      id: "invade",
      kind: "process",
      label: "Trophoblast invades the thin tubal wall; the tube distends",
      from: [{ id: "implant", verb: "is followed by", type: "causes" }],
      predict: "The tube has no decidua and little muscle. What happens to its wall and vessels as the pregnancy grows?",
      why: {
        beginner: "The pregnancy burrows into a wall that is too thin and stretches a tube that cannot expand much.",
        student: "Without decidua, trophoblast erodes into the muscularis and vessels, with bleeding into the wall and lumen. Placentation is poor, so hormone production is suboptimal.",
      },
      claims: ["OB-ECT-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Unilateral pelvic pain, amenorrhoea, scanty dark bleeding",
      from: [{ id: "invade", verb: "stretches the tube and lowers hormone support, causing", type: "causes" }],
      why: {
        beginner: "The stretched tube hurts on one side. The womb lining, short of pregnancy hormone, starts to shed as dark spotting.",
        student: "Tubal distension and local bleeding cause pain. Low hCG and progesterone fail to sustain the decidua, which breaks down as 'prune juice' bleeding, usually after the pain begins.",
      },
      claims: ["OB-ECT-010"],
    },
    {
      id: "hcg",
      kind: "lab",
      label: "Positive pregnancy test, empty uterus and adnexal mass on scan",
      from: [{ id: "invade", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "The test says pregnant but the scan finds nothing in the womb, and may show a small mass beside it.",
        student: "Transvaginal ultrasound may show an adnexal mass moving separately from the ovary, sometimes with a gestational sac, yolk sac or fetal pole, and free fluid. If nothing is seen it is a pregnancy of unknown location: a suboptimal hCG rise over 48 hours raises suspicion.",
      },
      claims: ["OB-ECT-010"],
    },
    {
      id: "rupture",
      kind: "complication",
      label: "Tubal rupture and haemoperitoneum",
      from: [{ id: "invade", verb: "eventually breaches the wall, causing", type: "risk" }],
      why: {
        beginner: "The tube bursts and bleeds into the abdomen.",
        student: "Erosion through the serosa or into a tubal artery. The alternative outcomes are tubal miscarriage through the fimbrial end or spontaneous resolution.",
      },
      claims: ["OB-ECT-010"],
    },
    {
      id: "periton",
      kind: "sign",
      label: "Peritonism, cervical motion tenderness, shoulder-tip pain",
      from: [{ id: "rupture", verb: "irritates the peritoneum and diaphragm, causing", type: "causes" }],
      why: {
        beginner: "Blood inflames the lining of the abdomen. Blood under the diaphragm is felt as pain in the shoulder.",
        student: "Blood tracking to the diaphragm refers pain through the phrenic nerve (C3 to C5) to the shoulder tip. Blood in the pouch of Douglas causes pain on defaecation and rectal pressure.",
      },
      claims: ["OB-ECT-010"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Hypovolaemic shock",
      from: [{ id: "rupture", verb: "with continuing loss leads to", type: "risk" }],
      why: "Young women compensate well, so tachycardia, dizziness and fainting come before a late and sudden fall in blood pressure.",
      claims: ["OB-ECT-010"],
    },
    {
      id: "future",
      kind: "complication",
      label: "Recurrent ectopic and reduced fertility",
      from: [{ id: "tube", verb: "persists, giving a risk of", type: "risk" }],
      why: "The underlying tubal disease usually affects both sides; most women nonetheless go on to have an intrauterine pregnancy. Early scanning is advised in the next pregnancy.",
      claims: ["OB-ECT-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Previous ectopic", "Pelvic inflammatory disease", "Tubal surgery", "Endometriosis", "Assisted conception", "Smoking", "Intrauterine device in place", "Progestogen-only contraception"] },
    { label: "Symptoms", items: ["Pelvic or abdominal pain", "Missed period", "Dark vaginal bleeding", "Shoulder-tip pain", "Dizziness or fainting", "Diarrhoea or rectal pressure"] },
    { label: "Tests", items: ["Urine pregnancy test", "Transvaginal ultrasound", "Serum hCG at 0 and 48 hours", "Full blood count", "Group and save"] },
    { label: "Treatment", items: ["Expectant", "Methotrexate", "Laparoscopic salpingectomy", "Salpingotomy", "Laparotomy if unstable", "Anti-D at 12 weeks or more if RhD negative"] },
    { label: "Differentials", items: ["Miscarriage", "Ovarian cyst accident or torsion", "Appendicitis", "Pelvic inflammatory disease", "Urinary tract infection", "Corpus luteum cyst"] },
  ],
  presentation: {
    symptoms: [
      { text: "Lower abdominal or pelvic pain, often one-sided", node: "pain", presents: ["pelvic-pain", "abdominal-pain"] },
      { text: "Missed or late period, with scanty dark vaginal bleeding", node: "pain", presents: ["amenorrhoea", "abnormal-vaginal-bleeding"] },
      { text: "Shoulder-tip pain; pain on opening the bowels", node: "periton" },
      { text: "Dizziness, fainting or collapse", node: "shock", presents: ["blackouts-and-faints", "dizziness"] },
    ],
    signs: [
      { text: "Unilateral adnexal tenderness, cervical motion tenderness", node: "periton" },
      { text: "Abdominal tenderness with guarding and rebound", node: "periton" },
      { text: "Pallor, tachycardia, hypotension", node: "shock", presents: ["shock-presentation", "low-blood-pressure"] },
    ],
    labs: [
      { text: "Positive urine pregnancy test", node: "hcg" },
      { text: "Transvaginal ultrasound: no intrauterine pregnancy, adnexal mass, free fluid", node: "hcg" },
      { text: "Serum hCG that rises slowly or plateaus over 48 hours", node: "hcg" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urine pregnancy test in any woman of reproductive age with abdominal or pelvic pain, abnormal bleeding or collapse",
        shows: {
          beginner: "Whether she is pregnant. If she is, an ectopic must be ruled out.",
          student: "A negative modern urine test makes ectopic pregnancy very unlikely. A positive test with pain or bleeding needs assessment in an early pregnancy unit, the same day if there is pain with tenderness.",
        },
        node: "hcg",
        claims: ["OB-ECT-001"],
      },
      { test: "Observations, full blood count, group and save (cross-match if unstable)", shows: "Blood loss, and RhD status for anti-D decisions. Haemoglobin may be normal early in acute bleeding.", node: "shock", claims: ["OB-ECT-020"] },
    ],
    confirmatory: [
      { test: "Transvaginal ultrasound", shows: "Site of the pregnancy: intrauterine, adnexal mass with or without a heartbeat, its size, and free fluid.", node: "hcg", claims: ["OB-ECT-001"] },
      { test: "Serum hCG at 0 and 48 hours when the scan shows a pregnancy of unknown location", shows: "A rise of more than about 63 per cent suggests a developing intrauterine pregnancy (rescan in 7 to 14 days); a fall of more than half suggests a failing pregnancy; anything between needs review in the early pregnancy service within 24 hours. hCG does not locate the pregnancy and progesterone is not used.", node: "hcg", claims: ["OB-ECT-001"] },
    ],
    definitive: [
      { test: "Laparoscopy", shows: "Direct view of the tube; diagnostic and therapeutic. Used when the woman is unstable or the diagnosis remains uncertain with significant symptoms.", node: "rupture", claims: ["OB-ECT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected rupture or instability: call senior gynaecology and anaesthetic help, two large-bore cannulae, cross-match and fluids or blood, and proceed straight to theatre; do not wait for imaging or serum hCG", claims: ["OB-ECT-020"] },
    ],
    firstLine: [
      { action: "Expectant management for a well woman with no or minimal pain, a small unruptured tubal ectopic (under 35 mm) with no heartbeat, hCG 1,000 IU/L or less (consider up to 1,500 IU/L) and reliable follow-up with serial hCG", claims: ["OB-ECT-001"] },
      { action: "Methotrexate (single intramuscular dose, repeated if hCG does not fall adequately) for a woman with no significant pain, an unruptured ectopic under 35 mm with no heartbeat, hCG below 1,500 IU/L, no intrauterine pregnancy and able to attend follow-up; avoid conceiving for three months afterwards", claims: ["OB-ECT-001","OB-ECT-020"] },
    ],
    definitive: [
      { action: "Surgery when there is significant pain, a mass of 35 mm or more, a visible fetal heartbeat or hCG above 5,000 IU/L (with hCG between 1,500 and 5,000 IU/L either methotrexate or surgery is reasonable): laparoscopic salpingectomy, or salpingotomy if the other tube is damaged or absent", claims: ["OB-ECT-001"] },
      { action: "Anti-D (NICE 2026): not given up to 11+6 weeks; at 12+0 to 12+6 weeks offer at least 250 IU to RhD-negative women having medical or surgical management; hCG follow-up after salpingotomy or methotrexate until negative", claims: ["OB-ECT-001"] },
    ],
    escalation: [
      { action: "Haemodynamic instability not responding to resuscitation: laparotomy if it is the quickest way to control bleeding. Afterwards: written safety advice, emotional support, and an early scan in any future pregnancy", claims: ["OB-ECT-020"] },
    ],
  },
  reasoning: [
    { answer: "The embryo is carried along the tube to the uterus, where decidua supports implantation and the uterus can expand." },
    { answer: "Slow or blocked tubal transport leaves the embryo to implant in the tube, which has no decidua and cannot stretch." },
    { answer: "Trophoblast erodes the tubal wall: pain and bleeding, then rupture, haemoperitoneum and shock; or the pregnancy fails and resolves." },
    { answer: "Pain, a missed period and light dark bleeding at about 6 to 8 weeks; shoulder-tip pain, fainting and peritonism if it ruptures. A positive test with an empty uterus on scan." },
    { answer: "Miscarriage, ovarian cyst rupture or torsion, corpus luteum haemorrhage, appendicitis, pelvic inflammatory disease, urinary tract infection or stone." },
    { answer: "Tachycardia, hypotension, fainting, shoulder-tip pain, guarding, severe or worsening pain." },
    { answer: "Find the pregnancy by scan; if stable, match treatment to symptoms, hCG, size and heartbeat, using the least invasive option that is safe; if unstable, resuscitate and operate." },
    { answer: "Haemodynamic state, pain, hCG level and trend, size of the mass, a fetal heartbeat, the state of the other tube, future fertility wishes, and whether she can attend follow-up." },
  ],
  twist: {
    change: "The same woman is well, with mild pain only. The scan shows a 25 mm right adnexal mass with no heartbeat and her hCG is 1,100 IU/L. She lives nearby and can attend for blood tests.",
    consequence: "Surgery is no longer the only option. She is suitable for methotrexate, avoiding an operation and preserving the tube, provided she understands the need for follow-up and to return urgently if pain worsens.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why vaginal bleeding in ectopic pregnancy is usually light and dark, even when the woman is losing a lot of blood.",
      prompt: "Where is each kind of bleeding coming from?",
      keyPoints: ["Vaginal blood comes from the uterine decidua, not the ectopic", "Low hCG and progesterone fail to support the decidua", "The major bleed is into the peritoneal cavity", "Visible loss does not reflect true loss"],
      model: "The vaginal bleeding is decidual breakdown in an empty uterus, caused by inadequate hCG and progesterone from a poorly implanted pregnancy, so it is scanty and dark. The dangerous bleeding comes from the eroded tube and collects in the abdomen, out of sight.",
      rule: "Judge an ectopic by the pulse, not the pad.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old woman with a copper intrauterine device has three days of loose stools, dizziness on standing and left-sided lower abdominal pain. Her period is ten days late.",
      prompt: "What must be excluded, and what is the first test?",
      keyPoints: ["Reproductive age with abdominal pain", "Late period", "Intrauterine device: a pregnancy is more likely to be ectopic", "Atypical symptoms such as diarrhoea and dizziness", "Urine pregnancy test"],
      model: "Ectopic pregnancy. Do a urine pregnancy test at once; if positive she needs same-day assessment with transvaginal ultrasound. Gastrointestinal symptoms and dizziness are recognised atypical presentations.",
      answerLabel: "Ectopic pregnancy",
      rule: "Pain in a woman of childbearing age: pregnancy test.",
    },
    q3: {
      kind: "management",
      stem: "A woman who is 7 weeks pregnant has severe lower abdominal pain. Pulse 130 beats per minute, blood pressure 80/45 mmHg, rigid abdomen. Urine pregnancy test is positive.",
      lead: "Which is the most appropriate next step after starting resuscitation?",
      options: [
        { text: "Immediate transfer to theatre for surgery", why: "Correct. A ruptured ectopic with shock needs the bleeding stopped." },
        { text: "Transvaginal ultrasound in the early pregnancy unit", why: "Delays definitive treatment in an unstable patient.", errorType: "sequencing" },
        { text: "Serum hCG now and at 48 hours", why: "For stable women with a pregnancy of unknown location.", errorType: "application" },
        { text: "Intramuscular methotrexate", why: "Contraindicated with rupture or instability.", errorType: "knowledge" },
        { text: "CT scan of the abdomen and pelvis", why: "Adds delay and radiation without changing the plan.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Resuscitation and surgery proceed together; investigations must not delay control of bleeding.",
      rule: "Unstable and pregnant: theatre.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A stable woman has an unruptured 40 mm tubal ectopic pregnancy with a visible fetal heartbeat. Her other tube looks healthy on scan and she has no history of infertility.",
      lead: "Which is the most appropriate treatment?",
      options: [
        { text: "Laparoscopic salpingectomy", why: "Correct. Size and heartbeat call for surgery; with a healthy other tube the affected tube is removed." },
        { text: "Methotrexate", why: "Unsuitable with a heartbeat and a mass of 35 mm or more.", errorType: "threshold" },
        { text: "Expectant management", why: "Only for small ectopics with low hCG and no heartbeat.", errorType: "threshold" },
        { text: "Laparoscopic salpingotomy", why: "Reserved for women with a damaged or absent other tube; carries a risk of persistent trophoblast.", errorType: "discrimination" },
        { text: "Dilatation and curettage", why: "Does not treat a tubal pregnancy.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Salpingectomy is standard unless there are risk factors for infertility such as contralateral tube damage.",
      rule: "Healthy other tube: remove the affected one.",
    },
    q5: {
      kind: "investigation",
      stem: "A well woman at about 5 weeks has mild spotting. Transvaginal ultrasound shows no intrauterine or adnexal pregnancy. Serum hCG is 800 IU/L, and 48 hours later it is 880 IU/L.",
      lead: "What does this pattern most suggest?",
      options: [
        { text: "Possible ectopic pregnancy needing clinical review that day", why: "Correct. A rise far below that of a healthy intrauterine pregnancy, without a fall." },
        { text: "A normally developing intrauterine pregnancy", why: "hCG would rise by well over half in 48 hours.", errorType: "threshold" },
        { text: "A complete miscarriage", why: "hCG would fall by more than half.", errorType: "reading" },
        { text: "A molar pregnancy", why: "Typically very high hCG with a characteristic scan.", errorType: "knowledge" },
        { text: "A laboratory error; repeat in two weeks", why: "Unsafe delay with a pregnancy of unknown location.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Serial hCG shows how a pregnancy is behaving. A plateau or slow rise is the worrying pattern.",
      rule: "hCG that neither doubles nor halves: think ectopic.",
    },
  },
  levels: {
    "Tubal damage or altered tubal transport": { beginner: "A scarred or sluggish tube" },
    "Embryo implants in the fallopian tube": { beginner: "Pregnancy settles in the tube" },
    "Trophoblast invades the thin tubal wall; the tube distends": { beginner: "It burrows into and stretches the thin tube" },
    "Unilateral pelvic pain, amenorrhoea, scanty dark bleeding": { beginner: "One-sided pain, missed period, dark spotting" },
    "Positive pregnancy test, empty uterus and adnexal mass on scan": { beginner: "Pregnant, but nothing in the womb on scan" },
    "Tubal rupture and haemoperitoneum": { beginner: "Tube bursts and bleeds inside" },
    "Peritonism, cervical motion tenderness, shoulder-tip pain": { beginner: "Very tender tummy and shoulder-tip pain" },
    "Hypovolaemic shock": { beginner: "Dangerous blood loss" },
    "Recurrent ectopic and reduced fertility": { beginner: "Higher chance of another ectopic" },
  },
  enquiry: {
    opening: "Contraception that works very well is listed as a risk factor for ectopic pregnancy, which sounds like a contradiction.",
    questions: [
      {
        question: "How can an intrauterine device be both protective against ectopic pregnancy and a risk factor for it?",
        status: "established",
        answer: {
          beginner: "A coil prevents nearly all pregnancies, so women using one have fewer ectopic pregnancies overall than women using no contraception. But it protects the womb better than the tubes, so in the rare event that pregnancy happens, it is more likely than usual to be in a tube.",
          student: "Absolute risk and conditional risk differ. The absolute rate of ectopic pregnancy is lower in users of intrauterine contraception than in non-users because conception is rare. Given that a pregnancy has occurred, the proportion that are ectopic is higher, because intrauterine implantation is prevented more effectively than tubal implantation.",
          advanced: "The same reasoning applies to sterilisation failure and, to a lesser extent, progestogen-only methods that alter tubal motility. Case-control studies that compare women with ectopic pregnancy with pregnant controls show an apparent 'risk'; comparisons with non-pregnant controls show protection. The choice of comparison group creates the paradox.",
        },
        discriminate: "Compare the rate of ectopic pregnancy per woman-year of use (absolute) with the proportion of pregnancies that are ectopic (conditional): the two measures point in opposite directions.",
        limits: "Precise proportions vary by device and study, so figures are not given here.",
        claims: ["OB-ECT-010"],
      },
    ],
  },
  sources: [S.ng126, S.ukGuidance, S.textbook],
  claims: [
    { id: "OB-ECT-010", text: "Normal tubal transport and implantation; risk factors and sites of ectopic pregnancy; trophoblast invasion of the tubal wall; decidual bleeding; rupture, haemoperitoneum, referred shoulder-tip pain and shock; recurrence risk; absolute versus conditional risk with intrauterine contraception. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OB-ECT-001", text: "NG126: refer directly to A&E if haemodynamically unstable; refer immediately to an early pregnancy assessment service with a positive test and abdominal, pelvic or cervical motion tenderness. Transvaginal ultrasound to locate the pregnancy; adnexal mass moving separately from the ovary with a gestational sac indicates tubal ectopic. Do not use serum hCG to locate the pregnancy; for pregnancy of unknown location take 2 hCG levels 48 hours apart: rise over 63% likely intrauterine (rescan 7 to 14 days), fall over 50% likely failing, anything between reviewed within 24 hours; no serum progesterone. Expectant management offered if stable, pain free, tubal ectopic under 35 mm without heartbeat and hCG 1,000 IU/L or less (consider up to 1,500). Methotrexate if no significant pain, unruptured, under 35 mm, no heartbeat, hCG under 1,500, no intrauterine pregnancy, able to return; choice of methotrexate or surgery at 1,500 to 4,999; surgery first line with significant pain, mass 35 mm or more, visible heartbeat or hCG 5,000 or more. Laparoscopic salpingectomy, or salpingotomy with other infertility risk factors. Anti-D (June 2026): not up to 11+6 weeks; offer at least 250 IU to RhD-negative people at 12+0 to 12+6 weeks having medical or surgical management.", source: "nice-ng126", locator: "Recommendations 1.4.1, 1.4.7, 1.5.1, 1.7.1 to 1.7.5, 1.8.2 to 1.8.10, 1.14.1 to 1.14.3, 1.15.1 to 1.15.4, 1.16.1, 1.17.1, 1.17.2, 1.18.1 to 1.18.5", review: "unreviewed" },
    { id: "OB-ECT-020", text: "Resuscitation steps for rupture; laparoscopy for diagnosis; methotrexate repeat dosing and 3-month conception advice; laparotomy for uncontrolled bleeding. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
