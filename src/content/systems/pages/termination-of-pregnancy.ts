import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Termination of pregnancy (induced abortion). Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass. The legal outline is general and not legal advice;
 * methods, thresholds and aftercare are not yet checked against NICE or other UK guidance.
 */
export const terminationOfPregnancy: TopicPage = {
  slug: "termination-of-pregnancy",
  vignette: {
    text:
      "A 27-year-old woman attends eight weeks after her last period with a positive pregnancy test. The pregnancy was not planned and, after thinking it over, she is certain she does not wish to continue it. She is well, has no pain or bleeding, has had one previous vaginal birth and takes no medicines. She asks what her options are and whether it will affect her having children later.",
    question: "What methods are available at this gestation, and how do the tablets work?",
    reveal:
      "She can choose between medical and surgical abortion. Medical abortion uses mifepristone, which blocks progesterone, followed a day or two later by misoprostol, a prostaglandin that softens the cervix and makes the uterus contract; at this gestation the misoprostol can be taken at home. Surgical abortion at this stage is vacuum aspiration. Both are safe, an uncomplicated abortion does not reduce future fertility, and fertility returns within days, so contraception is arranged at the same visit.",
  },
  summary: {
    beginner:
      "Termination of pregnancy, or abortion, is ending a pregnancy with medicines or a short operation. In Great Britain it is lawful when the conditions of the Abortion Act are met, and most take place early in pregnancy. Tablets block the pregnancy hormone and then make the womb empty itself, like a heavy period or miscarriage. The operation removes the pregnancy by gentle suction. Serious problems are uncommon. Care includes unhurried, non-judgemental information, contraception and clear advice about when to seek help.",
    student:
      "Termination of pregnancy (TOP) in England, Wales and Scotland is governed by the Abortion Act 1967: two registered medical practitioners certify in good faith that a statutory ground applies, most often that the pregnancy has not exceeded 24 weeks and continuing it carries greater risk to the woman's physical or mental health than ending it. There is no gestational limit where there is risk to life, risk of grave permanent injury, or substantial risk of serious fetal abnormality. Northern Ireland has separate regulations. Methods: medical (mifepristone, then misoprostol 24 to 48 hours later) at any gestation, at home in early pregnancy; surgical by vacuum aspiration in the first trimester and dilatation and evacuation later. Assess gestation, exclude features of ectopic pregnancy, check rhesus status when indicated, offer infection screening and plan contraception. Complications: incomplete abortion, continuing pregnancy, haemorrhage, infection, and with surgery cervical trauma and uterine perforation.",
    advanced:
      "Risk rises with gestation, so the main safety intervention is prompt access. Medical regimens work less predictably as the placenta takes over progesterone production and the uterus enlarges, which is why later medical abortion needs repeated prostaglandin doses in hospital and why feticide is considered at advanced gestations. A healthcare professional may conscientiously object to taking part, but must not obstruct access, must ensure prompt referral, and has no exemption from emergency care needed to save life or prevent grave injury.",
  },
  normal: {
    beginner:
      "In early pregnancy the hormone progesterone keeps the womb lining thick, the womb muscle quiet and the neck of the womb firmly closed, so the pregnancy stays attached and grows.",
    student:
      "Human chorionic gonadotrophin (hCG) from the trophoblast maintains the corpus luteum, which secretes progesterone until the placenta takes over late in the first trimester. Progesterone sustains the decidua, suppresses myometrial contractility and prostaglandin sensitivity, and keeps the cervix closed.",
    advanced:
      "Progesterone withdrawal, natural or pharmacological, increases decidual prostaglandin release and myometrial gap junctions and oxytocin and prostaglandin receptors, converting a quiescent uterus into one that responds to a small prostaglandin dose.",
  },
  keyPoints: [
    "Lawful in Great Britain under the Abortion Act 1967 when two doctors certify a statutory ground.",
    "Medical abortion: mifepristone (anti-progesterone), then misoprostol (prostaglandin).",
    "Surgical: vacuum aspiration early, dilatation and evacuation later.",
    "Earlier is safer: avoid delay in referral.",
    "Heavy bleeding, fever or persisting pregnancy symptoms afterwards need review.",
    "Fertility returns within days: arrange contraception at the time.",
  ],
  mechanism: [
    {
      id: "mifepristone",
      kind: "trigger",
      label: "Mifepristone blocks progesterone receptors",
      why: {
        beginner: "The first tablet stops the pregnancy hormone progesterone from working.",
        student: "A competitive progesterone receptor antagonist given first. In surgical abortion the equivalent first step is cervical priming followed by mechanical evacuation.",
      },
      claims: ["GYN-TOP-010"],
    },
    {
      id: "decidua",
      kind: "process",
      label: "Decidua breaks down, cervix softens, myometrium sensitised",
      from: [{ id: "mifepristone", verb: "removes progesterone support, so", type: "causes" }],
      predict: "Mifepristone alone often does not empty the uterus. What does it change about the uterus's response to the second medicine?",
      why: {
        beginner: "Without progesterone the lining loosens, the neck of the womb softens and the womb muscle becomes ready to squeeze.",
        student: "Decidual necrosis and detachment of the trophoblast, release of endogenous prostaglandins, cervical ripening and a marked rise in myometrial sensitivity to prostaglandin.",
      },
      claims: ["GYN-TOP-010"],
    },
    {
      id: "misoprostol",
      kind: "process",
      label: "Misoprostol induces uterine contractions",
      from: [{ id: "decidua", verb: "after 24 to 48 hours is followed by misoprostol, which", type: "causes" }],
      why: {
        beginner: "The second medicine makes the primed womb contract and the neck of the womb open.",
        student: "A prostaglandin E1 analogue given by the vaginal, buccal or sublingual route. Repeated doses are needed at later gestations.",
      },
      claims: ["GYN-TOP-020"],
    },
    {
      id: "expulsion",
      kind: "symptom",
      label: "Cramping pain and bleeding as the pregnancy is expelled",
      from: [{ id: "misoprostol", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Strong period-like cramps and bleeding with clots start within hours. The heaviest part lasts a few hours; lighter bleeding continues for a week or two.",
        student: "Expulsion usually occurs within hours of misoprostol. Prostaglandin effects also cause nausea, vomiting, diarrhoea and shivering. Analgesia is planned in advance.",
      },
      claims: ["GYN-TOP-010"],
    },
    {
      id: "hcg",
      kind: "lab",
      label: "Falling hCG; pregnancy test becomes negative",
      from: [{ id: "expulsion", verb: "is confirmed over weeks by", type: "reveals" }],
      why: {
        beginner: "Once the pregnancy tissue has gone, the pregnancy hormone fades and a test turns negative.",
        student: "hCG falls rapidly but may be detectable for a few weeks, so success after early medical abortion at home is checked with a low-sensitivity urine test or self-assessment at an agreed interval, not an ordinary test done too soon.",
      },
      claims: ["GYN-TOP-020"],
    },
    {
      id: "retained",
      kind: "complication",
      label: "Incomplete abortion or continuing pregnancy",
      from: [{ id: "misoprostol", verb: "if expulsion is partial or fails leaves", type: "risk" }],
      why: {
        beginner: "Sometimes some tissue stays behind, or rarely the pregnancy carries on. Bleeding continues or pregnancy symptoms persist.",
        student: "Retained products cause prolonged or heavy bleeding and pain; managed expectantly, with further misoprostol or by surgical evacuation. Continuing pregnancy is uncommon and more likely with medical than surgical methods.",
      },
      claims: ["GYN-TOP-010"],
    },
    {
      id: "haemorrhage",
      kind: "complication",
      label: "Haemorrhage",
      from: [
        { id: "retained", verb: "prevents the uterus contracting down, causing", type: "risk" },
        { id: "expulsion", verb: "is occasionally excessive, causing", type: "risk" },
      ],
      why: {
        beginner: "Rarely bleeding is much heavier than expected and needs urgent treatment.",
        student: "Risk rises with gestation. Causes are retained tissue, atony and, after surgery, cervical or uterine trauma. Treat with resuscitation, uterotonics and evacuation.",
      },
      claims: ["GYN-TOP-010"],
    },
    {
      id: "infection",
      kind: "complication",
      label: "Post-abortion infection",
      from: [{ id: "retained", verb: "and an open cervix allow", type: "risk" }],
      why: {
        beginner: "Germs can climb into the womb while the neck of the womb is open, causing fever, pain and smelly discharge.",
        student: "Endometritis, more likely with untreated chlamydia or gonorrhoea and with retained tissue; it can progress to pelvic inflammatory disease. Screening, and antibiotic prophylaxis for surgical procedures, reduce it.",
      },
      claims: ["GYN-TOP-010"],
    },
    {
      id: "trauma",
      kind: "complication",
      label: "Surgical route: cervical injury or uterine perforation",
      from: [{ id: "mifepristone", verb: "is replaced in surgical abortion by instrumentation, which risks", type: "risk" }],
      why: {
        beginner: "With the operation there is a small chance of damaging the neck or wall of the womb.",
        student: "Rare; reduced by cervical priming and experienced operators. Perforation may injure bowel or vessels and need laparoscopy. Anaesthetic risks also apply.",
      },
      claims: ["GYN-TOP-010"],
    },
  ],
  mindMap: [
    { label: "Legal framework (Great Britain)", items: ["Abortion Act 1967", "Two doctors certify in good faith", "Most under 24 weeks on health grounds", "No limit: risk to life, grave injury, serious fetal abnormality", "Approved premises or home for early medical", "Conscientious objection with duty to refer"] },
    { label: "Assessment", items: ["Gestation", "Features of ectopic pregnancy", "Rhesus status when indicated", "Infection screening", "Venous thromboembolism risk", "Safeguarding and coercion", "Contraception plan"] },
    { label: "Medical", items: ["Mifepristone", "Misoprostol", "Home in early pregnancy", "Hospital with repeated doses later"] },
    { label: "Surgical", items: ["Vacuum aspiration", "Dilatation and evacuation", "Cervical priming", "Local anaesthesia, sedation or general anaesthesia"] },
    { label: "Complications", items: ["Incomplete abortion", "Continuing pregnancy", "Haemorrhage", "Infection", "Cervical trauma", "Uterine perforation"] },
    { label: "Aftercare", items: ["Expected bleeding pattern", "Warning signs", "Pregnancy test at agreed interval", "Contraception", "Emotional support"] },
  ],
  presentation: {
    symptoms: [
      { text: "Request to end a pregnancy, often early in the first trimester", node: "mifepristone", presents: ["unintended-pregnancy-and-termination"] },
      { text: "Expected after treatment: cramping pain and bleeding heavier than a period, settling over one to two weeks", node: "expulsion", presents: ["abnormal-vaginal-bleeding", "pelvic-pain"] },
      { text: "Warning: soaking pads rapidly, passing large clots, feeling faint", node: "haemorrhage" },
      { text: "Warning: fever, offensive discharge, worsening lower abdominal pain", node: "infection", presents: ["fever", "vaginal-discharge"] },
      { text: "Warning: little or no bleeding after misoprostol, or pregnancy symptoms that persist", node: "retained" },
      { text: "Request for contraception afterwards", node: "hcg", presents: ["contraception-request-advice"] },
    ],
    signs: [
      { text: "Usually a well woman with a uterus appropriate for dates", node: "mifepristone" },
      { text: "Tachycardia, hypotension and ongoing heavy loss in haemorrhage", node: "haemorrhage" },
      { text: "Uterine tenderness and pyrexia in infection", node: "infection" },
      { text: "Abdominal pain with peritonism after a surgical procedure suggests perforation", node: "trauma" },
    ],
    labs: [
      { text: "Positive pregnancy test before; low-sensitivity urine test negative at the agreed interval after", node: "hcg", claims: ["GYN-TOP-020"] },
      { text: "Haemoglobin if anaemia is suspected or bleeding is heavy; rhesus D group when indicated", node: "haemorrhage", claims: ["GYN-TOP-001", "GYN-TOP-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and gestation from the last menstrual period; examination if indicated",
        shows: {
          beginner: "How far along the pregnancy is decides which methods are suitable.",
          student: "Gestation determines method and setting. Routine ultrasound is not required when dates are certain and there are no features of ectopic pregnancy.",
        },
        node: "mifepristone",
        claims: ["GYN-TOP-020"],
      },
      { test: "Assessment for ectopic risk, medical conditions, venous thromboembolism risk, safeguarding and whether the decision is the woman's own", shows: "Identifies who needs a scan first, a hospital setting, thromboprophylaxis or extra support. Under-16s are assessed for capacity to consent and for safeguarding.", node: "mifepristone", claims: ["GYN-TOP-020"] },
    ],
    confirmatory: [
      { test: "Ultrasound when dates are uncertain or there is pain, bleeding or a risk factor for ectopic pregnancy", shows: "Confirms an intrauterine pregnancy and its gestation.", node: "mifepristone", claims: ["GYN-TOP-001", "GYN-TOP-020"] },
      { test: "Rhesus D group from 12 weeks; an HIV test offered routinely, with screening for chlamydia, gonorrhoea and syphilis; haemoglobin if indicated", shows: "Since 2025, NICE follows the WHO guideline: no anti-D prophylaxis for rhesus D negative women having an abortion up to 11+6 weeks; from 12 weeks anti-D must be available at the time of the abortion. Treating infection lowers the risk of post-abortion endometritis.", node: "infection", claims: ["GYN-TOP-001", "GYN-TOP-020"] },
    ],
    definitive: [
      { test: "Follow-up low-sensitivity urine pregnancy test or structured self-assessment after early medical abortion; ultrasound if retained tissue or continuing pregnancy is suspected", shows: "Confirms that the pregnancy has ended.", node: "hcg", claims: ["GYN-TOP-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Respond without judgement or delay: give balanced information on the options (continuing, adoption, abortion) and refer or allow self-referral to an abortion service promptly", claims: ["GYN-TOP-001", "GYN-TOP-020"] },
      { action: "A professional with a conscientious objection says so, makes sure the woman can see another practitioner without delay, and still provides emergency care", claims: ["GYN-TOP-001", "GYN-TOP-020"] },
    ],
    firstLine: [
      {
        action: "Medical abortion: oral mifepristone, then misoprostol usually 24 to 48 hours later up to 10+0 weeks (both at the same time is an option up to 9+0 weeks), with expulsion at home offered; planned analgesia and anti-emetics",
        detail: "In early pregnancy (up to about 10 weeks) the medicines can be taken at home after a consultation. Later, misoprostol is given in repeated doses in a clinic or hospital.",
        claims: ["GYN-TOP-001", "GYN-TOP-020"],
      },
      { action: "Surgical abortion: vacuum aspiration up to about 14 weeks under local anaesthesia, sedation or general anaesthesia, with cervical priming (misoprostol) and antibiotic prophylaxis; antibiotics are not routinely given for medical abortion", claims: ["GYN-TOP-001", "GYN-TOP-020"] },
    ],
    definitive: [
      { action: "Later gestations: dilatation and evacuation by a specialist operator after cervical preparation, or medical induction in hospital; feticide is considered at advanced gestations", claims: ["GYN-TOP-020"] },
      { action: "Contraception: discuss before the procedure and start at the time; an implant or injection can begin with mifepristone and an intrauterine method can be fitted at surgery or once medical abortion is complete", claims: ["GYN-TOP-001"] },
      { action: "Aftercare: explain expected bleeding, how to use the follow-up test, a 24-hour contact number, and the availability of emotional support; most women do not have lasting psychological harm", claims: ["GYN-TOP-020"] },
    ],
    escalation: [
      { action: "Retained tissue: expectant care, further misoprostol or surgical evacuation according to bleeding and preference", claims: ["GYN-TOP-020"] },
      { action: "Heavy bleeding, sepsis or suspected perforation: resuscitate, give uterotonics and broad-spectrum antibiotics as needed, and arrange urgent gynaecology review for evacuation or laparoscopy", claims: ["GYN-TOP-020"] },
    ],
  },
  reasoning: [
    { answer: "Progesterone keeps the decidua intact, the myometrium quiet and the cervix closed, so the pregnancy stays implanted." },
    { answer: "Treatment deliberately removes that support: mifepristone blocks progesterone and misoprostol makes the uterus contract, or the pregnancy is removed surgically." },
    { answer: "The uterus empties with pain and bleeding; if it empties incompletely, bleeding continues and infection can follow." },
    { answer: "A woman requesting abortion, usually well; afterwards, expected bleeding or one of the warning patterns." },
    { answer: "Before: ectopic pregnancy, miscarriage already under way, uncertain dates. After: retained tissue, infection, continuing or ectopic pregnancy." },
    { answer: "Soaking pads rapidly, fainting, fever, offensive discharge, severe or one-sided pain, or no bleeding after misoprostol." },
    { answer: "Offer the method the woman prefers that is suitable for the gestation, as early as possible, with infection prevention, analgesia and contraception built in." },
    { answer: "Gestation, features of ectopic pregnancy, medical conditions, the woman's preference and safeguarding concerns change the method and setting." },
  ],
  twist: {
    change: "A week after taking misoprostol at home the same woman has had only light spotting, and now has sharp left-sided pelvic pain and shoulder-tip pain.",
    consequence: "Little bleeding after misoprostol with unilateral pain suggests the pregnancy was not in the uterus. A ruptured ectopic pregnancy must be excluded as an emergency with resuscitation, urgent ultrasound and gynaecology review.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why mifepristone is given before misoprostol in medical abortion.",
      prompt: "What does progesterone normally do to the uterus?",
      keyPoints: ["Progesterone maintains decidua and keeps myometrium quiescent", "Mifepristone blocks progesterone receptors", "Decidua detaches, cervix softens, sensitivity to prostaglandin rises", "Misoprostol then produces effective contractions and expulsion"],
      model: "Progesterone sustains the decidua, keeps the cervix closed and makes the myometrium unresponsive. Mifepristone blocks its receptor, so the decidua breaks down, the cervix ripens and the muscle becomes far more sensitive to prostaglandin. Misoprostol given a day or two later then causes strong contractions that expel the pregnancy, with a higher success rate than either medicine alone.",
      rule: "Block progesterone first, then contract.",
    },
    q2: {
      kind: "recognition",
      stem: "Five days after a surgical abortion at 11 weeks a woman has a temperature of 38.4 °C, lower abdominal pain, an offensive discharge and a tender uterus. Bleeding is light.",
      prompt: "What complication is this and what is needed?",
      keyPoints: ["Post-abortion endometritis", "Possibly with retained tissue", "Swabs and broad-spectrum antibiotics", "Ultrasound and evacuation if tissue is retained"],
      model: "Post-abortion infection of the uterus. She needs assessment for sepsis, swabs, broad-spectrum antibiotics and an ultrasound for retained tissue, with evacuation if present.",
      answerLabel: "Post-abortion endometritis",
      rule: "Fever and discharge after abortion: infection, look for retained tissue.",
    },
    q3: {
      kind: "management",
      stem: "A 30-year-old woman who is seven weeks pregnant asks her GP for referral for an abortion. The GP has a conscientious objection to abortion.",
      lead: "What should the GP do?",
      options: [
        { text: "Tell her of the objection and ensure she can promptly see another practitioner or self-refer to an abortion service", why: "Correct. Objection is permitted, but the woman must not be delayed or obstructed." },
        { text: "Explain personal moral views and ask her to reconsider for two weeks", why: "Imposes personal beliefs and causes harmful delay.", errorType: "application" },
        { text: "Decline and end the consultation", why: "Leaves her without access to care.", errorType: "knowledge" },
        { text: "Refer her for counselling as a condition of onward referral", why: "Counselling is offered, never compulsory.", errorType: "application" },
        { text: "Ask her partner to attend to give consent", why: "The decision and consent are the woman's alone.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Conscientious objection covers participation in the treatment itself, not the duty to make sure the patient is seen without delay.",
      rule: "Object if you must, never obstruct.",
    },
    q4: {
      kind: "management",
      stem: "A woman is eight weeks pregnant by certain dates, has no pain or bleeding and no risk factors for ectopic pregnancy. She wants an abortion and would prefer to avoid an operation and to be at home.",
      lead: "Which option is most appropriate?",
      options: [
        { text: "Mifepristone followed by misoprostol, taken at home", why: "Correct. Early medical abortion at home is suitable at this gestation." },
        { text: "Dilatation and evacuation", why: "A second-trimester surgical method.", errorType: "threshold" },
        { text: "Misoprostol alone followed by inpatient observation", why: "Less effective than the combined regimen and admission is unnecessary.", errorType: "mechanism" },
        { text: "Wait until 12 weeks so that an ultrasound can confirm dates", why: "Delay raises risk; a scan is not required with certain dates and no symptoms.", errorType: "sequencing" },
        { text: "Methotrexate injection", why: "A treatment for selected ectopic pregnancies, not the standard regimen.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Method follows gestation and preference; earlier treatment is safer.",
      rule: "Early and at home: mifepristone then misoprostol.",
    },
    q5: {
      kind: "discrimination",
      stem: "Three weeks after early medical abortion a woman reports bleeding that has never stopped, with clots and cramps. She is afebrile with a normal pulse. Her low-sensitivity urine pregnancy test is positive.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Retained products of conception", why: "Correct. Persistent bleeding and a still-positive test point to incomplete abortion; ultrasound will clarify." },
        { text: "Normal return of menstruation", why: "The first period comes after bleeding has settled, and the test would be negative.", errorType: "discrimination" },
        { text: "Post-abortion endometritis", why: "There is no fever, tenderness or discharge described.", errorType: "reading" },
        { text: "Uterine perforation", why: "A complication of instrumentation, and she had no surgery.", errorType: "mechanism" },
        { text: "Effect of starting the progestogen-only pill", why: "Can cause irregular spotting but not a positive pregnancy test.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Ongoing bleeding with a positive follow-up test means tissue remains, or rarely the pregnancy continues.",
      rule: "Still bleeding, still positive: retained tissue.",
    },
  },
  levels: {
    "Mifepristone blocks progesterone receptors": { beginner: "First tablet blocks the pregnancy hormone" },
    "Decidua breaks down, cervix softens, myometrium sensitised": { beginner: "Lining loosens and the womb gets ready to squeeze" },
    "Misoprostol induces uterine contractions": { beginner: "Second medicine makes the womb contract" },
    "Cramping pain and bleeding as the pregnancy is expelled": { beginner: "Cramps and bleeding as the womb empties" },
    "Falling hCG; pregnancy test becomes negative": { beginner: "Pregnancy test turns negative" },
    "Incomplete abortion or continuing pregnancy": { beginner: "Some tissue stays, or rarely the pregnancy continues" },
    "Haemorrhage": { beginner: "Very heavy bleeding" },
    "Post-abortion infection": { beginner: "Infection in the womb" },
    "Surgical route: cervical injury or uterine perforation": { beginner: "The operation can rarely injure the womb" },
  },
  enquiry: {
    opening: "Two medicines given a day or two apart work far better than either alone.",
    questions: [
      {
        question: "Why does the interval between mifepristone and misoprostol matter?",
        status: "established",
        answer: {
          beginner: "The first tablet needs time to loosen the lining and prepare the womb. Giving the second medicine after that wait means a smaller amount works better.",
          student: "Blocking the progesterone receptor changes gene expression in decidua and myometrium, which takes many hours: endogenous prostaglandin rises, the cervix ripens and the muscle gains receptors and gap junctions. Misoprostol given after this priming is more effective and acts faster.",
          advanced: "Shorter or simultaneous dosing has been studied because it is more convenient; it works, but the trade-off between convenience, efficacy and time to expulsion varies with gestation and route, and the optimal interval for every setting is not fixed.",
        },
        discriminate: "Comparing complete abortion rates at different intervals, at the same gestation and misoprostol route, separates the effect of priming time from the effect of dose.",
        limits: "Evidence is strongest in early pregnancy; data at later gestations and for home use at the upper limits are thinner.",
        claims: ["GYN-TOP-010", "GYN-TOP-020"],
      },
    ],
  },
  sources: [S.ng140, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYN-TOP-010", text: "Progesterone maintenance of early pregnancy; mifepristone as progesterone receptor antagonist; decidual breakdown, cervical ripening and prostaglandin sensitisation; misoprostol-induced contractions and expulsion; fall of hCG; complications of medical and surgical abortion and why risk rises with gestation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYN-TOP-001", text: "NICE NG140 (England): allow self-referral; personal beliefs must not delay access; assessment ideally within 1 week of the request and the abortion within 1 week of assessment, with no compulsory counselling; no anti-D prophylaxis up to 11+6 weeks (2025, following WHO) and anti-D available at the time from 12 weeks; offer an HIV test; no routine antibiotic prophylaxis for medical abortion, but offer it for surgical abortion; offer a choice of medical or surgical abortion up to 23+6 weeks; abortion can be considered before ultrasound shows a yolk sac if there are no features of ectopic pregnancy, with follow-up; home expulsion up to 10+0 weeks; mifepristone then misoprostol usually 24 to 48 hours later up to 10+0 weeks, simultaneous use an option up to 9+0 weeks; cervical priming before surgical abortion; self-assessment with a low-sensitivity or multi-level urine pregnancy test after early medical abortion; implant on the day of surgery or mifepristone, intrauterine method at surgery or soon after expulsion.", source: "nice-ng140", locator: "Recommendations 1.1.1-1.1.8, 1.3.1-1.3.2, 1.4.1-1.4.5, 1.6.1, 1.7.1-1.7.2, 1.8.1-1.8.2, 1.9.1-1.9.2, 1.12.1-1.12.8, 1.14.1-1.14.2, 1.15.1-1.15.5", review: "unreviewed" },
    { id: "GYN-TOP-020", text: "Outline of the Abortion Act 1967 (two doctors, 24-week limit for the commonest ground, grounds without limit, separate Northern Ireland regulations) and conscientious objection with duty to refer; examination; haemoglobin; dilatation and evacuation and feticide at later gestations; aftercare advice; retained tissue and complications. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
