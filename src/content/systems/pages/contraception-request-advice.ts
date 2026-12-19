import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Contraception request or advice: the consultation as a decision pathway (pregnancy risk and emergency
 * contraception, medical eligibility, safeguarding, choosing a method by how it works) and what goes wrong when a
 * step is missed. Teaching draft, not clinically reviewed. Eligibility, method and emergency contraception points come
 * from general UK teaching and have not yet been checked against UK guidance (including the UK Medical Eligibility
 * Criteria).
 */
export const contraceptionRequestAdvice: TopicPage = {
  slug: "contraception-request-advice",
  vignette: {
    text:
      "A 36-year-old woman asks her GP to start the combined pill. She smokes and gets migraine headaches that begin with zigzag lines in her vision for 20 minutes. Her last period started 10 days ago and she had unprotected sex 3 days ago. Blood pressure is normal.",
    question: "What must be addressed before choosing a method, and what would you offer?",
    reveal:
      "Two things come first. She may need emergency contraception: unprotected sex 3 days ago around mid-cycle, so a copper intrauterine device (most effective) or oral emergency contraception should be offered today. Second, the combined pill is unsuitable: migraine with aura is a contraindication to oestrogen because of stroke risk, and smoking at 35 or over adds to it. Progestogen-only and non-hormonal methods are safe options; long-acting reversible contraception (LARC) such as an implant, a levonorgestrel intrauterine system or a copper coil is the most effective. A copper coil fitted now would serve as both emergency and ongoing contraception.",
  },
  summary: {
    beginner:
      "When someone asks for contraception, the first questions are whether they might already be pregnant or need the morning-after pill or coil. Then the clinician checks whether any method would be unsafe for them, talks about what matters to them, and explains the options. Long-acting methods such as the implant and the coil work best because they do not rely on remembering.",
    student:
      "Structure the consultation: (1) pregnancy risk and need for emergency contraception (EC); (2) medical history against the UK Medical Eligibility Criteria (UKMEC), especially for oestrogen (migraine with aura, venous thromboembolism (VTE) history or thrombophilia, smoking at 35 or over, uncontrolled hypertension, current breast cancer); (3) interacting medicines, such as enzyme inducers; (4) safeguarding and competence, using Fraser guidelines under 16; (5) sexually transmitted infection (STI) risk and condoms; (6) preferences about bleeding, reversibility and future fertility. LARC (copper intrauterine device (Cu-IUD), levonorgestrel intrauterine system (LNG-IUS), etonogestrel implant) is more effective in typical use than pills. Check blood pressure and body mass index (BMI) before combined hormonal contraception (CHC).",
    advanced:
      "Perfect-use and typical-use failure differ widely for user-dependent methods and hardly at all for LARC, which is why effectiveness counselling should use typical-use figures. Oral EC works by delaying ovulation, so it fails if the LH surge has already begun; the Cu-IUD works after ovulation as well (toxic to gametes and preventing implantation), which is why it is the most effective EC. Enzyme inducers reduce the effectiveness of oral methods and the implant but not of intrauterine methods or progestogen injection.",
  },
  normal: {
    beginner: "Pregnancy needs an egg to be released, sperm to reach it, and the fertilised egg to settle in the womb lining. Each contraceptive blocks one or more of those steps.",
    student:
      "Ovulation follows a mid-cycle LH surge triggered by rising oestradiol. Sperm survive in the female tract for up to several days and the egg for about a day, so the fertile window spans the days before ovulation. Cervical mucus becomes thin and penetrable around ovulation under oestrogen and thick under progesterone.",
    advanced: "Exogenous oestrogen and progestogen suppress GnRH, FSH and LH by negative feedback, preventing follicle selection and the LH surge; progestogens also thicken mucus and thin the endometrium.",
  },
  keyPoints: [
    "First ask: could she be pregnant, and does she need emergency contraception today?",
    "Check eligibility for oestrogen: migraine with aura, VTE history, smoking at 35 or over, hypertension, breast cancer.",
    "Ask about enzyme-inducing medicines; intrauterine methods and the injection are unaffected.",
    "Offer LARC: it is the most effective in real-world use.",
    "Under 16: assess competence (Fraser guidelines) and safeguarding; always discuss STIs and condoms.",
  ],
  mechanism: [
    {
      id: "request",
      kind: "trigger",
      label: "Sexually active person wishes to avoid pregnancy",
      why: {
        beginner: "Someone who could become pregnant asks for advice on preventing it.",
        student: "A request may be routine, follow a missed pill or unprotected sex, or come after childbirth, an abortion or a change in health.",
      },
      claims: ["GYP-CON-010"],
    },
    {
      id: "risk",
      kind: "process",
      label: "Pregnancy risk and need for emergency contraception assessed",
      from: [{ id: "request", verb: "first requires", type: "causes" }],
      why: {
        beginner: "The first job is to check she is not already pregnant and whether a recent risk needs emergency treatment.",
        student: "Date of last period, unprotected sex since, missed pills. Cu-IUD up to 5 days after unprotected sex (or up to 5 days after the earliest expected ovulation); ulipristal acetate within 120 hours; levonorgestrel within 72 hours.",
      },
      claims: ["GYP-CON-020"],
    },
    {
      id: "elig",
      kind: "process",
      label: "Medical eligibility, medicines and safeguarding checked",
      from: [{ id: "risk", verb: "is followed by", type: "causes" }],
      predict: "Why does migraine with aura rule out oestrogen-containing contraception?",
      why: {
        beginner: "Some health problems make certain methods unsafe, some medicines stop them working, and young people need extra care.",
        student: "Oestrogen increases clotting factor production and VTE and ischaemic stroke risk. Contraindications include migraine with aura, past VTE or known thrombophilia, smoking at 35 or over, uncontrolled hypertension and current breast cancer. Enzyme inducers (carbamazepine, rifampicin, St John's wort) reduce effectiveness. Under 16: competence and safeguarding.",
      },
      claims: ["GYP-CON-010", "GYP-CON-020"],
    },
    {
      id: "larc",
      kind: "process",
      label: "LARC prevents fertilisation independent of the user (implant, IUS, copper IUD)",
      from: [{ id: "elig", verb: "guides choice of", type: "causes" }],
      why: {
        beginner: "Long-acting methods are fitted once and work for years without needing to be remembered.",
        student: "The etonogestrel implant inhibits ovulation; the LNG-IUS mainly thickens mucus and thins the endometrium; the Cu-IUD is toxic to sperm and eggs and prevents implantation. All are rapidly reversible.",
      },
      claims: ["GYP-CON-010"],
    },
    {
      id: "user",
      kind: "process",
      label: "User-dependent hormones suppress ovulation or thicken mucus (pill, patch, ring, injection)",
      from: [{ id: "elig", verb: "guides choice of", type: "causes" }],
      why: {
        beginner: "Pills, patches, rings and injections stop eggs being released, but rely on regular use.",
        student: "CHC suppresses ovulation by negative feedback. Desogestrel progestogen-only pill inhibits ovulation; traditional progestogen-only pills mainly thicken mucus. Medroxyprogesterone acetate injection inhibits ovulation but can reduce bone density and delay return of fertility.",
      },
      claims: ["GYP-CON-010"],
    },
    {
      id: "checks",
      kind: "lab",
      label: "Blood pressure, BMI and pregnancy test where needed",
      from: [{ id: "elig", verb: "is completed by", type: "reveals" }],
      why: {
        beginner: "Simple checks make sure the chosen method is safe to start.",
        student: "Blood pressure and BMI before and during CHC; pregnancy test if there is any chance of pregnancy; STI testing before an intrauterine method if at risk.",
      },
      claims: ["GYP-CON-020"],
    },
    {
      id: "bleed",
      kind: "symptom",
      label: "Unscheduled bleeding and other side effects",
      from: [
        { id: "larc", verb: "commonly causes", type: "causes" },
        { id: "user", verb: "commonly causes", type: "causes" },
      ],
      why: "Irregular bleeding is the commonest reason for stopping progestogen-only methods; the Cu-IUD can make periods heavier. Persistent or new bleeding needs a check for pregnancy, STI and cervical screening status.",
      claims: ["GYP-CON-010"],
    },
    {
      id: "fail",
      kind: "complication",
      label: "Unintended pregnancy from missed pills, late injections or interacting medicines",
      from: [
        { id: "user", verb: "can fail, causing", type: "risk" },
        { id: "risk", verb: "if missed, leads to", type: "risk" },
      ],
      why: "User-dependent methods fail far more often in typical use than LARC. Missing the need for EC or prescribing an affected method alongside an enzyme inducer leads to avoidable pregnancy.",
      claims: ["GYP-CON-010"],
    },
    {
      id: "clot",
      kind: "complication",
      label: "VTE or stroke with oestrogen in an ineligible patient",
      from: [{ id: "elig", verb: "if overlooked, risks", type: "risk" }],
      why: "The absolute risk of VTE on CHC is small but higher than baseline, and rises steeply with additional risk factors such as obesity, immobility, thrombophilia, smoking with age, and migraine with aura (for stroke).",
      claims: ["GYP-CON-010"],
    },
  ],
  mindMap: [
    { label: "Long-acting reversible", items: ["Etonogestrel implant", "Levonorgestrel intrauterine system", "Copper intrauterine device", "Medroxyprogesterone injection"] },
    { label: "User-dependent hormonal", items: ["Combined pill", "Combined patch and vaginal ring", "Progestogen-only pill"] },
    { label: "Non-hormonal and permanent", items: ["Male and female condoms", "Diaphragm", "Fertility awareness", "Vasectomy", "Female sterilisation"] },
    { label: "Emergency", items: ["Copper IUD (most effective)", "Ulipristal acetate", "Levonorgestrel"] },
    { label: "Red flags", items: ["Possible pregnancy", "Migraine with aura", "VTE history", "Smoker aged 35 or over", "Safeguarding concern", "Enzyme-inducing medicines"] },
    { label: "Key checks", items: ["Last period and unprotected sex", "Blood pressure", "BMI", "Pregnancy test", "STI risk", "Medicines list"] },
  ],
  presentation: {
    symptoms: [
      { text: "Unprotected sex or missed pills since the last period", node: "risk", presents: ["unintended-pregnancy-and-termination"] },
      { text: "Migraine with aura, past clot, breast cancer or smoking", node: "elig" },
      { text: "Medicines for epilepsy, tuberculosis or HIV, or St John's wort", node: "elig" },
      { text: "Bleeding between periods or after sex on a method", node: "bleed", presents: ["abnormal-vaginal-bleeding"] },
      { text: "Heavy or painful periods that a method could also help", node: "larc", presents: ["dysmenorrhea"] },
      { text: "New partner, vaginal discharge or genital symptoms", node: "checks", presents: ["vaginal-discharge", "urethral-discharge-and-genital-ulcers-warts"] },
    ],
    signs: [
      { text: "Raised blood pressure", node: "checks", presents: ["high-blood-pressure"] },
      { text: "High BMI", node: "checks" },
      { text: "Unilateral calf swelling or breathlessness on CHC", node: "clot", presents: ["swollen-limb-s", "breathlessness"] },
    ],
    labs: [
      { text: "Positive pregnancy test", node: "fail", claims: ["GYP-CON-020"] },
      { text: "Positive chlamydia or gonorrhoea test before an intrauterine method", node: "checks", claims: ["GYP-CON-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History: last period, unprotected sex, current method and missed doses",
        shows: {
          beginner: "Finds out whether she could be pregnant or needs emergency contraception.",
          student: "Defines the window for EC and whether a method can be started today (quick start) with a follow-up pregnancy test.",
        },
        node: "risk",
        claims: ["GYP-CON-020"],
      },
      { test: "Medical, family and medicines history against UKMEC; safeguarding and competence", shows: "Which methods are safe; whether the young person is competent and safe.", node: "elig", claims: ["GYP-CON-001", "GYP-CON-020"] },
    ],
    confirmatory: [
      { test: "Blood pressure and BMI", shows: "Eligibility for CHC.", node: "checks", claims: ["GYP-CON-020"] },
      { test: "Pregnancy test when there is a risk of pregnancy", shows: "Excludes established pregnancy; repeat after quick start.", node: "checks", claims: ["GYP-CON-001"] },
    ],
    definitive: [
      { test: "STI testing for those at risk, especially before an intrauterine method", shows: "Treats infection and reduces the risk of pelvic infection at insertion.", node: "checks", claims: ["GYP-CON-001", "GYP-CON-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Offer emergency contraception when needed: Cu-IUD first as the most effective; otherwise ulipristal acetate or levonorgestrel within their time windows; start ongoing contraception", claims: ["GYP-CON-002"] },
      { action: "Safeguarding concern in a young person, or signs of coercion: follow local safeguarding procedures", claims: ["GYP-CON-001", "GYP-CON-020"] },
    ],
    firstLine: [
      { action: "Discuss all suitable methods, leading with effectiveness in typical use; offer LARC", claims: ["GYP-CON-001", "GYP-CON-020"] },
      { action: "Avoid oestrogen where contraindicated (migraine with aura, VTE history, smoker aged 35 or over, uncontrolled hypertension, breast cancer); offer progestogen-only or non-hormonal methods", claims: ["GYP-CON-020"] },
      { action: "With enzyme inducers: choose an intrauterine method or the injection", claims: ["GYP-CON-020"] },
    ],
    definitive: [
      { action: "Explain how to use the method, what to do after missed doses, expected bleeding changes and when to seek help; advise condoms to reduce STI risk", claims: ["GYP-CON-020"] },
      { action: "Review CHC users with blood pressure and BMI checks; review side effects and changing needs (age, health, plans for pregnancy)", claims: ["GYP-CON-020"] },
    ],
    escalation: [
      { action: "Complex medical conditions or difficult device fitting or removal: specialist sexual and reproductive health services. Requests for sterilisation or vasectomy: counsel on permanence and refer", claims: ["GYP-CON-020"] },
    ],
  },
  reasoning: [
    { answer: "Ovulation, sperm transport through cervical mucus, fertilisation and implantation are the steps any method can block." },
    { answer: "Hormones suppress ovulation or thicken mucus; copper is toxic to gametes; barriers block sperm; user error, interacting medicines and missed EC defeat them." },
    { answer: "Unintended pregnancy if the method fails or is missed; VTE or stroke if oestrogen is given to someone ineligible; bleeding side effects that lead people to stop." },
    { answer: "The request: routine, after unprotected sex or missed pills, postpartum or after an abortion, or wanting to change method." },
    { answer: "Situations to recognise, most common first: routine method choice, need for EC, side effects on a method, and, most dangerous, a contraindication to oestrogen or a safeguarding concern." },
    { answer: "Possible pregnancy, migraine with aura, VTE history, smoking at 35 or over, hypertension, enzyme inducers, coercion or a safeguarding concern in a young person." },
    { answer: "Exclude pregnancy and give EC if needed, check eligibility, lead with LARC, then match the method to the person's priorities." },
    { answer: "Age and smoking, new migraine with aura, a new medicine, a raised blood pressure, or a wish for pregnancy change the method." },
  ],
  twist: {
    change: "The same woman says she started carbamazepine for epilepsy last month and now wants a long-term method.",
    consequence: "Carbamazepine induces liver enzymes, reducing the effectiveness of pills, the patch, the ring and the implant, and also oral EC (a double dose of levonorgestrel is sometimes used, but the Cu-IUD is preferred). Offer an intrauterine method or the injection.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how the combined hormonal pill prevents pregnancy.",
      prompt: "What does steady exogenous oestrogen and progestogen do to the hypothalamus and pituitary?",
      keyPoints: ["Negative feedback on GnRH", "Suppressed FSH and LH", "No follicle selection or LH surge", "No ovulation", "Progestogen also thickens mucus and thins endometrium"],
      model: "Constant oestrogen and progestogen exert negative feedback on the hypothalamus and pituitary, suppressing FSH (so no dominant follicle) and preventing the LH surge (so no ovulation). The progestogen also thickens cervical mucus and makes the endometrium less receptive.",
      rule: "Steady hormones, no surge, no egg.",
    },
    q2: {
      kind: "recognition",
      stem: "A 24-year-old woman asks for the combined pill. She has migraines that start with flashing lights in one visual field lasting 30 minutes, followed by headache.",
      prompt: "What is the key safety issue?",
      keyPoints: ["Migraine with aura", "Oestrogen raises ischaemic stroke risk", "Contraindication to combined methods", "Offer progestogen-only or non-hormonal methods", "LARC is most effective"],
      model: "Migraine with aura is a contraindication to combined hormonal contraception because oestrogen further increases the risk of ischaemic stroke. Offer an implant, intrauterine method, progestogen-only pill or injection instead.",
      answerLabel: "Migraine with aura: no oestrogen",
      rule: "Aura means no oestrogen.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 29-year-old woman taking rifampicin for tuberculosis needs contraception for the next year.",
      lead: "Which method is effective despite the rifampicin?",
      options: [
        { text: "Copper intrauterine device", why: "Correct. Works locally and is not affected by liver enzyme induction." },
        { text: "Etonogestrel implant", why: "Enzyme induction lowers progestogen levels and the implant may fail.", errorType: "mechanism" },
        { text: "Combined oral contraceptive pill", why: "Metabolism is increased, reducing effectiveness.", errorType: "mechanism" },
        { text: "Desogestrel progestogen-only pill", why: "Affected by enzyme induction.", errorType: "mechanism" },
        { text: "Combined transdermal patch", why: "Bypasses first-pass but systemic metabolism is still increased.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Intrauterine methods and the progestogen injection are not significantly affected by enzyme inducers.",
      rule: "Enzyme inducer: go intrauterine or injection.",
    },
    q4: {
      kind: "investigation",
      stem: "A 22-year-old woman with no medical problems wants to start the combined pill. She has not had sex since her last period, 5 days ago.",
      lead: "Which check is essential before prescribing?",
      options: [
        { text: "Blood pressure", why: "Correct. Hypertension is a contraindication or caution for CHC, and BP is recorded before starting." },
        { text: "Thrombophilia screen", why: "Only if there is a relevant family or personal history.", errorType: "application" },
        { text: "Liver function tests", why: "Not routinely needed.", errorType: "knowledge" },
        { text: "Pelvic ultrasound", why: "Not needed to start a pill.", errorType: "knowledge" },
        { text: "Serum FSH", why: "Not needed to start contraception.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Blood pressure and BMI are the essential baseline checks before combined hormonal contraception.",
      rule: "Before the combined pill: measure the pressure.",
    },
    q5: {
      kind: "management",
      stem: "A 27-year-old woman had unprotected sex 4 days ago, around the middle of her regular cycle. She has no contraindications and is willing to have a procedure.",
      lead: "What is the most effective emergency contraception?",
      options: [
        { text: "Copper intrauterine device", why: "Correct. Most effective EC, works after ovulation, and gives ongoing contraception." },
        { text: "Oral levonorgestrel", why: "Licensed only up to 72 hours and works by delaying ovulation; less effective.", errorType: "threshold" },
        { text: "Ulipristal acetate", why: "Effective up to 120 hours but less effective than the Cu-IUD, and fails if ovulation has occurred.", errorType: "discrimination" },
        { text: "Start the combined pill today", why: "Not emergency contraception.", errorType: "knowledge" },
        { text: "Pregnancy test in 3 weeks only", why: "Misses the window to prevent pregnancy.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Oral methods act by delaying ovulation and fail if it has occurred; the Cu-IUD prevents fertilisation and implantation.",
      rule: "Most effective emergency contraception: the copper coil.",
      safetyCritical: true,
    },
  },
  levels: {
    "Sexually active person wishes to avoid pregnancy": { beginner: "Someone asks about contraception" },
    "Pregnancy risk and need for emergency contraception assessed": { beginner: "Could she be pregnant already?" },
    "Medical eligibility, medicines and safeguarding checked": { beginner: "Is each method safe for her?" },
    "LARC prevents fertilisation independent of the user (implant, IUS, copper IUD)": { beginner: "Long-acting methods" },
    "User-dependent hormones suppress ovulation or thicken mucus (pill, patch, ring, injection)": { beginner: "Pills and other regular methods" },
    "Blood pressure, BMI and pregnancy test where needed": { beginner: "Simple safety checks" },
    "Unscheduled bleeding and other side effects": { beginner: "Side effects such as spotting" },
    "Unintended pregnancy from missed pills, late injections or interacting medicines": { beginner: "The method fails" },
    "VTE or stroke with oestrogen in an ineligible patient": { beginner: "Clots if the wrong method is used" },
  },
  enquiry: {
    opening: "The same method can be very effective in one person's hands and unreliable in another's.",
    questions: [
      {
        question: "Why do some people stop a method they chose, and does better counselling change this?",
        status: "debated",
        answer: {
          beginner: "Bleeding changes and other side effects are the commonest reasons people stop. Knowing what to expect seems to help some people continue.",
          student: "Unscheduled bleeding, mood and weight concerns, and partner or cultural factors drive discontinuation. Structured counselling about expected bleeding patterns is widely recommended.",
          advanced: "Trials of counselling interventions show mixed effects on continuation, and outcomes depend on what is measured (continuation, satisfaction, pregnancy). Person-centred choice may matter more than continuation of any single method.",
        },
        discriminate: "In randomised comparisons, does anticipatory counselling about bleeding change continuation and unintended pregnancy, rather than only satisfaction?",
        limits: "Trials vary in setting and outcome definitions, and people who stop may simply switch to another method.",
        claims: ["GYP-CON-010"],
      },
    ],
  },
  sources: [S.cksContraEmerg, S.cksContraAssess, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYP-CON-010", text: "Ovulation, fertile window and cervical mucus; mechanisms of combined hormonal, progestogen-only, intrauterine copper and levonorgestrel, implant, injection and barrier contraception; oestrogen and thrombosis or stroke risk; enzyme induction; typical versus perfect use; side effects and discontinuation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYP-CON-001", text: "NICE CKS Contraception - assessment (revised July 2026): consider the woman's preferred method, plans for children and beliefs; give information on all methods including long-acting reversible contraception (copper and levonorgestrel intrauterine devices, injectable, implant); offer the most acceptable method unless contraindicated. Exclude pregnancy; take a history and examine for factors affecting choice (comorbidities such as migraine and hypertension, allergies, smoking, postpartum or breastfeeding, enzyme-inducing drugs, age). Apply the UK Medical Eligibility Criteria (UKMEC) to combined hormonal, progestogen-only and intrauterine methods, and the WHO criteria to barrier methods, sterilisation and natural family planning. Assess STI risk and the risk of sexual abuse, rape and non-consensual sex, especially in vulnerable people; under 16 without parental consent, assess competence and document whether the Fraser criteria are met.", source: "nice-cks-contraception-assessment", locator: "CKS Contraception - assessment: Summary", review: "unreviewed" },
    { id: "GYP-CON-002", text: "NICE CKS Contraception - emergency (revised October 2025): consider emergency contraception after unprotected sex on any day of a natural cycle, after compromised hormonal contraception, from day 21 after childbirth (unless all lactational amenorrhoea criteria are met) and from day 5 after miscarriage, abortion or ectopic pregnancy. Three methods: copper intrauterine device (Cu-IUD), ulipristal acetate 30 mg and levonorgestrel 1.5 mg, each a single oral dose. Offer the Cu-IUD to all as the most effective method, within 5 days of the first unprotected sex in a cycle or within 5 days of the earliest estimated ovulation; otherwise consider ulipristal acetate (licensed within 120 hours) or levonorgestrel (licensed within 72 hours), taken as soon as possible, as oral methods are ineffective after ovulation. Exclude pregnancy, assess abuse and STI risk, and offer a regular method.", source: "nice-cks-contraception-emergency", locator: "CKS Contraception - emergency: Summary", review: "unreviewed" },
    { id: "GYP-CON-020", text: "Consultation structure: pregnancy risk and emergency contraception (Cu-IUD up to 5 days, ulipristal acetate within 120 hours, levonorgestrel within 72 hours); UKMEC-type eligibility for oestrogen (migraine with aura, VTE, smoking at 35 or over, hypertension, breast cancer); enzyme-inducing medicines; Fraser guidelines and safeguarding under 16; blood pressure and BMI before CHC; pregnancy and STI testing; leading with LARC; condom advice; review and specialist referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
