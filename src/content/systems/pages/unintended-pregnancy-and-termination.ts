import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Unintended pregnancy and termination: the decision pathway from unprotected sex or contraceptive failure through
 * emergency contraception, confirming and dating a pregnancy, non-directive options counselling, excluding ectopic
 * pregnancy, and medical or surgical abortion with aftercare. Teaching draft, not clinically reviewed. Legal and
 * management points are stated in general terms from UK teaching and have not yet been checked against UK guidance.
 */
export const unintendedPregnancyAndTermination: TopicPage = {
  slug: "unintended-pregnancy-and-termination",
  vignette: {
    text:
      "A 19-year-old student comes to her GP practice. Her period is two weeks late, her breasts are tender and she feels sick in the mornings. She had sex with a new partner when a condom split about six weeks ago. A urine pregnancy test at home was positive. She is tearful, says the pregnancy was not planned and is unsure what to do. She has had some mild left-sided lower abdominal pain since yesterday.",
    question: "What are the priorities in this consultation, and what must be excluded first?",
    reveal:
      "She has an unintended pregnancy of about six weeks by dates. The clinical priority is to exclude ectopic pregnancy, because she has one-sided pain: she needs same-day assessment by the early pregnancy or gynaecology service. Alongside that, she needs confidential, non-judgemental, non-directive discussion of all her options (continuing the pregnancy, adoption or abortion), information about how to self-refer to an abortion service, a check on her safety and support, and a plan for contraception and sexually transmitted infection testing.",
  },
  summary: {
    beginner:
      "An unintended pregnancy is one that was not planned or wanted at that time. If sex was unprotected recently, emergency contraception can still prevent pregnancy. Once pregnant, a person can choose to continue the pregnancy, place the baby for adoption or have an abortion, and the choice is theirs. Abortion can be done with tablets or a short procedure, and in the UK it is safe and legal within limits set by law.",
    student:
      "Within days of unprotected sexual intercourse (UPSI): emergency contraception, either a copper intrauterine device (Cu-IUD, most effective, up to 5 days after UPSI or up to 5 days after the earliest expected ovulation), ulipristal acetate (up to 120 hours) or levonorgestrel (up to 72 hours). Once pregnant: confirm with hCG, date by last menstrual period or ultrasound, exclude ectopic pregnancy if there is pain or bleeding, and offer non-directive options counselling. In Great Britain, abortion is lawful under the Abortion Act when two registered medical practitioners agree in good faith that legal grounds are met; most abortions take place before 24 weeks under the ground of risk to physical or mental health. Methods: medical abortion (mifepristone followed by misoprostol) or surgical abortion (vacuum aspiration, or dilatation and evacuation later). Offer contraception, STI screening and anti-D where indicated.",
    advanced:
      "Conscientious objection allows a clinician to decline to take part in the abortion itself but not to refuse emergency care or to obstruct access; they must refer on without delay. The law differs in Northern Ireland, and young people under 16 can consent if they are competent (Gillick competence and the Fraser guidelines for contraception), while safeguarding concerns must still be considered. Abortion care in the UK has shifted towards early medical abortion, often at home, which changes how ectopic pregnancy and gestational dating must be screened for remotely.",
  },
  normal: {
    beginner: "Each month an egg is released; if sperm meets it, the fertilised egg travels to the womb and settles there about a week later, and the pregnancy hormone starts to rise.",
    student:
      "Ovulation occurs around 14 days before the next period; the oocyte survives about a day and sperm up to several days, so the fertile window spans the days before ovulation. Implantation follows about 6 to 10 days after fertilisation, after which trophoblast secretes hCG, which maintains the corpus luteum and progesterone production.",
    advanced: "Progesterone sustains the early decidua; blocking its receptor with mifepristone detaches the pregnancy and sensitises the myometrium to prostaglandin (misoprostol), which is the basis of medical abortion.",
  },
  keyPoints: [
    "Recent UPSI: offer emergency contraception; the copper IUD is the most effective method.",
    "Positive pregnancy test with pain or bleeding: exclude ectopic pregnancy the same day.",
    "Options counselling is confidential and non-directive; the decision belongs to the pregnant person.",
    "Clinicians who conscientiously object must still refer on promptly and give emergency care.",
    "Every abortion pathway includes contraception, STI testing, Rhesus status and safeguarding where relevant.",
  ],
  mechanism: [
    {
      id: "upsi",
      kind: "trigger",
      label: "Unprotected sex or contraceptive failure in the fertile window",
      why: {
        beginner: "Sex without contraception, or contraception that fails, around the time an egg is released can lead to pregnancy.",
        student: "Missed pills, condom failure, delayed injections, interacting enzyme-inducing drugs, vomiting, or no contraception. Risk is highest in the days before ovulation.",
      },
      claims: ["GYP-UPT-010"],
    },
    {
      id: "ec",
      kind: "process",
      label: "Emergency contraception delays ovulation or blocks implantation",
      from: [{ id: "upsi", verb: "can be answered by", type: "causes" }],
      predict: "Why is the copper IUD effective even after ovulation has occurred, when the pills are not?",
      why: {
        beginner: "Emergency pills delay the egg being released; a copper coil also stops a fertilised egg settling in the womb.",
        student: "Levonorgestrel and ulipristal delay ovulation and are less effective once the LH surge has started; ulipristal acts closer to ovulation. Copper is toxic to sperm and ova and prevents implantation, so the Cu-IUD works after ovulation too. Ulipristal's effect is reduced by progestogens taken in the following days.",
      },
      claims: ["GYP-UPT-010", "GYP-UPT-020"],
    },
    {
      id: "implant",
      kind: "process",
      label: "Fertilised egg implants and secretes hCG",
      from: [{ id: "upsi", verb: "if not prevented, leads to", type: "causes" }],
      why: {
        beginner: "The pregnancy settles into the womb lining and makes a hormone that pregnancy tests detect.",
        student: "Trophoblast secretes hCG, which maintains the corpus luteum; serum hCG rises rapidly in early pregnancy and urine tests become positive around the time of the missed period.",
      },
      claims: ["GYP-UPT-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Missed period, nausea, breast tenderness",
      from: [{ id: "implant", verb: "produces", type: "causes" }],
      why: {
        beginner: "A late period, feeling sick and sore breasts are early signs of pregnancy.",
        student: "Rising hCG, oestrogen and progesterone cause amenorrhoea, nausea and breast change. Some people present late because of irregular cycles, contraceptive-related bleeding patterns or denial.",
      },
      claims: ["GYP-UPT-010"],
    },
    {
      id: "test",
      kind: "lab",
      label: "Positive hCG, then gestation and site confirmed",
      from: [{ id: "implant", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A pregnancy test confirms it, and dates or a scan show how far along it is and where it is.",
        student: "Gestation from the last menstrual period, with ultrasound if dates are uncertain, there are symptoms of ectopic pregnancy, or risk factors. Gestation decides which method and which legal ground apply.",
      },
      claims: ["GYP-UPT-020"],
    },
    {
      id: "decide",
      kind: "process",
      label: "Non-directive counselling: continue, adoption or abortion",
      from: [{ id: "test", verb: "leads to", type: "causes" }],
      why: {
        beginner: "The person is given clear information about every option and supported to make their own choice.",
        student: "Confidential, non-judgemental discussion; check certainty of decision, coercion, domestic abuse and safeguarding (particularly under 16s); signpost to self-referral abortion services or antenatal care. Assess capacity and competence.",
      },
      claims: ["GYP-UPT-020"],
    },
    {
      id: "abortion",
      kind: "process",
      label: "Medical or surgical abortion under the legal framework",
      from: [{ id: "decide", verb: "if chosen, proceeds to", type: "causes" }],
      why: {
        beginner: "Abortion is done either with tablets that make the womb empty itself or with a short procedure to remove the pregnancy.",
        student: "Two doctors certify that legal grounds are met. Medical: mifepristone (progesterone receptor antagonist) then misoprostol (prostaglandin analogue). Surgical: vacuum aspiration under local anaesthesia or sedation; dilatation and evacuation at later gestations. Rhesus status and anti-D according to local protocol; contraception started at the time.",
      },
      claims: ["GYP-UPT-020"],
    },
    {
      id: "ectopic",
      kind: "complication",
      label: "Missed ectopic pregnancy rupturing",
      from: [{ id: "test", verb: "must exclude", type: "risk" }],
      why: "A positive test does not show where the pregnancy is. One-sided pain, bleeding, shoulder tip pain or collapse need urgent assessment; medical abortion does not treat an ectopic pregnancy, which can rupture and bleed.",
      claims: ["GYP-UPT-010"],
    },
    {
      id: "after",
      kind: "complication",
      label: "Incomplete abortion, infection, haemorrhage or continuing pregnancy",
      from: [{ id: "abortion", verb: "can be complicated by", type: "risk" }],
      why: "Retained tissue causes prolonged bleeding and pain; infection presents with fever, offensive discharge and tenderness; rarely the pregnancy continues, so a follow-up pregnancy test is advised. Uterine perforation and cervical injury are rare with surgical methods.",
      claims: ["GYP-UPT-010"],
    },
  ],
  mindMap: [
    { label: "Prevention after UPSI", items: ["Copper IUD", "Ulipristal acetate", "Levonorgestrel", "Start ongoing contraception"] },
    { label: "Options", items: ["Continue the pregnancy", "Adoption", "Medical abortion", "Surgical abortion"] },
    { label: "Assessment", items: ["Gestation", "Site of pregnancy", "Rhesus status", "STI risk", "Safeguarding and coercion", "Capacity and competence"] },
    { label: "Legal and ethical", items: ["Two doctors certify grounds", "Usual limit 24 weeks for most grounds", "Conscientious objection with duty to refer", "Confidentiality", "Different law in Northern Ireland"] },
    { label: "Red flags", items: ["One-sided pain or shoulder tip pain", "Heavy bleeding or collapse", "Fever after abortion", "Under 16 or signs of exploitation", "Ongoing pregnancy symptoms after treatment"] },
    { label: "Key tests", items: ["hCG", "Ultrasound for dating or site", "Blood group", "Chlamydia and gonorrhoea NAAT", "Follow-up pregnancy test"] },
  ],
  presentation: {
    symptoms: [
      { text: "Recent unprotected sex or contraceptive failure; request for emergency contraception", node: "upsi", presents: ["contraception-request-advice"] },
      { text: "Missed period, nausea, breast tenderness", node: "symptoms", presents: ["amenorrhoea", "nausea", "breast-tenderness-pain"] },
      { text: "One-sided pain, vaginal bleeding or shoulder tip pain", node: "ectopic", presents: ["pelvic-pain", "abnormal-vaginal-bleeding"] },
      { text: "Distress, uncertainty, or pressure from a partner or family", node: "decide", presents: ["feeling-anxious", "domestic-abuse"] },
      { text: "Heavy bleeding, fever or offensive discharge after an abortion", node: "after", presents: ["fever", "vaginal-discharge"] },
    ],
    signs: [
      { text: "Adnexal tenderness, peritonism or haemodynamic instability", node: "ectopic", presents: ["shock-presentation"] },
      { text: "Uterine size matching or not matching dates", node: "test" },
      { text: "Pyrexia and uterine tenderness after the procedure", node: "after" },
    ],
    labs: [
      { text: "Positive urine or serum hCG", node: "test", claims: ["GYP-UPT-020"] },
      { text: "Ultrasound: intrauterine pregnancy and gestation, or no intrauterine pregnancy", node: "test", claims: ["GYP-UPT-020"] },
      { text: "Rhesus-negative blood group; positive chlamydia or gonorrhoea NAAT", node: "abortion", claims: ["GYP-UPT-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urine pregnancy test and date of last menstrual period",
        shows: {
          beginner: "Confirms the pregnancy and gives a first idea of how far along it is.",
          student: "A test may be negative if done too soon after UPSI; repeat a few weeks after emergency contraception if the next period is late or abnormal.",
        },
        node: "test",
        claims: ["GYP-UPT-020"],
      },
      { test: "History for ectopic risk: pain, bleeding, previous ectopic, PID, tubal surgery, IUD in place", shows: "Identifies who needs urgent same-day assessment before any abortion pathway.", node: "ectopic", claims: ["GYP-UPT-020"] },
      { test: "Safeguarding, capacity and support assessment", shows: "Under 16s, coercion, domestic or sexual abuse; whether the decision is the person's own.", node: "decide", claims: ["GYP-UPT-020"] },
    ],
    confirmatory: [
      { test: "Ultrasound if gestation is uncertain or ectopic pregnancy is suspected", shows: "Intrauterine pregnancy and gestational age, or pregnancy of unknown location needing serial hCG.", node: "test", claims: ["GYP-UPT-020"] },
      { test: "Blood group and Rhesus status; STI screening", shows: "Anti-D is not offered before 12 weeks and is available from 12 weeks if RhD negative; chlamydia and gonorrhoea to treat before or alongside the procedure.", node: "abortion", claims: ["GYP-UPT-001", "GYP-UPT-020"] },
    ],
    definitive: [
      { test: "Follow-up pregnancy test after medical abortion", shows: "Confirms completion; a positive result raises a continuing pregnancy or retained tissue.", node: "after", claims: ["GYP-UPT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Pain, bleeding or collapse with a positive test: same-day early pregnancy or emergency gynaecology assessment to exclude ectopic pregnancy", claims: ["GYP-UPT-020"] },
      { action: "Recent UPSI: offer emergency contraception (copper IUD first choice where acceptable, otherwise ulipristal or levonorgestrel within their time windows) and start ongoing contraception", claims: ["GYP-UPT-002"] },
    ],
    firstLine: [
      { action: "Confidential, non-directive options counselling; provide information on self-referral to an abortion service or booking antenatal care", claims: ["GYP-UPT-001", "GYP-UPT-020"] },
      { action: "Conscientious objection: say so, and refer promptly to a colleague or service without delay or judgement", claims: ["GYP-UPT-020"] },
    ],
    definitive: [
      { action: "Abortion: medical (mifepristone then misoprostol) or surgical (vacuum aspiration, or dilatation and evacuation later), chosen by gestation and preference, with two doctors certifying the legal grounds", claims: ["GYP-UPT-001", "GYP-UPT-020"] },
      { action: "Aftercare: contraception (an implant or intrauterine method can be fitted at the time), STI treatment, anti-D from 12 weeks if RhD negative, advice on warning symptoms and follow-up pregnancy testing", claims: ["GYP-UPT-001", "GYP-UPT-020"] },
    ],
    escalation: [
      { action: "Heavy bleeding, sepsis or suspected ectopic: emergency gynaecology. Safeguarding concern: follow local safeguarding procedures. Later gestations or complex medical history: specialist abortion service", claims: ["GYP-UPT-020"] },
    ],
  },
  reasoning: [
    { answer: "Ovulation, fertilisation in the tube, implantation about a week later and rising hCG maintaining the corpus luteum." },
    { answer: "Unprotected sex or contraceptive failure in the fertile window leads to a pregnancy that was not planned or wanted at that time." },
    { answer: "Emotional distress and a time-sensitive decision; risks of undiagnosed ectopic pregnancy; complications of abortion if chosen." },
    { answer: "A request for emergency contraception, a missed period with a positive test, or a person seeking an abortion, sometimes with pain or bleeding." },
    { answer: "Most often: an intrauterine pregnancy seeking options. Must exclude: ectopic pregnancy, miscarriage, molar pregnancy; and coercion, abuse or exploitation behind the presentation." },
    { answer: "One-sided pain, bleeding, shoulder tip pain or collapse; age under 16 or signs of exploitation; fever or heavy bleeding after an abortion." },
    { answer: "Prevent if possible with emergency contraception; confirm, date and locate the pregnancy; counsel without direction; provide or refer for the chosen option; give contraception and aftercare." },
    { answer: "Gestation, pregnancy site, the person's decision and competence, safeguarding concerns and medical comorbidity change the method and setting." },
  ],
  twist: {
    change: "She returns two weeks after a medical abortion with continuing nausea and breast tenderness, and a urine pregnancy test is still strongly positive.",
    consequence: "A continuing pregnancy or retained tissue (or, rarely, an ectopic or molar pregnancy) must be excluded. Arrange urgent ultrasound and review by the abortion or gynaecology service; further medical or surgical treatment may be needed.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how mifepristone and misoprostol together end an early pregnancy.",
      prompt: "What hormone keeps the early pregnancy attached, and what makes the uterus contract?",
      keyPoints: ["Progesterone maintains the decidua", "Mifepristone blocks progesterone receptors", "Decidua breaks down and the cervix softens", "Myometrium becomes more sensitive to prostaglandins", "Misoprostol causes contractions that expel the pregnancy"],
      model: "Early pregnancy depends on progesterone to maintain the decidua and keep the uterus quiet. Mifepristone blocks progesterone receptors, so the decidua breaks down, the cervix softens and the myometrium becomes sensitive to prostaglandins. Misoprostol, a prostaglandin analogue, then causes uterine contractions that expel the pregnancy.",
      rule: "Block progesterone, then squeeze.",
    },
    q2: {
      kind: "recognition",
      stem: "A 24-year-old woman who self-referred for an early medical abortion calls the day before her appointment with sudden left-sided pelvic pain and pain at the tip of her left shoulder. She feels light-headed. No ultrasound has been done.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Positive pregnancy not yet located", "One-sided pelvic pain", "Shoulder tip pain from blood under the diaphragm", "Light-headedness suggests blood loss", "Ruptured ectopic pregnancy"],
      model: "A ruptured or rupturing ectopic pregnancy. She needs emergency assessment now (ambulance if unstable), resuscitation and gynaecology review; medical abortion medicines do not treat ectopic pregnancy.",
      answerLabel: "Ectopic pregnancy",
      rule: "Positive test, one-sided pain: find the pregnancy first.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 27-year-old woman had unprotected sex 4 days (96 hours) ago. She has a regular cycle and wants the most effective emergency contraception. She has no contraindications to any method.",
      lead: "Which option is most appropriate?",
      options: [
        { text: "Copper intrauterine device", why: "Correct. The most effective method, usable up to 5 days after UPSI, and it then provides ongoing contraception." },
        { text: "Levonorgestrel", why: "Licensed only up to 72 hours, and less effective than the copper IUD.", errorType: "threshold" },
        { text: "Ulipristal acetate", why: "Valid up to 120 hours, but less effective than the copper IUD, which she asked for.", errorType: "discrimination" },
        { text: "Start the combined pill today", why: "Ongoing contraception, not emergency contraception.", errorType: "knowledge" },
        { text: "Pregnancy test and review in three weeks without treatment", why: "Misses the window to prevent pregnancy.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "The copper IUD is the most effective emergency contraception and works up to 5 days after UPSI; levonorgestrel is only for up to 72 hours.",
      rule: "Most effective emergency contraception: copper coil.",
    },
    q4: {
      kind: "investigation",
      stem: "A 30-year-old woman with a positive home pregnancy test asks about abortion. Her last period was about seven weeks ago. She had chlamydia treated three years ago and has had intermittent right-sided pelvic pain for two days.",
      lead: "What is the most important next investigation?",
      options: [
        { text: "Pelvic ultrasound to locate the pregnancy", why: "Correct. Pain and a history of PID raise the risk of ectopic pregnancy, which must be excluded before an abortion pathway." },
        { text: "Blood group alone", why: "Needed, but does not exclude the dangerous diagnosis.", errorType: "sequencing" },
        { text: "Chlamydia NAAT alone", why: "Useful, but the priority is locating the pregnancy.", errorType: "sequencing" },
        { text: "No investigation; proceed with medical abortion", why: "Medical abortion does not treat ectopic pregnancy and could delay its diagnosis.", errorType: "application" },
        { text: "Serum CA-125", why: "Not relevant to locating a pregnancy.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Symptoms or risk factors for ectopic pregnancy mean ultrasound before any abortion treatment.",
      rule: "Pain or risk factors: scan before pills.",
    },
    q5: {
      kind: "management",
      stem: "A 17-year-old asks her GP for help with an abortion. The GP has a conscientious objection to abortion.",
      lead: "What is the most appropriate action for the GP?",
      options: [
        { text: "Explain the objection and promptly arrange for her to see another clinician or self-refer to an abortion service", why: "Correct. A conscientious objector must not obstruct access and must refer on without delay." },
        { text: "Decline and advise her to come back once she has thought it over", why: "Delays care and is directive; the duty to refer remains.", errorType: "application" },
        { text: "Tell her she needs her parents' consent because she is under 18", why: "Over 16 she is presumed to have capacity; under 16 she may consent if competent.", errorType: "knowledge" },
        { text: "Counsel her towards continuing the pregnancy", why: "Counselling must be non-directive.", errorType: "application" },
        { text: "Refuse to discuss contraception", why: "Conscientious objection does not cover contraception or general care.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Doctors may object to taking part in abortion but must tell the patient, refer promptly and never obstruct or delay access.",
      rule: "Object if you must, but refer without delay.",
      safetyCritical: true,
    },
  },
  levels: {
    "Unprotected sex or contraceptive failure in the fertile window": { beginner: "Sex without working contraception" },
    "Emergency contraception delays ovulation or blocks implantation": { beginner: "Emergency contraception can prevent it" },
    "Fertilised egg implants and secretes hCG": { beginner: "A pregnancy settles and makes hormone" },
    "Missed period, nausea, breast tenderness": { beginner: "Late period and feeling sick" },
    "Positive hCG, then gestation and site confirmed": { beginner: "Test, dates and scan" },
    "Non-directive counselling: continue, adoption or abortion": { beginner: "Talking through every option" },
    "Medical or surgical abortion under the legal framework": { beginner: "Tablets or a procedure" },
    "Missed ectopic pregnancy rupturing": { beginner: "A pregnancy in the tube can burst" },
    "Incomplete abortion, infection, haemorrhage or continuing pregnancy": { beginner: "Problems after an abortion" },
  },
  enquiry: {
    opening: "Early medical abortion has moved from hospital wards to homes, with medicines often taken after a remote consultation.",
    questions: [
      {
        question: "Is early medical abortion at home after a remote consultation as safe as in-person care?",
        status: "emerging",
        answer: {
          beginner: "Early evidence suggests that, for early pregnancies, taking abortion tablets at home after a phone or video consultation is generally safe and effective, and many people get care sooner.",
          student: "Observational data from the UK and elsewhere suggest similar effectiveness and low complication rates, with shorter waiting times. The concerns are mis-dating gestation and missing ectopic pregnancy without routine ultrasound, so careful history and selective scanning are key.",
          advanced: "Most evidence comes from service evaluations and cohorts rather than randomised trials, and rare harms such as undiagnosed ectopic pregnancy or later-than-expected gestation need very large numbers to measure; the approach also raises questions about safeguarding and confirming the person is free from coercion when not seen in person.",
        },
        discriminate: "What is the rate of missed ectopic pregnancy or wrongly dated gestation with history-based screening compared with routine ultrasound?",
        limits: "Mostly observational data, with reporting that depends on people returning to services after complications.",
        claims: ["GYP-UPT-010"],
      },
    ],
  },
  sources: [S.cksContraEmerg, S.ng140, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYP-UPT-010", text: "Ovulation, the fertile window, fertilisation, implantation and hCG; how emergency contraceptives act; early pregnancy symptoms; progesterone dependence of early pregnancy and the actions of mifepristone and misoprostol; ectopic pregnancy risk and rupture; complications of abortion; the evidence debate on remote early medical abortion. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYP-UPT-001", text: "NICE NG140 (England): allow self-referral; personal beliefs must not delay access; assessment ideally within 1 week of the request and the abortion within 1 week of assessment, with no compulsory counselling; no anti-D prophylaxis up to 11+6 weeks (2025, following WHO) and anti-D available at the time from 12 weeks; offer an HIV test; no routine antibiotic prophylaxis for medical abortion, but offer it for surgical abortion; offer a choice of medical or surgical abortion up to 23+6 weeks; abortion can be considered before ultrasound shows a yolk sac if there are no features of ectopic pregnancy, with follow-up; home expulsion up to 10+0 weeks; mifepristone then misoprostol usually 24 to 48 hours later up to 10+0 weeks, simultaneous use an option up to 9+0 weeks; cervical priming before surgical abortion; self-assessment with a low-sensitivity or multi-level urine pregnancy test after early medical abortion; implant on the day of surgery or mifepristone, intrauterine method at surgery or soon after expulsion.", source: "nice-ng140", locator: "Recommendations 1.1.1-1.1.8, 1.3.1-1.3.2, 1.4.1-1.4.5, 1.6.1, 1.7.1-1.7.2, 1.8.1-1.8.2, 1.9.1-1.9.2, 1.12.1-1.12.8, 1.14.1-1.14.2, 1.15.1-1.15.5", review: "unreviewed" },
    { id: "GYP-UPT-002", text: "NICE CKS Contraception - emergency (revised October 2025): consider emergency contraception after unprotected sex on any day of a natural cycle, after compromised hormonal contraception, from day 21 after childbirth (unless all lactational amenorrhoea criteria are met) and from day 5 after miscarriage, abortion or ectopic pregnancy. Three methods: copper intrauterine device (Cu-IUD), ulipristal acetate 30 mg and levonorgestrel 1.5 mg, each a single oral dose. Offer the Cu-IUD to all as the most effective method, within 5 days of the first unprotected sex in a cycle or within 5 days of the earliest estimated ovulation; otherwise consider ulipristal acetate (licensed within 120 hours) or levonorgestrel (licensed within 72 hours), taken as soon as possible, as oral methods are ineffective after ovulation. Exclude pregnancy, assess abuse and STI risk, and offer a regular method.", source: "nice-cks-contraception-emergency", locator: "CKS Contraception - emergency: Summary", review: "unreviewed" },
    { id: "GYP-UPT-020", text: "Emergency contraception (copper IUD most effective, up to 5 days after UPSI or earliest expected ovulation; ulipristal up to 120 hours; levonorgestrel up to 72 hours) and starting ongoing contraception; pregnancy testing and dating; ultrasound when gestation is uncertain or ectopic is suspected; same-day assessment for pain or bleeding; non-directive options counselling and self-referral; safeguarding, capacity and competence; the Abortion Act framework in Great Britain with two doctors certifying grounds and a usual 24-week limit for most grounds, different law in Northern Ireland; conscientious objection with a duty to refer; medical and surgical methods; Rhesus status and anti-D per local protocol; STI screening; aftercare and follow-up pregnancy testing; escalation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
