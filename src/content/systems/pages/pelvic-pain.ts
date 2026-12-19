import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pelvic pain: how pelvic organs generate pain and how to separate the emergencies (ectopic pregnancy, ovarian
 * torsion, haemorrhagic cyst, pelvic inflammatory disease, appendicitis) from chronic causes such as endometriosis.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching and have
 * not yet been checked against UK guidance.
 */
export const pelvicPain: TopicPage = {
  slug: "pelvic-pain",
  vignette: {
    text:
      "A 26-year-old woman comes to the emergency department with 6 hours of left-sided lower abdominal pain that is getting worse. She has had a little dark brown vaginal bleeding today and feels faint on standing. Her last period was about 6 weeks ago and she uses condoms. Heart rate 104 per minute, blood pressure 108/70 mmHg. She is tender in the left iliac fossa and also has pain at the tip of her left shoulder.",
    question: "What is the most likely cause, and what is the first test?",
    reveal:
      "Ectopic pregnancy, possibly rupturing: a missed period, one-sided pelvic pain, light vaginal bleeding, dizziness and shoulder tip pain (blood irritating the diaphragm, referred through the phrenic nerve). The first test is a pregnancy test, urine or serum hCG, alongside IV access, full blood count and group and save. A positive test with pain means urgent gynaecology review and transvaginal ultrasound; haemodynamic instability means theatre.",
  },
  summary: {
    beginner:
      "Pelvic pain is pain low in the tummy, below the belly button. It can come from the womb, ovaries, tubes, bladder or bowel. Some causes are emergencies, such as a pregnancy growing in the wrong place, a twisted ovary or a pelvic infection. Others last months, such as endometriosis. A pregnancy test is always the first step in anyone who could be pregnant.",
    student:
      "Separate acute from chronic (at least 6 months) pain. Acute gynaecological causes: ectopic pregnancy, miscarriage, ovarian torsion, ruptured or haemorrhagic ovarian cyst, pelvic inflammatory disease (PID) and degenerating fibroid. Acute non-gynaecological: appendicitis, urinary tract infection (UTI), renal colic, diverticulitis. Chronic: endometriosis, adenomyosis, chronic PID and adhesions, irritable bowel syndrome (IBS), interstitial cystitis, musculoskeletal and pelvic congestion. Every woman of reproductive age has an hCG test; then transvaginal ultrasound, swabs for chlamydia and gonorrhoea, urinalysis, and laparoscopy when the diagnosis remains uncertain.",
    advanced:
      "Pelvic viscera share spinal segments (roughly T10 to S4), so gynaecological, bowel and bladder pain overlap and are poorly localised; somatic pain appears only when the parietal peritoneum is involved. Chronic pelvic pain often involves central sensitisation, so pain persists after the original lesion is treated, and severity of endometriosis on laparoscopy correlates poorly with symptoms.",
  },
  normal: {
    beginner: "The womb, ovaries, tubes, bladder and bowel all sit close together in the pelvis and send dull, hard-to-place pain signals.",
    student:
      "Visceral afferents from the uterus, tubes and ovaries travel with sympathetic fibres (lower thoracic) and pelvic splanchnic nerves (sacral), converging with afferents from bowel and bladder. Visceral pain is midline and vague; once inflammation reaches the parietal peritoneum the pain lateralises and becomes sharp.",
    advanced: "Ovarian pain can be referred to the periumbilical region and medial thigh (ovarian vessels and obturator relations); blood under the diaphragm refers pain to the shoulder tip through C3 to C5.",
  },
  keyPoints: [
    "Pregnancy test in every woman of reproductive age with pelvic pain.",
    "Positive pregnancy test with pain or bleeding: ectopic until proved otherwise.",
    "Sudden severe one-sided pain with vomiting and an adnexal mass: torsion; surgery, not observation.",
    "Fever, discharge, cervical motion tenderness: PID; treat empirically without waiting for swab results.",
    "Chronic cyclical pain with painful sex: think endometriosis.",
  ],
  mechanism: [
    {
      id: "afferents",
      kind: "trigger",
      label: "Pelvic visceral afferents share spinal segments",
      why: {
        beginner: "The pelvic organs share nerve pathways, so the brain finds it hard to tell which one hurts.",
        student: "Uterine, tubal, ovarian, bowel and bladder afferents converge on the same lower thoracic and sacral segments: dull, midline, poorly localised pain until the parietal peritoneum is irritated.",
      },
      claims: ["GYP-RPP-010"],
    },
    {
      id: "ectopic",
      kind: "process",
      label: "Pregnancy implants outside the uterus or fails (ectopic, miscarriage)",
      from: [{ id: "afferents", verb: "are stimulated when", type: "causes" }],
      predict: "Why can a ruptured ectopic pregnancy cause pain in the shoulder?",
      why: {
        beginner: "A pregnancy stuck in the tube stretches it until it may burst and bleed inside the tummy.",
        student: "Tubal implantation (risk factors: previous PID, tubal surgery, previous ectopic, intrauterine device in place, assisted conception) distends the tube; rupture causes haemoperitoneum. Miscarriage causes cramping as the uterus contracts to expel tissue.",
      },
      claims: ["GYP-RPP-010"],
    },
    {
      id: "adnexa",
      kind: "process",
      label: "Ovary twists, bleeds or a cyst ruptures",
      from: [{ id: "afferents", verb: "are stimulated when", type: "causes" }],
      why: {
        beginner: "An ovary can twist on its stalk and lose its blood supply, or a cyst can burst or bleed.",
        student: "Torsion of an enlarged ovary (cyst, dermoid, stimulated ovary) obstructs venous then arterial flow, causing ischaemia. A corpus luteum cyst can rupture or bleed mid-to-late cycle; blood irritates the peritoneum.",
      },
      claims: ["GYP-RPP-010"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Ascending infection inflames the upper genital tract (PID)",
      from: [{ id: "afferents", verb: "are stimulated when", type: "causes" }],
      why: {
        beginner: "A germ, often caught through sex, travels up from the neck of the womb and inflames the womb and tubes.",
        student: "Chlamydia trachomatis, Neisseria gonorrhoeae, Mycoplasma genitalium and anaerobes ascend from the cervix, causing endometritis, salpingitis and sometimes tubo-ovarian abscess. Appendicitis, UTI and diverticulitis are the main non-gynaecological infective mimics.",
      },
      claims: ["GYP-RPP-010"],
    },
    {
      id: "chronic",
      kind: "process",
      label: "Ectopic endometrium bleeds cyclically and scars (endometriosis)",
      from: [{ id: "afferents", verb: "are sensitised when", type: "causes" }],
      why: {
        beginner: "Tissue like the womb lining grows outside the womb, bleeds each month and causes inflammation and scarring.",
        student: "Endometriosis and adenomyosis cause cyclical inflammation, adhesions and nerve sensitisation: painful periods, deep dyspareunia, painful defecation and subfertility. IBS, interstitial cystitis, adhesions and pelvic floor dysfunction cause non-cyclical chronic pain.",
      },
      claims: ["GYP-RPP-010"],
    },
    {
      id: "acutepain",
      kind: "symptom",
      label: "Sudden one-sided pain, with bleeding, vomiting or shoulder tip pain",
      from: [
        { id: "ectopic", verb: "is felt as", type: "causes" },
        { id: "adnexa", verb: "is felt as", type: "causes" },
      ],
      why: {
        beginner: "Sudden strong pain on one side, sometimes with fainting, sickness, spotting or pain in the shoulder tip.",
        student: "Lateralised pain when the parietal peritoneum or adnexa are involved. Shoulder tip pain means blood under the diaphragm. Torsion causes colicky then constant pain with nausea and vomiting.",
      },
      claims: ["GYP-RPP-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Positive hCG, adnexal findings on ultrasound, positive swabs",
      from: [
        { id: "ectopic", verb: "is shown by", type: "reveals" },
        { id: "infect", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "A pregnancy test, a scan through the vagina and swabs show which cause is present.",
        student: "Positive hCG with no intrauterine pregnancy on transvaginal ultrasound raises ectopic or pregnancy of unknown location (serial serum hCG). Ultrasound shows free fluid, cysts, an enlarged oedematous ovary. Nucleic acid amplification tests (NAAT) for chlamydia and gonorrhoea; raised CRP and white cells in PID or appendicitis.",
      },
      claims: ["GYP-RPP-020"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Haemorrhagic shock, ovarian loss or septic peritonitis",
      from: [
        { id: "ectopic", verb: "can rupture, causing", type: "risk" },
        { id: "adnexa", verb: "if untreated, causes", type: "risk" },
      ],
      why: "Ruptured ectopic pregnancy bleeds into the peritoneum and can be fatal; a torted ovary infarcts within hours; PID can form a tubo-ovarian abscess and peritonitis.",
      claims: ["GYP-RPP-010"],
    },
    {
      id: "longterm",
      kind: "complication",
      label: "Tubal damage: subfertility, ectopic risk and chronic pain",
      from: [
        { id: "infect", verb: "leaves", type: "risk" },
        { id: "chronic", verb: "leaves", type: "risk" },
      ],
      why: "PID and endometriosis scar the tubes and pelvis, raising the risk of infertility, future ectopic pregnancy and chronic pelvic pain.",
      claims: ["GYP-RPP-010"],
    },
  ],
  mindMap: [
    { label: "Pregnancy-related", items: ["Ectopic pregnancy", "Miscarriage", "Corpus luteum cyst in early pregnancy"] },
    { label: "Ovarian and uterine", items: ["Ovarian torsion", "Ruptured or haemorrhagic cyst", "Mittelschmerz", "Degenerating fibroid", "Endometriosis", "Adenomyosis", "Primary dysmenorrhoea"] },
    { label: "Infective", items: ["Pelvic inflammatory disease", "Tubo-ovarian abscess", "Urinary tract infection"] },
    { label: "Non-gynaecological", items: ["Appendicitis", "Renal colic", "Diverticulitis", "Irritable bowel syndrome", "Interstitial cystitis", "Musculoskeletal"] },
    { label: "Red flags", items: ["Positive pregnancy test with pain", "Shock or syncope", "Shoulder tip pain", "Sudden severe pain with vomiting", "Fever with peritonism", "Postmenopausal with a mass"] },
    { label: "Key tests", items: ["Urine or serum hCG", "Transvaginal ultrasound", "Chlamydia and gonorrhoea NAAT", "Urinalysis", "FBC, CRP, group and save", "Laparoscopy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Missed period, vaginal spotting and one-sided pain", node: "ectopic", presents: ["amenorrhoea", "abnormal-vaginal-bleeding"] },
      { text: "Sudden severe pain with nausea and vomiting", node: "adnexa", presents: ["abdominal-pain", "vomiting"] },
      { text: "Dizziness, collapse or shoulder tip pain", node: "shock", presents: ["blackouts-and-faints"] },
      { text: "Vaginal discharge, fever, deep painful sex, bleeding after sex", node: "infect", presents: ["vaginal-discharge", "fever", "painful-sexual-intercourse"] },
      { text: "Cyclical pain, painful periods, painful defecation, difficulty conceiving", node: "chronic", presents: ["dysmenorrhea", "infertility-subfertility-presentation"] },
      { text: "Dysuria and frequency, or loin pain", node: "infect", presents: ["urinary-symptoms", "loin-pain"] },
    ],
    signs: [
      { text: "Tachycardia, hypotension, pallor, peritonism", node: "shock", presents: ["shock-presentation"] },
      { text: "Adnexal tenderness or mass", node: "acutepain", presents: ["pelvic-mass"] },
      { text: "Cervical motion tenderness and mucopurulent discharge", node: "infect" },
      { text: "Fixed retroverted uterus, uterosacral nodules", node: "chronic" },
    ],
    labs: [
      { text: "Positive urine or serum hCG", node: "tests", claims: ["GYP-RPP-020"] },
      { text: "Raised white cell count and CRP; positive chlamydia or gonorrhoea NAAT", node: "tests", claims: ["GYP-RPP-020"] },
      { text: "Free fluid, adnexal mass or empty uterus on transvaginal ultrasound", node: "tests", claims: ["GYP-RPP-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urine pregnancy test (serum hCG if uncertain) in every woman of reproductive age",
        shows: {
          beginner: "Shows straight away whether the pain could be from a pregnancy.",
          student: "A positive test with pain or bleeding sends the patient down the early pregnancy pathway to exclude ectopic pregnancy.",
        },
        node: "tests",
        claims: ["GYP-RPP-020"],
      },
      { test: "Observations, FBC, CRP, group and save; urinalysis", shows: "Shock, anaemia, inflammation; blood ready for transfusion; urinary infection or blood in renal colic.", node: "tests", claims: ["GYP-RPP-020"] },
      { test: "Speculum and bimanual examination with endocervical and vaginal swabs (NAAT)", shows: "Discharge, cervical motion tenderness, adnexal mass; chlamydia and gonorrhoea.", node: "infect", claims: ["GYP-RPP-002", "GYP-RPP-020"] },
    ],
    confirmatory: [
      { test: "Transvaginal ultrasound", shows: "Intrauterine or ectopic pregnancy, free fluid, ovarian cyst, enlarged oedematous ovary, tubo-ovarian abscess, fibroids.", node: "tests", claims: ["GYP-RPP-020"] },
      { test: "Serial serum hCG when no pregnancy is seen on ultrasound", shows: "Pregnancy of unknown location: the trend separates a viable early intrauterine pregnancy, a failing pregnancy and an ectopic pregnancy.", node: "ectopic", claims: ["GYP-RPP-020"] },
    ],
    definitive: [
      { test: "Diagnostic laparoscopy", shows: "Confirms and treats ectopic pregnancy, torsion and haemorrhage; the gold standard for diagnosing endometriosis.", node: "chronic", claims: ["GYP-RPP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Unstable: ABCDE, two large-bore cannulas, crossmatch, fluids and blood, analgesia, urgent senior gynaecology review and theatre", claims: ["GYP-RPP-020"] },
      { action: "Positive pregnancy test with pain or bleeding: refer the same day to the early pregnancy or emergency gynaecology service", claims: ["GYP-RPP-020"] },
    ],
    firstLine: [
      { action: "Ectopic pregnancy: surgical (usually laparoscopic salpingectomy) if ruptured or unstable; medical treatment with methotrexate or expectant management in selected stable cases", claims: ["GYP-RPP-020"] },
      { action: "PID: empirical antibiotics covering chlamydia, gonorrhoea and anaerobes started without waiting for results; partner notification and sexual health follow-up", claims: ["GYP-RPP-002", "GYP-RPP-020"] },
      { action: "Suspected torsion: urgent laparoscopy to detort and conserve the ovary", claims: ["GYP-RPP-020"] },
    ],
    definitive: [
      { action: "Endometriosis: analgesia and hormonal treatment (combined pill, progestogens), with laparoscopic excision or ablation and specialist referral if symptoms persist or fertility is affected", claims: ["GYP-RPP-001", "GYP-RPP-020"] },
      { action: "Chronic pelvic pain without a clear lesion: multidisciplinary approach including pain management, pelvic floor physiotherapy and psychological support", claims: ["GYP-RPP-020"] },
    ],
    escalation: [
      { action: "Shock or suspected ruptured ectopic: emergency theatre. Suspected appendicitis: general surgery. Tubo-ovarian abscess or severe PID: admission for IV antibiotics and drainage if needed", claims: ["GYP-RPP-020"] },
    ],
  },
  reasoning: [
    { answer: "Pelvic organs share visceral afferent pathways, so their pain is dull, midline and overlapping until the parietal peritoneum is involved." },
    { answer: "Abnormal pregnancy, ovarian torsion or cyst accident, ascending infection, endometriosis, or bowel and bladder disease stimulate those afferents." },
    { answer: "Haemorrhage, ovarian infarction, abscess and peritonitis acutely; tubal scarring, subfertility and chronic pain in the long term." },
    { answer: "Onset, side, cyclicity, relation to periods and sex, bleeding, discharge, fever, urinary and bowel symptoms, and last menstrual period." },
    { answer: "Common: primary dysmenorrhoea, ovarian cyst, UTI, IBS, PID. Dangerous: ectopic pregnancy, ovarian torsion, haemorrhagic cyst with shock, appendicitis, tubo-ovarian abscess. Chronic: endometriosis, adenomyosis, adhesions." },
    { answer: "Positive pregnancy test with pain, shock or syncope, shoulder tip pain, sudden severe pain with vomiting, fever with peritonism." },
    { answer: "Resuscitate and test for pregnancy first; ultrasound and swabs locate the cause; operate for ectopic rupture and torsion; treat PID empirically." },
    { answer: "Pregnancy status, haemodynamic stability, ultrasound findings and fertility wishes decide between theatre, medical treatment and outpatient care." },
  ],
  twist: {
    change: "The pregnancy test is negative. She has had a week of yellow discharge, a temperature of 38.4 °C and bilateral lower abdominal tenderness with cervical motion tenderness.",
    consequence: "PID becomes the leading diagnosis. Take swabs, start empirical antibiotics covering chlamydia, gonorrhoea and anaerobes without waiting for results, arrange partner notification, and admit if she is systemically unwell or an abscess is suspected.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why early pelvic pain is often felt vaguely in the midline but later becomes sharp and one-sided.",
      prompt: "What is the difference between visceral and parietal peritoneal innervation?",
      keyPoints: ["Viscera have autonomic afferents", "Converge on shared spinal segments", "Pain is vague and midline", "Parietal peritoneum has somatic innervation", "Inflammation or blood reaching it gives sharp localised pain"],
      model: "The pelvic organs are supplied by visceral afferents that run with autonomic nerves and converge on shared spinal segments, so early pain is dull, midline and hard to place. When inflammation, blood or a distended organ irritates the parietal peritoneum, which has somatic innervation, the pain becomes sharp and localises to that side.",
      rule: "Visceral is vague; parietal points.",
    },
    q2: {
      kind: "recognition",
      stem: "A 31-year-old woman collapses at home with lower abdominal pain. Her last period was 7 weeks ago. She is pale, heart rate 124 per minute, blood pressure 84/50 mmHg, and the abdomen is distended and tender with guarding.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Reproductive age with missed period", "Collapse", "Shock", "Peritonism", "Ruptured ectopic pregnancy"],
      model: "Ruptured ectopic pregnancy with haemoperitoneum. Resuscitate with large-bore access and blood, confirm pregnancy with a urine test, and take her straight to theatre; do not delay for ultrasound if she is unstable.",
      answerLabel: "Ruptured ectopic pregnancy",
      rule: "Woman, missed period, shocked: ectopic.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 29-year-old woman has had painful periods for years, pain during deep intercourse and pain on opening her bowels during her period. She has been trying to conceive for 18 months. Pregnancy test is negative.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Endometriosis", why: "Correct. Cyclical pain, deep dyspareunia, dyschezia and subfertility." },
        { text: "Pelvic inflammatory disease", why: "Can cause subfertility, but the pain is not tied to periods and there is no fever or discharge.", errorType: "discrimination" },
        { text: "Irritable bowel syndrome", why: "Bowel symptoms are not limited to periods, and IBS does not cause subfertility.", errorType: "discrimination" },
        { text: "Ovarian torsion", why: "Acute, sudden pain, not years of cyclical symptoms.", errorType: "knowledge" },
        { text: "Primary dysmenorrhoea", why: "Pain limited to menstruation without dyspareunia, dyschezia or subfertility.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "The triad of cyclical pain, deep dyspareunia and subfertility, with painful defecation during periods, points to endometriosis.",
      rule: "Pain with periods, sex and stools: endometriosis.",
    },
    q4: {
      kind: "investigation",
      stem: "A 22-year-old woman has 12 hours of right iliac fossa pain. She is haemodynamically stable.",
      lead: "What is the first investigation?",
      options: [
        { text: "Urine pregnancy test", why: "Correct. Excluding pregnancy, and so ectopic pregnancy, comes first in any woman of reproductive age." },
        { text: "Transvaginal ultrasound", why: "Useful next, but the pregnancy test is quicker and changes the pathway.", errorType: "sequencing" },
        { text: "CT abdomen and pelvis", why: "Not first-line; involves radiation and pregnancy must be excluded first.", errorType: "sequencing" },
        { text: "CA-125", why: "Not useful for acute pain in a young woman.", errorType: "application" },
        { text: "Diagnostic laparoscopy", why: "Invasive; considered only after initial tests or if unstable.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "A pregnancy test is the first test in any woman of reproductive age with abdominal or pelvic pain.",
      rule: "Woman with pelvic pain: pregnancy test first.",
    },
    q5: {
      kind: "management",
      stem: "A 20-year-old woman has lower abdominal pain, fever of 38.2 °C, purulent vaginal discharge and cervical motion tenderness. Pregnancy test is negative. She is well enough to go home.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Take swabs and start empirical antibiotics for PID now", why: "Correct. Delaying treatment increases the risk of tubal damage; swab results do not need to be back." },
        { text: "Wait for NAAT results before treating", why: "Delay risks infertility and ectopic pregnancy; treat on clinical suspicion.", errorType: "sequencing" },
        { text: "Urgent laparoscopy", why: "Not needed for uncomplicated PID in a stable patient.", errorType: "application" },
        { text: "Single-dose oral antifungal", why: "Treats candida, which does not cause fever or upper tract infection.", errorType: "knowledge" },
        { text: "Reassure that this is mittelschmerz", why: "Fever and purulent discharge point to infection.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "PID is a clinical diagnosis with a low threshold for treatment; start broad empirical antibiotics, then partner notification and follow-up.",
      rule: "Suspect PID: treat now, test as you go.",
      safetyCritical: true,
    },
  },
  levels: {
    "Pelvic visceral afferents share spinal segments": { beginner: "Pelvic organs share pain nerves" },
    "Pregnancy implants outside the uterus or fails (ectopic, miscarriage)": { beginner: "A pregnancy in the wrong place" },
    "Ovary twists, bleeds or a cyst ruptures": { beginner: "An ovary twists or a cyst bursts" },
    "Ascending infection inflames the upper genital tract (PID)": { beginner: "Infection spreads up inside" },
    "Ectopic endometrium bleeds cyclically and scars (endometriosis)": { beginner: "Womb-like tissue outside the womb" },
    "Sudden one-sided pain, with bleeding, vomiting or shoulder tip pain": { beginner: "Sudden pain on one side" },
    "Positive hCG, adnexal findings on ultrasound, positive swabs": { beginner: "Pregnancy test, scan and swabs" },
    "Haemorrhagic shock, ovarian loss or septic peritonitis": { beginner: "Bleeding, a lost ovary or infection" },
    "Tubal damage: subfertility, ectopic risk and chronic pain": { beginner: "Scarred tubes and lasting pain" },
  },
  enquiry: {
    opening: "Two women with the same amount of endometriosis at laparoscopy can have completely different levels of pain.",
    questions: [
      {
        question: "Why does pelvic pain sometimes persist after the visible disease is removed?",
        status: "emerging",
        answer: {
          beginner: "Long-lasting pain can change how the nerves and brain handle signals, so pain can carry on even after the cause is treated.",
          student: "Persistent nociceptive input can sensitise spinal and central pain pathways (central sensitisation); new nerve fibres grow into endometriotic lesions; bladder, bowel and pelvic floor pain often coexist. This explains why surgery alone does not always relieve pain.",
          advanced: "Studies show altered pain processing in some women with chronic pelvic pain, but whether this is a cause or a consequence, and how to predict who will respond to surgery, remains uncertain.",
        },
        discriminate: "Do measures of central sensitisation before surgery predict who still has pain afterwards?",
        limits: "Most studies are small, cross-sectional and use different definitions of chronic pelvic pain.",
        claims: ["GYP-RPP-010"],
      },
    ],
  },
  sources: [S.cksPID, S.ng73, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYP-RPP-010", text: "Visceral and parietal innervation of pelvic organs and referred pain including shoulder tip pain; mechanisms of ectopic pregnancy, miscarriage, ovarian torsion, cyst rupture and haemorrhage, pelvic inflammatory disease, endometriosis and adenomyosis; non-gynaecological mimics; haemorrhage, ovarian infarction, abscess, tubal damage, subfertility and chronic pain; central sensitisation in chronic pelvic pain. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYP-RPP-001", text: "Suspect with chronic pelvic pain, dysmenorrhoea affecting life, deep dyspareunia, cyclical bowel or urinary symptoms, or infertility with these; abdominal and pelvic examination; transvaginal ultrasound for all, a normal scan not excluding disease; no CA125; specialist ultrasound or MRI for deep disease; laparoscopy even with normal imaging; trial of paracetamol or NSAID; hormonal treatment; referral routes; laparoscopic surgery choices; GnRH agonist before deep surgery; no hormones when trying to conceive; fertility-sparing surgery.", source: "nice-ng73", locator: "Recommendations 1.3.1 to 1.3.6, 1.4.2 to 1.4.7, 1.5.1 to 1.5.15, 1.9.3 to 1.9.10, 1.10.1 to 1.10.4", review: "unreviewed" },
    { id: "GYP-RPP-002", text: "PID is upper genital tract infection, commonly but not only from chlamydia, gonorrhoea or Mycoplasma genitalium, often mixed. Risk factors include age under 25, no barrier contraception, previous PID or STI, new or multiple partners and uterine instrumentation. Complications include ectopic pregnancy, tubal infertility and chronic pelvic pain. Diagnosis is clinical (lower abdominal, adnexal, cervical motion or uterine tenderness); investigations by judgement include a pregnancy test, STI swabs, inflammatory markers and HIV and syphilis serology. Admit urgently if pregnant, ectopic suspected, severe complication, systemically unwell or primary care management not possible. Start empirical antibiotics as soon as a working diagnosis is made, before results. Abstain until she and partners have finished treatment, are symptom-free and have had any test of cure. Review within 72 hours; screen and treat partners.", source: "nice-cks-pelvic-inflammatory-disease", locator: "CKS Pelvic inflammatory disease: Summary", review: "unreviewed" },
    { id: "GYP-RPP-020", text: "Pregnancy test in every woman of reproductive age; observations, FBC, CRP, group and save, urinalysis; speculum and bimanual examination with NAAT swabs; transvaginal ultrasound; serial serum hCG for pregnancy of unknown location; diagnostic laparoscopy; resuscitation and theatre for instability; same-day early pregnancy referral; surgical, medical (methotrexate) or expectant management of ectopic pregnancy; empirical antibiotics for PID with partner notification; laparoscopy for suspected torsion; analgesia, hormonal and surgical treatment of endometriosis; multidisciplinary management of chronic pelvic pain; escalation pathways. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
